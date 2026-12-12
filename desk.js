"use strict";
const one = s => document.querySelector(s);
const scenes=[
 ["0–2.58 秒",one("#detail").textContent],
 ["2.58–8.54 秒","八段交锋。人一停，画面也缓下来。留意 7.42 秒左右，视线从人移到红舟，后半拍让水声浮出来。"],
 ["8.54–12.42 秒","第三只船放下后才出现“见舟止争”。音效贴住纸船碰石头的一刻，歌词依旧留在画面下方。"],
 ["12.42–29.42 秒","浪花接军阵，霸王回头，虞姬提灯，再回到现代江边。给“输就输在一口气太急”留足一整句，别用重音压住尾字。"],
 ["29.42–53.88 秒","切回舞台，口型跟着原速人声。桌上的茶杯接到古代酒碗，两个人举杯回应。画面跨了时空，歌声不能断。"],
 ["53.88–56.38 秒","“好戏才刚起”唱完，把尾音融进江水。两人从面对面变成并肩，红舟还在画面里。"]
];
const switches=document.querySelectorAll("[data-scene]");
switches.forEach(button=>button.addEventListener("click",()=>{
 switches.forEach(other=>other.setAttribute("aria-pressed",String(other===button)));
 const [timing,words]=scenes[Number(button.dataset.scene)];
 one("#range").textContent=timing; one("#detail").textContent=words;
}));
let timer;
function toast(words){
 clearTimeout(timer);
 one("#notice").textContent=words;
 timer=setTimeout(()=>{one("#notice").textContent=""},2400);
}
async function copy(words){
 try{await navigator.clipboard.writeText(words);toast("已复制，可粘贴到对话框")}
 catch{
 const view=one("#manual"),field=view.querySelector("textarea");
 field.value=words;
 if(!view.open)view.showModal();
 field.focus();field.select();
 }
}
document.querySelectorAll(".copy").forEach(button=>button.addEventListener("click",()=>copy(button.previousElementSibling.innerText)));
let chat;
one("#chat").addEventListener("click",async()=>{
 try{
 if(!chat){
 const response=await fetch("river-mv-doubao.txt");
 if(!response.ok)throw Error();
 const content=await response.text();
 if(!content.startsWith("在本对话中"))throw Error();
 chat=content;
 }
 await copy(chat);
 }catch{toast("可点旁边的“下载完整文本”")}
});
function update(){
 const length=Number(one("#duration").value);
 const name=one("#song").value.trim()||"未命名";
 const story=one("#plot").value.trim();
 const frames=Math.round(length*24);
 const cut=length===15?"三段分别用 3、5、7 秒。":"按动作和唱词决定各段时长。";
 one("#count").textContent=length+" 秒 · "+frames+" 帧";
 one("#result").textContent="请用一舟放映室设计《"+name+"》的竖屏音乐短片。"+story+" 片长 "+length+" 秒，24 帧每秒，共 "+frames+" 帧。"+cut+"分开写首帧、封面、结尾。给我一张标明入帧与出帧的分镜表、逐镜豆包指令、声音表和穿帮复查表。没有音频就把演唱时间留空。先在这里输出，不覆盖原件，不发布。";
}
one("#brief").addEventListener("input",update);
one("#brief").addEventListener("submit",event=>{event.preventDefault();update();copy(one("#result").textContent)});
update();
