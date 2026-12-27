const sides=[[0,-1],[1,0],[0,1],[-1,0]]
function step(level,state,d){
 const [x,y,p,m]=state,[a,b]=sides[d],u=x+a,v=y+b
 const c=level.map[v]?.[u]
 if(!c||c==='#'||(c==='W'&&p)||(c==='B'&&!p))return
 const j=level.dots.indexOf(v*7+u)
 return [u,v,c==='='?p:p^1,j<0?m:m|(1<<j)]
}
function won(l,[x,y,p,m]){return l.map[y][x]==='E'&&m===7}
function solve(l,s){
 const q=[[s,[]]],seen=new Set([String(s)])
 for(let i=0;i<q.length;i++){
  let [t,path]=q[i]
  if(won(l,t))return path
  for(let d=0;d<4;d++){
   let next=step(l,t,d)
   if(next&&!seen.has(String(next))){seen.add(String(next));q.push([next,path.concat(d)])}
  }
 }
}
function plate(seed){
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(;;){
 let map=Array.from({length:7},(_,y)=>Array.from({length:7},(_,x)=>{
 let a=rnd();return a<.14?'#':a<.27?'=':a<.59?((x+y)%2?'W':'B'):a<.76?((x+y)%2?'B':'W'):'.'
 }))
 const dots=[2+7*Math.floor(rnd()*3),28+Math.floor(rnd()*3),25+Math.floor(rnd()*3)]
 dots.forEach(k=>map[Math.floor(k/7)][k%7]='o')
 map[6][0]='S';map[0][6]='E'
 let l={map,dots,start:[0,6,0,0]}
 let path=solve(l,l.start)
 if(path&&path.length>=16)return l
 }
}
if(typeof module!=='undefined')module.exports={plate,step,solve,won}
