# 检查示范时间对齐
# 选择图像时刻起 100 ms 内的动作。改变时间偏移，看错位对配对的影响。
actions = list(range(0,300,20))
for frame in (0,100,200):
    seq=[t for t in actions if frame<=t<frame+100]
    print(frame,seq)
    assert len(seq)==5
