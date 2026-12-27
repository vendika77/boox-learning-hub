export const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const fresh=()=>({lang:'id',tasks:{},cards:[],notes:{}});
export function review(card,known,now=Date.now()){const interval=known?Math.min(365,Math.max(1,(card.interval||0)*2)):0;return {...card,interval,due:now+(known?interval*86400000:600000)};}
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.getPrototypeOf(v)===Object.prototype;
const exact=(v,keys)=>record(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const dateKey=k=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isFinite(Date.parse(k+'T00:00:00Z'))&&new Date(k+'T00:00:00Z').toISOString().slice(0,10)===k;
const map=(v,check)=>record(v)&&Object.keys(v).length<=10000&&Object.entries(v).every(([k,x])=>dateKey(k)&&check(x));
const str=(v,max)=>typeof v==='string'&&v.length<=max;
export function validate(s){return exact(s,['lang','tasks','cards','notes'])&&['id','en'].includes(s.lang)&&map(s.tasks,a=>Array.isArray(a)&&a.length===4&&a.every(v=>typeof v==='boolean'))&&Array.isArray(s.cards)&&s.cards.length<=10000&&s.cards.every(c=>exact(c,['front','back','due','interval'])&&str(c.front,2000)&&c.front.trim().length>0&&str(c.back,10000)&&c.back.trim().length>0&&Number.isSafeInteger(c.due)&&c.due>=0&&Number.isInteger(c.interval)&&c.interval>=0&&c.interval<=365)&&map(s.notes,v=>str(v,100000));}
