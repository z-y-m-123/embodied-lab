# 定时器参数
# 限定向上计数的 PWM 模式，分别修改自动重装值和比较值。
clock, psc = 72_000_000, 71
for arr, ccr in [(999,250),(499,250),(499,125)]:
    hz = clock / (psc+1) / (arr+1)
    print(hz, "Hz", ccr/(arr+1)*100, "%")
