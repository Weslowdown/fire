"use client";

import { FormEvent, PointerEvent, useState } from "react";

const projects = [
  { id:1, type:"社区 · 教育", title:"让山里的孩子，也能摸到真正的科学", intro:"我是一名乡村物理老师，想用废旧材料做 20 套可以带回家的实验盒。", author:"陈老师", location:"云南 · 大理", target:3800, raised:2140, supporters:31, days:12, proof:"教师身份已核验", accent:"sun", letter:"科" },
  { id:2, type:"开源 · 无障碍", title:"给听障老人一个看得见的门铃", intro:"我做出了震动与闪光提醒原型，希望完成 10 台，在社区免费试用。", author:"林舟", location:"福建 · 厦门", target:5200, raised:1760, supporters:18, days:21, proof:"原型视频已核验", accent:"mint", letter:"光" },
  { id:3, type:"文化 · 记录", title:"把即将消失的渔歌，留给下一代", intro:"外婆会唱 37 首老渔歌。我想带一支录音笔回岛上，把它们整理成开放档案。", author:"许小满", location:"浙江 · 舟山", target:2600, raised:2080, supporters:42, days:8, proof:"录音样本已核验", accent:"blue", letter:"歌" },
];

export default function Home() {
  const [index,setIndex] = useState(0);
  const [direction,setDirection] = useState<"left"|"right"|null>(null);
  const [supportOpen,setSupportOpen] = useState(false);
  const [submitOpen,setSubmitOpen] = useState(false);
  const [notice,setNotice] = useState("");
  const [dragStart,setDragStart] = useState<number|null>(null);
  const project = projects[index % projects.length];

  function next(choice:"left"|"right") {
    setDirection(choice);
    if (choice === "right") {
      window.setTimeout(() => { setDirection(null); setSupportOpen(true); },220);
      return;
    }
    window.setTimeout(() => { setIndex(v=>v+1); setDirection(null); setNotice("已跳过，下一束火光来了"); },220);
  }
  function onPointerUp(event:PointerEvent) {
    if (dragStart === null) return;
    const distance = event.clientX-dragStart;
    if (Math.abs(distance)>70) next(distance>0?"right":"left");
    setDragStart(null);
  }
  function confirmSupport(amount:number) {
    setSupportOpen(false); setIndex(v=>v+1);
    setNotice(`已记录 ¥${amount} 支持意向，这是演示，不会扣款`);
  }
  function submitIdea(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSubmitOpen(false);
    setNotice("想法已进入草稿箱，我们会先核对计划再公开");
  }

  return <main>
    <nav className="nav">
      <a className="brand" href="#top" aria-label="火种首页"><span className="brand-mark">火</span><span>火种</span></a>
      <div className="nav-center"><span className="live-dot"/>正在发现第 {index+1} 个想法</div>
      <button className="text-button" onClick={()=>setSubmitOpen(true)}>发起一个想法</button>
    </nav>

    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">IDEAS DESERVE A FIRST CHANCE</p>
        <h1>不是施舍。<br/>是让一个好想法，<em>开始发生。</em></h1>
        <p className="lead">滑过空泛的故事，停在愿意行动的人面前。每一笔支持都有明确用途，每一个承诺都要留下结果。</p>
        <div className="trust-row"><span>✓ 身份与材料核验</span><span>✓ 进展公开</span><span>✓ 演示版不处理资金</span></div>
      </div>

      <div className="discover-shell">
        <div className="card-stack" aria-live="polite">
          <div className="ghost-card ghost-two"/><div className="ghost-card ghost-one"/>
          <article className={`project-card ${direction?`fly-${direction}`:""}`} onPointerDown={e=>setDragStart(e.clientX)} onPointerUp={onPointerUp}>
            <div className={`visual ${project.accent}`}>
              <span className="project-type">{project.type}</span><div className="visual-letter">{project.letter}</div><span className="verified">● {project.proof}</span>
            </div>
            <div className="card-content">
              <h2>{project.title}</h2><p>{project.intro}</p>
              <div className="author-row"><span className="avatar">{project.author[0]}</span><div><strong>{project.author}</strong><small>{project.location}</small></div><span className="days">还剩 {project.days} 天</span></div>
              <div className="progress-copy"><strong>¥{project.raised.toLocaleString()}</strong><span>目标 ¥{project.target.toLocaleString()}</span></div>
              <div className="progress"><span style={{width:`${project.raised/project.target*100}%`}}/></div>
              <div className="supporters">已有 {project.supporters} 人投下第一束光</div>
            </div>
          </article>
        </div>
        <div className="actions"><button className="round pass" onClick={()=>next("left")} aria-label="跳过这个想法">×</button><button className="details" onClick={()=>setNotice("完整计划包含预算、时间表和成果承诺")}>查看完整计划</button><button className="round support" onClick={()=>next("right")} aria-label="支持这个想法">♥</button></div>
        <p className="gesture-hint">← 左滑看看下一个 · 右滑表达支持 →</p>
      </div>
    </section>

    <section className="principles">
      <div><span>01</span><h3>小额，也能启动</h3><p>项目目标保持具体，让第一笔支持真正推动下一步。</p></div>
      <div><span>02</span><h3>先证明，再公开</h3><p>身份、能力和预算经过核验，故事不能代替证据。</p></div>
      <div><span>03</span><h3>支持之后有回音</h3><p>每个发起者都要更新进展，交代资金如何变成结果。</p></div>
    </section>
    <section className="manifesto"><p>“真正稀缺的，也许不是好想法，<br/>而是有人愿意为它的第一步点头。”</p><button onClick={()=>setSubmitOpen(true)}>把我的想法放上来 <span>↗</span></button></section>
    <footer><span>火种 HUOZHONG · 产品概念原型</span><span>不托管资金 · 不承诺回报 · 支持要有结果</span></footer>

    {notice&&<button className="toast" onClick={()=>setNotice("")}>{notice}<span>×</span></button>}
    {supportOpen&&<div className="modal-backdrop" onClick={()=>setSupportOpen(false)}><section className="modal support-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSupportOpen(false)}>×</button><p className="eyebrow">RIGHT SWIPE · SUPPORT</p><h2>为这个想法投下一束光</h2><p>选择你愿意支持的金额。当前为产品演示，只记录意向，不会产生真实付款。</p><div className="amounts">{[9,29,99,199].map(a=><button key={a} onClick={()=>confirmSupport(a)}>¥{a}</button>)}</div><label className="promise"><input type="checkbox" defaultChecked/> 项目有新进展时通知我</label><small>支持不是投资，不承诺财务回报。正式版将通过合规合作渠道完成。</small></section></div>}
    {submitOpen&&<div className="modal-backdrop" onClick={()=>setSubmitOpen(false)}><form className="modal idea-form" onSubmit={submitIdea} onClick={e=>e.stopPropagation()}><button type="button" className="close" onClick={()=>setSubmitOpen(false)}>×</button><p className="eyebrow">START A SPARK</p><h2>你想让什么开始发生？</h2><label>一句话说明你的想法<input required placeholder="例如：为社区老人做 10 个可视门铃"/></label><label>第一笔支持具体用来做什么？<textarea required placeholder="请写清购买什么、完成什么，以及多久能看到结果"/></label><div className="form-row"><label>需要多少元？<input required type="number" min="1" placeholder="3000"/></label><label>预计几天完成？<input required type="number" min="1" placeholder="30"/></label></div><button className="primary" type="submit">保存想法草稿</button><small>演示版不会上传或公开你的内容。</small></form></div>}
  </main>;
}
