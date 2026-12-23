import {createHmac,randomBytes,timingSafeEqual} from 'node:crypto';

export function setupKey(bytes=randomBytes(20)) {
  const bits=Array.from(bytes,b=>b.toString(2).padStart(8,'0')).join('');
  return bits.match(/.{5}/g).map(group=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[parseInt(group,2)]).join('');
}

// RFC 6238, six digits, 30 seconds. Only the current time step is accepted.
export function verify(bytes,code,now=Date.now()) {
  if(typeof code!=='string'||!/^\d{6}$/.test(code)) return null;
  const step=Math.floor(now/30000);
  const counter=Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(step));
  const digest=createHmac('sha1',bytes).update(counter).digest();
  const number=(digest.readUInt32BE(digest[19]&15)&0x7fffffff)%1000000;
  return timingSafeEqual(Buffer.from(String(number).padStart(6,'0')),Buffer.from(code))?step:null;
}
