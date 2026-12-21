"""复算工程实训台的理想读数。只读教学数据，不连接硬件。"""
from dataclasses import dataclass


def led_ma(high, output, connected, ohms=1000, vf=1.9):
    if ohms <= 0:
        raise ValueError("请保留限流电阻")
    return round(max(0, 3.3 - vf) * 1000 / ohms, 3) if high and output and connected else 0


def pulse_us(psc, arr, ccr, timer_hz=8_000_000):
    if timer_hz <= 0 or min(psc, arr, ccr) < 0 or ccr > arr + 1:
        raise ValueError("核对时钟、预分频和比较值")
    tick = (psc + 1) * 1_000_000 / timer_hz
    return tick * (arr + 1), tick * ccr


def buffer(reverse=False, increment=True):
    pins = [1.10, 2.20]
    if reverse:
        pins.reverse()
    memory = [0] * 4
    for i, volts in enumerate(pins * 2):
        memory[i if increment else 0] = round(volts * 4095 / 3.3)
    return memory


@dataclass(frozen=True)
class Trace:
    captured: int
    started: int
    finished: int
    received: int

    def replay(self):
        times = (self.captured, self.started, self.finished, self.received)
        stages = [end - start for start, end in zip(times, times[1:])]
        if min(stages) < 0:
            raise ValueError("时间顺序异常，先核对时钟")
        # 本例推理完成后立即发送。时效只是动作授权条件之一。
        return stages, sum(stages), sum(stages) <= 100


if __name__ == "__main__":
    for mode, closed in [(False, True), (True, False), (True, True)]:
        print("写高 / 推挽 / 回路 / mA", True, mode, closed, led_ma(True, mode, closed))
    for psc, ccr in [(15, 250), (7, 125), (7, 250)]:
        print("PSC / CCR / (周期, 高电平) µs", psc, ccr, pulse_us(psc, 999, ccr))
    print("DMA 逆序 / 不递增 / 正常", buffer(reverse=True), buffer(increment=False), buffer())
    for trace in [Trace(1000, 1150, 1200, 1210), Trace(1000, 1010, 1060, 1220),
                  Trace(1000, 1010, 1060, 1070)]:
        print("[排队, 推理, 链路] ms / 帧龄 / 时效合格", trace.replay())
