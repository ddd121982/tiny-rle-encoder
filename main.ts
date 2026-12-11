// RLE: count+letter runs per line, e.g. AAABBC -> 3A2B1C.
f=require('fs');a=f.readdirSync('/input')[0];s=f.readFileSync('/input/'+a,'utf8').trim().split('\n');o=''
for(l of s.slice(1)){c=1;for(j=1;j<=l.length;j++)l[j]==l[j-1]?c++:(o+=c+l[j-1],c=1);o+='\n'}
f.mkdirSync('/output',{recursive:true});f.writeFileSync('/output/'+a.replace('.in','.out'),o)
