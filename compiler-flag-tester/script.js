const res=document.getElementById('res');
function run(){
let txt=document.getElementById('input').value.toLowerCase();
let out='Analysis:\n';
if(txt.includes('*')) out+='- Pointer usage detected\n';
if(txt.includes('malloc')) out+='- Dynamic allocation detected\n';
if(txt.includes('free')) out+='- Memory free operation detected\n';
if(txt.includes('thread')) out+='- Multithreading context detected\n';
out+='- Check memory safety, alignment and performance\n';
res.innerText=out;
}