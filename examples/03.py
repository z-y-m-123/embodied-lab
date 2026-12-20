# 估算供电与量化
# 把效率从 90% 换到 75%，比较输入功率。
for eta in [0.90,0.75]:
    print(round(5*2/eta,2), "W")
for bits in [10,12]:
    print(round(3300/(2**bits),3), "mV/code")
