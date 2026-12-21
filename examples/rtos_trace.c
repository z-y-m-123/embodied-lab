// Host-only scheduling model. Run: cc -std=c11 rtos_trace.c -o trace && ./trace
// Input: log duration, control duration, policy (0=serial, 1=chunks, 2=preempt).
// A row reports policy, job number, release, start, finish, deadline (ms).
#include <stdio.h>
#include <stdlib.h>
int main(int argc, char **argv) {
    int work = argc > 1 ? atoi(argv[1]) : 8;
    int cost = argc > 2 ? atoi(argv[2]) : 2;
    int first = argc > 3 ? atoi(argv[3]) : 0;
    int last = argc > 3 ? first : 2;
    if (work < 0 || work > 14 || cost < 1 || cost > 7 || first < 0 || last > 2)
        return 2;
    puts("policy,job,release,start,finish,deadline");
    for (int policy = first; policy <= last; ++policy) {
        int busy = work, now = 0;
        for (int job = 1; job <= 4; ++job) {
            int release = 1 + (job - 1) * 5;
            while (now < release && busy > 0) {
                int take = policy == 0 ? busy : (policy == 1 && busy > 1 ? 2 : 1);
                busy -= take;
                now += take;
            }
            if (now < release) now = release;
            int start = now;
            now += cost;
            printf("%d,%d,%d,%d,%d,%d\n", policy, job, release, start, now, release+5);
        }
    }
    return 0;
}
