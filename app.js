'use strict';(()=>{
const API=window.VITO_API||'https://script.google.com/macros/s/AKfycbx0IdX0-6CO0NghZP952MlTawIN4--IKQSBx9A28foG8c-GQ8TJg6xJV9TQM374KhQ/exec';
const $=i=>document.getElementById(i),ls={get(k){try{return localStorage.getItem('vito.'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('vito.'+k,v);return true}catch(e){return false}},del(k){try{localStorage.removeItem('vito.'+k)}catch(e){}}};
const J=JSON.stringify,js=s=>{try{return JSON.parse(s)}catch(e){return null}};
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),inApp=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
let prompt=null,up0=false,tok=ls.get('t'),L=js(ls.get('load')),up=false,writes=0,seq=0,timer=0,wait=0,ask=null,subs={},dead=false;
const call=async(a,o={},ms=45000)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(API,{method:'POST',body:JSON.stringify({a,t:tok,...o}),credentials:'omit',signal:c.signal});const j=js(await r.text());if(!r.ok||!j)throw Error('no answer');return j}finally{clearTimeout(t)}};

/* ---- signing in ---- */
let wake=null;document.addEventListener('visibilitychange',()=>wake?.(!document.hidden));addEventListener('pageshow',e=>{if(e.persisted)wake?.(true)});
const FP='<p class="fp">© 2026 John G. Adams. All rights reserved. Private and confidential.</p>',PIC='<img src="icon-192.png" alt="Coach Vito">';
const card=h=>{$('vt').hidden=false;$('vt').style.display='';$('vt').innerHTML=`<div class="vc">${h}${FP}</div>`};
const msg=()=>document.querySelector('#vt .ms')?.textContent||'';const say=t=>{const m=document.querySelector('#vt .ms');if(m)m.textContent=t};
const steps=()=>ios?['Tap the <b>Share</b> button. It’s the square with the arrow pointing up. If you don’t see it, tap the three dots first.','Scroll down and tap <b>Add to Home Screen</b>.','Tap <b>Add</b>.','Go to your home screen, find my face, and tap it. Sign in there.','Want me at the bottom of the screen, with your favorites? Hold your finger on my face, then drag me down there.']
 :/Android/.test(ua)?['Tap the <b>three dots</b> at the top of the screen.','Tap <b>Add to Home screen</b> or <b>Install app</b>.','Tap <b>Install</b>. My face shows up with your other apps.','Want me at the bottom of the screen? Hold your finger on my face, then drag me down there.']
 :/Macintosh/.test(ua)&&!/Chrome|Edg/.test(ua)&&/Safari/.test(ua)?['At the top of the screen, click <b>File</b>.','Click <b>Add to Dock</b>.','Click <b>Add</b>. My face shows up in your Dock.']
 :/Firefox/.test(ua)?['Open this same page in Chrome, Edge or Safari. Firefox can’t add apps on a computer.','Or bookmark this page. It works the same.']
 :['Look at the right end of the <b>address bar</b>, where the web address is.','Click the little <b>screen with a down arrow</b>.','Click <b>Install</b>. I get my own window and my own icon.','Want to keep me handy? '+(/Windows/.test(ua)?'Right-click my face at the bottom of the screen and pick <b>Pin to taskbar</b>.':'Right-click my face in the Dock, go to <b>Options</b>, and pick <b>Keep in Dock</b>.')];
const list=()=>`<ol>${steps().map(s=>`<li>${s}</li>`).join('')}</ol>`;
const wants=/[?&]get\b/.test(location.search);
const share=async b=>{b.disabled=true;b.textContent='Sending…';try{const r=await call('mailme');b.textContent=r.ok?'It’s in your email. Open it on the other device.':r.error=='slow'?'I already sent you a few today. Look in your email.':'I was busy. Try again.'}catch(e){b.textContent='No answer. Try again.'}b.disabled=false};
const getCard=()=>{const go=()=>{history.replaceState(null,'',location.pathname);if(!tok)ls.set('skip','1');start()};
 if(inApp)return go();
 card(`${PIC}<h1>Get the <em>app</em></h1><p>It’s free. It takes ten seconds. You don’t need an account with anybody.</p><button type="button" class="go" id="one" hidden>Put it on this device</button><div id="hand">${list()}</div>${ios?'<p>Don’t see <b>Add to Home Screen</b>? Open this page in Safari.</p>':''}<button type="button" class="ln">Skip it. Use me right here</button>`);
 const show=()=>{const o=$('one');if(!o)return;o.hidden=!prompt;$('hand').hidden=!!prompt};show();getCard.show=show;
 $('one').onclick=async()=>{const p=prompt;if(!p)return show();prompt=null;p.prompt();const c=await p.userChoice.catch(()=>null);if(c?.outcome=='accepted')card(`${PIC}<h1>I’m <em>in</em></h1><p>Look for my face with your other apps. Open me from there and sign in.</p>`);else show()};
 document.querySelector('#vt .ln').onclick=go};
const first=()=>{if(ios&&!inApp&&!ls.get('skip')){card(`${PIC}<h1>Put me on your <em>home screen</em></h1><p>Do this first. It takes ten seconds.</p>${list()}<button type="button" class="ln">Skip it. Use me right here</button>`);document.querySelector('#vt .ln').onclick=()=>{ls.set('skip','1');first()};return}
 card(`${PIC}<h1>Who’s <em>knocking?</em></h1><p>This table seats three. Type your email and I’ll send you a code. You do this one time on each device.</p><form><label>Your email<input type="email" name="email" autocomplete="email" autocapitalize="off" spellcheck="false" required></label><button class="go">Send my code</button><p class="ms" role="status"></p></form>`);
 const f=document.querySelector('#vt form');f.email.value=ls.get('email')||'';f.onsubmit=async e=>{e.preventDefault();const em=f.email.value.trim(),b=f.querySelector('.go');if(!em)return;b.disabled=true;say('Sending…');
  /* Straight to the code screen, saved first, so he can run to his email the second he hits the button. */
  const q={em,id:[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join(''),n:6,till:Date.now()+15*6e4};ls.set('email',em);ls.set('ask',J(q));code(q);say('Sending your code…');
  const mine=()=>js(ls.get('ask'))?.id==q.id||!ls.get('ask');try{const r=await call('code',{email:em,id:q.id});if(mine()&&/^Sending/.test(msg()))say(r.ok?'Sent. Use the newest email.':'I was busy for a second. If no code shows up, ask for a new one.')}catch(x){if(mine()&&/^Sending/.test(msg()))say('I didn’t hear back. If a code shows up, type it here. If not, check your internet and ask for a new one.')}}};
const code=({em,id,n:N})=>{card(`${PIC}<h1>Check your <em>email</em></h1><p>If <b></b> is on my list, a code from Vito is on its way. Give it a minute, and look in your junk mail too. Nothing after that? Wait an hour and try again.</p><form><label>The ${N==6?'six':'eight'} numbers<input class="cd" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="60" required></label><button type="button" class="ln clr" hidden>Clear the numbers</button><button class="go">Let me in</button><p class="ms" role="status"></p></form><button type="button" class="ln">Use a different email, or send a new code</button>`);
 document.querySelector('#vt b').textContent=em;document.querySelector('#vt .ln:not(.clr)').onclick=()=>{ls.del('ask');wake=null;first()};const f=document.querySelector('#vt form');let busy=0;const num=()=>{const d=f.code.value.replace(/\D/g,'');return f.code.value.match(/(?<!\d)\d{6}(?!\d)/)?.[0]||d};
 /* A wrong code gets a brand-new empty box, so nobody is ever stuck with bad numbers in it. */
 const typed=()=>{f.querySelector('.clr').hidden=!f.code.value;if(num().length==N)go()};
 const fresh=(keep='',now=true)=>{const o=f.code,n=o.cloneNode(false);o.blur();n.removeAttribute('value');n.value=keep;n.oninput=typed;
  /* iPads: after he leaves for his email and comes back, the old box still thinks it has the keyboard and goes dead. Let go of it, so his tap opens the keyboard again. */
  n.addEventListener('pointerdown',()=>{if(document.activeElement===n&&away){away=false;n.blur()}});
  o.replaceWith(n);f.querySelector('.clr').hidden=!keep;if(now)n.focus()};
 let away=false;wake=on=>{if(!f.isConnected)return;if(busy){if(!on){away=true;f.code.blur()}return}if(!on){away=true;f.code.blur();return}fresh(f.code.value,!ios)};
 const go=async()=>{const c=num(),b=f.querySelector('.go');if(busy)return;if(c.length!=N)return say(N==6?'It’s six numbers.':'It’s eight numbers.');busy=1;b.disabled=true;say('Checking…');
  try{const r=await call('enter',{email:em,code:c,id});if(r.t){ls.del('ask');wake=null;tok=r.t;if(!ls.set('t',tok))setTimeout(()=>bar('This browser won’t let me remember you. Turn off private browsing.'),6000);return start()}if(r.error=='wrong'){if(ios&&(away||document.activeElement!==f.code))fresh('',false);else{f.code.value='';typed();if(!ios)f.code.focus()}say('That’s not it, or it’s too old. I cleared the box. Use the newest email, or ask for a new code.')}else say('I was busy for a second. Try again.')}catch(x){say('No answer. Check your internet and try again.')}busy=0;b.disabled=false};
 f.onsubmit=e=>{e.preventDefault();go()};f.querySelector('.clr').onclick=()=>{f.code.value='';typed();f.code.focus();say('')};fresh('',!ios)};
const wipe=()=>{for(const k of['t','load','board','boardid','pics','picid','email','seen','ask','out','at'])ls.del(k);tok=null;L=null};
const kicked=()=>{if(dead)return;dead=true;if(ls.get('t')==tok||!ls.get('t'))wipe();location.reload()};

/* ---- the board ---- */
const bar=t=>{$('off').hidden=!t;$('off').textContent=t||'';if(up0)offer()};
/* Everything he changes is written down on this device first and crossed off only when it is safely saved. */
let held=js(ls.get('out'))||{};const keepOut=()=>ls.set('out',J(held)),had=(c,id)=>(L.docs[c]||[]).find(x=>(c=='goals'?x.who.toLowerCase():x.id)==id)||(c=='goals'?L.data.goals.find(x=>x.who.toLowerCase()==id):null)||null;
const hold=(path,doc)=>{const[c,id]=path.split('/'),h=held[path];held[path]={doc:structuredClone(doc),base:h?h.base:structuredClone(had(c,id)),v:h?h.v:L.vers?.[path]||''};keepOut()};
const view=c=>{const m=new Map((L.docs[c]||[]).map(v=>[c=='goals'?v.who.toLowerCase():v.id,v]));for(const path in held){const[k,id]=path.split('/'),h=held[path];if(k!=c)continue;if(!h.doc)m.delete(id);else m.set(id,c=='goals'?both(h.base||{},h.doc,had(c,id)||{}):h.doc)}return[...m.values()]};
const docs=c=>view(c).map(v=>({id:c=='goals'?v.who.toLowerCase():v.id,exists:true,data:()=>structuredClone(v)}));
const fire=c=>subs[c]?.({metadata:{fromCache:!up},docs:docs(c)});
const store=()=>ls.set('load',JSON.stringify(L));
const local=(p,v)=>{const[c,id]=p.split('/'),a=L.docs[c]=(L.docs[c]||[]).filter(x=>(c=='goals'?x.who.toLowerCase():x.id)!=id);if(v)a.push(structuredClone(v));L.rev='';store();setTimeout(()=>fire(c),0)};
/* Two devices changed the same list: keep what each one changed. b = what we both started from, m = mine, t = theirs. */
const both=(b,m,t)=>{const o={who:m.who};for(const k of['business','personal']){const x=a=>new Map((a?.[k]||[]).map(g=>[g.id,g])),B=x(b),M=x(m),T=x(t),kept=(a,c)=>J([...a.keys()].filter(i=>B.has(i)&&c.has(i)));
  const one=id=>{const g=M.get(id),h=T.get(id),z=B.get(id);if(g&&h){const r={...h};for(const f of['t','more'])if((g[f]||'')!=(z?.[f]||''))r[f]=g[f];if((g.done||'')!=(z?.done||''))for(const f of['done','after','at'])if(g[f])r[f]=g[f];else delete r[f];return r}if(g)return!z||J([g.t,g.more||'',g.done||''])!=J([z.t,z.more||'',z.done||''])?g:null;return z?null:h};
  const mine=kept(M,T)!=kept(B,T)&&kept(M,B)!=kept(B,M),lead=mine?M:T,rest=mine?T:M,ids=[...lead.keys()],src=[...rest.keys()];
  src.forEach((id,i)=>{if(ids.includes(id))return;const p=src.slice(0,i).reverse().find(q=>ids.includes(q));ids.splice(p===undefined?0:ids.indexOf(p)+1,0,id)});
  o[k]=ids.map(one).filter(Boolean)}return o};
const write=async(a,path,doc)=>{if(!held[path])hold(path,doc);const sent=J(doc??null);writes++;try{let h=held[path],v=h.v,base=h.base||{},out=doc,r;
  for(let n=0;n<5;n++){r=await call(a,{path,doc:out,v});if(r.error!='stale')break;out=both(base,out,r.doc);base=r.doc;v=r.v}
  if(r.error=='signin'){kicked();throw 0}
  if(r.error=='what'||r.error=='notyours'){delete held[path];keepOut()}
  if(r.error=='long')bar('That list is too long to save. Shorten some of the details.');
  if(!r.ok)throw Error(r.error);seq++;if(up)bar('');(L.vers??={})[path]=r.v||'';
  h=held[path];if(h)if(J(h.doc??null)==sent)delete held[path];else{h.base=structuredClone(doc);h.v=J(out??null)==sent?r.v||'':''}keepOut();local(path,out)}finally{writes--}};
/* Left over from last time: closed too fast, or no internet. */
const resend=async()=>{if(writes)return;for(const path of Object.keys(held)){const h=held[path];if(!h)continue;try{await write(h.doc?'set':'del',path,structuredClone(h.doc))}catch(e){return}}};
window.VITO={hold,kept:p=>p in held,get me(){return L.who},data:async()=>{const d=structuredClone(L.data);d.photos={};for(const p of d.people)if(pics[p])d.photos[p]=pics[p];
 d.goals=d.goals.map(g=>view('goals').find(x=>x.who==g.who&&held['goals/'+g.who.toLowerCase()])?{...g,...view('goals').find(x=>x.who==g.who)}:g);for(const x of d.interest)if(x.lists){const g=L.docs.goals.find(y=>y.who==x.lists)||d.goals.find(y=>y.who==x.lists);if(g)x.details=['business','personal'].map(k=>`${k[0].toUpperCase()+k.slice(1)} goals, biggest first:\n${g[k].filter(y=>y.t.trim()&&!y.done).map((y,i)=>`${i+1}. ${y.t}`).join('\n')}`).join('\n\n')}return d},
 use:async n=>n=='user'?{isOwner:async()=>L.owner,canEdit:async()=>true}:n=='db'?{doc:p=>({set:v=>write('set',p,v),delete:()=>write('del',p,null)}),collection:c=>({onSnapshot:f=>{subs[c]=f;setTimeout(()=>fire(c),0);return()=>{}}})}:null,
 every:f=>setInterval(f,1000),out:async()=>{if(!confirm(Object.keys(held).length?'Something you changed isn’t saved yet. Sign out anyway and lose it?':'Sign out on this device?'))return;let bye=tok;try{const r=await call('out',{},8000);if(r.ok||r.error=='signin')bye=''}catch(e){}wipe();if(bye)ls.set('bye',bye);location.reload()}};
let pics=js(ls.get('pics'))||{};
const mount=async()=>{let h=ls.get('boardid')==L.board&&ls.get('board');const need=[];if(!h)need.push(call('board',{id:L.board}).then(r=>{if(!r.html)throw Error('board');h=r.html;ls.set('board',h);ls.set('boardid',L.board)}));
 if(ls.get('picid')!=L.pics){const get=call('pics').then(r=>{if(!r.pics)throw Error('pics');pics=r.pics;if(ls.set('pics',JSON.stringify(pics)))ls.set('picid',L.pics);if(up0&&late)later()}).catch(()=>{});let late=!1;if(!h||!pics.John)need.push(Promise.race([get,new Promise(r=>setTimeout(()=>{late=!0;r()},h?1500:9000))]))}
 await Promise.all(need);$('vt').hidden=true;$('vt').style.display='none';const t=document.createElement('template');t.innerHTML=h.replaceAll('{{VITO}}',pics.Vito||'icon-512.png');const code=[...t.content.querySelectorAll('script')].map(s=>{s.remove();return s.textContent});$('board').replaceChildren(t.content);for(const c of code){const s=document.createElement('script');s.textContent=c;document.body.append(s)}up0=true;offer();try{const a=js(sessionStorage.getItem('vito.at'));sessionStorage.removeItem('vito.at');if(a)setTimeout(()=>{if(a[0])document.querySelector(`.mug[data-p="${a[0]}"]`)?.click();for(const k of a[3]||[])document.querySelector(`#gl [data-k="${k}"] .plus[aria-expanded=false]`)?.click();if(a[2])$('gate').click();for(const id of a[4]||[])document.querySelector(`#agn .bu[aria-controls="${id}"]`)?.click();setTimeout(()=>scrollTo({top:a[1],behavior:'instant'}),30)},60);setTimeout(resend,1500)}catch(e){}};
const typing=()=>writes||Object.keys(held).length||document.activeElement?.matches?.('textarea,input')||document.querySelector('dialog[open]')||(!document.hidden&&Date.now()-touched<20000);
const spot=()=>{const q=(a,f)=>[...document.querySelectorAll(a)].map(f);return[document.querySelector('.mug[aria-expanded=true]')?.dataset.p||'',scrollY,$('gate')?.getAttribute('aria-expanded')=='true',q('#gl .plus[aria-expanded=true]',x=>x.closest('.gc').dataset.k),q('#agn .bu[aria-expanded=true]',x=>x.getAttribute('aria-controls'))]};
const later=()=>{clearTimeout(wait);wait=setTimeout(()=>{if(typing())return later();try{sessionStorage.setItem('vito.at',J(spot()))}catch(e){}location.reload()},typing()?3000:50)};
const pull=async()=>{if(ask)return ask;const s=seq;return ask=(async()=>{try{const r=await call('load',{rev:L?.rev||''});if(r.error=='signin')return kicked();if(r.error)throw Error(r.error);
  const was=up;up=true;bar('');ls.set('seen',Date.now());if(writes||s!=seq){up=was||true;return}
  if(r.same){if(!was&&up0){fire('goals');fire('status')}return}
  const old=L;L=r;store();if(!up0)return;
  if(JSON.stringify(old.data)!=JSON.stringify(r.data)||old.board!=r.board||old.pics!=r.pics)return later();
  for(const c of['goals','status'])if(!was||JSON.stringify(old.docs[c])!=JSON.stringify(r.docs[c]))fire(c)}
 catch(e){up0&&bar(navigator.onLine===false?'No internet. This is the last board I had.':'I can’t reach the board right now. I’ll keep trying.');throw e}finally{ask=null}})()};
let touched=0;for(const t of['pointerdown','keydown','wheel','touchmove'])addEventListener(t,()=>{touched=Date.now()},{passive:true,capture:true});
const beat=()=>{clearTimeout(timer);timer=setTimeout(async()=>{if(!document.hidden&&tok){await pull().catch(()=>{});if(up&&Object.keys(held).length&&Date.now()-touched>6000)await resend()}beat()},up?45000:12000)};
const bye=async()=>{const t=ls.get('bye');if(t)try{const r=await call('out',{t});if(r.ok||r.error=='signin')ls.del('bye')}catch(e){}};
const start=async()=>{bye();if(tok&&Date.now()-(+ls.get('seen')||Date.now())>12096e5)for(const k of['load','board','boardid','pics','picid'])ls.del(k),k=='load'&&(L=null);if(!tok){const q=js(ls.get('ask'));if(q&&q.till>Date.now())return code(q);ls.del('ask');return first()}const had=L&&L.data&&ls.get('boardid')==L.board&&ls.get('board');
 if(had){await mount();pull().catch(()=>{});return beat()}
 card(`${PIC}<h1>Setting the <em>table…</em></h1><p class="ms" role="status"></p>`);
 for(let n=0;!dead;n++){try{await pull();if(!L?.data)throw 0;await mount();return beat()}catch(e){if(dead)return;say('No answer yet. Check your internet. I’m trying again.');await new Promise(r=>setTimeout(r,Math.min(3000*(n+1),15000)))}}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tok&&up0){pull().catch(()=>{});beat()}});addEventListener('online',()=>{if(tok&&up0)pull().catch(()=>{})});

/* ---- putting it on the device ---- */
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;offer();getCard.show?.()});addEventListener('appinstalled',()=>{$('get').hidden=true;ls.set('noget','1')});
const offer=()=>{$('foot').hidden=!up0;$('get').hidden=!$('off').hidden||inApp||!up0||!!ls.get('noget')};
$('gn').onclick=()=>{ls.set('noget','1');offer()};
const how=()=>{const w=$('how');w.innerHTML=`<div class="vc"><h1>Get the <em>app</em></h1>${inApp?'':`<h2>On this one</h2><button type="button" class="go" id="g1"${prompt?'':' hidden'}>Put it on this device</button>${prompt?'':list()}`}<h2>On another one</h2><p>On the other phone, iPad or computer, open any letter from me and hit <b>Get the app</b>. Can’t find one?</p><button type="button" class="ln" id="g2">Email me the app</button><h2>Signing out</h2><button type="button" class="ln" id="g5">Sign me out here</button><button type="button" class="ln" id="g4">Sign me out everywhere</button><button type="button" class="go" id="g3">Got it</button></div>`;
 if($('g1'))$('g1').onclick=inst;$('g2').onclick=()=>share($('g2'));$('g3').onclick=()=>w.close();$('g5').onclick=()=>window.VITO.out();$('g4').onclick=async()=>{if(!confirm('Sign out on every device, this one too?'))return;try{const r=await call('outall');if(r.ok||r.error=='signin')return kicked()}catch(e){}$('g4').textContent='No answer. Try again.'};if(!w.open)w.showModal()};
const inst=async()=>{const p=prompt;if(!p)return how();prompt=null;p.prompt();const c=await p.userChoice.catch(()=>null);if(c?.outcome=='accepted'){$('get').hidden=true;if($('how').open)$('how').close()}};
$('gy').onclick=()=>prompt?inst():how();$('gf').onclick=how;
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
wants?getCard():start();
})();
