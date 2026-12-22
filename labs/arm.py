from math import acos, atan2, cos, sin, hypot

a, b = 120, 80  # mm

def fk(q1, q2):
    x = a*cos(q1) + b*cos(q1 + q2)
    y = a*sin(q1) + b*sin(q1 + q2)
    return x, y

def ik(x, y, sign=1):
    r = hypot(x, y)
    if not abs(a-b) <= r <= a+b:
        return None
    c = (r*r - a*a - b*b) / (2*a*b)
    q2 = sign * acos(max(-1, min(1, c)))
    q1 = atan2(y, x) - atan2(b*sin(q2), a + b*cos(q2))
    return q1, q2

inside = [(40,0), (200,0), (100,0), (0,150),
          (-90,60), (-80,-60), (60,-80)]
outside = [(0,0), (20,0), (220,0)]
for x, y in inside:
    for sign in (1, -1):
        q = ik(x, y, sign)
        u, v = fk(*q)
        error = hypot(u-x, v-y)
        print((x,y), sign, round(error, 6), "mm")
        assert error < 0.1
for p in outside:
    assert ik(*p) is None
print("10 points passed")
