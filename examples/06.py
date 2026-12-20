# 解析一帧小端数据
# 本例只验证长度、字节序和新鲜度。时间戳假设已经同步，序号不回绕。
import struct
packet = struct.pack("<HIh",58,1000,-250)
assert len(packet)==8
seq,stamp,speed = struct.unpack("<HIh",packet)
for now in (1020,1100):
    valid = seq>57 and 0<=now-stamp<=50
    print(now,valid,speed/1000,"m/s")
