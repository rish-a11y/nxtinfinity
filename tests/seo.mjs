// Run from a checkout with Node 22 or newer. No dependencies required.
import { readdirSync, readFileSync } from 'node:fs';

function verify(files,assets){
  const origin='https://nxtinfinity.com/';
  const routes=Object.keys(files).filter(key=>key.endsWith('index.html'));
  const titles=new Set(),descriptions=new Set(),links={},eligible=[],emails=[];
  let references=0,services=0,internal=0;
  function assert(value,message){ if(!value)throw new Error(message); }
  function one(html,pattern,file){
    const matches=[...html.matchAll(pattern)];
    assert(matches.length===1,file+' expected exactly one '+pattern);
    return matches[0][1];
  }
  function resolve(file,ref){
    const parts=file.split('/').slice(0,-1);
    if(ref.startsWith(origin))return ref.slice(origin.length);
    if(ref.startsWith('/'))return ref.slice(1);
    if(!ref)return file;
    for(const s of ref.split('/')){
      if(s==='..')parts.pop();
      else if(s!=='.')parts.push(s);
    }
    return parts.join('/');
  }
  for(const file of routes){
    const page=files[file],url=origin+file.slice(0,-10);
    const stack=[];
    for(const [,end,tag] of page.matchAll(/<(\/?)([a-z][\w-]*)\b[^>]*>/gi)){
      if(['meta','br','img','hr','input','link','source'].includes(tag))continue;
      if(end)assert(stack.pop()===tag,file+' unbalanced '+tag);
      else stack.push(tag);
    }
    assert(!stack.length,file+' unclosed '+stack);
    const title=one(page,/<title>([^<]+)<\/title>/g,file);
    const desc=one(page,/<meta name="description" content="([^"]+)"/g,file);
    const robots=one(page,/<meta name="robots" content="([^"]+)"/g,file);
    const canonical=one(page,/<link rel="canonical" href="([^"]+)"/g,file);
    assert(canonical===url&&page.includes(`property="og:url" content="${url}"`),file+' canonical mismatch');
    assert(!titles.has(title)&&!descriptions.has(desc),file+' duplicates');
    titles.add(title); descriptions.add(desc);
    assert(one(page,/<h1\b[^>]*>([^<]+)<\/h1>/g,file),file+' empty H1');
    assert(page.includes('width=device-width'),file+' missing viewport');
    assert(!/[$£€₹]\s*\d|data-market-price|tier-price|partnership-currency\.js|comparison-section/i.test(page),file+' pricing');
    const legal=/^(terms|privacy)\//.test(file);
    assert(legal?robots==='noindex,follow':robots.startsWith('index,follow'),file+' robots');
    if(!legal)eligible.push(url);
    const graph=JSON.parse(one(page,/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,file))['@graph'];
    assert(graph.some(n=>n['@id']===url+'#page'&&n.url===url&&n.description===desc),file+' schema URL or description');
    for(const node of graph){
      if(node['@type']==='BreadcrumbList'){
        assert(node.itemListElement.at(-1).item===url&&node.itemListElement.every((x,i)=>x.position===i+1&&routes.includes(x.item.slice(origin.length)+'index.html')),file+' breadcrumbs');
      }
      if(node['@type']==='Service'){
        assert(node.provider['@id']===origin+'#organization'&&node.url===url,file+' service');
        services++;
      }
    }
    const ids=[...page.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert(ids.length===new Set(ids).size,file+' duplicate ID');
    links[file]=[];
    for(const [,ref] of page.matchAll(/(?:href|src|property="og:image" content)="([^"]+)"/g)){
      if(ref.startsWith('mailto:')){emails.push([file,ref]);continue;}
      if(/^https:/.test(ref)&&!ref.startsWith(origin))continue;
      let [path,fragment]=ref.split('#');
      let target=resolve(file,path.split('?')[0]);
      if(!target||target.endsWith('/'))target+='index.html';
      assert(routes.includes(target)||assets.includes(target),file+' missing '+ref);
      references++;
      if(fragment)assert(files[target]?.includes(`id="${fragment}"`),file+' broken fragment '+ref);
      if(routes.includes(target)&&ref!==canonical){links[file].push(target);internal++;}
    }
  }
  const seen=new Set(['index.html']);
  for(const file of seen)for(const to of links[file])seen.add(to);
  assert(routes.length===13&&seen.size===routes.length,'orphaned or missing pages');
  assert(services===4&&eligible.length===11,'scope changed');
  assert(emails.some(([f])=>f==='index.html')&&emails.some(([f])=>f==='assessment/index.html'),'missing enquiry');
  const xml=files['sitemap.xml'];
  const listed=[...xml.matchAll(/<url><loc>([^<]+)<\/loc><\/url>/g)].map(m=>m[1]);
  assert(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')&&xml.trim().endsWith('</urlset>')&&listed.sort().join()===eligible.sort().join(),'sitemap');
  assert(files['robots.txt'].trim()==='User-agent: *\nAllow: /\n\nSitemap: '+origin+'sitemap.xml','robots.txt');
  return {pages:routes.length,eligible:eligible.length,internal,references,services,emailLinks:emails.length};
}

const root = new URL('../', import.meta.url);
const assets = readdirSync(root, {recursive:true}).map(p=>p.replaceAll('\\','/')).filter(p=>!p.startsWith('.git/'));
const pages = assets.filter(p=>p.endsWith('index.html')||p==='sitemap.xml'||p==='robots.txt');
const files = Object.fromEntries(pages.map(p=>[p,readFileSync(new URL(p,root),'utf8')]));
console.log(verify(files,assets));
