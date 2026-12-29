"""Original synthetic sensor classification task, not a trained real-world perception model.
Train and test are independently seeded scenes. Logistic regression uses no GPU.
"""
import math
import argparse

def scene(seed,n,shift=0.):
    state=seed
    def rand():
        nonlocal state
        state=(1664525*state+1013904223)&0xffffffff
        return state/2**32
    def noise():
        return (sum(rand() for _ in range(6))-3)*1.4142135623730951
    rows=[]
    for _ in range(n):
        y=int(rand()>=.5)
        distance=1.0-1.7*y+.65*noise()+shift
        contrast=-.7+1.5*y+.7*noise()
        rows.append((distance,contrast,y))
    return rows

def sigmoid(z):return 1/(1+math.exp(-max(-60,min(60,z))))

def train(rows,steps=200,lr=.1):
    w=[0.,0.,0.]
    for _ in range(steps):
        g=[0.,0.,0.]
        for x1,x2,y in rows:
            x=(x1,x2,1.); e=sigmoid(sum(a*b for a,b in zip(w,x)))-y
            for j in range(3): g[j]+=e*x[j]
        w=[z-lr*d/len(rows) for z,d in zip(w,g)]
    return w

def evaluate(w,rows,threshold=.5):
    tp=tn=fp=fn=0
    for x1,x2,y in rows:
        pred=sigmoid(w[0]*x1+w[1]*x2+w[2])>=threshold
        if y and pred:tp+=1
        elif y:fn+=1
        elif pred:fp+=1
        else:tn+=1
    return {"tp":tp,"tn":tn,"fp":fp,"fn":fn,
            "recall":tp/max(1,tp+fn),"precision":tp/max(1,tp+fp)}

if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--shift",type=float,default=0);p.add_argument("--threshold",type=float,default=.5);p.add_argument("--steps",type=int,default=200);a=p.parse_args()
    train_rows=scene(11,400);test_rows=scene(22,200,a.shift)
    w=train(train_rows,a.steps)
    r=evaluate(w,test_rows,a.threshold)
    print("weights",w);print(r)
    assert sum(r[k] for k in ("tp","tn","fp","fn"))==200
