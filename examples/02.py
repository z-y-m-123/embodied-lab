# 变换与逆变换
# 代入 (1, 0)，先旋转 90° 再平移。反算应回到起点。
def forward(x,y):
    return 2-y, x
def inverse(u,v):
    return v, 2-u
for p in [(1,0),(0,2),(-1,4)]:
    print(p, forward(*p))
    assert inverse(*forward(*p)) == p
