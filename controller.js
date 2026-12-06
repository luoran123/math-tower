const qrURL='https://luoran123.github.io/math-tower/';
let pending=null;
function start(ids,f,s,mode){
  if(!ids.length)return toast('本层题库尚未载入。');
  const open=()=>{S.session={ids,f,s,mode,i:0,values:{},results:[],helps:[],submitted:false,judged:false};persist();go('play')};
  if(S.session){pending=open;dialog('<h2>已有未完成的挑战</h2><p>开始新挑战将替换当前答题草稿，已获得的经验仍保留。</p>'+act('继续原挑战','resume')+act('开始新挑战','replace'));return}
  open()
}
function play(){
  const u=S.session;if(!u)return home();const q=byId.get(u.ids[u.i]);if(!q)return '<p>本题数据未加载，请重新打开游戏。</p>';
  const helpers={hint:['提示卡',q.hint],formula:['公式卡',q.formula],knowledge:['知识卡',q.topic]};
  const fields=q.steps.map((st,j)=>`<div class="stepblock"><label class="fieldlabel" for="v${j}">${st.label}</label>${st.options?st.options.map((opt,k)=>`<button class="choice ${u.values[j]===opt?'sel':''}" data-act="choose" data-j="${j}" data-k="${k}" ${u.submitted?'disabled':''}><b>${String.fromCharCode(65+k)}</b>${opt}</button>`).join(''):`<input class="field" id="v${j}" data-step="${j}" value="${escapeText(u.values[j])}" ${u.submitted?'readonly':''}>${u.submitted?'':`<div class="keys">${['/','√','^','_','∫','lim','→','π','∞','(',')'].map(v=>act(v,'symbol','',`data-j="${j}" data-v="${v}"`)).join('')}</div>`}`}</div>`).join('');
  const ref=q.steps.map(x=>x.answer).join('；');
  const feedback=u.submitted?`<div class="feedback ${u.results[u.i]?.ok?'':'miss'} mt"><h3>${u.judged?(u.results[u.i].ok?'回答正确':'已记入错题本'):'请核对解题过程'}</h3><p><b>参考答案</b>　${ref}</p><p>${q.solution}</p><p><b>易错点</b>　${q.pitfall}</p>${u.judged?`<p>本题 +${u.results[u.i].xp} XP</p>${act(u.i+1===u.ids.length?'查看结算':'下一题','advance','primary')}`:`<p>请对照以上步骤自评，记录会标为自评。</p>${act('过程与结果一致','selfok')}${act('仍需复习','selfno')}`}</div>`:'';
  return `<div class="narrow stack">${title(R.floors[q.floor-1][0],`${u.mode==='stage'?R.stages[u.s]:'复习训练'} · 第 ${u.i+1} / ${u.ids.length} 题`)}${progress(u.i+1,u.ids.length)}<section class="box"><div class="sectionline"><span class="tag">${R.types[q.type]} · ${q.topic}</span>${act(S.book.includes(q.id)?'已收藏':'☆ 收藏','bookmark','btnlink')}</div><p class="answer mt">${q.stem}</p><p class="source">${source(q)}</p>${q.image?`<details><summary>查看原卷题面</summary><img loading="lazy" decoding="async" class="answerimg" src="${escapeText(q.image)}" alt="本题原卷截图"></details>`:''}${fields}${q.type==='proof'?`<label for="proof">我的证明</label><textarea id="proof" class="field" data-step="proof" ${u.submitted?'readonly':''}>${escapeText(u.values.proof)}</textarea>`:''}<div class="tools mt">${Object.entries(helpers).map(([k,[label]])=>act(label,'help','sub',`data-k="${k}" ${u.submitted?'disabled':''}`)).join('')}</div>${u.helps.map(k=>`<p class="helper">${helpers[k][1]}</p>`).join('')}${feedback||act('提交作答','submit','primary mt')}</section></div>`
}
function judge(ok,self){const u=S.session;if(!u||u.judged)return;const id=u.ids[u.i],day=R.day(),aided=u.helps.length>0,xp=ok?(aided||self?10:20):3;
  const r={id,day,ok,self,aided,xp};S.log.push(r);u.results.push(r);S.xp+=xp;u.judged=true;
  if(!ok||S.review[id]){const prev=S.review[id],streak=ok&&!aided&&!self?(prev?.streak||0)+1:0;S.review[id]={streak,due:R.after(streak?Math.min(30,2**Math.min(streak,5)):!ok&&prev?0:1)}}
  persist();render()
}
function advance(){const u=S.session;if(!u?.judged)return;if(++u.i<u.ids.length){Object.assign(u,{values:{},helps:[],submitted:false,judged:false});persist();render();return}
 const right=u.results.filter(r=>r.ok).length,star=R.stars(right,u.ids.length,u.results.some(r=>r.aided)),k=R.key(u.f,u.s);
 if(u.mode==='stage'){S.clears[k]=Math.max(S.clears[k]||0,star);S.log.at(-1).finish=true}
 S.last={f:u.f,s:u.s,stage:u.mode==='stage',day:R.day(),star,right,total:u.ids.length,xp:u.results.reduce((n,r)=>n+r.xp,0)};S.session=null;persist();go('result')
}
function report(){const r=S.last;if(!r)return home();return `<div class="box narrow finish">${title(r.stage?'关卡完成':'训练完成')}<div class="summary-star">${'★'.repeat(r.star)+'☆'.repeat(3-r.star)}</div><p>答对 ${r.right} / ${r.total} 题，获得 ${r.xp} XP。</p><p class="lead">${r.stage&&r.s===3?R.floors[r.f-1][4]:'完成全部题目得一星，正确率达 70% 得二星，达 90% 且未用提示得三星。'}</p>${act('继续闯关','continue','primary')} ${act('查看错题','review')}</div>`}
function render(){let [path='home',n]=location.hash.slice(1).split('/');path=path||'home';
 const active=['floor','map'].includes(path)?'map':['play','train','review','book','exam','learn','result'].includes(path)?'learn':path;
 for(const el of [$('#topnav'),$('#bottomnav')])el.innerHTML=navs.map(([id,g,t])=>`<a href="#${id}" class="${id===active?'on':''}"><span aria-hidden="true">${g}</span>${t}</a>`).join('');
 if(path==='exam'){window.renderExams(main,{home:()=>go('home'),saveReport:r=>{if(!r.id||!S.reports.some(v=>v.id===r.id))S.reports.push(r);persist()}});return}
 main.innerHTML=({home,map:mapPage,floor:()=>floorPage(Number(n)),learn,train,me,play,result:report,review:()=>reviewPage(),book:()=>reviewPage(true)}[path]||home)();
}
function qr(){dialog(`<h2>手机扫码学习</h2><img class="qrimg" src="qr.png" alt="数学之塔网址二维码"><p class="note">在手机上打开网站，进度保存在手机浏览器。换设备时可通过「我的档案」导入备份。</p><div class="actions"><a class="sub" download="数学之塔.png" href="qr.png">下载二维码</a>${act('打印','print')}${act('复制网址','copy')}</div>`)}
function download(){let data={};for(const k of [storageKey,'tower.exam.v1']){let v=localStorage.getItem(k);if(v)data[k]=JSON.parse(v)}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({game:'math-tower',version:1,data})],{type:'application/json'}));a.download='数学之塔-'+R.day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
document.addEventListener('input',e=>{if(e.target.hasAttribute('data-step')&&S.session&&!S.session.submitted){S.session.values[e.target.dataset.step]=e.target.value;persist()}});
document.addEventListener('change',async e=>{if(e.target.id!=='backupfile'||!e.target.files.length)return;try{let b=JSON.parse(await e.target.files[0].text()),v=b.data?.[storageKey];if(b.game!=='math-tower'||!checkBackup(v))throw Error();pending=()=>{S=Object.assign(baseState(),v);persist();if(b.data['tower.exam.v1'])localStorage.setItem('tower.exam.v1',JSON.stringify(b.data['tower.exam.v1']));else localStorage.removeItem('tower.exam.v1');render();toast('备份已恢复')};dialog('<h2>恢复备份？</h2><p>这会替换本设备当前学习记录和考试草稿。</p>'+act('恢复此备份','replace'))}catch{toast('文件不是可用的数学之塔备份')}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const {act:a,n,s,k,j,id}=b.dataset,u=S.session,q=u&&byId.get(u.ids[u.i]);
 if(['map','learn','home','review','book','exam','train'].includes(a))return go(a);
 switch(a){
 case 'floor':return go('floor/'+n);
 case 'continue':if(u)return go('play');{const [f,t]=R.next(S.clears);return start(R.setFor(bank,f,t),f,t,'stage')}
 case 'stage':if(R.isOpen(S.clears,+n,+s))start(R.setFor(bank,+n,+s),+n,+s,'stage');break;
 case 'random':{let pool=bank.filter(q=>q.floor===+n);for(let i=pool.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}const recent=new Set(S.log.slice(-5).map(r=>r.id));pool.sort((a,b)=>Number(recent.has(a.id))-Number(recent.has(b.id)));return start(pool.slice(0,5).map(q=>q.id),+n,0,'train')}
 case 'one':return start([id],byId.get(id).floor,0,'review');
 case 'close':modal.close();break;case 'replace':modal.close();pending?.();pending=null;break;case 'resume':modal.close();go('play');break;
 case 'choose':if(!u.submitted){u.values[j]=q.steps[j].options[k];persist();render()}break;
 case 'symbol':{const input=$('#v'+j);input.setRangeText(b.dataset.v,input.selectionStart,input.selectionEnd,'end');input.focus();input.dispatchEvent(new Event('input',{bubbles:true}));break}
 case 'bookmark':S.book=S.book.includes(q.id)?S.book.filter(x=>x!==q.id):[...S.book,q.id];persist();render();break;
 case 'help':if(!u.helps.includes(k))u.helps.push(k);persist();render();break;
 case 'submit':if(u.submitted)return;if(q.steps.some((_,i)=>!String(u.values[i]||'').trim())||q.type==='proof'&&!u.values.proof?.trim())return toast('请先完成各步作答。');
 u.submitted=true;{const correct=q.steps.every((st,i)=>R.matches(u.values[i],st));if(q.type==='proof'||!correct&&q.steps.some((st,i)=>!st.options&&!R.matches(u.values[i],st))&&q.steps.every((st,i)=>!st.options||R.matches(u.values[i],st))){persist();render()}else judge(correct,false)}break;
 case 'selfok':case 'selfno':judge(a==='selfok',true);break;case 'advance':advance();break;
 case 'export':download();break;case 'import':$('#backupfile').click();break;
 case 'qr':qr();break;case 'print':window.print();break;case 'copy':try{await navigator.clipboard.writeText(qrURL);toast('网址已复制')}catch{dialog('<p>'+qrURL+'</p>')}break
 }});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});render();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('./sw.js').catch(()=>{});
document.addEventListener('click',async event=>{
  const button=event.target.closest('#offline-all');
  if(!button)return;
  if(!navigator.serviceWorker?.controller)return toast('请联网刷新网页后重试');
  const channel=new MessageChannel();
  button.disabled=true;button.textContent='正在下载题图…';
  channel.port1.onmessage=e=>{button.disabled=false;button.textContent=e.data?'离线题图已就绪':'重试下载离线题图';channel.port1.close()};
  navigator.serviceWorker.controller.postMessage('cache-pictures',[channel.port2]);
});
