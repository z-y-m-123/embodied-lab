/* A pipe carries bytes, not messages. Reassemble fixed three-byte frames. */
#include <errno.h>
#include <stdio.h>
#include <unistd.h>
int main(void)
{
    int p[2];
    if (pipe(p) < 0) { perror("pipe"); return 1; }
    /* Small known payload; guaranteed to fit in a fresh Linux pipe. */
    if (write(p[1], "ABCDEF", 6) != 6) { perror("write"); return 1; }
    if (close(p[1]) < 0) { perror("close writer"); return 1; }
    char chunk[2], frame[3];
    size_t used = 0, frames = 0;
    for (;;) {
        ssize_t n = read(p[0], chunk, sizeof chunk);
        if (n < 0 && errno == EINTR) continue;
        if (n < 0) { perror("read"); return 1; }
        if (n == 0) break;
        printf("chunk=%zd\n", n);
        for (ssize_t i = 0; i < n; ++i) {
            frame[used++] = chunk[i];
            if (used == sizeof frame) {
                printf("frame=%.*s\n", (int)sizeof frame, frame);
                ++frames;
                used = 0;
            }
        }
    }
    close(p[0]);
    printf("frames=%zu trailing=%zu\n", frames, used);
    return frames == 2 && used == 0 ? 0 : 1;
}
