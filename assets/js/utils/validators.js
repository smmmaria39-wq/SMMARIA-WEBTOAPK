export function validateURL(value) {
  try { const u=new URL(value); return ["http:","https:"].includes(u.protocol) && !!u.hostname; } catch { return false; }
}
export function validatePackageId(value) { return /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/.test(value); }
export function validateProject(form) {
  const errors={};
  if (!form.name?.trim()) errors.name="Enter an application name.";
  if (!validatePackageId(form.packageId || "")) errors.packageId="Use a valid ID, e.g. com.example.myapp.";
  if (form.sourceType==="url" && !validateURL(form.websiteUrl || "")) errors.websiteUrl="Enter a valid website URL.";
  if (form.sourceType==="zip" && !form.zipName) errors.zipFile="Choose an HTML ZIP archive.";
  return errors;
}
