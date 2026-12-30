(()=>{'use strict';
const $=id=>document.getElementById(id);const content=$('pageContent');const pageNames=['НАЧАЛО','ПЕРЕД НАЧАЛОМ','ФОТОГРАФИИ','ФОТО И ВИДЕО','ВОСПОМИНАНИЯ','10 ПРИЧИН','ПРЕДСКАЗАНИЕ','ПОЖЕЛАНИЯ','НАША ИГРА','СЕКРЕТНОЕ ПИСЬМО'];let current=0,turning=false,quizIndex=0,tries=2,score=0,answered=false;
const pages=[
()=>`<div class="cover-layout"><div class="cover-copy"><div class="kicker">ЛИЧНАЯ ИСТОРИЯ · ЗИМА 2027</div><h1 class="display">Для тебя,<br><em>Николь.</em></h1><p class="intro-copy">Здесь собраны моменты, которые хочется сохранить: наше знакомство, прогулки, фотографии и слова, которые я хотел сказать именно тебе.</p><div class="ornament">✧　✦　✧</div><div class="cover-meta"><span>СОЗДАНО ЯРИКОЙ</span><span>01 / 10</span></div></div><div class="cover-collage"><img class="c1 zoomable" src="assets/cover_hero.jpg" alt="Зимняя фотография"><img class="c2 zoomable" src="assets/photo2.webp" alt="Совместное фото"><img class="c3 zoomable" src="assets/memory_autumn.jpg" alt="Осенний портрет"></div></div>`,
()=>`<div class="kicker">НЕСКОЛЬКО СЛОВ ПЕРЕД НАЧАЛОМ</div><h2 class="display">Прежде чем<br><em>начнём…</em></h2><div class="ornament">✧</div><div class="body-copy"><p>Николь, я собрал здесь маленькие частички нашей истории. Не потому, что всё должно быть идеально, а потому, что даже простые моменты иногда становятся очень дорогими.</p><p>Здесь нет выдуманных кадров и чужих историй. Только фотографии, воспоминания и мои слова для тебя.</p><p>Пусть эта история станет маленьким напоминанием о хорошем — и о том, что впереди ещё много новых страниц.</p></div><div class="end-mark">❦</div>`,
()=>`<div class="section-intro"><div><div class="kicker">ГЛАВА 01 · ФОТОГРАФИИ</div><h2 class="display">Настоящее.<br><em>Наше.</em></h2><p class="intro-copy">Три кадра, с которых хочется начать. Нажми на фотографию, чтобы рассмотреть её.</p></div><div class="chapter-no">01</div></div><div class="photo-mosaic"><img class="large zoomable" src="assets/photo1.webp" alt="Портрет в красном"><div class="photo-stack"><img class="zoomable" src="assets/photo2.webp" alt="Совместный портрет"><img class="zoomable" src="assets/photo3.webp" alt="Телефон на снегу"><div class="caption">Маленькие детали нашей истории.</div></div></div>`,
()=>`<div class="section-intro"><div><div class="kicker">ГЛАВА 02 · МОМЕНТЫ</div><h2 class="display">Кадры,<br><em>которые рядом.</em></h2><p class="intro-copy">Фотографии и видео из нашей маленькой коллекции.</p></div><div class="chapter-no">02</div></div><div class="media-grid"><figure class="media-card"><img class="zoomable" src="assets/memory_autumn.jpg" alt="Осенний кадр"><figcaption>Осеннее настроение</figcaption></figure><figure class="media-card"><img class="zoomable" src="assets/memory_together.jpg" alt="Совместная фотография"><figcaption>Один кадр — два человека</figcaption></figure><figure class="media-card"><img class="zoomable" src="assets/memory_flowers.jpg" alt="Цветы"><figcaption>Цветы и маленькие радости</figcaption></figure><figure class="media-card"><img class="zoomable" src="assets/cover_hero.jpg" alt="Зимняя прогулка"><figcaption>Зимний день</figcaption></figure><div class="video-card"><video controls playsinline preload="metadata" poster="assets/memory_autumn.jpg"><source src="assets/memory_video_1.mp4" type="video/mp4"></video><p>Маленький видеомомент ✦</p></div><div class="video-card"><video controls playsinline preload="metadata" poster="assets/memory_together.jpg"><source src="assets/memory_video_2.mp4" type="video/mp4"></video><p>Ещё одно воспоминание ✦</p></div></div>`,
()=>`<div class="section-intro"><div><div class="kicker">ГЛАВА 03 · ЧЕТЫРЕ ОСТАНОВКИ</div><h2 class="display">Как всё<br><em>начиналось.</em></h2><p class="intro-copy">Небольшая хронология моментов, которые мы уже разделили.</p></div><div class="chapter-no">03</div></div><div class="timeline"><div class="moment"><small>Начало истории</small><h3>Новый Херсонес</h3><p>Именно в той поездке началось наше знакомство.</p></div><div class="moment"><small>Первый подарок</small><h3>Роза в Telegram 🌹</h3><p>Небольшой знак внимания, который остался в памяти.</p></div><div class="moment"><small>Первая прогулка</small><h3>«Мир булок»</h3><p>Место, куда мы зашли во время нашей первой прогулки.</p></div><div class="moment"><small>Кино-воспоминание</small><h3>«Чебурашка 2» 🍿</h3><p>Ещё один вечер, который теперь стал частью нашей истории.</p></div></div>`,
()=>`<div class="section-intro"><div><div class="kicker">ГЛАВА 04 · ДЕСЯТЬ МЫСЛЕЙ</div><h2 class="display">Почему ты<br><em>особенная.</em></h2><p class="intro-copy">Десять маленьких напоминаний — не полный список, конечно.</p></div><div class="chapter-no">04</div></div><div class="reasons"><div class="reason"><b>01</b><span>Потому что ты — это ты, и такой второй нет.</span></div><div class="reason"><b>02</b><span>Потому что с тобой появляются тёплые воспоминания.</span></div><div class="reason"><b>03</b><span>Потому что обычный день может стать особенным.</span></div><div class="reason"><b>04</b><span>Потому что ты заслуживаешь искренней заботы.</span></div><div class="reason"><b>05</b><span>Потому что впереди у тебя много возможностей.</span></div><div class="reason"><b>06</b><span>Потому что важно оставаться собой.</span></div><div class="reason"><b>07</b><span>Потому что нашу историю хочется продолжать.</span></div><div class="reason"><b>08</b><span>Потому что твои мечты достойны сбыться.</span></div><div class="reason"><b>09</b><span>Потому что ты заслуживаешь доброго отношения.</span></div><div class="reason"><b>10</b><span>Потому что после знакомства мир стал интереснее.</span></div></div>`,
()=>`<div class="kicker">ГЛАВА 05 · НЕБОЛЬШАЯ МАГИЯ</div><h2 class="display">Записка<br><em>из будущего.</em></h2><p class="intro-copy">Нажми на звезду — пусть 2027 год откроет тебе одно доброе пожелание.</p><div class="fortune-card"><div style="font-size:28px;color:#d6b77f">✧</div><div class="fortune-text" id="fortuneText">В этом году тебя ждёт много поводов гордиться собой. Не забывай, сколько всего ты уже смогла.</div><button class="gold-btn" id="fortuneBtn">Открыть предсказание</button></div>`,
()=>`<div class="kicker">ГЛАВА 06 · ОТ МЕНЯ ТЕБЕ</div><h2 class="display">Пусть этот год<br><em>будет добрым.</em></h2><div class="wish-letter"><p>Николь, я хочу пожелать тебе, чтобы 2027 год стал по-настоящему счастливым и запоминающимся.</p><p>Пусть 11-й класс пройдёт спокойно и успешно. Желаю тебе сил, терпения и уверенности в себе, особенно во время подготовки к экзаменам. Пусть старания обязательно принесут свои результаты.</p><p>Желаю успешно сдать экзамены, поступить туда, куда ты мечтаешь, и не бояться нового этапа жизни. Пусть рядом будут люди, которые поддержат, поймут и порадуются твоим победам.</p><p>И самое главное — не забывай отдыхать, улыбаться, верить в себя и наслаждаться последними школьными моментами. Впереди большая и интересная жизнь. Пусть она будет именно такой, о какой ты мечтаешь. ❤️</p><div class="wish-sign">Ярика</div></div>`,
()=>`<div class="kicker">ГЛАВА 07 · МАЛЕНЬКАЯ ПРОВЕРКА ПАМЯТИ</div><h2 class="display">А ты<br><em>помнишь?</em></h2><p class="intro-copy">Четыре вопроса о наших моментах. На каждый вопрос — две попытки. За каждый правильный ответ получишь снежинку.</p><div class="quiz-card" id="quiz"><div class="quiz-top"><span id="quizCounter">ВОПРОС 01 / 04</span><span>❄ <b id="quizScore">0</b></span></div><div class="quiz-track"><span id="quizProgress"></span></div><h3 class="quiz-question" id="quizQuestion"></h3><div class="quiz-answers" id="quizAnswers"></div><div class="quiz-feedback" id="quizFeedback"></div><div class="quiz-bottom"><span id="quizTries">Попыток осталось: 2</span><button class="gold-btn quiz-next" id="quizNext">Дальше →</button></div></div><div id="quizResult" hidden class="fortune-card"><h3 style="font:500 30px var(--serif)">Ты прошла эту главу ✧</h3><p id="quizResultText"></p><button class="gold-btn" id="unlockLetter">Открыть последнюю страницу</button></div>`,
()=>`<div class="kicker">ПОСЛЕДНЯЯ ГЛАВА · ТОЛЬКО ДЛЯ ТЕБЯ</div><h2 class="display">И напоследок…</h2><div class="final-letter"><div style="color:#c7a875;font-size:25px;margin-bottom:18px">✧</div><h2>Дорогая Николь</h2><p>С Новым годом, родная! Пусть он принесёт больше поводов для радости и меньше — для тревог.</p><p>Пусть этот год будет к тебе добрым: с вкусными утрами, тёплыми вечерами и людьми, рядом с которыми легко.</p><p>Счастья тебе в новом году — простого, человеческого, каждый день понемногу.</p><p>Пусть сбудется то, о чём ты боишься даже загадывать. Ты заслуживаешь.</p><p>Спасибо за наши моменты. Я рад, что однажды мы познакомились, и надеюсь, что впереди нас ждёт ещё много прогулок, улыбок и историй.</p><div class="final-sign">Твоя Ярика ♥</div></div><div class="end-mark">✦　КОНЕЦ ПЕРВОЙ ГЛАВЫ　✦</div>`
];

const links=$('chapterLinks');
pageNames.forEach((name,i)=>{
 const b=document.createElement('button');
 b.innerHTML=`<span>${name.toLowerCase().replace(/^./,s=>s.toUpperCase())}</span><small>${String(i+1).padStart(2,'0')}</small>`;
 b.addEventListener('click',()=>{go(i);$('contents').classList.remove('open')});
 links.appendChild(b);
});
function render(){
 content.innerHTML=pages[current]();
 $('storyCount').textContent=`${String(current+1).padStart(2,'0')} / ${String(pages.length).padStart(2,'0')}`;
 $('pageCurrent').textContent=String(current+1).padStart(2,'0');
 $('pageTotal').textContent=String(pages.length).padStart(2,'0');
 $('progressFill').style.width=`${(current+1)/pages.length*100}%`;
 $('chapterName').textContent=pageNames[current];
 $('storyCaption').textContent=pageNames[current];
 $('prev').disabled=current===0;
 $('next').disabled=current===pages.length-1;
 [...links.children].forEach((b,i)=>b.classList.toggle('active',i===current));
 content.classList.remove('page-enter');
 void content.offsetWidth;
 content.classList.add('page-enter');
 content.querySelectorAll('.display,.kicker,.intro-copy,.photo-mosaic img,.media-card,.video-card,.moment,.reason,.fortune-card,.wish-letter,.quiz-card,.final-letter').forEach((el,i)=>{
   el.style.setProperty('--reveal-delay',`${Math.min(i*65,420)}ms`);
   el.classList.add('reveal-item');
 });
 bindPage();
}
function go(n){
 if(turning||n<0||n>=pages.length||n===current)return;
 turning=true;
 const forward=n>current;
 const shell=$('storyShell');
 shell.classList.remove('story-exit-left','story-exit-right');
 shell.classList.add(forward?'story-exit-left':'story-exit-right');
 setTimeout(()=>{
   current=n;render();
   shell.classList.remove('story-exit-left','story-exit-right');
   shell.classList.add('story-enter');
   setTimeout(()=>shell.classList.remove('story-enter'),650);
   turning=false;
   window.scrollTo({top:0,behavior:'smooth'});
 },240);
}
$('prev').onclick=()=>go(current-1);
$('next').onclick=()=>go(current+1);
$('openStory').onclick=()=>{
 $('intro').classList.add('hide');
 document.body.classList.add('opened');
 setTimeout(()=>$('intro').remove(),950);
};
$('contentsToggle').onclick=()=>$('contents').classList.toggle('open');
$('contentsClose').onclick=()=>$('contents').classList.remove('open');
$('homeLink').onclick=e=>{e.preventDefault();go(0)};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){$('lightbox').classList.remove('open');$('contents').classList.remove('open')}
 if(document.body.classList.contains('opened')&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){
  if(e.key==='ArrowRight')go(current+1);
  if(e.key==='ArrowLeft')go(current-1);
 }
});
let startX=0;
$('stage').addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX},{passive:true});
$('stage').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>65)go(current+(dx<0?1:-1))},{passive:true});
function bindPage(){
 content.querySelectorAll('.zoomable').forEach(img=>img.addEventListener('click',()=>{
  $('lightboxImage').src=img.src;$('lightbox').classList.add('open');
 }));
 const fb=$('fortuneBtn');
 if(fb)fb.onclick=()=>{
  const text=$('fortuneText');
  text.classList.remove('fortune-pop');void text.offsetWidth;
  text.textContent=fortunes[Math.floor(Math.random()*fortunes.length)];
  text.classList.add('fortune-pop');
 };
 if(current===8)initQuiz();
}
const fortunes=['В этом году ты станешь ещё ближе к своей большой мечте. Не сомневайся в себе.','Тебя ждёт важная победа — возможно, именно та, о которой ты давно думаешь.','Пусть экзамены окажутся легче, чем ты представляла, а результаты порадуют тебя.','В 2027 году появится новая возможность, которая откроет интересную дорогу.','Тебя ждут люди, встречи и моменты, которые захочется сохранить в памяти.','Пусть смелости хватает выбирать то, что действительно делает тебя счастливой.','Впереди выпускной, новые планы и начало удивительной взрослой главы. У тебя всё получится.'];
const qs=[{q:'Как мы с тобой познакомились?',a:['В поездке в Новый Херсонес','В школе','В интернете','На прогулке','Через общих друзей'],c:0},{q:'Какой был мой первый подарок тебе?',a:['Букет цветов','Розу в Telegram','Мягкую игрушку','Открытку','Сладости'],c:1},{q:'Куда мы впервые пошли гулять и куда зашли?',a:['В парк и кафе','В торговый центр','В Мир булок','В кино','В ресторан'],c:2},{q:'Какой фильм мы с тобой ходили смотреть?',a:['Аватар 3','Чебурашка 2','Ёлки','Моана 2','Головоломка 2'],c:1}];
function initQuiz(){
 const box=$('quizAnswers');if(!box)return;
 function draw(){
  const q=qs[quizIndex];tries=2;answered=false;
  $('quizCounter').textContent=`ВОПРОС 0${quizIndex+1} / 04`;
  $('quizProgress').style.width=`${quizIndex/4*100}%`;
  $('quizQuestion').textContent=q.q;$('quizFeedback').textContent='';
  $('quizTries').textContent='Попыток осталось: 2';$('quizNext').classList.remove('show');
  box.replaceChildren();
  q.a.forEach((answer,i)=>{const b=document.createElement('button');b.className='quiz-answer';b.textContent=answer;b.onclick=()=>choose(i,b);box.appendChild(b)});
 }
 function choose(i,b){
  if(answered||b.disabled)return;
  if(i===qs[quizIndex].c){
   score++;answered=true;b.classList.add('correct');
   $('quizFeedback').textContent='Верно! Ещё одна снежинка для тебя ❄';
   $('quizScore').textContent=score;
   [...box.children].forEach(x=>x.disabled=true);$('quizNext').classList.add('show');
  }else{
   tries--;b.classList.add('wrong');b.disabled=true;
   $('quizTries').textContent=`Попыток осталось: ${tries}`;
   if(tries===0){answered=true;$('quizFeedback').textContent=`Правильный ответ: ${qs[quizIndex].a[qs[quizIndex].c]}.`;[...box.children].forEach(x=>x.disabled=true);$('quizNext').classList.add('show')}
   else $('quizFeedback').textContent='Попробуй ещё раз — у тебя осталась одна попытка.';
  }
 }
 $('quizNext').onclick=()=>{
  if(!answered)return;quizIndex++;
  if(quizIndex<4)draw();
  else{$('quiz').hidden=true;$('quizResult').hidden=false;$('quizProgress').style.width='100%';$('quizResultText').textContent=`Ты вспомнила ${score} из 4 моментов. Спасибо, что прошла эту главу.`}
 };
 $('unlockLetter').onclick=()=>go(9);draw();
}
$('lightboxClose').onclick=()=>$('lightbox').classList.remove('open');
$('lightbox').onclick=e=>{if(e.target===$('lightbox'))$('lightbox').classList.remove('open')};
render();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 let rafPending=false;
 const updateAtmosphere=()=>{
  if(rafPending)return;
  rafPending=true;
  requestAnimationFrame(()=>{
   const y=Math.min(window.scrollY||0,1200);
   document.documentElement.style.setProperty('--ambient-shift',`${y*.035}px`);
   rafPending=false;
  });
 };
 window.addEventListener('scroll',updateAtmosphere,{passive:true});
 updateAtmosphere();
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 for(let i=0;i<24;i++){
  const s=document.createElement('span');s.className='snow';s.textContent=i%3?'✧':'·';
  s.style.left=Math.random()*100+'vw';s.style.fontSize=(7+Math.random()*10)+'px';
  s.style.opacity=.12+Math.random()*.32;s.style.animationDuration=(13+Math.random()*18)+'s';
  s.style.animationDelay=(-Math.random()*22)+'s';document.body.appendChild(s);
 }
}

})();
