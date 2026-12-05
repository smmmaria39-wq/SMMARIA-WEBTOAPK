import {escapeHTML} from "./utils/helpers.js";
export function brand(compact=false){return `<a class="brand" href="index.html"><span class="brand-mark">A</span><span class="brand-name">SMMARIA <b>WEB2APK</b></span></a>`;}
export function button(label,action,kind="primary",attrs=""){return `<button class="btn btn-${kind}" data-action="${action}" ${attrs}>${label}</button>`;}
export function emptyState(title,description,actionLabel="",action=""){return `<div class="empty-state"><div class="empty-icon">◇</div><h3>${escapeHTML(title)}</h3><p>${escapeHTML(description)}</p>${actionLabel?button(actionLabel,action):""}</div>`;}
export function field(label,name,value="",type="text",hint=""){return `<label class="field"><span>${label}</span><input name="${name}" type="${type}" value="${escapeHTML(value)}" ${hint?`placeholder="${escapeHTML(hint)}"`:""}></label>`;}
export function statusPill(status){return `<span class="status status-${String(status).toLowerCase()}">${escapeHTML(status)}</span>`;}
