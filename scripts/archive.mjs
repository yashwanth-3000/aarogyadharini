// Public retention is evaluated at build time; source PDFs are never deleted here.
export function archiveWindow(asOf, months=6) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(asOf) || new Date(`${asOf}T00:00:00Z`).toISOString().slice(0,10)!==asOf) throw new Error('BUILD_DATE must be a valid YYYY-MM-DD date');
  const [year,month,day]=asOf.split('-').map(Number);
  const first=new Date(Date.UTC(year,month-1-months,1));
  const lastDay=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
  first.setUTCDate(Math.min(day,lastDay));
  return {asOf,cutoff:first.toISOString().slice(0,10),months};
}
export function activeIssues(issues,window) {
  return issues.filter(issue=>issue.published>=window.cutoff && issue.published<=window.asOf).sort((a,b)=>b.published.localeCompare(a.published));
}
