import {db} from "./firebase.js";
import {collection,doc,getDocs,getDoc,query,where,onSnapshot} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {central,plus} from "./automation-config.js";
import {validMonth,validDate,weekday,rosterRows,responsibilityRows,calendarRows,monthMove} from "./church-workflows.js";

const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dayLabel=d=>new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",timeZone:"UTC"});
const fullDayLabel=d=>new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"});
const map=async(...path)=>new Map((await getDocs(collection(db,...path))).docs.map(d=>[d.id,d.data()]));
const monthDays=month=>new Date(Date.UTC(Number(month.slice(0,4)),Number(month.slice(5,7)),0)).getUTCDate();
const isoDay=(month,day)=>month+"-"+String(day).padStart(2,"0");

export async function loadRoster(date){if(!validDate(date)||![0,3].includes(weekday(date)))throw Error("Choose a Sunday or Wednesday.");const [t,r,w]=await Promise.all([map("sundayTemplate"),map("sundayRoles"),map("sundayWeeks",date,"roles")]);return rosterRows(t,r,w,date);}

export function mountResponsibilities(root,user,profile,options={}){
 if(!root||!user||profile?.status!=="approved")return ()=>{};
 let disposed=false,generation=0;const stops=[];let busy=false;
 const refresh=async()=>{const marker=++generation;busy=true;if(!options.compact)root.innerHTML='<p class="muted">Loading upcoming assignments…</p>';try{const from=central().date,to=plus(from,34),dates=[];for(let d=from;d<=to;d=plus(d,1))if([0,3].includes(weekday(d)))dates.push(d);const months=[...new Set(dates.map(d=>d.slice(0,7)))];const [t,r,weekDocs,nurseryDocs]=await Promise.all([map("sundayTemplate"),map("sundayRoles"),Promise.all(dates.map(async d=>[d,await map("sundayWeeks",d,"roles")])),Promise.all(months.map(async m=>[m,(await getDoc(doc(db,"nurseryMonths",m))).data()||{}]))]);if(disposed||marker!==generation||!root.isConnected)return;const rows=responsibilityRows(user.uid,t,r,new Map(weekDocs),new Map(nurseryDocs),from,to);
 if(options.dashboard){root.innerHTML='<section class="card my-dashboard-section"><div class="my-section-heading"><h2>My Schedule</h2><a href="#serve?section=mine">View all ›</a></div>'+(rows.length?rows.slice(0,4).map(r=>'<a class="workflow-row" href="#'+esc(r.route)+'"><span><strong>'+esc(r.label)+'</strong><small>'+esc(dayLabel(r.date))+' · '+esc(r.status)+'</small></span><span aria-hidden="true">›</span></a>').join(""):'<p class="section-note">No upcoming assignments.</p>')+'<a class="my-back" href="#calendar">Church calendar ›</a></section>';return;}
 if(options.compact){root.innerHTML=rows.length?'<section class="card home-responsibilities"><h2>Your Upcoming Responsibilities</h2>'+rows.slice(0,3).map(r=>'<a class="workflow-row" href="#'+esc(r.route)+'"><span><strong>'+esc(r.label)+'</strong><small>'+esc(dayLabel(r.date))+' · '+esc(r.status)+'</small></span><span aria-hidden="true">›</span></a>').join("")+'<a class="home-responsibilities-all" href="#serve?section=mine">View all responsibilities ›</a></section>':"";return;}
 root.innerHTML='<section class="card workflow-list"><h2>My Responsibilities</h2><p class="section-note">Your worship, nursery and Children’s Church assignments for the next five weeks.</p>'+(rows.length?rows.map(r=>'<a class="workflow-row" href="#'+esc(r.route)+'"><span><strong>'+esc(r.label)+'</strong><small>'+esc(dayLabel(r.date))+' · '+esc(r.status)+'</small></span><span aria-hidden="true">›</span></a>').join(""):'<p>No upcoming assignments found.</p>')+'<button type="button" class="button outline" data-refresh-schedule>Refresh assignments</button></section>';
 }catch(e){if(!disposed&&marker===generation)root.innerHTML=options.compact?'<section class="card"><p class="section-note">Unable to load your upcoming responsibilities.</p><a href="#serve?section=mine">View responsibilities ›</a></section>':'<p class="error">Unable to load your schedule. Check your connection.</p><button type="button" data-refresh-schedule>Try again</button>';}finally{busy=false;}};
 const click=e=>{if(e.target.closest("[data-refresh-schedule]")&&!busy)refresh();};root.addEventListener("click",click);refresh();return ()=>{disposed=true;generation++;root.removeEventListener("click",click);stops.forEach(s=>s());};
}

function calendarGrid(month,rows,selected){
 const first=new Date(month+"-01T12:00:00Z"),offset=first.getUTCDay(),days=monthDays(month),cells=[];
 for(let i=0;i<offset;i++)cells.push('<div class="calendar-day calendar-day-empty" aria-hidden="true"></div>');
 for(let day=1;day<=days;day++){
  const date=isoDay(month,day),items=rows.filter(row=>row.date===date),active=date===selected;
  const dots=items.slice(0,3).map((_,i)=>'<span class="calendar-dot calendar-dot-'+i+'" aria-hidden="true"></span>').join("");
  cells.push('<button type="button" class="calendar-day'+(items.length?" has-items":"")+(active?" is-selected":"")+'" data-cal-date="'+date+'" aria-label="'+esc(fullDayLabel(date)+(items.length?", "+items.length+" items":""))+'" aria-pressed="'+String(active)+'"><span class="calendar-day-number">'+day+'</span>'+(items.length?'<span class="calendar-day-dots">'+dots+'</span><span class="calendar-day-count">'+items.length+'</span>':"")+'</button>');
 }
 while(cells.length%7)cells.push('<div class="calendar-day calendar-day-empty" aria-hidden="true"></div>');
 return '<div class="calendar-weekdays" aria-hidden="true">'+["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(day=>'<span>'+day+'</span>').join("")+'</div><div class="calendar-grid" role="grid" aria-label="'+esc(new Date(month+"-01T12:00:00Z").toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"}))+'">'+cells.join("")+'</div>';
}

function dayDetails(selected,rows){
 const items=rows.filter(row=>row.date===selected);
 return '<section class="calendar-day-details" aria-live="polite"><div class="calendar-detail-heading"><div><span class="eyebrow">Selected day</span><h3>'+esc(fullDayLabel(selected))+'</h3></div><span class="calendar-detail-count">'+(items.length?items.length+" item"+(items.length===1?"":"s"):"Nothing scheduled")+'</span></div>'+(items.length?'<div class="calendar-detail-list">'+items.map(row=>'<article class="calendar-detail-item"><span class="calendar-detail-marker" aria-hidden="true"></span><div><strong>'+esc(row.title)+'</strong><small>'+esc(row.detail||"")+'</small>'+(row.description?'<p>'+esc(row.description)+'</p>':"")+(row.route?'<a href="#'+esc(row.route)+'">Open details ›</a>':"")+'</div></article>').join("")+'</div>':'<p class="section-note">A quiet day at Providence. Use the arrows to explore another date.</p>')+'</section>';
}

export function mountChurchCalendar(root,user,profile){
 if(!root)return ()=>{};
 let disposed=false,events=[],bulletin=null,errors=new Set(),loaded=new Set();
 const approved=!!user&&profile?.status==="approved",requested=new URLSearchParams(location.hash.split("?")[1]||"").get("month");
 let month=validMonth(requested)?requested:central().date.slice(0,7),selected=month===central().date.slice(0,7)?central().date:month+"-01";
 const stops=[];
 function draw(){
  if(disposed||!root.isConnected)return;
  const rows=calendarRows(month,events,bulletin,approved),title=new Date(month+"-01T12:00:00Z").toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"});
  if(selected.slice(0,7)!==month)selected=month+"-01";
  root.innerHTML='<div class="page-intro calendar-intro"><span class="eyebrow">Plan your week</span><h1>Calendar</h1><p>See the month at a glance, then tap a day for the details.</p></div><section class="card calendar-shell"><div class="calendar-toolbar"><button type="button" class="calendar-nav-button" data-cal-move="-1" aria-label="Previous month">‹</button><div class="calendar-toolbar-title"><h2>'+esc(title)+'</h2><button type="button" class="calendar-today" data-cal-today>Today</button></div><button type="button" class="calendar-nav-button" data-cal-move="1" aria-label="Next month">›</button></div><div class="calendar-legend"><span><i class="calendar-legend-dot event-dot"></i>Events</span><span><i class="calendar-legend-dot worship-dot"></i>Worship &amp; service</span></div>'+(errors.size?'<p class="error">Some calendar records could not be loaded.</p>':loaded.size<2?'<p class="muted">Loading church events…</p>':"")+calendarGrid(month,rows,selected)+dayDetails(selected,rows)+'</section><a class="calendar-website-link" href="https://www.providence.center/" target="_blank" rel="noopener noreferrer">Church website · service information ↗</a>';
 }
 const click=e=>{const dateButton=e.target.closest("[data-cal-date]"),move=e.target.closest("[data-cal-move]"),today=e.target.closest("[data-cal-today]");if(dateButton){selected=dateButton.dataset.calDate;draw();return;}if(today){month=central().date.slice(0,7);selected=central().date;draw();return;}if(move){month=monthMove(month,Number(move.dataset.calMove));selected=month+"-01";draw();}};
 root.addEventListener("click",click);
 stops.push(onSnapshot(query(collection(db,"events"),where("active","==",true)),s=>{events=s.docs.map(d=>d.data());loaded.add("events");errors.delete("events");draw();},()=>{errors.add("events");draw();}));
 stops.push(onSnapshot(query(collection(db,"churchBulletins"),where("published","==",true)),s=>{bulletin=s.docs.find(d=>d.id==="current")?.data()||null;loaded.add("bulletin");errors.delete("bulletin");draw();},()=>{errors.add("bulletin");draw();}));
 draw();
 return ()=>{disposed=true;root.removeEventListener("click",click);stops.forEach(s=>s());};
}
