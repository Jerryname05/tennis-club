var g=Object.defineProperty;var d=(n,e,t)=>e in n?g(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var a=(n,e,t)=>d(n,typeof e!="symbol"?e+"":e,t);import{b as l,L as m,G as f}from"./Game-Bn-BD_uY.js";const h={cliff:"地中海 · 悬崖平台",alps:"海拔 1800 米 · 高山草甸",savanna:"东非 · 帐篷营地"},u=`
.venue-title {
  position: fixed;
  top: 26px;
  left: 50%;
  z-index: 2;
  transform: translate(-50%, -8px);
  text-align: center;
  color: #fff;
  pointer-events: none;
  user-select: none;
  opacity: 0;
  transition: opacity 0.6s ease, transform 0.6s ease;
  text-shadow: 0 0 1px rgba(20, 16, 10, 0.55), 0 1px 3px rgba(20, 16, 10, 0.5), 0 0 20px rgba(20, 16, 10, 0.4);
}
.venue-title.show {
  opacity: 1;
  transform: translate(-50%, 0);
  transition: opacity 1.4s ease 0.8s, transform 1.4s ease 0.8s;
}
.venue-title h1 {
  margin: 0;
  padding-left: 0.08em;
  font-family: 'Songti SC', 'STSong', 'Noto Serif SC', 'Source Han Serif SC', 'Noto Serif CJK SC', serif;
  font-size: 31px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.08em;
  white-space: nowrap;
}
.venue-title-region {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 9px;
  font-family: 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.42em;
  padding-left: 0.42em;
  white-space: nowrap;
}
.venue-title-region::before,
.venue-title-region::after {
  content: '';
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.85));
  box-shadow: 0 0 6px rgba(20, 16, 10, 0.3);
}
.venue-title-region::after {
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0));
}
.venue-title-en {
  margin-top: 6px;
  font-family: 'Didot', 'Bodoni 72', 'Cormorant Garamond', 'Playfair Display', 'Times New Roman', serif;
  font-size: 15px;
  font-style: italic;
  letter-spacing: 0.16em;
  opacity: 0.95;
}
@media (max-width: 600px) {
  .venue-title { top: 64px; }
  .venue-title h1 { font-size: 22px; }
  .venue-title-region { font-size: 11px; gap: 10px; margin-top: 6px; letter-spacing: 0.3em; padding-left: 0.3em; }
  .venue-title-region::before,
  .venue-title-region::after { width: 22px; }
  .venue-title-en { font-size: 11px; margin-top: 4px; }
}
`;class x{constructor(e){a(this,"el",document.createElement("div"));a(this,"shown","");this.game=e;const t=document.createElement("style");t.textContent=u,document.head.appendChild(t),this.el.className="venue-title",this.el.setAttribute("aria-hidden","true"),document.body.appendChild(this.el),l.on("venue:changed",()=>this.refresh()),l.on("mode:changed",()=>this.refresh()),this.refresh()}refresh(){const e=this.game.venue.location,t=m.find(o=>o.id===e),r=!!t&&t.status==="open"&&this.game.modeId==="freeRoam";if(r&&this.shown!==e){const o=h[e]??t.place.split(/[，,]/)[0];this.el.innerHTML=`<h1>${t.name}</h1><div class="venue-title-region">${o}</div>`+(t.en?`<div class="venue-title-en">${t.en}</div>`:""),this.shown=e}this.el.classList.toggle("show",r)}}const i=new f(document.getElementById("app"),document.getElementById("hud"));i.start();new x(i);const c=new URLSearchParams(location.search),s=c.get("mode");(s==="ballMachine"||s==="versus")&&i.setMode(s);const p=c.get("room");p&&i.joinRoom(p);
