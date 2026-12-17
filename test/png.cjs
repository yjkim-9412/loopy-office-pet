// Shared by the sprite tests: decodes an 8-bit RGBA, non-interlaced PNG into raw pixels (no tests here).
const assert=require('node:assert/strict');
const fs=require('node:fs'),zlib=require('node:zlib');
function readRGBA(file){
  const buf=fs.readFileSync(file);
  const width=buf.readUInt32BE(16),height=buf.readUInt32BE(20),idat=[];
  assert.equal(buf[24],8);assert.equal(buf[25],6);assert.equal(buf[28],0);
  for(let at=8;at<buf.length;){
    const len=buf.readUInt32BE(at),type=buf.toString('ascii',at+4,at+8);
    if(type==='IDAT')idat.push(buf.subarray(at+8,at+8+len));
    at+=12+len;
  }
  const raw=zlib.inflateSync(Buffer.concat(idat)),stride=width*4,out=Buffer.alloc(stride*height);
  for(let y=0;y<height;y++){
    const filter=raw[y*(stride+1)],line=raw.subarray(y*(stride+1)+1,(y+1)*(stride+1));
    for(let x=0;x<stride;x++){
      const a=x>=4?out[y*stride+x-4]:0,b=y?out[(y-1)*stride+x]:0,c=x>=4&&y?out[(y-1)*stride+x-4]:0;
      let pred=filter===1?a:filter===2?b:filter===3?(a+b)>>1:0;
      if(filter===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);pred=pa<=pb&&pa<=pc?a:pb<=pc?b:c;}
      out[y*stride+x]=(line[x]+pred)&255;
    }
  }
  return {width,height,px:out};
}
module.exports={readRGBA};
