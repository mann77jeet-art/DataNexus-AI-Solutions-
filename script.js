/* ============================================
   DATANEXUS SOLUTIONS — CONTENT DATA
============================================= */
const SERVICES = [
  {icon:"📊", title:"Data Analytics", text:"Production, dispatch and inventory data turned into dashboards your team actually opens every morning."},
  {icon:"🏭", title:"Manufacturing Solutions", text:"Shop-floor MIS, RM tracking and multi-mill reporting built around how a real production line runs."},
  {icon:"🤖", title:"Artificial Intelligence", text:"Agentic systems and AI assistants that read your data and act on it — not just describe it."},
  {icon:"✨", title:"DataNexus AI Insights™", text:"Our flagship AI analyst — a daily executive brief generated straight from your live operations data."},
  {icon:"🌐", title:"Website Development", text:"Fast, responsive, premium websites for corporate, product and portfolio use — built to convert, not just exist."},
  {icon:"🎨", title:"Branding & Creative", text:"Identity systems, brochures and pitch decks that read as enterprise-grade from the first glance."},
  {icon:"📣", title:"Digital Marketing", text:"Positioning and content strategy for operators who need to be found by the right buyer, not everyone."},
  {icon:"🧭", title:"Business Consulting", text:"Operational and MIS strategy from people who've built the systems, not just recommended them."},
  {icon:"⚙️", title:"Software & Technology", text:"Custom internal tools — Excel automation, web apps and integrations — scoped to your exact workflow."},
];

const AI_CAPS = [
  "AI Agents","AI Business Assistants","AI Automation","AI Chatbots",
  "AI Insights","AI Decision Intelligence","AI Workflow Automation","AI Analytics",
  "Generative AI","AI Dashboards","AI Presentations","Enterprise AI",
  "Agentic AI","Multi-Agent Systems","Autonomous Workflows","AI Research",
];

const AI_INSIGHT_LINES = [
  {t:"> Analyzing Mill 1 / Mill 2 production data...", cls:""},
  {t:"> Cross-referencing dispatch vs. planned output...", cls:""},
  {t:"⚠ Anomaly detected: Mill 2 RM consumption +8% vs. forecast", cls:"accent"},
  {t:"→ Root cause: coil-change downtime, Shift B, 02:00–04:00", cls:""},
  {t:"✓ Recommendation: adjust Shift B changeover sequence", cls:"result"},
  {t:"> Generating executive brief... done.", cls:"result"},
];

const FLAGSHIP_TAGS = [
  "Executive Briefs","Predictive Analytics","Cost Optimization","Inventory Forecasting",
  "Production Analytics","Risk Detection","Anomaly Detection","Business Forecasting","AI Narratives"
];

const INDUSTRIES = ["Manufacturing","Tube & Steel Mills","Logistics & Dispatch","Warehousing","Process Industries"];

const WHY = [
  {n:"01", title:"Built from the floor up", text:"Our systems come from people who've filled the MIS sheet themselves, not just designed the template."},
  {n:"02", title:"Speed over slideware", text:"You get a working dashboard in days, not a 40-slide proposal in months."},
  {n:"03", title:"AI that acts, not just answers", text:"Our AI layer is wired into your actual data and tools — it briefs, flags, and recommends."},
  {n:"04", title:"Mobile-first delivery", text:"Every dashboard and report is built to be read clearly on the phone in your pocket."},
  {n:"05", title:"One team, full stack", text:"Data engineering, design, and AI under one roof — no handoffs between three vendors."},
  {n:"06", title:"Made for real shifts", text:"Interfaces tested against 6 AM data entry and 9 PM leadership review, not a demo environment."},
];

const PROCESS = [
  {title:"Discover", text:"We sit with your actual data — production sheets, dispatch logs, whatever exists today — and map where the friction really is."},
  {title:"Design", text:"We architect the system: sheet structure, dashboard flow, AI logic — before a single line of formula or code is written."},
  {title:"Build", text:"We build fast, in tight loops, showing working versions early instead of disappearing for weeks."},
  {title:"Deploy & Train", text:"We roll it out on your floor, train the people who'll actually use it, and fix friction in real time."},
  {title:"Support & Evolve", text:"We keep improving the system as your operation changes — this isn't a one-time delivery."},
];

const PORTFOLIO = [
  {tag:"Manufacturing MIS", title:"Tube Mill Operations Management System", text:"Multi-sheet workbook unifying Incoming RM, RM Issued, Production Posting and Dispatch across two mills — 15,000+ rows, fully formula-driven.", bars:[40,70,55,90,60,75]},
  {tag:"Dashboard", title:"Mill 1 + Mill 2 Daily Operations Dashboard", text:"Side-by-side live view of both mills with formula-driven KPIs, built for a single-glance morning review.", bars:[60,45,80,50,65,90]},
  {tag:"Executive Reporting", title:"Management Reporting Suite", text:"Monthly performance and executive dashboards translating shop-floor data into leadership-ready summaries.", bars:[30,55,70,85,60,40]},
  {tag:"Business Intelligence", title:"AI Analytics Dashboard", text:"An early build of the DataNexus AI Insights engine — anomaly detection and narrative summaries layered on live production data.", bars:[50,80,65,95,70,55]},
  {tag:"Web Application", title:"Tube Mill Web App (React + Vite)", text:"A browser-based version of the operations system, pulling live from real production data for anywhere-access reporting.", bars:[70,40,60,85,50,75]},
  {tag:"Automation", title:"Excel Automation & VBA Systems", text:"Macro-driven versions of core MIS workbooks, automating repetitive posting and reporting work end to end.", bars:[45,65,90,55,80,60]},
];

const STACK = ["HTML5","CSS3","JavaScript","Excel / VBA","Power BI","Python","React","SAP Integration","Automation Scripting","Prompt Engineering","Agentic AI","Google Sheets API"];

const FOOTER_COLS = [
  {title:"Services", links:["Data Analytics","Manufacturing Solutions","Artificial Intelligence","Website Development","Business Consulting"]},
  {title:"Company", links:["About","Portfolio","Process","Contact"]},
  {title:"Connect", links:["Email","WhatsApp","LinkedIn"]},
];

/* ============================================
   RENDER CONTENT
============================================= */
function renderContent(){
  document.getElementById('servicesGrid').innerHTML = SERVICES.map(s=>`
    <div class="service-card reveal">
      <div class="service-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
    </div>`).join('');

  document.getElementById('aiGrid').innerHTML = AI_CAPS.map(c=>`
    <div class="ai-chip reveal">${c}</div>`).join('');

  document.getElementById('flagshipTags').innerHTML = FLAGSHIP_TAGS.map(t=>`<span>${t}</span>`).join('');

  document.getElementById('industriesRow').innerHTML = INDUSTRIES.map(i=>`
    <div class="industry-item reveal">${i}</div>`).join('');

  document.getElementById('whyGrid').innerHTML = WHY.map(w=>`
    <div class="why-item reveal">
      <span class="why-num">${w.n}</span>
      <h3>${w.title}</h3>
      <p>${w.text}</p>
    </div>`).join('');

  document.getElementById('processRail').innerHTML = PROCESS.map((p,i)=>`
    <div class="process-step reveal">
      <div class="step-num">${String(i+1).padStart(2,'0')}</div>
      <div class="step-body"><h3>${p.title}</h3><p>${p.text}</p></div>
    </div>`).join('');

  document.getElementById('portfolioGrid').innerHTML = PORTFOLIO.map(p=>`
    <div class="project-card reveal">
      <div class="project-visual">
        <div class="bars">${p.bars.map(h=>`<span style="height:${h}%"></span>`).join('')}</div>
      </div>
      <div class="project-body">
        <span class="project-tag">${p.tag}</span>
        <h3>${p.title}</h3>
        <p>${p.text}</p>
      </div>
    </div>`).join('');

  const stackHTML = STACK.map(s=>`<div class="stack-pill">${s}</div>`).join('');
  document.getElementById('stackTrack').innerHTML = stackHTML + stackHTML;

  document.getElementById('footerCols').innerHTML = FOOTER_COLS.map(c=>`
    <div class="footer-col">
      <h4>${c.title}</h4>
      ${c.links.map(l=>`<span>${l}</span>`).join('')}
    </div>`).join('');
}
renderContent();

/* ============================================
   NAV: scroll state + mobile toggle
============================================= */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', ()=>{
  nav.classList.toggle('scrolled', window.scrollY > 40);
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  document.getElementById('progressFill').style.width = scrolled + '%';
}, {passive:true});

navToggle.addEventListener('click', ()=>{
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>navLinks.classList.remove('open')));

/* ============================================
   SCROLL REVEAL
============================================= */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
},{threshold:0.15, rootMargin:'0px 0px -60px 0px'});

function observeReveals(){
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}
observeReveals();

/* ============================================
   HERO STAT COUNTERS
============================================= */
const statObserver = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      animateCount(e.target);
      statObserver.unobserve(e.target);
    }
  });
},{threshold:0.6});
document.querySelectorAll('.stat-num').forEach(el=>statObserver.observe(el));

function animateCount(el){
  const target = parseInt(el.dataset.count,10);
  const duration = 1400;
  const start = performance.now();
  function tick(now){
    const p = Math.min((now-start)/duration, 1);
    const eased = 1 - Math.pow(1-p, 3);
    el.textContent = Math.round(eased*target).toLocaleString();
    if(p<1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ============================================
   AI PANEL TYPING SEQUENCE
============================================= */
const aiPanel = document.getElementById('aiPanelBody');
let aiPanelPlayed = false;
const aiPanelObserver = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting && !aiPanelPlayed){
      aiPanelPlayed = true;
      playAiPanel();
    }
  });
},{threshold:0.4});
aiPanelObserver.observe(aiPanel);

function playAiPanel(){
  aiPanel.innerHTML = '';
  AI_INSIGHT_LINES.forEach((line,i)=>{
    setTimeout(()=>{
      const div = document.createElement('div');
      div.className = 'panel-line ' + line.cls;
      div.textContent = line.t;
      aiPanel.appendChild(div);
      requestAnimationFrame(()=>div.classList.add('shown'));
    }, i*650);
  });
}

/* ============================================
   3D TILT ON GLASS CARDS
============================================= */
document.querySelectorAll('[data-tilt]').forEach(card=>{
  card.addEventListener('mousemove', (e)=>{
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - 0.5;
    const y = (e.clientY - r.top)/r.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y*6}deg) rotateY(${x*8}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', ()=>{
    card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
  });
});

/* ============================================
   CONTACT FORM (client-side only demo)
============================================= */
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
contactForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  formNote.textContent = 'Thanks — message noted. We\'ll reach out shortly.';
  formNote.style.color = '#7CFFB2';
  contactForm.reset();
});

/* ============================================
   HERO CONSTELLATION CANVAS
   Nodes labeled by real service names, connected
   by animated lines, reacting to touch/mouse.
============================================= */
(function constellation(){
  const canvas = document.getElementById('constellation');
  const ctx = canvas.getContext('2d');
  const hero = document.querySelector('.hero');
  let W, H, DPR;
  let nodes = [];
  let pointer = {x:null, y:null, active:false};

  const LABELS = ["Data","AI","Automation","Insights","Production","Dispatch","Analytics","Decisions"];
  const isMobile = window.innerWidth < 720;
  const NODE_COUNT = isMobile ? 16 : 30;
  const LINK_DIST = isMobile ? 110 : 150;

  function resize(){
    const rect = hero.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio||1, 2);
    W = rect.width; H = rect.height;
    canvas.width = W*DPR; canvas.height = H*DPR;
    canvas.style.width = W+'px'; canvas.style.height = H+'px';
    ctx.setTransform(DPR,0,0,DPR,0,0);
    initNodes();
  }

  function initNodes(){
    nodes = [];
    for(let i=0;i<NODE_COUNT;i++){
      nodes.push({
        x: Math.random()*W,
        y: Math.random()*H,
        vx: (Math.random()-0.5)*0.25,
        vy: (Math.random()-0.5)*0.25,
        r: Math.random()*1.6+1,
        label: i < LABELS.length ? LABELS[i] : null,
      });
    }
  }

  function step(){
    ctx.clearRect(0,0,W,H);

    // update
    nodes.forEach(n=>{
      n.x += n.vx; n.y += n.vy;
      if(n.x<0||n.x>W) n.vx*=-1;
      if(n.y<0||n.y>H) n.vy*=-1;
      if(pointer.active){
        const dx = n.x-pointer.x, dy = n.y-pointer.y;
        const dist = Math.hypot(dx,dy);
        if(dist < 140){
          const f = (140-dist)/140*0.04;
          n.vx += (dx/dist)*f;
          n.vy += (dy/dist)*f;
        }
      }
      // damping
      n.vx *= 0.995; n.vy *= 0.995;
    });

    // links
    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const a=nodes[i], b=nodes[j];
        const d = Math.hypot(a.x-b.x, a.y-b.y);
        if(d < LINK_DIST){
          const alpha = (1 - d/LINK_DIST) * 0.35;
          ctx.strokeStyle = `rgba(0,217,255,${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x,a.y);
          ctx.lineTo(b.x,b.y);
          ctx.stroke();
        }
      }
      // link to pointer
      if(pointer.active){
        const d = Math.hypot(nodes[i].x-pointer.x, nodes[i].y-pointer.y);
        if(d < LINK_DIST*1.2){
          const alpha = (1-d/(LINK_DIST*1.2))*0.5;
          ctx.strokeStyle = `rgba(139,92,246,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x,nodes[i].y);
          ctx.lineTo(pointer.x,pointer.y);
          ctx.stroke();
        }
      }
    }

    // nodes
    ctx.font = "11px 'JetBrains Mono', monospace";
    nodes.forEach(n=>{
      ctx.beginPath();
      ctx.arc(n.x,n.y,n.r*1.8,0,Math.PI*2);
      ctx.fillStyle = 'rgba(46,92,255,0.9)';
      ctx.shadowColor = 'rgba(0,217,255,0.8)';
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0;
      if(n.label){
        ctx.fillStyle = 'rgba(232,236,245,0.35)';
        ctx.fillText(n.label, n.x+8, n.y-8);
      }
    });

    requestAnimationFrame(step);
  }

  function onMove(x,y){
    const rect = hero.getBoundingClientRect();
    pointer.x = x - rect.left;
    pointer.y = y - rect.top;
    pointer.active = true;
  }

  window.addEventListener('resize', resize, {passive:true});
  hero.addEventListener('mousemove', (e)=>onMove(e.clientX, e.clientY));
  hero.addEventListener('mouseleave', ()=>pointer.active=false);
  hero.addEventListener('touchmove', (e)=>{
    if(e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, {passive:true});
  hero.addEventListener('touchend', ()=>pointer.active=false);

  resize();
  requestAnimationFrame(step);
})();
