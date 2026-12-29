#include <assert.h>
#include <stdio.h>
#include "frame.h"
int main(void)
{
    const uint8_t normal[2] = {0x34, 0x12};
    const uint8_t max[2] = {0xff, 0xff};
    const uint8_t zero[2] = {0, 0};
    assert(decode_u16(normal) == 4660);
    assert(decode_u16(max) == 65535);
    assert(decode_u16(zero) == 0);
    printf("decoded=%u\n", (unsigned)decode_u16(normal));
    puts("PASS: 3 boundary checks");
    return 0;
}
