CC ?= cc
CFLAGS ?= -std=c11 -g -O0 -Wall -Wextra -Werror
.PHONY: all check clean
all: fd_demo frame_demo stream_demo device_test
fd_demo: fd_demo.c
	$(CC) $(CFLAGS) $< -o $@
frame_demo: frame_demo.o frame.o
	$(CC) $(CFLAGS) $^ -o $@
frame_demo.o: frame_demo.c frame.h
	$(CC) $(CFLAGS) -c $< -o $@
frame.o: frame.c frame.h
	$(CC) $(CFLAGS) -c $< -o $@
stream_demo: stream_demo.c
	$(CC) $(CFLAGS) $< -o $@
device_test: device_test.c
	$(CC) $(CFLAGS) $< -o $@
check: all
	./frame_demo
	./stream_demo
	python3 pty_demo.py
clean:
	$(RM) fd_demo frame_demo stream_demo device_test frame_demo.o frame.o
