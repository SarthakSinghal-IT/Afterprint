const {plate,step,solve,won}=require('./engine'),assert=require('node:assert/strict')
for(let i=1;i<=12;i++){
 let l=plate(i),s=l.start,path=solve(l,s)
 assert(!step(l,s,3));assert(!won(l,[6,0,0,3]))
 for(let d of path){let n=step(l,s,d);assert(n);assert.equal(n[2],l.map[n[1]][n[0]]==='='?s[2]:1-s[2]);s=n}
 assert(won(l,s));console.log(i,path.length)
}
