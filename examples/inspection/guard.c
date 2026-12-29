// Portable MCU deadline contract, desktop C. No real motor commands are sent.
#include <stdint.h>
#include <stdbool.h>
#include <assert.h>
#include <stdio.h>
typedef struct { uint32_t stamp_ms; int16_t speed_mm_s; bool valid; } Cmd;
static int16_t command_at(uint32_t now_ms, Cmd c, uint32_t ttl_ms) {
    // Local monotonic tick domain, windows and TTL < 2^31 ms.
    const uint32_t age=now_ms-c.stamp_ms;
    if (!c.valid || age>ttl_ms || age>=0x80000000u) return 0;
    if (c.speed_mm_s<0 || c.speed_mm_s>300) return 0;
    return c.speed_mm_s;
}
int main(void) {
    Cmd c={100,200,true};
    assert(command_at(220,c,120)==200);
    assert(command_at(221,c,120)==0);
    assert(command_at(99,c,120)==0);
    c.stamp_ms=UINT32_MAX-9;
    assert(command_at(10,c,120)==200); // elapsed 20 ms across wrap
    c.valid=false; assert(command_at(10,c,120)==0);
    c.valid=true;c.speed_mm_s=301;assert(command_at(10,c,120)==0);
    puts("PASS: deadline, future stamp, tick wrap, invalid command, speed limit");
}
