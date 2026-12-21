// C11. Count rising and falling edges in a simulated 1 ms window.
// This independent reference runs in 0.5 us steps and uses no STM32 headers.
#include <stdio.h>
int main(void) {
    puts("ccr3,mode,period_ticks,high_ticks");
    for (unsigned c = 0; c <= 1000; c += 25) {
        for (unsigned mode = 0; mode < 4; ++mode) {
            const unsigned txstep = mode == 3 ? 1 : 2;
            const unsigned rxstep = mode == 3 ? 1 : mode == 2 ? 4 : 2;
            int last = -1, prev = 0, high = -1, period = -1;
            for (int i = 0; i <= 2000; ++i) {
                int bit = mode != 1 && (i / txstep) % 1000 < c;
                if (bit && !prev) {
                    if (last >= 0) {
                        period = (i - last) / rxstep;
                        break;
                    }
                    last = i;
                }
                if (!bit && prev && last >= 0) high = (i - last) / rxstep;
                prev = bit;
            }
            printf("%u,%u,%d,%d\n", c, mode, period, high);
        }
    }
    return 0;
}
