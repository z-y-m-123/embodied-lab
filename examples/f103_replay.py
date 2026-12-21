"""Run offline with Python 3. No serial port or development board is needed."""
from dataclasses import dataclass


@dataclass
class Parser:
    state: int = 0
    data: int = 0
    last_ms: int = 0

    def feed(self, now_ms, byte):
        if now_ms - self.last_ms > 20:
            self.state = 0
        self.last_ms = now_ms
        if self.state == 0:
            self.state = int(byte == 0xAA)
        elif self.state == 1:
            self.data, self.state = byte, 2
        elif byte == 0xAA ^ self.data:
            self.state = 0
            return self.data
        else:
            self.state = int(byte == 0xAA)
        return None


def decode(parts):
    parser = Parser()
    result = []
    for start, data in parts:
        for offset, byte in enumerate(bytes.fromhex(data)):
            value = parser.feed(start + offset, byte)
            if value is not None:
                result.append(value)
    return result


def signed16(word):
    return word - 65536 if word >= 32768 else word


def measure(prev, current, high, low):
    delta = signed16((current - prev) % 65536)
    return delta, delta * 15, signed16(high * 256 + low) / 16384


if __name__ == "__main__":
    trials = [
        ([(0, "AA 32"), (3, "98")], [50]),
        ([(0, "AA 32 00 AA 05 AF")], [5]),
        ([(0, "AA 32"), (30, "98")], []),
        ([(0, "AA 00 AA AA 05 AF")], [0, 5]),
    ]
    for stream, expected in trials:
        actual = decode(stream)
        assert actual == expected
        print(stream, "=>", actual)
    values = measure(65534, 2, 0xC0, 0x00)
    assert values == (4, 60, -1.0)
    assert measure(2, 65534, 0x40, 0) == (-4, -60, 1.0)
    print("计数差 / rpm / g", values)
