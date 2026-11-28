import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Code2, Copy, Layers3, Menu, Plane, Search, X } from 'lucide-react';
import { pages } from './demos';
import type { CatalogPage, Demo } from './demos/types';

const categories = [...new Set(pages.map(p => p.category))];
const total = pages.reduce((sum, p) => sum + p.demos.length, 0);
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const matches = (text: string, query: string) => norm(query).trim().split(/\s+/).every(term => norm(text).includes(term));
const currentId = () => location.hash.slice(1) || 'inicio';

function DemoCard({ demo, index }: { demo: Demo; index: number }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [revision, setRevision] = useState(0);
  async function copy() {
    try { await navigator.clipboard.writeText(demo.code); setCopied(true); setError(false); window.setTimeout(() => setCopied(false), 1700); }
    catch { setError(true); setShowCode(true); }
  }
  return <article className="catalog-demo">
    <div className="catalog-demo-head"><div><span className="catalog-kicker">EXEMPLO {String(index + 1).padStart(2, '0')}</span><h3>{demo.title}</h3></div><button className="catalog-text-button" onClick={() => setRevision(v => v + 1)}>Reiniciar</button></div>
    <div className="catalog-preview" key={revision}><demo.Preview /></div>
    <div className="catalog-code-head"><button className="catalog-text-button" aria-expanded={showCode} onClick={() => setShowCode(v => !v)}><Code2 size={16}/>{showCode ? 'Ocultar código' : 'Ver código React'}</button><button className="catalog-text-button" onClick={copy}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? 'Copiado' : 'Copiar TSX'}</button></div>
    {error && <p className="catalog-copy-error" role="status">Selecione o código e copie manualmente.</p>}
    {showCode && <pre className="catalog-code"><code>{demo.code}</code></pre>}
  </article>;
}
function ComponentPage({ page }: { page: CatalogPage }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [limit, setLimit] = useState(8);
  const list = page.demos.map((demo,i) => ({demo,i})).filter(({demo}) => matches(demo.title, query));
  const count = Math.max(1, Math.ceil(list.length / limit));
  const active = Math.min(index, count - 1);
  const start = active * limit;
  return <>
    <div className="catalog-breadcrumb"><a href="#inicio">Catálogo</a><ChevronRight size={14}/>{page.category}<ChevronRight size={14}/>{page.name}</div>
    <div className="catalog-page-heading"><span className="catalog-kicker">DOCUMENTAÇÃO DE COMPONENTE</span><h1>{page.name}</h1><p>{page.description}</p><code className="catalog-file">{page.componentPath}</code></div>
    {page.note && <aside className="catalog-note"><strong>Nota de implementação</strong><p>{page.note}</p></aside>}
    <div className="catalog-toolbar"><label className="catalog-search"><Search size={18}/><input aria-label="Filtrar variações" placeholder="Filtrar variantes, tamanhos ou estados..." value={query} onChange={e => {setQuery(e.target.value); setIndex(0);}}/></label><label className="catalog-per-page">Por página <select value={limit} onChange={e => {setLimit(Number(e.target.value));setIndex(0);}}><option value={8}>8</option><option value={16}>16</option><option value={32}>32</option></select></label></div>
    <div className="catalog-results"><span>{list.length} de {page.demos.length} exemplos · {list.length ? start+1 : 0}–{Math.min(start+limit,list.length)}</span><span>0 = não · 1 = sim</span></div>
    {list.length === 0 ? <p className="catalog-note">Nenhum exemplo encontrado. Altere o filtro.</p> : <div className={'catalog-demo-grid'+(['formulario','hero','header','cabecalho-pagina','sidebar-layout','sidebar-legado','table','steps','planning-steps','page-actions','grid'].includes(page.id) ? ' catalog-wide' : '')}>{list.slice(start,start+limit).map(({demo,i}) => <DemoCard key={i} demo={demo} index={i}/>)}</div>}
    {count > 1 && <div className="catalog-pagination"><button disabled={active===0} onClick={() => {setIndex(active-1);window.scrollTo({top:0,behavior:'smooth'});}}><ArrowLeft size={16}/> Anterior</button><label>Página <select aria-label="Ir para página" value={active} onChange={e=>{setIndex(Number(e.target.value));window.scrollTo({top:0,behavior:'smooth'});}}>{Array.from({length:count},(_,i)=><option key={i} value={i}>{i+1}</option>)}</select> de {count}</label><button disabled={active===count-1} onClick={()=>{setIndex(active+1);window.scrollTo({top:0,behavior:'smooth'});}}>Próxima <ArrowRight size={16}/></button></div>}
  </>;
}
function Overview(){
 const [query,setQuery]=useState('');
 return <><div className="catalog-intro"><span className="catalog-kicker">A3 · USABILIDADE · DESIGN SYSTEM</span><h1>Biblioteca de componentes</h1><p>Explore os componentes React do Roamly, suas variações e estados. Teste cada exemplo e copie o código TSX para usar em uma página.</p><div className="catalog-intro-footer"><span><Layers3 size={18}/> React + TypeScript</span><span><Code2 size={18}/> JSX reutilizável</span></div></div>
 <div className="catalog-stats"><div><span>Módulos</span><strong>{pages.length}</strong></div><div><span>Exemplos interativos e visuais</span><strong>{total}</strong></div><div><span>Categorias</span><strong>{categories.length}</strong></div></div>
 <div className="catalog-section-heading"><div><h2>Todos os componentes</h2><p>Selecione um módulo para consultar os exemplos e o código.</p></div><label className="catalog-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar componente..." aria-label="Buscar componente"/></label></div>
 {categories.map(category=>{const filtered=pages.filter(p=>p.category===category&&matches(p.name+' '+p.description,query));return filtered.length>0&&<section className="catalog-category" key={category}><h3>{category}</h3><div className="catalog-component-grid">{filtered.map(p=><a className="catalog-component-card" key={p.id} href={'#'+p.id}><div className="catalog-component-top"><span className="catalog-component-icon"><Code2 size={19}/></span><span className="catalog-count">{p.demos.length} exemplos</span></div><strong>{p.name}</strong><p>{p.description}</p><span className="catalog-card-link">Ver demonstrações <ArrowRight size={15}/></span></a>)}</div></section>})}
 {pages.every(p=>!matches(p.name+' '+p.description,query))&&<p>Nenhum componente encontrado.</p>}
 </>;
}
export default function App(){
 const [id,setId]=useState(currentId);
 const [menu,setMenu]=useState(false);
 const [query,setQuery]=useState('');
 useEffect(()=>{const handler=()=>{setId(currentId());setMenu(false);window.scrollTo(0,0);};window.addEventListener('hashchange',handler);return()=>window.removeEventListener('hashchange',handler);},[]);
 const page=pages.find(p=>p.id===id);
 useEffect(()=>{document.title=`${page?.name ?? 'Catálogo'} | Roamly Design System`;},[page]);
 return <div className="catalog-shell"><header className="catalog-mobile-header"><a href="#inicio"><Plane size={21}/> Roamly DS</a><button aria-label="Abrir ou fechar menu" aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button></header>{menu&&<button className="catalog-overlay" aria-label="Fechar menu" onClick={()=>setMenu(false)}/>}
 <aside className={'catalog-sidebar'+(menu?' catalog-sidebar-open':'')}><a className="catalog-brand" href="#inicio"><span><Plane size={23}/></span><div><strong>Roamly</strong><small>DESIGN SYSTEM / A3</small></div></a><label className="catalog-nav-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar módulo" aria-label="Buscar módulo no menu"/></label><nav aria-label="Componentes"><a className={'catalog-nav-link'+(!page?' catalog-nav-active':'')} href="#inicio" aria-current={!page?'page':undefined}><BookOpen size={16}/> Visão geral</a>{categories.map(category=>{const list=pages.filter(p=>p.category===category&&matches(p.name+' '+p.description,query));return list.length>0&&<div key={category} className="catalog-nav-group"><h2>{category}</h2>{list.map(p=><a key={p.id} className={'catalog-nav-link'+(page?.id===p.id?' catalog-nav-active':'')} href={'#'+p.id} aria-current={page?.id===p.id?'page':undefined}><span>{p.name}</span><small>{p.demos.length}</small></a>)}</div>})}</nav><footer className="catalog-nav-footer">Roamly · Catálogo local · v1.1</footer></aside>
 <main className="catalog-main"><header className="catalog-topbar"><span>Biblioteca UI / {page?.category ?? 'Visão geral'}</span><span className="catalog-version">v1.1 · TSX</span></header><div className="catalog-content">{page?<ComponentPage key={page.id} page={page}/>:<Overview/>}<footer className="catalog-footer">Roamly Design System · Componentes fornecidos no ZIP e exemplos de demonstração.</footer></div></main></div>;
}
