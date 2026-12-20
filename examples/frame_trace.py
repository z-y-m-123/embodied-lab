"""Reproduce the #trace timing model. Units: ms, metres, m/s. Standard library only."""
import argparse
from collections import deque
import json
import math


def trial(hz=30, cost=50, ttl=100, outage=0, latest=False):
    if not (5 <= hz <= 60 and 10 <= cost <= 200 and
            30 <= ttl <= 300 and 0 <= outage <= 1000):
        raise ValueError("Parameters outside the lab ranges")
    waiting = deque()
    events = []
    sent = deque()
    working = current = None
    frame = replaced = lost = expired = valid = holding = 0
    pos = velocity = command = 0.0
    for ms in range(3001):
        # The camera latches position before the control update at this instant.
        if ms >= math.floor(frame * 1000 / hz + .5):
            frame += 1
            if latest and waiting:
                waiting.pop()
                replaced += 1
            waiting.append(dict(frame=frame, born=ms, x=math.floor(pos*1000+.5)/1000))
        if working and working["end"] == ms:
            arrival = ms + 5
            tick = ((arrival + 4) // 5) * 5
            sent.append(dict(**working, arrival=arrival, tick=tick,
                             age=tick-working["born"], cut=600 <= arrival < 600+outage))
            working = None
        if working is None and waiting:
            working = dict(**waiting.popleft(), start=ms, end=ms+cost)
        if ms % 5 == 0:
            msg = sent.popleft() if sent and sent[0]["tick"] == ms else None
            if msg:
                if msg["cut"]:
                    lost += 1
                    msg["reason"] = "传输丢失"
                elif msg["age"] > ttl:
                    expired += 1
                    msg["reason"] = "超龄拒绝"
                else:
                    valid += 1
                    current = msg
                    msg["reason"] = "采用"
            # A previously accepted sample may have expired since the last tick.
            live = current is not None and ms - current["born"] <= ttl
            command = min(1.3, max(-1.3, 4*(1-current["x"]))) if live else 0
            if current and not live and ms < 3000:
                holding += 5
            if msg:
                events.append(dict(**msg, u=command, actual=pos, v=velocity,
                                   used=current["frame"] if live else None))
        if ms < 3000:
            velocity += (command-velocity)/80
            pos += velocity/1000
    return dict(events=events, replaced=replaced, lost=lost, expired=expired,
                valid=valid, holding=holding, pending=len(waiting), x=pos)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name, default in (("hz", 30), ("cost", 50), ("ttl", 100), ("outage", 0)):
        parser.add_argument("--"+name, type=int, default=default)
    parser.add_argument("--json", action="store_true", help="Print all events")
    options = vars(parser.parse_args())
    machine = options.pop("json")
    result = [trial(**options, latest=latest) for latest in (False, True)]
    if machine:
        print(json.dumps(result))
    else:
        for title, r in zip(("按序处理", "只留最新帧"), result):
            print(f"{title}  3 秒位置 {r['x']:.3f} m  采用 {r['valid']}  超龄 {r['expired']}  丢包 {r['lost']}  替换 {r['replaced']}")
            print("帧号  采集  开始  完成  控制  帧龄  结果 (ms)")
            for e in r["events"][:6]:
                print(*(str(e[k]).rjust(4) for k in ("frame", "born", "start", "end", "tick", "age")), e["reason"])
