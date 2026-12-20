# 理解 A* 的候选顺序
# 这是一次候选排序，尚未执行完整的路径搜索。把启发值设为 0 再试。
frontier = {"A":(4,6),"B":(7,2)}
for weight in (1,0):
    score = {k:g+weight*h
             for k,(g,h) in frontier.items()}
    print(score,min(score,key=score.get))
