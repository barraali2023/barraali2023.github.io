import { useForm } from '@formspree/react';
import { SiGithub, SiWhatsapp, SiLinkedin } from 'react-icons/si';
import { contactSettings } from './contact-settings';
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { FiArrowUpRight,FiArrowDown,FiArrowLeft,FiArrowRight,FiSearch,FiLayers,FiCode,FiZap,FiUsers,FiLink,FiBox,FiSun,FiMoon,FiMonitor,FiMenu,FiX,FiGithub,FiMail,FiMapPin,FiDownload,FiPlay,FiPlus,FiMinus,FiChevronDown,FiCheck,FiImage,FiExternalLink } from 'react-icons/fi';
import { profile,pillars,skills,services,projects,coach,saerha,growth,growthCoach,bi, type Lang,type Bilingual,type Feature,type Project } from './content';
import './style.css';

type Theme='system'|'light'|'dark';
type Lightbox={src:string;alt:string};
const asset=(s:string)=>(window as Window & {__PORTFOLIO_ASSETS__?:Record<string,string>}).__PORTFOLIO_ASSETS__?.[s] || './assets/'+s;
const glyphs={search:FiSearch,design:FiLayers,code:FiCode,sparkles:FiZap,users:FiUsers,link:FiLink,box:FiBox};
function Icon({name}:{name:string}){const G=glyphs[name as keyof typeof glyphs]||FiLayers;return <G aria-hidden/>}
function read<T extends string>(key:string,valid:T[],fallback:T):T{try{const value=localStorage.getItem(key);return valid.includes(value as T)?value as T:fallback}catch{return fallback}}
function write(key:string,value:string){try{localStorage.setItem(key,value)}catch{}}
function parseRoute(){const h=location.hash;const match=h.match(/^#project\/(coachlink|saerha)$/);return match?match[1]:null}
function App(){
 const [lang,setLang]=useState<Lang>(()=>read('baraa-lang',['ar','en'],'ar'));
 const [theme,setTheme]=useState<Theme>(()=>read('baraa-theme',['system','dark','light'],'system'));
 const [systemDark,setSystemDark]=useState(()=>matchMedia('(prefers-color-scheme: dark)').matches);
 const [route,setRoute]=useState<string|null>(parseRoute);
 const [menu,setMenu]=useState(false);
 const [themeMenu,setThemeMenu]=useState(false);
 const [lightbox,setLightbox]=useState<Lightbox|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const t=(v:Bilingual)=>v[lang]; const tr=(ar:string,en:string)=>lang==='ar'?ar:en;
 const effective=theme==='system'?(systemDark?'dark':'light'):theme;
 useEffect(()=>{const m=matchMedia('(prefers-color-scheme: dark)');const handle=(e:MediaQueryListEvent)=>setSystemDark(e.matches);m.addEventListener('change',handle);return ()=>m.removeEventListener('change',handle)},[]);
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';write('baraa-lang',lang);document.title=t(profile.name)+' | '+t(profile.title)},[lang]);
 useEffect(()=>{document.documentElement.dataset.theme=effective;write('baraa-theme',theme)},[theme,effective]);
 useEffect(()=>{const handler=()=>{setRoute(parseRoute());setMenu(false);setThemeMenu(false)};window.addEventListener('hashchange',handler);return()=>window.removeEventListener('hashchange',handler)},[]);
 useEffect(()=>{if(route){window.scrollTo(0,0)}else{const h=location.hash.slice(1);if(h&&!h.startsWith('project/'))requestAnimationFrame(()=>document.getElementById(h)?.scrollIntoView());else window.scrollTo(0,0)}},[route]);
 useEffect(()=>{if(lightbox){dialog.current?.showModal()}else dialog.current?.close()},[lightbox]);
 const nav=[['home',tr('الرئيسية','Home')],['about',tr('من أنا','About')],['projects',tr('المشاريع','Projects')],['skills',tr('المهارات','Skills')],['contact',tr('تواصل','Contact')]];
 const cvFile=tr('Baraa-Ali-Baker-CV-AR.pdf','Baraa-Ali-Baker-CV-EN.pdf');
 const cv=<a className="button primary small" href={asset(cvFile)} download={cvFile}><FiDownload/>{tr('السيرة الذاتية','Download CV')}</a>;
 const openPic=(src:string,alt:string)=>setLightbox({src,alt});
 const social=<div className="socials"><a href={profile.github} target="_blank" rel="noreferrer"><FiGithub/> GitHub</a><a href={'mailto:'+profile.email}><FiMail/> {tr('البريد الإلكتروني','Email')}</a><span><FiMapPin/> {t(profile.location)}</span></div>;
 const scrollHome=(id:string)=>{setMenu(false);if(route){location.hash=id}else{location.hash=id;document.getElementById(id)?.scrollIntoView()}};
 return <>
 <a className="skip" href="#main">{tr('انتقل إلى المحتوى','Skip to content')}</a>
 <header className="site-header"><div className="nav-wrap wrap">
  <a className="brand" href="#home" onClick={()=>setMenu(false)}><span className="brand-dot"/> {t(profile.name)}</a>
  <nav aria-label={tr('التنقل الرئيسي','Main navigation')} className={menu?'nav open':'nav'}>{nav.map(([id,label])=><a key={id} href={'#'+id} onClick={(e)=>{e.preventDefault();scrollHome(id)}} aria-current={route&&id==='projects'?'page':undefined}>{label}</a>)}<div className="mobile-cv">{cv}</div></nav>
  <div className="nav-actions">
   <button className="language" onClick={()=>setLang(lang==='ar'?'en':'ar')} aria-label={tr('Switch to English','التبديل إلى العربية')}><span className={lang==='en'?'selected':''}>EN</span><span className="lang-divider">/</span><span className={lang==='ar'?'selected':''}>AR</span></button>
   <div className="theme-picker"><button className="icon-btn" aria-expanded={themeMenu} aria-label={tr('اختيار المظهر','Choose theme')} onClick={()=>setThemeMenu(!themeMenu)}>{effective==='dark'?<FiSun/>:<FiMoon/>}</button>{themeMenu&&<div className="theme-pop">{([['system',<FiMonitor/>,tr('حسب الجهاز','System')],['light',<FiSun/>,tr('فاتح','Light')],['dark',<FiMoon/>,tr('داكن','Dark')]] as [Theme,React.ReactNode,string][]).map(([v,i,label])=><button key={v} onClick={()=>{setTheme(v);setThemeMenu(false)}}>{i}{label}{theme===v&&<FiCheck className="chosen"/>}</button>)}</div>}</div>
   <div className="desktop-cv">{cv}</div>
   <button className="icon-btn menu-btn" aria-label={tr('القائمة','Menu')} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<FiX/>:<FiMenu/>}</button>
  </div>
 </div></header>
 <main id="main">
 {route?<CasePage project={route==='coachlink'?coach:saerha} lang={lang} openPic={openPic}/>:<>
 <section id="home" className="hero wrap">
  <div className="hero-copy"><div className="eyebrow"><span className="short-line"/>{tr('مرحباً، أنا','Hello, I’m')}</div>
  <h1>{t(profile.name)}</h1><h2 className="hero-role">{t(profile.title)}</h2><p>{t(profile.intro)}</p>
  <div className="actions"><a href="#projects" className="button primary">{tr('استكشف أعمالي','Explore my work')}<FiArrowDown/></a>{cv}<a className="button quiet" href="#contact">{tr('لنتحدث','Let’s talk')}</a></div>
  {social}</div>
  <div className="portrait-area"><div className="portrait-frame"><img src={asset('portrait.webp')} alt={t(profile.name)} fetchPriority="high"/></div><div className="portrait-caption"><span><FiMapPin/>{t(profile.location)}</span><span className="available"><span/>{tr('متاحة للفرص المهنية','Open to opportunities')}</span></div></div>
 </section>
 <section id="about" className="wrap section">
  <div className="about-heading"><h2>{tr('من أنا','About me')}</h2><p>{t(profile.about)}</p></div>
  <div className="pillar-grid">{pillars.map(p=><article className="mini-card" key={p.icon}><Icon name={p.icon}/><h3>{t(p.title)}</h3><p>{t(p.desc)}</p></article>)}</div>
 </section>
 <section id="projects" className="wrap section"><div className="section-head"><h2>{tr('المشاريع','Projects')}</h2><p>{tr('دراسات حالة توضّح المشكلة ودوري والحل، مع لقطات من المشاريع الفعلية.','Case studies covering the problem, my role and the solution, with real project screenshots.')}</p></div>
 <div className="projects">{projects.map((p,i)=><article className={'project-card '+(i%2?'reverse':'')} key={p.id}><div className="project-main"><a className="project-picture" href={'#project/'+p.id}><img loading="lazy" src={asset(p.cover)} alt={t(p.title)}/><span className="image-label"><FiImage/>{tr('عرض المشروع','Project preview')}</span></a><div className="project-copy"><div className="eyebrow">{t(p.type)}</div><h3>{t(p.title)}</h3><div className="project-subtitle">{t(p.subtitle)}</div><p>{t(p.overview)}</p><p className="role"><strong>{tr('دوري','My role')}</strong> {t(p.role)}</p><div className="actions"><a href={'#project/'+p.id} className="button primary">{tr('دراسة الحالة','View case study')}<FiArrowUpRight/></a><a href={p.github} target="_blank" rel="noreferrer" className="button secondary"><FiGithub/> GitHub</a></div></div></div><div className="tags">{p.tech.map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-highlights">{p.highlights.map(h=><div key={h.title.en}><h4>{t(h.title)}</h4><p>{t(h.desc)}</p></div>)}</div></article>)}</div>
 <Gallery lang={lang} openPic={openPic}/>
 </section>
 <section id="skills" className="wrap section"><div className="section-head"><h2>{tr('المهارات والأدوات','Skills & tools')}</h2></div><div className="skill-grid">{skills.map(s=><article className="skill-card" key={s.name.en}><div className="skill-title"><h3>{t(s.name)}</h3><Icon name={s.icon}/></div><div className="tags">{(Array.isArray(s.items)?s.items:t(s.items).split(' | ')).map(v=><span key={v}><bdi>{v}</bdi></span>)}</div></article>)}</div><div className="languages"><strong>{tr('اللغات','Languages')}</strong><span>{tr('العربية — اللغة الأم','Arabic — Native')}</span><span>{tr('الإنكليزية — متوسط','English — Intermediate')}</span></div></section>

 <section id="ai" className="wrap section ai-section"><div className="ai-copy"><div className="ai-icon"><FiZap aria-hidden/></div><div><h2>{tr('الذكاء الاصطناعي في عملي','AI in my workflow')}</h2><p>{t(profile.ai)}</p></div></div></section>
 <section id="services" className="wrap section"><div className="section-head"><div className="eyebrow">{tr('مجالات التعاون','Collaboration')}</div><h2>{tr('الخدمات','Services')}</h2></div><div className="pillar-grid">{services.map(s=><article className="mini-card" key={s.title.en}><Icon name={s.icon}/><h3>{t(s.title)}</h3><p>{t(s.desc)}</p></article>)}</div></section>
 <Contact lang={lang}/>
 </>}
 </main>
 <footer className="wrap footer"><span>© {new Date().getFullYear()} {t(profile.name)}</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={'mailto:'+profile.email}>{tr('البريد الإلكتروني','Email')}</a><a href={route?'#projects':'#home'}>{tr('العودة للأعلى','Back to top')}</a></div></footer>
 <dialog ref={dialog} className="lightbox" onClose={()=>setLightbox(null)} onClick={e=>{if(e.target===e.currentTarget)setLightbox(null)}}>{lightbox&&<div className="lightbox-inner"><button className="icon-btn close-lightbox" onClick={()=>setLightbox(null)} aria-label={tr('إغلاق','Close')}><FiX/></button><img src={asset(lightbox.src)} alt={lightbox.alt}/><p>{lightbox.alt}</p></div>}</dialog>
 </>;
}
function Gallery({lang,openPic}:{lang:Lang;openPic:(src:string,alt:string)=>void}){
 const tr=(a:string,e:string)=>lang==='ar'?a:e;const [active,setActive]=useState<'original'|'pulse'>('pulse');
 const entries={original:{title:tr('المشهد الجامعي الأصلي','Original cinematic scene'),desc:tr('مشروع جامعي جماعي في تحريك السيارة والبيئة والكاميرا والمؤثرات البصرية. بمشاركة يارا حسام الدين ومحمد الموسى.','Academic team project in vehicle animation, environment modeling, camera movement and visual effects, with Yara Hossam Al-Din and Mohammed Al-Mousa.'),video:'blender/original.mp4',poster:'blender/before.jpg'},pulse:{title:'PULSE — After Dark',desc:tr('تجربة إعلان سيارة مدتها 15 ثانية أُعيد فيها تطوير المشهد الأصلي بمساعدة الذكاء الاصطناعي، بإضاءة وخامات وزوايا تصوير جديدة.','A 15-second automotive commercial concept reimagining the original scene with AI assistance, new lighting, materials and camera angles.'),video:'blender/pulse.mp4',poster:'blender/after.jpg'}};
 const entry=entries[active];return <section id="gallery" style={{marginTop:24}}><div className="gallery-head"><div className="section-head"><div className="eyebrow">{tr('معرض الأعمال الإبداعية','Creative gallery')}</div><h2>{tr('استوديو بلندر','Blender creative studio')}</h2><p>{tr('مشروع تحريك سينمائي وتجربة تطويره إلى إعلان تجريبي.','A cinematic animation project and its evolution into an advertising concept.')}</p></div><div className="tabs"><button className={active==='pulse'?'active':''} onClick={()=>setActive('pulse')}>{tr('النسخة المطوّرة','Reimagined')}</button><button className={active==='original'?'active':''} onClick={()=>setActive('original')}>{tr('الأصلية','Original')}</button></div></div><div className="gallery-feature"><video key={entry.video} controls preload="metadata" playsInline poster={asset(entry.poster)} src={asset(entry.video)}/><div><div className="eyebrow">{tr('تحريك ثلاثي الأبعاد','3D & motion design')}</div><h3>{entry.title}</h3><p>{entry.desc}</p><div className="tags">{['Blender','3D Modeling','Animation','Lighting','Rendering','VFX'].map(x=><span key={x}>{x}</span>)}</div></div></div><div className="gallery-thumbs">{(['original','pulse'] as const).map(key=><button key={key} className="gallery-thumb" onClick={()=>openPic(entries[key].poster,entries[key].title)}><img loading="lazy" src={asset(entries[key].poster)} alt={entries[key].title}/><span>{entries[key].title}<FiImage/></span></button>)}</div></section>
}
function SectionContent({section,lang,openPic}:{section:Project['sections'][number];lang:Lang;openPic:(src:string,alt:string)=>void}){
 const t=(v:Bilingual)=>v[lang];return <>
 {section.intro&&<p className="case-intro">{t(section.intro)}</p>}
 {section.items&&<div className={'feature-grid '+(section.items.length===3?'three-features':'')}>{section.items.map(item=><article className={'feature-card '+(item.image?'has-image':'text-feature')} key={item.title.en}><div className="feature-copy"><h3>{t(item.title)}</h3><p>{t(item.desc)}</p></div>{item.image&&<button className="feature-image" onClick={()=>openPic(item.image!,t(item.title))} aria-label={(lang==='ar'?'تكبير: ':'Enlarge: ')+t(item.title)}><img loading="lazy" src={asset(item.image)} alt={t(item.title)}/><span><FiImage/></span></button>}</article>)}</div>}
 </>
}
function ScenarioExplorer({project,lang,openPic}:{project:Project;lang:Lang;openPic:(src:string,alt:string)=>void}){
 const t=(v:Bilingual)=>v[lang];const tr=(a:string,e:string)=>lang==='ar'?a:e;
 const choices=project.sections.find(s=>s.id===(project.id==='coachlink'?'states':'features'))!.items!;
 const usable=choices.filter(x=>x.image);const [idx,setIdx]=useState(0);const active=usable[idx];
 return <div className="explorer"><div className="explorer-list" role="group" aria-label={tr('اختر حالة','Select scenario')}>{usable.map((f,i)=><button key={f.title.en} aria-pressed={i===idx} className={i===idx?'active':''} onClick={()=>setIdx(i)}>{t(f.title)}<FiArrowUpRight/></button>)}</div><div className="explorer-display" aria-live="polite"><div className="explorer-text"><h3>{t(active.title)}</h3><p>{t(active.desc)}</p></div><button className="feature-image" onClick={()=>openPic(active.image!,t(active.title))} aria-label={tr('تكبير الصورة','Enlarge image')}><img src={asset(active.image!)} alt={t(active.title)}/><span><FiImage/></span></button></div></div>
}
function PriceTrust({lang,openPic}:{lang:Lang;openPic:(src:string,alt:string)=>void}){
 const tr=(a:string,e:string)=>lang==='ar'?a:e;const [idx,setIdx]=useState(0);
 const points=[[tr('مصدر السعر','By User'),tr('توضح الشارة أن السعر شاركه متسوّق.','The badge identifies a shopper-contributed price.')],[tr('التصويت','Like / Dislike'),tr('تفاعلات المجتمع تساعد على تقييم المعلومة.','Community reactions provide reliability signals.')],[tr('آخر تحديث','Last Update'),tr('تاريخ تحديث السعر لتقييم حداثته.','The timestamp indicates how recent the price is.')],[tr('الموقع','Location'),tr('تحديد موقع المتجر الذي تم الشراء منه.','Identify the store location.')],[tr('الأسعار الموثقة فقط','Verified Only'),tr('تصفية الأسعار وفق حالة التوثيق.','Filter prices according to verification status.')],[tr('ترتيب الأسعار','Sort by Price'),tr('ترتيب الأسعار لتسهيل المقارنة.','Sort prices to simplify comparison.')]];
 return <div className="trust-panel"><button className="feature-image" onClick={()=>openPic('saerha/source.webp',tr('مصدر السعر','Price source'))}><img loading="lazy" src={asset('saerha/source.webp')} alt={tr('واجهة مقارنة الأسعار','Price comparison interface')}/><span><FiImage/></span></button><div className="trust-controls"><div className="tabs wrap-tabs">{points.map(([label],i)=><button key={label} aria-pressed={i===idx} className={idx===i?'active':''} onClick={()=>setIdx(i)}>{label}</button>)}</div><p aria-live="polite">{points[idx][1]}</p></div></div>
}
function CartSimulator({lang}:{lang:Lang}){
 const tr=(a:string,e:string)=>lang==='ar'?a:e;
 const initial=[10000,12000,11000,13000,14000];
 const [prices,setPrices]=useState<number[]>(initial);const [quantity,setQuantity]=useState(3);
 const avg=prices.reduce((s,n)=>s+n,0)/prices.length;const money=(n:number)=>new Intl.NumberFormat(lang==='ar'?'ar-SY':'en-US',{maximumFractionDigits:2}).format(n);
 return <article className="cart-demo"><div className="cart-description"><div className="eyebrow">{tr('تجربة تفاعلية','Interactive demo')}</div><h3>{tr('جرّب آلية حساب السلة','Try the cart simulator')}</h3><p>{tr('عدّل الأسعار الخمسة والكمية لترى كيف يتغير المتوسط والإجمالي. بيانات افتراضية بعملة واحدة لتوضيح منطق المشروع.','Edit the five prices and quantity to see how the average and total change. Illustrative prices in a single currency demonstrate the project’s logic.')}</p><button className="button secondary small" onClick={()=>{setPrices(initial);setQuantity(3)}}>{tr('إعادة ضبط','Reset example')}</button></div><div className="cart-box"><div className="cart-prices">{prices.map((p,i)=><label key={i}><span>{tr('السعر','Price')} {i+1}</span><input aria-label={tr('السعر','Price')+' '+(i+1)} type="number" min="0" max="1000000000" step="1000" value={p} onChange={e=>setPrices(old=>old.map((v,j)=>j===i?Math.max(0,Math.min(1e9,Number(e.target.value)||0)):v))}/><small>SYP</small></label>)}</div><div className="cart-result"><span>{tr('متوسط السعر','Average price')}</span><strong dir="ltr">{money(avg)} SYP</strong></div><div className="cart-result"><span>{tr('الكمية','Quantity')}</span><div className="quantity"><button aria-label={tr('إنقاص الكمية','Decrease quantity')} disabled={quantity<=1} onClick={()=>setQuantity(v=>Math.max(1,v-1))}><FiMinus/></button><output>{quantity}</output><button aria-label={tr('زيادة الكمية','Increase quantity')} disabled={quantity>=100} onClick={()=>setQuantity(v=>Math.min(100,v+1))}><FiPlus/></button></div></div><div className="cart-total" aria-live="polite"><span>{tr('الإجمالي التقديري','Estimated total')}</span><strong dir="ltr">{money(avg*quantity)} SYP</strong></div></div></article>
}
function Growth({lang}:{lang:Lang}){const t=(v:Bilingual)=>v[lang];return <div className="growth-grid"><div><h3>S3ERHA</h3><ul>{growth.map(g=><li key={g.en}>{t(g)}</li>)}</ul></div><div><h3>CoachLink</h3><ul>{growthCoach.map(g=><li key={g.en}>{t(g)}</li>)}</ul></div></div>}
function CasePage({project:p,lang,openPic}:{project:Project;lang:Lang;openPic:(src:string,alt:string)=>void}){
 const t=(v:Bilingual)=>v[lang];const tr=(a:string,e:string)=>lang==='ar'?a:e;
 return <div className="case-page wrap" key={p.id}>
 <a className="back-link" href="#projects">{lang==='ar'?<FiArrowRight/>:<FiArrowLeft/>}{tr('العودة إلى المشاريع','Back to projects')}</a>
 <section className="case-hero"><div><div className="eyebrow">{t(p.type)}</div><h1>{t(p.title)}</h1><h2>{t(p.subtitle)}</h2><p>{t(p.overview)}</p><div className="actions"><a className="button primary" href={p.github} target="_blank" rel="noreferrer"><FiGithub/> GitHub <FiArrowUpRight/></a>{p.figma&&<a className="button secondary" href={p.figma} target="_blank" rel="noreferrer">{tr('استكشف Figma','Explore Figma')}<FiExternalLink/></a>}<button className="button secondary" onClick={()=>document.getElementById('case-video')?.scrollIntoView()}><FiPlay/> {tr('الفيديو','Watch demo')}</button></div></div><button className="case-cover feature-image" onClick={()=>openPic(p.cover,t(p.title))}><img src={asset(p.cover)} alt={t(p.title)}/></button></section>
 <div className="case-meta"><div><span>{tr('دوري','My contribution')}</span><strong>{t(p.role)}</strong></div><div><span>{tr('الفريق','Team')}</span><strong>{t(p.team)}</strong></div><div><span>{tr('التقنيات','Technology')}</span><div className="tags">{p.tech.map(v=><span key={v}>{v}</span>)}</div></div></div>
 {p.stats.length>0&&<div className="stats">{p.stats.map(s=><div key={s.label.en}><strong>{s.value}</strong><span>{t(s.label)}</span></div>)}</div>}
 <div className="case-layout"><aside className="case-nav"><h3>{tr('دراسة الحالة','Case study')}</h3>{p.sections.map(s=><button key={s.id} onClick={()=>document.getElementById('case-'+s.id)?.scrollIntoView()}>{t(s.title)}</button>)}<button onClick={()=>document.getElementById('case-video')?.scrollIntoView()}>{tr('عرض الفيديو','Project video')}</button></aside><div className="case-body">{p.sections.map(s=><section className="case-section" id={'case-'+s.id} key={s.id}><h2>{t(s.title)}</h2>
 {(s.id==='states'||s.id==='features')?<>{s.intro&&<p className="case-intro">{t(s.intro)}</p>}<ScenarioExplorer key={p.id} project={p} lang={lang} openPic={openPic}/>{s.id==='features'&&<><p className="case-intro nearby-note">{tr('المتاجر القريبة: استكشاف مواقع المتاجر ومنتجاتها عبر الخريطة.','Nearby stores: discover store locations and products on the map.')}</p><CartSimulator lang={lang}/></>}</>:<SectionContent section={s} lang={lang} openPic={openPic}/>}
 {s.id==='trust'&&<PriceTrust lang={lang} openPic={openPic}/>}
 {s.id==='growth'&&<Growth lang={lang}/>}
 </section>)}<section className="case-section" id="case-video"><h2>{p.id==='coachlink'?tr('عرض النموذج التفاعلي','Interactive prototype walkthrough'):tr('عرض المشروع','Project walkthrough')}</h2><video controls playsInline preload="metadata" src={asset(p.video)} poster={asset(p.cover)}/><p className="muted">{p.id==='coachlink'?tr('تسجيل من النموذج التفاعلي الأصلي في Figma.','Recording from the original interactive Figma prototype.'):tr('لقطات من النسخة المتكاملة التي عرضها الفريق.','Highlights from the integrated team project shown in the defense.')}</p>{p.id==='coachlink'&&<div className="extra-video"><h3>{tr('تجربة تنفيذ البرنامج ومتابعته','Workout execution and tracking')}</h3><video controls playsInline preload="metadata" src={asset('coachlink/demo.mp4')} poster={asset('coachlink/exercise.webp')}/><p className="muted">{tr('لقطات من تسجيلات المشروع الفعلي توضح إنشاء البرنامج وتسجيل التنفيذ ومراجعته.','Real project recordings showing program creation, logging and review.')}</p></div>}</section><div className="actions"><a className="button primary" href="#projects">{tr('المشاريع الأخرى','Other projects')}</a><a className="button secondary" href={p.github} target="_blank" rel="noreferrer"><FiGithub/> GitHub</a></div></div></div></div>
}
function Contact({lang}:{lang:Lang}){
 const tr=(a:string,e:string)=>lang==='ar'?a:e;
 const [state,send,reset]=useForm(contactSettings.formId);
 const [issue,setIssue]=useState<'invalid'|'error'|null>(null);
 const pending=useRef(false);
 const formRef=useRef<HTMLFormElement>(null);
 const busy=state.submitting;
 useEffect(()=>{if(state.succeeded)formRef.current?.reset()},[state.succeeded]);
 function clearFeedback(){
  if(busy)return;
  if(issue)setIssue(null);
  if(state.succeeded||state.errors)reset();
 }
 const channels=[
  {label:tr('البريد الإلكتروني','Email'),icon:FiMail,url:'mailto:'+profile.email},
  {label:'GitHub',icon:SiGithub,url:profile.github},
  {label:tr('واتساب','WhatsApp'),icon:SiWhatsapp,url:contactSettings.whatsapp},
  {label: 'LinkedIn',icon:SiLinkedin,url:contactSettings.linkedin},
 ];
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(pending.current||busy)return;
  clearFeedback();
  const form=e.currentTarget;
  const data=new FormData(form);
  if(data.get('_gotcha'))return;
  for(const key of ['name','email','subject','message']){
   const value=String(data.get(key)||'').trim();
   if(!value){setIssue('invalid');(form.elements.namedItem(key) as HTMLElement)?.focus();return}
   data.set(key,value);
  }
  pending.current=true;
  try{await send(data)}
  catch{reset();setIssue('error')}
  finally{pending.current=false}
 }
 return <section id="contact" className="contact-section" aria-labelledby="contact-heading">
  <div className="wrap contact-grid">
   <div className="contact-channels">
    <div className="contact-banner">
     <div><h2 id="contact-heading">{tr('تواصل معي','Get in touch')}</h2><p>{tr('لنناقش فكرتك القادمة.','Let’s discuss your next idea.')}</p></div>
     <div className="contact-plane" aria-hidden="true"><img src={asset('contact-design.png')} alt=""/></div>
    </div>
    {channels.map(({label,icon:Logo,url})=>{
     const content=<><Logo aria-hidden="true"/><span>{label}</span></>;
     return url?<a key={label} className="contact-tile" href={url} {...(url.startsWith('https://')?{target:'_blank',rel:'noopener noreferrer'}:{title:profile.email})}>{content}<FiArrowUpRight className="tile-arrow" aria-hidden="true"/></a>:
      <div key={label} className="contact-tile inactive" aria-disabled="true">{content}<small>{tr('قريباً','Coming soon')}</small></div>
    })}
   </div>
   <form ref={formRef} className="contact-form" method="post" action={`https://formspree.io/f/${contactSettings.formId}`} onSubmit={submit} onInput={clearFeedback} aria-busy={busy}>
    <div className="form-grid">
     <label>{tr('الاسم','Name')}<input name="name" required autoComplete="name" maxLength={100} dir="auto" readOnly={busy}/></label>
     <label>{tr('البريد الإلكتروني','Email')}<input name="email" required type="email" autoComplete="email" dir="ltr" maxLength={254} readOnly={busy}/></label>
    </div>
    <label>{tr('الموضوع','Subject')}<input name="subject" required maxLength={160} dir="auto" readOnly={busy}/></label>
    <label>{tr('رسالتك','Message')}<textarea name="message" rows={4} required maxLength={5000} dir="auto" readOnly={busy}/></label>
    <input type="text" hidden name="_gotcha" tabIndex={-1} autoComplete="off"/>
    <button className="button primary" type="submit" disabled={busy}><FiMail/>{busy?tr('جارٍ الإرسال…','Sending…'):tr('إرسال الرسالة','Send message')}</button>
    <p role="status" aria-live="polite" className="form-note">
     {state.succeeded&&tr('شكراً لتواصلك، تم إرسال رسالتك.','Thank you. Your message was submitted.')}
     {issue==='invalid'&&tr('يرجى تعبئة جميع الحقول.','Please complete all fields.')}
     {!busy&&(state.errors||issue==='error')&&<>{tr('تعذّر تأكيد الإرسال.','Could not confirm submission.')} <a href={'mailto:'+profile.email}>{tr('راسلني عبر البريد الإلكتروني','Email me directly')}</a></>}
    </p>
   </form>
  </div>
 </section>
}
createRoot(document.getElementById('root')!).render(<App/>);
