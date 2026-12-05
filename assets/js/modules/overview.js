import {auth} from "../auth.js";
import {storage} from "../utils/storage.js";
import {CONFIG} from "../config.js";
import {escapeHTML} from "../utils/helpers.js";
import {renderApplications} from "./applications.js";
import {renderConverter} from "./converter.js";
import {renderAppInformation} from "./app-information.js";
import {renderAppearance} from "./appearance.js";
import {renderNavigation} from "./navigation.js";
import {renderWebviewSettings} from "./webview-settings.js";
import {renderNativeFeatures} from "./native-features.js";
import {renderIntegrations} from "./integrations.js";
import {renderNotifications} from "./notifications.js";
import {renderMonetization} from "./monetization.js";
import {renderSecurity} from "./security.js";
import {renderBuilds} from "./builds.js";
import {renderPublishing} from "./publishing.js";
import {renderTeams} from "./teams.js";
import {renderBilling} from "./billing.js";
import {renderAccount} from "./account.js";
const views={overview:renderOverview,applications:renderApplications,converter:renderConverter,information:renderAppInformation,appearance:renderAppearance,navigation:renderNavigation,webview:renderWebviewSettings,native:renderNativeFeatures,integrations:renderIntegrations,notifications:renderNotifications,monetization:renderMonetization,security:renderSecurity,builds:renderBuilds,publishing:renderPublishing,teams:renderTeams,billing:renderBilling,account:renderAccount};
let active="overview";
export function renderDashboard(root){
 const user=auth.user();
 root.innerHTML=`<div class="app-shell"><aside class="sidebar" id="sidebar"><div class="sidebar-brand">${brand()}</div><div class="workspace-label">WORKSPACE</div><nav class="side-nav">${nav("overview","▦","Overview")}${nav("applications","▣","My applications")}${nav("converter","＋","Create application")}<div class="nav-divider"></div><div class="workspace-label">APP CONFIGURATION</div>${nav("information","◈","App information")}${nav("appearance","◐","Appearance & splash")}${nav("navigation","☷","Navigation builder")}${nav("webview","▤","WebView settings")}${nav("native","⌘","Native features")}${nav("security","◇","Security & permissions")}<div class="nav-divider"></div><div class="workspace-label">GROW & RELEASE</div>${nav("integrations","⌘","Integrations")}${nav("notifications","♧","Push notifications")}${nav("monetization","＄","Monetization")}${nav("builds","⇧","Build history")}${nav("publishing","↗","Publishing center")}<div class="nav-divider"></div>${nav("teams","♙","Team members")}${nav("billing","▤","Plans & billing")}${nav("account","⚙","Account settings")}</nav><button class="sidebar-logout" id="logout">↪ Sign out</button></aside><main class="main-area"><header class="app-topbar"><button class="icon-button" id="sidebar-toggle">☰</button><div class="breadcrumb">Workspace <span>/</span> <b id="crumb">Overview</b></div><div class="topbar-right"><span class="mode-label">${CONFIG.DEMO_MODE?"Local demo mode":"Connected API"}</span><span class="avatar">${escapeHTML((user?.name||"U").slice(0,1).toUpperCase())}</span><span class="user-name">${escapeHTML(user?.name||"User")}</span></div></header><section class="view-container" id="view-container"></section></main></div>`;
 root.querySelector("#logout").addEventListener("click",()=>auth.logout());
 root.querySelector("#sidebar-toggle").addEventListener("click",()=>root.querySelector("#sidebar").classList.toggle("sidebar-open"));
 root.querySelectorAll("[data-view]").forEach(el=>el.addEventListener("click",()=>show(el.dataset.view,root)));
 document.addEventListener("sw2a:navigate",e=>show(e.detail.id,root));
 show(location.hash.slice(1)||"overview",root);
}
function nav(id,icon,label){return `<button class="side-link" data-view="${id}"><span class="side-icon">${icon}</span>${label}</button>`;}
function show(id,root){active=views[id]?id:"overview";root.querySelectorAll("[data-view]").forEach(el=>el.classList.toggle("active",el.dataset.view===active));root.querySelector("#crumb").textContent=active==="overview"?"Overview":active[0].toUpperCase()+active.slice(1);views[active](root.querySelector("#view-container"));}
function renderOverview(el){
 const projects=storage.projects(),builds=storage.builds();
 el.innerHTML=`<div class="page-heading"><div><span class="eyebrow">YOUR WORKSPACE</span><h1>Overview</h1><p>Manage your apps, configurations and Android builds.</p></div><button class="btn btn-primary" data-go="converter">＋ Create application</button></div><div class="stats-grid">${stat("Applications",projects.length,"▣")}${stat("Build requests",builds.length,"⇧")}${stat("Completed builds",builds.filter(b=>b.status==="Completed").length,"✓")}${stat("Available projects","Unlimited workspace","◇")}</div><div class="content-grid"><section class="panel panel-wide"><div class="panel-heading"><div><h2>Your applications</h2><p>Recently created app projects</p></div><button class="text-button" data-go="applications">View all →</button></div>${projects.length?`<div class="table-wrap"><table><thead><tr><th>Application</th><th>Source</th><th>Updated</th><th>Action</th></tr></thead><tbody>${projects.slice(0,5).map(p=>`<tr><td><b>${esc(p.name)}</b><small>${esc(p.packageId)}</small></td><td>${esc(p.sourceType.toUpperCase())}</td><td>${new Date(p.updatedAt).toLocaleDateString()}</td><td><button class="btn btn-outline btn-xs" data-edit="${p.id}">Configure</button></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty-state compact"><div class="empty-icon">▣</div><h3>No applications yet</h3><p>Create your first app from a website URL or HTML ZIP.</p><button class="btn btn-primary" data-go="converter">Create application</button></div>`}</section><section class="panel"><div class="panel-heading"><div><h2>Build activity</h2><p>Latest build requests</p></div></div>${builds.length?builds.slice(0,4).map(b=>`<div class="activity-row"><span class="activity-dot"></span><div><b>${esc(b.projectName)}</b><small>${esc(b.status)} · ${new Date(b.createdAt).toLocaleDateString()}</small></div></div>`).join(""):`<div class="empty-state compact"><p>Your build activity will appear here.</p></div>`}</section></div><div class="notice-card"><div><b>Build engine connection</b><p>${CONFIG.DEMO_MODE?"You are viewing the frontend in local demo mode. Connect the backend to submit real Android builds.":"Your API URL is configured. Backend endpoints must be available for live build operations."}</p></div><button class="btn btn-outline btn-small" data-go="account">Connection settings</button></div>`;
 el.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>document.dispatchEvent(new CustomEvent("sw2a:navigate",{detail:{id:b.dataset.go}})));
 el.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{localStorage.setItem("sw2a_selected_project",b.dataset.edit);document.dispatchEvent(new CustomEvent("sw2a:navigate",{detail:{id:"information"}}));});
}
function stat(label,value,icon){return `<article class="stat-card"><span class="stat-icon">${icon}</span><div><small>${label}</small><strong>${value}</strong></div></article>`;}
function esc(v){return escapeHTML(v);}
