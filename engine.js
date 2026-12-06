/* Pure game rules. Source questions retain the identifiers of their printed paper. */
const TowerRules = (() => {
  const floors = [
    ['极限之门','∞','数列极限 · 无穷小 · 泰勒展开','拾阶而上，先解开门楣上逐渐逼近的数列。','极限的雾散去，第一盏灯亮了。'],
    ['连续之殿','δ','连续性 · 间断点 · 可导性','水晶桥在断点处熄灭。寻找两侧相遇的位置。','断开的桥面重新接合。'],
    ['导数之塔','∂','求导 · 隐函数 · 参数方程','转动星盘，以切线的方向校准塔窗。','星盘归位，楼梯指向云端。'],
    ['函数试炼','ƒ','中值定理 · 极值 · 凹凸性','沿山脊辨认曲线的升降，找出下一处转折。','山脊的曲线浮现在地图上。'],
    ['积分秘境','∫','原函数 · 换元法 · 分部积分','散落的符文正在等待它们的原函数。','失落的符文合为一卷。'],
    ['定积分圣殿','∑','定积分 · 面积与体积 · 反常积分','穿过层叠的拱廊，把微小的截面累积成形。','圣殿穹顶最后一块拼图落定。'],
    ['方程终章','φ','微分方程 · 方程组 · 综合证明','塔顶的天文钟停摆了，用方程复原它的轨迹。','七层星灯全部点亮，天文钟再次开始走动。']
  ];
  const stages=['基础关','进阶关','真题挑战','守关试炼'];
  const types={choice:'选择题',fill:'填空题',calc:'计算题',proof:'证明题'};
  const key=(f,s)=>f+'.'+s;
  const isOpen=(clears,f,s)=>f>=1&&f<=7&&s>=0&&s<4&&(f===1&&s===0||!!clears[s?key(f,s-1):key(f-1,3)]);
  function next(clears){for(let f=1;f<=7;f++)for(let s=0;s<4;s++)if(!clears[key(f,s)])return [f,s];return [7,3]}
  function setFor(bank,f,s){
    const complexity=q=>({choice:0,fill:1,calc:2,proof:3}[q.type]??1);
    const all=bank.filter(q=>q.floor===f).sort((a,b)=>complexity(a)-complexity(b));
    const n=all.length;
    if(!n)return [];
    const size=Math.min(n,s===3?5:3);
    const start=[0,Math.floor(n/3),Math.max(0,n-size),Math.max(0,n-size)][s];
    if(s===3){const indexes=Array.from({length:size},(_,i)=>Math.round(i*(n-1)/Math.max(1,size-1)));return indexes.map(i=>all[i].id)}
    return Array.from({length:size},(_,i)=>all[(start+i)%n].id);
  }
  function normalized(s){return String(s??'').normalize('NFKC').replace(/<sup>([^<]+)<\/sup>/g,'^($1)').replace(/<[^>]+>/g,'').replace(/[\s\u200b]/g,'').replace(/[−–]/g,'-').replace(/[×·]/g,'*').replace(/[÷／]/g,'/').replace(/π/g,'pi').replace(/，/g,',')}
  function numeric(raw){
    const s=normalized(raw);if(!s||s.length>90||/[^0-9.pi+*/^()-]/.test(s))return NaN;
    const t=s.match(/(?:\d*\.\d+|\d+\.?\d*|pi|[+*/^()-])/g)||[];
    if(t.join('')!==s)return NaN;
    let i=0;
    function atom(){let v=t[i++];if(v==='('){const r=sum();if(t[i++]!==')')throw Error();return r}if(v==='pi')return Math.PI;if(!v||!/^\d|^\.\d/.test(v))throw Error();return Number(v)}
    function power(){const a=atom();if(t[i]!=='^')return a;i++;return a**signed()}
    function signed(){if(t[i]==='+'){i++;return signed()}if(t[i]==='-'){i++;return -signed()}return power()}
    function product(){let a=signed();while(t[i]==='*'||t[i]==='/'){const op=t[i++],b=signed();a=op==='*'?a*b:a/b}return a}
    function sum(){let a=product();while(t[i]==='+'||t[i]==='-'){const op=t[i++],b=product();a=op==='+'?a+b:a-b}return a}
    try{const a=sum();return i===t.length&&Number.isFinite(a)?a:NaN}catch{return NaN}
  }
  function matches(value,step){
    if(!String(value??'').trim())return false;
    if(step.options)return value===step.answer;
    const v=normalized(value), num=numeric(value);
    return [step.answer,...(step.accept||[])].some(a=>{if(v===normalized(a))return true;const b=numeric(a);return Number.isFinite(b)&&Math.abs(num-b)<=1e-9*Math.max(1,Math.abs(b))});
  }
  function stars(right,total,aided){return !total?0:right/total>=.9&&!aided?3:right/total>=.7?2:1}
  function day(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
  function after(n){const d=new Date();d.setDate(d.getDate()+n);return day(d)}
  return {floors,stages,types,key,isOpen,next,setFor,matches,stars,day,after};
})();
