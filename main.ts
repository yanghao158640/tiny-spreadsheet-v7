import S from"fs"
let C,T,q,mm,k,v,z
const EC="DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!".split` `,h=i=>{throw"#"+EC[i]},X=v=>{if(v?.[0]=="#")throw v},d=v=>v===+v?0:v==v+""?1:2,n=v=>(X(v),d(v)-1?+v:(v=parseFloat(v)/(/%$/.test(v)?100:1))==v?v:h(1)),t=v=>(X(v),v==null?"":d(v)?d(v)<2?v:v?"TRUE":"FALSE":+v.toPrecision(15)+""),B=(a,o,b,s)=>o=="&"?t(a)+t(b):(X(a),o<"0"||o=="^"?(a=n(a),b=n(b),isFinite(a=o=="/"&&!b?h(0):o=="^"?a||b?a**b:h(5):eval(a+o+" "+b))?a:h(5)):(a??=0,b??=0,s=(s=d(a))-d(b)||(s==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b)),o=="="?!s:o=="<>"?!!s:eval(s+o+0))),g=i=>{let c=C[i];c===C&&h(6);if(c?.push){C[i]=C;try{C[i]=eval(c[0])}catch(e){C[i]=e}}return C[i]??null},R=(a,b,o=[],w=b%26-a%26)=>{for(let i=a;i<=b;i++)(i-a)%26<=w&&o.push(g(i));o.c=w+1;return o},
F=(k,...A)=>{v=A[0]
if(k<6){let s=k<5?0:"",c=z=0;for(let a of A)for(let x of a?.c?a:[a]){if(k==5)s+=t(x);else if(!a?.c||!d(x)||x?.[0]=="#"){try{x=n(x)}catch(e){if(k<4)throw e;continue}s+=x;z=c?z<x==(k==3)?x:z:x;c++}}return k==5?s:k==4?c:k<2?k?s/c:s:z}
if(k<10){let tb=k==8?v:A[1],W=tb.c,c=n(A[2]??1)|0,ty=A[k<9?3:2]??1
k!=8&&v==null&&h(4)
let ps=k==8?(n(A[1])-1|0)*W:tb["find"+(ty?"Last":"")+"Index"]((x,i)=>!(i%W)&&(ty?x<=v:x==v))
ps<0?h(k==8?1:4):(ps>=tb.length||c>W)&&h(2);return k<9?tb[ps+c-1]:ps+1}
return k<13?k<12?t(v).slice(k<11?0:-n(A[1]??1)|0,k<11?n(A[1]??1)|0:9e9):t(v).length:k<14?v<1900?h(5):Date.UTC(v,A[1]-1,A[2])/864e5+25569:parseInt(new Date((n(v)-25569)*864e5).toISOString().split("-")[k-14])},
H=m=>m[2]*26+m[1].charCodeAt()-91,RF=/([A-Z])\$?(\d+)/,p=(m=1)=>{let s=T[q++],x
if(s=="-")x=`-n(${p(6)})`
else if(s=="("||T[q]=="("){let A=[];for(q+=s!="(";T[q]!=")";q+=T[q]==",")A.push(p());q++;x=s=="("?A[0]:(k="S3UA7VM3IM3AC5OC6OI2FV7LI5NM5AL4ER5IL3ED4AY4EM5OD3A".indexOf(s[0]+s.length+s[1])/3)<0?"h(3)":k==6?`((v=>(X(v),v!="FALSE"&&!!v))(${A[0]})?${A[1]}:${A[2]})`:`F(${k},${A.join(",")})`}
else x=s[0]=='"'?s:(mm=RF.exec(s))?T[q]==":"?(q++,`R(${H(mm)},${H(RF.exec(T[q++]))})`):`g(${H(mm)})`:+s==s?s:s.toLowerCase()
T[q]=="%"&&(q++,x=`n(${x})/100`)
while(z="111233445"["=<>&+-*/^".indexOf(T[q]?.[0])]|0,z>=m)x=`B(${x},"${T[q++]}",${p(z+1)})`
return x}
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env
for(let id of S.readdirSync(I)){C={};let Y=[]
for(let[,rf,c]of(S.readFileSync(I+"/"+id+"/workbook.txt")+"").matchAll(/(\w+)\t(.*)/g)){let i=H(RF.exec(rf));c[0]=="="?(T=c.match(/"[^"]*"|[\w$.]+|<>|[<>]=?|\S/g),q=1,C[i]=[p()],Y.push([i,rf])):C[i]=c[0]=="'"?c.slice(1):{TRUE:!0,FALSE:!1}[c]??(+c==c?+c:c)}
let o=O+"/"+id;S.mkdirSync(o,{recursive:!0});S.writeFileSync(o+"/values.txt",Y.map(([i,rf])=>rf+"\t"+(v=g(i),v?.[0]=="#"?v:v==null?0:d(v)?d(v)<2?'"'+v+'"':t(v):v+"")+"\n").join(""))}
