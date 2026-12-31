'use strict';(()=>{
const API=window.VITO_API||'https://script.google.com/macros/s/AKfycbx0IdX0-6CO0NghZP952MlTawIN4--IKQSBx9A28foG8c-GQ8TJg6xJV9TQM374KhQ/exec';
const $=i=>document.getElementById(i),ls={get(k){try{return localStorage.getItem('vito.'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('vito.'+k,v);return true}catch(e){return false}},del(k){try{localStorage.removeItem('vito.'+k)}catch(e){}}};
const js=s=>{try{return JSON.parse(s)}catch(e){return null}};
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),inApp=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
let prompt=null,tok=ls.get('t'),L=js(ls.get('load')),up=false,writes=0,seq=0,timer=0,wait=0,ask=null,subs={},dead=false;
const call=async(a,o={},ms=45000)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(API,{method:'POST',body:JSON.stringify({a,t:tok,...o}),credentials:'omit',signal:c.signal});const j=js(await r.text());if(!r.ok||!j)throw Error('no answer');return j}finally{clearTimeout(t)}};

/* ---- signing in ---- */
const FP='<p class="fp">© 2026 John G. Adams. All rights reserved. Private and confidential.</p>',PIC='<img src="icon-192.png" alt="Coach Vito">';
const card=h=>{$('vt').hidden=false;$('vt').style.display='';$('vt').innerHTML=`<div class="vc">${h}${FP}</div>`};
const say=t=>{const m=document.querySelector('#vt .ms');if(m)m.textContent=t};
const steps=()=>ios?['Tap the <b>Share</b> button. It’s the square with the arrow pointing up. If you don’t see it, tap the three dots first.','Scroll down and tap <b>Add to Home Screen</b>.','Tap <b>Add</b>.','Go to your home screen, find my face, and tap it. Sign in there.','Want me at the bottom of the screen, with your favorites? Hold your finger on my face, then drag me down there.']
 :/Android/.test(ua)?['Tap the <b>three dots</b> at the top of the screen.','Tap <b>Add to Home screen</b> or <b>Install app</b>.','Tap <b>Install</b>. My face shows up with your other apps.','Want me at the bottom of the screen? Hold your finger on my face, then drag me down there.']
 :/Macintosh/.test(ua)&&!/Chrome|Edg/.test(ua)&&/Safari/.test(ua)?['At the top of the screen, click <b>File</b>.','Click <b>Add to Dock</b>.','Click <b>Add</b>. My face shows up in your Dock.']
 :/Firefox/.test(ua)?['Open this same page in Chrome, Edge or Safari. Firefox can’t add apps on a computer.','Or bookmark this page. It works the same.']
 :['Look at the right end of the <b>address bar</b>, where the web address is.','Click the little <b>screen with a down arrow</b>.','Click <b>Install</b>. I get my own window and my own icon.','Want to keep me handy? '+(/Windows/.test(ua)?'Right-click my face at the bottom of the screen and pick <b>Pin to taskbar</b>.':'Right-click my face in the Dock, go to <b>Options</b>, and pick <b>Keep in Dock</b>.')];
const list=()=>`<ol>${steps().map(s=>`<li>${s}</li>`).join('')}</ol>`;
const ADDR='https://john-g-adams.github.io/coach-vito/',wants=/[?&]get\b/.test(location.search);
const share=async b=>{const u=ADDR+'?get';try{if(navigator.share&&(ios||/Android/.test(ua)))return await navigator.share({title:'Coach Vito',url:u});await navigator.clipboard.writeText(u);b.textContent='Copied. Now paste it in an email or a text to yourself'}catch(e){if(e?.name!='AbortError')b.textContent=u.replace('https://','')}};
const getCard=()=>{const go=()=>{history.replaceState(null,'',location.pathname);if(tok)start();else{ls.set('skip','1');first()}};
 if(inApp)return go();
 card(`${PIC}<h1>Get the <em>app</em></h1><p>It’s free. It takes ten seconds. You don’t need an account with anybody.</p><button type="button" class="go" id="one" hidden>Put it on this device</button><div id="hand">${list()}</div>${ios?'<p>Don’t see <b>Add to Home Screen</b>? Open this page in Safari.</p>':''}<button type="button" class="ln">Skip it. Use me right here</button>`);
 const show=()=>{const o=$('one');if(!o)return;o.hidden=!prompt;$('hand').hidden=!!prompt};show();getCard.show=show;
 $('one').onclick=async()=>{const p=prompt;if(!p)return show();prompt=null;p.prompt();const c=await p.userChoice.catch(()=>null);if(c?.outcome=='accepted')card(`${PIC}<h1>I’m <em>in</em></h1><p>Look for my face with your other apps. Open me from there and sign in.</p>`);else show()};
 document.querySelector('#vt .ln').onclick=go};
const first=()=>{if(ios&&!inApp&&!ls.get('skip')){card(`${PIC}<h1>Put me on your <em>home screen</em></h1><p>Do this first. It takes ten seconds.</p>${list()}<button type="button" class="ln">Skip it. Use me right here</button>`);document.querySelector('#vt .ln').onclick=()=>{ls.set('skip','1');first()};return}
 card(`${PIC}<h1>Who’s <em>knocking?</em></h1><p>This table seats three. Type your email and I’ll send you a code. You do this one time on each device.</p><form><label>Your email<input type="email" name="email" autocomplete="email" autocapitalize="off" spellcheck="false" required></label><button class="go">Send my code</button><p class="ms" role="status"></p></form>`);
 const f=document.querySelector('#vt form');f.email.value=ls.get('email')||'';f.onsubmit=async e=>{e.preventDefault();const em=f.email.value.trim(),b=f.querySelector('.go');if(!em)return;b.disabled=true;say('Sending…');
  try{const r=await call('code',{email:em});if(r.ok){ls.set('email',em);return code(em)}say(r.error=='slow'?'That’s a lot of codes. Take a break and try again in an hour.':'I was busy for a second. Try again.')}catch(x){say('No answer. Check your internet and try again.')}b.disabled=false}};
const code=em=>{card(`${PIC}<h1>Check your <em>email</em></h1><p>If <b></b> is on my list, a code from Vito is on its way. Give it a minute, and look in your junk mail too.</p><form><label>The six numbers<input class="cd" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" required></label><button class="go">Let me in</button><p class="ms" role="status"></p></form><button type="button" class="ln">Use a different email, or send a new code</button>`);
 document.querySelector('#vt b').textContent=em;document.querySelector('#vt .ln').onclick=first;const f=document.querySelector('#vt form');f.code.focus();let busy=0;
 const go=async()=>{const c=f.code.value.replace(/\D/g,''),b=f.querySelector('.go');if(busy)return;if(c.length!=6)return say('It’s six numbers.');busy=1;b.disabled=true;say('Checking…');
  try{const r=await call('enter',{email:em,code:c});if(r.t){tok=r.t;if(!ls.set('t',tok))say('This browser won’t let me remember you. Turn off private browsing.');return start()}say(r.error=='wrong'?'That’s not it. Look again.':r.error=='old'?'That code is used up. Ask for a new one.':'I was busy for a second. Try again.')}catch(x){say('No answer. Check your internet and try again.')}busy=0;b.disabled=false};
 f.onsubmit=e=>{e.preventDefault();go()};f.code.oninput=()=>{if(f.code.value.replace(/\D/g,'').length==6)go()}};
const wipe=()=>{for(const k of['t','load','board','boardid','pics','picid'])ls.del(k);tok=null;L=null};
const kicked=()=>{if(dead)return;dead=true;wipe();location.reload()};

/* ---- the board ---- */
const bar=t=>{$('off').hidden=!t;$('off').textContent=t||''};
const docs=c=>(L.docs[c]||[]).map(v=>({id:c=='goals'?v.who.toLowerCase():v.id,exists:true,data:()=>structuredClone(v)}));
const fire=c=>subs[c]?.({metadata:{fromCache:!up},docs:docs(c)});
const store=()=>ls.set('load',JSON.stringify(L));
const local=(p,v)=>{const[c,id]=p.split('/'),a=L.docs[c]=(L.docs[c]||[]).filter(x=>(c=='goals'?x.who.toLowerCase():x.id)!=id);if(v)a.push(structuredClone(v));L.rev='';store();setTimeout(()=>fire(c),0)};
const write=async(a,path,doc)=>{writes++;try{const r=await call(a,{path,doc});if(r.error=='signin'){kicked();throw 0}if(r.error=='long')bar('That list is too long to save. Shorten some of the details.');if(!r.ok)throw Error(r.error);seq++;bar('');local(path,doc)}finally{writes--}};
window.VITO={get me(){return L.who},data:async()=>{const d=structuredClone(L.data);d.photos={};for(const p of d.people)if(pics[p])d.photos[p]=pics[p];
 for(const x of d.interest)if(x.lists){const g=L.docs.goals.find(y=>y.who==x.lists)||d.goals.find(y=>y.who==x.lists);if(g)x.details=['business','personal'].map(k=>`${k[0].toUpperCase()+k.slice(1)} goals, biggest first:\n${g[k].filter(y=>y.t.trim()&&!y.done).map((y,i)=>`${i+1}. ${y.t}`).join('\n')}`).join('\n\n')}return d},
 use:async n=>n=='user'?{isOwner:async()=>L.owner,canEdit:async()=>true}:n=='db'?{doc:p=>({set:v=>write('set',p,v),delete:()=>write('del',p,null)}),collection:c=>({onSnapshot:f=>{subs[c]=f;setTimeout(()=>fire(c),0);return()=>{}}})}:null,
 every:f=>setInterval(f,1000),out:async()=>{if(!confirm('Sign out on this device?'))return;try{await call('out',{},8000)}catch(e){}wipe();location.reload()}};
let pics=js(ls.get('pics'))||{};
const mount=async()=>{let h=ls.get('boardid')==L.board&&ls.get('board');const need=[];if(!h)need.push(call('board',{id:L.board}).then(r=>{if(!r.html)throw Error('board');h=r.html;ls.set('board',h);ls.set('boardid',L.board)}));
 if(ls.get('picid')!=L.pics)need.push(call('pics').then(r=>{if(!r.pics)throw Error('pics');pics=r.pics;if(ls.set('pics',JSON.stringify(pics)))ls.set('picid',L.pics)}).catch(()=>{}));
 await Promise.all(need);$('vt').hidden=true;$('vt').style.display='none';const t=document.createElement('template');t.innerHTML=h.replaceAll('{{VITO}}',pics.Vito||'icon-512.png');const code=[...t.content.querySelectorAll('script')].map(s=>{s.remove();return s.textContent});$('board').replaceChildren(t.content);for(const c of code){const s=document.createElement('script');s.textContent=c;document.body.append(s)}up0=true;offer();try{const a=js(sessionStorage.getItem('vito.at'));sessionStorage.removeItem('vito.at');if(a)setTimeout(()=>{if(a[0])document.querySelector(`.mug[data-p="${a[0]}"]`)?.click();scrollTo(0,a[1])},60)}catch(e){}};
let up0=false;
const typing=()=>writes||document.activeElement?.matches?.('textarea,input')||document.querySelector('dialog[open]')||/Not saved yet/.test($('gs')?.textContent||'');
const later=()=>{clearTimeout(wait);wait=setTimeout(()=>{if(typing())return later();try{sessionStorage.setItem('vito.at',JSON.stringify([document.querySelector('.mug[aria-expanded=true]')?.dataset.p||'',scrollY]))}catch(e){}location.reload()},typing()?3000:50)};
const pull=async()=>{if(ask)return ask;const s=seq;return ask=(async()=>{try{const r=await call('load',{rev:L?.rev||''});if(r.error=='signin')return kicked();if(r.error)throw Error(r.error);
  const was=up;up=true;bar('');if(writes||s!=seq){up=was||true;return}
  if(r.same){if(!was&&up0){fire('goals');fire('status')}return}
  const old=L;L=r;store();if(!up0)return;
  if(JSON.stringify(old.data)!=JSON.stringify(r.data)||old.board!=r.board||old.pics!=r.pics)return later();
  for(const c of['goals','status'])if(!was||JSON.stringify(old.docs[c])!=JSON.stringify(r.docs[c]))fire(c)}
 catch(e){up0&&bar(navigator.onLine===false?'No internet. This is the last board I had.':'I can’t reach the board right now. I’ll keep trying.');throw e}finally{ask=null}})()};
const beat=()=>{clearTimeout(timer);timer=setTimeout(async()=>{if(!document.hidden&&tok)await pull().catch(()=>{});beat()},up?45000:12000)};
const start=async()=>{if(!tok)return first();const had=L&&L.data&&ls.get('boardid')==L.board&&ls.get('board');
 if(had){await mount();pull().catch(()=>{});return beat()}
 card(`${PIC}<h1>Setting the <em>table…</em></h1><p class="ms" role="status"></p>`);
 for(let n=0;!dead;n++){try{await pull();if(!L?.data)throw 0;await mount();return beat()}catch(e){if(dead)return;say('No answer yet. Check your internet. I’m trying again.');await new Promise(r=>setTimeout(r,Math.min(3000*(n+1),15000)))}}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tok&&up0){pull().catch(()=>{});beat()}});addEventListener('online',()=>{if(tok&&up0)pull().catch(()=>{})});

/* ---- putting it on the device ---- */
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;offer();getCard.show?.()});addEventListener('appinstalled',()=>{$('get').hidden=true;ls.set('noget','1')});
const offer=()=>{$('foot').hidden=!up0;$('get').hidden=inApp||!up0||!!ls.get('noget')};
$('gn').onclick=()=>{ls.set('noget','1');offer()};
const how=()=>{const w=$('how');w.innerHTML=`<div class="vc"><h1>Get the <em>app</em></h1>${inApp?'':`<h2>On this one</h2><button type="button" class="go" id="g1"${prompt?'':' hidden'}>Put it on this device</button>${prompt?'':list()}`}<h2>On another one</h2><p>On the other phone, iPad or computer, open a letter from me and hit <b>Get the app</b>. Or send yourself the link:</p><button type="button" class="ln" id="g2">Send me the link</button><button type="button" class="go" id="g3">Got it</button></div>`;
 if($('g1'))$('g1').onclick=inst;$('g2').onclick=()=>share($('g2'));$('g3').onclick=()=>w.close();if(!w.open)w.showModal()};
const inst=async()=>{const p=prompt;if(!p)return how();prompt=null;p.prompt();const c=await p.userChoice.catch(()=>null);if(c?.outcome=='accepted'){$('get').hidden=true;if($('how').open)$('how').close()}};
$('gy').onclick=()=>prompt?inst():how();$('gf').onclick=how;
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
wants?getCard():start();
})();
