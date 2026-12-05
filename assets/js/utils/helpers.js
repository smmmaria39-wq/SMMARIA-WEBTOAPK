export const $ = (s, root=document) => root.querySelector(s);
export const $$ = (s, root=document) => [...root.querySelectorAll(s)];
export const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const slug = value => String(value || "").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const money = value => new Intl.NumberFormat(undefined,{style:"currency",currency:"USD",maximumFractionDigits:2}).format(Number(value)||0);
export const dateLabel = value => value ? new Date(value).toLocaleString() : "—";
export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`);
export function notify(message, type="info") {
  let host = $("#toast-host");
  if (!host) { host=document.createElement("div"); host.id="toast-host"; host.className="toast-host"; document.body.append(host); }
  const el=document.createElement("div"); el.className=`toast toast-${type}`; el.textContent=message; host.append(el);
  setTimeout(()=>el.remove(),4200);
}
export function setTitle(title) { document.title = `${title} — SMMARIA WEB2APK`; }
export function downloadText(filename, content, type="text/plain") {
  const blob=new Blob([content],{type}); const url=URL.createObjectURL(blob); const a=document.createElement("a");
  a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
}
