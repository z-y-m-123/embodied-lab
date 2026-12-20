# 测一次调度偏差
# 使用单调时钟测量 10 ms 休眠的实际耗时，结果随负载而变。
import time
samples=[]
for _ in range(30):
    start=time.monotonic_ns()
    time.sleep(0.01)
    samples.append((time.monotonic_ns()-start)/1e6)
print("min / max (ms)",min(samples),max(samples))
