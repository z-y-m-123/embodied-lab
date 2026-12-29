#ifndef EDUSOC_FRAME_H
#define EDUSOC_FRAME_H
#include <stdint.h>
/* A two-byte little-endian unsigned field, independent of host endianness. */
uint16_t decode_u16(const uint8_t bytes[2]);
#endif
