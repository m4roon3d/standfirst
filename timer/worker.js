/* Starts "Collect and publish" on GitHub every five minutes, because GitHub's own timer can be hours late on a young repo.
   It does nothing when a run has only just published, so the two timers never double up. */
const REPO='m4roon3d/standfirst',SITE='https://m4roon3d.github.io/standfirst/';
export async function nudge(env,get=fetch,now=Date.now()){
  const last=await get(SITE+'data/now.json?'+now).then(r=>r.json()).then(d=>d.updated,()=>0);
  if(now-last<3*6e4)return'just published';
  const r=await get(`https://api.github.com/repos/${REPO}/actions/workflows/publish.yml/dispatches`,{method:'POST',body:'{"ref":"main"}',headers:{authorization:'Bearer '+env.TIMER_TOKEN,accept:'application/vnd.github+json','user-agent':'standfirst-timer','x-github-api-version':'2022-11-28'}});
  if(!r.ok)throw Error(`GitHub said ${r.status}: ${(await r.text()).slice(0,200)}`);
  return'started'}
export default{
  async scheduled(_,env){console.log(await nudge(env))},
  async fetch(){return new Response('The timer behind standfirst. There is nothing to see here.')}};
