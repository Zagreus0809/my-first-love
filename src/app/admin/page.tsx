"use client";
import { useEffect, useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, ImagePlus, Save, Eye } from "lucide-react";

type Memory = { date: string; title: string; description: string; photo: { src: string; alt: string } };
type Content = {
 recipientName:string; senderName:string; relationshipStartDate:string; introLine:string;
 letterGreeting:string; letterParagraphs:string[]; letterSignoff:string; timeline:Memory[]; displayText:Record<string,string>;
};
const emptyMemory = ():Memory => ({date:"A special day",title:"A new memory",description:"Write what made this moment special.",photo:{src:"",alt:"A memory photo"}});
export default function AdminPage() {
 const [data,setData]=useState<Content|null>(null);
 const [password,setPassword]=useState("");
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [files,setFiles]=useState<Record<string,string>>({});
 useEffect(()=>{fetch("/content/site-content.json").then(r=>r.json()).then(setData).catch(()=>setMessage("Could not load the website content."));},[]);
 if(!data) return <main className="min-h-screen paper-bg p-6 text-center">Loading your editor…</main>;
 const set=(key:keyof Content,value:any)=>setData({...data,[key]:value});
 const updateMemory=(i:number,key:string,value:string)=>setData({...data,timeline:data.timeline.map((m,n)=>n===i?({...m,[key]:value}):m)});
 const move=(i:number,dir:number)=>{const arr=[...data.timeline];const j=i+dir;if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];set("timeline",arr);};
 const upload=async(i:number,file?:File)=>{if(!file)return;const reader=new FileReader();reader.onload=()=>{const src=String(reader.result);setData(d=>d?({...d,timeline:d.timeline.map((m,n)=>n===i?({...m,photo:{...m.photo,src}}):m)}):d);setFiles(f=>({...f,[String(i)]:src}));};reader.readAsDataURL(file);};
 const publish=async()=>{setBusy(true);setMessage("");try{const res=await fetch("/api/publish",{method:"POST",headers:{"Content-Type":"application/json","x-admin-password":password},body:JSON.stringify({content:data})});const result=await res.json();if(!res.ok)throw new Error(result.error||"Publish failed");setMessage("Published! Vercel will deploy your updated website in about a minute.");setFiles({});}catch(e){setMessage(e instanceof Error?e.message:"Something went wrong.");}finally{setBusy(false);}};
 const inputClass="w-full rounded-xl border border-[#d9c7aa] bg-white/80 px-3 py-3 text-sm text-[#49382f] outline-none focus:border-[#a9575d]";
 const labelClass="mb-1 block text-xs uppercase tracking-wider text-[#8b7665]";
 return <main className="paper-bg min-h-screen px-4 py-8 sm:px-8">
  <div className="mx-auto max-w-3xl">
   <header className="mb-8 text-center"><p className="eyebrow">Your private workspace</p><h1 className="serif mt-2 text-4xl text-[#49382f]">My First Love Editor</h1><p className="mt-3 text-sm text-[#8b7665]">Edit your words and memories, then publish them to your website.</p><a href="/" target="_blank" className="mt-4 inline-flex items-center gap-2 text-sm text-[#a9575d]"><Eye size={16}/> Preview website</a></header>
   <section className="mb-6 rounded-2xl border border-[#dfcdb4] bg-[#fffaf0] p-5 shadow-sm">
    <h2 className="serif mb-4 text-2xl">Envelope &amp; introduction</h2>
    <div className="grid gap-4 sm:grid-cols-2">
     <label><span className={labelClass}>Recipient name</span><input className={inputClass} value={data.recipientName} onChange={e=>set("recipientName",e.target.value)}/></label>
     <label><span className={labelClass}>Your signature name</span><input className={inputClass} value={data.senderName} onChange={e=>set("senderName",e.target.value)}/></label>
     <label><span className={labelClass}>Counting start date</span><input type="date" className={inputClass} value={data.relationshipStartDate} onChange={e=>set("relationshipStartDate",e.target.value)}/></label>
     <label><span className={labelClass}>Envelope / home intro line</span><input className={inputClass} value={data.introLine} onChange={e=>set("introLine",e.target.value)}/></label>
    </div>
   </section>
   <section className="mb-6 rounded-2xl border border-[#dfcdb4] bg-[#fffaf0] p-5 shadow-sm">
    <h2 className="serif mb-4 text-2xl">Other website text</h2>
    <p className="mb-4 text-xs text-[#8b7665]">Customize the headings, hints, and closing lines shown throughout the website.</p>
    <div className="grid gap-4 sm:grid-cols-2">
     {Object.entries(data.displayText || {}).map(([key,value])=><label key={key}><span className={labelClass}>{key.replace(/([A-Z])/g," $1")}</span><input className={inputClass} value={value} onChange={e=>setData({...data,displayText:{...data.displayText,[key]:e.target.value}})}/></label>)}
    </div>
   </section>
   <section className="mb-6 rounded-2xl border border-[#dfcdb4] bg-[#fffaf0] p-5 shadow-sm">
    <h2 className="serif mb-4 text-2xl">Your love letter</h2>
    <label className="mb-4 block"><span className={labelClass}>Greeting</span><input className={inputClass} value={data.letterGreeting} onChange={e=>set("letterGreeting",e.target.value)}/></label>
    {data.letterParagraphs.map((p,i)=><label className="mb-3 block" key={i}><span className={labelClass}>Paragraph {i+1}</span><textarea rows={4} className={inputClass} value={p} onChange={e=>set("letterParagraphs",data.letterParagraphs.map((v,n)=>n===i?e.target.value:v))}/><button className="mt-1 text-xs text-[#a9575d]" onClick={()=>set("letterParagraphs",data.letterParagraphs.filter((_,n)=>n!==i))}>Remove paragraph</button></label>)}
    <button className="mb-4 text-sm text-[#a9575d]" onClick={()=>set("letterParagraphs",[...data.letterParagraphs,""])}><Plus size={15} className="mr-1 inline"/> Add paragraph</button>
    <label className="block"><span className={labelClass}>Sign-off</span><input className={inputClass} value={data.letterSignoff} onChange={e=>set("letterSignoff",e.target.value)}/></label>
   </section>
   <section className="mb-6 rounded-2xl border border-[#dfcdb4] bg-[#fffaf0] p-5 shadow-sm">
    <div className="mb-4 flex items-center justify-between"><h2 className="serif text-2xl">The story so far</h2><button onClick={()=>set("timeline",[...data.timeline,emptyMemory()])} className="rounded-full bg-[#a9575d] px-3 py-2 text-xs text-white"><Plus size={14} className="mr-1 inline"/> Add story</button></div>
    {data.timeline.map((m,i)=><article key={i} className="mb-5 rounded-xl border border-[#e6d8c5] bg-white/60 p-4">
     <div className="mb-3 flex items-center justify-between"><strong className="text-sm text-[#a9575d]">Memory {i+1}</strong><div className="flex gap-3"><button aria-label="Move up" onClick={()=>move(i,-1)}><ArrowUp size={17}/></button><button aria-label="Move down" onClick={()=>move(i,1)}><ArrowDown size={17}/></button><button aria-label="Delete" onClick={()=>set("timeline",data.timeline.filter((_,n)=>n!==i))}><Trash2 size={17} className="text-red-600"/></button></div></div>
     <label className="mb-3 block"><span className={labelClass}>Date / chapter label</span><input className={inputClass} value={m.date} onChange={e=>updateMemory(i,"date",e.target.value)}/></label>
     <label className="mb-3 block"><span className={labelClass}>Story title</span><input className={inputClass} value={m.title} onChange={e=>updateMemory(i,"title",e.target.value)}/></label>
     <label className="mb-3 block"><span className={labelClass}>Story text</span><textarea rows={3} className={inputClass} value={m.description} onChange={e=>updateMemory(i,"description",e.target.value)}/></label>
     <label className="mb-3 block"><span className={labelClass}>Photo URL (optional if uploading)</span><input className={inputClass} value={m.photo.src.startsWith("data:")?"Uploaded photo":m.photo.src} onChange={e=>setData({...data,timeline:data.timeline.map((x,n)=>n===i?({...x,photo:{...x.photo,src:e.target.value}}):x)})}/></label>
     <label className="mb-3 block"><span className={labelClass}>Photo description (alt text)</span><input className={inputClass} value={m.photo.alt} onChange={e=>setData({...data,timeline:data.timeline.map((x,n)=>n===i?({...x,photo:{...x.photo,alt:e.target.value}}):x)})}/></label>
     <label className="flex cursor-pointer items-center gap-2 text-sm text-[#a9575d]"><ImagePlus size={18}/> Upload photo from phone<input type="file" accept="image/*" className="hidden" onChange={e=>upload(i,e.target.files?.[0])}/></label>
     {m.photo.src && <img src={m.photo.src} alt="" className="mt-3 max-h-48 w-full rounded-xl object-cover"/>}
    </article>)}
   </section>
   <section className="rounded-2xl border border-[#dfcdb4] bg-[#fffaf0] p-5 shadow-sm">
    <h2 className="serif mb-2 text-2xl">Publish your changes</h2><p className="mb-4 text-sm leading-6 text-[#8b7665]">Enter your private editor password. Publishing saves your changes to GitHub; Vercel then rebuilds the live site.</p>
    <label className="mb-3 block"><span className={labelClass}>Editor password</span><input type="password" autoComplete="current-password" className={inputClass} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your private admin password"/></label>
    <button disabled={busy||!password} onClick={publish} className="w-full rounded-full bg-[#a9575d] px-5 py-4 text-sm font-semibold text-white disabled:opacity-50"><Save size={17} className="mr-2 inline"/>{busy?"Publishing…":"Publish changes"}</button>
    {message&&<p className="mt-4 rounded-xl bg-[#f4eadb] p-3 text-sm text-[#665448]">{message}</p>}
   </section>
   <p className="mt-6 text-center text-xs text-[#9c8876]">Keep the editor link private. ♡</p>
  </div>
 </main>;
}
