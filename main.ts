F=require('fs')
I=process.env.MAKEFUN_INPUT_DIR||'/input'
O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
d=F.readdirSync(I)[0]
s=F.readFileSync(I+'/'+d,'utf8')
let i=0,R=[],h,o,f,v,a,b,c,r,j
while(i<s.length){
f=[]
for(;;){
while(s[i]==' '||s[i]=='\t')i++
if(s[i]=='"'){
i++
v=''
while(i<s.length){
c=s[i]
if(c=='"'){if(s[i+1]=='"'){v+='"';i+=2}else{i++;break}}else{v+=c;i++}
}
while(s[i]==' '||s[i]=='\t')i++
}else{
a=i
while(i<s.length&&s[i]!=','&&s[i]!='\n'&&s[i]!='\r')i++
b=i
while(a<b&&(s[a]==' '||s[a]=='\t'))a++
while(b>a&&(s[b-1]==' '||s[b-1]=='\t'))b--
v=s.slice(a,b)
}
f.push(v==''?null:v)
if(i>=s.length)break
c=s[i]
if(c==','){i++;continue}
if(c=='\r'){i+=2;break}
if(c=='\n'){i++;break}
break
}
if(f.some(x=>x))R.push(f)
}
h=R.length?R[0].map(x=>x.replace(/^[ \t]+|[ \t]+$/g,'')):[]
o=[]
for(r=1;r<R.length;r++){
j={}
for(c=0;c<h.length;c++)j[h[c]]=R[r][c]??null
o.push(j)
}
F.mkdirSync(O,{recursive:true})
F.writeFileSync(O+'/'+d.slice(0,-3)+'.out',JSON.stringify(o))
