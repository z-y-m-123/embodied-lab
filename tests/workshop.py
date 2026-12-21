"""在桌面机对照网站的测量案例，测试时效边界和错误输入。"""
import runpy
from pathlib import Path

lab = runpy.run_path(str(Path(__file__).resolve().parents[1] / "examples" / "workshop.py"))
led, pulse, buf, trace = (lab[k] for k in ("led_ma", "pulse_us", "buffer", "Trace"))
assert led(True, True, True) == 1.4 and led(True, True, True, 2000) == 0.7
assert not any(led(*flags) for flags in [(False, True, True), (True, False, True), (True, True, False)])
assert pulse(7, 999, 250) == (1000, 250)
assert pulse(15, 999, 250) == (2000, 500)
assert pulse(7, 999, 125) == (1000, 125)
assert buf() == [1365, 2730] * 2
assert buf(True) == [2730, 1365] * 2
assert buf(False, False) == [2730, 0, 0, 0]
assert trace(1000, 1010, 1060, 1220).replay() == ([10, 50, 160], 220, False)
for age in (99, 100, 101):
    assert trace(1000, 1010, 1060, 1000 + age).replay()[2] == (age <= 100)
for invalid in (lambda: led(True, True, True, 0), lambda: pulse(1, 2, 10),
                lambda: trace(10, 9, 20, 40).replay()):
    try:
        invalid()
    except ValueError:
        continue
    raise AssertionError("应拒绝错误参数")
print("OK: LED, PWM, DMA and timestamp replay")
