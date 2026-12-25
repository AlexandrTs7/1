/* Практики «Итоги 2026». Тексты меняются здесь. */
window.KT_SPH=[["Здоровье и энергия","Хватало ли мне сил на то, что важно?","E4572E"],["Семья и отношения","Я с близкими по-настоящему или между делом?","F28C5E"],["Друзья и окружение","Есть ли рядом люди, с которыми интересно и надёжно?","F2B84B"],["Дело и реализация","Ведёт ли меня моё дело к моей миссии?","9BB46B"],["Финансы","Я управляю деньгами или просто трачу?","4FA58E"],["Личное развитие","Что нового я умею и применяю?","3F87A6"],["Отдых и хобби","Что яркое из этого года я запомню?","6A6FA8"],["Общество и вклад","Кому стало лучше благодаря мне?","A66A9B"],["Духовность","Есть ли у меня внутренняя опора и время на неё?","C98B9A"]];
(function(){
function q(id,label,lines,hint){return {k:"q",id:id,label:label,lines:lines,hint:hint||""};}
function h(t,c,s){return {k:"h",t:t,c:c,s:s};}
var MON=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
var P=[
{id:"start",n:"Разогрев",time:"1 минута",short:"Год одним словом",title:"Мой 2026 год одним словом",sub:"Первое, что пришло в голову.",b:[q("word","Мой 2026 год одним словом",1),{k:"score",id:"s0",label:"Насколько я доволен / довольна годом?"}]},
{id:"1",n:"Практика 1 из 8",time:"5 минут",short:"Колесо 2026 года",title:"Колесо 2026 года",sub:"Нажмите на сектор: он закрасится до выбранного балла. Потом переключите на «Год назад» и отметьте, как было.",b:[{k:"wheel"},q("surprise","Какая оценка удивила больше всего и почему?",4)]},
{id:"2",n:"Практика 2 из 8",time:"5 минут",short:"Одной сфере плюс один балл",title:"Одной сфере плюс один балл",sub:"Не с 4 до 10, а с 4 до 5.",b:[q("p_s","Улучшение какой сферы подтянет остальные?",1,"Например: отдых и хобби, сейчас 4"),q("p_m","Что в ней забирало силы?",4,"Например: работа по выходным"),q("p_p","Что в ней давало силы?",4,"Например: выезд с семьёй на природу"),q("p_a","Какое одно действие добавит +1 балл?",3,"Например: раз в месяц день без телефона"),q("p_w","Когда именно? Поставьте в календарь",1,"Например: первое воскресенье каждого месяца")]},
{id:"3",n:"Практика 3 из 8",time:"9 минут, остальное дома",short:"Год по месяцам",title:"Год по месяцам",sub:"Откройте галерею телефона на 1 января и листайте вперёд. От одного до трёх событий на месяц.",b:MON.map(function(m,i){return q("m"+i,m,3);}).concat([{k:"note",t:"Мало фото? Посмотрите календарь, переписки и банковскую выписку."}])},
{id:"4",n:"Практика 4 из 8",time:"6 минут",short:"Три главные победы года",title:"Три главные победы года",sub:"Победа — это то, чем гордитесь Вы, а не соседи.",b:[].concat.apply([],[1,2,3].map(function(i){return [h("Победа "+i,"F95D51"),q("w"+i,"Событие из моих месяцев",2),q("w"+i+"f","Какая моя сильная сторона сработала?",2),q("w"+i+"r","Какая роль была для меня новой?",1)];}))},
{id:"5",n:"Практика 5 из 8",time:"5 минут, остальное дома",short:"Мой год: 8 вопросов",title:"Мой год: 8 вопросов",sub:"Начните с того, который зацепил первым. Сколько успели, столько успели.",b:["Три момента, которые хочу запомнить","Самое трудное испытание: чему научило?","Чем горжусь, хотя никто не аплодировал?","Кто был рядом со мной?","Три вещи, за которые я благодарен / благодарна","Какую привычку или убеждение я перерос / переросла?","Что забирало мою энергию?","Что давало мне энергию?"].map(function(t,i){return q("e"+i,(i+1)+". "+t,4);})},
{id:"6",n:"Практика 6 из 8",time:"6 минут",short:"Трудное событие: что оно дало",title:"Трудное событие: что оно дало",sub:"Берите посильное. Вслух только по желанию.",b:[q("h0","Событие двумя-тремя словами",1),q("h1","Если в нём была подсказка, куда она направляла?",5),q("h2","Что помогло мне справиться?",5),q("h3","Что будет, если развивать это ещё год?",5)]},
{id:"7",n:"Практика 7 из 8",time:"3 минуты",short:"Что не беру в 2027",title:"Что не беру в 2027",sub:"Выпишите незаконченное и старые цели. У каждой строки решите: отпустить или взять в цели.",b:[{k:"list"}]},
{id:"8",n:"Практика 8 из 8",time:"7 минут",short:"Вывод года одной фразой",title:"Вывод года одной фразой",sub:"Перечитайте всё, что написали сегодня.",b:[q("c1","Что я точно повторю в 2027?",3),q("c2","Что сделаю иначе?",3),q("c","Главный вывод года одной фразой",3,"Эту фразу отправьте в чат"),{k:"score",id:"s1",label:"Балл года сейчас. Сравните с баллом в начале встречи"},q("t1","Кто повлиял на мой год и за что я благодарю?",3,"Запишите голосовое на 30 секунд и отправьте сейчас"),q("out","С чем я ухожу со встречи? Одно предложение",2)]}
];
var S=window.KT_SPH,sp=function(k){return h(S[k][0],S[k][2],k);};
var D={id:"doma",n:"Домашнее задание",time:"дома, в своём темпе",short:"Вопросы по сферам",title:"Вопросы по сферам",sub:"Один, в тишине, честно. По одной-две строки на вопрос. Самое ценное — вывод.",b:[].concat(
[h("Общие вопросы","2D2622")],["Насколько я доволен / довольна тем, как реализованы цели? Сколько целей на год завершено?","Какой инструмент больше всего помог мне в достижении целей?","Что было самым сложным препятствием на пути к целям?","Как я отмечал(а) достижение целей? Вспомните хотя бы несколько моментов","Три важных вопроса себе: о чём подумать, что проработать глубже?","Самый ценный момент года","Самые сильные впечатления","Самые главные инсайты года","Самые главные решения года","Достаточно ли мои цели большие, амбициозные и актуальные?","Общие выводы"].map(function(t,i){return q("g"+i,t,3);}),
[["Что сделать, чтобы убрать утечки энергии?","Какие события и действия повторять чаще, чтобы энергии было больше?","Моё здоровье стало лучше или хуже в этом году?","Что я делал(а) для улучшения здоровья?","Вывод"],["Что хорошего произошло в семейной жизни и отношениях?","Вывод"],["Что стоит отметить в сфере друзей и нетворкинга?","Вывод"],["В каких сферах удалось самореализоваться?","Что важного стоит отметить по самореализации?","Вывод"],["Мой доход выше, чем планировалось на год?","Что хорошо сработало и принесло доход?","Вывод"],["Какие знания и навыки получены за этот год?","Какие курсы и тренинги пройдены? Применяю ли знания из них?","Сколько книг прочитано за год? Главные инсайты","Лучшая книга года","Лучший фильм, видео или сериал года","Какие качества развил(а) в себе?","Достаточно ли времени уделено личному развитию?","Вывод"],["Самый лучший отдых за год","Что из развлечений понравилось больше всего?","Что добавить в эту сферу?","Вывод"],["Кому стало лучше благодаря мне в этом году?","В каком сообществе или деле хочу участвовать дальше?","Вывод"],["Что давало внутреннюю опору в трудные моменты?","Какие практики, книги или люди поддерживали?","Вывод"]].reduce(function(a,qs,k){return a.concat([sp(k)],qs.map(function(t,i){return q("d"+k+"_"+i,t,/^Лучш/.test(t)?1:3);}));},[]),
[h("Условия жизни","2D2622"),q("u0","На какой балл от 1 до 10 оцениваю эту сферу?",1),q("u1","Что я делал(а) для улучшения условий жизни?",3),q("u2","Что нужно сделать, чтобы повысить балл?",3),q("u3","Вывод",3),h("Своя сфера","2D2622"),q("v0","Как называется сфера и на какой балл её оцениваю?",1),q("v1","Что в ней было важного за год?",3),q("v2","Вывод",3),
h("Спасибо ещё троим","F95D51"),q("t2","Кому и за что",3,"Удобно совместить с новогодним поздравлением"),h("Мои вопросы на каждый год","F95D51"),q("mine","Что оставить, что убрать, что добавить своё",5)])};
window.KT_P=P.concat([D]);
})();
(function(){
"use strict";
var P=window.KT_P,SPH=window.KT_SPH,HASH=window.KT_HASH,PAGE=window.KT_PAGE;
var S={},W,dirty=false; // ответы живут только в памяти страницы
function fresh(){S={};W={mode:"now",name:SPH.map(function(s){return s[0];}),now:SPH.map(function(){return 0;}),past:SPH.map(function(){return 0;})};S.list=[];for(var i=0;i<5;i++)S.list.push({t:"",v:""});dirty=false;}
function el(t,a,c){var e=document.createElement(t);for(var k in a||{}){if(k==="text")e.textContent=a[k];else if(k.slice(0,2)==="on")e.addEventListener(k.slice(2),a[k]);else e.setAttribute(k,a[k]);}(c||[]).forEach(function(x){if(x)e.appendChild(x);});return e;}
function sv(t,a,txt){var e=document.createElementNS("http://www.w3.org/2000/svg",t);for(var k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e;}
var ROOT=HASH?"":new URL(PAGE==="home"?"./":"../",location.href).href,ASSETS=HASH?"":new URL(window.KT_BASE,location.href).href;
function url(id){return HASH?"#"+id:ROOT+(id==="home"?"":id+"/");}
function has(v){return !!cl(v);}
function stat(p){var n=0,m=0;p.b.forEach(function(b){if(b.k==="q"){m++;if(has(S[b.id]))n++;}else if(b.k==="score"){m++;if(S[b.id])n++;}else if(b.k==="wheel"){m++;if(W.now.some(Boolean)||W.past.some(Boolean))n++;}else if(b.k==="list"){m++;if(S.list.some(function(x){return has(x.t);}))n++;}});return {n:n,m:m};}
function grow(t){t.style.height="auto";t.style.height=(t.scrollHeight+3)+"px";}
function area(id,lab,lines,get,set){var t=el("textarea",{id:id,rows:Math.min(lines,3),"aria-label":lab});t.value=get();t.addEventListener("input",function(){set(t.value);dirty=true;grow(t);});return t;}
function pol(r,a){return [r*Math.sin(a),-r*Math.cos(a)];}
var A=2*Math.PI/9;
function diff(k){return W.now[k]&&W.past[k]?W.now[k]-W.past[k]:null;}
function dtx(d){return d===null?"":d>0?"+"+d:d<0?"−"+(-d):"=";}

function wheel(){
 var box=el("div",{"class":"wh"}),L=el("div"),R=el("div",{"class":"sp"}),svg=sv("svg",{viewBox:"-270 -270 540 540",role:"img","aria-label":"Колесо из девяти сфер. Баллы можно выбрать и в списке рядом"});
 var b1=el("button",{type:"button",text:"Сейчас"}),b2=el("button",{type:"button",text:"Год назад"}),Rr=235,ui=[];
 function mode(m){W.mode=m;b1.setAttribute("aria-pressed",m==="now");b2.setAttribute("aria-pressed",m==="past");}
 b1.onclick=function(){mode("now");};b2.onclick=function(){mode("past");};
 function draw(){svg.textContent="";
  function sec(r,k){var a=pol(r,k*A),b=pol(r,(k+1)*A);return "M0 0L"+a+"A"+r+" "+r+" 0 0 1 "+b+"Z";}
  svg.appendChild(sv("circle",{r:Rr,fill:"#fff",stroke:"#2D2622","stroke-width":2}));
  for(var k=0;k<9;k++)if(W.now[k])svg.appendChild(sv("path",{d:sec(Rr*W.now[k]/10,k),fill:"#"+SPH[k][2]}));
  for(var i=1;i<10;i++)svg.appendChild(sv("circle",{r:Rr*i/10,fill:"none",stroke:"#2D2622","stroke-opacity":i===5?.32:.14}));
  for(k=0;k<9;k++){var e=pol(Rr,k*A),m;svg.appendChild(sv("path",{d:"M0 0L"+e,stroke:"#2D2622","stroke-width":1.5}));
   if(W.past[k]){var r=Rr*W.past[k]/10,p=pol(r,k*A),q=pol(r,(k+1)*A);svg.appendChild(sv("path",{d:"M"+p+"A"+r+" "+r+" 0 0 1 "+q,fill:"none",stroke:"#2D2622","stroke-width":3.5,"stroke-dasharray":"9 7"}));}
   m=pol(Rr+19,(k+.5)*A);svg.appendChild(sv("circle",{cx:m[0],cy:m[1],r:14,fill:"#"+SPH[k][2]}));svg.appendChild(sv("text",{x:m[0],y:m[1]+6,"text-anchor":"middle","font-size":17,"font-weight":700,fill:"#2D2622"},k+1));
   if(W.now[k]){m=pol(Math.max(40,Rr*W.now[k]/10-24),(k+.5)*A);svg.appendChild(sv("text",{x:m[0],y:m[1]+8,"text-anchor":"middle","font-size":25,"font-weight":700,fill:"#2D2622",stroke:"#fff","stroke-width":4,"paint-order":"stroke"},W.now[k]));}}
  ui.forEach(function(u,k){u.n.value=W.now[k]||"";u.p.value=W.past[k]||"";var d=diff(k);u.d.textContent=dtx(d);u.d.style.color=d>0?"#2F6B3A":d<0?"#C2372C":"";});}
 svg.addEventListener("click",function(ev){var b=svg.getBoundingClientRect(),z=540/b.width,x=(ev.clientX-b.left)*z-270,y=(ev.clientY-b.top)*z-270,r=Math.hypot(x,y),a=Math.atan2(x,-y);if(a<0)a+=2*Math.PI;if(r>Rr+4)return;var k=Math.floor(a/A)%9;W[W.mode][k]=Math.max(1,Math.min(10,Math.ceil(r/Rr*10)));dirty=true;draw();});
 ["№ и сфера","Сейчас","Год назад",""].forEach(function(t){R.appendChild(el("b",{text:t}));});
 function sel(k,key,lab){var s=el("select",{"aria-label":W.name[k]+": "+lab});s.appendChild(el("option",{value:"",text:"–"}));for(var i=1;i<=10;i++)s.appendChild(el("option",{value:i,text:i}));s.onchange=function(){W[key][k]=+s.value||0;dirty=true;draw();};return s;}
 SPH.forEach(function(s,k){var n=el("input",{type:"text",maxlength:40,title:s[1],"aria-label":"Сфера "+(k+1)});n.value=W.name[k];n.style.borderLeftColor="#"+s[2];n.oninput=function(){W.name[k]=n.value;dirty=true;};
  var u={n:sel(k,"now","сейчас"),p:sel(k,"past","год назад"),d:el("em")};ui.push(u);[n,u.n,u.p,u.d].forEach(function(x){R.appendChild(x);});});
 L.appendChild(el("div",{"class":"seg"},[b1,b2]));L.appendChild(svg);L.appendChild(el("p",{"class":"lg",text:"Цвет: как сейчас. Пунктир: год назад. Название любой сферы можно заменить своим."}));
 box.appendChild(L);box.appendChild(R);mode(W.mode);draw();return box;}

function list(){var box=el("div");
 function draw(){box.textContent="";S.list.forEach(function(r,i){var t=area("li"+i,"Строка "+(i+1),1,function(){return r.t;},function(v){r.t=v;}),x=el("button",{type:"button",text:"Отпускаю"}),y=el("button",{type:"button",text:"Беру в цели"}),row=el("div",{"class":"li"},[t,el("div",{},[x,y])]);
   function up(){row.className="li "+r.v;x.setAttribute("aria-pressed",r.v==="x");y.setAttribute("aria-pressed",r.v==="y");}
   x.onclick=function(){r.v=r.v==="x"?"":"x";dirty=true;up();};y.onclick=function(){r.v=r.v==="y"?"":"y";dirty=true;up();};up();box.appendChild(row);setTimeout(function(){grow(t);},0);});
  box.appendChild(el("button",{type:"button","class":"add",text:"Добавить строку",onclick:function(){S.list.push({t:"",v:""});draw();box.querySelectorAll("textarea")[S.list.length-1].focus();}}));}
 draw();return box;}

function block(b){
 if(b.k==="q"){var id="f_"+b.id;return el("div",{"class":"f"},[el("label",{"for":id,text:b.label}),b.hint?el("small",{text:b.hint}):null,area(id,b.label,b.lines,function(){return S[b.id]||"";},function(v){S[b.id]=v;})]);}
 if(b.k==="h"){var d=el("div",{"class":"hd"},[el("h2",{text:b.t})]);d.style.borderLeftColor="#"+b.c;return d;}
 if(b.k==="note")return el("p",{"class":"note",text:b.t});
 if(b.k==="wheel")return wheel();
 if(b.k==="list")return list();
 if(b.k==="score"){var r=el("div",{"class":"sc",role:"group","aria-label":b.label}),bs=[];for(var i=1;i<=10;i++)(function(i){var x=el("button",{type:"button",text:i,"aria-pressed":S[b.id]===i});x.onclick=function(){S[b.id]=S[b.id]===i?0:i;dirty=true;bs.forEach(function(y,j){y.setAttribute("aria-pressed",S[b.id]===j+1);});};bs.push(x);r.appendChild(x);})(i);return el("div",{"class":"f"},[el("div",{"class":"lb",text:b.label}),r]);}
}

/* ---------- PDF ---------- */
var libs;
function load(){if(window.jspdf&&window.KT_FONTS)return Promise.resolve();return libs||(libs=Promise.all(["jspdf.umd.min.js","fonts.js"].map(function(f){return new Promise(function(ok,no){var s=el("script",{src:ASSETS+f});s.onload=ok;s.onerror=function(){libs=null;no(new Error("load"));};document.head.appendChild(s);});})));}
var BAD=/[^\n\u0020-\u007E\u00A0\u00AB\u00BB\u00B7\u00D7\u2013\u2014\u2018-\u201E\u2022\u2026\u2116\u2192\u2212\u20B8\u20BD\u0400-\u045F\u0490-\u04FF]/g;
function cl(t){return String(t||"").normalize("NFC").replace(/\r/g,"").replace(/\t/g," ").replace(/[\u2010\u2011]/g,"-").replace(/[\u202F\u2009]/g," ").replace(/\u2192/g,"->").replace(/\u20B8/g,"тг").replace(BAD,"").replace(/\s+$/,"");}
function pdf(pages,full){
 var d=new window.jspdf.jsPDF({unit:"mm",format:"a4",compress:true}),F=window.KT_FONTS,X=20,R=196,CW=R-X,B=281,y,tag,LH=8;
 [["pts","PT","normal"],["ptb","PT","bold"],["unb","U","normal"]].forEach(function(f){d.addFileToVFS(f[0]+".ttf",F[f[0]]);d.addFont(f[0]+".ttf",f[1],f[2]);});
 function ink(c){d.setTextColor(c||"#2D2622");}
 function font(f,st,s,c){d.setFont(f,st);d.setFontSize(s);ink(c);}
 function top(){font("PT","bold",9);d.text("Kaizen Track.",X,16);font("PT","normal",9,"#6E675F");d.text(tag,R,16,{align:"right"});d.setDrawColor("#CFC7BA");d.setLineWidth(.3);d.line(X,18.5,R,18.5);y=28;}
 function np(){d.addPage();top();}
 function need(h){if(y+h>B)np();}
 function wrap(t,w){var o=[];cl(t).split("\n").forEach(function(p){if(!p){o.push("");return;}d.splitTextToSize(p,w).forEach(function(l){o.push(l);});});return o;}
 function para(t,f,st,s,c,lh,w){font(f,st,s,c);var ls=wrap(t,w||CW);ls.forEach(function(l){need(lh);font(f,st,s,c);d.text(l,X,y);y+=lh;});}
 function rule(yy){d.setDrawColor("#9E968C");d.setLineWidth(.25);d.line(X,yy,R,yy);}
 function ans(label,val,min){font("PT","bold",11.5);var lb=wrap(label,CW);font("PT","normal",12);var ls=cl(val)?wrap(val,CW-2):[],n=Math.max(min,ls.length);need(lb.length*5.2+Math.min(n,3)*LH);
  font("PT","bold",11.5);lb.forEach(function(l){d.text(l,X,y);y+=5.2;});y-=5.2;
  for(var i=0;i<n;i++){if(y+LH>B)np();y+=LH;rule(y);if(ls[i]){font("PT","normal",12);d.text(ls[i],X+1,y-1.9);}}y+=8.5;}
 function wheelPdf(){var cx=108,cy=y+56,r0=47;
  function arc(r,k){var p=[];for(var j=0;j<=24;j++){var q=pol(r,(k+j/24)*A);p.push([cx+q[0],cy+q[1]]);}return p;}
  function poly(p,style){var v=[];for(var i=1;i<p.length;i++)v.push([p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]]);d.lines(v,p[0][0],p[0][1],[1,1],style,style==="F");}
  SPH.forEach(function(s,k){if(W.now[k]){d.setFillColor("#"+s[2]);poly([[cx,cy]].concat(arc(r0*W.now[k]/10,k)),"F");}});
  d.setDrawColor("#B9B1A6");d.setLineWidth(.15);for(var i=1;i<10;i++)d.circle(cx,cy,r0*i/10,"S");
  d.setDrawColor("#2D2622");d.setLineWidth(.4);d.circle(cx,cy,r0,"S");
  SPH.forEach(function(s,k){var e=pol(r0,k*A);d.setLineWidth(.3);d.line(cx,cy,cx+e[0],cy+e[1]);
   if(W.past[k]){d.setLineDashPattern([2,1.4],0);d.setLineWidth(.7);poly(arc(r0*W.past[k]/10,k),"S");d.setLineDashPattern([],0);}
   if(W.now[k]){var m=pol(Math.max(8,r0*W.now[k]/10-5),(k+.5)*A);font("PT","bold",12);d.text(String(W.now[k]),cx+m[0],cy+m[1]+1.5,{align:"center"});}
   var q=pol(r0+4,(k+.5)*A);font("PT","bold",10);var w=wrap(W.name[k]||"Сфера "+(k+1),32),al=k===4?"center":k<4?"left":"right",yy=cy+q[1]+(k===4?3:1-(w.length-1)*2);w.forEach(function(l,i){d.text(l,cx+q[0],yy+i*4.2,{align:al});});});
  y=cy+r0+13;var cs=[X,132,152,175,R];
  function row(v,hd){var hh=6.6;if(hd){d.setFillColor("#F4ECC6");d.rect(X,y,CW,hh,"F");}d.setDrawColor("#9E968C");d.setLineWidth(.2);d.rect(X,y,CW,hh);for(var i=1;i<4;i++)d.line(cs[i],y,cs[i],y+hh);
   v.forEach(function(t,i){font("PT",hd||i===0?"bold":"normal",10.5);var tx=wrap(t,cs[i+1]-cs[i]-3)[0]||"";if(i)d.text(tx,(cs[i]+cs[i+1])/2,y+4.6,{align:"center"});else d.text(tx,X+2,y+4.6);});y+=hh;}
  row(["Сфера","Сейчас","Год назад","Разница"],true);SPH.forEach(function(s,k){row([W.name[k],W.now[k]||"",W.past[k]||"",dtx(diff(k))]);});
  var v=W.now.filter(Boolean);if(v.length){y+=6;var mn=Math.min.apply(null,v),low=W.name.filter(function(n,k){return W.now[k]===mn;});para("Средний балл: "+(v.reduce(function(a,b){return a+b;},0)/v.length).toFixed(1).replace(".",",")+". Самый низкий: "+low.join(", ")+" ("+mn+").","PT","normal",11,"#2D2622",5.4);}y+=7;}
 function listPdf(){var r=S.list.filter(function(x){return cl(x.t);});function grp(t,v){var it=r.filter(function(x){return x.v===v;});if(!it.length)return;ans(t,it.map(function(x){return "• "+x.t;}).join("\n"),1);}
  if(!r.length){ans("Незаконченное и старые цели","",20);return;}grp("Беру в цели 2027","y");grp("Отпускаю, не беру в 2027","x");grp("Ещё не решил(а)","");}
 function scoreP(b){need(20);font("PT","bold",11.5);d.text(b.label,X,y);y+=8;for(var i=1;i<=10;i++){var cx=X+5+(i-1)*12;d.setDrawColor("#2D2622");d.setLineWidth(.35);if(S[b.id]===i){d.setFillColor("#F95D51");d.circle(cx,y,4.6,"FD");}else d.circle(cx,y,4.6,"S");font("PT",S[b.id]===i?"bold":"normal",11);d.text(String(i),cx,y+1.4,{align:"center"});}y+=14;}
 d.setProperties({title:"Итоги 2026 года",keywords:"KT1:"+pack(pages)});
 pages.forEach(function(p,i){tag=p.n+(S.name?" · "+cl(S.name):"");if(i)d.addPage();top();
  font("U","normal",17);y+=2;para(p.title,"U","normal",17,"#2D2622",7.6);if(p.id!=="1")para(p.sub,"PT","normal",11,"#6E675F",5);y+=p.id==="1"?0:4.5;
  p.b.forEach(function(b){if(b.k==="q")ans(b.label,S[b.id],b.lines);else if(b.k==="wheel")wheelPdf();else if(b.k==="list")listPdf();else if(b.k==="score")scoreP(b);
   else if(b.k==="h"){need(38);y+=1;d.setFillColor("#F4ECC6");d.rect(X,y-5.5,CW,9,"F");d.setFillColor("#"+b.c);d.rect(X,y-5.5,1.8,9,"F");font("U","normal",11);d.text(b.t,X+5,y+.6);y+=11;}});});
 if(full){tag="Принести на встречу о целях"+(S.name?" · "+cl(S.name):"");d.addPage();top();y+=2;para("Мой 2026 год на одной странице","U","normal",17,"#2D2622",7.6);y+=3;
  var g=function(v){return S.list.filter(function(x){return x.v===v&&cl(x.t);}).map(function(x){return "• "+x.t;}).join("\n");},v=W.now.filter(Boolean),mn=Math.min.apply(null,v);
  [["Год одним словом",S.word],["Балл года: в начале и в конце",S.s0||S.s1?"В начале: "+(S.s0||"–")+", в конце: "+(S.s1||"–"):""],["Главный вывод года",S.c],["Три победы",[S.w1,S.w2,S.w3].filter(cl).map(function(t,i){return (i+1)+". "+t;}).join("\n")],["Самая низкая сфера",v.length?W.name.filter(function(n,k){return W.now[k]===mn;}).join(", ")+": "+mn:""],["Сфера, которой добавляю +1 балл",S.p_s],["Действие и когда его делаю",[S.p_a,S.p_w].filter(cl).join("\n")],["Повторю в 2027",S.c1],["Сделаю иначе",S.c2],["Беру в цели 2027",g("y")],["Отпускаю",g("x")]].forEach(function(r){ans(r[0],r[1],1);});}
 var N=d.getNumberOfPages();for(var i=1;i<=N;i++){d.setPage(i);font("PT","normal",9,"#6E675F");d.text("Итоги 2026 года",X,289);d.text(i+" / "+N,R,289,{align:"right"});}
 return d;}
/* Ответы вложены в сам PDF, чтобы по нему можно было продолжить. В браузере ничего не хранится. */
function pack(ps){var o={name:S.name||"",list:[]},z=SPH.map(function(){return 0;}),w={name:W.name,now:z,past:z};ps.forEach(function(p){p.b.forEach(function(b){if(b.id&&S[b.id])o[b.id]=S[b.id];if(b.k==="list")o.list=S.list;if(b.k==="wheel"){w.now=W.now;w.past=W.past;}});});
 var b=new TextEncoder().encode(JSON.stringify({S:o,W:w})),t="";for(var i=0;i<b.length;i++)t+=String.fromCharCode(b[i]);return btoa(t);}
function unpack(buf){var u=new Uint8Array(buf),t="";for(var i=0;i<u.length;i+=8192)t+=String.fromCharCode.apply(null,u.subarray(i,i+8192));var m=/KT1:([A-Za-z0-9+\/=]+)/.exec(t);if(!m)return false;
 var x=atob(m[1]),b=new Uint8Array(x.length);for(i=0;i<x.length;i++)b[i]=x.charCodeAt(i);restore(JSON.parse(new TextDecoder().decode(b)));kept=true;keep();return true;}
function restore(o){var ok={},k;fresh();
 P.forEach(function(p){p.b.forEach(function(q){if(q.k==="q")ok[q.id]=1;});});ok.name=1;
 for(var k in o.S)if(ok[k]&&typeof o.S[k]==="string")S[k]=o.S[k];["s0","s1"].forEach(function(k){var v=+o.S[k];if(v>=1&&v<=10)S[k]=Math.round(v);});
 if(Array.isArray(o.S.list)&&o.S.list.length)S.list=o.S.list.slice(0,200).map(function(r){return {t:String(r.t||""),v:r.v==="x"||r.v==="y"?r.v:""};});
 SPH.forEach(function(_,k){W.name[k]=String(o.W.name[k]||"");["now","past"].forEach(function(z){var v=+o.W[z][k];W[z][k]=v>=1&&v<=10?Math.round(v):0;});});}
/* Временная копия внутри открытой вкладки: переживает обновление страницы, исчезает с закрытием вкладки. Включается window.KT_KEEP. */
function keep(){if(!window.KT_KEEP||!dirty&&!kept)return;try{sessionStorage.setItem("kt-itogi-2026",JSON.stringify({S:S,W:{name:W.name,now:W.now,past:W.past}}));kept=true;}catch(e){}}
var kept=false,kt;
function back(){if(!window.KT_KEEP)return;try{var t=sessionStorage.getItem("kt-itogi-2026");if(t){restore(JSON.parse(t));kept=dirty=true;}}catch(e){fresh();}}
["input","change","click"].forEach(function(n){document.addEventListener(n,function(){clearTimeout(kt);kt=setTimeout(keep,150);});});
window.addEventListener("pagehide",keep);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")keep();});
window.KT_PDF=function(ps){var kS=S,kW=W;var x=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(pack(ps)),function(c){return c.charCodeAt(0);})));S=x.S;W=x.W;try{return pdf(ps,ps.filter(function(p){return p.id!=="doma";}).length>2);}finally{S=kS;W=kW;}};

function steps(cur){return el("nav",{"class":"st","aria-label":"Практики"},P.map(function(p){var t=stat(p),a=el("a",{href:url(p.id),"data-go":p.id,title:p.short,"aria-label":p.short+(t.n?", есть ответы":""),"class":t.n?"on":"",text:/^\d$/.test(p.id)?p.id:p.id==="start"?"Старт":"Дома"});if(p.id===cur)a.setAttribute("aria-current","page");return a;}));}
function goto(id){view(id);window.scrollTo(0,0);if(HASH){if(location.hash!=="#"+id){skip=true;location.hash=id;}}else history.pushState(null,"",url(id));}
var skip=false,LOST=window.KT_KEEP?"Ответы держатся, пока открыта эта вкладка. Если закрыть её до скачивания, они пропадут.":"Ответы держатся, пока открыта эта страница. Если закрыть или обновить её до скачивания, они пропадут.";

function view(id){
 var root=document.getElementById("app"),one=P.filter(function(p){return p.id===id;})[0],fin=id==="pdf",m=el("main",{"class":"w"});root.textContent="";
 root.appendChild(el("header",{"class":"w top"},[el("a",{href:url("home"),"data-go":"home"},[document.createTextNode("Kaizen Track"),el("i",{text:"."})]),fin?null:el("a",{"class":"fin",href:url("pdf"),"data-go":"pdf",text:"Скачать итоги"})]));
 if(one||fin)root.appendChild(el("div",{"class":"w"},[steps(id)]));
 root.appendChild(m);
 if(one){document.title=one.title+" · Итоги 2026 · Kaizen Track";
  m.appendChild(el("p",{"class":"k",text:one.n+" · "+one.time}));m.appendChild(el("h1",{text:one.title}));m.appendChild(el("p",{"class":"sub",text:one.sub}));one.b.forEach(function(b){m.appendChild(block(b));});
  var i=P.indexOf(one),pv=P[i-1],last=one.id==="8"||one.id==="doma";
  var nx=last?{id:"pdf",short:"Скачать итоги"}:P[i+1];
  m.appendChild(el("div",{"class":"nx"},[pv?el("a",{href:url(pv.id),"data-go":pv.id,text:"← "+(/^\d$/.test(pv.id)?"Практика "+pv.id:pv.short)}):el("span"),el("a",{"class":"go",href:url(nx.id),"data-go":nx.id,text:last?nx.short:"Дальше: "+nx.short})]));
  m.appendChild(el("p",{"class":"pv bot",text:LOST}));
  m.querySelectorAll("textarea").forEach(grow);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){m.querySelectorAll("textarea").forEach(grow);});
 }else if(fin)final(m);else home(m);
 if(one||fin)setTimeout(function(){load().catch(function(){});},800);}

function home(m){document.title="Итоги 2026 года · Kaizen Track";var any=P.some(function(p){return stat(p).n;});
 m.appendChild(el("h1",{text:"Итоги 2026 года"}));m.appendChild(el("p",{"class":"sub",text:"Восемь практик подряд. Ответы остаются при переходе между ними, а в конце Вы скачаете один PDF со всем, что успели заполнить."}));
 m.appendChild(el("p",{},[el("a",{"class":"go",href:url("start"),"data-go":"start",text:any?"Вернуться к началу":"Начать"})]));
 var inp=el("input",{type:"file",accept:"application/pdf,.pdf",id:"up"}),msg=el("p",{"class":"msg",role:"status"});
 inp.onchange=function(){var f=inp.files[0];if(!f)return;var ok=function(b){try{if(unpack(b)){goto("pdf");return;}}catch(e){window.console&&console.error(e);}msg.textContent="В этом файле нет сохранённых ответов. Нужен PDF, скачанный с этой страницы.";inp.value="";};f.arrayBuffer().then(ok,function(){msg.textContent="Не получилось прочитать файл. Попробуйте ещё раз.";});};
 m.appendChild(el("div",{"class":"big"},[el("label",{"for":"up"},[el("strong",{text:"Продолжить с того же места"}),el("span",{text:"Загрузите свой PDF, и ответы вернутся на страницу. Файл не отправляется в интернет."})]),inp,msg]));
 m.appendChild(el("ul",{"class":"ls"},P.map(function(p){var t=stat(p);return el("li",{},[el("a",{href:url(p.id),"data-go":p.id},[el("b",{text:/^\d$/.test(p.id)?p.id:"•"}),el("strong",{text:p.short}),el("span",{text:t.n?"есть ответы":p.time})])]);})));
 m.appendChild(el("p",{"class":"pv bot",text:LOST+" Ответы никуда не отправляются."}));}

function final(m){document.title="Скачать итоги 2026 · Kaizen Track";
 var ck=[],any=P.some(function(p){return stat(p).n;});
 m.appendChild(el("h1",{text:any?"Ваши итоги года":"Пока нет ответов"}));m.appendChild(el("p",{"class":"sub",text:any?"Отмеченные практики войдут в один PDF. Можно скачать и часть, а остальное дописать дома.":"Заполните хотя бы одну практику или отметьте нужные, чтобы скачать пустые листы."}));
 m.appendChild(el("ul",{"class":"ls fl"},P.map(function(p){var t=stat(p),c=el("input",{type:"checkbox",id:"c_"+p.id});c.checked=t.n>0;ck.push([c,p]);return el("li",{},[c,el("label",{"for":"c_"+p.id},[el("strong",{text:p.short}),el("span",{text:t.n?"ответов: "+t.n+" из "+t.m:"не заполнено"})]),el("a",{href:url(p.id),"data-go":p.id,"aria-label":p.short+": открыть",text:t.n?"Изменить":"Заполнить"})]);})));
 var nm=el("input",{type:"text",id:"nm",maxlength:60,autocomplete:"name"});nm.value=S.name||"";nm.oninput=function(){S.name=nm.value;};
 var go=el("button",{type:"button","class":"go",text:"Скачать один PDF"}),msg=el("p",{"class":"msg",role:"status"});
 go.onclick=function(){var ps=ck.filter(function(x){return x[0].checked;}).map(function(x){return x[1];});if(!ps.length){msg.textContent="Отметьте хотя бы одну практику.";return;}
  go.disabled=true;msg.textContent="Готовлю PDF…";load().then(function(){var d=window.KT_PDF(ps),fn="Итоги 2026"+(cl(S.name)?" - "+cl(S.name).replace(/[\\\/:*?"<>|]/g,""):"")+".pdf";if(!window.KT_SAVE){d.save(fn);return;}return window.KT_SAVE(fn,d.output("blob"));}).then(function(){dirty=false;msg.textContent="Готово, файл в загрузках. Захотите дописать: откройте эту страницу снова и загрузите его на первой странице.";}).catch(function(e){window.console&&console.error(e);msg.textContent="PDF не скачался. Нажмите ещё раз, ответы остались на странице.";}).then(function(){go.disabled=false;});};
 m.appendChild(el("div",{"class":"end"},[el("div",{"class":"r"},[el("label",{"for":"nm"},[document.createTextNode("Имя для PDF, по желанию"),nm]),go]),msg,el("p",{"class":"pv",text:LOST+" Ответы никуда не отправляются."}),el("p",{"class":"pv bot",text:"Открыли ссылку внутри Telegram? Там скачивание может не сработать. Лучше открыть страницу в Chrome или Safari до заполнения."})]));}

document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-go]");if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();goto(a.getAttribute("data-go"));});
window.addEventListener("beforeunload",function(e){if(dirty){e.preventDefault();e.returnValue="";}});
fresh();back();
if(HASH){window.addEventListener("hashchange",function(){if(skip){skip=false;return;}view(location.hash.slice(1)||"home");window.scrollTo(0,0);});view(location.hash.slice(1)||"home");}
else{window.addEventListener("popstate",function(){var t=location.href.split(/[?#]/)[0].slice(ROOT.length).replace(/\/(index\.html)?$/,"");view(t||"home");window.scrollTo(0,0);});view(PAGE);}
window.addEventListener("resize",function(){document.querySelectorAll("textarea").forEach(grow);});
})();
