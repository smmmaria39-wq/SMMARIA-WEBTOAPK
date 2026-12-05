import {auth} from "./auth.js";
import {renderDashboard} from "./modules/overview.js";
import {renderAdmin} from "./admin/dashboard.js";
import {renderLanding} from "./modules/landing.js";
import {renderAuthPage} from "./modules/auth-pages.js";
export function route(app){
 const page=location.pathname.split("/").pop()||"index.html";
 if(page==="login.html"||page==="register.html") return renderAuthPage(app,page);
 if(page==="dashboard.html"){if(!auth.user())location.href="login.html";else renderDashboard(app);}
 else if(page==="admin.html"){if(!auth.user())location.href="login.html";else if(!auth.isAdmin()){app.innerHTML='<main class="auth-shell"><section class="auth-card"><h2>Admin access required</h2><p>This account does not have administrator privileges.</p><a class="btn btn-primary" href="dashboard.html">Go to workspace</a></section></main>';}else renderAdmin(app);}
 else renderLanding(app);
}
