import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import API_HOST from "../config/APIHost";
import API_ENDPOINTS from "../config/APIEndPoints";
import { useNavigate } from "react-router-dom";
import VideoTestimonial from "../Component/VideoTestimonial";

/* ---------- styles (kept in this file) ---------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
:root{--b:#204ecf;--bd:#15349a;--bx:#0e2370;--bt:#eef2ff;--ink:#101a3d;--mut:#5b6685;--line:#e3e9f8;color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}

section.workforce-shift-section {

    margin-top: -69px;
}
    .mainHeader
    {display:none;}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font:400 16px/1.65 Poppins,system-ui,sans-serif;background:#fff;color:var(--ink);overflow-x:hidden}
h1,h2,h3{margin:0 0 .5em;line-height:1.15;letter-spacing:-.025em;font-weight:600}
h1{font-size:clamp(2.2rem,4.8vw,3.6rem);font-weight:700}h2{font-size:clamp(1.7rem,3vw,2.4rem)}h3{font-size:1.05rem;letter-spacing:-.01em}
p{margin:0 0 1em}.w{max-width:80%;margin:0 auto;padding:0 22px}section{padding:92px 0}.alt{    position: relative;;background:#f5f7fe}
.workforce-shift-copy.rv.on {
    padding-bottom: 0;
} section.workforce-shift-section {
    padding-bottom: .0;
}
.hd{max-width:680px;margin-bottom:46px}.hd p{color:var(--mut);font-size:1.03rem}
.tag{display:inline-block;color:var(--b);font-weight:600;font-size:.85rem;margin-bottom:12px;padding-left:34px;position:relative}.tag:before{content:"";position:absolute;left:0;top:50%;width:24px;height:2px;background:var(--b)}
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:10px;font:600 .96rem Poppins,sans-serif;text-decoration:none;border:2px solid var(--b);background:var(--b);color:#fff;cursor:pointer;transition:.2s}
.btn:hover{background:var(--bd);border-color:var(--bd);transform:translateY(-2px);box-shadow:0 12px 24px -10px rgba(32,78,207,.8)}
.btn .button-icon{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.btn.o{background:#fff;border-color:var(--b);color:var(--b)}.btn.o:hover{background:var(--bt);color:var(--b);box-shadow:none}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #8fb0ff;outline-offset:3px}
.ic{width:52px;height:52px;border-radius:14px;background:var(--bt);color:var(--b);display:grid;place-items:center;flex:none}.ic svg,.mi svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
nav{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
nav .w{display:flex;justify-content:space-between;align-items:center;min-height:76px;gap:24px}
.nav-contact{display:flex;align-items:center;justify-content:flex-end;gap:28px;flex-wrap:wrap}
.nav-contact a{display:inline-flex;align-items:center;gap:9px;color:var(--ink);text-decoration:none;font-size:.92rem;font-weight:500}
.nav-contact a:hover{color:var(--b)}
.nav-contact svg{width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.logo{font-weight:700;font-size:1.4rem;color:var(--b);text-decoration:none;display:flex;align-items:center;gap:9px}.logo i{width:30px;height:30px;border-radius:9px;background:var(--b);display:grid;place-items:center;color:#fff;font:700 .95rem Poppins;font-style:normal}
nav .links{display:flex;gap:28px}nav .links a{color:var(--ink);text-decoration:none;font-size:.92rem;font-weight:500}nav .links a:hover{color:var(--b)}nav .btn{padding:10px 22px}
.hero{background:#fff;color:var(--ink);padding:72px 0 130px;position:relative;overflow:hidden}
.hero:before{display:none}
.hero:after{display:none}
.hero .g{display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:center;position:relative;z-index:1}
.pill{display:inline-flex;align-items:center;gap:8px;background:var(--bt);color:var(--b);border:1px solid #cfdbfa;padding:6px 16px;border-radius:99px;font-size:.84rem;font-weight:500;margin-bottom:22px}.pill:before{content:"";width:8px;height:8px;border-radius:50%;background:#16a34a;box-shadow:0 0 0 4px rgba(22,163,74,.18)}
.lead{font-size:1.1rem;color:var(--mut);max-width:54ch}.ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.trust{display:flex;gap:26px;margin-top:38px;flex-wrap:wrap}.trust div{font-size:.85rem;color:var(--mut);display:flex;align-items:center;gap:8px}.trust svg{width:18px;height:18px;stroke:#16a34a;fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.sw{font-size:.76rem;color:var(--mut);margin-top:26px}.sw button{background:none;border:1px solid var(--line);color:var(--ink);border-radius:99px;padding:2px 12px;cursor:pointer;margin-left:6px;font-family:inherit}.sw button[aria-pressed=true]{background:var(--b);color:#fff;border-color:var(--b)}
.pw{position:relative}
.w h2 {
    text-transform: capitalize;
}
.App.CitadelLanding header.mainHeader
 {
    display: none;
}footer.citadel-footer
{
   display: none;
}
   .hero-offer-note {
    max-width: 560px;
    padding-left: 0 !important;
}
   .hero-offer-note {
    max-width: 560px;
    padding-left: 0;
}
    section#skills .w,section#models .w {
    position: relative;
}
    .cv-model-stripes {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    min-height: 420px;
    z-index: 0;
    pointer-events: none;
}
  footer {
    height: auto;
    min-height: auto;
    min-height: auto;
}
    .dk .tag {
    /* color: #b9ceff; */
    /* padding: 10px; */
    background: none;
}
.pick{background:linear-gradient(135deg,#204ecf 0%,#183eaa 48%,#0e2370 100%);color:#fff;border-radius:24px;padding:30px;border:1px solid rgba(255,255,255,.16);box-shadow:0 36px 70px -26px rgba(32,78,207,.62);position:relative;z-index:1}
.pick h2{font-size:1.25rem;margin-bottom:4px;color:#fff}.pick>p{font-size:.88rem;color:#d4defa;margin-bottom:0}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0}
.tabs button{border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;border-radius:12px;padding:11px 13px;cursor:pointer;font:600 .9rem Poppins,sans-serif;text-align:left;transition:.2s}
.tabs button small{display:block;font-weight:400;color:#c9d6fb;font-size:.72rem;line-height:1.35;margin-top:2px}
.tabs button:hover{border-color:#fff;background:rgba(255,255,255,.18)}.tabs button[aria-selected=true]{border-color:#fff;background:#fff;box-shadow:0 10px 22px -8px rgba(0,10,60,.5);color:var(--b)}.tabs button[aria-selected=true] small{color:var(--mut)}
.pn{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:18px;animation:in .4s}@keyframes in{from{opacity:0;transform:translateY(6px)}}
.pn h3{font-size:1.02rem;color:#fff}.pn p{font-size:.88rem;color:#d4defa;margin-bottom:.6em}.pn ul.t li:before{background:#fff}.pn ul.t li:after{border-color:var(--b)}
ul.t{list-style:none;padding:0;margin:0}ul.t li{padding-left:28px;position:relative;margin:8px 0;font-size:.9rem}
ul.t li:before,ul.t li:after{display:none}
ul.t li .tick-icon{position:absolute;left:0;top:4px;width:18px;height:18px;padding:3px;border-radius:50%;background:var(--b);color:#fff}
ul.t li .tick-icon path{stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.pick .note{font-size:.8rem;color:#c9d6fb;margin:14px 0 0}
.fc{position:absolute;background:#fff;color:var(--ink);border-radius:14px;padding:11px 16px;border:1px solid var(--line);box-shadow:0 18px 36px -14px rgba(32,78,207,.35);display:flex;gap:10px;align-items:center;font-size:.8rem;font-weight:600;z-index:2;animation:bob 5s ease-in-out infinite alternate}
.fc small{display:block;font-weight:400;color:var(--mut);font-size:.72rem}.fc .mi{width:34px;height:34px;border-radius:10px;background:var(--bt);color:var(--b);display:grid;place-items:center}.fc .mi svg{width:18px;height:18px}
.f1{top:-26px;left:-34px}.f2{bottom:-24px;right:-24px;animation-delay:-2.5s}@keyframes bob{to{transform:translateY(-9px)}}
.stats{margin-top:-62px;position:relative;z-index:3}.stats .w{display:grid;grid-template-columns:repeat(4,1fr);background:#fff;border-radius:20px;box-shadow:0 30px 60px -28px rgba(20,40,130,.45);border:1px solid var(--line);padding:8px}
.stats .w > div{text-align:center;padding:26px 10px;border-right:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}.stats .w > div:last-child{border:0}
.stats b{text-transform:capitalize;display:block;text-align:center;font-size:clamp(1.8rem,3vw,2.5rem);font-weight:700;color:var(--b);line-height:1.2}.stats span{text-transform:capitalize;display:block;text-align:center;color:var(--mut);font-size:13px;line-height:1.45;max-width:180px}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.pt{padding:30px;border-radius:20px;background:#fff;border:1px solid var(--line);transition:.3s}.pt .ic{margin-bottom:20px}
.pt:hover,.card:hover{transform:translateY(-6px);box-shadow:0 24px 48px -24px rgba(32,78,207,.45);border-color:#b8c9f7}
.pt p,.card p{color:var(--mut);font-size:.92rem;margin:0}
.bento{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:28px;transition:.3s;display:flex;flex-direction:column}
.card .k{color:var(--b);font-weight:600;font-size:.8rem;margin-bottom:6px}.card ul.t{margin-top:auto;padding-top:18px}
.card.hot{background:linear-gradient(160deg,var(--b),var(--bx));color:#fff;border:0;position:relative}.card.hot p,.card.hot .k{color:#d4defa}.card.hot ul.t li:before{background:#fff}.card.hot ul.t li:after{border-color:var(--b)}
.card.hot:after{content:"Most popular";position:absolute;top:16px;right:16px;background:#fff;color:var(--b);font-size:.7rem;font-weight:600;padding:3px 11px;border-radius:99px}
.mdl{display:grid;grid-template-columns:350px 1fr;gap:26px;align-items:stretch}.ml{display:flex;flex-direction:column;gap:12px}
.ml button{display:flex;gap:14px;align-items:center;text-align:left;padding:16px 18px;border-radius:18px;border:1.5px solid var(--line);background:#fff;cursor:pointer;font-family:inherit;color:var(--ink);transition:.25s;flex:1}
.ml button b{display:block;font-size:1.02rem;font-weight:600}.ml button small{color:var(--mut);font-size:.78rem}.ml .ic{width:46px;height:46px;transition:.25s}
.ml button:hover{border-color:var(--b)}.ml button[aria-selected=true]{background:var(--b);border-color:var(--b);color:#fff;transform:translateX(8px);box-shadow:0 20px 36px -16px rgba(32,78,207,.85)}
.ml button[aria-selected=true] small{color:#d4defa}.ml button[aria-selected=true] .ic{background:rgba(255,255,255,.18);color:#fff}
.mp{background:#fff;border:1px solid var(--line);border-radius:26px;padding:38px;box-shadow:0 30px 60px -36px rgba(32,78,207,.5);animation:in .45s;position:relative;overflow:hidden}
.mp:before{content:"";position:absolute;top:-90px;right:-90px;width:260px;height:260px;border-radius:50%;background:radial-gradient(var(--bt),transparent 70%)}
.mp>*{position:relative}.mp .k{display:inline-block;background:var(--bt);color:var(--b);font-weight:600;font-size:.8rem;padding:5px 14px;border-radius:99px;margin-bottom:14px}
.mp h3{font-size:clamp(1.6rem,2.6vw,2.1rem);margin-bottom:.3em}.mp>p{color:var(--mut);}
.mg{display:grid;grid-template-columns:1fr 1fr;gap:4px 24px;margin:18px 0}.mg ul.t{display:contents}
.bp{background:var(--bt);border-radius:14px;padding:14px 18px;font-weight:600;color:var(--b);font-size:.93rem;display:flex;gap:10px;align-items:center}.bp:before{display:none}.bp .arrow-icon{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.wk{margin-top:24px;padding-top:22px;border-top:1px dashed #c9d6f7;display:flex;gap:24px;align-items:flex-end;flex-wrap:wrap;justify-content:space-between}
.wk>div:first-child{font-size:.78rem;color:var(--mut)}.wk>div:first-child b{display:block;color:var(--ink);font-size:.9rem;margin-bottom:2px}
.bars{display:flex;gap:10px;align-items:flex-end}.bars span{width:38px;text-align:center;font-size:.7rem;color:var(--mut)}.bars span i{display:block;height:64px;border-radius:9px;background:var(--bt);margin-bottom:6px;position:relative;overflow:hidden}
.bars span i:after{content:"";position:absolute;left:0;right:0;bottom:0;height:var(--h);background:linear-gradient(180deg,#5b86ff,var(--b));border-radius:9px;animation:gr .7s ease-out}@keyframes gr{from{height:0}}
.mp .btn{margin-top:22px}
@media(max-width:960px){
.hero-stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 10px;margin-top:24px;padding-top:18px}
.hero-stat span{font-size:.68rem}
.hero2 .ctas{gap:10px}
.hero2 .ctas .btn{padding:13px 18px}
.mdl{grid-template-columns:1fr}.ml{display:grid;grid-template-columns:1fr 1fr}.ml button[aria-selected=true]{transform:none}.mp{padding:26px}.mg{grid-template-columns:1fr}}
@media(max-width:560px){.ml{grid-template-columns:1fr}.ml small{display:none}}
.pcs{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;align-items:stretch}
.pc{background:#fff;border:1px solid var(--line);border-radius:22px;padding:32px 26px 26px;display:flex;flex-direction:column;transition:.3s;position:relative;overflow:hidden}
.pc:before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,#5b86ff,var(--b))}
.pc:hover{transform:translateY(-6px);box-shadow:0 24px 48px -24px rgba(32,78,207,.5)}
.pc .k{color:var(--b);font-weight:600;font-size:.85rem}.pc .pr{font-size:1.5rem;font-weight:700;letter-spacing:-.02em;margin:8px 0 6px;line-height:1.2}.pc small{color:var(--mut);font-size:.8rem;line-height:1.5}
.pc hr{border:0;border-top:1px solid var(--line);margin:20px 0 14px;width:100%}.pc ul.t{flex:1}.pc .btn{margin-top:24px;justify-content:center;padding:12px}
.pc.hot{background:linear-gradient(160deg,var(--b),var(--bx));color:#fff;border:0}.pc.hot:before{background:#8fb0ff}.pc.hot .k{color:#cfdcff}.pc.hot small{color:#d4defa}.pc.hot hr{border-color:rgba(255,255,255,.22)}
.pc.hot ul.t li:before{background:#fff}.pc.hot ul.t li:after{border-color:var(--b)}.pc.hot .btn{background:#fff;color:var(--b);border-color:#fff}
.pnote{text-align:center;margin:30px 0 0;color:var(--mut);font-size:.9rem}
@media(max-width:960px){.pcs{grid-template-columns:1fr 1fr}}@media(max-width:560px){.pcs{grid-template-columns:1fr}}
.fn{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}.fn .card{flex-direction:row;gap:20px}.fn ul{list-style:none;padding:0;margin:16px 0 0;display:flex;flex-wrap:wrap;gap:8px}
.fn li{padding:5px 14px;border-radius:99px;background:var(--bt);color:var(--b);font-size:.8rem;font-weight:500}
.dk{background:linear-gradient(160deg,var(--bd),var(--bx));color:#fff}.dk .hd p{color:#c3d1f7}.dk .tag{color:#9fc0ff}.dk .tag:before{background:#9fc0ff}
.six{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.six .card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);color:#fff}.six .card:hover{background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.4)}
.six .card p{color:#c3d1f7}.six .k{color:#9fc0ff}.six .ic{background:rgba(255,255,255,.14);color:#fff;margin-bottom:18px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;counter-reset:s;position:relative}
.steps:before{content:"";position:absolute;top:28px;left:8%;right:8%;border-top:2px dashed #b8c9f7}
.st{counter-increment:s;position:relative;text-align:center;padding:0 8px}
.st:before{content:counter(s);display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--b);color:#fff;font-weight:700;font-size:1.2rem;margin:0 auto 20px;box-shadow:0 0 0 8px #fff,0 12px 24px -8px rgba(32,78,207,.7);position:relative}
.st p{color:var(--mut);font-size:.9rem}
.faq{max-width:820px;margin:0 auto}details{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px 24px;margin-bottom:12px;transition:.2s}details[open]{border-color:var(--b);box-shadow:0 14px 30px -20px rgba(32,78,207,.7)}
summary{font-weight:600;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;align-items:center}summary::-webkit-details-marker{display:none}
summary:after{content:"+";flex:none;width:30px;height:30px;border-radius:50%;background:var(--bt);color:var(--b);display:grid;place-items:center;font-size:1.3rem;transition:.25s}details[open] summary:after{transform:rotate(45deg);background:var(--b);color:#fff}
details p{color:var(--mut);margin:12px 0 0;font-size:.94rem}
.cta{background:linear-gradient(135deg,var(--b),var(--bx));color:#fff;position:relative;overflow:hidden}.cta:before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 1.2px,transparent 1.2px);background-size:26px 26px}
.cta .g{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;position:relative}.cta p{color:#d4defa}
.cta form input,.cta form select{height:42px;padding:9px 13px;font-size:.9rem}.cta form textarea{height:58px;min-height:58px;max-height:58px;padding:10px 13px;font:400 .9rem Poppins,sans-serif;resize:none}.cta form label{margin:12px 0 5px;font-size:.8rem}.cta form h3{font-size:1.3rem}.cta form>p{font-size:.86rem;margin-bottom:8px}.cta-copy .tag{color:#dbe5ff;margin-bottom:16px}.cta-copy h2{max-width:540px;font-size:clamp(2rem,3.6vw,2.8rem);line-height:1.12;margin-bottom:18px}.cta-copy p{max-width:520px;font-size:1rem;line-height:1.8}.cta-copy .cta-accent{width:54px;height:4px;border-radius:8px;background:#9db7ff;margin:0 0 22px}
form{background:#fff;color:var(--ink);border-radius:22px;padding:34px;box-shadow:0 40px 80px -30px rgba(0,0,20,.7)}form h3{font-size:1.3rem}form>p{color:var(--mut)!important;font-size:.9rem}
label{display:block;font-weight:600;font-size:.84rem;margin:16px 0 6px}
input,select,textarea{width:100%;padding:13px 15px;border:1.5px solid var(--line);border-radius:10px;font:inherit;background:#f8faff;color:var(--ink);transition:.2s}input:focus,select:focus,textarea:focus{border-color:var(--b);background:#fff;outline:0;box-shadow:0 0 0 4px rgba(32,78,207,.15)}\nform textarea{height:45px;min-height:45px;max-height:45px;resize:none;}
form .btn{width:100%;justify-content:center;margin-top:22px}.ok{display:none;margin-top:14px;color:var(--b);font-weight:600;text-align:center}
footer{background:#0a1650;color:#9fb0e6;padding:26px 0;font-size:.82rem;text-align:center}
.rv{opacity:0;transform:translateY(22px);transition:opacity .7s,transform .7s}.rv.on{opacity:1;transform:none}
@media(max-width:960px){.hero .g,.cta .g{grid-template-columns:1fr}.bento,.steps{grid-template-columns:1fr 1fr}.three,.six,.fn{grid-template-columns:1fr}.stats .w{grid-template-columns:1fr 1fr}.stats .w > div:nth-child(2){border-right:0}section{padding:68px 0}nav .links{display:none}.fc{display:none}.steps:before{display:none}.st{margin-bottom:12px}}
@media(max-width:560px){.bento,.steps{grid-template-columns:1fr}.fn .card{flex-direction:column}.hero{padding-top:56px}}
/* Mobile model tabs: show the selected panel immediately below its active tab */
.model-tab-item{display:contents}
.mp-mobile{display:none}
@media(max-width:960px){
  .ml{display:grid;grid-template-columns:1fr 1fr;align-items:start;gap:12px}
  .model-tab-item{display:flex;flex-direction:column;min-width:0;gap:12px}
  .mp-desktop{display:none}
  .mp-mobile{display:block;width:100%;padding:22px;text-align:center;grid-column:1/-1}
  .mp-mobile .mg{grid-template-columns:1fr;gap:8px;text-align:left}
  .mp-mobile .bp{justify-content:center;text-align:center}
  .mp-mobile .k{margin-left:auto;margin-right:auto}
}
@media(max-width:560px){
  .ml{grid-template-columns:1fr}
  .ml small{display:block}
  .model-tab-item{width:100%}
  .mp-mobile{padding:22px 18px}
}

@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}}

.hero2{background:#f8f9fc;position:relative;overflow:hidden;padding:88px 0 80px;text-align:center}
.hero2:before{content:"";position:absolute;top:-140px;left:-180px;width:600px;height:600px;background:radial-gradient(circle,rgba(255,214,102,.5),transparent 65%)}
.hero2:after{content:"";position:absolute;top:-100px;right:-140px;width:480px;height:480px;background:radial-gradient(circle,rgba(36,104,255,.13),transparent 65%)}
.hero2 .w{position:relative;z-index:1}
.hero2 h1{font-size:clamp(2.3rem,5.6vw,4.5rem);font-weight:700;line-height:1.1;letter-spacing:-.035em;max-width:1000px;margin:0 auto 24px;color:#0b0f1c}.hb{color:#204ecf}
.hero2 .lead{max-width:720px;margin:0 auto;font-size:1.1rem;color:#3b4560}
.hero2 .ctas{justify-content:center;margin-top:34px}
.hero-offer-note{    padding-left: 0;max-width:100%;margin-top:18px;padding:12px 16px;border-top:1px solid #d9e0f2;color:#53617f;font-size:12px;line-height:1.7;text-align:left}
.hero-stats{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:12px 26px;max-width:100%;margin:22px auto 0;padding:0;border:0}
.hero-stat{display:flex;flex-direction:row;align-items:center;gap:7px;min-width:0;white-space:nowrap}
.hero-stat strong{font-size:13px;line-height:1.4;color:#53617f;font-weight:400}
.hero-stat strong b{font:inherit;color:inherit}
.hero-stat span{font-size:13px;line-height:1.4;color:#53617f}
.hero-stat .stat-check{width:15px;height:15px;flex:none;stroke:#16a34a;fill:none;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}
.hero2 .btn{background:#2468ff;border-color:#2468ff;border-radius:12px;padding:15px 30px}.hero2 .btn:hover{background:#1a54dd;border-color:#1a54dd}
.hero2 .btn.o{background:transparent;color:#2468ff}.hero2 .btn.o:hover{background:#eaf1ff;color:#2468ff}
.hero2 .sw{margin-top:22px;color:var(--mut)}
.tr{display:flex;align-items:center;gap:36px;max-width:1040px;margin:64px auto 56px;text-align:left}.tr p{flex:none;max-width:230px;font-size:.9rem;margin:0;color:#3b4560}
.mq{overflow:hidden;flex:1;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 88%,transparent)}
.mq div{display:flex;gap:46px;width:max-content;animation:mq 34s linear infinite}.mq span{font-size:1.2rem;font-weight:600;color:#9aa4bd;white-space:nowrap}@keyframes mq{to{transform:translateX(-50%)}}
.shd{margin-bottom:28px}.shd h2{margin-bottom:6px}.shd p{color:var(--mut);margin:0}
.sc{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;text-align:left}
.sk{background:#eff1f6;border-radius:26px;padding:26px;text-decoration:none;color:var(--ink);display:flex;flex-direction:column;transition:.3s}
.sk:hover{transform:translateY(-6px);background:#e8edfb;box-shadow:0 24px 44px -26px rgba(36,104,255,.55)}
.mk{background:#fff;border-radius:18px;padding:16px;box-shadow:0 10px 24px -14px rgba(20,30,70,.25);margin-bottom:22px}
.mh{display:flex;gap:12px;align-items:center}.mh .ic{width:40px;height:40px;border-radius:12px;background:#eaf1ff;color:#2468ff}.mh .ic svg{width:20px;height:20px}
.mh b{display:block;font-size:.92rem;line-height:1.2}.mh em{font-style:normal;color:var(--mut);font-size:.72rem;line-height:1.3;display:block}
.mbr{display:flex;gap:6px;align-items:flex-end;height:46px;margin-top:16px}.mbr i{flex:1;height:100%;border-radius:6px;background:#eef2ff;position:relative;overflow:hidden}
.mbr i:after{content:"";position:absolute;left:0;right:0;bottom:0;height:var(--h);background:#2468ff;border-radius:6px;animation:gr .8s ease-out}
.sk h3{font-size:1.1rem;margin-bottom:.4em}.sk p{color:var(--mut);font-size:.9rem}.sk ul.t li:before{background:#2468ff}.sk ul.t{flex:1}
.go{margin-top:18px;font-weight:600;font-size:.88rem;color:#2468ff}
.sn{margin:30px 0 0;color:var(--mut);font-size:.9rem}.sn a{color:#2468ff;font-weight:600}
.stats{margin-top:-72px;padding-top:0}
@media(max-width:960px){.sc{grid-template-columns:1fr 1fr}.tr{flex-direction:column;align-items:center;text-align:center;gap:14px;margin:44px auto}.hero2{padding-top:56px}}
@media(max-width:560px){.sc{grid-template-columns:1fr}}

.hero2{text-align:left;padding:84px 0 150px}
.hero2 .g{display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:center}
.hero2 h1{font-size:clamp(2.2rem,4.7vw,3.9rem);margin:0 0 22px;max-width:none}
.hero2 .lead{margin:0;max-width:54ch}.hero2 .ctas{justify-content:flex-start}.hero-offer-note{max-width:560px}
.hero2 .pick{background:linear-gradient(135deg,#204ecf 0%,#12358f 52%,#091d59 100%)}
.hero2 .tabs button[aria-selected=true]{color:#2468ff}.hero2 .pn ul.t li:after{border-color:#2468ff}
@media(max-width:960px){.hero2 .g{grid-template-columns:1fr}.hero2{padding-top:52px}}

/* CTA buttons below Engagement Models and Services */
.section-cta{
  display:flex;
  justify-content:center;
  margin-top:38px;
  position:relative;
  z-index:1;
}
.section-cta .btn{
  border-radius:10px;
  padding:14px 28px;
}
@media(max-width:560px){
  .section-cta{margin-top:26px}
  .section-cta .btn{
    width:100%;
    justify-content:center;
    text-align:center;
  }
}

/* ---------- final class styling corrections ---------- */
.tag{display:inline-flex;align-items:center;gap:10px;padding:0;margin:0 0 14px;color:var(--b);font-size:.76rem;font-weight:700;line-height:1.4;letter-spacing:.12em;text-transform:uppercase}
.tag:before{content:"";position:static;display:inline-block;width:28px;height:2px;flex:0 0 28px;background:currentColor;border-radius:2px}
.hd .tag{margin-bottom:14px}
.dk .tag{color:#b9ceff}
.dk .tag:before{background:currentColor}
.cta-copy .tag{color:#dbe5ff;margin-bottom:18px}
.cta-copy .tag:before{background:#9db7ff}
.cta-copy{max-width:600px}
.cta-copy h2{color:#fff}
.cta-copy p{color:#e0e8ff}
.cta-copy .cta-accent{width:48px;height:4px;border-radius:10px;background:#9db7ff;margin:0 0 22px}

.cta-contact-details{display:flex;flex-direction:column;gap:14px;margin-top:28px}
.cta-contact-details a{display:flex;align-items:center;gap:13px;width:max-content;max-width:100%;color:#fff;text-decoration:none;font-size:.96rem;font-weight:500;transition:opacity .2s,transform .2s}
.cta-contact-details a:hover{opacity:.82;transform:translateX(3px)}
.cta-contact-icon{width:42px;height:42px;display:grid;place-items:center;flex:none;border:1px solid rgba(255,255,255,.28);border-radius:12px;background:rgba(255,255,255,.12);color:#fff}
.cta-contact-icon svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.cta-contact-text small{display:block;color:#cbd8ff;font-size:.72rem;font-weight:400;line-height:1.3;margin-bottom:2px}
.cta form{width:100%;min-width:0}
.cta form label{color:var(--ink);display:block}
.cta form input,.cta form select,.cta form textarea{display:block;width:100%;box-sizing:border-box;border:1px solid #dce4f4;border-radius:9px;background:#f8faff;color:var(--ink);font-family:inherit;line-height:1.4;transition:border-color .2s,box-shadow .2s,background .2s}
.cta form input,.cta form select{height:42px;padding:8px 12px;font-size:.88rem}
.cta form textarea{height:58px;min-height:58px;max-height:58px;padding:9px 12px;font-size:.88rem;resize:none}
.cta form input:focus,.cta form select:focus,.cta form textarea:focus{outline:0;border-color:var(--b);background:#fff;box-shadow:0 0 0 3px rgba(32,78,207,.13)}
.cta form .btn{min-height:46px;border-radius:9px}
@media(max-width:960px){.cta .g{grid-template-columns:1fr;gap:34px}.cta-copy{max-width:720px}}

.contact-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;row-gap:2px}
.contact-form-field{min-width:0}
.contact-form-field label{display:block;margin:12px 0 5px}
.contact-form-field input,.contact-form-field textarea{display:block;width:100%;box-sizing:border-box}
.contact-form-last{width:100%;grid-column:1/-1}
@media(max-width:560px){.contact-form-grid{grid-template-columns:1fr}}

@media(max-width:560px){.w{max-width:100%;padding-left:18px;padding-right:18px}.cta{padding:58px 0}.cta form{padding:24px 20px;border-radius:16px}.cta-copy h2{font-size:clamp(1.8rem,8vw,2.35rem)}.tag{font-size:.7rem}}

/* Responsive header, stats, tabs and process timeline */
.desktop-tab-panel{display:block}
.mobile-tab-panel{display:none}
@media(max-width:960px){
  nav .w{min-height:68px;gap:14px}
  .logo img{max-width:210px!important;max-height:48px!important}
  .nav-contact{gap:12px}
  .nav-contact a{font-size:.82rem;gap:6px}
  .nav-contact svg{width:17px;height:17px}
  .stats .w{grid-template-columns:repeat(2,minmax(0,1fr))}
  .stats .w > div{padding:20px 12px}
  .stats .w > div:nth-child(2){border-right:0}
}
@media(max-width:600px){
  nav .w{min-height:0;padding-top:12px;padding-bottom:12px;align-items:flex-start;flex-direction:column;gap:10px}
  .logo img{max-width:190px!important;max-height:42px!important}
  .nav-contact{width:100%;justify-content:flex-start;gap:8px 18px}
  .nav-contact a{font-size:.76rem}
  .nav-contact a span{overflow-wrap:anywhere}
  .nav-contact a[href^="mailto:"]{display:none!important}
  .nav-contact svg{width:15px;height:15px}
  .hero2{padding:42px 0 112px}
  .hero2 .g{gap:28px}
  .hero2 h1{font-size:clamp(2rem,9vw,2.65rem)}
  .hero2 .lead{font-size:.96rem}
  .hero2 .ctas{flex-direction:column;align-items:stretch}
  .hero2 .ctas .btn{justify-content:center;width:100%}
  .pick{padding:22px 18px;border-radius:18px}
  .tabs{grid-template-columns:1fr;gap:9px}
  .tabs button{width:100%;padding:12px 14px}
  .desktop-tab-panel{display:none}
  .mobile-tab-panel{display:block;margin:0 0 8px;padding:16px}
  .stats{margin-top:-58px}
  .stats .w{grid-template-columns:repeat(2,minmax(0,1fr));padding:6px;border-radius:16px}
  .stats .w > div{padding:16px 7px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}
  .stats .w > div:nth-child(2n){border-right:0}
  .stats .w > div:nth-last-child(-n+2){border-bottom:0}
  .stats b{font-size:1.65rem}
  .stats span{font-size:13px;line-height:1.35;display:block}
  .steps{grid-template-columns:1fr;gap:24px;padding-left:0}
  .steps:before{display:block;top:26px;bottom:28px;left:27px;right:auto;height:auto;border-top:0;border-left:2px dashed #b8c9f7}
  .st{text-align:left;padding:0 0 0 78px;min-height:58px;margin:0}
  .st:before{position:absolute;left:0;top:0;margin:0;width:56px;height:56px}
  .st h3{margin:4px 0 7px}
  .st p{margin:0}
}

/* ---------- single unified case-study slider ---------- */
.case-studies-section{padding:76px 0 82px;background:linear-gradient(145deg,#f7f9ff 0%,#eef3ff 55%,#f8faff 100%);position:relative;overflow:hidden}
.case-studies-section:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(32,78,207,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(32,78,207,.04) 1px,transparent 1px);background-size:30px 30px;pointer-events:none}
.case-studies-inner{position:relative;z-index:1}
.case-studies-intro{max-width:760px;margin:0 auto 34px;text-align:center}
.case-studies-intro .tag{display:inline-flex;margin-bottom:12px}
.case-studies-intro h2{font-size:clamp(2rem,4vw,3rem);line-height:1.08;color:#101a3d;margin:0 0 12px;letter-spacing:-.035em}
.case-studies-intro p{font-size:14px;line-height:1.75;color:#53617c;margin:0 auto;max-width:650px}
.case-slider-shell{position:relative;max-width:1240px;margin:0 auto}
.case-slide{display:grid;grid-template-columns:1.02fr .98fr;gap:34px;align-items:stretch;padding:34px;background:rgba(255,255,255,.88);border:1px solid #e1e8f8;border-radius:28px;box-shadow:0 24px 60px -42px rgba(24,55,130,.28);height:600px;min-height:600px;box-sizing:border-box}
.case-slide-copy{min-width:0;padding:8px 4px;display:flex;flex-direction:column;justify-content:center;overflow:hidden;box-sizing:border-box}
.case-slide-kicker{display:inline-flex;align-items:center;border:1px solid #b9c8ef;background:#f1f5ff;color:#204ecf;border-radius:999px;padding:9px 16px;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-bottom:24px}
.case-slide-logo{display:inline-flex;align-items:center;justify-content:center;background:#087b4b;color:#fff;border:4px double #fff;outline:3px dotted #087b4b;outline-offset:3px;padding:5px 13px;font:700 28px/1 Georgia,serif;margin:0 0 22px}
.case-slide-copy h3{font-size:clamp(1.75rem,3vw,2.55rem);line-height:1.12;color:#101a3d;margin:0 0 16px;letter-spacing:-.035em}
.case-slide-copy h3 span{color:var(--b)}
.case-slide-copy>p{font-size:13px;line-height:1.8;color:#53617c;margin:0 0 20px;max-width:650px}
.case-slide-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:25px 0}
.case-slide-metric{background:#fff;border:1px solid #e4eaf7;border-radius:16px;padding:17px 16px;box-shadow:0 12px 30px -25px rgba(22,50,110,.3)}
.case-slide-metric strong{display:block;font-size:clamp(1.45rem,2.6vw,2.15rem);line-height:1.1;color:var(--b);white-space:nowrap}
.case-slide-metric span{display:block;color:#64708a;font-size:11px;margin-top:7px}
.case-slide-scope-title{font-size:12px;font-weight:700;color:#17213a;margin:0 0 11px}
.case-slide-scope{display:flex;flex-wrap:wrap;gap:8px}
.case-slide-scope span{border:1px solid #d6deef;border-radius:999px;padding:8px 12px;background:#fff;font-size:10px;color:#26334e;display:inline-flex;align-items:center;gap:7px}
.case-slide-scope span:before{content:"";width:6px;height:6px;border-radius:50%;background:#435dff;flex:none}
.case-slide-visual{position:relative;min-width:0;background:#e9efff;border-radius:22px;padding:18px;height:100%;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden;box-sizing:border-box}
.case-slide-visual img{width:100%;height:100%;max-height:430px;object-fit:contain;display:block;border-radius:14px}
.case-slide-visual:after{content:"";position:absolute;inset:18px;border:1px solid rgba(32,78,207,.1);border-radius:14px;pointer-events:none}
.case-slide-bottom{display:flex;align-items:center;justify-content:space-between;gap:18px;margin:20px 4px 0}
.case-slide-link{display:inline-flex;align-items:center;gap:9px;color:var(--b);font-size:12px;font-weight:700;text-decoration:none;text-transform:uppercase;letter-spacing:.03em}
.case-slide-link:hover{gap:14px}
.case-slider-controls{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:25px}
.case-slider-arrow{width:44px;height:44px;border:0;border-radius:13px;background:#dfe7f7;color:#15349a;font-size:23px;line-height:1;cursor:pointer;transition:.2s}
.case-slider-arrow:hover{background:#204ecf;color:#fff;transform:translateY(-2px)}
.case-slider-dots{display:flex;align-items:center;gap:8px;margin:0 8px}
.case-slider-dot{width:9px;height:9px;border:1px solid #204ecf;border-radius:50%;background:transparent;padding:0;cursor:pointer;transition:.2s}
.case-slider-dot[aria-current="true"]{background:#204ecf;transform:scale(1.25)}
.case-slide-count{font-size:11px;color:#64708a;min-width:42px;text-align:center;font-variant-numeric:tabular-nums}
@media(max-width:900px){.case-slide{grid-template-columns:1fr;grid-template-rows:300px 1fr;gap:18px;padding:25px;height:900px;min-height:900px}.case-slide-visual{height:300px;min-height:300px;max-height:300px;grid-row:1}.case-slide-visual img{max-height:260px}.case-slide-copy{grid-row:2;overflow:hidden}}
@media(max-width:650px){.case-studies-section{padding:52px 0 58px}.case-studies-intro{margin-bottom:25px;text-align:left}.case-slide{padding:17px;border-radius:20px;gap:14px;height:900px;min-height:900px;grid-template-rows:220px 1fr}.case-slide-visual{height:220px;min-height:220px;max-height:220px;padding:10px;border-radius:15px}.case-slide-visual:after{inset:10px}.case-slide-visual img{max-height:240px}.case-slide-kicker{font-size:9px;margin-bottom:18px}.case-slide-logo{font-size:23px}.case-slide-copy h3{font-size:1.7rem}.case-slide-metrics{gap:8px;margin:20px 0}.case-slide-metric{padding:14px 11px}.case-slide-metric strong{font-size:1.45rem}.case-slide-metric span{font-size:9px}.case-slide-scope span{font-size:9px;padding:7px 10px}.case-slide-bottom{margin-top:16px}.case-slider-arrow{width:40px;height:40px}}



/* ---------- real results case-study carousel ---------- */
.real-results-section{padding:76px 0 82px;background:#fff;position:relative;overflow:hidden}

.real-results-heading{max-width:760px;margin:0 0 58px}
.real-results-heading h2{font-size:clamp(2.1rem,4vw,3.35rem);line-height:1.08;letter-spacing:-.045em;margin:0 0 24px;font-weight:750}
.real-results-heading p{font-size:16px;line-height:1.8;color:#15252a;max-width:660px;margin:0}
.real-results-card{display:grid;grid-template-columns:.78fr 1.55fr;gap:22px;align-items:stretch;min-height:480px}
.real-results-portrait{min-height:480px;border-radius:22px;background:#f0f2f7;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box}
.real-results-portrait img{width:100%;height:100%;max-height:444px;object-fit:contain;display:block;border-radius:12px}
.real-results-content{background:#f8f4f1;border-radius:22px;padding:42px 40px;display:grid;grid-template-columns:1.35fr .8fr;gap:36px;min-height:480px;box-sizing:border-box}
.real-results-client-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}.real-results-client-header h3{margin:0!important}.real-results-country{display:inline-flex;align-items:center;flex:none}.real-results-country img{display:block;width:28px;height:18px;object-fit:cover;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.08)}.real-results-quote .real-results-category{margin:0 0 18px}.real-results-quote{display:flex;flex-direction:column;min-width:0}
.real-results-quote .real-results-category{font-size:11px;letter-spacing:.15em;text-transform:uppercase;font-weight:700;color:#204ecf;margin:0 0 18px}
.real-results-quote h3{font-size:clamp(1.7rem,2.5vw,2.35rem);font-weight:700;line-height:1.18;letter-spacing:-.035em;color:#542006;margin:0 0 20px}
.real-results-quote>p{font-size:15px;line-height:1.8;color:#30343b;margin:0}
.real-results-stats{display:flex;flex-direction:column;justify-content:center;gap:22px}
.real-results-stat{border-left:2px solid #ff6b54;padding:5px 0 5px 20px}
.real-results-stat strong{display:block;font-size:clamp(2rem,3.3vw,3rem);line-height:1;color:#343434;font-weight:500;letter-spacing:-.04em}
.real-results-stat span{display:block;font-size:13px;line-height:1.55;color:#334155;margin-top:7px}
.real-results-controls{display:flex;align-items:center;justify-content:center;gap:15px;margin-top:24px}
.real-results-controls>button{width:44px;height:44px;border:0;border-radius:13px;background:#e6eaf2;color:#17213a;font-size:24px;cursor:pointer}
.real-results-controls>button:hover{background:#204ecf;color:#fff}
.real-results-dots{display:flex;align-items:center;gap:9px}
.real-results-dots button{width:9px;height:9px;padding:0;border:1px solid #204ecf;border-radius:50%;background:transparent;cursor:pointer}
.real-results-dots button.is-active{background:#204ecf;transform:scale(1.25)}
.real-results-count{font-size:11px;color:#64708a;font-variant-numeric:tabular-nums}
@media(max-width:850px){.real-results-content{grid-template-columns:1fr;gap:30px}.real-results-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.real-results-stat{padding-left:12px}}
@media(max-width:600px){.real-results-section{padding:54px 0 60px}.real-results-heading{margin-bottom:28px}.real-results-heading h2{font-size:2rem}.real-results-heading p{font-size:14px}.real-results-card{grid-template-columns:1fr;gap:14px;min-height:0}.real-results-portrait{min-height:260px;max-height:260px;padding:10px}.real-results-portrait img{max-height:240px}.real-results-content{padding:24px 20px;min-height:0;gap:25px}.real-results-quote h3{font-size:1.55rem}.real-results-quote>p{font-size:13px}.real-results-stats{grid-template-columns:1fr;gap:14px}.real-results-stat strong{font-size:2rem}}

/* ---------- client testimonials section ---------- */
.testimonials-section{position:relative;overflow:hidden;padding:88px 0 94px;background:radial-gradient(circle at 8% 18%,rgba(255,213,150,.42),transparent 28%),radial-gradient(circle at 92% 16%,rgba(255,199,188,.42),transparent 30%),linear-gradient(135deg,#fffaf1 0%,#fff 48%,#fff5f1 100%)}
.testimonials-inner{max-width:1240px;position:relative;z-index:1}
.testimonials-heading{text-align:center;max-width:760px;margin:0 auto 42px}
.testimonials-eyebrow{display:inline-flex;align-items:center;margin:0 0 14px;padding:0;border:0;border-radius:0;background:transparent;color:var(--b);font-size:.76rem;font-weight:700;line-height:1.4;letter-spacing:.12em;text-transform:uppercase}
.testimonials-heading h2{font-size:clamp(1.7rem,3vw,2.4rem);line-height:1.15;color:#101a3d;margin:0 0 14px;letter-spacing:-.025em;font-weight:600}
.testimonials-heading h2 span{color:#101a3d}
.testimonials-heading p{max-width:650px;margin:0 auto;color:var(--mut);font-size:14px;line-height:1.8}
.testimonials-proof{display:flex;align-items:center;justify-content:center;gap:9px;margin-top:22px;color:#77717b;font-size:12px}
.testimonials-proof b{color:#f0785b;font-size:17px}
.testimonials-layout{display:grid;grid-template-columns:.95fr 1.9fr;gap:20px;align-items:stretch;max-width:1160px;margin:0 auto}
.testimonial-feature{background:linear-gradient(150deg,#30258c,#252078);border-radius:18px;padding:34px;color:#fff;display:flex;flex-direction:column;min-height:430px;box-shadow:0 22px 50px -35px rgba(39,31,125,.55)}
.testimonial-person{display:flex;align-items:center;gap:13px;margin-bottom:24px}
.testimonial-avatar{width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;background:#eee9ff;color:#30258c;font-weight:800;font-size:17px;overflow:hidden;border:3px solid rgba(255,255,255,.8)}
.testimonial-avatar img{width:100%;height:100%;object-fit:cover}
.testimonial-person strong{display:block;font-size:16px;color:inherit;margin-bottom:5px}
.testimonial-person small{display:block;color:rgba(255,255,255,.7);font-size:13px}
.testimonial-stars{display:flex;align-items:center;gap:5px;color:#ffc35a;margin-bottom:18px}.testimonial-stars svg{display:block;width:17px;height:17px;fill:currentColor;flex:none}
.testimonial-quote-mark{display:block;width:38px;height:32px;color:rgba(255,255,255,.34);margin:5px 0 18px;flex:none}.testimonial-card-quote{display:block;width:25px;height:21px;color:#b8c8ff;margin:0 0 10px;flex:none}.testimonial-metrics{display:flex;flex-wrap:wrap;gap:8px;margin-top:15px}.testimonial-metrics span{display:inline-flex;align-items:center;padding:7px 11px;border-radius:12px;background:#f4f6fc;border:1px solid #e4e8f3;color:#2858d8;font-size:10px;font-weight:700;letter-spacing:.03em}
.testimonial-feature blockquote{font-size:clamp(1rem,1.5vw,1.18rem);line-height:1.8;margin:0 0 24px;color:#fff;flex:1}
.testimonial-feature .testimonial-source{font-size:11px;color:rgba(255,255,255,.7);margin-top:auto}
.testimonial-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.testimonial-card{background:rgba(255,255,255,.94);border:1px solid #eee7e2;border-radius:17px;padding:25px 24px;display:flex;flex-direction:column;min-height:205px;box-shadow:0 14px 36px -30px rgba(50,35,55,.28)}
.testimonial-card .testimonial-person{margin-bottom:17px}
.testimonial-card .testimonial-avatar{width:52px;height:52px;background:#eeeaff;color:#30258c;border-color:#f3efff}
.testimonial-card .testimonial-person strong{color:#282080;font-size:15px}
.testimonial-card .testimonial-person small{color:#8a8790}
.testimonial-card .testimonial-stars{gap:4px;margin-bottom:10px}.testimonial-card .testimonial-stars svg{width:16px;height:16px}
.testimonial-card blockquote{font-size:14px;line-height:1.8;color:#34313a;margin:0;flex:1}
.testimonial-card .testimonial-meta{font-size:11px;color:#89838e;margin-top:15px}
.testimonial-bottom{display:flex;justify-content:center;margin-top:30px}
.testimonial-bottom a{display:inline-flex;align-items:center;gap:9px;border-radius:999px;padding:13px 21px;background:#fff;border:1px solid #ddd7f1;color:#292080;font-size:12px;font-weight:700;text-decoration:none;box-shadow:0 10px 25px -22px rgba(30,25,90,.5)}
.testimonial-bottom a:hover{background:#292080;color:#fff}
@media(max-width:900px){.testimonials-layout{grid-template-columns:1fr}.testimonial-feature{min-height:0}.testimonial-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.testimonials-section{padding:58px 0 64px}.testimonials-heading{text-align:center;margin:0 auto 28px}.testimonials-heading p{margin:0 auto}.testimonials-proof{justify-content:center}.testimonials-layout{gap:14px}.testimonial-feature{padding:25px;border-radius:16px}.testimonial-grid{grid-template-columns:1fr;gap:12px}.testimonial-card{min-height:0;padding:21px}.testimonial-feature blockquote{font-size:1rem}}


/* Local MP4 hero background */
.hero2{position:relative;isolation:isolate;overflow:hidden;background:#101827;text-align:center;padding:60px 0;min-height:90vh;display:flex;align-items:center}
.hero2:before,.hero2:after{display:none}
.hero-video-bg{position:absolute;inset:0;z-index:-2;overflow:hidden}
.hero-video-bg video{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;object-position:center center}
.hero-video-overlay{position:absolute;inset:0;background:#000;opacity:0.8;z-index:-1}
.hero2 .w{position:relative;z-index:1;width:100%;max-width:1200px}
.hero2 .g{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(340px,.92fr);gap:48px;align-items:center}
.hero2 .hero-copy{text-align:left}
.hero2 .hero-copy h1{max-width:720px;margin:0 0 22px;text-align:left}
.hero2 .hero-copy .lead{max-width:680px;margin:0;text-align:left}
.hero2 .hero-copy .ctas{justify-content:flex-start}
.hero-support-panel{padding:28px;border-radius:22px;background:rgba(10,20,44,.82);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(10px);color:#fff;text-align:left;box-shadow:0 24px 60px rgba(0,0,0,.22)}
.hero-support-panel h2{font-size:1.45rem;color:#fff;margin:0 0 8px}
.hero-support-panel>p{color:rgba(255,255,255,.82);font-size:.9rem;margin:0 0 18px}
.hero-support-panel .tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 14px}
.hero-support-panel .tabs button{min-width:0}
.hero-support-panel .pn{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.22)}
.hero-support-panel .pn h3{color:#fff}.hero-support-panel .pn p,.hero-support-panel .note{color:rgba(255,255,255,.82)}
.hero-support-panel .note{font-size:.78rem;margin:14px 0 0}
.hero2 h1{text-transform:capitalize;max-width:1000px;margin:0 auto 22px;color:#fff;font-size:clamp(2.5rem,5.6vw,4.6rem);line-height:1.08}
.hero2 .hb{color:#8fb0ff}
.hero2 .lead{max-width:800px;margin:0 auto;color:rgba(255,255,255,.92);font-size:clamp(1rem,1.5vw,1.18rem)}
.hero2 .ctas{justify-content:center;margin-top:32px}
.hero2 .btn{background:#204ecf;border-color:#204ecf;color:#fff}
.hero2 .btn.o{background:rgba(255,255,255,.12);border-color:#fff;color:#fff}
.hero2 .btn.o:hover{background:#fff;color:#204ecf}
.hero2 .hero-stats{display:flex;justify-content:center;flex-wrap:wrap;gap:12px 26px;margin:28px auto 0}
.hero2 .hero-stat{color:#fff}
.hero2 .hero-stat strong,.hero2 .hero-stat span{color:#fff}
@media(max-width:960px){.hero2 .g{grid-template-columns:1fr;gap:30px}.hero2 .hero-copy{text-align:center}.hero2 .hero-copy h1,.hero2 .hero-copy .lead{margin-left:auto;margin-right:auto;text-align:center}.hero2 .hero-copy .ctas{justify-content:center}.hero-support-panel{max-width:680px;width:100%;margin:0 auto}}
@media(max-width:700px){.hero2{min-height:90vh;padding:56px 0 70px}.hero2 .ctas{flex-direction:column;align-items:center}.hero2 .ctas .btn{width:min(100%,360px);justify-content:center}.hero-support-panel{padding:22px}.hero-support-panel .tabs{grid-template-columns:1fr 1fr}}

/* Clutch rating badge centered directly below hero CTA buttons */
.hero-rating-badge{display:flex;justify-content:center;align-items:center;width:100%;margin:22px auto 0}
.hero-rating-badge img{display:block;width:min(100%,300px);height:auto;max-height:120px;object-fit:contain}
@media(max-width:700px){.hero-rating-badge{margin-top:18px}.hero-rating-badge img{width:min(82vw,270px);max-height:105px}}

/* Final layout refinements: centered hero and centered Real Results heading */
.hero2{ text-align:center; }
.hero2 .g{ display:block; width:100%; max-width:1100px; margin:0 auto; }
.hero2 .hero-copy{ width:100%; max-width:900px; margin:0 auto; text-align:center; }
.hero2 .hero-copy h1{ max-width:900px; margin:0 auto 22px; text-align:center; }
.hero2 .hero-copy .lead{ max-width:800px; margin:0 auto; text-align:center; }
.hero2 .hero-copy .ctas{ justify-content:center; }
.hero-support-panel{ display:none !important; }
.real-results-heading{ max-width:850px; margin:0 auto 48px; text-align:center; }
.real-results-heading h2{ text-align:center; margin:0 auto 18px; }
.real-results-heading p{ max-width:720px; margin:0 auto; text-align:center; }
@media(max-width:700px){.hero2 .hero-copy .ctas{align-items:center}.real-results-heading{margin-bottom:30px}}


/* ---------- transparent header + updated hero trust assets ---------- */
nav{
  position:absolute;
  top:0;
  left:0;
  right:0;
  width:100%;
  z-index:30;
  background:transparent !important;
  border-bottom:0 !important;
  box-shadow:none !important;
  backdrop-filter:none !important;
}
nav .w{min-height:82px}
nav .nav-contact a{color:#fff}
nav .nav-contact a:hover{color:#dce7ff}
nav .nav-contact svg{color:#fff}
.logo img{max-width:250px !important;max-height:58px !important}
.hero2{
  background:transparent !important;
  padding-top:125px !important;
  position:relative;
  isolation:isolate;
}
.hero-video-overlay{display:block !important;position:absolute;inset:0;z-index:-1;linear-gradient(180deg, rgba(5, 12, 28, .62) 0%, rgb(5 12 28 / 78%) 48%, rgba(5, 12, 28, .68) 100%) !important;pointer-events:none}
.hero2 .hero-copy{position:relative;z-index:2}
.hero2 .hero-trust-images{
  position:relative;
  z-index:10;
  display:flex;
  justify-content:center;
  align-items:center;
  gap:15px;
  width:100%;
  margin:22px auto 0;
  flex-wrap:wrap;
}
.hero-trust-images img{
  display:block;
  width:auto;
  max-width:min(27%,225px);
  height:auto;
  max-height:64px;
  object-fit:contain;
}
@media(max-width:700px){
  nav .w{min-height:0;padding-top:12px;padding-bottom:12px;align-items:center;flex-direction:row;gap:10px}
  .logo img{max-width:175px !important;max-height:42px !important}
  .nav-contact{gap:8px;justify-content:flex-end}
  .nav-contact a{font-size:.7rem}
  .nav-contact a span{overflow-wrap:anywhere}
  .hero2{padding-top:118px !important}
  .hero-trust-images{gap:12px;margin-top:20px}
  .hero-trust-images img{max-width:39%;max-height:50px}
}



/* ---------- refreshed case study layout: story first, metrics below, visual panel ---------- */
.real-results-card{
  grid-template-columns:minmax(0,1.12fr) minmax(320px,.88fr);
  gap:26px;
  min-height:440px;
  align-items:stretch;
}
.real-results-content{
  grid-column:1;
  grid-row:1;
  display:flex;
  flex-direction:column;

  background:#fff;
  border:1px solid #e6ebf5;
  border-radius:26px;
  padding:38px;
  gap:26px;
  min-height:440px;
  box-shadow:0 20px 55px -38px rgba(20,45,100,.32);
}
.real-results-quote{width:100%}
.real-results-quote>p{max-width:680px}
.real-results-stats{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:14px;
  width:100%;
  padding-top:22px;
  border-top:1px solid #e8edf7;
}
.real-results-stat{
  border:1px solid #e4eaf7;
  border-left:3px solid #204ecf;
  border-radius:14px;
  background:linear-gradient(145deg,#f8faff,#fff);
  padding:17px 18px;
}
.real-results-stat strong{color:#204ecf;font-weight:700;font-size:clamp(1.8rem,3vw,2.5rem)}
.real-results-stat span{font-size:12px;color:#64708a}
.real-results-portrait{
  grid-column:2;
  grid-row:1;
  position:relative;
  min-height:440px;
  border-radius:28px;
  padding:34px;
  background:radial-gradient(circle at 82% 15%,rgba(143,176,255,.38),transparent 30%),linear-gradient(145deg,#101a3d 0%,#183b91 58%,#204ecf 100%);
  border:0;
  box-shadow:0 24px 55px -30px rgba(18,42,110,.5);
}
.real-results-portrait:before{
  content:"CASE STUDY";
  position:absolute;
  top:20px;
  left:22px;
  z-index:2;
  color:rgba(255,255,255,.82);
  font-size:10px;
  font-weight:700;
  letter-spacing:.18em;
}
.real-results-portrait:after{
  content:"";
  position:absolute;
  width:170px;
  height:170px;
  right:-55px;
  bottom:-65px;
  border:1px solid rgba(255,255,255,.2);
  border-radius:50%;
  box-shadow:0 0 0 22px rgba(255,255,255,.04),0 0 0 44px rgba(255,255,255,.035);
  pointer-events:none;
}
.real-results-portrait img{
  position:relative;
  z-index:1;
  width:100%;
  height:100%;
  max-height:350px;
  padding:14px;
  object-fit:contain;
  border-radius:18px;
  background:#fff;
  box-shadow:0 22px 45px rgba(0,0,0,.22);
}
.real-results-quote .real-results-category{color:#204ecf}
.real-results-quote .real-results-category{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 18px}.real-results-quote .real-results-category .real-results-country{margin-left:auto}
.real-results-quote h3{color:#101a3d}
.real-results-controls{margin-top:28px}
.real-results-controls>button{border-radius:50%;background:#eef2ff;color:#204ecf}
.real-results-controls>button:hover{background:#204ecf;color:#fff}
@media(max-width:850px){
  .real-results-card{grid-template-columns:1fr;gap:16px}
  .real-results-content{grid-column:1;grid-row:2;min-height:0}
  .real-results-portrait{grid-column:1;grid-row:1;min-height:300px;max-height:300px}
  .real-results-portrait img{max-height:235px}
}
@media(max-width:600px){
  .real-results-card{grid-template-columns:1fr}
  .real-results-content{padding:25px 20px;gap:20px}
  .real-results-stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding-top:17px}
  .real-results-stat{padding:13px 11px}
  .real-results-stat strong{font-size:1.55rem}
  .real-results-stat span{font-size:10px}
  .real-results-portrait{min-height:230px;max-height:230px;padding:25px 16px 16px}
  .real-results-portrait img{max-height:175px;padding:9px}
}

/* ---------- refreshed premium testimonial design ---------- */
.testimonials-section{padding:96px 0 100px;background:linear-gradient(180deg,#f5f7fc 0%,#fff 100%)}
.testimonials-heading{max-width:780px;margin:0 auto 52px;text-align:center}
.testimonials-eyebrow{color:#204ecf;font-size:11px;letter-spacing:.16em;font-weight:700;margin-bottom:16px}
.testimonials-heading h2{font-size:clamp(2rem,3.7vw,3rem);line-height:1.12;letter-spacing:-.04em;color:#111c36;margin:0 0 16px}
.testimonials-heading h2 span{color:#204ecf}
.testimonials-heading p{max-width:660px;color:#64708a;font-size:15px;line-height:1.85}
.testimonials-proof{display:inline-flex;margin-top:20px;padding:9px 15px;border:1px solid #e0e7f5;border-radius:999px;background:#fff;color:#586681;font-size:11px}
.testimonials-proof b{color:#f06b63;font-size:14px}
.testimonials-layout{grid-template-columns:minmax(280px,.88fr) minmax(0,1.7fr);gap:18px;max-width:1180px}
.testimonial-feature{min-height:450px;padding:34px 32px;border-radius:24px;background:radial-gradient(circle at 100% 0%,rgba(93,132,255,.35),transparent 38%),linear-gradient(145deg,#172b5d 0%,#101a3c 100%);border:1px solid rgba(255,255,255,.12);box-shadow:0 28px 60px -38px rgba(13,29,70,.65)}
.testimonial-person{gap:13px;margin-bottom:22px}
.testimonial-avatar{width:50px;height:50px;border:2px solid rgba(255,255,255,.75);background:#e8edff;color:#204ecf;font-size:14px}
.testimonial-person strong{font-size:14px;font-weight:700;letter-spacing:-.01em}
.testimonial-person small{font-size:11px;line-height:1.5;letter-spacing:.01em}
.testimonial-stars{gap:4px;margin-bottom:18px;color:#ffbd4a}.testimonial-stars svg{width:16px;height:16px}
.testimonial-quote-mark{width:34px;height:28px;color:rgba(255,255,255,.3);margin:0 0 12px}
.testimonial-feature blockquote{font-size:clamp(1rem,1.35vw,1.12rem);line-height:1.85;letter-spacing:-.01em;font-weight:400;color:#f7f9ff;margin:0 0 24px}
.testimonial-metrics{gap:7px;margin-top:auto}
.testimonial-metrics span{padding:7px 10px;border-radius:8px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.16);color:#fff;font-size:10px;font-weight:600}
.testimonial-feature .testimonial-source{font-size:10px;color:rgba(255,255,255,.55);margin-top:20px}
.testimonial-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.testimonial-card{position:relative;min-height:215px;padding:24px 23px;border-radius:20px;background:#fff;border:1px solid #e7ebf4;box-shadow:0 14px 34px -28px rgba(24,42,85,.35);transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
.testimonial-card:hover{transform:translateY(-5px);border-color:#c9d6f5;box-shadow:0 22px 42px -28px rgba(32,78,207,.28)}
.testimonial-card .testimonial-person{margin-bottom:15px}
.testimonial-card .testimonial-avatar{width:44px;height:44px;background:#edf2ff;color:#204ecf;border:1px solid #dce5ff;font-size:12px}
.testimonial-card .testimonial-person strong{font-size:13px;color:#172344;font-weight:700}
.testimonial-card .testimonial-person small{font-size:10px;color:#8791a7}
.testimonial-card .testimonial-stars{margin-bottom:10px;color:#f2ad36}.testimonial-card .testimonial-stars svg{width:14px;height:14px}
.testimonial-card-quote{width:20px;height:17px;color:#9aaddd;margin:0 0 7px}
.testimonial-card blockquote{font-size:12px;line-height:1.8;color:#536078;letter-spacing:0;margin:0}
.testimonial-card .testimonial-meta{font-size:10px;color:#98a1b3;margin-top:13px}
.testimonial-bottom{margin-top:34px}
.testimonial-bottom a{padding:12px 20px;border:1px solid #d9e2f5;background:#fff;color:#204ecf;box-shadow:0 10px 24px -20px rgba(32,78,207,.4)}
.testimonial-bottom a:hover{background:#204ecf;color:#fff}
@media(max-width:900px){.testimonials-layout{grid-template-columns:1fr;max-width:760px}.testimonial-feature{min-height:0}.testimonial-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.testimonials-section{padding:62px 0 68px}.testimonials-heading{margin-bottom:28px}.testimonials-heading h2{font-size:2rem}.testimonials-heading p{font-size:13px}.testimonials-layout{gap:13px}.testimonial-feature{padding:24px 21px;border-radius:18px}.testimonial-feature blockquote{font-size:14px;line-height:1.8}.testimonial-grid{grid-template-columns:1fr;gap:12px}.testimonial-card{padding:20px;min-height:0}.testimonial-card blockquote{font-size:12px}}


/* ---------- workforce shift: left heading + overlapping sticky card stack ---------- */
.workforce-shift-section{padding:104px 0 120px;background:linear-gradient(135deg,#f7f9ff 0%,#fff 58%,#f4f7ff 100%);position:relative;overflow:visible}
.workforce-shift-layout{display:grid;grid-template-columns:minmax(280px,.88fr) minmax(0,1.12fr);gap:clamp(42px,7vw,100px);align-items:start}
.workforce-shift-copy{position:sticky;top:150px;align-self:start;padding:42px 0;transition:opacity .7s,transform .7s}
.workforce-shift-copy h2{font-size:clamp(2rem,3.5vw,3.1rem);line-height:1.12;letter-spacing:-.04em;color:#101a3d;margin:0 0 22px}
 .workforce-shift-copy>p{font-size:1.02rem;line-height:1.85;color:#5b6685;max-width:450px;margin:0}
.workforce-shift-image{width:min(80%,1440px);max-width:none;margin:34px auto -120px;position:relative;z-index:4;border-radius:22px;overflow:hidden;box-shadow:0 24px 55px -30px rgba(22,48,110,.35)}
.workforce-shift-image img{display:block;width:100%;height:300px;object-fit:cover;object-position:center;border-radius:22px}
.workforce-shift-section{padding-bottom:120px}
@media(max-width:900px){.workforce-shift-image{width:90%;margin:24px auto -72px}.workforce-shift-image img{height:clamp(210px,42vw,320px)}.workforce-shift-section{padding-bottom:72px}}
@media(max-width:600px){.workforce-shift-image{width:calc(100% - 36px);margin:20px auto -60px;border-radius:16px}.workforce-shift-image img{height:220px;border-radius:16px}.workforce-shift-section{padding-bottom:60px}}
.workforce-shift-cards{display:flex;flex-direction:column;gap:0;padding:12px 0 36px;isolation:isolate}
.workforce-shift-card{position:sticky;top:150px;padding:28px 30px 28px 92px;margin-bottom:22px;background:#fff;border:1px solid #e3e9f8;border-radius:22px;box-shadow:0 22px 50px -30px rgba(25,55,130,.34);transition:opacity .7s,transform .7s,border-color .25s,box-shadow .25s}
.workforce-shift-card:nth-child(1){top:150px;z-index:1}
.workforce-shift-card:nth-child(2){top:174px;z-index:2}
.workforce-shift-card:nth-child(3){top:198px;z-index:3}
.workforce-shift-card:hover{border-color:#b9c9f5;box-shadow:0 24px 52px -28px rgba(32,78,207,.36)}
.workforce-shift-card .ic{position:absolute;left:26px;top:29px;width:48px;height:48px;border-radius:14px}
.workforce-shift-copy {
    padding-bottom: 0;
}

.workforce-shift-number{position:absolute;right:24px;top:20px;color:#dce5fb;font-size:13px;font-weight:700;letter-spacing:.08em}
.workforce-shift-card h3{max-width:440px;margin:0 30px 9px 0;color:#101a3d;font-size:1.12rem;line-height:1.35}
.workforce-shift-card p{margin:0;color:#5b6685;font-size:.9rem;line-height:1.7}
@media(max-width:900px){.workforce-shift-section{padding:72px 0}.workforce-shift-layout{grid-template-columns:1fr;gap:28px}.workforce-shift-copy{position:static;max-width:720px;padding:0}.workforce-shift-cards{max-width:none;padding-top:0}.workforce-shift-card,.workforce-shift-card:nth-child(n){position:relative;top:auto;margin-bottom:14px}}
@media(max-width:600px){.workforce-shift-section{padding:60px 0}.workforce-shift-layout{gap:24px}.workforce-shift-cards{padding-top:18px;padding-bottom:0}.workforce-shift-card{padding:23px 20px 23px 78px;min-height:145px;border-radius:17px}.workforce-shift-card .ic{left:18px;top:23px;width:44px;height:44px}.workforce-shift-number{right:17px;top:14px}.workforce-shift-card h3{font-size:1rem;margin-right:22px}.workforce-shift-card p{font-size:.84rem}.workforce-shift-copy h2{font-size:2rem}.workforce-shift-copy>p{font-size:.92rem}}

/* ---------- responsive fixes: tablet + mobile header ---------- */
@media(max-width:768px){
  body{padding:0!important;margin:0!important;overflow-x:hidden}
  .w{width:100%;max-width:100%;padding-left:18px;padding-right:18px}
  nav{position:absolute!important;top:0;left:0;right:0;width:100%;}
  nav .w{width:100%;min-height:0;padding:12px 18px;display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:12px}
  .logo{min-width:0;flex:0 1 auto}
  .logo img{width:auto;max-width:min(42vw,175px)!important;max-height:42px!important;object-fit:contain}
  .nav-contact{min-width:0;flex:1;display:flex;justify-content:flex-end;align-items:center;gap:7px 12px;flex-wrap:wrap}
  .nav-contact a{font-size:clamp(10px,2vw,12px);line-height:1.3;white-space:normal;min-width:0}
  .nav-contact a span{min-width:0;overflow-wrap:break-word}
  .hero2{min-height:0;padding:118px 0 56px!important}
  .hero2 .w{padding-left:18px;padding-right:18px}
  .hero2 .g{grid-template-columns:1fr!important;gap:26px!important}
  .hero2 .hero-copy{text-align:center}
  .hero2 .hero-copy h1{font-size:clamp(30px,6vw,44px);line-height:1.12;text-align:center;margin:0 auto 18px;max-width:100%;overflow-wrap:anywhere}
  .hero2 .hero-copy .lead{font-size:clamp(14px,2.4vw,16px);line-height:1.65;text-align:center;margin:0 auto;max-width:65ch}
  .hero2 .hero-copy .ctas{justify-content:center;gap:10px;flex-wrap:wrap}
  .hero2 .hero-copy .ctas .btn{width:auto;max-width:100%;justify-content:center}
  .hero2 .hero-copy{position:relative;z-index:5}
  .hero2 .hero-trust-images{position:relative;z-index:20;display:flex;visibility:visible;opacity:1;gap:10px;margin-top:22px;padding-bottom:8px}
  .hero2 .hero-trust-images img{display:block;visibility:visible;opacity:1;max-width:30%;max-height:48px}
  section{padding:58px 0}
}
@media(max-width:520px){
  nav .w{align-items:center;padding:9px 12px;gap:8px;min-height:54px}
  .logo{flex:0 0 auto;max-width:38%}
  .logo img{max-width:36vw!important;max-height:34px!important}
  .nav-contact{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:3px;width:auto}
  .nav-contact a{font-size:clamp(8px,2.45vw,10px);line-height:1.2;white-space:nowrap;gap:4px;justify-content:flex-end}
  .nav-contact a span{overflow-wrap:normal;word-break:normal;white-space:nowrap}
  .nav-contact svg{width:12px;height:12px;flex:none}
  .hero2{padding-top:100px!important;padding-bottom:48px!important}
  .hero2 .hero-copy h1{font-size:clamp(28px,8vw,36px)}
  .hero2 .hero-copy .ctas{flex-direction:column;align-items:stretch}
  .hero2 .hero-copy .ctas .btn{width:100%;padding:12px 16px}
  .hero2 .hero-trust-images{z-index:20;margin-top:22px;padding-bottom:10px}
  .hero2 .hero-trust-images img{display:block;visibility:visible;opacity:1;max-width:42%;max-height:44px}
  .real-results-card,.case-slide{width:100%;min-width:0}
}

/* ---------- FIX 2: compact Google / trust rating badges (laptop + mobile) ---------- */
.hero2 .hero-trust-images{gap:14px!important;margin-top:20px!important;flex-wrap:nowrap!important}
.hero2 .hero-trust-images img{height:48px!important;max-height:48px!important;width:auto!important;max-width:180px!important;object-fit:contain!important}

@media(max-width:768px){
  /* FIX 2 (mobile): badges stay on one line, smaller */
  .hero2 .hero-trust-images{gap:10px!important;margin-top:18px!important;padding-bottom:0!important}
  .hero2 .hero-trust-images img{height:36px!important;max-height:36px!important;max-width:31%!important}

  /* FIX 3: breathing space between hero (1st), stats (2nd) and workforce (3rd) sections */
  .hero2{padding-bottom:96px!important}
  .stats{margin-top:-52px!important}
  section.workforce-shift-section{margin-top:0!important;padding-top:56px!important;padding-bottom:56px!important}
  .workforce-shift-cards{padding-bottom:0!important}
}

@media(max-width:600px){
  /* FIX 1: header shows only call + mail icons on mobile */
  .nav-contact{flex-direction:row!important;align-items:center!important;justify-content:flex-end!important;gap:10px!important;flex-wrap:nowrap!important}
  .nav-contact a,
  .nav-contact a[href^="mailto:"]{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:38px!important;height:38px!important;padding:0!important;gap:0!important;border-radius:50%!important;border:1px solid rgba(255,255,255,.35)!important;background:rgba(255,255,255,.12)!important}
  .nav-contact a span{display:none!important}
  .nav-contact svg{width:17px!important;height:17px!important}

  /* FIX 3: stats – more space inside boxes, all 4 numbers same size (4th no longer bigger/wrapping) */
  .stats .w > div{padding:20px 8px!important;gap:6px!important}
  .stats b{font-size:clamp(1.15rem,5.4vw,1.5rem)!important;white-space:nowrap!important;line-height:1.2!important}
  .stats span{font-size:12px!important}
}

/* ---------- hero: mobile description + hide rating badges on phone ---------- */
.lead-mobile{display:none}
@media(max-width:600px){
  .lead-desktop{display:none}
  .lead-mobile{display:inline}
  .hero2 .hero-trust-images{display:none!important}
}

/* ---------- services section (tabs + sub-domain panel) ---------- */
.svc-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:22px}
.svc-tabs button{display:flex;align-items:center;gap:12px;min-width:0;padding:14px 16px;border:1.5px solid var(--line);border-radius:16px;background:#fff;color:var(--ink);cursor:pointer;font:600 .88rem/1.3 Poppins,sans-serif;text-align:left;transition:.25s}
.svc-tabs .ic{width:40px;height:40px;border-radius:12px;transition:.25s}
.svc-tabs .ic svg{width:20px;height:20px}
.svc-tabs button:hover{border-color:var(--b)}
.svc-tabs button[aria-selected=true]{background:var(--b);border-color:var(--b);color:#fff;box-shadow:0 18px 32px -16px rgba(32,78,207,.85)}
.svc-tabs button[aria-selected=true] .ic{background:rgba(255,255,255,.18);color:#fff}
.svc-panel{background:#fff;border:1px solid var(--line);border-radius:26px;padding:34px;box-shadow:0 30px 60px -36px rgba(32,78,207,.5);animation:in .45s}
.svc-panel-head{display:flex;align-items:center;justify-content:space-between;gap:20px;padding-bottom:22px;margin-bottom:24px;border-bottom:1px dashed #c9d6f7}
.svc-count{display:inline-block;background:var(--bt);color:var(--b);font-size:.76rem;font-weight:600;padding:5px 14px;border-radius:99px;margin-bottom:10px}
.svc-panel-head h3{font-size:clamp(1.4rem,2.4vw,1.9rem);margin:0}
.svc-panel-head .btn{flex:none}
.svc-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.svc-group{background:#f8faff;border:1px solid #e6ecf9;border-radius:16px;padding:18px 18px 20px}
.svc-group h4{display:flex;align-items:center;gap:9px;margin:0 0 12px;font-size:.93rem;font-weight:600;color:var(--ink)}
.svc-group h4:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--b);box-shadow:0 0 0 4px rgba(32,78,207,.14);flex:none}
.svc-group ul{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px}
.svc-group li{padding:5px 12px;border-radius:99px;background:#fff;border:1px solid #dbe4fa;color:var(--b);font-size:.78rem;font-weight:500;line-height:1.5}
@media(max-width:960px){.svc-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}.svc-groups{grid-template-columns:repeat(2,minmax(0,1fr))}.svc-panel{padding:26px}}
@media(max-width:600px){.svc-tabs{gap:8px}.svc-tabs button{padding:11px 12px;gap:9px;font-size:.78rem;border-radius:13px}.svc-tabs .ic{width:32px;height:32px;border-radius:10px}.svc-tabs .ic svg{width:17px;height:17px}.svc-panel{padding:20px 18px;border-radius:18px}.svc-panel-head{flex-direction:column;align-items:stretch}.svc-panel-head .btn{justify-content:center}.svc-groups{grid-template-columns:1fr;gap:12px}}

/* ---------- services section: table option ---------- */
.svct-section{background:linear-gradient(180deg,#fff 0%,#f5f7fe 100%);position:relative;overflow:hidden}
.svct-section:before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(32,78,207,.07) 1.2px,transparent 1.2px);background-size:26px 26px;pointer-events:none}
.svct-section .container{position:relative;z-index:1}
.svct-hd{text-align:center;margin:0 0 34px}
.svct-hd .tag{justify-content:center}
.svct-hd p{color:var(--mut)}

/* category pills */
.svct-tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:0 0 30px}
.svct-tabs button{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:1.5px solid var(--line);border-radius:99px;background:#fff;color:var(--ink);cursor:pointer;font:500 .85rem/1.3 Poppins,sans-serif;white-space:nowrap;transition:.2s}
.svct-tabs button svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.svct-tabs button:hover{border-color:var(--b);color:var(--b);transform:translateY(-2px)}
.svct-tabs button[aria-selected=true]{background:var(--b);border-color:var(--b);color:#fff;box-shadow:0 12px 24px -12px rgba(32,78,207,.8)}

/* card */
.svct-card{background:#fff;border:1px solid var(--line);border-radius:26px;overflow:hidden;box-shadow:0 34px 70px -40px rgba(32,78,207,.55);animation:in .45s}
.svct-card-head{position:relative;overflow:hidden;display:flex;align-items:center;gap:18px;padding:30px 34px;color:#fff;background:radial-gradient(circle at 85% 0%,rgba(143,176,255,.45),transparent 40%),linear-gradient(135deg,#204ecf 0%,#183eaa 48%,#0e2370 100%)}
.svct-card-head:after{content:"";position:absolute;width:190px;height:190px;right:-60px;bottom:-110px;border:1px solid rgba(255,255,255,.2);border-radius:50%;box-shadow:0 0 0 24px rgba(255,255,255,.04),0 0 0 48px rgba(255,255,255,.03);pointer-events:none}
.svct-card-head>*{position:relative;z-index:1}
.svct-card-head .ic{display:grid!important;place-items:center;flex:none;width:56px;height:56px;border-radius:16px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.24);color:#fff}
.svct-card-head .ic svg{width:26px;height:26px}
.svct-card-head>div>span{display:block;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:#c9d6fb;font-weight:600}
.svct-card-head h3{margin:3px 0 0;font-size:clamp(1.2rem,2.2vw,1.6rem);color:#fff}
.svct-kpis{margin-left:auto;display:flex;gap:10px}
.svct-kpis div{min-width:92px;text-align:center;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(6px)}
.svct-kpis b{display:block;font-size:1.4rem;line-height:1.1;font-weight:700}
.svct-kpis small{display:block;font-size:.68rem;color:#d4defa;letter-spacing:.06em;text-transform:uppercase;margin-top:3px}

/* table */
.svct-table{width:100%;border-collapse:separate;border-spacing:0;font-size:.9rem}
.svct-table thead th{background:#f5f7fe;color:var(--mut);font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;text-align:left;padding:14px 20px;border-bottom:1px solid var(--line)}
.svct-table thead th:first-child{width:76px;padding-left:34px}
.svct-table thead th:nth-child(2){width:28%}
.svct-table thead th:last-child{padding-right:34px}
.svct-table tbody td{position:relative;padding:20px;border-bottom:1px dashed #dbe3f6;vertical-align:middle;text-align:left;transition:background .25s}
.svct-table tbody tr:last-child td{border-bottom:0}
.svct-table tbody td:first-child{padding-left:34px}
.svct-table tbody td:last-child{padding-right:34px}
.svct-table tbody td:first-child:before{content:"";position:absolute;left:0;top:14px;bottom:14px;width:4px;border-radius:0 4px 4px 0;background:var(--b);transform:scaleY(0);transition:transform .25s}
.svct-table tbody tr:hover td{background:linear-gradient(90deg,#f3f6ff,#fff)}
.svct-table tbody tr:hover td:first-child:before{transform:scaleY(1)}

.svct-num{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;border:1.5px solid #cfdbfa;color:var(--b);font-weight:700;font-size:.85rem;transition:.25s}
.svct-table tbody tr:hover .svct-num{background:var(--b);border-color:var(--b);color:#fff;box-shadow:0 10px 20px -8px rgba(32,78,207,.7);transform:rotate(-6deg)}
.svct-sub{display:block;font-weight:600;color:var(--ink);font-size:.98rem}

.svct-table ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.svct-table li{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:10px;background:#fff;border:1px solid #dbe4fa;color:#26334e;font-size:.8rem;font-weight:500;line-height:1.4;transition:.2s}
.svct-table li svg{width:13px;height:13px;flex:none;stroke:var(--b);fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.svct-table li:hover{background:var(--b);border-color:var(--b);color:#fff}
.svct-table li:hover svg{stroke:#fff}


.svct-foot{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:22px 34px;background:linear-gradient(90deg,#eef2ff,#f8faff);border-top:1px solid var(--line)}
.svct-foot p{margin:0;color:var(--ink);font-size:.92rem;font-weight:500;display:flex;align-items:center;gap:10px}
.svct-foot p svg{width:20px;height:20px;flex:none;stroke:var(--b);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.svct-foot .btn{flex:none;padding:12px 22px}

/* guard against global table / container styles from the main site */
.svct-section .container{box-sizing:border-box}
.svct-card,.svct-card *{box-sizing:border-box}
.svct-table{table-layout:auto;max-width:100%}
.svct-table th,.svct-table td{white-space:normal;min-width:0;overflow-wrap:break-word}
.svct-table li{white-space:normal}
.svct-card-head>div:not(.svct-kpis){flex:1;min-width:0}

@media(max-width:960px){
  .svct-card-head{padding:26px 26px}
  .svct-table thead th,.svct-table tbody td{padding-left:16px;padding-right:16px}
  .svct-table thead th:first-child,.svct-table tbody td:first-child{padding-left:26px;width:66px}
  .svct-table thead th:last-child,.svct-table tbody td:last-child{padding-right:26px}
  .svct-foot{padding:20px 26px}
}
@media(max-width:700px){
  .svct-section .container{padding-left:16px;padding-right:16px}
  .svct-hd{text-align:left;margin-bottom:22px}.svct-hd .tag{justify-content:flex-start}
  .svct-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:18px}
  .svct-tabs button{white-space:normal;text-align:left;justify-content:flex-start;align-items:center;padding:10px 12px;border-radius:12px;font-size:.76rem;line-height:1.3;min-width:0}
  .svct-tabs button:hover{transform:none}
  .svct-card{border-radius:18px}
  .svct-card-head{flex-wrap:wrap;padding:20px 18px;gap:12px}
  .svct-card-head .ic{width:44px;height:44px;border-radius:13px}
  .svct-card-head .ic svg{width:22px;height:22px}
  .svct-card-head h3{font-size:1.12rem}
  .svct-kpis{margin-left:0;width:100%}
  .svct-kpis div{display:flex;align-items:center;justify-content:center;gap:8px;padding:8px 12px;border-radius:10px;min-width:0;flex:1}
  .svct-kpis b{font-size:1.05rem}
  .svct-kpis small{margin:0}
  /* keep it a real table on phones too: compact 3 columns */
  .svct-table{font-size:.8rem}
  .svct-table thead th{padding:11px 8px;font-size:.6rem;letter-spacing:.1em}
  .svct-table thead th:first-child,.svct-table tbody td:first-child{width:42px;padding-left:10px;padding-right:2px}
  .svct-table thead th:nth-child(2){width:31%}
  .svct-table thead th:last-child,.svct-table tbody td:last-child{padding-right:12px}
  .svct-table tbody td{padding:14px 8px;vertical-align:top}
  .svct-table tbody td:first-child:before{top:10px;bottom:10px;width:3px}
  .svct-num{width:30px;height:30px;border-radius:9px;font-size:.7rem}
  .svct-sub{font-size:.82rem;line-height:1.35;padding-top:5px}
  .svct-table ul{flex-direction:column;align-items:flex-start;gap:6px}
  .svct-table li{font-size:.72rem;padding:5px 9px;gap:5px;border-radius:8px;align-items:flex-start}
  .svct-table li svg{width:11px;height:11px;margin-top:3px}
  .svct-foot .btn{font-size:.9rem;padding:12px 14px}
  .svct-foot{flex-direction:column;align-items:stretch;padding:18px 20px}
  .svct-foot .btn{justify-content:center}
}

/* ---------- services: mobile accordion (content opens right below each tab) ---------- */
.svc-panel-mobile,.svct-card-mobile{display:none}
@media(max-width:700px){
  .svc-panel-desktop,.svct-card-desktop{display:none!important}
  .svc-tabs,.svct-tabs{display:flex!important;flex-direction:column;align-items:stretch;gap:10px;overflow:visible!important;margin-bottom:0!important;padding:0!important}
  .svc-tabs>button,.svct-tabs>button{width:100%;position:relative;padding:13px 50px 13px 14px!important;font-size:.88rem!important;text-align:left;white-space:normal;justify-content:flex-start;border-radius:14px!important}
  .svc-tabs>button:after,.svct-tabs>button:after{content:"+";position:absolute;right:12px;top:50%;width:28px;height:28px;margin-top:-14px;border-radius:50%;display:grid;place-items:center;background:var(--bt);color:var(--b);font-size:1.2rem;font-weight:500;line-height:1;transition:transform .25s}
  .svc-tabs>button[aria-expanded=true]:after,.svct-tabs>button[aria-expanded=true]:after{transform:rotate(45deg);background:#fff;color:var(--b)}
  .svc-tabs>button[aria-expanded=false],.svct-tabs>button[aria-expanded=false]{background:#fff!important;border-color:var(--line)!important;color:var(--ink)!important;box-shadow:none!important}
  .svc-tabs>button[aria-expanded=false] .ic{background:var(--bt)!important;color:var(--b)!important}
  .svc-panel-mobile,.svct-card-mobile{display:block;margin:0 0 6px;animation:in .35s}
  .svc-panel-mobile{padding:20px 16px}
}

/* ---------- resources: team member slider (no library) ---------- */
/* native slider: horizontal scroll-snap track */
.talent-viewport{position:relative}
.talent-track{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:10px 2px 34px;margin:0 -2px;overscroll-behavior-x:contain}
.talent-track::-webkit-scrollbar{display:none}
.talent-slide{flex:0 0 calc((100% - 60px)/4);min-width:0;scroll-snap-align:start;display:flex}
@media(max-width:1199px){.talent-slide{flex-basis:calc((100% - 40px)/3)}}
@media(max-width:959px){.talent-slide{flex-basis:calc((100% - 20px)/2)}}
@media(max-width:599px){.talent-track{gap:14px}.talent-slide{flex-basis:86%}}
.talent-dots{display:flex;justify-content:center;align-items:center;gap:8px;margin:0;padding:0}
.talent-dots button{width:9px;height:9px;padding:0;border:1px solid var(--b);border-radius:99px;background:transparent;cursor:pointer;transition:.25s}
.talent-dots button[aria-current="true"]{width:26px;background:var(--b)}

.talent-section{position:relative;overflow:hidden}
.talent-head{display:flex;align-items:flex-end;justify-content:space-between;gap:28px;margin-bottom:30px}
.talent-head .hd{max-width:700px;margin-bottom:0}
.talent-head .hd p{margin:0;color:var(--mut)}
.talent-nav{display:flex;gap:10px;flex:none}
.talent-nav button{width:48px;height:48px;border-radius:50%;border:1.5px solid #cfdbfa;background:#fff;color:var(--b);display:grid;place-items:center;cursor:pointer;transition:.2s}
.talent-nav button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.talent-nav button:first-child svg{transform:rotate(180deg)}
.talent-nav button:hover{background:var(--b);border-color:var(--b);color:#fff;box-shadow:0 12px 24px -12px rgba(32,78,207,.8)}

.talent-card{width:100%;height:100%;display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:22px;overflow:hidden;transition:transform .3s,box-shadow .3s,border-color .3s}
.talent-card:hover{transform:translateY(-6px);box-shadow:0 24px 48px -24px rgba(32,78,207,.45);border-color:#b8c9f7}
.talent-photo{position:relative;aspect-ratio:1/1;overflow:hidden;display:grid;place-items:center;background:radial-gradient(circle at 82% 15%,rgba(143,176,255,.4),transparent 34%),linear-gradient(145deg,#101a3d 0%,#183b91 58%,#204ecf 100%)}
.talent-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%;transition:transform .5s}
.talent-card:hover .talent-photo img{transform:scale(1.05)}
.talent-photo:after{content:"";position:absolute;left:0;right:0;bottom:0;height:45%;background:linear-gradient(180deg,transparent,rgba(8,18,50,.55));pointer-events:none}
.talent-initials{width:92px;height:92px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.35);color:#fff;font-size:1.9rem;font-weight:700;letter-spacing:.02em}
.talent-avail{position:absolute;top:14px;left:14px;z-index:2;display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:99px;background:rgba(255,255,255,.95);color:#15803d;font-size:.7rem;font-weight:600}
.talent-avail:before{content:"";width:7px;height:7px;border-radius:50%;background:#16a34a;box-shadow:0 0 0 3px rgba(22,163,74,.2)}
.talent-rate{position:absolute;right:14px;bottom:14px;z-index:2;display:flex;align-items:baseline;gap:3px;padding:8px 13px;border-radius:14px;background:#fff;color:var(--ink);box-shadow:0 12px 26px -12px rgba(0,0,0,.45)}
.talent-rate small{font-size:.66rem;color:var(--mut);font-weight:500;margin-right:2px}
.talent-rate b{font-size:1.35rem;line-height:1;color:var(--b);font-weight:700;letter-spacing:-.02em}
.talent-rate span{font-size:.78rem;color:var(--mut);font-weight:500}
.talent-body{flex:1;display:flex;flex-direction:column;padding:20px 20px 22px}
.talent-body h3{font-size:1.08rem;margin:0 0 3px}
.talent-role{color:var(--b);font-weight:600;font-size:.84rem;margin:0 0 10px;line-height:1.4}
.talent-exp{display:flex;align-items:center;gap:7px;color:var(--mut);font-size:.78rem;margin:0 0 14px}
.talent-exp svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.talent-skills{list-style:none;margin:0 0 18px;padding:0;display:flex;flex-wrap:wrap;gap:7px}
.talent-skills li{padding:5px 11px;border-radius:99px;background:var(--bt);color:var(--b);font-size:.74rem;font-weight:500;line-height:1.4}
.talent-card .btn{margin-top:auto;width:100%;justify-content:center;padding:11px 16px;font-size:.88rem}

.talent-note{text-align:center;color:var(--mut);font-size:.8rem;margin:18px 0 0}

@media(max-width:960px){.talent-head{flex-direction:column;align-items:flex-start;gap:18px}}
@media(max-width:600px){.talent-head{margin-bottom:20px}.talent-nav{display:none}.talent-body{padding:18px}}

/* ---------- show headings exactly as written in the content doc (no auto Title Case) ---------- */
.w h2,.hero2 h1,.hero2 .hero-copy h1{text-transform:none!important}


/* ---------- case study arrows: same style as Resources slider arrows ---------- */
.real-results-controls>button.rr-arrow{width:48px;height:48px;padding:0;border-radius:50%;border:1.5px solid #cfdbfa;background:#fff;color:var(--b);display:grid;place-items:center;cursor:pointer;font-size:0;transition:.2s}
.real-results-controls>button.rr-arrow svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.real-results-controls>button.rr-prev svg{transform:rotate(180deg)}
.real-results-controls>button.rr-arrow:hover{background:var(--b);border-color:var(--b);color:#fff;box-shadow:0 12px 24px -12px rgba(32,78,207,.8)}


/* ---------- mobile polish ---------- */
@media(max-width:600px){
  /* stats card: keep a gap from the screen edges */
  .stats .w{width:calc(100% - 32px)!important;max-width:none!important;margin:0 auto!important}
  /* footer text off the screen edges */
  footer{padding:22px 18px}
  /* engagement CTA on one line */
  .section-cta .btn{padding:14px 16px;font-size:.92rem}
  /* minimum readable label sizes */
  .testimonial-card .testimonial-meta,.testimonial-feature .testimonial-source,.testimonial-metrics span{font-size:11px!important}
  .testimonial-card .testimonial-person small{font-size:11px}
  .real-results-stat span{font-size:11px!important}
  .svct-table thead th{font-size:.68rem!important}
}


/* ---------- free trial offer: hero badge + form note ---------- */
.hero2 .hero-offer-badge{display:inline-flex;align-items:center;gap:7px;margin:18px auto 0;padding:6px 14px;border-radius:99px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);color:#fff;text-decoration:none;font-size:.82rem;font-weight:600;line-height:1.3;transition:background .2s,border-color .2s}
.hero2 .hero-offer-badge:hover{background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.4)}
.hero-offer-icon{width:16px;height:16px;flex:none;fill:none;stroke:#f5c451;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:600px){.hero2 .hero-offer-badge{margin-top:14px;font-size:.76rem;padding:5px 12px}}
.form-offer-note{display:flex;align-items:center;gap:10px;margin-top:18px;padding:11px 14px;border-radius:10px;background:#fff8e1;border:1px solid #ffe3a3;color:#7a5300;font-size:.82rem;font-weight:500;line-height:1.5}
.form-offer-note svg{width:18px;height:18px;flex:none;stroke:#d99a00;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}

/* ---------- phone banner image (<=575px) ---------- */
.hero-mobile-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block}

/* ---------- contact: "Why Choose Citadel Coworkers?" list ---------- */
.cta-why{margin:8px 0 4px;padding:22px 22px 20px;border:1px solid rgba(255,255,255,.2);border-radius:16px;background:rgba(255,255,255,.08);backdrop-filter:blur(6px)}
.cta-why h3{margin:0 0 14px;color:#fff;font-size:1.05rem;font-weight:600;letter-spacing:-.01em}
.cta-why ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 18px}
.cta-why li{display:flex;align-items:center;gap:10px;color:#fff;font-size:.9rem;font-weight:500;line-height:1.4}
.cta-why-tick{width:22px;height:22px;flex:none;border-radius:50%;background:#fff;color:var(--b);display:grid;place-items:center}
.cta-why-tick svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:560px){.cta-why{padding:18px 16px}.cta-why ul{grid-template-columns:1fr;gap:10px}.cta-why li{font-size:.86rem}}

/* ---------- contact: Email us + Call us in one line ---------- */
.cta-contact-details{flex-direction:row!important;flex-wrap:wrap;align-items:center;gap:14px 32px!important}
@media(max-width:480px){.cta-contact-details{flex-direction:column!important;align-items:flex-start;gap:14px!important}}

/* ---------- "Featured In" media strip (no box) ---------- */
.fi-section{padding:52px 0 0;background:#fff}
h2.fi-heading{display:flex;align-items:center;justify-content:center;gap:16px;margin:0 0 18px;color:var(--mut);font-size:.8rem!important;font-weight:700!important;letter-spacing:.16em!important;line-height:1.4!important;text-transform:uppercase}
h2.fi-heading:before,h2.fi-heading:after{content:"";flex:0 1 70px;height:1px;background:linear-gradient(90deg,transparent,#b8c9f7)}
h2.fi-heading:after{background:linear-gradient(90deg,#b8c9f7,transparent)}
.fi-inner{padding:0}
.fi-marquee{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.fi-track{display:flex;align-items:center;width:max-content;animation:fi-scroll 28s linear infinite}
.fi-marquee:hover .fi-track{animation-play-state:paused}
.fi-item{flex:none;display:flex;align-items:center;justify-content:center;width:220px;height:64px;padding:0 26px}
.fi-logo{display:block;max-height:38px;max-width:100%;width:auto;height:auto;object-fit:contain;filter:grayscale(1);opacity:.7;transition:filter .3s,opacity .3s,transform .3s}
.fi-logo.fi-logo-big{max-height:60px;height:60px}
.fi-item:hover .fi-logo{filter:none;opacity:1;transform:scale(1.06)}
@keyframes fi-scroll{to{transform:translateX(-50%)}}
@media(max-width:700px){.fi-section{padding:38px 0 0}h2.fi-heading{font-size:.72rem!important;gap:10px;margin-bottom:10px}h2.fi-heading:before,h2.fi-heading:after{flex-basis:36px}.fi-item{width:160px;height:52px;padding:0 18px}.fi-logo{max-height:28px}.fi-logo.fi-logo-big{max-height:46px;height:46px}}
@media(prefers-reduced-motion:reduce){.fi-track{animation:none!important;flex-wrap:wrap;justify-content:center;width:100%}.fi-item[aria-hidden="true"]{display:none}}

/* ---------- offer / lead-magnet section (slim banner) ---------- */
.offer-section{padding:32px 0 20px;background:#fff}
.offer-box{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:24px;border-radius:18px;padding:22px 28px;color:#fff;background:radial-gradient(circle at 95% 0%,rgba(245,196,81,.25),transparent 30%),linear-gradient(135deg,#204ecf 0%,#15349a 55%,#0e2370 100%);box-shadow:0 24px 50px -34px rgba(14,35,112,.7)}
.offer-box>*{position:relative}
.offer-head{min-width:0}
.offer-badge{display:inline-flex;align-items:center;gap:6px;margin-bottom:8px;padding:4px 11px;border-radius:99px;background:#f5c451;color:#3d2a00;font-size:.66rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.offer-badge svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
section.offer-section .offer-head h2{color:#fff;margin:0 0 10px;font-size:clamp(1.1rem,1.8vw,1.4rem)!important;line-height:1.3!important}
.offer-head h2 span{color:#f5c451}
.offer-list{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 18px}
.offer-list li{display:inline-flex;align-items:center;gap:6px;color:#dbe5ff;font-size:.8rem;font-weight:500}
.offer-list svg{width:15px;height:15px;flex:none;fill:none;stroke:#f5c451;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.offer-btn{flex:none;background:#f5c451!important;border-color:#f5c451!important;color:#2a1d00!important;padding:12px 22px;font-size:.9rem}
.offer-btn:hover{background:#ffd36b!important;border-color:#ffd36b!important;box-shadow:0 12px 24px -12px rgba(245,196,81,.8)}
@media(max-width:760px){.offer-box{flex-direction:column;align-items:stretch;gap:16px;padding:20px 18px;border-radius:16px}.offer-btn{justify-content:center}}

/* ---------- hero: US hourly starting price inside the description ---------- */
.hero2 .lead .lead-price{color:#f5c451;font-weight:700;white-space:nowrap}

/* ---------- same space below every section heading ---------- */
section .hd,.real-results-heading,.testimonials-heading,.talent-head,.case-studies-intro,.svct-hd{margin-bottom:44px!important}
.talent-head .hd{margin-bottom:0!important}
section .hd h2,.real-results-heading h2,.testimonials-heading h2,.talent-head h2,.case-studies-intro h2,.svct-hd h2,.cta-copy h2{margin-bottom:14px!important}
section .hd h2:last-child,.real-results-heading h2:last-child,.testimonials-heading h2:last-child,.talent-head h2:last-child{margin-bottom:0!important}
@media(max-width:600px){section .hd,.real-results-heading,.testimonials-heading,.talent-head,.case-studies-intro,.svct-hd{margin-bottom:28px!important}}

/* ---------- stats: all 4 numbers same size, each on one line (laptop + phone) ---------- */
.stats .w > div b{font-size:clamp(1.35rem,2.1vw,1.9rem)!important;white-space:nowrap!important;letter-spacing:-.02em}
@media(max-width:600px){.stats .w > div b{font-size:clamp(1rem,4.4vw,1.25rem)!important}}

/* ---------- same heading size for every section (VideoTestimonial included) ---------- */
section h2,
.video-testimonial-wrap h1,
.video-testimonial-wrap h2,
.real-results-heading h2,
.testimonials-heading h2,
.case-studies-intro h2,
.workforce-shift-copy h2,
.cta-copy h2{
  font-size:clamp(1.7rem,3vw,2.4rem)!important;
  line-height:1.15!important;
  letter-spacing:-.025em!important;
  font-weight:600!important;
}

`;

/* ---------- icons ---------- */
const ICONS = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  trend: '<path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  layers: '<path d="M12 2 2 7l10 5 10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
  brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  chart: '<path d="M3 3v18h18M7 14v4M12 8v10M17 11v7"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
  spark: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  dollar: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H16a6 6 0 0 0 6-6c0-4.4-4.5-8.4-10-8.4z"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
};


/* ---------- content ---------- */
const SUPPORT = [
  ["Full-time", "Dedicated professionals for ongoing business operations.", "Full-time", "Dedicated professionals for ongoing business operations.", ["Daily responsibilities", "Ongoing business operations"]],
  ["Part-time", "Consistent expertise for limited working hours.", "Part-time", "Consistent expertise for limited working hours.", ["Recurring work", "Planned weekly support"]],
  ["Hourly", "Flexible support based on workload and demand.", "Hourly", "Flexible support based on workload and demand.", ["Variable workloads", "Support when demand changes"]],
  ["Project-based", "Specialised expertise for defined deliverables.", "Project-based", "Specialised expertise for defined deliverables.", ["Defined scope", "Specific deliverables"]],
];
const STATS = [[200, "+", "Companies served*"], [98, "%", "Client satisfaction*"], [48, " hours", "Talent matching target*"], [50, "+ domains", "Experienced Professional*"]];
const MODELS = [
  { tag: "Ongoing ownership", name: "Full-time", icon: "brief", desc: "A dedicated professional for a consistent workload and an ongoing role in your business.", pts: ["Daily responsibilities", "Long-term team integration", "Consistent business context"], best: "For roles needing dedicated attention" },
  { tag: "Regular support", name: "Part-time", icon: "clock", desc: "Dedicated support for a defined portion of the working week.", pts: ["Recurring tasks", "Work that doesn't need a full-time role", "Planned weekly support"], best: "For steady but limited workloads" },
  { tag: "Hours-led support", name: "Hourly", icon: "sliders", desc: "Access support according to the hours and volume of work required.", pts: ["Variable workloads", "Task backlogs and busy periods", "Work that comes in as needed"], best: "For changing or lower-volume needs" },
  { tag: "Defined deliverables", name: "Project-based", icon: "target", desc: "Get support for a specific project with an agreed scope and expected outcomes.", pts: ["One-time requirements", "Defined deliverables", "Specialist or technical projects"], best: "For work with a clear scope" },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
/* Section 5 services: [sub-domain, [services]] as per content doc */
const SERVICES = [
  { name: "Virtual Assistance & Business Support", icon: "brief", groups: [
    ["Administrative Support", ["Administrative Assistant", "Personal Assistant", "Executive Assistant"]],
    ["Data & Office Support", ["Data Entry Expert", "Microsoft Office Expert", "Excel Expert"]],
    ["Business Support", ["Research Analyst", "Sales Assistant"]],
    ["Industry-Specific Support", ["Real Estate VA", "E-commerce Assistant"]],
    ["Customer Support", ["Chat Support Expert"]],
  ] },
  { name: "Finance & Accounting", icon: "dollar", groups: [
    ["Accounting & Bookkeeping", ["Accountant", "Bookkeeper", "QuickBooks Expert"]],
    ["Accounts Management", ["Accounts Payable Specialist", "Accounts Receivable Specialist"]],
    ["Financial Management", ["Finance Manager", "Financial Controller"]],
    ["Payroll & Tax", ["Payroll Expert", "Tax Expert"]],
    ["Financial Analysis", ["Financial Analyst", "Financial Paraplanner"]],
  ] },
  { name: "Digital Marketing", icon: "megaphone", groups: [
    ["Paid Marketing", ["PPC Specialist", "Google Ads Specialist", "Paid Social Media Specialist", "Outbound Marketing Specialist"]],
    ["Organic Marketing", ["SEO Specialist", "Social Media Marketing Specialist", "Community Manager", "Online Reputation Management Specialist", "GEO Specialist"]],
    ["Content Marketing", ["Content Marketer", "Email Marketer", "Video Marketer", "Influencer Marketing Specialist"]],
    ["Conversion & Growth", ["CRO Specialist", "Lead Generation Expert"]],
  ] },
  { name: "Content Writing", icon: "pen", groups: [
    ["Website Content", ["Website Content Writer", "Service Page Writer"]],
    ["SEO Content", ["SEO Content Writer", "Blog Writer"]],
    ["Marketing Content", ["Copywriter", "Email Copywriter"]],
    ["Business Content", ["Technical Writer", "Business Content Writer"]],
  ] },
  { name: "Graphic & Web Design", icon: "palette", groups: [
    ["Graphic Design", ["Graphic Designer", "Photoshop Expert", "Illustrator"]],
    ["Web Design", ["Web Designer", "UI/UX Designer"]],
    ["Product & Game Design", ["Product Designer", "Game Designer"]],
    ["Animation", ["3D Animator", "Logo Animator"]],
    ["Specialised Design", ["Cartoon Character Designer", "Print & Packaging Designer"]],
  ] },
  { name: "Development & IT", icon: "code", groups: [
    ["Web Development", ["Web Developer", "WordPress Developer"]],
    ["Software Development", ["Software Developer", "Full-Stack Developer"]],
    ["Mobile Development", ["Mobile App Developer", "iOS Developer", "Android Developer"]],
    ["IT Support", ["IT Support Specialist", "Technical Support Expert"]],
  ] },
  { name: "Engineering & Architecture", icon: "tool", groups: [
    ["Engineering", ["Mechanical Engineer", "Civil Engineer", "Electrical Engineer"]],
    ["Architecture", ["Architect", "Architectural Designer"]],
    ["Design & Drafting", ["CAD Designer", "3D Modelling Expert"]],
    ["Technical Support", ["Engineering Support Specialist"]],
  ] },
  { name: "Legal Process Outsourcing", icon: "scale", groups: [
    ["Legal Support", ["Legal Assistant", "Legal Researcher"]],
    ["Documentation", ["Legal Document Specialist"]],
    ["Contract Support", ["Contract Management Specialist"]],
    ["Compliance Support", ["Compliance Specialist"]],
  ] },
];
const STEPS = [
  ["Share your requirement", "Outline the work, skills, experience, expected hours and outcomes you need."],
  ["Review matched profiles", "Explore suitable professional profiles and assess the fit for your role or project."],
  ["Set up the engagement", "Align on responsibilities, workflows, communication and onboarding requirements."],
  ["Work and adapt", "Collaborate with your professional and discuss changes as your workload evolves."],
];
/* "Featured In" media logos */
const FEATURED_IN = [
  { name: "The Chronicle Journal", logo: "https://virtualassistant24x7.com/wp-content/uploads/2026/03/The-Chronicle-Journal.webp" },
  { name: "Barchart", logo: "https://virtualassistant24x7.com/wp-content/uploads/2026/03/bc-logo-1.webp" },
  { name: "Associated Press", logo: "https://virtualassistant24x7.com/wp-content/uploads/2026/01/apnew-logo-1.png", big: true },
  { name: "XPR Media", logo: "https://virtualassistant24x7.com/wp-content/uploads/2026/03/xpr.webp" },
  { name: "Open PR", logo: "https://virtualassistant24x7.com/wp-content/uploads/2026/03/openpr-logo-slogan.webp" },
];
/* Offer / lead-magnet section */
const OFFER_ITEMS = [
  { icon: "spark", title: "Free AI Assessment" },
  { icon: "shield", title: "Money-Back Guarantee" },
  { icon: "refresh", title: "Free Replacement" },
];
/* Contact section: "Why Choose Citadel Coworkers?" points */
const WHY_CHOOSE = [
  "100% Money-Back Guarantee",
  "Certified Professionals",
  "Free AI Bottleneck Assessment",
  "Role-Based Talent Matching",
  "Free Resource Replacement",
  "NDA-Backed Confidentiality",
];
/* Resources (team members) slider: name, designation, experience, hourly rate, photo URL and skills */
const RATE_CURRENCY = "£";
/* UK pricing: rates are written in US$ below and shown in £ on the page.
   Change USD_TO_GBP when the exchange rate moves (Dec 2026: 1 USD ≈ 0.75 GBP). */
const USD_TO_GBP = 0.75;
const toGBP = (usd) => Math.round(usd * USD_TO_GBP);
const HERO_FROM_USD = 6; // lowest starting rate, shown in the hero as £/hour
const TEAM = [

{ name: "Aditi Bhatia", role: "E-commerce Listing Specialist & Amazon VA", exp: "5+ yrs experience", rate: 9, image: "https://virtualassistant24x7.com/wp-content/uploads/2026/09/Aditi-Bhatia.webp", skills: ["Exchange Online", "Power Automate", " Teams"] },

  

{ name: "Praveen Singh", role: "Office 365 Integration Consultant", exp: "4+ yrs experience", rate: 6, image: "https://virtualassistant24x7.com/wp-content/uploads/2025/12/TEam-image-1024-35-1.webp", skills: ["Exchange Online", "Power Automate", " Teams"] },

  
   { name: "Keshav Kumar", role: "Remarketing & Audience Strategist", exp: "5+ yrs experience", rate: 6, image: "https://virtualassistant24x7.com/wp-content/uploads/2026/01/Keshav-Kumar-1.webp", skills: ["Remarketing lists", "Audience Segmentation", "ROAS Optimisation"] },
     { name: "Kumari Santosh", role: "Senior Copywriter", exp: "8+ yrs experience", rate: 8, image: "https://virtualassistant24x7.com/wp-content/uploads/2026/11/santosh.webp", skills: ["Keyword Strategy", "Content Optimisation", "E-A-T Compliance", "Blog Scaling"] },
	 
	 
  { name: "Rahul Sharma", role: "Microsoft Excel & Access Automation Expert", exp: "6+ yrs experience", rate: 8, image: "	https://virtualassistant24x7.com/wp-content/uploads/2025/12/TEam-image-1024-38.webp", skills: ["Excel", " Access", "Power Query"] },
  { name: "Priya Singh", role: "Content SEO Expert", exp: "8+ yrs experience", rate: 8, image: "https://virtualassistant24x7.com/wp-content/uploads/2026/01/pRIYA-3.webp", skills: ["Keyword Strategy", "Content Optimisation", "E-A-T Compliance", "Blog Scaling"] },
  { name: "Anjali Ahuja", role: "SharePoint & Collaboration Specialist", exp: "5+ yrs experience", rate: 6, image: "https://virtualassistant24x7.com/wp-content/uploads/2025/12/TEam-image-1024-37.webp", skills: ["SharePoint", "OneDrive", "Microsoft Power Automate"] },
    { name: "Dilip Sahu", role: "3D Modelling & Texturing Specialist", exp: "5+ yrs experience", rate: 8, image:"https://virtualassistant24x7.com/wp-content/uploads/2026/04/team-3.webp", skills: ["Topology Optimisation", "Audience Segmentation", "ROAS Optimisation"] },
	
  { name: "Divya Krishnan", role: "E-Commerce Customer Support Executive", exp: "5+ yrs experience", rate: 7, image: "https://virtualassistant24x7.com/wp-content/uploads/2026/09/divya.webp", skills: ["React", "E-Commerce Chat Support", "Customer Service Management", "Returns Handling"] },
  { name: "Rakesh Mehta", role: "E-Commerce Operations Assistant & Order Management Specialist", exp: "8+ yrs experience", rate: 8, image: "https://virtualassistant24x7.com/wp-content/uploads/2026/09/TEam-image-1024-1.webp", skills: ["E-Commerce Order Management", "Inventory Coordination", "Supplier Liaison"] },
   { name: "Diksha Sharma", role: "Senior Web Designer", exp: "5+ yrs experience", rate: 8, image: "https://virtualassistant24x7.com/wp-content/uploads/2026/11/diksha.webp", skills: ["Keyword Strategy", "Content Optimisation", "E-A-T Compliance", "Blog Scaling"] },
  { name: "Samar Yadav", role: "Technical Documentation Writer", exp: "7+ yrs experience", rate: 7, image: "https://virtualassistant24x7.com/wp-content/uploads/2025/03/TEam-image-1024-9.webp", skills: ["Documentation", "User Manuals", "API Docs"] },
  { name: "Neha Joshi", role: "SEO Content Writer", exp: "5+ yrs experience", rate: 6, image: "https://virtualassistant24x7.com/wp-content/uploads/2025/03/neha.webp", skills: ["SEO", "Writing Blogs", "Copywriting"] },
  { name: "Aarav Mehta", role: "Character Animation for Marketing & E-Learning", exp: "5+ yrs experience", rate: 9, image: "https://virtualassistant24x7.com/wp-content/uploads/2026/08/Aarav-Mehta-1.webp", skills: ["Lip Sync Animation", "After Effects", "Spine 2D"] },
  { name: "Mia Tan", role: "Visual Web Designer", exp: "4+ yrs experience", rate: 12, image: "https://virtualassistant24x7.com/wp-content/uploads/2025/12/KAVYA.webp", skills: ["Visual Web Design", "Brand-Aligned Systems", "Typography"] },
];

/* ---------- small helpers ---------- */
const Icon = ({ n, className = "" }) => <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: ICONS[n] }} />;
const Ic = ({ n }) => <span className="ic"><Icon n={n} /></span>;
const Ticks = ({ items }) => <ul className="t">{items.map((x) => <li key={x}><Icon n="check" className="tick-icon" />{x}</li>)}</ul>;

/* scroll-reveal wrapper */
function Rv({ as: T = "div", className = "", i = 0, style, children, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <T ref={ref} className={`${className} rv${on ? " on" : ""}`} style={{ transitionDelay: `${(i % 4) * 70}ms`, ...style }} {...rest}>
      {children}
    </T>
  );
}

/* count-up number */
function Count({ to, suffix }) {
  const ref = useRef(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    let timer;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let k = 0;
      setV(0);
      timer = setInterval(() => {
        k += to / 40;
        if (k >= to) { k = to; clearInterval(timer); }
        setV(Math.round(k));
      }, 30);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [to]);
  return <b ref={ref}>{v}{suffix}</b>;
}

/* ---------- sections ---------- */
/* hero banner image: same image on desktop, tablet and phone */
const HERO_BANNER = "https://virtualassistant24x7.com/wp-content/uploads/2026/11/banner-lp.webp";

function Hero() {
  return (
    <header className="hero2">
      <div className="hero-video-bg" aria-hidden="true">
        <img className="hero-mobile-img" src={HERO_BANNER} alt="" fetchpriority="high" />
      </div>
      <div className="hero-video-overlay" aria-hidden="true" />
      <div className="w g">
        <div className="hero-copy">
          <h1>Build Your Remote Team 
<span className="hb"> Across 50+ Domains. </span></h1>
          <p className="lead">
            <span className="lead-desktop">Hire professionals who support your business goals across virtual assistance, operations, finance & accounting, marketing, AI & automation, design, and more. Get dedicated support - <b className="lead-price">starting at £{toGBP(HERO_FROM_USD)}/hour</b>.</span>
            <span className="lead-mobile">Hire professionals who support your business goals across virtual assistance, operations, finance & accounting, marketing, AI & automation, design, and more. Get dedicated support <b className="lead-price">starting at £{toGBP(HERO_FROM_USD)}/hour</b>.</span>
          </p>
          <div className="ctas">
            <a className="btn" href="#contact">Build Your Team <Icon n="arrow" className="button-icon" /></a>
          </div>
          <a className="hero-offer-badge" href="#offer">
            <Icon n="gift" className="hero-offer-icon" />
            <span>1-Week Free Trial</span>
          </a>
          <div className="hero-trust-images">
            <img src="/images/image (61) (1).webp" alt="Client rating and trust badge" />
            <img src="/images/image%20(62).webp" alt="Client rating and trust badge" />
            <img src="/images/image (72).webp" alt="Additional client trust badge" />
          </div>
        </div>
      </div>
    </header>
  );
}

function FeaturedIn() {
  // logos repeated so the strip scrolls in a seamless loop
  const loop = [...FEATURED_IN, ...FEATURED_IN, ...FEATURED_IN, ...FEATURED_IN];
  return (
    <section className="fi-section" aria-label="Featured in">
      <div className="w">
        <h2 className="fi-heading">As Featured In</h2>
        <div className="fi-inner">
        <div className="fi-marquee">
          <div className="fi-track">
            {loop.map((x, i) => (
              <div className="fi-item" key={i} aria-hidden={i >= FEATURED_IN.length ? "true" : undefined}>
                <img src={x.logo} className={`fi-logo${x.big ? " fi-logo-big" : ""}`} alt={i < FEATURED_IN.length ? x.name : ""} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

function Offer() {
  return (
    <section className="offer-section" id="offer" aria-label="Special offer">
      <div className="w">
        <Rv className="offer-box">
          <div className="offer-head">
            <span className="offer-badge"><Icon n="gift" />Special Offer</span>
            <h2><span>1 Week Free</span> + 1 Free Week Monthly for 3 Months</h2>
            <ul className="offer-list">
              {OFFER_ITEMS.map((x) => (
                <li key={x.title}><Icon n={x.icon} />{x.title}</li>
              ))}
            </ul>
          </div>
          <a className="btn offer-btn" href="#contact">Claim Free Trial <Icon n="arrow" className="button-icon" /></a>
        </Rv>
      </div>
    </section>
  );
}

function Models() {
  const [i, setI] = useState(0);
  const m = MODELS[i];
  const hoverable = () => typeof window !== "undefined" && window.matchMedia("(hover:hover)").matches;
  return (
    <section id="models" style={{ background: "#fff", position: "relative" }}>
      <div className="w">
        <Rv className="hd">
          <span className="tag">Choose how you work together</span>
          <h2>Find The Right Engagement Model That Works for You</h2>
        </Rv>
        <Rv className="mdl">
          <div className="ml" role="tablist">
            {MODELS.map((x, j) => (
              <div className="model-tab-item" key={x.name}>
                <button role="tab" aria-selected={i === j} onClick={() => setI(j)} onMouseEnter={() => hoverable() && setI(j)}>
                  <Ic n={x.icon} /><span><b>{x.name}</b><small>{x.tag}</small></span>
                </button>
                {i === j && (
                  <div className="mp mp-mobile" aria-live="polite">
                    <span className="k">{m.tag}</span>
                    <h3>{m.name}</h3>
                    <p>{m.desc}</p>
                    <div className="mg"><Ticks items={m.pts} /></div>
                    <div className="bp"><Icon n="arrow" className="arrow-icon" />{m.best}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mp mp-desktop" key={i} aria-live="polite">
            <span className="k">{m.tag}</span>
            <h3>{m.name}</h3>
            <p>{m.desc}</p>
            <div className="mg"><Ticks items={m.pts} /></div>
            <div className="bp"><Icon n="arrow" className="arrow-icon" />{m.best}</div>
          </div>
        </Rv>

        {/* Section 4 CTA: Engagement Models */}
        <Rv className="section-cta">
          <a href="#contact" className="btn">
            Choose the Approach That Works
            <Icon n="arrow" className="button-icon" />
          </a>
        </Rv>
      </div>
    </section>
  );
}

function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_number: "",
    website: "",
    company_name: "",
    description: ""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await axios.post(`${API_HOST}${API_ENDPOINTS.contactUs}`, formData);
      navigate("/thank-you", { state: { fromForm: true } });
      setFormData({ name: "", email: "", phone_number: "", website: "", company_name: "", description: "" });
      console.log("Response:", response);
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      console.error("Contact form submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="cta" id="contact">
      <div className="w g">
        <div className="cta-copy">
          <span className="tag">LET’S TALK</span>
          <div className="cta-accent" />
          <h2>Let's start with your workload</h2>
          <div className="cta-why">
            <ul>
              {WHY_CHOOSE.map((x) => (
                <li key={x}><span className="cta-why-tick" aria-hidden="true"><Icon n="check" /></span>{x}</li>
              ))}
            </ul>
          </div>
          <div className="cta-contact-details">
            <a href="mailto:sales@citadelcoworkers.com">
              <span className="cta-contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span>
              <span className="cta-contact-text"><small>Email us</small>sales@citadelcoworkers.com</span>
            </a>
            <a href="tel:+19294707990">
              <span className="cta-contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/></svg></span>
              <span className="cta-contact-text"><small>Call us</small>+1 929 470 7990</span>
            </a>
          </div>
        </div>
        <form onSubmit={onSubmit}>
          <h3>Build your support team</h3>
          <p>Tell us a little about your requirements.</p>
          {message && <div role="alert" style={{ color: "#dc2626", fontSize: ".85rem", marginTop: "12px" }}>{message}</div>}
          <div className="contact-form-grid">
            <div className="contact-form-field">
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" />
            </div>
            <div className="contact-form-field">
              <label htmlFor="contact-email">Work email</label>
              <input id="contact-email" name="email" type="email" value={formData.email} onChange={handleChange} required autoComplete="email" />
            </div>
            <div className="contact-form-field">
              <label htmlFor="contact-phone">Phone number</label>
              <input id="contact-phone" name="phone_number" type="tel" value={formData.phone_number} onChange={handleChange} required autoComplete="tel" />
            </div>
            <div className="contact-form-field">
              <label htmlFor="contact-company">Company</label>
              <input id="contact-company" name="company_name" value={formData.company_name} onChange={handleChange} required autoComplete="organization" />
            </div>
            <div className="contact-form-field contact-form-last">
              <label htmlFor="contact-service">Choose a Service</label>
              <select id="contact-service" name="description" value={formData.description} onChange={handleChange} required>
                <option value="">Select a service</option>
                {SERVICES.map((x) => <option key={x.name} value={x.name}>{x.name}</option>)}
              </select>
            </div>
          </div>
          <div className="form-offer-note"><Icon n="gift" /><span>1 Week Free + 1 Free Week Monthly for 3 Months</span></div>
          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Submitting..." : <>Start Your Free Trial <Icon n="arrow" className="button-icon" /></>}
          </button>
        </form>
      </div>
    </section>
  );
}


function CaseStudies() {
  const cases = [
    {category:"Insurance",name:"Burnt Orange Benefits",flag:"USA",flagCode:"us",description:"US sales executive placement handling the complete outbound sales cycle.",metric1:"3 MONTHS",label1:"To First Closed Deals",metric2:"5X",label2:"Scope Expanded",image:'https://virtualassistant24x7.com/wp-content/uploads/2026/07/dobe-21.png',alt:"Burnt Orange Benefits website shown on a laptop"},
    {category:"Healthcare",name:"NG Vascular",flag:"USA",flagCode:"us",description:"Insurance verification, billing and collections fully managed by one specialist.",metric1:"1+ YR",label1:"Active Partnership",metric2:"5",label2:"Functions Managed",image:'https://virtualassistant24x7.com/wp-content/uploads/2026/07/ng-4.webp',alt:"NG Vascular website displayed on desktop and mobile"},
    {category:"Recruitment",name:"Flash Hiring",flag:"USA",flagCode:"us",description:"Complete digital marketing strategy covering SEO, content and social media.",metric1:"+220%",label1:"Follower Growth",metric2:"4.8X",label2:"Engagement",image:'https://virtualassistant24x7.com/wp-content/uploads/2026/07/flash.webp',alt:"Flash Hiring website displayed on a laptop"},
    {category:"CPG",name:"Rhythm Superfoods",flag:"USA",flagCode:"us",description:"Citadel managed Rhythm Superfoods’ complete bookkeeping operations—including AP, AR, reconciliations, and monthly close—for nearly four years, reporting directly to the CFO without an in-house finance hire.",metric1:"4 YEARS",label1:"Engagement",metric2:"100%",label2:"Finance Ownership",image:'https://virtualassistant24x7.com/wp-content/uploads/2026/07/rhy.webp',alt:"Rhythm Superfoods website and product pages"},
    {category:"Manufacturing",name:"Adinath Enterprises",flag:"Dubai, UAE",flagCode:"ae",description:"SEO, content, social media and email marketing driving measurable B2B growth.",metric1:"+24.45%",label1:"Organic Traffic",metric2:"59 → 105",label2:"Ranking Keywords",image:'https://virtualassistant24x7.com/wp-content/uploads/2026/02/ad-1.webp',alt:"Adinath Enterprises website on a laptop"},
    {category:"Digital Marketing",name:"Virtual Assistant SEO",flag:"USA",flagCode:"us",description:"SEO, PPC and CRO combined into one high-converting growth funnel.",metric1:"72K+",label1:"Search Impressions",metric2:"500+",label2:"Organic Clicks",image:'https://virtualassistant24x7.com/wp-content/uploads/2026/07/vri.webp',alt:"Virtual Assistant SEO website on desktop and mobile"},
    {category:"Logistics",name:"Trigen Logistics",flag:"USA",flagCode:"us",description:"Long-term logistics operations support with finance reporting and carrier management.",metric1:"+5 YEARS",label1:"Continuous Partnership",metric2:"3+",label2:"Peak Logistics Seasons Navigated Without Disruption",image:'https://virtualassistant24x7.com/wp-content/uploads/2026/07/tri.webp',alt:"Trigen Logistics case study"},
  ];
  const orderedCases = [cases.find((item) => item.name === "Rhythm Superfoods"), ...cases.filter((item) => item.name !== "Rhythm Superfoods")].filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const showcaseCase = orderedCases[showcaseIndex];
  const showcaseIsRhythm = showcaseCase.name === "Rhythm Superfoods";
  const showcaseDescription = showcaseIsRhythm
    ? "Four years of outsourced bookkeeping and finance operations."
    : showcaseCase.description;
  const activeCase = orderedCases[activeIndex];
  const isRhythm = activeCase.name === "Rhythm Superfoods";
  const rhythmScope = ["Accounts payable","Accounts receivable","Bank reconciliations","Monthly close","Sales tax · multi-state","CFO reporting pack","Retailer chargebacks"];
  const otherScope = [activeCase.category, "Dedicated team support", "Managed execution", "Measurable outcomes"];
  const metricOne = isRhythm ? "4 yrs" : activeCase.metric1;
  const labelOne = isRhythm ? "Continuous Engagement" : activeCase.label1;
  const metricTwo = isRhythm ? "100%" : activeCase.metric2;
  const labelTwo = isRhythm ? "Bookkeeping Owned" : activeCase.label2;
  const slideDescription = isRhythm
    ? "Citadel served as the outsourced bookkeeping team for Rhythm Superfoods, a national CPG snack brand sold across thousands of retail doors in the US. We owned the full back office — AP, AR, reconciliations and monthly close — reporting directly to the company’s CFO. Nearly four years of continuous support, without an in-house finance hire."
    : activeCase.description;
  const goTo = (index) => setActiveIndex((index + orderedCases.length) % orderedCases.length);
  return (
    <>
 

    {/* All additional case studies are now shown as slides in the Real Results section. */}
    <section className="real-results-section" aria-label="Real results from real companies">
      <div className="container">
      <div className="real-results-inner">
        <div className="real-results-heading">
          <h2>Real Results from Real Companies</h2>
          <p>Explore how Citadel Coworkers supports businesses across industries with dedicated teams and measurable outcomes.</p>
        </div>
        <div className="real-results-card" aria-live="polite" key={showcaseCase.name}>
          <div className="real-results-portrait">
            <img src={showcaseCase.image} alt={showcaseCase.alt || `${showcaseCase.name} case study`} loading="lazy" />
          </div>
          <div className="real-results-content">
            <div className="real-results-quote">
              <div className="real-results-category">
                <span>{showcaseCase.category}  {showcaseCase.flag.replace(/^\S+\s*/, "")}</span>
                <span className="real-results-country" aria-label={showcaseCase.flag}><img src={`https://flagcdn.com/${showcaseCase.flagCode}.svg`} alt={`${showcaseCase.flag} flag`} /></span>
              </div>
              <div className="real-results-client-header">
                <h3>{showcaseCase.name}</h3>
              </div>
              <p>{showcaseDescription}</p>
            </div>
            <div className="real-results-stats">
              <div className="real-results-stat"><strong>{showcaseIsRhythm ? "4 yrs" : showcaseCase.metric1}</strong><span>{showcaseIsRhythm ? "Continuous Engagement" : showcaseCase.label1}</span></div>
              <div className="real-results-stat"><strong>{showcaseIsRhythm ? "100%" : showcaseCase.metric2}</strong><span>{showcaseIsRhythm ? "Bookkeeping Owned" : showcaseCase.label2}</span></div>
            </div>
          </div>
        </div>
        <div className="real-results-controls">
          <button type="button" onClick={() => setShowcaseIndex((showcaseIndex - 1 + orderedCases.length) % orderedCases.length)} aria-label="Previous case study" className="rr-arrow rr-prev"><Icon n="arrow" /></button>
          <div className="real-results-dots">{orderedCases.map((item, index) => <button key={item.name} type="button" className={index === showcaseIndex ? "is-active" : ""} onClick={() => setShowcaseIndex(index)} aria-label={`Show ${item.name}`} />)}</div>
          <span className="real-results-count">{String(showcaseIndex + 1).padStart(2, "0")} / {String(orderedCases.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => setShowcaseIndex((showcaseIndex + 1) % orderedCases.length)} aria-label="Next case study" className="rr-arrow"><Icon n="arrow" /></button>
        </div>
      </div>
      </div>
    </section>
    </>
  );
}


const StarRating = () => (
  <div className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }, (_, index) => (
      <svg key={index} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 2.6l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.42l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.6z" />
      </svg>
    ))}
  </div>
);

const QuoteIcon = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 48 40" aria-hidden="true" focusable="false">
    <path d="M4 21.5C4 10.8 10.1 4.5 20.2 2.5v7.1c-4.8 1.5-7.1 4.2-7.4 8.1h7.4v18H4v-14.2Zm23 0C27 10.8 33.1 4.5 43.2 2.5v7.1c-4.8 1.5-7.1 4.2-7.4 8.1h7.4v18H27V21.5Z" fill="currentColor"/>
  </svg>
);


function Testimonials() {
  const featured = {
    name: "Rhythm Superfoods",
    role: "Food & Beverage · Austin, TX · USA",
    initials: "RS",
    avatar: "https://virtualassistant24x7.com/wp-content/uploads/2026/07/rhy.webp",
    quote: "Citadel built a finance function we never had to think about. Our books are clean, monthly closes are smooth, and the team genuinely feels like our own.",
    metrics: ["4 yrs partnership", "100% on-time"]
  };
  const items = [
    {
      name: "Co-founder & CEO",
      role: "NDA · B2B SaaS · FinTech · London, UK",
      initials: "CEO",
      quote: "Citadel cleaned up two years of messy QuickBooks data and rebuilt our revenue schedules within a month. Our Series A diligence became much smoother.",
      metrics: ["20 min diligence", "Series A closed"]
    },
    {
      name: "Practice Owner & Principal",
      role: "HIPAA · Multi-site Healthcare · Melbourne, Australia",
      initials: "PO",
      quote: "Managing payroll and compliance across multiple locations used to consume my week. Citadel took it all over, and I finally have my evenings back.",
      metrics: ["3 sites consolidated", "40+ on payroll"]
    },
    {name:"Matthew O'Neil",role:"USA · B2B SaaS Platform",initials:"MO",quote:"I recently used Citadel’s QuickBooks accounting services, and the experience was seamless. Their team made managing finances straightforward, even for a small business like ours."},
    {
      name: "David Collins",
      role: "Microsoft Office · Excel & Reporting",
      initials: "DC",
      avatar: "https://virtualassistant24x7.com/wp-content/uploads/2025/12/david.webp",
      quote: "We hired a Microsoft Office specialist to clean up our Excel files and automate reporting. Within weeks, our manual work dropped significantly, and everything felt more organized."
    }
  ];
  const Avatar = ({person}) => <span className="testimonial-avatar">{person.avatar ? <img src={person.avatar} alt="" loading="lazy"/> : person.initials}</span>;
  return (
    <section className="testimonials-section" aria-label="Client testimonials">
      <div className="w testimonials-inner">
        <div className="testimonials-heading">
          <span className="tag testimonials-eyebrow">Client Testimonials</span>
          <h2>Why businesses choose <span>Citadel Coworkers</span></h2>
          <p>Hear from clients who rely on Citadel professionals for dependable support, specialist skills and work that helps their businesses move forward.</p>
          <div className="testimonials-proof"><b>♥</b> Client experiences across different business functions</div>
        </div>
        <div className="testimonials-layout">
          <article className="testimonial-feature">
            <div className="testimonial-person"><Avatar person={featured}/><div><strong>{featured.name}</strong><small>{featured.role}</small></div></div>
            <StarRating />
            <QuoteIcon className="testimonial-quote-mark" />
            <blockquote>{featured.quote}</blockquote>
            {featured.metrics && <div className="testimonial-metrics">{featured.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div>}
          </article>
          <div className="testimonial-grid">
            {items.map((item) => (
              <article className="testimonial-card" key={item.name}>
                <div className="testimonial-person"><Avatar person={item}/><div><strong>{item.name}</strong><small>{item.role}</small></div></div>
                <StarRating />
                <QuoteIcon className="testimonial-card-quote" />
                <blockquote>{item.quote}</blockquote>
                {item.metrics && <div className="testimonial-metrics">{item.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div>}
              </article>
            ))}
          </div>
        </div>
        <div className="testimonial-bottom"><a href="#contact">Talk to our team <span>→</span></a></div>
      </div>
    </section>
  );
}

/* On phones (<=700px) the services tabs work as an accordion: each tab's content opens right below it */
const MOBILE_ACCORDION = "(max-width:700px)";
function useServiceTabs() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(true); // mobile accordion: is the active tab expanded?
  const tabRefs = useRef([]);
  const pick = (j) => {
    const mobile = typeof window !== "undefined" && window.matchMedia(MOBILE_ACCORDION).matches;
    if (mobile && j === i) { setOpen((o) => !o); return; } // tap the open tab again to close it
    setI(j);
    setOpen(true);
    if (mobile) {
      setTimeout(() => tabRefs.current[j] && tabRefs.current[j].scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
    }
  };
  return [i, pick, tabRefs, open];
}

function Services() {
  const [i, pick, tabRefs, open] = useServiceTabs();
  const s = SERVICES[i];
  const panel = (
    <>
      <div className="svc-panel-head">
        <div>
          <span className="svc-count">{String(i + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}</span>
          <h3>{s.name}</h3>
        </div>
        <a className="btn" href="#contact">Discuss Your Requirement <Icon n="arrow" className="button-icon" /></a>
      </div>
      <div className="svc-groups">
        {s.groups.map(([sub, list]) => (
          <div className="svc-group" key={sub}>
            <h4>{sub}</h4>
            <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
    </>
  );
  return (
    <section className="alt" id="skills">
        <svg className="cv-model-stripes" viewBox="0 0 1400 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="cv-model-g1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#B8B2F0" stop-opacity="0.12"></stop><stop offset="30%" stop-color="#8D91D0" stop-opacity="0.10"></stop><stop offset="60%" stop-color="#7B91C8" stop-opacity="0.10"></stop><stop offset="100%" stop-color="#A39AE8" stop-opacity="0.09"></stop></linearGradient></defs><path d="M -80,420 C 80,260 260,480 420,360 C 540,270 520,180 640,280 C 740,360 820,390 906,326 C 938,278 962,136 1052,84 C 1142,32 1258,140 1226,272 C 1194,404 1098,464 990,430 C 882,396 842,314 870,272 C 900,226 1022,250 1166,390 C 1292,500 1440,530 1560,540" fill="none" stroke="url(#cv-model-g1)" stroke-width="50" stroke-linecap="round"><animate attributeName="d" dur="8s" repeatCount="1" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.55 1" values="M -80,420 C 80,260 260,480 420,360 C 540,270 520,180 640,280 C 740,360 820,390 906,326 C 938,278 962,136 1052,84 C 1142,32 1258,140 1226,272 C 1194,404 1098,464 990,430 C 882,396 842,314 870,272 C 900,226 1022,250 1166,390 C 1292,500 1440,530 1560,540;M -80,420 C 80,260 260,480 420,360 C 540,270 520,180 640,280 C 740,360 820,390 906,326 C 960,302 996,182 1076,142 C 1156,102 1228,170 1208,268 C 1188,366 1104,416 1006,394 C 906,372 866,320 888,280 C 912,234 1030,256 1172,392 C 1292,500 1440,530 1560,540"></animate></path></svg>
      <div className="w">
        <Rv className="hd">
          <span className="tag">Expertise across business functions</span>
          <h2>Explore Our Range of Services That Support Your Business Goals</h2>
   
        </Rv>
        <Rv>
          <div className="svc-tabs" role="tablist" aria-label="Service categories">
            {SERVICES.map((x, j) => (
              <React.Fragment key={x.name}>
                <button ref={(el) => (tabRefs.current[j] = el)} type="button" role="tab" id={`svc-tab-${j}`} aria-controls={`svc-panel-m-${j}`} aria-selected={i === j} aria-expanded={i === j && open} onClick={() => pick(j)}>
                  <Ic n={x.icon} /><span>{x.name}</span>
                </button>
                {i === j && open && <div className="svc-panel svc-panel-mobile" id={`svc-panel-m-${j}`} role="tabpanel" aria-labelledby={`svc-tab-${j}`}>{panel}</div>}
              </React.Fragment>
            ))}
          </div>
          <div className="svc-panel svc-panel-desktop" role="tabpanel" aria-labelledby={`svc-tab-${i}`} key={i}>{panel}</div>
        </Rv>
      </div>
    </section>
  );
}

/* photo with initials fallback if the image is missing or fails to load */
function TalentPhoto({ t, fallback }) {
  const [failed, setFailed] = useState(false);
  if (!t.image || failed) return <span className="talent-initials" aria-hidden="true">{fallback}</span>;
  return <img src={t.image} alt={`${t.name}, ${t.role}`} loading="lazy" onError={() => setFailed(true)} />;
}

function Resources() {
  const track = useRef(null);
  const hovering = useRef(false);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(TEAM.length); // number of scroll positions = dots

  // width of one card + gap, read from the DOM so it matches every breakpoint
  const step = () => {
    const el = track.current;
    const first = el && el.firstElementChild;
    if (!first) return 1;
    const gap = parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap) || 0;
    return first.getBoundingClientRect().width + gap;
  };
  const maxScroll = () => (track.current ? track.current.scrollWidth - track.current.clientWidth : 0);
  const goTo = (idx) => track.current && track.current.scrollTo({ left: idx * step(), behavior: "smooth" });
  const next = () => {
    const el = track.current;
    if (!el) return;
    if (el.scrollLeft >= maxScroll() - 5) el.scrollTo({ left: 0, behavior: "smooth" }); // loop back to start
    else el.scrollBy({ left: step(), behavior: "smooth" });
  };
  const prev = () => {
    const el = track.current;
    if (!el) return;
    if (el.scrollLeft <= 5) el.scrollTo({ left: maxScroll(), behavior: "smooth" }); // loop to end
    else el.scrollBy({ left: -step(), behavior: "smooth" });
  };

  // keep dots count + active dot in sync with screen size and scroll / swipe
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const n = Math.max(1, Math.round(maxScroll() / step()) + 1);
      setPages(n);
      const atEnd = el.scrollLeft >= maxScroll() - 5;
      setActive(atEnd ? n - 1 : Math.min(n - 1, Math.round(el.scrollLeft / step())));
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => { el.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, []);

  // autoplay (pauses on hover/touch, off for reduced motion)
  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!hovering.current && document.visibilityState === "visible") next(); }, 3500);
    return () => clearInterval(id);
  }, []);

  const initials = (n) => n.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const pause = { onMouseEnter: () => (hovering.current = true), onMouseLeave: () => (hovering.current = false), onTouchStart: () => (hovering.current = true), onTouchEnd: () => setTimeout(() => (hovering.current = false), 4000) };

  return (
    <section className="alt talent-section" id="resources" aria-label="Our resources">
      <div className="w">
        <div className="talent-head">
          <Rv className="hd">
            <h2>Dedicated Resources That Work as Part of Your Team</h2>
          </Rv>
          <div className="talent-nav">
            <button type="button" aria-label="Previous resources" onClick={prev}><Icon n="arrow" /></button>
            <button type="button" aria-label="Next resources" onClick={next}><Icon n="arrow" /></button>
          </div>
        </div>
        <div className="talent-viewport" {...pause}>
          <div className="talent-track" ref={track}>
            {TEAM.map((t) => (
              <div className="talent-slide" key={t.name}>
                <article className="talent-card">
                  <div className="talent-photo">
                    <TalentPhoto t={t} fallback={initials(t.name)} />
                    <span className="talent-avail">Available</span>
                    <div className="talent-rate"><small>From</small><b>{RATE_CURRENCY}{toGBP(t.rate)}</b><span>/hr</span></div>
                  </div>
                  <div className="talent-body">
                    <h3>{t.name}</h3>
                    <p className="talent-role">{t.role}</p>
                    <p className="talent-exp"><Icon n="brief" />{t.exp}</p>
                    <a className="btn o" href="#contact">Hire Now <Icon n="arrow" className="button-icon" /></a>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <div className="talent-dots">
            {Array.from({ length: pages }, (_, k) => (
              <button key={k} type="button" aria-label={`Go to slide ${k + 1}`} aria-current={active === k} onClick={() => goTo(k)} />
            ))}
          </div>
        </div>
        <p className="talent-note">*Indicative starting rates in GBP, converted from USD at an approximate exchange rate. Final cost depends on experience, hours and engagement model.</p>
      </div>
    </section>
  );
}

/* ---------- page meta (title + description) ---------- */
const PAGE_TITLE = "Hire Remote Professionals for UK Businesses | Citadel Coworkers";
const PAGE_DESCRIPTION = "UK businesses: build a remote workforce from India across virtual assistance, finance & accounting, marketing, AI & automation, design and more. Full-time, part-time, hourly or project-based.";

function usePageMeta(title, description) {
  useEffect(() => {
    const prevTitle = document.title;
    let tag = document.querySelector('meta[name="description"]');
    const created = !tag;
    if (created) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "description");
      document.head.appendChild(tag);
    }
    const prevDesc = tag.getAttribute("content");
    document.title = title;
    tag.setAttribute("content", description);
    // restore the site's previous title/description when leaving this page
    return () => {
      document.title = prevTitle;
      if (created) tag.remove();
      else if (prevDesc !== null) tag.setAttribute("content", prevDesc);
    };
  }, [title, description]);
}

export default function CitadelLandingUK() {
  usePageMeta(PAGE_TITLE, PAGE_DESCRIPTION);
  return (
    <>
      <style>{CSS}</style>
      <nav>
        <div className="w">
          <a className="logo" href="https://citadelcoworkers.com/" aria-label="Citadel Coworkers home">
            <img
              src="/images/logo-white.png"
              alt="Citadel Coworkers"
              style={{ display: "block", width: "auto", maxWidth: "250px", maxHeight: "56px", objectFit: "contain" }}
            />
          </a>
          <div className="nav-contact">
            <a href="tel:+19294707990" aria-label="Call +1 929 470 7990">
              <Icon n="phone" />
              <span>+1 929 470 7990</span>
            </a>
            <a href="mailto:sales@citadelcoworkers.com" aria-label="Email sales@citadelcoworkers.com">
              <Icon n="mail" />
              <span>sales@citadelcoworkers.com</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Section 1: Hero */}
      <Hero />

      {/* Section 2: Stats */}
      <div className="stats"><div className="w">
        {STATS.map(([n, suffix, label]) => <div key={label}><Count to={n} suffix={suffix} /><span>{label}</span></div>)}
      </div></div>

      {/* Featured In media strip */}
      <FeaturedIn />

      {/* Offer (lead magnet) */}
      <Offer />

      {/* Services */}
      <Services />

      {/* Engagement models */}
      <Models />

      {/* Section 6: Resources (team slider) */}
      <Resources />

      {/* Case studies */}
      <CaseStudies />

      {/* Video Testimonials (Client Testimonials ke upar) */}
   <div className="video-testimonial-wrap">
  <VideoTestimonial priorityRegion="UK" />
</div>

      {/* Testimonials */}
      <Testimonials />

      {/* Section 7: 4-step process */}
      <section id="how">
        <div className="w">
          <Rv className="hd" style={{ textAlign: "center", marginInline: "auto" }}>
            <h2>How to Get Started With Citadel</h2>
            <p>Tell us what you need, review relevant profiles and move forward with a setup that fits your requirements.</p>
          </Rv>
          <div className="steps">
            {STEPS.map(([t, d], i) => <Rv key={t} i={i} className="st"><h3>{t}</h3><p>{d}</p></Rv>)}
          </div>
        </div>
      </section>

      {/* Form section */}
      <Contact />


      <footer>Copyright © 2009-2026. All Rights Reserved | All content on this website belongs to Citadel Coworkers LLP &amp; Virtual Assistant 24x7 LLC USA and is copyright protected.</footer>
    </>
  );
}