import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf-8').read()
i=s.index('function repairRowKw(it){')
j=s.index('{',i); depth=0; k=j
while True:
    if s[k]=='{': depth+=1
    elif s[k]=='}':
        depth-=1
        if depth==0: break
    k+=1
new='''function repairRowKw(it){
  var vis=(it.visible||[]),d=it.description||"";
  var kw=kwClean(it.keywords||[]);
  var core=kwClean(kwGate(kw,vis));                              /* the real words, filtered, never cut for length */
  var extra=kwClean(kwTopUp(core.slice(),vis,d)).filter(function(k){return core.indexOf(k)<0});
  return kwClean(core.concat(kwClean(vis)).concat(kwOverlapCap(extra,vis))).slice(0,PLATFORM.kwMax);
}'''
s=s[:i]+new+s[k+1:]
open(dst,'w',encoding='utf-8').write(s)
print('repairRowKw replaced ->',dst)
