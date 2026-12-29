"""Original protocol shared with packet.cpp, plus local nonblocking IPC exercise."""
import struct
import socket
import selectors
import time

def crc16(data):
    crc=0xffff
    for b in data:
        crc ^= b << 8
        for _ in range(8):
            crc=((crc << 1) ^ (0x1021 if crc & 0x8000 else 0)) & 0xffff
    return crc

def encode(seq, stamp, range_mm, speed_mm_s):
    payload=struct.pack("<BBIHh", 0xa5, seq, stamp, range_mm, speed_mm_s)
    return payload+struct.pack("<H",crc16(payload))

def parse(frame):
    if len(frame)!=12 or frame[0]!=0xa5 or struct.unpack_from("<H",frame,10)[0]!=crc16(frame[:10]):
        raise ValueError("bad frame")
    _,seq,stamp,rng,speed=struct.unpack("<BBIHh",frame[:10])
    return seq,stamp,rng,speed

def receive(timeout=0.1, send=True):
    """Socketpair is local to the process; no port/network and no hardware."""
    tx,rx=socket.socketpair()
    with tx,rx,selectors.DefaultSelector() as sel:
        rx.setblocking(False)
        sel.register(rx,selectors.EVENT_READ)
        if send:
            data=encode(7,120,850,-100)
            tx.sendall(data[:5]);tx.sendall(data[5:])
        buf=bytearray()
        deadline=time.monotonic()+timeout
        while len(buf)<12:
            remaining=deadline-time.monotonic()
            if remaining<=0 or not sel.select(remaining):
                raise TimeoutError("frame deadline")
            try:
                part=rx.recv(12-len(buf))
            except BlockingIOError:
                continue
            if not part:
                raise EOFError("stream closed")
            buf.extend(part)
        return parse(bytes(buf))

if __name__=="__main__":
    print(encode(7,120,850,-100).hex())
    print(receive())
    try:
        receive(0.02,False)
    except TimeoutError:
        print("PASS: missing frame timeout")
