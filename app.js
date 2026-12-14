// Все тексты: [English, Русский]. Пункты списков разделены |
const T={
home:['Home','Главная'],info:['About','О нас'],join:['Join the team','Стать сотрудником'],order:['Order','Сделать заказ'],support:['Support','Поддержка'],settings:['Settings','Настройки'],login:['Sign in','Войти'],logout:['Sign out','Выйти'],register:['Create account','Зарегистрироваться'],admin:['Admin panel','Админ-панель'],
hero:['We build games, mods and digital things','Создаём игры, моды и цифровые проекты'],
sub:['Pertim Studio is a young indie team. We also make bots, websites and scripts to order.','Pertim Studio — молодая инди-команда. А ещё делаем на заказ ботов, сайты и скрипты.'],
projects:['Our projects','Наши проекты'],
cards:['Indie game|In development. Our own game with its own world.|Mod pack|Coming soon. New mechanics for a favourite game.|Studio bot|Coming soon. A helper for community chats.','Инди-игра|В разработке. Наша игра со своим миром.|Сборка модов|Скоро релиз. Новые механики для любимой игры.|Бот студии|Скоро релиз. Помощник для чатов сообществ.'],
about:['We are just starting our company. We make games, mods, bots, websites and scripts.|If the studio starts earning, our team members will receive a share from the projects they worked on.|You can order your own project. We agree on the task and price, you pay a 50% deposit, we build it and show you the result, then you pay the rest and receive the files.|Questions? Sign in and write to support, or use the chat when ordering. We reply within 1 day.|No answer, or something does not work? Email pertim.studio@gmail.com.','Мы только начинаем создавать свою компанию. Делаем игры, моды, ботов, сайты и скрипты.|Если студия начнёт зарабатывать, участники команды будут получать долю от проектов, в которых они работали.|Вы можете заказать свой проект. Мы обсуждаем задачу и цену, вы вносите залог 50%, мы выполняем работу и показываем результат, затем вы оплачиваете остаток и получаете файлы.|Есть вопросы? Войдите и напишите в поддержку или в чат заказа. Отвечаем в течение 1 дня.|Нет ответа или что-то не получается? Пишите на pertim.studio@gmail.com.'],
tJoin:['We hire from age 14. Under 18, get a parent’s consent.|Pay is given only for projects you took part in, and only if that project earned money.|The money is split between participants; the owner’s share is 2.5 times a regular one. Example: owner + 3 people, 5500 earned: owner 2500, others 1000 each.|We may decline applications, for example when the team is full.|We may remove a member for a serious reason. Honestly done work on the last shared project is still paid.|Heavy AI use with so many errors that the work barely functions means no pay for it, even if someone else fixes it.|NDA: never share code, ideas or files before release. A leak means removal without pay and the blacklist.|Insults lead to the blacklist. Meet deadlines or warn us early.','Принимаем с 14 лет. Если вам нет 18, нужно согласие родителей.|Оплата положена только за проекты, в которых вы участвовали, и только если проект заработал деньги.|Деньги делятся между участниками; доля владельца в 2,5 раза больше обычной. Пример: владелец + 3 человека, заработано 5500: владельцу 2500, остальным по 1000.|Мы можем не принять заявку, например если команда уже набрана.|Мы можем исключить участника по весомой причине. Честно выполненная работа в последнем общем проекте всё равно оплачивается.|Если из-за чрезмерного использования ИИ в работе столько ошибок, что она почти не работает, она не оплачивается, даже если её исправит другой.|NDA: нельзя передавать код, идеи и файлы до релиза. За слив — исключение без выплаты и чёрный список.|За оскорбления — чёрный список. Соблюдайте сроки или предупреждайте заранее.'],
tOrder:['We agree on the task and price in writing before starting.|You pay a 50% deposit, then we begin.|If we cannot do the project, we refund you.|2–3 small fixes after the demo are free. Big changes beyond the original task cost extra.|You pay the rest after the demo. Refusing to pay for work that matches the agreement leads to the blacklist.|Insults lead to the blacklist.|Under 18, order only with a parent’s consent.','До начала работы письменно согласуем задачу и цену.|Вы вносите залог 50%, после этого мы начинаем.|Если мы не сможем выполнить проект, вернём деньги.|После демонстрации 2–3 мелкие правки бесплатны. Крупные изменения сверх ТЗ оплачиваются отдельно.|Остаток оплачивается после демонстрации. Отказ платить за работу, соответствующую договорённости, — чёрный список.|За оскорбления — чёрный список.|Если вам нет 18, заказ только с согласия родителей.'],
rules:['Terms','Условия'],agree:['I agree to the terms','Я согласен с условиями'],next:['Continue','Далее'],
nick:['Nickname','Никнейм'],mail:['Email','Почта'],who:['Nickname or email','Никнейм или почта'],pass:['Password (6+ characters)','Пароль (от 6 символов)'],pass2:['Repeat password','Повторите пароль'],code:['6-digit code from the email','6-значный код из письма'],send:['Send code','Отправить код'],check:['Confirm','Подтвердить'],
msg:['Your message','Ваше сообщение'],go:['Send','Отправить'],need:['Sign in to use this section','Войдите, чтобы открыть этот раздел'],
eNick:['Nickname: 3–20 letters, digits or _','Никнейм: 3–20 букв, цифр или _'],eTaken:['Nickname is taken','Никнейм занят'],ePass:['Passwords do not match or are too short','Пароли не совпадают или слишком короткие'],eCode:['Wrong or expired code','Код не верный или устарел'],eLogin:['Wrong login or password','Неверный логин или пароль'],eMail:['This email is invalid or already used','Почта неверна или уже занята'],eAny:['Something went wrong. Check the connection and try again','Что-то пошло не так. Проверьте связь и повторите'],eSetup:['Accounts are not set up yet: add keys to config.js','Аккаунты ещё не настроены: добавьте ключи в config.js'],sent:['Code sent, check your inbox and spam','Код отправлен, проверьте входящие и спам'],ok:['Done','Готово'],
verify:['Admin access: open the verification link we emailed, then sign in again','Для прав админа перейдите по ссылке из письма и войдите снова'],
accent:['Accent colour','Акцентный цвет'],orange:['Orange','Оранжевый'],teal:['Teal','Бирюзовый'],violet:['Violet','Фиолетовый'],size:['Text size','Размер шрифта'],anim:['Background animation','Анимация фона'],reset:['Reset settings','Сбросить настройки'],
black:['Blacklist','Чёрный список'],inbox:['Inbox','Входящие'],ban:['Add to blacklist','В чёрный список'],unban:['Remove from blacklist','Убрать из списка']};
const $=s=>document.querySelector(s),COL={orange:'#f4603f',teal:'#27aaa0',violet:'#9b7bff'},DEF={lang:'en',accent:'orange',size:16,anim:true};
let S={...DEF};try{S={...DEF,...JSON.parse(localStorage.pertim)}}catch(e){}
const t=k=>T[k][S.lang=='ru'?1:0],list=k=>t(k).split('|');
let auth,db,user=null,pending,stop=[];
if(!FIREBASE.apiKey.startsWith('YOUR')){firebase.initializeApp(FIREBASE);auth=firebase.auth();db=firebase.firestore();auth.onAuthStateChanged(u=>{user=u;render()})}
const isAdmin=()=>user&&user.email===ADMIN&&user.emailVerified;
const toast=k=>{$('#toast').textContent=t(k);setTimeout(()=>$('#toast').textContent='',4000)};
const inp=(id,k,type='text')=>`<input id="${id}" type="${type}" placeholder="${t(k)}" aria-label="${t(k)}">`;
const btn=(id,k,c='')=>`<button class="btn ${c}" id="${id}">${t(k)}</button>`;
const on=(id,f)=>{const e=$('#'+id);if(e)e.onclick=async()=>{e.disabled=true;try{await f()}catch(x){console.error(x);toast('eAny')}e.disabled=false}};
const composer=`<div class="log" id="log"></div><textarea id="text" rows="2"></textarea><div class="row"><input type="file" id="photo" accept="image/*">`;

function render(){
 stop.forEach(f=>f());stop=[];
 const p=location.hash.slice(1)||'home',app=$('#app');
 document.documentElement.lang=S.lang;document.documentElement.style.fontSize=S.size+'px';
 document.documentElement.style.setProperty('--accent',COL[S.accent]);document.body.classList.toggle('anim',S.anim);
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 document.querySelectorAll('[data-lang]').forEach(e=>e.classList.toggle('on',e.dataset.lang==S.lang));
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+p));
 $('#authLink').textContent=t(isAdmin()?'admin':user?'logout':'login');$('#authLink').href=isAdmin()?'#admin':'#auth';
 if(p=='home'){const c=list('cards');app.innerHTML=`<section class="hero"><div><h1>${t('hero')}</h1><p>${t('sub')}</p><a class="btn" href="#order">${t('order')}</a><a class="btn alt" href="#join">${t('join')}</a></div><img src="logo.png" alt="Pertim Studio"></section><h2>${t('projects')}</h2><div class="cards">${[0,2,4].map(i=>`<article class="card"><h3>${c[i]}</h3><p>${c[i+1]}</p></article>`).join('')}</div>`}
 else if(p=='info')app.innerHTML=`<div class="box"><h2>${t('info')}</h2>${list('about').map(x=>`<p>${x}</p>`).join('')}</div>`;
 else if(p=='settings'){app.innerHTML=`<div class="box"><h2>${t('settings')}</h2><label>${t('accent')}<select id="accent">${Object.keys(COL).map(k=>`<option value="${k}">${t(k)}</option>`).join('')}</select></label><label>${t('size')}<input id="size" type="range" min="14" max="20"></label><label><input id="anim" type="checkbox">${t('anim')}</label><br>${btn('reset','reset','alt')}</div>`;
  $('#accent').value=S.accent;$('#size').value=S.size;$('#anim').checked=S.anim;
  ['accent','size','anim'].forEach(k=>$('#'+k).onchange=e=>save({[k]:k=='anim'?e.target.checked:e.target.value}));on('reset',()=>save({...DEF,lang:S.lang}))}
 else if(p=='auth')authPage(app);
 else if(!user){app.innerHTML=`<div class="box"><h2>${t('need')}</h2><a class="btn" href="#auth">${t('login')}</a></div>`}
 else if(p=='admin'&&isAdmin())adminPage(app);
 else if(p=='support')chat(app,'support');
 else if(p=='join'||p=='order'){app.innerHTML=`<div class="box"><h2>${t('rules')}</h2><ol>${list(p=='join'?'tJoin':'tOrder').map(x=>`<li>${x}</li>`).join('')}</ol><label><input type="checkbox" id="yes">${t('agree')}</label><br><button class="btn" id="next" disabled>${t('next')}</button></div>`;
  $('#yes').onchange=e=>$('#next').disabled=!e.target.checked;on('next',()=>chat(app,p))}
 else location.hash='home';
}
function save(x){Object.assign(S,x);try{localStorage.pertim=JSON.stringify(S)}catch(e){}render()}

function authPage(app){
 if(user){app.innerHTML=`<div class="box"><p id="me"></p>${btn('out','logout')}</div>`;$('#me').textContent=user.email;on('out',()=>auth.signOut());return}
 app.innerHTML=`<div class="box"><h2>${t('login')}</h2>${inp('who','who')}${inp('pw','pass','password')}${btn('in','login')}</div>
 <div class="box"><h2>${t('register')}</h2>${inp('nick','nick')}${inp('mail','mail','email')}${inp('p1','pass','password')}${inp('p2','pass2','password')}${btn('send','send')}${inp('code','code')}${btn('check','check','alt')}</div>`;
 const v=id=>$('#'+id).value.trim(),nickDoc=n=>db.collection('nicks').doc(n.toLowerCase());
 on('in',async()=>{if(!auth)return toast('eSetup');let m=v('who');try{if(!m.includes('@'))m=(await nickDoc(m).get()).data().email;
   const {user:u}=await auth.signInWithEmailAndPassword(m,$('#pw').value);
   if(u.email===ADMIN&&!u.emailVerified){await u.sendEmailVerification();toast('verify')}location.hash='home'}catch(e){toast('eLogin')}});
 on('send',async()=>{if(!auth)return toast('eSetup');const nick=v('nick'),mail=v('mail').toLowerCase(),pw=$('#p1').value;
   if(!/^[\p{L}\d_]{3,20}$/u.test(nick))return toast('eNick');if(!/^\S+@\S+\.\S+$/.test(mail))return toast('eMail');
   if(pw.length<6||pw!==$('#p2').value)return toast('ePass');if((await nickDoc(nick).get()).exists)return toast('eTaken');
   const code=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e6).padStart(6,'0');
   await emailjs.send(MAIL.service,MAIL.template,{to_email:mail,nickname:nick,code},{publicKey:MAIL.publicKey});
   pending={nick,mail,pw,code,end:Date.now()+6e5,tries:5};toast('sent')});
 on('check',async()=>{const d=pending;if(!d||Date.now()>d.end||d.tries--<1||v('code')!==d.code)return toast('eCode');
   try{const {user:u}=await auth.createUserWithEmailAndPassword(d.mail,d.pw);await u.updateProfile({displayName:d.nick});
   await nickDoc(d.nick).set({uid:u.uid,email:d.mail});if(d.mail===ADMIN)await u.sendEmailVerification();
   pending=null;toast('ok');location.hash='home'}catch(e){toast('eMail')}});
}
// Фото сжимается и хранится прямо в Firestore (бесплатно)
async function shrink(f){const i=await createImageBitmap(f),k=Math.min(1,800/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.6)}
function talk(uid,type,from){
 const ref=db.collection('chats').doc(uid);$('#text').placeholder=t('msg');
 stop.push(ref.collection('messages').orderBy('at').onSnapshot(s=>{const log=$('#log');log.textContent='';s.forEach(d=>{const m=d.data(),e=document.createElement('div');e.className='msg'+(m.from==from?' me':'');e.textContent=(m.type?'['+t(m.type)+'] ':'')+m.text;if(m.img&&m.img.startsWith('data:image/')){const i=new Image();i.src=m.img;e.append(i)}log.append(e)});log.scrollTop=log.scrollHeight},()=>toast('eAny')));
 on('go',async()=>{const text=$('#text').value.trim(),f=$('#photo').files[0];if(!text&&!f)return;
  const img=f?await shrink(f):'';
  if(from=='user')await ref.set({nick:user.displayName||'',email:user.email,types:firebase.firestore.FieldValue.arrayUnion(type),at:Date.now()},{merge:true});
  await ref.collection('messages').add({from,type:from=='user'?type:'',text,img,at:Date.now()});$('#text').value='';$('#photo').value=''});
}
function chat(app,type){stop.forEach(f=>f());stop=[];app.innerHTML=`<div class="box"><h2>${t(type)}</h2>${composer}${btn('go','go')}</div></div>`;talk(user.uid,type,'user')}
async function adminPage(app){
 app.innerHTML=`<div class="box">${btn('inbox','inbox')}${btn('black','black','alt')}${btn('out','logout','alt')}<div id="users"></div></div><div id="dialog"></div>`;
 let dark=false,chats=[],bans=new Set();
 const draw=()=>{const u=$('#users');u.textContent='';chats.filter(d=>bans.has(d.id)==dark).forEach(d=>{const c=d.data(),b=document.createElement('button');b.className='btn alt';b.textContent=`${c.nick} · ${c.email} · ${(c.types||[]).map(t).join(', ')}`;b.onclick=()=>open(d.id);u.append(b)})};
 const open=id=>{stop.splice(2).forEach(f=>f());$('#dialog').innerHTML=`<div class="box">${composer}${btn('go','go')}</div>${btn('ban',bans.has(id)?'unban':'ban','alt')}</div>`;talk(id,'','admin');
  on('ban',async()=>{const r=db.collection('bans').doc(id);await(bans.has(id)?r.delete():r.set({at:Date.now()}));$('#dialog').textContent=''})};
 stop.push(db.collection('chats').orderBy('at','desc').onSnapshot(s=>{chats=s.docs;draw()}),db.collection('bans').onSnapshot(s=>{bans=new Set(s.docs.map(d=>d.id));draw()}));
 on('inbox',()=>{dark=false;draw()});on('black',()=>{dark=true;draw()});on('out',()=>{location.hash='home';return auth.signOut()});
}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>save({lang:b.dataset.lang}));
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
onhashchange=()=>{$('#nav').classList.remove('open');render()};render();
