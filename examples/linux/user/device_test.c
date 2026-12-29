/* Run ONLY in the teaching VM after edusoc_char.ko is loaded.
 * This deliberately targets one private, software-only misc device. */
#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

#define DEVICE "/dev/edusoc_lab"
int main(void)
{
    const char payload[] = "ABCDEF";
    char oversized[65] = {0};
    char out[sizeof payload] = {0};
    int fd = open(DEVICE, O_RDWR | O_CLOEXEC);
    if (fd < 0) { perror("open " DEVICE); return 1; }
    int result = 1;
    if (write(fd, payload, sizeof payload - 1) != sizeof payload - 1) {
        perror("write payload"); goto done;
    }
    /* Read in 2-byte pieces, respecting actual length. */
    size_t total = 0;
    while (total < sizeof payload - 1) {
        size_t remaining = sizeof payload - 1 - total;
        ssize_t n = read(fd, out + total, remaining < 2 ? remaining : 2);
        if (n < 0 && errno == EINTR) continue;
        if (n <= 0) { fprintf(stderr, "short/failed read\n"); goto done; }
        total += (size_t)n;
    }
    if (memcmp(out, payload, sizeof payload - 1) != 0) {
        fprintf(stderr, "payload mismatch\n"); goto done;
    }
    if (read(fd, out, 1) != 0) {
        fprintf(stderr, "expected EOF\n"); goto done;
    }
    errno = 0;
    if (write(fd, oversized, sizeof oversized) != -1 || errno != EMSGSIZE) {
        fprintf(stderr, "expected EMSGSIZE\n"); goto done;
    }
    /* A rejected write must not disturb the previous content. New open -> offset 0. */
    int second = open(DEVICE, O_RDONLY | O_CLOEXEC);
    if (second < 0) { perror("reopen"); goto done; }
    char check[6];
    ssize_t n = read(second, check, sizeof check);
    close(second);
    if (n != (ssize_t)sizeof check || memcmp(check, payload, sizeof check) != 0) {
        fprintf(stderr, "rejected write changed data\n"); goto done;
    }
    puts("PASS: round trip, EOF, EMSGSIZE, preserved data");
    result = 0;
done:
    close(fd);
    return result;
}
