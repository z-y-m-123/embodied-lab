# 检查断连检测边界
# 假设超过 100 ms 没有新数据就报告超时。用 99、100、101 ms 保护边界。
def stale(now,last):
    return now-last>100
cases=[(99,False),(100,False),(101,True)]
for age,expected in cases:
    assert stale(500+age,500)==expected
    print(age,expected)
