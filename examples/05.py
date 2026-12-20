# 定位超期任务
# 逐行比较计划释放时刻和完成时刻。单位为毫秒。
runs = [(0,0,2),(5,6,9),(10,13,16)]
for due,start,end in runs:
    print("delay",start-due,"response",end-due,
          "miss",end-due>5)
