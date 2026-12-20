# 检测采样停顿
# 找出 20 到 45 ms 之间的异常间隔。
t = [0, 10, 20, 45]
gaps = [b-a for a,b in zip(t,t[1:])]
assert all(d > 0 for d in gaps)
print([d for d in gaps if d > 12])
print(round(1000*len(gaps)/sum(gaps),2))
