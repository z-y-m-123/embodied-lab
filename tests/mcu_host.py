"""Exercise Arduino logic on a host stub, plus pure-C timing and scaling checks. No target SDK."""
from pathlib import Path
import tempfile
import subprocess as sp
import csv

ROOT = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as temp:
    out = Path(temp) / 'kit'
    sp.run(['node', ROOT/'examples/export_mcu.cjs', out], check=True)
    with (out/'pins.csv').open(encoding='utf-8-sig') as f:
        pins = list(csv.reader(f))[1:]
    assert [int(row[0]) for row in pins] == list(range(1,49))
    assert [pins[i-1][1] for i in (18, 34, 37)] == ['PB0','PA13','PA14']
    for sketch in (out/'arduino').glob('*/*.ino'):
        stub = '''
#include <cassert>
#include <cstdint>
enum {LED_BUILTIN=13, OUTPUT=1,HIGH=1,LOW=0,A0=14};
int raw=0, ticks=0, duty=-1, led=-1;
void pinMode(int,int){}
void delay(int t){ticks+=t;}
void analogWrite(int p,int d){assert(p==9 && d>=0 && d<=255); duty=d;}
int analogRead(int p){assert(p==A0);return raw;}
void digitalWrite(int p,int v){assert(p==13);led=v;}
struct Console{
 void begin(int n){assert(n==115200);}
 template<typename T> void print(T){}
 template<typename T> void println(T){}
} Serial;
'''
        check = {'uno':'loop();assert(led==0 && ticks==1000);',
                 'fade':'loop();assert(duty==192 && ticks==4000);',
                 'knob':'for(raw=0;raw<1024;raw++){loop();assert(duty==raw/4);}'}
        data = stub+sketch.read_text(encoding='utf8')+'\nint main(){setup();'+check[sketch.stem]+'}'
        sp.run(['g++','-x','c++','-std=c++17','-o',out/'sim','-'],input=data,text=True,check=True)
        sp.run([out/'sim'],check=True)
    # Only host arithmetic, not a target firmware build.
    code = '''
#include <stdint.h>
#include <assert.h>
int main(void){
  uint32_t born=UINT32_MAX-50;
  assert((uint32_t)(49U-born)==100U);
  assert((uint32_t)(54U-born)>100U);
  assert((uint16_t)(14-65530)==20);
  for(uint32_t raw=0;raw<=4095;raw++)assert(raw*999U/4095U<1000);
  return 0;
}'''
    sp.run(['gcc','-x','c','-std=c11','-o',out/'math','-'],input=code,text=True,check=True)
    sp.run([out/'math'],check=True)
    print('OK: pin CSV, host Arduino stubs, counter wrap, command timeout and ADC bounds')
