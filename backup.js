function checkBackup(v){
  const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
  const int=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
  const day=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x);
  const result=x=>obj(x)&&byId.has(x.id)&&day(x.day)&&int(x.xp)&&['ok','self','aided'].every(k=>typeof x[k]==='boolean');
  if(!obj(v)||v.version!==1||!int(v.xp)||!obj(v.clears)||!Object.entries(v.clears).every(([k,n])=>/^[1-7]\.[0-3]$/.test(k)&&int(n,3)&&n>0))return false;
  if(!Array.isArray(v.log)||!v.log.every(result)||!obj(v.review)||!Object.entries(v.review).every(([k,x])=>byId.has(k)&&obj(x)&&day(x.due)&&int(x.streak)))return false;
  if(!Array.isArray(v.book)||!v.book.every(k=>byId.has(k))||!Array.isArray(v.reports)||!v.reports.every(x=>obj(x)&&Number(x.year)>=2015&&Number(x.year)<=2025&&Number.isFinite(x.score)&&Number.isFinite(x.max)))return false;
  if(v.last&&(!obj(v.last)||!int(v.last.star,3)||!int(v.last.right)||!int(v.last.total)||!int(v.last.xp)||!int(v.last.f,7)||v.last.f<1||!day(v.last.day)))return false;
  const u=v.session;if(u==null)return true;
  return obj(u)&&['stage','train','review'].includes(u.mode)&&int(u.f,7)&&u.f>0&&int(u.s,3)&&Array.isArray(u.ids)&&u.ids.length>0&&u.ids.every(k=>byId.has(k))&&int(u.i,u.ids.length-1)&&obj(u.values)&&Object.values(u.values).every(x=>typeof x==='string')&&Array.isArray(u.results)&&u.results.every(result)&&u.results.length===u.i+(u.judged?1:0)&&Array.isArray(u.helps)&&u.helps.every(k=>['hint','formula','knowledge'].includes(k));
}
