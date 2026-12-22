/* 主机练习，单线程顺序模拟。真实中断并发需另行保证同步。
   cc -std=c11 -Wall -Wextra -Werror examples/led_queue.c -o /tmp/led_queue
   /tmp/led_queue */
#include <assert.h>
#include <stdint.h>
#include <stdio.h>

static uint8_t ring[8];
static unsigned rd, wr, lost;
static int led, pending = -1;

static void receive(uint8_t b) {
    unsigned next = (wr + 1) % 8;
    if (next == rd) {
        ++lost;
        rd = wr;           /* 清掉失去边界的积压，只保留之后的完整行 */
        pending = -2;
        if (b == '\n') pending = -1;
        return;
    }
    ring[wr] = b;
    wr = next;
}

static void drain(void) {
    while (rd != wr) {
        uint8_t b = ring[rd];
        rd = (rd + 1) % 8;
        if (b == '\n') {
            if (pending >= 0) led = pending;
            pending = -1;
        } else {
            pending = (pending == -1 && (b == '0' || b == '1')) ? b - '0' : -2;
        }
    }
}

static void burst(const char *s) {
    while (*s) receive((uint8_t)*s++);
    drain();
    printf("PB0=%d  pending=%d  overflow_events=%u\n", led, pending, lost);
}

int main(void) {
    burst("1");     assert(!led && pending == 1);
    burst("X\n");   assert(!led && pending == -1);
    burst("1\n");   assert(led);
    burst("0\n1\n0\n"); assert(!led && !lost);
    burst("ABCDEFGH1\n"); assert(!led && lost == 1);
    burst("1\n");   assert(led);
    burst("0000000\n0\n"); assert(!led && lost == 2);
    return 0;
}
