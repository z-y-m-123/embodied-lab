"""Discrete-time corridor inspection experiment. Teaching model, not safety certification.
One-dimensional point robot, ideal distance sensor; no real motor commands.
All events run on the same 20ms simulated monotonic clock.
"""
import argparse
import csv
from dataclasses import dataclass
from collections import deque

DT_MS=20
TTL_MS=120
TARGET=0.85  # m, wall is at x=1, desired clearance 0.15m
@dataclass(frozen=True)
class Config:
    sample_ms:int=40
    latency_ms:int=40
    mode:str="latest"
    outage:bool=False
    bias_mm:int=0
    brake_m_s2:float=0.8

def simulate(cfg):
    if (cfg.sample_ms not in range(20,201,20) or
        cfg.latency_ms not in range(20,201,20) or
        cfg.mode not in ("fifo","latest") or
        not -100<=cfg.bias_mm<=100 or not .2<=cfg.brake_m_s2<=1.2):
        raise ValueError("invalid teaching parameters")
    pending=deque()
    current=None
    latest=None
    x=v=0.
    dropped=blocked=stale=0
    max_age=max_q=0
    trace=[]
    for now in range(0,5000,DT_MS):
        # Complete prior inference; transport drops results during outage.
        if current and now>=current[0]:
            _,stamp,meas=current
            if cfg.outage and 1000<=now<2500:
                blocked+=1
            else:
                latest=(stamp,meas)
            current=None
        if now % cfg.sample_ms==0:
            frame=(now,1-x+cfg.bias_mm/1000)
            if cfg.mode=="latest" and pending:
                dropped+=len(pending)
                pending.clear()
            pending.append(frame)
        if current is None and pending:
            stamp,meas=pending.popleft()
            current=(now+cfg.latency_ms,stamp,meas)
        age=now-latest[0] if latest else -1
        max_age=max(max_age,age)
        fresh=latest is not None and 0<=age<=TTL_MS
        # On every control tick, stale input gives zero commanded speed.
        # This is an educational policy, not a safe real robot controller.
        cmd=min(.3,max(0.,2*(latest[1]-.15))) if fresh else 0.
        if not fresh:
            stale+=1
        max_q=max(max_q,len(pending))
        dv=max(-cfg.brake_m_s2*DT_MS/1000,
               min(.6*DT_MS/1000,cmd-v))
        v=max(0.,v+dv)
        x+=v*DT_MS/1000
        trace.append((now,x,v,age,cmd,len(pending),fresh))
    return {"trace":trace,"x":x,"error":abs(TARGET-x),
            "max_age":max_age,"max_q":max_q,"dropped":dropped,"blocked":blocked,
            "stale":stale,"contact":any(row[1]>=1 for row in trace)}

def regression():
    normal=simulate(Config())
    assert normal["error"]<.035 and not normal["contact"]
    fifo=simulate(Config(20,80,"fifo"))
    latest=simulate(Config(20,80,"latest"))
    assert fifo["max_q"]>latest["max_q"] and fifo["stale"]>latest["stale"]
    gap=simulate(Config(outage=True))
    assert gap["blocked"]>0 and gap["stale"]>normal["stale"]
    assert all(row[4]==0 for row in gap["trace"] if not row[6])
    biased=simulate(Config(bias_mm=80))
    assert biased["error"]>.05
    weak=simulate(Config(brake_m_s2=.2))
    assert not weak["contact"]
    return {"normal":normal,"fifo":fifo,"latest":latest,"outage":gap,"bias":biased,"weak":weak}

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--sample",type=int,default=40);parser.add_argument("--latency",type=int,default=40)
    parser.add_argument("--mode",choices=["fifo","latest"],default="latest")
    parser.add_argument("--outage",action="store_true");parser.add_argument("--bias",type=int,default=0)
    parser.add_argument("--brake",type=float,default=.8);parser.add_argument("--csv")
    parser.add_argument("--regression",action="store_true")
    a=parser.parse_args()
    if a.regression:
        for name,r in regression().items():
            print(name,"error_m",round(r["error"],4),"max_q",r["max_q"],"stale_ticks",r["stale"],"contact",r["contact"])
        print("PASS: deterministic regression")
    else:
        r=simulate(Config(a.sample,a.latency,a.mode,a.outage,a.bias,a.brake))
        print({k:round(v,4) if isinstance(v,float) else v for k,v in r.items() if k!="trace"})
        if a.csv:
            with open(a.csv,"w",newline="") as f:
                w=csv.writer(f);w.writerow(["t_ms","x_m","v_m_s","age_ms","cmd_m_s","pending","fresh"]);w.writerows(r["trace"])
