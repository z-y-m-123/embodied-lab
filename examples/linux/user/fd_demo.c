/* Linux userspace: file descriptor, short reads, EOF and errno. */
#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

int main(int argc, char **argv)
{
    if (argc != 2) { fprintf(stderr, "usage: %s file\n", argv[0]); return 2; }
    int fd = open(argv[1], O_RDONLY);
    if (fd < 0) { perror("open"); return 1; }
    printf("fd=%d\n", fd);
    char buf[4];
    size_t total = 0;
    for (;;) {
        ssize_t n = read(fd, buf, sizeof buf);
        if (n < 0 && errno == EINTR) continue;
        if (n < 0) { perror("read"); close(fd); return 1; }
        if (n == 0) { puts("EOF"); break; }
        printf("read=%zd: ", n);
        fwrite(buf, 1, (size_t)n, stdout);
        putchar('\n');
        total += (size_t)n;
    }
    if (close(fd) < 0) { perror("close"); return 1; }
    printf("total=%zu\n", total);
    return 0;
}
