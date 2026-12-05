import {CONFIG,ENDPOINTS} from "./config.js";
import {api} from "./api.js";
import {storage} from "./utils/storage.js";
export const auth = {
  user(){ return storage.get(CONFIG.USER_KEY,null); },
  token(){ return localStorage.getItem(CONFIG.TOKEN_KEY); },
  async login(email,password){
    if(CONFIG.DEMO_MODE){ const user={id:"demo-user",name:email.split("@")[0]||"Demo User",email,role:"user"}; this.persist("demo-token",user); return user; }
    const result=await api(ENDPOINTS.login,{method:"POST",body:JSON.stringify({email,password})});
    this.persist(result.token||result.accessToken,result.user||result.data?.user); return this.user();
  },
  async register(name,email,password){
    if(CONFIG.DEMO_MODE){const user={id:"demo-user",name,email,role:"user"};this.persist("demo-token",user);return user;}
    const result=await api(ENDPOINTS.register,{method:"POST",body:JSON.stringify({name,email,password})});
    this.persist(result.token||result.accessToken,result.user||result.data?.user);return this.user();
  },
  persist(token,user){if(token)localStorage.setItem(CONFIG.TOKEN_KEY,token);if(user)storage.set(CONFIG.USER_KEY,user);},
  logout(){localStorage.removeItem(CONFIG.TOKEN_KEY);storage.remove(CONFIG.USER_KEY);location.href="index.html";},
  isAdmin(){return this.user()?.role==="admin";}
};
