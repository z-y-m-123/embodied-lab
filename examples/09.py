# 从车体目标反算轮速
# 车体目标设为 0.3 m/s 和 0.5 rad/s。在差速实验核对结果。
v, w, track = 0.3, 0.5, 0.4
left  = v-w*track/2
right = v+w*track/2
print(round(left,3),round(right,3))
assert abs((right-left)/track-w)<1e-9
