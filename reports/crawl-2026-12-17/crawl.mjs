// Read-only crawl of coldstreamexteriors.com: sitemap pages + every old live URL + Search Console pages.
import fs from "node:fs";
const S="https://coldstreamexteriors.com";
const [liveFile,outFile]=process.argv.slice(2);
const sm=(await (await fetch(S+"/sitemap.xml")).text()).match(/<loc>[^<]+/g).map(x=>x.slice(5));
const old=fs.readFileSync(liveFile,"utf8").split(/\n/).map(s=>s.trim()).filter(Boolean).map(p=>p.startsWith("http")?p:S+(p.startsWith("/")?p:"/"+p));
const pages=new Map(); const res={sitemap:[],old:[],links:{}};
async function get(u,follow){ try{const r=await fetch(u,{redirect:follow?"follow":"manual"});return r;}catch(e){return {status:0,error:String(e)}} }
async function pool(items,n,fn){let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<items.length){const k=i++;await fn(items[k])}}))}
const pick=(h,re)=>{const m=h.match(re);return m?m[1].replace(/\s+/g," ").trim():null};
await pool(sm,8,async u=>{
  const r=await get(u,false); const h=r.text?await r.text():"";
  const row={url:u.replace(S,""),status:r.status,
    title:pick(h,/<title[^>]*>([\s\S]*?)<\/title>/i),
    desc:pick(h,/<meta[^>]+name="description"[^>]+content="([^"]*)"/i),
    canonical:pick(h,/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i),
    robots:pick(h,/<meta[^>]+name="robots"[^>]+content="([^"]*)"/i),
    h1:(h.match(/<h1[\s>]/gi)||[]).length,
    imgNoAlt:(h.match(/<img(?![^>]*\balt=)[^>]*>/gi)||[]).length,
    jsonld:(h.match(/application\/ld\+json/gi)||[]).length,
    words:h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi,"").replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length};
  for(const m of h.matchAll(/href="(\/[^"#?]*)/g)){const p=m[1];if(/\.(css|js|svg|png|jpg|webp|ico|xml|txt|woff2?)$/i.test(p))continue;res.links[p]=(res.links[p]||0)+1}
  res.sitemap.push(row);
});
await pool([...new Set(old)],8,async u=>{
  const r=await get(u,false); let loc=r.headers?.get?.("location")||null; let final=null;
  if(r.status>=300&&r.status<400){const f=await get(new URL(loc,u).href,true);final=f.status}
  res.old.push({url:u.replace(S,""),status:r.status,location:loc,final});
});
const linkTargets=Object.keys(res.links);
res.brokenLinks=[];
await pool(linkTargets,8,async p=>{const r=await get(S+p,false);if(r.status>=400||r.status===0)res.brokenLinks.push({path:p,status:r.status,count:res.links[p]});else if(r.status>=300)res.brokenLinks.push({path:p,status:r.status,count:res.links[p],note:"internal link redirects"})});
delete res.links;
fs.writeFileSync(outFile,JSON.stringify(res,null,1));
console.log("sitemap",res.sitemap.length,"old",res.old.length,"links checked",linkTargets.length);
