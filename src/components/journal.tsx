import Link from "next/link";
import { asset } from "@/lib/base-path";
import { origin, Schema } from "@/lib/seo";
import { type Guide, posts, route, sources, topics } from "@/content/guides";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

import { picture } from "@/content/covers";
function time(g:Guide){
 const words=[g.intro,...g.sections.flat(),...g.questions].join(" ").split(/\s+/).length;
 return Math.max(1,Math.ceil(words/150))+" мин";
}
function Forward(){
 return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>;
}
export function Topics(){
 return <nav className="leo-topics" aria-label="Программы помощи">
 {topics.map(g=><Link key={g.slug} href={route(g)}>{g.label}<Forward/></Link>)}
 </nav>
}
export function Journal({index=false,exclude=""}:{index?:boolean;exclude?:string}){
 const offset=posts.findIndex(p=>p.slug===exclude)+1;
 const entries=index?posts:exclude?[...posts.slice(offset),...posts.slice(0,offset-1)].slice(0,2):posts.slice(0,3);
 const Heading=index?"h1":"h2";
 return <section id="journal" className={'leo-journal'+(index?' is-index':'')}>
 <div className="journal-head"><Heading>{exclude?"Читайте также":"Журнал Leo"}</Heading>
 {!index&&<Link href="/blog/">Все статьи <Forward/></Link>}</div>
 <div className={'journal-grid'+(exclude?' short':'')}>
 {entries.map(g=><Link key={g.slug} href={route(g)} className="journal-card">
 <div className="journal-cover" data-art={g.slug}><img src={asset(picture(g)[0])} alt={picture(g)[1]} loading="lazy"/></div>
 <div className="journal-text"><div className="journal-kicker">{g.label}<span>{time(g)}</span></div>
 <h3>{g.title}</h3></div></Link>)}
 </div></section>
}
export function Story({story:g}:{story:Guide}){
 const [img,caption]=picture(g);
 const url=origin+route(g);
 return <article className="leo-story">
 <Schema data={{"@type":"Article",headline:g.title,description:g.description,image:origin+img,mainEntityOfPage:url,url,inLanguage:"ru",author:{"@id":origin+"/#org"},publisher:{"@id":origin+"/#org"}}}/>
 <Schema data={{"@type":"BreadcrumbList",itemListElement:[["Главная","/"],["Журнал Leo","/blog/"],[g.title,route(g)]].map(([name,path],i)=>({"@type":"ListItem",position:i+1,name,item:origin+path}))}}/>
 <header className="story-lead">
 <Link href="/blog/" className="story-back"><Forward/> Журнал Leo</Link>
 <h1>{g.title}</h1>
 <p>{g.intro}</p>
 <div className="story-signature"><b>Редакция Leo</b><span>{g.label} · {time(g)} чтения</span></div>
 </header>
 <figure data-art={g.slug}><img alt={caption} src={asset(img)} fetchPriority="high"/></figure>
 <div className="story-copy">
 {g.sections.map(([h,p])=><section key={h}><h2>{h}</h2>{p.split("\n\n").map((paragraph,i)=><p key={i}>{paragraph}</p>)}</section>)}
 {g.checklist&&<section className="story-list"><h2>{g.checklist}</h2>
 <ol>{g.questions.map(q=><li key={q}>{q}</li>)}</ol></section>}
 {g.sources.length>0&&<div className="story-source"><b>Источники</b>{g.sources.map(k=><a key={k} href={sources[k][1]}>{sources[k][0]}</a>)}</div>}
 {g.checklist&&<div className="story-action"><h2>Нужна помощь с выбором?</h2>
 <p>Бесплатно сравним программы, условия проживания и стоимость для вашей семьи.</p>
 <Link className="lime-control" href="/#zayavka">Подобрать центр</Link>
 <Link href="/#recovery">О Leo Recovery <Forward/></Link></div>}
 </div>
 <Journal exclude={g.slug}/>
 </article>
}
export function Magazine({story}:{story?:Guide}){
 return <><main className="magazine-page"><SiteHeader/>
 {story?<Story story={story}/>:<>
 <Schema data={{"@type":"CollectionPage",name:"Журнал Leo",url:origin+"/blog/",mainEntity:{"@type":"ItemList",itemListElement:posts.map((g,i)=>({"@type":"ListItem",position:i+1,name:g.title,url:origin+route(g)}))}}}/>
 <Journal index/>
 <div className="journal-more"><h2>Программы помощи</h2><Topics/></div>
 </>}
 </main><SiteFooter/></>
}
