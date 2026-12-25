/* La chorégraphie : chaque clic, chaque transition et les notes du présentateur. */
Deck.start(function(B){
 var tl=B.tl,C=Cloud.S;
 function $(i){return document.getElementById(i)}
 function fr(v,d){return v.toFixed(d).replace('.',',')}
 /* compteur animé : to = valeur finale, d = décimales */
 function cnt(id,to,d,t,dur){var o=D.counter($(id),function(v){return fr(v,d)});tl.to(o,{v:to,duration:dur||1.3,ease:'power2.out'},t)}
 var D=Deck;
 gsap.set(C,{op:.32});


 /* Notes = le texte de l'oral (Oral Projet 5). plan : quels groupes data-s apparaissent à chaque clic.
    one:true = un seul clic, les éléments arrivent d'eux-mêmes (le texte n'a pas de « clic » sur cette diapo).
    sh : forme des particules par groupe (0 champ · 1 cerveau · 2 pics · 3 frise · 4 masque bruité · 5 pics seuillés · 6 amas · 7 barres · 8 Dice · 9 grille 40 × 40) */
 var SC=[
  {id:'s1',n:'Titre',bg:{x:1.2,scale:.9,tilt:.3,h1:225,h2:290},sh:{0:1},steps:['']},
  {id:'s2',n:'Données',bg:{x:1.4,scale:.8,tilt:.2,h1:215,h2:260},sh:{0:1,1:3},mv:{1:{x:0,y:-1.37,scale:.966,tilt:0}},steps:['','']},
  {id:'s3',n:'Réseau',bg:{x:1.5,scale:.75,tilt:.35,h1:235,h2:300},sh:{0:0},steps:['']},
  {id:'s3b',n:'Réseau animé',bg:{x:1.2,scale:.6,tilt:.2,h1:220,h2:290},sh:{0:0},num:3,plan:[[0],[1],[2],[3],[4]],steps:['','','','','']},
  {id:'s4',n:'Masque',bg:{x:-1.3,scale:.7,tilt:.15,h1:200,h2:250},sh:{0:4,1:1},steps:['','','','']},
  {id:'s5',n:'Histogramme',bg:{x:1.4,scale:.7,tilt:.1,h1:260,h2:310},sh:{0:2},one:true,steps:['']},
  {id:'s6',n:'Seuillage',bg:{x:-1.4,scale:.65,tilt:.3,h1:180,h2:240},sh:{0:5},one:true,steps:['']},
  {id:'s7',n:'Carte colorée',bg:{x:1.5,scale:.7,tilt:.2,h1:150,h2:200},sh:{0:1},one:true,steps:['']},
  {id:'s8',n:'K-moyennes',bg:{x:1.5,scale:.75,tilt:.25,h1:280,h2:330},sh:{0:6},one:true,steps:['']},
  {id:'s9',n:'Volumes',bg:{x:0,scale:.6,tilt:.1,h1:230,h2:280},sh:{0:7},steps:['','','','']},
  {id:'s9b',n:'Trois modèles',bg:{x:-.6,scale:.65,tilt:.15,h1:200,h2:260},sh:{0:7},one:true,steps:['']},
  {id:'s10',n:'Dice',bg:{x:1.2,scale:.7,tilt:.3,h1:210,h2:270},sh:{0:8},one:true,steps:['']},
  {id:'s11',n:'Validation manuelle',bg:{x:1.4,scale:.75,tilt:.15,h1:170,h2:230},sh:{0:9},one:true,steps:['']},
  {id:'s12',n:'Limites',bg:{x:-1.3,scale:.7,tilt:.2,h1:240,h2:300},sh:{0:0},one:true,steps:['']},
  {id:'s13',n:'Conclusion',one:true,bg:{x:1.2,scale:.9,tilt:.3,h1:225,h2:290},sh:{0:1},steps:['']}
 ];
 /* placement des formes : à droite, en grand, comme une illustration */
 var BG={s1:{x:1.45,scale:1.25,tilt:.25},s2:{x:1.6,y:.1,scale:.8,tilt:.2},s3b:{x:0,y:-1.45,scale:.75,tilt:.5},s5:{x:1.35,y:-.15,scale:.95,tilt:.12,h1:270,h2:45,wave:.5},s13:{x:1.75,scale:.9,tilt:.25},
  s6:{x:.2,y:-1.15,scale:.55,tilt:.1},s8:{x:1.5,y:-1.0,scale:.45,tilt:.05},s7:{x:2.2,y:.1,scale:.55,tilt:.2},s12:{x:0,y:-1.45,scale:.75,tilt:.5},s9:{x:.9,y:.95,scale:.36,tilt:.05},s9b:{x:1.9,y:1.1,scale:.3,tilt:.05},
  s10:{x:2.05,y:1.12,scale:.36,tilt:.08},s11:{x:2.0,y:1.15,scale:.33,tilt:.05},s3:{x:1.5,scale:.75,tilt:.35},s4:{x:1.9,y:.6,scale:.5,tilt:.15}};
 SC.forEach(function(S){S.bg=Object.assign({y:0,wave:0,burst:0},S.bg,BG[S.id]||{})});
 /* morphose des particules : A -> B, m de 0 à 1 */
 var FLAT={3:1,6:1,7:1,8:1,9:1},curSh=1;gsap.set(C,{A:1,B:1,m:1,lock:0});
 function shape(n,t){if(n===curSh)return;tl.set(C,{A:curSh,B:n,m:0},t);tl.to(C,{m:1,duration:n===6?2.6:1.7,ease:'power2.inOut'},t);
  tl.to(C,{lock:FLAT[n]?1:0,duration:1.2,ease:'power2.inOut'},t);curSh=n}
 /* animations propres à certaines pages : hooks[page][clic] */
 var H={
  s3b:{1:function(t){net(0,t)},2:function(t){net(1,t)},3:function(t){net(2,t)},4:function(t){net(3,t)}},
  s4:{3:function(t){vol('mvA',2042,t);vol('mvB',1437,t+.35)}},
  s8:{2:function(t){cnt('c1',43.8,1,t);cnt('c2',70.5,1,t+.15);cnt('c3',90.2,1,t+.3)}},
  s9:{0:function(t){bars('a',[3.8,58.3,37.9],[54.37,838.44,544.68],t)},1:function(t){bars('b',[11.8,44.0,44.2],[169.5,632.14,636.03],t)},2:function(t){bars('c',[15.1,42.4,42.5],[214.44,603.33,605.42],t)},3:function(t){tl.to('#s9 .seg:not(:first-child),#s9 .vals .cg,#s9 .vals .cy',{opacity:.18,duration:.8},t)}},
  s11:{2:function(t){var M=[[.545,.637,.708],[.772,.682,.703],[.403,.389,.382]];M.forEach(function(r,i){r.forEach(function(v,j){cnt('m'+(i+1)+(j+1),v,3,t+.2+(i*3+j)*.08,1.2)})})}},
  s9b:{0:function(t){mrow(1,[54.37,838.44,544.68],t)},1:function(t){mrow(2,[169.5,632.14,636.03],t)},2:function(t){mrow(3,[214.44,603.33,605.42],t)}},
  s10:{0:function(t){dice('1',.486,.807,t)},1:function(t){dice('2',.860,.927,t);dice('3',.923,.975,t+.25)}}
 };
 gsap.set('#s3b .nd',{opacity:0,scale:.7,transformOrigin:'125px 40px'});gsap.set('#s3b .ed',{strokeDashoffset:1,strokeDasharray:1});gsap.set('#s3b .pk',{opacity:0});
 function vol(id,to,t){var o=D.counter($(id),function(v){return String(Math.round(v)).replace(/\B(?=(\d{3})+$)/,'\u202f')});tl.to(o,{v:to,duration:1.4,ease:'power2.out'},t)}
 function net(s,t){var q='#s3b .st'+s;
  if(s)tl.to('#e'+s,{backgroundColor:'#0c1030',borderColor:'#3a4390',duration:.5},t);
  tl.to('#e'+(s+1),{backgroundColor:'#3446d8',borderColor:'#aebaff',duration:.5},t);
  tl.to(q+'.ed',{strokeDashoffset:0,duration:1.1,stagger:.12,ease:'power2.inOut'},t);
  tl.to(q+'.nd',{opacity:1,scale:1,duration:.55,stagger:.14,ease:'back.out(1.7)'},t+.25);
  tl.to(q+'.pk',{opacity:1,duration:.4},t+1.3)}
 function bars(k,pc,ml,t){var cls=k==='a'?['sb1','sg1','sy1']:k==='b'?['sb2','sg2','sy2']:['sb3','sg3','sy3'];
  cls.forEach(function(c,i){tl.to('.'+c,{width:pc[i]+'%',duration:1.4,ease:'power3.inOut'},t+.2+i*.12);cnt('v'+(i+1)+k,ml[i],0,t+.3+i*.12,1.5);
   if(pc[i]>20)(function(id,v){var s=$(id);s.textContent=fr(v,1)+' %'})('p'+(i+1)+k,pc[i])});
  gsap.set('.sp',{opacity:0});tl.to('#p2'+k+',#p3'+k,{opacity:1,duration:.5},t+1.4)}
 function mrow(r,v,t){var row=$('s9b').querySelectorAll('.mr')[r-1];
  tl.fromTo(row.querySelector('.ln'),{scaleX:0},{scaleX:1,duration:1,ease:'power3.inOut'},t);
  tl.fromTo(row.querySelector('.nm'),{x:-40},{x:0,duration:.8,ease:'back.out(1.6)'},t);
  v.forEach(function(x,i){cnt('q'+r+(i+1),x,0,t+.3+i*.12,1.3)})}
 function dice(r,a,b,t){[['a',a],['b',b]].forEach(function(x,i){tl.to('#d'+r+x[0],{width:(x[1]*100)+'%',duration:1.3,ease:'power3.out'},t+.2+i*.15);cnt('n'+r+x[0],x[1],3,t+.2+i*.15,1.3)})}

 var prev=null;
 SC.forEach(function(S,i){
  var sc=$(S.id);B.scene(S.n,S.num);gsap.set(sc,{autoAlpha:0,scale:1.025,y:18,filter:'blur(14px)'});
  var title=sc.querySelector('h1,h2'),chars=title?D.split(title):[],kick=sc.querySelector('.kick');
  var all=[].slice.call(sc.querySelectorAll('.a'));
  var steps=[];all.forEach(function(el){var k=+(el.dataset.s||0);(steps[k]=steps[k]||[]).push(el)});
  if(i===0){var big=sc.querySelector('.big'),who=sc.querySelector('.who');steps[0]=(steps[0]||[]).concat([big,who])}
  /* états de départ */
  gsap.set(chars,{opacity:0,y:50});if(kick)gsap.set(kick,{opacity:0,y:20});
  [].concat.apply([],steps.filter(Boolean)).forEach(function(el){if(!el)return;
   if(el.classList.contains('fig'))gsap.set(el,{opacity:1,clipPath:'inset(-60px 100% -120px -60px)'});
   gsap.set(el,{opacity:el.classList.contains('fig')?1:0,y:el.classList.contains('fig')?0:36});
   if(el.classList.contains('fig'))gsap.set(el.querySelector('img'),{scale:1.14,opacity:0})});
  var ec=sc.querySelectorAll('.fig');
  var all_=[];for(var q=0;q<Math.max(steps.length,1);q++)all_.push(q);
  var plan=S.plan||(S.one?[all_]:S.steps.map(function(_,k){return[k]}));
  var notes=S.plan||!S.one?S.steps:[S.steps.join(' ')];
  plan.forEach(function(ks,b){
   var t=B.t();
   if(b===0){
    if(prev)tl.to(prev,{autoAlpha:0,y:-34,scale:1.012,filter:'blur(9px)',duration:.58,ease:'power3.in'},t);
    var t0=t+(prev?.5:0);
    tl.to(sc,{autoAlpha:1,scale:1,y:0,filter:'blur(0px)',duration:.82,ease:'power3.out'},t0);
    if(kick)tl.to(kick,{opacity:1,y:0,duration:.6,ease:'power2.out'},t0);
    tl.to(chars,{opacity:1,y:0,duration:.8,stagger:.025,ease:'power3.out'},t0+.1);
    tl.to(C,S.bg,t0).to(C,{spin:.2+i*.04,duration:2},t0);
    if(S.sh&&S.sh[0]!=null)shape(S.sh[0],t0);
    t=t0+.25;
   }
   ks.forEach(function(k,ii){var tk=t+ii*(S.one?.75:0);
    (steps[k]||[]).forEach(function(el,j){
     if(el.classList.contains('fig')){
      tl.to(el,{clipPath:'inset(-60px -60px -120px -60px)',duration:1,ease:'power3.inOut'},tk+j*.12)
        .to(el.querySelector('img'),{scale:1,opacity:1,duration:1.2,ease:'power3.out'},tk+j*.12);
     }else tl.to(el,{opacity:1,y:0,duration:.7,ease:'power3.out'},tk+j*.12);
    });
    if(H[S.id]&&H[S.id][k])H[S.id][k](tk);
    if(k>0&&S.sh&&S.sh[k]!=null){shape(S.sh[k],tk);if(S.mv&&S.mv[k])tl.to(C,Object.assign({duration:1.6,ease:'power2.inOut'},S.mv[k]),tk)}
   });
   B.beat(S.n+(plan.length>1?' '+(b+1)+'/'+plan.length:''),notes[b]||'');
  });
  prev=sc;
 });
 Deck.slot('afterTest',B);
});

