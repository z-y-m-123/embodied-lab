# 比较平均延迟和 P95
# 这里用最近秩法计算 P95。调节慢请求的个数，观察指标何时变化。
from math import ceil
for slow in [4,6]:
    ms=[20]*(100-slow)+[150]*slow
    p95=sorted(ms)[ceil(.95*len(ms))-1]
    print(sum(ms)/len(ms),p95,max(ms))
