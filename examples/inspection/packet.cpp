// Original classroom protocol. No hardware or existing product protocol.
#include <array>
#include <cassert>
#include <cstdint>
#include <iomanip>
#include <iostream>
using Packet = std::array<std::uint8_t, 12>;
static std::uint16_t crc16(const Packet& b) {
    std::uint16_t crc=0xffff;
    for (std::size_t i=0;i<10;i++) {
        crc ^= static_cast<std::uint16_t>(b[i]) << 8;
        for(int j=0;j<8;j++) crc = static_cast<std::uint16_t>(
            (crc & 0x8000) ? ((crc << 1)^0x1021) : (crc << 1));
    }
    return crc;
}
static void put(Packet& b,std::size_t i,std::uint32_t n,std::size_t count) {
    for(std::size_t j=0;j<count;j++) b[i+j]=static_cast<std::uint8_t>(n>>(8*j));
}
static std::uint32_t get(const Packet& b,std::size_t i,std::size_t count) {
    std::uint32_t n=0;
    for(std::size_t j=0;j<count;j++) n|=static_cast<std::uint32_t>(b[i+j])<<(8*j);
    return n;
}
static Packet encode(std::uint8_t seq,std::uint32_t stamp,std::uint16_t range,
                     std::int16_t velocity) {
    Packet b{};
    b[0]=0xa5; b[1]=seq;
    put(b,2,stamp,4); put(b,6,range,2);
    put(b,8,static_cast<std::uint16_t>(velocity),2);
    put(b,10,crc16(b),2);
    return b;
}
static bool valid(const Packet& b) {return b[0]==0xa5 && get(b,10,2)==crc16(b);}
int main() {
    const auto p=encode(7,120,850,-100);
    assert(valid(p)); assert(get(p,2,4)==120 && get(p,6,2)==850 && get(p,8,2)==65436);
    auto broken=p; broken[6]^=1; assert(!valid(broken));
    for(auto byte:p) std::cout << std::hex << std::setw(2) << std::setfill('0') << unsigned(byte);
    std::cout << "\nPASS: CRC bit flip rejected\n";
}
