import React, { useEffect } from "react";

export default function CitadelOutsourcingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <style>{`



:root{--brand:#204ecf;--brand-dark:#1539a3;--brand-light:#edf2ff;--ink:#111827;--muted:#657087;--line:#e5eaf3;--paper:#fff;--soft:#f7f9fd;--lime:#d8ff36;--radius:24px;--shadow:0 18px 55px rgba(23,48,105,.10)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;color:var(--ink);background:var(--paper);line-height:1.65;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}.wrap{width:min(1160px,calc(100% - 40px));margin:auto}.eyebrow{display:inline-flex;align-items:center;gap:10px;color:var(--brand);font-size:.75rem;letter-spacing:.15em;text-transform:uppercase;font-weight:800}.eyebrow:before{content:"";height:2px;width:24px;background:currentColor}.nav-cta,.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:12px;padding:13px 19px;background:var(--brand);color:white;font-weight:750;font-size:.92rem;box-shadow:0 7px 18px rgba(32,78,207,.18);transition:.2s ease}.btn:hover{background:var(--brand-dark);transform:translateY(-2px)}.hero{position:relative;overflow:hidden;padding:94px 0 86px;background:radial-gradient(circle at 88% 18%,rgba(32,78,207,.10),transparent 28%),linear-gradient(180deg,#fff 0%,#f8faff 100%)}.hero:after{content:"";position:absolute;right:-180px;top:45px;width:440px;height:440px;border:1px solid rgba(32,78,207,.12);border-radius:50%;box-shadow:0 0 0 55px rgba(32,78,207,.025),0 0 0 110px rgba(32,78,207,.02);pointer-events:none}.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:55px;align-items:center;position:relative;z-index:1}.hero h1{font-size:clamp(2.8rem,5.4vw,5rem);line-height:1.02;letter-spacing:-.065em;margin:22px 0 24px;max-width:720px}.hero h1 span{color:var(--brand)}.hero p{font-size:1.08rem;max-width:660px;color:#536078;margin:0 0 30px}.hero-actions{display:flex;gap:13px;flex-wrap:wrap}.btn-secondary{display:inline-flex;align-items:center;justify-content:center;padding:12px 18px;border:1px solid #d7deed;border-radius:12px;color:#24304a;font-weight:750;background:white}.hero-note{display:flex;gap:10px;align-items:center;color:#6a7489;font-size:.83rem;margin-top:24px}.hero-note i{display:grid;place-items:center;width:23px;height:23px;border-radius:50%;background:#e9f7ee;color:#18834b;font-style:normal;font-weight:900}.hero-visual{min-height:420px;position:relative;display:grid;place-items:center}.visual-panel{position:absolute;inset:24px 18px 24px 24px;border-radius:32px;background:linear-gradient(145deg,#204ecf,#102e86);overflow:hidden}.visual-panel:before,.visual-panel:after{content:"";position:absolute;border:1px solid rgba(255,255,255,.18);border-radius:50%;width:360px;height:360px;right:-90px;top:-75px}.visual-panel:after{width:250px;height:250px;right:-35px;top:-20px}.visual-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px);background-size:28px 28px;mask-image:linear-gradient(135deg,#000,transparent 85%)}.floating-card{position:absolute;background:#fff;border:1px solid rgba(255,255,255,.65);border-radius:18px;padding:18px 20px;box-shadow:0 20px 55px rgba(7,20,57,.20)}.float-top{top:40px;left:0;max-width:220px}.float-bottom{right:0;bottom:32px;max-width:250px}.float-label{font-size:.72rem;text-transform:uppercase;letter-spacing:.12em;color:#748099;font-weight:800}.float-value{font-size:1.45rem;line-height:1.2;letter-spacing:-.04em;font-weight:850;margin-top:7px}.float-value span{color:var(--brand)}.mini-avatars{display:flex;margin-top:12px}.mini-avatars b{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;margin-right:-6px;border:2px solid white;background:#e2eaff;color:var(--brand);font-size:.65rem}.visual-caption{position:absolute;bottom:65px;left:48px;color:#fff;max-width:250px}.visual-caption strong{font-size:1.45rem;line-height:1.2;display:block;letter-spacing:-.04em}.visual-caption span{display:block;color:#d9e4ff;font-size:.85rem;margin-top:8px}.section{padding:94px 0}.section-soft{background:var(--soft)}.section-head{max-width:720px;margin-bottom:42px}.section h2{text-transform: capitalize;font-size:clamp(2.1rem,4vw,3.4rem);line-height:1.07;letter-spacing:-.055em;margin:14px 0 17px}
.cracks{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.crack{padding:25px 23px 27px;background:white;border:1px solid var(--line);border-radius:20px;transition:.2s ease}.crack:hover{transform:translateY(-4px);box-shadow:var(--shadow);border-color:#cad6fb}.crack-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px}.tag{font-size:.68rem;letter-spacing:.15em;font-weight:850;color:var(--brand);background:var(--brand-light);padding:7px 10px;border-radius:7px}.icon-box{width:42px;height:42px;display:grid;place-items:center;background:#f2f5ff;border-radius:12px;color:var(--brand);font-size:1.1rem;font-weight:900}.crack h3,.feature h3{font-size:1.17rem;letter-spacing:-.035em;line-height:1.25;margin:0 0 11px}.crack p,.feature p{font-size:.9rem;color:000;margin:0}.model{background:#204ecf;color:white;position:relative;overflow:hidden}.model:before{content:"";position:absolute;right:-200px;top:-260px;width:600px;height:600px;border-radius:50%;border:1px solid rgba(125,158,255,.22);box-shadow:0 0 0 70px rgba(125,158,255,.035),0 0 0 140px rgba(125,158,255,.025)}.model .eyebrow{color:#a9bdff}.model .section-intro{color:#fff}.model-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:60px;align-items:start;position:relative}.model .section-head{position:sticky;top:30px}.model h2 span{color:#fff}.feature-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.feature{padding:24px;background:#fff;border:1px solid rgba(255,255,255,.12);border-radius:18px}.feature .icon-box{background:#204ecf;color:#fff;margin-bottom:20px}.feature h3{color:#000}.feature p{color:#000}.value-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.value-card{padding:24px;border-radius:18px;border:1px solid var(--line);background:#fff}.value-card .number{font-size:.75rem;font-weight:850;letter-spacing:.12em;color:var(--brand);margin-bottom:22px}.value-card h3{font-size:1.08rem;line-height:1.3;letter-spacing:-.03em;margin:0 0 10px}.value-card p{font-size:.9rem;color:var(--muted);margin:0}.compare-wrap{border:1px solid var(--line);border-radius:22px;overflow:hidden;background:white;box-shadow:var(--shadow)}.compare-head{display:grid;grid-template-columns:1fr 1fr;background:#f6f8fd}.compare-head div{padding:20px 25px;font-size:.88rem;font-weight:850}.compare-head div:last-child{background:var(--brand);color:#fff}.compare-row{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line)}.compare-row div{padding:18px 25px;font-size:.92rem;color:#5c667b}.compare-row div:last-child{color:#202b43;background:#fbfcff;border-left:1px solid var(--line);font-weight:650}.compare-row div:first-child:before{content:"—";color:#9aa3b5;margin-right:10px}.compare-row div:last-child:before{content:"✓";color:var(--brand);font-weight:900;margin-right:10px}.closing{padding:86px 0}.closing-panel{position:relative;overflow:hidden;padding:58px 60px;border-radius:30px;background:var(--brand);color:white;display:flex;align-items:center;justify-content:space-between;gap:35px}.closing-panel:after{content:"";position:absolute;width:330px;height:330px;border:1px solid rgba(255,255,255,.2);border-radius:50%;right:16%;top:-210px;box-shadow:0 0 0 45px rgba(255,255,255,.035),0 0 0 90px rgba(255,255,255,.025)}.closing-copy{max-width:670px;position:relative;z-index:1}.closing .eyebrow{color:#d6e0ff}
.closing h2{    text-transform: capitalize;font-size:clamp(2.1rem,4vw,3.4rem);line-height:1.06;letter-spacing:-.055em;margin:15px 0}.closing p{color:#e0e8ff;margin:0;max-width:620px}.closing-actions{display:flex;flex-direction:column;gap:12px;min-width:210px;position:relative;z-index:1}
.btn-lime{    background: #00cc83;
    color: #fff;
    box-shadow: none;
    text-transform: capitalize;}
.btn-lime:hover{background:#e7ff83;color:#17213a}.btn-outline-light{border:1px solid rgba(255,255,255,.55);color:white;background:transparent;box-shadow:none}.btn-outline-light:hover{background:rgba(255,255,255,.1)}
.hero-photo{min-height:520px;display:flex;align-items:flex-end;justify-content:center;isolation:isolate}.hero-photo .photo-glow{position:absolute;inset:18px 0 0 25px;border-radius:34px;background:linear-gradient(145deg,#204ecf,#102e86);z-index:-2;overflow:hidden}.hero-photo .photo-glow:before,.hero-photo .photo-glow:after{content:"";position:absolute;border:1px solid rgba(255,255,255,.2);border-radius:50%;width:370px;height:370px;right:-100px;top:-70px}.hero-photo .photo-glow:after{width:260px;height:260px;right:-40px;top:0;box-shadow:0 0 0 45px rgba(255,255,255,.035)}.hero-photo img{display:block;width:100%;height:500px;object-fit:cover;object-position:center top;border-radius:28px 28px 0 0;mix-blend-mode:normal;mask-image:linear-gradient(to bottom,#000 0%,#000 82%,transparent 100%);position:relative;z-index:-1}.photo-caption{position:absolute;left:0;bottom:22px;display:flex;align-items:center;gap:12px;padding:15px 18px;border:1px solid rgba(255,255,255,.6);border-radius:15px;background:rgba(255,255,255,.94);box-shadow:0 14px 38px rgba(14,35,91,.16);max-width:300px}.photo-caption-dot{width:10px;height:10px;flex:0 0 10px;border-radius:50%;background:#204ecf;box-shadow:0 0 0 5px #e8eeff}.photo-caption strong{display:block;font-size:.95rem;line-height:1.3}.photo-caption small{display:block;color:#657087;font-size:.77rem;line-height:1.35;margin-top:3px}.icon-box svg{display:block;width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.feature .icon-box svg{width:23px;height:23px}
@media(max-width:950px){.hero-grid{grid-template-columns:1fr;gap:24px}.hero{padding:70px 0}.hero-visual{min-height:340px}.visual-panel{inset:10px 35px}.float-top{left:12px}.float-bottom{right:12px}.cracks,.value-grid{grid-template-columns:repeat(2,1fr)}.model-grid{grid-template-columns:1fr;gap:25px}.model .section-head{position:static}.closing-panel{padding:42px;align-items:flex-start;flex-direction:column}.closing-actions{flex-direction:row;flex-wrap:wrap}.closing-actions .btn{min-width:200px}}
@media(max-width:600px){.wrap{width:min(100% - 30px,1160px)}.nav-cta{padding:10px 12px;font-size:.8rem}.hero{padding:58px 0 55px}.hero h1{font-size:clamp(2.65rem,13vw,4rem)}.hero p{font-size:1rem}.hero-visual{min-height:300px}.visual-panel{inset:12px 12px 12px 12px}.float-top{top:20px;left:0;padding:14px;max-width:185px}.float-bottom{right:0;bottom:18px;padding:14px;max-width:205px}.visual-caption{left:28px;bottom:35px;max-width:180px}.visual-caption strong{font-size:1.2rem}.section{padding:66px 0}

.section h2{text-transform: capitalize;font-size:2.3rem}.cracks,.value-grid,.feature-grid{grid-template-columns:1fr}.crack{padding:22px}.compare-head div,.compare-row div{padding:14px 12px;font-size:.78rem}.compare-head div{font-size:.78rem}.compare-row div:first-child:before,.compare-row div:last-child:before{margin-right:5px}.closing{padding:58px 0}.closing-panel{padding:30px 23px;border-radius:22px}.closing-actions{width:100%;flex-direction:column}.closing-actions .btn{width:100%}}
@media(max-width:950px){.hero-photo{min-height:390px}.hero-photo img{height:390px;max-width:520px}.hero-photo .photo-glow{inset:12px 25px 0}.photo-caption{left:12px;bottom:12px}}
@media(max-width:600px){.hero-interview-content h2
{
font-size: 28px;   
       }
.hero-interview-tag
{margin-bottom:10px;}

       .hero-interview-tag
       {
           font-size: 10px;} .hero-interview-content p {
        font-size: 12px !important;
    }
}.hero-photo{min-height:320px}.hero-photo img{height:320px;width:100%}.hero-photo .photo-glow{inset:10px 10px 0}.photo-caption{max-width:260px;padding:12px 14px;bottom:8px;left:4px}.photo-caption small{font-size:.72rem}}

    
    
      `}</style>
       <section class="hero-interview">

    <div class="hero-interview-grid">



        <div class="hero-interview-content">

            <div class="hero-interview-tag">
               outsourcing pain points

            </div>

            <h2>
                The Outsourcing Problem 

                <span>    — Solved
                </span>
            </h2>

            <p>
            Get a dedicated coworker, handpicked by you, working your hours from a managed office, with the reliability of an in-house team and lower overheads.



            </p>

        </div>

  

    </div>

</section>
      <section className="section section-soft" id="pain-points">
       <div className="container">
        <div className="section-head"><div class="hero-interview-tag">Where the walls come down</div>
        
        
        
        
        <h2>Four cracks in traditional outsourcing.</h2>
        
        <p className="section-intro">Small and mid-sized companies across North America and Europe have never had more outsourcing options and somehow still can't find one that fits. Look closely and most roads lead back to the same four cracks.
</p></div>
        <div className="cracks">
         <article className="crack">
            <div className="crack-top"><span className="tag">SCOPE</span>
            <span className="icon-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/><path d="M4 4v16h16"/></svg></span></div><h3>The project cage</h3>
			
			<p>Freelance platforms and outsourcing agencies package everything as a fixed-scope “project.” The ongoing, evolving work most growing teams actually need—a role, not a task—simply doesn't fit the box they're selling.</p></article>
         <article className="crack"><div className="crack-top"><span className="tag">COST</span><span className="icon-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2v20M17 6.5c-.8-1.1-2.4-1.8-4.6-1.8-2.5 0-4.4 1.2-4.4 3.1 0 5 9.9 2.2 9.9 7.1 0 2-1.9 3.4-4.8 3.4-2.2 0-4.2-.8-5.2-2.2"/></svg></span></div><h3>The convenience premium</h3><p>
            
Boutique-sized businesses end up paying enterprise-sized overhead. Agency margins, extra management layers and contract minimums price most SMEs out of traditional project outsourcing before the work even starts.
</p></article>
         <article className="crack"><div className="crack-top"><span className="tag">RISK</span><span className="icon-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/></svg></span></div><h3>The IP question mark</h3><p>Hand your codebase, your customer data or your designs to a rotating cast of contractors, and rarely does anyone hand you a clear, contractual guarantee it stays yours alone once the engagement ends.

            </p></article>
         <article className="crack"><div className="crack-top"><span className="tag">DRIFT</span><span className="icon-box" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg></span></div><h3>The time-zone static</h3><p>A dozen freelancers in a dozen home offices across a dozen time zones turns a five-minute check-in into a scheduling ordeal and turns quality control into guesswork.
</p></article>
        </div>
       </div>
      </section>
      <section className="section model" id="model">
       <div className="container model-grid">
        <div className="section-head">  <div class="hero-interview-tag">
              The Citadel Coworker model

            </div>
			<h2>One dedicated coworker. <span>Zero compromises.</span></h2><p className="section-intro">A Citadel Coworker isn't shared with three other clients, and they don't work from a kitchen table. They're a full-time hire screened, interviewed and approved by you—working from one of our managed offices, on your hours, under your direction.</p></div>
        <div className="feature-grid">
         <article className="feature"><div className="icon-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg></div><h3>Handpicked, not assigned</h3><p>You interview and sign off on every candidate before they start, the same way you'd hire someone down the hall.</p></article>
         <article className="feature"><div className="icon-box" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg></div><h3>Your hours, your time zone</h3><p>Coworkers shift their schedule to match yours, so standups and deadlines land exactly when you expect them.</p></article>
         <article className="feature"><div className="icon-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9M9 21v-7h6v7"/></svg></div><h3>One roof, not a dozen home offices</h3><p>Every coworker works from a managed office alongside their team, backed by IT support that's actually in the building.</p></article>
         <article className="feature"><div className="icon-box" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="m10 10 5 2.5-5 2.5z"/><path d="M8 3h8"/></svg></div><h3>Video-first, always on</h3><p>High-definition video keeps your coworker as visible and reachable as anyone else on the team.</p></article>
        </div>
       </div>
      </section>
      <section className="section" id="value">
       <div className="container">
    
		
		
		 <div className="section-head ">  <div class="hero-interview-tag">
              Built different, wall by wall

            </div><h2>What you're actually paying for.</h2></div>
        <div className="value-grid">
         <article className="value-card"><div className="number">01 / FLEXIBILITY</div><h3>Any role, any domain</h3><p>From front-end development to HR, bookkeeping or paid media, if it's a role your business runs on, we can likely source a coworker for it.</p></article>
         <article className="value-card"><div className="number">02 / VALUE</div><h3>Margins that stay yours</h3><p>Offshore cost structures mean fair, competitive pay for your coworker and a real margin for you. That gap is the entire value of the model.</p></article>
         <article className="value-card"><div className="number">03 / OWNERSHIP</div><h3>IP that never leaves your hands</h3><p>Every file, credential and line of code your coworker touches belongs to you contractually and technically, with nothing left on a third-party server once the engagement ends.</p></article>
         <article className="value-card"><div className="number">04 / INFRASTRUCTURE</div><h3>A real office, not an empty room</h3><p>Coworkers report to a physical, managed workspace with on-site IT, not a bedroom with a laptop and a shaky connection.</p></article>
        </div>
       </div>
      </section>
    
      <section className="closing" id="contact">
       <div className="container"><div className="closing-panel"><div className="closing-copy"><span className="eyebrow">Ready when you are</span><h2>Open your offshore office without opening an office.</h2><p>Scale your coworker headcount up or down as the work changes, and keep every byte of IP you started with.</p></div><div className="closing-actions"><a className="btn btn-lime" href="mailto:hello@citadelcoworkers.com?subject=Start%20building%20my%20team">Start building your team <span>→</span></a><a href="/contact-us"className="btn btn-outline-light" >Book a 20-minute call</a></div></div></div>
      </section>
    </>
  );
}