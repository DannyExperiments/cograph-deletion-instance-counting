const choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a;};
const subsets=(n,k)=>{const out=[];for(let m=0;m<2**n;m++){const a=[];for(let i=0;i<n;i++)if(m>>i&1)a.push(i);if(a.length===k)out.push(a);}return out;};
const pairs=(a)=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
const p4=(a,edge)=>{const d=a.map(x=>a.reduce((s,y)=>s+(x!==y&&edge(x,y)?1:0),0)).sort();return d.join("")==="1122";};
const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(t=>[x,...t]));
const type=(colors,edge)=>perms(colors.map((_,i)=>i)).map(p=>JSON.stringify([p.map(i=>colors[i]),pairs(p).map(([i,j])=>+edge(i,j))])).sort()[0];
const DP=(m,b)=>{
 const leaf=new Map(Array.from({length:2**b},(_,c)=>[type([c],()=>0),1]));
 const single=new Map([...leaf].map(([t,v])=>[JSON.stringify([t]),v]));
 const root=[Array.from({length:m+1},()=>new Map()),Array.from({length:m+1},()=>new Map())];
 const bag=[Array.from({length:m+1},()=>new Map()),Array.from({length:m+1},()=>new Map())];
 for(let j=0;j<=1;j++)bag[j][0].set("[]",1);
 const cache=new Map();
 const comb=(A,B,j)=>{
  const key=JSON.stringify([A,B,j]);if(cache.has(key))return cache.get(key);
  const X=JSON.parse(A),Y=JSON.parse(B), out=new Set([...X,...Y]);
  for(const x of X)for(const y of Y){
   const [cx,ex]=JSON.parse(x),[cy,ey]=JSON.parse(y);
   if(cx.length+cy.length>3)continue;
   const exm=new Map(pairs(cx.map((_,i)=>i)).map((p,i)=>[p.join(","),ex[i]]));
   const eym=new Map(pairs(cy.map((_,i)=>i)).map((p,i)=>[p.join(","),ey[i]]));
   out.add(type([...cx,...cy],(i,l)=>{
    const [a,z]=i<l?[i,l]:[l,i];
    if(z<cx.length)return exm.get([a,z].join(","));
    if(a>=cx.length)return eym.get([a-cx.length,z-cx.length].join(","));
    return j;
   }));
  }
  const v=JSON.stringify([...out].sort());cache.set(key,v);return v;
 };
 const put=(M,s,w)=>M.set(s,(M.get(s)??0)+w);
 for(let n=1;n<=m;n++){
 for(let j=0;j<=1;j++){
  for(let t=1;t<n;t++)for(const [x,y] of (t===1?single:root[1-j][t]))for(const [z,w] of bag[j][n-t]){
   const s=comb(x,z,j);put(root[j][n],s,choose(n-1,t-1)*y*w);
  }
 }
 for(let j=0;j<=1;j++){
  for(const [s,w] of (n===1?single:root[1-j][n]))put(bag[j][n],s,w);
  for(const [s,w] of root[j][n])put(bag[j][n],s,w);
 }
 }
 const out=new Map();
 for(const R of m===0?[bag[0][0]]:m===1?[single]:[root[0][m],root[1][m]])for(const [s,w] of R)put(out,s,w);
 return out;
};
const cached=new Map();
const constrained=(n,b,fam)=>{
 const key=[n,b].join();if(!cached.has(key))cached.set(key,DP(n-b,b));
 const all=Array.from({length:b},(_,i)=>i), es=pairs(all);
 let total=0;
 for(let mask=0;mask<2**es.length;mask++){
  const E=new Set(es.filter((_,i)=>mask>>i&1).map(p=>p.join(",")));
  const core=(x,y)=>E.has([Math.min(x,y),Math.max(x,y)].join(","));
  for(const [sig,w] of cached.get(key)){
   const types=[[[],[]],...JSON.parse(sig).map(JSON.parse)];
   const fails=kept=>types.some(([colors,edges])=>{
    const s=4-colors.length;
    return subsets(kept.length,s).some(P=>{
     const q=P.map(i=>kept[i]), r=colors.length;
     const F=new Set(pairs(colors.map((_,i)=>i)).filter((_,i)=>edges[i]).map(p=>p.join(",")));
     return p4([0,1,2,3],(i,j)=>{
      const [x,y]=i<j?[i,j]:[j,i];
      if(y<r)return F.has([x,y].join(","));
      if(x>=r)return core(q[x-r],q[y-r]);
      return (colors[x]>>q[y-r])&1;
     });
    });
   });
   if(fam.every(S=>{const kept=all.filter(x=>!S.includes(x));return !fails(kept)&&S.every(x=>fails([...kept,x]));}))total+=w;
  }
 }
 return total;
};
const brute=(n,fam)=>{
 const a=Array.from({length:n},(_,i)=>i), es=pairs(a), idx=new Map(es.map((p,i)=>[p.join(","),i]));
 const details={satisfies:0,byK:[0,0,0,0,0,0]};
 for(let m=0;m<2**es.length;m++){
  const obs=subsets(n,4).filter(p=>p4(p,(x,y)=>m>>idx.get([Math.min(x,y),Math.max(x,y)].join(","))&1));
  const good=S=>obs.every(p=>p.some(x=>S.includes(x)));
  if(fam?.every(S=>good(S)&&S.every(x=>!good(S.filter(y=>y!==x)))))details.satisfies++;
  if(!fam)for(let k=0;k<=n;k++)if(subsets(n,k).some(good))details.byK[k]++;
 }
 return details;
};
const report=[];
for(let n=1;n<=6;n++){
 const a=constrained(n,0,[[]]);const b=brute(n).byK[0];
 if(a!==b)throw Error(JSON.stringify([n,a,b]));
 report.push([n,0,a]);
}
for(let n=1;n<=5;n++){
 let a=constrained(n,0,[[]]);
 for(let u=1;u<=Math.min(n,4);u++){
  const fam=Array.from({length:u},(_,i)=>[i]);const dp=constrained(n,u,fam);const direct=brute(n,fam).satisfies;
  if(dp!==direct)throw Error(JSON.stringify([n,u,dp,direct]));
  a+=(-1)**(u+1)*choose(n,u)*dp;
 }
 const b=brute(n).byK[1];if(a!==b)throw Error(JSON.stringify([n,a,b]));
 report.push([n,1,a]);
}
for(const [n,u,f] of [[5,2,[[0,1]]],[5,3,[[0,1],[1,2]]],[5,3,[[0],[1,2]]],[6,2,[[0,1]]],[6,3,[[0],[1,2]]],[6,3,[[0,1],[1,2]]],[6,3,[[0,2],[1,2],[0,1]]],[6,4,[[0,1],[2,3]]],[6,4,[[0],[1],[2],[3]]]]){
 const dp=constrained(n,u,f), direct=brute(n,f).satisfies;
 if(dp!==direct)throw Error(JSON.stringify([n,u,f,dp,direct]));
 report.push([n,f,dp]);
}
console.log(JSON.stringify(report));

