import {route} from "./router.js";
const styles=["base","layout","components","dashboard","builder","customization","integrations","admin","responsive"];
for(const name of styles){const link=document.createElement("link");link.rel="stylesheet";link.href=`assets/css/${name}.css`;document.head.append(link);}
const app=document.querySelector("#app");
route(app);
window.addEventListener("popstate",()=>route(app));
document.addEventListener("click",event=>{
 const nav=event.target.closest("[data-nav]");
 if(nav){event.preventDefault();const id=nav.dataset.nav;history.pushState({}, "", `#${id}`);document.dispatchEvent(new CustomEvent("sw2a:navigate",{detail:{id}}));}
});
