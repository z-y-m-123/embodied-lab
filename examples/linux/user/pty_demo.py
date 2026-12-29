"""No hardware required: use a Linux pseudo terminal, with a finite read deadline."""
import os
import pty
import select
import time
import tty

master, slave = pty.openpty()
try:
    tty.setraw(slave)
    print("PTY:", os.ttyname(slave))
    # Write bytes in two pieces; the receiver may combine them or split them.
    assert os.write(master, b"42,") == 3
    assert os.write(master, b"OK\n") == 3
    buf = bytearray()
    deadline = time.monotonic() + 1
    while b"\n" not in buf:
        remaining = deadline - time.monotonic()
        if remaining <= 0 or not select.select([slave], [], [], remaining)[0]:
            raise TimeoutError("no complete frame")
        data = os.read(slave, 2)
        if not data:
            raise EOFError("PTY ended")
        buf.extend(data)
    line, tail = bytes(buf).split(b"\n", 1)
    assert line == b"42,OK" and not tail
    print("frame:", line.decode("ascii"))
    print("PASS: newline framed")
finally:
    os.close(slave)
    os.close(master)
