import {getLanguage} from './i18n.mjs?rev=20261219i';
const root=document.getElementById('eds-context');
const data=await (await fetch('./research/eds-area-20261220.json')).json();
const pick=(en,zh)=>getLanguage()==='zh'?zh:en;
const cases=[[true,false],[true,true],[false,false],[false,true]];
let chosen=0;
function render(){
 const t=pick;
 root.innerHTML=`<div class="c-heading"><div><p class="c-kicker">03B / EDS</p><h2>${t('One frame, four prompts','同一张图，四种提示')}</h2></div>
 <p>${t('In an Area run, Qwen4-Max clicked a disabled button one row below Maps. We held that frame fixed and asked for the next click four times per prompt.','Qwen4-Max 做面扫描时点到了 Maps 下方灰色的按钮。我们固定这一帧，用四种提示分别重测四次。')}</p></div>
 <div class="eds-grid">
 <div><h3>${t('Where the task broke down','从单步点击到完整制图')}</h3>
 <p>${t('DeepSeek and Qwen4-Max hit all 48 targets on six isolated screens. In six separate runs, both models selected Area and submitted, but none displayed the composite.','DeepSeek 和 Qwen4-Max 在六张单独画面上共命中 48/48 次。另做六次连续操作，两个模型都选对了 Area 并提交，但都没显示合成图。')}</p>
 <table><caption>${t('Checks passed at submission','提交时通过的检查项')}</caption>
 <thead><tr><th>${t('Guidance','说明')}</th><th>DeepSeek</th><th>Qwen4-Max</th></tr></thead><tbody></tbody></table>
 <p class="study-meta">${t('One run per cell. We started the simulator and positioned the page. Models had 12 turns to click or wait.','每格一次。脚本启动模拟器并定位页面，模型最多执行 12 次点击或等待。')}</p></div>
 <div><h3>${t('Which button did it choose?','模型点了哪个按钮？')}</h3>
 <p>${t('Select a cell to see the four predictions. Every prompt includes the Area procedure. The cue explicitly names Maps as the next step.','选一格查看四次点击。四种提示均含 Area 流程，额外提示会明确下一步是打开 Maps。')}</p>
 <div class="eds-pick"><span>${t('Prior actions','历史动作')}</span><span>${t('Procedure','流程')}</span><span>${t('+ Maps cue','另加 Maps 提示')}</span></div>
 <div class="eds-readout" aria-live="polite"></div></div></div>
 <p class="study-summary">${t('These 16 new replies test one selected failure. The original click is excluded. They measure the next decision, so they cannot tell us whether the full task would pass.','这 16 次新回答只针对一个事后选定的失败画面，原始点击不计入。它们只能说明下一步点了哪里，无法推断整个任务能否通过。')}</p>
 <div class="followup">
 <div><h3>${t('Did hiding history help?','省略历史能改善整段操作吗？')}</h3>
 <p>${t('In eight fresh runs with the Area procedure, DeepSeek opened Maps twice in two tries without prior actions and never in two with them. Qwen4-Max submitted on turn three in all four runs. Neither model displayed the composite.','另做八次完整流程测试，均提供 Area 说明。DeepSeek 在省略历史的两次中都打开了 Maps，保留历史的两次中都未打开。Qwen4-Max 四次均在第三步提交。两个模型都没有显示合成图。')}</p></div>
 <div><h3>${t('Was the screen ready?','画面准备好了吗？')}</h3>
 <p>${t('In four more Qwen4-Max runs we removed the pause description from both prompts. Waiting 8 seconds after action two made Label available in both trials. At 1.65 seconds it was unavailable in both. Despite the longer wait, both third clicks landed on disabled Maps.','另做四次 Qwen4-Max 测试，两种提示均删去等待时长说明。第二步后等待 1.65 秒时，Label 两次都不可用。等 8 秒后，Label 两次都可用，但模型两次都点了灰色的 Maps。')}</p></div></div>
 <div class="c-source-list"><a class="c-link" href="./research/eds-followup-20261220.json">${t('12 follow-up runs','12 次后续测试')} ↗</a><a class="c-link" href="./research/eds-dialog-20261220.json">${t('48 replayed clicks','48 次点击回放记录')} ↗</a><a class="c-link" href="./research/eds-area-20261220.json">${t('Runs and retest','连续操作与复测记录')} ↗</a><a class="c-link" href="https://github.com/HaochengWang23/SkydivetoLab/blob/main/docs/EDS_DIALOG.md">${t('Study design','实验设计')} ↗</a></div>`;
 const tbody=root.querySelector('tbody');
 ['goal','shared','area'].forEach((k,i)=>{
  const r=tbody.insertRow();
  const name=document.createElement('th');
  name.scope='row';name.textContent=t(['Goal only','Shared note','Area note'],['仅目标','通用说明','Area 说明'])[i];r.append(name);
  for(const m of ['deepseek-v4.1-flash-1214','qwen4-max']){
   const run=data.runs.find(v=>v.model===m&&v.condition===k);
   r.insertCell().textContent=run.passed.length+'/4';
  }
 });
 const matrix=root.querySelector('.eds-pick'),detail=root.querySelector('.eds-readout');
 const [l,top,w,h]=data.context.box;
 const buttons=[];
 function show(i){
  chosen=i;
  buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  const rows=buttons[i].points;
  detail.innerHTML=`<div class="eds-controls"><b>Maps</b><b>Elements</b></div><div><b>${buttons[i].textContent}</b><div>${t('Click locations in pixels','点击位置（像素）')}</div><div class="eds-points"></div></div>`;
  const board=detail.querySelector('.eds-controls');
  rows.forEach(([x,y],j)=>{
   const b=document.createElement('span');
   b.textContent='('+x+', '+y+')';
   detail.querySelector('.eds-points').append(b);
   const dot=document.createElement('i');
   dot.style.left=(x-l)/w*100+'%';dot.style.top=(y-top)/71*100+'%';
   dot.title=b.textContent;board.append(dot);
  });
 }
 cases.forEach(([history,named],i)=>{
  const rowName=history?t('Five actions','前五步'):t('Omitted','无历史');
  if(!named){const b=document.createElement('span');b.textContent=rowName;matrix.append(b)}
  const btn=document.createElement('button');
  btn.points=data.context.rows.filter(r=>r.history===history&&r.named===named).map(r=>[Math.round(r.action.x*1.279),Math.round(r.action.y*.899)]);
  const count=btn.points.filter(([x,y])=>x>=l&&x<l+w&&y>=top&&y<top+h).length;
  btn.textContent=t(count+'/4 on Maps',count+'/4 命中');
  btn.className=count?'yes':'no';
  btn.setAttribute('aria-label',[rowName,named?t('Maps cue','有提示'):t('Procedure','流程'),btn.textContent].join(' · '));
  btn.onclick=()=>show(i);matrix.append(btn);buttons.push(btn);
 });
 show(chosen);
}
render();
window.addEventListener('languagechange',render);
if(location.hash==='#eds-context')root.scrollIntoView({behavior:'instant'});
