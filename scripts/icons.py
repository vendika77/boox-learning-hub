import struct,zlib,pathlib
def chunk(t,d):
    return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
for n in (192,512):
    rows=[]
    for y in range(n):
        row=bytearray([0])
        for x in range(n):
            a,b=x*192/n,y*192/n
            ink=(30<=a<=162 and 40<=b<=152 and (a<38 or a>154 or b<48 or b>144 or 92<=a<=100))
            row.extend([0 if ink else 255]*3)
        rows.append(row)
    png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',n,n,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(rows)))+chunk(b'IEND',b'')
    pathlib.Path(f'icon-{n}.png').write_bytes(png)
