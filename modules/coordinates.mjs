import {getLanguage} from './i18n.mjs?rev=20261219i';
const root=document.getElementById('unit-view');
const data=await (await fetch('./research/coordinates-20261220/screens.json')).json();
const models=['glm-5.4','qwen4-max','deepseek-v4.1-flash-1214'];
const names=['GLM-5.4','Qwen4-Max','DeepSeek-V4.1-Flash'];
const skills=['lift_tube','release_tube','support_tube','unscrew_cap'];
const pick=(en,zh)=>getLanguage()==='zh'?zh:en;
function add(parent,tag,css,text){
  const el=document.createElement(tag);
  el.className=css;
  if(text!=null)el.textContent=text;
  parent.append(el);
  return el;
}
const board=r=>data.layouts[r.task+r.menu];
function point(r){
  if(!r.answer)return null;
  const {x,y}=r.answer;
  return r.units==='pixels'?[x,y]:[Math.round(x*1023/1000),Math.round(y*639/1000)];
}
function hit(r){
  const p=point(r);
  if(!p)return null;
  return Object.keys(board(r)).find(k=>{
    const [x,y,w,h]=board(r)[k][1];
    return p[0]>=x&&p[0]<=w&&p[1]>=y&&p[1]<=h;
  });
}
const pairs=models.map(m=>skills.flatMap(skill=>[211,212].flatMap(scene=>[211,212].map(menu=>
  ['normalized','pixels'].map(u=>data.rows.find(r=>r.model===m&&r.skill===skill&&r.scene===scene&&r.menu===menu&&r.units===u))
))));
let selected=0;
function render(){
  root.replaceChildren();
  const wrap=add(root,'div','unit-layout');
  const left=add(wrap,'div','unit-left');
  add(left,'p','unit-intro',pick('16 matched screens per model · Select a column pair','每个模型 16 个相同画面对照 · 选择一列查看'));
  const right=add(wrap,'div','unit-right');
  right.setAttribute('aria-live','polite');
  const tiles=[];
  function show(idx){
    selected=idx;
    tiles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
    right.replaceChildren();
    const row=Math.floor(idx/16);
    const group=pairs[row][idx%16],a=group[0];
    add(right,'b','unit-title',names[row]+' · '+a.target+'  '+board(a)[a.target][0].replaceAll('_',' '));
    add(right,'div','unit-id',pick('Scene ','场景 ')+a.scene+pick('   /   Menu ','   /   菜单 ')+a.menu);
    const panel=add(right,'div','unit-panel');
    for(const [key,[skill,box]] of Object.entries(board(a))){
      const el=add(panel,'div',key===a.target?'unit-row goal':'unit-row');
      add(el,'b','',key);add(el,'span','',skill.replaceAll('_',' '));
      el.style.top=box[1]/6.4+'%';el.style.height=(box[3]-box[1]+1)/6.4+'%';
    }
    group.forEach((r,j)=>{
      const p=point(r);
      const color=j?'real':'grid';
      if(p){
        const dot=add(panel,'i','unit-dot '+color);
        dot.style.top=p[1]/6.4+'%';
        dot.style.left=(p[0]-704)/3.2+'%';
      }
      const label=add(right,'div','unit-result');
      add(label,'i','unit-dot '+color);
      add(label,'span','',j?pick('Pixels','像素'):'0–1000');
      add(label,'span','',p?'('+p.join(', ')+') → '+(hit(r)||pick('gap','空隙')):pick('Malformed JSON','格式错误'));
    });
  }
  const titles=pick(['Lift','Release','Support','Unscrew'],['举升','松开','支撑','旋盖']);
  pairs.forEach((cases,i)=>{
    const head=add(left,'div','unit-heading');
    add(head,'strong','',names[i]);
    add(head,'span','',pick('Grid ','千分制 ')+cases.filter(g=>hit(g[0])===g[0].target).length+'/16   ·   '+pick('Pixels ','像素 ')+cases.filter(g=>hit(g[1])===g[1].target).length+'/16');
    const line=add(left,'div','unit-line');
    const labels=add(line,'div','unit-keys');
    add(labels,'span','','0–1000');add(labels,'span','',pick('Pixels','像素'));
    for(let k=0;k<4;k++){
      const set=add(line,'div','unit-group');
      add(set,'div','unit-task',titles[k]);
      cases.slice(4*k,4*k+4).forEach(group=>{
        const idx=tiles.length;
        const tile=add(set,'button','unit-pair');
        const r=group[0];
        const desc=names[i]+' '+titles[k]+' '+r.scene+' / '+r.menu;
        const state=group.map(r=>{
          const ok=hit(r)===r.target;
          add(tile,'span',ok?'yes':'no',ok?'✓':'×');
          return ok?pick('hit','命中'):pick('miss','未命中');
        });
        tile.title=desc+' · '+state.join(' / ');
        tile.setAttribute('aria-label',tile.title);
        tile.onclick=()=>show(idx);
        tiles.push(tile);
      });
    }
  });
  add(left,'p','study-meta',pick('A check means the point hit the requested button. A cross includes misses and one malformed reply. Each operation crosses two scenes with two menu orders. Both markers show decoded image pixels.','对勾表示落点命中目标，叉号包括偏离目标和一次格式错误。每个操作交叉使用两个场景和两种菜单顺序。两个标记均为换算后的图像像素。'));
  show(selected);
}
render();
window.addEventListener('languagechange',render);
if(location.hash==='#coordinates')document.querySelector('#coordinates').scrollIntoView({behavior:'instant'});
