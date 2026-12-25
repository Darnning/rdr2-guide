import locations from '../data/locations.js'
import sources from '../data/sources.js'

const hosts=new Set(['gamesstarter.com','www.shacknews.com','www.gamepressure.com','gtamapfinder.com','www.powerpyx.com','www.gtaboss.gg','guides4gamers.com','www.rdr2.org','www.gamesradar.com','www.gtabase.com','www.gamerguides.com','gamewith.net','www.youtube.com','rdr2.schwobygames.com','schwobygames.com','www.reddit.com','www.pushsquare.com','tposegaming.com','twinfinite.net','rdr2.wiki','nomorebsguides.home.blog','bloxodes.com','media-rockstargames-com.akamaized.net'])
export function allowed(value){
  try{
    const u=new URL(value)
    return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&hosts.has(u.hostname)
  }catch{return false}
}
export {locations,sources}
export const region=id=>locations[id]?.region
// Coarse travel preferences from the story map. Edges mean a reasonable same-trip pairing.
const pairs='camp-river camp-val camp-heart river-val river-west river-rescue val-pass val-heart val-west west-rescue west-valley west-ow valley-ow valley-snow valley-pass pass-north pass-snow pass-lake lake-north lake-east heart-east heart-rhodes east-horn east-swamp east-rhodes rhodes-island island-fen rhodes-fen rhodes-city rhodes-swamp fen-city swamp-city horn-swamp'
const edges={}
for(const pair of pairs.split(' ')){
  const [a,b]=pair.split('-')
  ;(edges[a]??=[]).push(b)
  ;(edges[b]??=[]).push(a)
}
export function hops(a,b){
  const start=region(a),end=region(b)
  if(!start||!end)return 2
  const queue=[start],seen=new Map([[start,0]])
  for(const node of queue){
    const d=seen.get(node)
    if(node===end)return d
    for(const other of edges[node]||[])if(!seen.has(other)){
      seen.set(other,d+1)
      queue.push(other)
    }
  }
  return Infinity
}
export function options(t,s){
  let ids=[t.start]
  if(['A8','C9'].includes(t.id))ids=['rf','sf','vf','ef'].filter(k=>!s.closed[k]&&(k!=='ef'||s.tasks.M5==='done'||s.emerald))
  if(['A5','RIFLE'].includes(t.id))ids=['vg','rg','sg'].filter(k=>!s.closed[k])
  if(t.id==='FIT')ids=['stable','vs'].filter(k=>!s.closed[k])
  if(t.id==='C8'&&!s.materials.beaver&&!s.crafted.valuables)ids=['red','valley']
  return ids.sort((a,b)=>hops(s.at,a)-hops(s.at,b))
}
export function stop(t,s){
  const sites=options(t,s),start=sites[0]||t.start
  const ends=t.ends.length===1&&t.ends[0]===t.start?[start]:t.ends
  return {taskId:t.id,routeStopId:t.id+'@'+start,sites,start,ends,finish:ends[0]}
}
export function clusters(route){
  const groups=[]
  for(const x of route){
    const last=groups.at(-1)
    if(last&&region(last.at)===region(x.start)&&region(last.stops.at(-1).finish)===region(x.start))last.stops.push(x)
    else groups.push({at:x.start,stops:[x]})
  }
  return groups
}
