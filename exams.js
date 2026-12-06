(()=>{'use strict';
const PAPERS = {"2025":[[1,3,203.5,46.2,"选择",3],[2,3,256.2,99.0,"选择",3],[3,3,361.2,97.4,"选择",3],[4,3,460.0,90.8,"选择",3],[5,3,551.2,58.2,"选择",3],[6,3,620.4,85.2,"选择",3],[7,3,753.7,28.0,"填空",3],[8,4,48.3,27.9,"填空",3],[9,4,78.4,24.6,"填空",3],[10,4,103.2,30.9,"填空",3],[11,4,134.1,34.5,"填空",3],[12,4,168.6,23.0,"填空",3],[13,4,231.7,51.3,"计算",8],[14,4,339.2,87.3,"计算",10],[15,4,526.8,53.3,"计算",8],[16,4,636.2,51.7,"计算",8],[17,5,47.9,44.7,"计算",8],[18,5,177.8,40.7,"计算",8],[19,5,306.7,60.9,"计算",8],[20,5,518.6,63.9,"证明",6]],"2024":[[1,6,202.3,63.9,"选择",3],[2,6,270.0,76.0,"选择",3],[3,6,349.0,65.9,"选择",3],[4,6,419.3,59.0,"选择",3],[5,6,485.3,68.7,"选择",3],[6,6,558.1,77.7,"选择",3],[7,6,683.3,38.3,"填空",3],[8,6,721.6,37.3,"填空",3],[9,6,759.3,37.3,"填空",3],[10,7,46.5,41.7,"填空",3],[11,7,88.2,28.0,"填空",3],[12,7,116.5,22.2,"填空",3],[13,7,178.8,37.7,"计算",8],[14,7,272.4,52.3,"计算",8],[15,7,377.0,41.9,"计算",8],[16,7,473.9,64.9,"计算",8],[17,7,591.1,94.4,"计算",8],[18,8,46.5,66.1,"计算",8],[19,8,221.5,94.4,"计算",10],[20,8,477.1,51.3,"证明",6]],"2023":[[1,9,203.3,99.0,"选择",3],[2,9,303.7,75.1,"选择",3],[3,9,381.5,56.7,"选择",3],[4,9,440.0,56.3,"选择",3],[5,9,497.5,70.6,"选择",3],[6,9,569.3,92.6,"选择",3],[7,9,701.4,42.3,"填空",3],[8,9,744.5,51.3,"填空",3],[9,10,46.3,38.9,"填空",3],[10,10,85.2,41.1,"填空",3],[11,10,126.7,37.7,"填空",3],[12,10,164.6,23.8,"填空",3],[13,10,227.7,38.1,"计算",6],[14,10,321.5,50.5,"计算",6],[15,10,426.8,50.7,"计算",6],[16,10,539.6,70.2,"计算",6],[17,10,666.5,51.9,"计算",6],[18,11,46.3,40.3,"计算",7],[19,11,142.7,51.7,"计算",7],[20,11,246.8,57.1,"计算",7],[21,11,394.1,70.1,"计算",7],[22,11,572.5,66.9,"证明",6]],"2022":[[1,12,203.5,61.1,"选择",3],[2,12,270.4,97.2,"选择",3],[3,12,372.6,54.3,"选择",3],[4,12,434.2,66.9,"选择",3],[5,12,503.7,58.3,"选择",3],[6,12,617.8,24.4,"填空",4],[7,12,642.2,36.7,"填空",4],[8,12,678.9,23.3,"填空",4],[9,12,702.2,35.8,"填空",4],[10,12,738.3,33.0,"填空",4],[11,13,82.0,38.7,"计算",6],[12,13,176.2,52.3,"计算",6],[13,13,283.8,50.1,"计算",6],[14,13,387.1,40.6,"计算",6],[15,13,490.1,70.7,"计算",7],[16,13,616.0,46.7,"计算",7],[17,14,46.5,42.1,"计算",7],[18,14,150.9,70.4,"计算",7],[19,14,316.3,40.5,"计算",7],[20,14,496.3,88.2,"证明",6]],"2021":[[1,15,203.3,76.5,"选择",null],[2,15,282.6,64.2,"选择",null],[3,15,354.8,66.9,"选择",null],[4,15,424.0,85.5,"选择",null],[5,15,515.6,219.6,"选择",null],[6,16,81.6,39.3,"填空",null],[7,16,120.9,35.3,"填空",null],[8,16,156.2,36.0,"填空",null],[9,16,192.2,38.5,"填空",null],[10,16,230.7,32.7,"填空",null],[11,16,300.9,39.0,"计算",null],[12,16,399.7,60.9,"计算",null],[13,16,513.8,40.6,"计算",null],[14,16,639.0,52.1,"计算",null],[15,17,46.3,41.1,"计算",null],[16,17,171.6,52.1,"计算",null],[17,17,304.9,57.5,"计算",null],[18,17,433.2,41.1,"计算",null],[19,17,550.4,70.6,"计算",null],[20,18,81.8,41.3,"证明",null],[21,18,276.2,101.4,"解答",null]],"2020":[[1,19,200.5,109.4,"选择",null],[2,19,311.9,99.4,"选择",null],[3,19,416.3,77.6,"选择",null],[4,19,496.1,59.1,"选择",null],[5,19,558.5,81.7,"选择",null],[6,19,680.7,35.1,"填空",null],[7,19,715.8,42.5,"填空",null],[8,19,758.3,38.3,"填空",null],[9,20,46.9,53.7,"填空",null],[10,20,100.6,41.7,"填空",null],[11,20,179.8,65.1,"计算",null],[12,20,312.3,41.7,"计算",null],[13,20,423.4,48.0,"计算",null],[14,20,542.0,51.7,"计算",null],[15,20,660.9,40.7,"计算",null],[16,21,47.5,86.4,"计算",null],[17,21,261.6,52.7,"计算",null],[18,21,447.0,70.5,"计算",null],[19,22,81.6,39.9,"证明",null],[20,22,245.8,41.6,"证明",null],[21,22,371.4,97.6,"证明",null]],"2019":[[1,23,203.1,38.8,"填空",null],[2,23,241.9,36.5,"填空",null],[3,23,278.4,23.5,"填空",null],[4,23,301.9,46.9,"填空",null],[5,23,348.8,32.4,"填空",null],[6,23,418.5,37.3,"计算",null],[7,23,529.8,60.7,"计算",null],[8,23,665.5,60.5,"计算",null],[9,24,46.3,89.2,"计算",null],[10,24,214.3,51.5,"计算",null],[11,24,347.0,40.3,"计算",null],[12,24,475.1,60.9,"计算",null],[13,24,627.2,70.4,"计算",null],[14,25,81.6,95.2,"解答",null],[15,25,255.8,125.0,"解答",null],[16,25,459.4,51.5,"解答",null],[17,25,510.9,69.2,"解答",null]],"2018":[[1,26,203.1,72.7,"选择",null],[2,26,281.8,75.8,"选择",null],[3,26,361.2,48.1,"选择",null],[4,26,419.3,70.6,"选择",null],[5,26,491.3,90.0,"选择",null],[6,26,587.1,64.7,"选择",null],[7,26,690.8,68.3,"填空",null],[8,26,759.1,37.5,"填空",null],[9,27,47.9,44.3,"填空",null],[10,27,92.2,35.9,"填空",null],[11,27,128.1,21.8,"填空",null],[12,27,189.2,36.9,"计算",null],[13,27,281.8,52.1,"计算",null],[14,27,417.7,51.7,"计算",null],[15,27,576.5,35.7,"解答",null],[16,27,663.3,56.3,"解答",null],[17,28,47.9,28.7,"解答",null],[18,28,131.7,59.5,"解答",null],[19,28,276.6,40.1,"解答",null],[20,28,372.0,51.3,"解答",null],[21,28,503.7,118.1,"解答",null]],"2017":[[1,29,203.3,36.0,"计算",null],[2,29,295.3,51.1,"计算",null],[3,29,434.4,60.7,"计算",null],[4,29,550.0,49.3,"计算",null],[5,29,654.3,50.1,"计算",null],[6,30,46.3,40.3,"计算",null],[7,30,138.9,41.1,"计算",null],[8,30,236.7,40.3,"计算",null],[9,30,333.5,53.0,"计算",null],[10,30,521.8,38.2,"解答",null],[11,30,644.0,62.8,"解答",null],[12,31,48.3,28.3,"解答",null],[13,31,138.7,70.6,"解答",null],[14,31,311.1,135.1,"解答",null],[15,31,581.9,69.9,"解答",null]],"2016":[[1,32,203.3,94.2,"选择",null],[2,32,302.5,79.5,"选择",null],[3,32,388.1,99.8,"选择",null],[4,32,531.4,59.5,"填空",null],[5,32,591.7,23.3,"填空",null],[6,32,615.2,35.8,"填空",null],[7,32,651.1,39.7,"填空",null],[8,32,690.8,22.8,"填空",null],[9,32,715.6,25.2,"填空",null],[10,33,81.8,30.0,"计算",null],[11,33,172.4,60.9,"计算",null],[12,33,286.4,40.7,"计算",null],[13,33,383.7,51.7,"计算",null],[14,33,490.9,51.1,"计算",null],[15,33,649.3,38.6,"解答",null],[16,34,46.5,66.1,"解答",null],[17,34,235.5,57.1,"解答",null],[18,34,392.3,57.1,"解答",null]],"2015":[[1,35,203.1,93.6,"选择",null],[2,35,301.5,49.7,"选择",null],[3,35,361.2,111.0,"选择",null],[4,35,476.1,98.4,"选择",null],[5,35,575.1,57.9,"选择",null],[6,35,690.3,41.7,"填空",null],[7,35,732.0,21.5,"填空",null],[8,35,753.5,43.1,"填空",null],[9,36,46.3,39.9,"填空",null],[10,36,86.2,47.7,"填空",null],[11,36,170.4,34.4,"解答",null],[12,36,262.0,136.5,"解答",null],[13,36,509.5,61.0,"解答",null],[14,36,652.1,56.3,"解答",null],[15,37,47.9,28.3,"解答",null],[16,37,161.6,110.6,"解答",null],[17,37,379.9,80.7,"解答",null]]};

const choices = {
  2025: ['DBDCCD', '先求复合函数的导数，再乘 dx，得 f′(g(x))g′(x)dx。','将原式化为 |x−1|(x+1)²。左右导数分别为 −4 和 4。','驻点是极值的候选点，还需考察导数在两侧的符号。','先提出与 t 无关的 x，再使用乘积法则和变上限积分求导公式。','第一项延拓后是奇函数，对称区间积分为零；2cos x 的积分为 4。','代入 y=x 可得 b=c=0，再代入 y=e⁻ˣ 得 a=1。'],
  2024: ['ABDCCB','令 t=x²，则 f′(t)=1/√t。积分得到 2√t+C。','由连续性得 f(1)=1；附近的非零四次幂为正，所以附近有 f(x)>1。','分子等价于 x³/6，分母等价于 x³。','水平线 y=0 和铅直线 x=±1 均为渐近线。','由极限先得 f(0)=f′(0)=0，再比较二阶展开的系数，得 f″(0)=2。','令 u=eˣ−1，则被积函数等价于 t²，故 f(x) 与 g(x) 均等价于 x³/3。'],
  2023: ['CBACDA','aₙ≤bₙ≤aₙ₊₁ 还给出两列单调。若有界，夹逼使其同极限；若无界，两列均趋于正无穷。','两个被积函数都是偶函数，从零开始的积分关于上限为奇函数；sin x 也为奇函数。','x=0 为可去间断点；x=1 左右极限分别为 −1、1，故只有一个跳跃间断点。','由 f(h)/h→f′(0)，原式为 f(x)/x−2f(x²)/x²，极限为 −f′(0)。','f(0)=0 且附近其他点 f(x)>0，故取极小值。','正弦项与齐次解共振，应给三角试探解乘 x；二次多项式部分用一般二次式。'],
  2022: ['ABDDB','eˣ−cos x=x+O(x²)，与 x 等价。','令 t=1−eʰ，则 t/h→−1，并在零附近可逆，等价于检验 f(t)/t 的双侧极限。','对 D 连求两次导数得到 sin 2x，符合题设的 f′。','取三个特解的仿射组合，系数和为 1。e⁻ˣ−e²ˣ 与 eˣ−e²ˣ 线性无关。','代换 u=x³−t³ 后积分为 (1/3)∫₀ˣ³f(u)du，求导得到 x²f(x³)。'],
  2021: ['BCDBC','夹逼条件仅保证 f(x) 与 g(x) 的差趋于零；常函数 1 就是非零极限的例子。','sin t≤1，在区间 (0,1) 上反向积分，故 ∫₁ˣ sin(t)/t dt>ln x。','商 f/g 的导数为负，故 f(a)/g(a)>f(b)/g(b)。','积分平均值趋于 f(0)，但 g 在零点没有定义。','将 x f′(x)dx 写作 x dy，所得面积位于 y 轴与曲线之间，为曲边三角形 ACD。'],
  2020: ['CDBDA','在零附近 f(x)=1/2+x/4+O(x²)，故导数为 1/4。','1−cos x 在零点外邻域为正，f 与其比值趋于正数，因此 f(0)=0 为极小值。','eˣ 对应特征根 1，所以指数部分乘 x，常数项取常数试探解。','定义域中需排除 −1、0、1、2，共四个间断点。','令 1/x 趋向正弦峰值所在点或 kπ，可分别得到无界子列和恒为零的子列。'],
  2018: ['BCCDDC','三次项系数必须为零，再比较二次项系数得 b=1。','可导推出连续，因此有限点极限就是该点函数值，严格不等式成立。','求两次导数得 f′(x)=xeˣ，再代入 x+1。','D 在零点附近等价于 1/x。通常反常积分要求零点两侧分别收敛。','换元 u=1/t 再分部积分可得 F(x)=O(x²)，故 F(x)/x→0。','−1 是单特征根，常规试探式 (Ax+B)e⁻ˣ 再乘 x。'],
  2016: ['AAB','A 的极限是 cos x 在 π/2 处的导数，等于 −1。','f′ 为正且递增，故增量为区间上的 f′ 积分，严格大于左端导数乘步长。','B 的被积函数为奇函数，从零开始的积分是偶函数。'],
  2015: ['ABCBC','奇函数从零开始的积分是偶函数，添上任意常数仍是偶函数。','在 x=2 附近，函数是 (x−2)³ 乘以非零光滑因子，二阶导数在该点两侧变号。','由 |f′|≤M 与 f(0)=0 得 |f(x)|≤Mx，积分可得 M/2。','两项在 x 增加一个周期时各增加同一个周期积分，两者之差保持不变。','f′(x)=2x ln(2+x²)，对数因子恒正，唯一零点是 0。']
};

const STORE = 'tower.exam.v1';
const YEARS = Object.keys(PAPERS).map(Number).sort((a,b)=>b-a);
let timer, activeRoot;
function safe(v) {
  return String(v ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function fresh() { return {version:1, current:null, sessions:{}} }
function load() {
  try {
    const state=JSON.parse(localStorage.getItem(STORE));
    if(!state || state.version!==1 || !state.sessions || typeof state.sessions!=='object') return fresh();
    for(const [year,s] of Object.entries(state.sessions)) {
      if(!PAPERS[year] || !s || !['taking','paused','grading','done'].includes(s.phase)
         || !Array.isArray(s.answers) || s.answers.length!==PAPERS[year].length
         || !s.answers.every(a=>typeof a==='string') || !Array.isArray(s.grades)
         || s.grades.length!==s.answers.length || !Number.isInteger(s.index) || !PAPERS[year][s.index]
         || !Number.isFinite(s.remaining) || !Number.isFinite(s.minutes) || !Number.isFinite(s.deadline)) delete state.sessions[year];
    }
    return state;
  } catch { return fresh() }
}
const averageTime=120;
function formatClock(ms) {
  let n=Math.max(0,Math.ceil(ms/1000));
  return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,'0')).join('∶');
}
function unit(year){return year>=2022?'分':'题'}
function qmax(q){return q[5]??1}
function crop(q,year) {
  // Original PDF coordinates, in points. Use the source page as a sprite so every
  // printed character and diagram is also available in the full-page viewer.
  const [no,pg,top,height]=q;
  return '<div class="exam-clip" style="aspect-ratio:505/'+height+'"><img draggable="false" alt="'+year+' 年第 '+no+' 题原题" src="'+towerArt['papers/'+pg+'.webp']+'" style="width:117.877%;left:-9.5%;top:'+(-100*top/height)+'%"></div>';
}
function button(label,action,value='',primary=false){
  return '<button type="button" class="'+(primary?'primary':'sub')+'" data-ex="'+action+'" data-value="'+safe(value)+'">'+label+'</button>';
}
window.renderExams=function renderExams(host,api) {
  clearInterval(timer);
  const old = host.querySelector('.exam-shell');
  if(old) old.remove();
  host.innerHTML='<section class="exam-shell"></section>';
  const root=host.querySelector('.exam-shell');
  activeRoot=root;
  let state=load(), year=Number(state.current), sess=state.sessions[year], page='list', warning='', inMemoryOnly=false;
  if(sess) page='session';
  const save=()=>{try {localStorage.setItem(STORE,JSON.stringify(state))} catch {inMemoryOnly=true}};
  const write=html=>{root.innerHTML=html+(inMemoryOnly?'<p role="status" class="exam-note">浏览器暂时无法保存这份答卷，关闭页面前请先完成核分。</p>':'')};
  const prefix=()=>'<div class="exam-head"><div><small>高等数学（上） · 南洋学辅</small><h1>'+year+' 年期末模拟</h1></div>'+button('试卷目录','list')+'</div>';
  function library(){
    const n=YEARS.reduce((a,y)=>a+PAPERS[y].length,0);
    write('<div class="exam-head"><div><small>2015 — 2025</small><h1>真题模拟</h1><p>11 套期末卷，共 '+n+' 道原题。选择年份开始计时。</p></div>'+button('返回首页','home')+'</div><div class="exam-library">'+YEARS.map(y=>{
      const s=state.sessions[y],foot=s?({taking:'继续答卷',paused:'继续答卷',grading:'继续核分',done:'查看报告'})[s.phase]:'查看试卷';
      return '<button class="exam-year" data-ex="year" data-value="'+y+'"><span>'+y+'</span><b>高等数学（上）</b><small>'+PAPERS[y].length+' 题 · '+(y>=2022?'原卷 100 分':'原卷未标分值')+'</small><strong>'+foot+'</strong></button>';
    }).join('')+'</div>');
  }
  function setup(){
    const qs=PAPERS[year];
    const counts={};
    qs.forEach(q=>counts[q[4]]=(counts[q[4]]||0)+1);
    write(prefix()+'<div class="exam-box"><h2>考前准备</h2><p>'+Object.entries(counts).map(([t,n])=>t+'题 '+n+' 道').join(' · ')+'</p><p>'+(year>=2022?'按卷面标注的分值核算总分。':'本年度汇编未列逐题分值，报告按掌握题数统计。')+' 交卷后自动批阅选择题，其他作答可逐题核对。</p><label class="exam-field">模拟时长（分钟）<input type="number" id="exam-minutes" min="1" max="300" value="'+averageTime+'"></label><small>汇编未注明考试时长，可自行调整。到时自动交卷。</small><div class="exam-actions">'+button('开始考试','start','',true)+'</div><p aria-live="polite" class="exam-alert"></p></div>');
  }
  function start(){
    const input=root.querySelector('#exam-minutes');
    const mins=Number(input.value);
    if(!Number.isInteger(mins)||mins<1||mins>300){root.querySelector('.exam-alert').textContent='请输入 1 至 300 的整数分钟数。';input.focus();return}
    const n=PAPERS[year].length,now=Date.now();
    sess={id:'exam-'+year+'-'+now,phase:'taking',answers:Array(n).fill(''),grades:Array(n).fill(null),index:0,minutes:mins,deadline:now+mins*60000,remaining:mins*60000};
    state.sessions[year]=sess;state.current=year;page='session';save();draw();
  }
  function strip(){
    return '<details class="exam-strip"><summary>答题卡 · 第 '+(sess.index+1)+' / '+sess.answers.length+' 题</summary><div>'+PAPERS[year].map((q,i)=>{
      const mark=sess.phase==='taking'?sess.answers[i].trim()!=='':sess.grades[i]!=null;
      return '<button class="'+(mark?'filled ':'')+(i===sess.index?'current':'')+'" aria-label="第 '+q[0]+' 题'+(mark?'，已记录':'')+'" data-ex="jump" data-value="'+i+'">'+q[0]+'</button>';
    }).join('')+'</div></details>';
  }
  const summaryCount=()=>sess.answers.filter(a=>a.trim()).length;
  function questionBox(review){
    const i=sess.index,q=PAPERS[year][i],answer=sess.answers[i];
    const meta='<div class="exam-meta"><b>第 '+q[0]+' 题 · '+q[4]+'题</b><span>'+(q[5]?q[5]+' 分 · ':'')+'原卷第 '+q[1]+' 页</span></div>';
    let content;
    if(review) content=reviewControls(q);
    else if(q[4]==='选择') content='<div class="exam-options" aria-label="选择答案">'+[...'ABCD'].map(k=>'<button aria-pressed="'+(answer===k)+'" class="'+(answer===k?'picked':'')+'" data-ex="option" data-value="'+k+'">'+k+'</button>').join('')+'</div>';
    else content='<label class="exam-field">我的作答<textarea id="exam-answer" rows="'+(q[4]==='填空'?2:4)+'" placeholder="'+(q[4]==='填空'?'输入答案':'记录关键步骤和结论')+'">'+safe(answer)+'</textarea></label><div class="exam-symbols">'+['/','√','^','_','∫','lim','→','π','∞','∑','≤','≠'].map(k=>'<button aria-label="插入 '+k+'" data-ex="symbol" data-value="'+k+'">'+k+'</button>').join('')+'</div>';
    return '<section class="exam-box">'+meta+crop(q,year)+'<div class="exam-tools">'+button('放大题面','zoom')+button('查看原页','source')+'</div>'+content+'<div class="exam-actions">'+(i?button('上一题','jump',i-1):'')+(i+1<PAPERS[year].length?button('下一题','jump',i+1,true):button(review?'汇总核分':'检查并交卷',review?'summary':'confirm','',true))+'</div></section>';
  }
  function reviewControls(q){
    const i=sess.index,ans=sess.answers[i],raw=reference(q),mark=sess.grades[i],max=qmax(q),isAuto=q[4]==='选择'&&choices[year];
    return '<section class="exam-review"><h3>我的作答</h3><p class="exam-math">'+(safe(ans)||'未作答')+'</p><h3>'+(!raw?'答案状态':'解题参考')+'</h3><p class="exam-math">'+(raw?safe(raw):'本题解析待核实。可保留待核分状态，获得可靠依据后再填写。')+'</p>'+
    (isAuto||!ans.trim()?'<p class="exam-fact">'+(isAuto?'自动核对':'未作答')+' · '+mark+' / '+max+' '+unit(year)+'</p>':
    '<label class="exam-field">'+(q[5]?'自评得分':'自评掌握情况')+'<select id="exam-grade"><option value=""'+(mark==null?' selected':'')+'>待核分</option>'+Array.from({length:max+1},(_,n)=>'<option value="'+n+'" '+(n===mark?'selected':'')+'>'+(q[5]?n+' 分':n?'已掌握':'待复习')+'</option>').join('')+'</select></label>')+'</section>';
  }
  function reference(q){
    const [no,pg,,,kind]=q;
    if(kind==='选择'&&choices[year])return choices[year][0][no-1]+'。'+choices[year][no];
    const item=[...(window.LOWER||[]),...(window.UPPER||[])].find(e=>e.year===year&&Number(e.no)===no&&e.page===pg);
    return item?.solution||'';
  }
  function finish(){
    sess.remaining=Math.max(0,sess.deadline-Date.now());sess.phase='grading';sess.index=0;
    PAPERS[year].forEach((q,i)=>{
      const value=sess.answers[i].trim();
      if(!value) sess.grades[i]=0;
      else if(q[4]==='选择'&&choices[year])sess.grades[i]=value===choices[year][0][q[0]-1]?qmax(q):0;
    });
    state.current=year;page='summary';save();draw();
  }
  function scoreSummary(){
    const qs=PAPERS[year],pending=sess.grades.filter(g=>g==null).length,max=qs.reduce((a,q)=>a+qmax(q),0),earned=sess.grades.reduce((a,g)=>a+(g??0),0);
    const done=sess.phase==='done';
    const minutes=Math.ceil((sess.minutes*60000-sess.remaining)/60000);
    return prefix()+'<section class="exam-box"><small>整卷复盘 · '+(year>=2022?'原卷分值':'按题计数')+'</small><h2>'+(done?'模拟报告':'交卷核分')+'</h2><p class="exam-total">'+earned+' <span>/ '+max+' '+unit(year)+'</span></p><p>已答 '+summaryCount()+' / '+qs.length+' 题 · 用时 '+minutes+' 分钟 · '+(pending?pending+' 题待核分':'核分完成')+'</p><div class="exam-actions">'+(done?button('重新模拟','retake'):pending?button('继续核分','ungraded','',true):button('保存成绩报告','record','',true))+button('逐题复盘','inspect')+'</div><div class="exam-results">'+qs.map((q,i)=>'<button data-ex="inspect" data-value="'+i+'"><b>'+q[0]+'</b> '+(sess.grades[i]==null?'待核分':sess.grades[i]+'/'+qmax(q))+'</button>').join('')+'</div></section>';
  }
  function draw(){
    clearInterval(timer);
    if(page==='list'){library();return}
    if(page==='setup'){setup();return}
    if(sess.phase==='taking'&&Date.now()>=sess.deadline){finish();return}
    if(page==='summary'||sess.phase==='done'&&page!=='inspect'){write(scoreSummary());return}
    if(sess.phase==='paused'){write(prefix()+'<div class="exam-box"><h2>模拟已暂停</h2><p>剩余 '+formatClock(sess.remaining)+'，已答 '+summaryCount()+' / '+sess.answers.length+' 题。</p>'+button('恢复计时','resume','',true)+'</div>');return}
    const taking=sess.phase==='taking';
    write(prefix()+(taking?'<div class="exam-timer"><div><small>剩余时间</small><b id="exam-clock">'+formatClock(sess.deadline-Date.now())+'</b></div><div class="exam-actions">'+button('暂停','pause')+button('交卷','confirm')+'</div></div>':'<div class="exam-review-bar"><b>逐题复盘</b>'+button('成绩汇总','summary')+'</div>')+strip()+questionBox(!taking)+'<p class="exam-alert" aria-live="polite">'+safe(warning)+'</p>');
    warning='';
    if(taking)timer=setInterval(()=>{
      if(!root.isConnected||root!==activeRoot){clearInterval(timer);return}
      const t=root.querySelector('#exam-clock');if(!t)return;
      if(Date.now()>=sess.deadline){root.querySelector('dialog[open]')?.close();finish();return}
      t.textContent=formatClock(sess.deadline-Date.now());
    },500);
    if(sess.phase==='done') root.querySelector('#exam-grade')?.setAttribute('disabled','');
  }
  function modal(html){
    const dialog=document.createElement('dialog');dialog.className='exam-dialog';
    dialog.innerHTML=html+'<div class="exam-actions">'+button('关闭','dismiss')+'</div>';root.append(dialog);
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.showModal();
  }
  root.addEventListener('input',e=>{
    if(e.target.id==='exam-answer'&&sess.phase==='taking'){
      if(Date.now()>=sess.deadline){finish();return}
      sess.answers[sess.index]=e.target.value;save();
    }
  });
  root.addEventListener('change',e=>{
    if(e.target.id==='exam-grade'&&sess.phase==='grading'){
      sess.grades[sess.index]=e.target.value===''?null:Number(e.target.value);save();
    }
  });
  root.addEventListener('click',e=>{
    const btn=e.target.closest('button[data-ex]');if(!btn)return;
    const act=btn.dataset.ex,v=btn.dataset.value;
    if(act==='dismiss'){btn.closest('dialog')?.close();return}
    if(act==='home'){clearInterval(timer);state.current=null;save();api.home();return}
    if(act==='list'){page='list';state.current=null;save();draw();return}
    if(act==='year'){year=Number(v);sess=state.sessions[year];state.current=year;page=sess?'session':'setup';save();draw();return}
    if(act==='start'){start();return}
    if(!sess)return;
    if(sess.phase==='taking'&&Date.now()>=sess.deadline){finish();return}
    switch(act){
      case 'pause': sess.remaining=Math.max(0,sess.deadline-Date.now());sess.phase='paused';break;
      case 'resume': sess.deadline=Date.now()+sess.remaining;sess.phase='taking';break;
      case 'option': sess.answers[sess.index]=v;break;
      case 'symbol': {
        const f=root.querySelector('#exam-answer');if(!f)return;
        f.setRangeText(v,f.selectionStart,f.selectionEnd,'end');f.focus();sess.answers[sess.index]=f.value;save();return;
      }
      case 'jump': sess.index=Number(v);break;
      case 'inspect': sess.index=Number(v)||0;page='inspect';break;
      case 'summary': page='summary';break;
      case 'ungraded': sess.index=sess.grades.findIndex(g=>g==null);page='inspect';break;
      case 'retake': page='setup';break;
      case 'confirm': modal('<h2>确认交卷？</h2><p>已答 '+summaryCount()+' 题，尚有 '+(sess.answers.length-summaryCount())+' 题未作答。交卷后开始核分。</p>'+button('确认交卷','submit','',true));return;
      case 'submit': btn.closest('dialog')?.close();finish();return;
      case 'record': {
        if(sess.phase!=='grading'||sess.grades.some(g=>g==null))return;
        let qs=PAPERS[year];
        api.saveReport({id:sess.id,year,score:sess.grades.reduce((a,n)=>a+n,0),max:qs.reduce((a,q)=>a+qmax(q),0),date:new Date().toISOString(),unit:unit(year),answers:sess.answers.slice(),grades:sess.grades.slice()});
        sess.phase='done';page='summary';break;
      }
      case 'source':case 'zoom':{
        const q=PAPERS[year][sess.index];
        const figure=act==='zoom'?crop(q,year):'<img src="'+towerArt['papers/'+q[1]+'.webp']+'" alt="原卷第 '+q[1]+' 页">';
        modal('<h2>'+year+' 年 · '+(act==='zoom'?'第 '+q[0]+' 题':'原卷第 '+q[1]+' 页')+'</h2><div class="exam-pan"><div class="exam-enlarged">'+figure+'</div></div><small>横向滑动查看完整公式。</small>');return;
      }
      default:return;
    }
    save();draw();
  });
  draw();
};

})();
