import {CONFIG} from "./config.js";
export class APIError extends Error { constructor(message,status=0,data=null){super(message);this.status=status;this.data=data;} }
export async function api(path, options={}) {
  if (!CONFIG.API_BASE_URL) throw new APIError("Backend is not connected. Configure the API URL in Settings to use live services.");
  const token=localStorage.getItem(CONFIG.TOKEN_KEY);
  const headers={...(options.body instanceof FormData?{}:{"Content-Type":"application/json"}),...(token?{Authorization:`Bearer ${token}`} : {}),...(options.headers||{})};
  const response=await fetch(`${CONFIG.API_BASE_URL}${path}`,{...options,headers});
  const type=response.headers.get("content-type")||"";
  const data=type.includes("application/json")?await response.json():await response.text();
  if(!response.ok) throw new APIError(data?.message||data?.error||`Request failed (${response.status})`,response.status,data);
  return data;
}
export const apiStatus = () => ({connected:!!CONFIG.API_BASE_URL,baseURL:CONFIG.API_BASE_URL||""});
