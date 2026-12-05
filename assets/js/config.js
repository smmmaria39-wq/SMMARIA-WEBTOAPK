export const CONFIG = Object.freeze({
  APP_NAME: "SMMARIA WEB2APK",
  API_BASE_URL: (window.SMMARIA_API_BASE_URL || localStorage.getItem("sw2a_api_base") || "").replace(/\/$/, ""),
  DEMO_MODE: !((window.SMMARIA_API_BASE_URL || localStorage.getItem("sw2a_api_base") || "").trim()),
  TOKEN_KEY: "sw2a_access_token",
  USER_KEY: "sw2a_user",
  PROJECTS_KEY: "sw2a_projects",
  BUILDS_KEY: "sw2a_builds"
});
export const ENDPOINTS = {
  login: "/api/v1/auth/login", register: "/api/v1/auth/register", me: "/api/v1/auth/me",
  projects: "/api/v1/projects", builds: "/api/v1/builds", plans: "/api/v1/billing/plans",
  adminOverview: "/api/v1/admin/overview", adminUsers: "/api/v1/admin/users",
  adminBuilds: "/api/v1/admin/builds", adminSettings: "/api/v1/admin/settings"
};
