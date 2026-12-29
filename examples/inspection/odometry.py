"""Original differential drive calibration exercise (no ROS or hardware)."""
from math import sin,cos,isclose

def step(x,y,theta,dl,dr,track):
    if track<=0:
        raise ValueError("positive track width needed")
    ds=(dl+dr)/2
    dtheta=(dr-dl)/track
    # Midpoint approximation for small angular increment.
    return x+ds*cos(theta+dtheta/2),y+ds*sin(theta+dtheta/2),theta+dtheta

def run(track=0.30, right_scale=1.00, ticks=100):
    x=y=theta=0.
    for _ in range(ticks):
        x,y,theta=step(x,y,theta,0.01,0.01*right_scale,track)
    return x,y,theta

def main():
    x,y,theta=run()
    assert isclose(x,1,abs_tol=1e-10) and y==0 and theta==0
    x,y,theta=run(right_scale=1.02)
    assert y>0.03 and theta>0.06
    print("straight",run(),"right wheel +2%",(x,y,theta))
    print("PASS: sign and scale test")
if __name__=="__main__":
    main()
