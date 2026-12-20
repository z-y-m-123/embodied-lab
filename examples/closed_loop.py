"""One-metre stop, idealised feedback with delay and packet loss. SI units except ms."""
from collections import deque
import json
import math
import sys


def trial(hz=20, lag=50, loss=0):
    if not (5 <= hz <= 50 and 0 <= lag <= 350 and 0 <= loss <= 1000):
        raise ValueError("Use 5–50 Hz, 0–350 ms delay and 0–1000 ms loss")
    x = velocity = peak = 0.0
    stale = sequence = seen = worst = 0
    last_outside = -5
    queue = deque()
    received = None
    for t in range(0, 3501, 5):
        if t >= sequence * 1000 / hz:
            queue.append((t, math.floor(x * 1000 + .5) / 1000))
            sequence += 1
        while queue and queue[0][0] + lag <= t:
            born, position = queue.popleft()
            if not 600 <= t < 600 + loss:
                received = (born, position, t)
                seen += 1
        command = 0
        if received is not None:
            born, position, arrival = received
            worst = max(worst, t-born)
            if t-arrival <= 200 and t-born <= 400:
                command = max(-1.3, min(1.3, 4*(1-position)))
            elif t < 3500:
                stale += 5
        peak = max(x, peak)
        if abs(x-1) > .02:
            last_outside = t
        velocity += .005*(command-velocity)/.08
        x += .005*velocity
    return dict(overshoot=max(0, peak-1), stale=stale, worst=worst, seen=seen,
                settle=None if last_outside == 3500 else last_outside+5)


if __name__ == "__main__":
    cases = [(20, 50, 0), (5, 50, 0), (20, 275, 0), (20, 50, 550)]
    if sys.argv[1:]:
        if len(sys.argv) != 4:
            raise SystemExit("Usage: closed_loop.py [Hz delay_ms outage_ms]")
        cases = [tuple(map(int, sys.argv[1:]))]
    for params in cases:
        print(json.dumps(dict(input=params, **trial(*params))))
