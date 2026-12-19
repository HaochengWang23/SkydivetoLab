import {getLanguage} from './i18n.mjs?rev=20261219i';

const study=await (await fetch('./research/triplets-20261220.json')).json();
const root=document.querySelector('#triplets');
const bySeed=new Map();
for(const {seed,arm,events} of study.runs){
  if(!bySeed.has(seed))bySeed.set(seed,{seed,initial:events[0].body_xy});
  bySeed.get(seed)[arm]=events;
}
const plotted=[...bySeed.values()].filter(s=>!study.flagged_seeds.includes(s.seed))
  .sort((a,b)=>a.initial-b.initial||a.seed-b.seed);
let selected=1203;
const mm=x=>x.toFixed(2);

function render(){
  const t=(en,zh)=>getLanguage()==='zh'?zh:en;
  const label=t('Scene','场景');
  const body=t('Body','管身'),cap=t('Cap','管盖');
  const series=plotted.map(s=>{
    const {body_xy:b,cap_xy:c}=s.replace.at(-1);
    const info=label+' '+s.seed+' · '+body+' '+mm(b)+' mm · '+cap+' '+mm(c)+' mm';
    return `<button type="button" class="tr-stick" data-seed="${s.seed}" aria-label="${info}" title="${info}" style="--shift:${b-c<20?3:0}px;--b:${b/6}%;--c:${c/6}%"><span></span></button>`;
  }).join('');
  const names={lift:t('Keep Lift','保留提起'),replace:t('Replace with Transfer','换成横移'),omit:t('Skip Lift','省略提起')};
  const story=t('What moves when the arm skips Lift?','省去提起动作，机械臂移走了什么？');
  root.innerHTML=`<div class="c-heading"><div><p class="c-kicker">${t('Controller study / 24 scenes','控制器实验 / 24 个场景')}</p><h2>${story}</h2></div>
    <p>${t('The original script passed all 24 scenes. Replacing Lift with a second Transfer or skipping Lift failed every time. In 17 of 23 comparable scenes both edits put the cap within 15 mm while the body stayed over 330 mm away.','保留提起动作时，24 个场景全部通过。把提起换成横移，或直接省略提起，两组都没有通过。在可比较的 23 个场景中，两种改法都在相同的 17 个场景里让管盖进入目标 15 毫米范围，而管身仍在 330 毫米以外。')}</p></div>
    <div class="d-grid tr-layout"><div>
      <h3>${t('Final horizontal error after replacing Lift','把提起换成横移后的水平误差')}</h3>
      <div class="tr-key"><span>${t('Distance to target (mm)','距目标的距离（毫米）')}</span><b>● ${body}</b><b>◆ ${cap}</b></div>
      <div class="tr-plot">${[0,200,400,600].map(v=>`<span style="bottom:${v/6}%">${v}</span>`).join('')}${series}</div>
      <div class="tr-axis"><span>${t('Shorter','近')}</span><strong>${t('Initial distance to target','初始距离')}</strong><span>${t('Longer','远')}</span></div>
      <small>${t('Select a line to compare all three scripts for that scene. Scenes 1209 and 1219 start at the same distance but their caps finish 135.0 and 1.3 mm away.','点选竖线，比较同一场景的三种脚本。场景 1209 和 1219 的起始距离相同，最终管盖距目标分别为 135.0 和 1.3 毫米。')}</small>
    </div><div><label for="triplet-seed">${t('Compare the same scene','同一场景下的三种脚本')}</label>
      <select id="triplet-seed">${[...bySeed.values()].map(s=>`<option value="${s.seed}">${label} ${s.seed} · ${t('Start','初始距离')} ${s.initial.toFixed(1)} mm${study.flagged_seeds.includes(s.seed)?t(' · reset',' · 时钟回退'):''}</option>`).join('')}</select>
      <div class="tr-info" aria-live="polite"></div>
    </div></div>
    <p class="d-note">${t('These are scripted simulations. A numerical reset in scene 1210 invalidated the two edited paths for distance comparisons. All 72 original outcomes remain in the records.','本实验使用固定脚本。场景 1210 的两条修改路径出现数值异常和时钟回退，因此整组不参与距离比较。记录保留了全部 72 次原始结果。')} <a href="./research/triplets-20261220.json">${t('Download records','下载数据')} ↗</a></p>`;
  const chooser=root.querySelector('#triplet-seed');
  const buttons=root.querySelectorAll('.tr-stick');
  function show(seed){
    selected=seed;
    chooser.value=String(seed);
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.seed)===seed)));
    const s=bySeed.get(seed);
    const reset=study.flagged_seeds.includes(seed);
    const rows=Object.entries(names).map(([arm,name])=>{
      const end=s[arm].at(-1);
      const invalid=reset&&arm!=='lift';
      const pass=end.submitted&&end.predicate;
      return `<tr><th scope="row">${name}</th><td>${invalid?'—':mm(end.body_xy)}</td><td>${invalid?'—':mm(end.cap_xy)}</td><td>${pass?t('Pass','通过'):t('Fail','失败')}</td></tr>`;
    }).join('');
    const rejection=s.replace[4].error;
    const near=s.replace.at(-1).cap_xy<15;
    const note=reset?t('Both edits triggered a simulation clock reset. Their final distances are omitted.','两种改法都触发了仿真时钟回退，不展示这两次的最终距离。'):
      (near?t('Only the cap reached the 15 mm zone in both edited scripts. ','两种改法都只有管盖进入 15 毫米范围。'):t('Neither the cap nor the body reached the 15 mm zone in either edited script. ','两种改法都未使管盖或管身进入 15 毫米范围。'))+
      (rejection?t('The controller rejected the second Transfer. Skipping Lift caused no controller error.','控制器拒绝了第二次横移。直接省略提起时，控制器没有报错。'):t('The controller accepted every operation.','控制器接受了每一步操作。'));
    root.querySelector('.tr-info').innerHTML=`<table><thead><tr><th>${t('Script','脚本')}</th><th>${body} (mm)</th><th>${cap} (mm)</th><th>${t('Result','结果')}</th></tr></thead><tbody>${rows}</tbody></table>
       <p class="d-example">${note}</p><small>${t('The simulator checks the tube body’s horizontal error and height. It does not score the cap.','模拟器检查管身的水平误差与高度，管盖位置不参与判分。')}</small>`;
  }
  chooser.onchange=()=>show(Number(chooser.value));
  buttons.forEach(b=>b.onclick=()=>show(Number(b.dataset.seed)));
  show(selected);
}
render();
window.addEventListener('languagechange',render);
if(location.hash==='#triplets')root.scrollIntoView({behavior:'instant'});
