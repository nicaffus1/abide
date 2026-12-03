import {db} from "./firebase.js";
import {doc,getDoc,setDoc,deleteDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

let root=null,user=null,profile=null,bound=false,pending=new Set();

function setLabel(button,registered){
 if(!button?.isConnected)return;
 button.dataset.registered=registered?"true":"false";
 button.textContent=registered?"Cancel RSVP":"RSVP";
 button.setAttribute("aria-pressed",String(registered));
 button.disabled=false;
}

async function sync(){
 if(!root||!user||profile?.status!=="approved")return;
 for(const button of root.querySelectorAll("[data-rsvp-event]")){
  if(button.dataset.registrationLoaded||pending.has(button))continue;
  button.dataset.registrationLoaded="true";
  button.disabled=true;
  try{
   const snap=await getDoc(doc(db,"events",button.dataset.rsvpEvent,"registrations",user.uid));
   setLabel(button,snap.exists()&&snap.data().attending===true);
  }catch{
   if(button.isConnected){button.textContent="RSVP unavailable";button.disabled=true;}
  }
 }
}

async function toggle(button){
 if(!user||profile?.status!=="approved"||pending.has(button))return;
 const eventId=button.dataset.rsvpEvent;if(!eventId)return;
 pending.add(button);button.disabled=true;
 try{
  const path=doc(db,"events",eventId,"registrations",user.uid);
  if(button.dataset.registered==="true")await deleteDoc(path);
  else await setDoc(path,{
   displayName:String(profile?.displayName||user.displayName||"Member").trim(),
   attending:true,createdAt:serverTimestamp(),updatedAt:serverTimestamp()
  },{merge:true});
  setLabel(button,button.dataset.registered!=="true");
 }catch{
  if(button.isConnected){button.textContent="Try again";button.disabled=false;}
 }finally{pending.delete(button);}
}

function click(event){
 const button=event.target.closest("[data-rsvp-event]");
 if(button)toggle(button);
}

export function mountEventRegistrations(container,currentUser,currentProfile){
 unmountEventRegistrations();
 root=container;user=currentUser;profile=currentProfile;
 if(!root||!user||profile?.status!=="approved")return;
 root.addEventListener("click",click);bound=true;sync();
}

export function syncEventRegistrations(){sync();}

export function unmountEventRegistrations(){
 if(root&&bound)root.removeEventListener("click",click);
 root=null;user=null;profile=null;bound=false;pending=new Set();
}
