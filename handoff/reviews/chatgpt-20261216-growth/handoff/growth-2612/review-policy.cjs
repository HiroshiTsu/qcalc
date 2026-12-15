// Pure proposed policy, not wired to production. No additional app dependency.
const DAY=86400000;
function why(s, now, ui) {
  if (!ui.play || !ui.foreground || ui.busy || ui.modal || !ui.successCurrent || ui.errorCurrent) return 'context';
  if (!Number.isFinite(s.installed) || now-s.installed<2*DAY) return 'age';
  if (new Set(s.activeDays||[]).size<2 || (s.good||0)<3) return 'usage';
  const attempts=(s.asked||[]).filter(t=>Number.isFinite(t)&&now-t<365*DAY);
  if (attempts.some(t=>now<t || now-t<30*DAY)) return 'cooldown';
  if(attempts.length>=3) return 'year';
  return '';
}
// Serialize requests. Persist the attempt BEFORE asking native, fail closed on write failure.
// The callback is NOT a signal that the dialog appeared or a rating was submitted.
function tryAsk(s,now,ui,persist,ask) {
  if(why(s,now,ui))return false;
  const next={...s,asked:[...(s.asked||[]).filter(t=>now-t<365*DAY),now]};
  if(persist(next)!==true)return false;
  Object.assign(s,next);
  try{ask()}catch(_){/* No retry or visible error. */}
  return true;
}
module.exports={why,tryAsk,DAY};
