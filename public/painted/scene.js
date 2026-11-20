const $=id=>document.getElementById(id);
let view='login',arrivalTimer,toastTimer,replyTimer,turn=0,pending=false,topic='',lastPrompt='',userName='旅人';
try{userName=localStorage.getItem('warm-isle-name')||'旅人'}catch{}
$('name').value=userName==='旅人'?'':userName;
function saveName(value){userName=value.trim()||'旅人';try{localStorage.setItem('warm-isle-name',userName)}catch{}$('name').value=userName}
function showView(next){stopCompanion();clearTimeout(arrivalTimer);$('arrival').classList.remove('running');document.querySelectorAll('.gait-motion').forEach(a=>a.endElement?.());WarmSound.stopSteps();for(const id of ['login','arrival','home'])$(id).hidden=id!==next;view=next;$('home').classList.remove('revealing');$('chat').hidden=true;document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('selected',b.dataset.view===next));if(next==='home'){window.parent.postMessage({source:'warm-isle-scene',type:'entered',name:userName},location.origin);WarmSound.enter();greetStartTimer=setTimeout(greetCompanion,1000)}else{WarmSound.leave();setCatAwake(false);clearTimeout(helloTimer);helloBusy=false;$('home').classList.remove('character-greeting');}}
async function enter(){showView('arrival');await WarmSound.unlock().catch(()=>{});if(view!=='arrival')return;$('arrival').style.setProperty('--walk-distance',`${$('arrival').clientHeight*.26}px`);void $('arrival').offsetWidth;$('arrival').classList.add('running');document.querySelectorAll('.gait-motion').forEach(a=>a.beginElement?.());WarmSound.startSteps();arrivalTimer=setTimeout(()=>{showView('home');$('home').classList.add('revealing')},3000)}
$('entry-form').addEventListener('submit',e=>{e.preventDefault();saveName($('name').value);enter()});
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));$('replay').onclick=enter;
function toast(){}
$('window').onclick=()=>{const open=$('home').classList.toggle('window-open');$('window').setAttribute('aria-pressed',String(open));$('window').setAttribute('aria-label',open?'关闭窗户':'打开窗户');WarmSound.setWindow(open);toast(open?'窗开了，让晚风进来一会儿':'窗关好了，安心待在这里')};
$('lamp').onclick=()=>{const off=$('home').classList.toggle('lamp-off');$('lamp').setAttribute('aria-pressed',String(!off));$('lamp').setAttribute('aria-label',off?'打开台灯':'关闭台灯');WarmSound.switchClick();toast(off?'小灯熄了，月亮陪着你':'为你留一盏暖暖的灯')};

const lightingToggle = $('lighting-toggle');
const [moonIcon, sunIcon] = lightingToggle.querySelectorAll('svg');
function renderThemeToggle() {
 const isNight = document.documentElement.dataset.warmTheme === 'night';
 const action = isNight ? '切换日光模式' : '切换夜间模式';
 lightingToggle.setAttribute('aria-label', action);
 lightingToggle.setAttribute('aria-pressed', String(isNight));
 lightingToggle.title = action;
 moonIcon.toggleAttribute('hidden', isNight);
 sunIcon.toggleAttribute('hidden', !isNight);
}
window.addEventListener('warm-isle-theme', renderThemeToggle);
renderThemeToggle();
lightingToggle.onclick = () => {
 const current = window.WarmIsleTheme?.get();
 window.WarmIsleTheme?.set(current === 'night' ? 'day' : 'night');
};

const decorateToggle = $('decorate-toggle');
decorateToggle.onclick = () => window.parent.postMessage({source:'warm-isle-scene',type:'decorate'},location.origin);
function renderDecorationToggle(active) {
 const action = active ? '完成装扮' : '装扮小屋';
 decorateToggle.title = action;
 decorateToggle.setAttribute('aria-label', action);
 decorateToggle.setAttribute('aria-pressed', String(active));
}

let helloTimer,helloBusy=false,welcomeTimer,greetStartTimer,companionBlinkTimer,companionBlinkEnd;
function stopCompanion(){clearTimeout(welcomeTimer);clearTimeout(helloTimer);clearTimeout(greetStartTimer);clearTimeout(companionBlinkTimer);clearTimeout(companionBlinkEnd);$('home').classList.remove('character-greeting','companion-blinking');$('companion-welcome').hidden=true;helloBusy=false;}
function scheduleCompanionBlink(){clearTimeout(companionBlinkTimer);if(view!=='home'||!$('chat').hidden)return;companionBlinkTimer=setTimeout(()=>{if(view!=='home'||!$('chat').hidden)return;$('home').classList.add('companion-blinking');companionBlinkEnd=setTimeout(()=>{$('home').classList.remove('companion-blinking');scheduleCompanionBlink()},190)},3500+Math.random()*2800)}
function greetCompanion(){if(view!=='home'||!$('chat').hidden)return;helloBusy=true;$('companion-welcome').textContent=`你来啦，${userName}。来暖和一会儿。`;$('home').classList.add('character-greeting');welcomeTimer=setTimeout(()=>{if(view==='home'&&helloBusy)$('companion-welcome').hidden=false},400);helloTimer=setTimeout(()=>{$('home').classList.remove('character-greeting');$('companion-welcome').hidden=true;helloBusy=false;scheduleCompanionBlink()},7000)}
$('character').onclick=()=>{openChat();$('chat-input').focus()};
$('companion-welcome').onclick=()=>{openChat();$('chat-input').focus()};
let audioContext;
function updateFireControls(){const enabled=WarmSound.enabled;$('fire-toggle').setAttribute('aria-pressed',String(enabled));$('fire-toggle').setAttribute('aria-label',enabled?'关闭柴火声':'开启柴火声');$('fire-toggle').classList.toggle('muted',!enabled);}
$('fire-toggle').onclick=()=>{WarmSound.toggleFire();updateFireControls()};
window.addEventListener('warm-audio-state',updateFireControls);updateFireControls();
function addBubble(text,role){const b=document.createElement('div');b.className=`bubble ${role}`;if(role==='agent'){const small=document.createElement('small');small.textContent='小屿';b.append(small)}b.append(document.createTextNode(text));$('messages').append(b);$('messages').scrollTop=$('messages').scrollHeight;return b}
function openChat(){stopCompanion();window.parent.postMessage({source:'warm-isle-scene',type:'chat'},location.origin);return;stopCompanion();if(!$('messages').childElementCount)addBubble(`嗨，${userName}，你来啦。我是小屿，今天想和我聊些什么？`,'agent');$('chat').hidden=false}
function replyTo(text){turn++;if(/工作|老板|同事|加班|项目|职场/.test(text))topic='work';else if(/朋友|对象|分手|关系|伴侣|男友|女友|家人/.test(text))topic='relationship';else if(/睡|失眠|晚上/.test(text))topic='sleep';
if(/不想活|自杀|伤害自己/.test(text))return '听到你这样说，我很担心你此刻的安全。你现在有伤害自己的打算，或已经做了什么吗？如果有即时危险，请先联系当地急救，或请一位信任的人马上过来陪你。我们先一起让你安全下来。';
if(/谢谢|好多了|舒服/.test(text))return '听起来，你现在稍微松了一口气。能把这些说出来，已经很不容易。想再聊一点，还是伴着炉火，让心情歇一歇？';
if(turn===1){if(topic==='work'){lastPrompt='work';return '工作上的事好像一直压在心头，回到自己的时间里也很难放下。你更难受的是事情太多，还是别人对你的要求？'}if(topic==='relationship'){lastPrompt='relationship';return '在意一段关系的时候，对方的一句话、一个反应，都可能让人想很久。最近发生了什么，让你有了这样的感受？'}if(topic==='sleep'){lastPrompt='sleep';return '到了夜里，脑子好像反而更热闹了。我们先不催自己睡着。现在反复浮现的是一件具体的事，还是说不清的紧绷感？'}lastPrompt='feeling';return '我听见了。这件事让你有些放不下。你愿意从最让你难受的那个瞬间开始，跟我说说吗？'}
if(/不知道|说不清|不清楚/.test(text))return '说不清也没关系，不用立刻找到答案。此刻身体哪里最紧绷？我们可以先放松一下肩膀，慢慢呼一口气。';
if(/建议|怎么办|怎么做/.test(text))return topic==='work'?'我们可以先把事情分成两部分：你能控制的，和暂时需要别人配合的。只选一个明天能做的小动作，你会想先澄清要求，还是先给自己留一点休息时间？':'也许先不用处理所有问题。选一件此刻做得到的小事：喝点水、离开让你紧绷的场景，或给信任的人留句话。哪一种更适合现在的你？';
if(turn===2){return topic==='work'?'听起来，消耗你的不只是任务本身，还有不得不一直撑住的感觉。你最希望别人理解你的哪一点？':topic==='relationship'?'你很希望被对方理解，也在担心自己的感受没有被接住。如果能好好说一句话，你最想告诉对方什么？':'谢谢你愿意继续说。比起马上解决它，你现在更希望有人理解你的感受，还是一起想一个小小的下一步？'}
if(/理解|听|陪/.test(text))return '好，那我们先不急着找办法。我在这里听着。你可以接着说，也可以停一会儿，不需要照顾我的感受。';
return turn%2?'我们先把注意力放回你自己：在这件事里，你真正需要、却一直没能得到的是什么？':'你说的这些都值得被认真听见。如果今晚只照顾自己一点点，你最想先放下哪一部分？';}
function send(text){if(!text.trim()||pending)return;openChat();const value=text.trim();addBubble(value,'user');pending=true;const typing=addBubble('正在认真听…','agent');$('chat-form').querySelector('button').disabled=true;replyTimer=setTimeout(()=>{typing.remove();addBubble(replyTo(value),'agent');pending=false;$('chat-form').querySelector('button').disabled=false},950)}
$('chat-form').onsubmit=e=>{e.preventDefault();if(!pending&&$('chat-input').value.trim()){send($('chat-input').value);$('chat-input').value=''}};
$('close-chat').onclick=()=>{$('chat').hidden=true;document.activeElement.blur();scheduleCompanionBlink()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('chat').hidden=true;scheduleCompanionBlink()}});
// VisualViewport follows the real software keyboard rather than drawing a simulated keyboard.
if(window.visualViewport){const fitKeyboard=()=>{const shrink=window.innerHeight-window.visualViewport.height;if(window.innerWidth<=480){$('chat').style.bottom=shrink>100?`${shrink}px`:'0';$('chat').style.top=shrink>100?'12%':'25%'}};window.visualViewport.addEventListener('resize',fitKeyboard)}

let curtainClosed=false;
function toggleCurtains(){curtainClosed=!curtainClosed;WarmSound.curtainSlide();WarmSound.setCurtains(curtainClosed);updateMusicControls();$('home').classList.toggle('curtains-closed',curtainClosed);for(const id of ['curtain-left','curtain-right']){$(id).setAttribute('aria-pressed',String(curtainClosed));$(id).setAttribute('aria-label',curtainClosed?'拉开窗帘':'合上窗帘')}toast(curtainClosed?'窗帘合好了，把喧闹留在外面':'窗帘拉开了，看看今晚的月亮')}
function updateMusicControls(){$('music-toggle').hidden=!curtainClosed;const enabled=WarmSound.musicEnabled;$('music-toggle').setAttribute('aria-pressed',String(enabled));$('music-toggle').setAttribute('aria-label',enabled?'关闭轻音乐':'开启轻音乐');$('music-toggle').classList.toggle('muted',!enabled)}
$('music-toggle').onclick=()=>{WarmSound.toggleMusic();updateMusicControls()};
$('curtain-left').onclick=toggleCurtains;$('curtain-right').onclick=toggleCurtains;
let catAwake=false,catTimer,catBlinkTimer,catMouthTimer,catBlinkEnd,catVoice;
function scheduleCatBlink(){clearTimeout(catBlinkTimer);if(!catAwake)return;catBlinkTimer=setTimeout(()=>{$('home').classList.add('cat-blinking');catBlinkEnd=setTimeout(()=>{$('home').classList.remove('cat-blinking');scheduleCatBlink()},180)},2300+Math.random()*2400);}
function setCatAwake(awake){catAwake=awake;clearTimeout(catTimer);clearTimeout(catBlinkTimer);clearTimeout(catBlinkEnd);clearTimeout(catMouthTimer);$('home').classList.toggle('cat-awake',awake);$('home').classList.remove('cat-blinking','cat-meowing','cat-waking');$('cat').setAttribute('aria-pressed',String(awake));$('cat').setAttribute('aria-label',awake?'小橘猫醒着，点击让它睡觉':'小橘猫睡着了，点击唤醒它');if(!awake){if(catVoice){try{catVoice.stop()}catch{}catVoice=null}return;}
 $('home').classList.add('cat-waking','cat-blinking');
 catBlinkEnd=setTimeout(()=>$('home').classList.remove('cat-blinking'),220);
 catTimer=setTimeout(()=>{$('home').classList.remove('cat-waking');scheduleCatBlink()},1100);
 catMouthTimer=setTimeout(()=>{meowOnce()},320);
}
$('cat').onclick=()=>setCatAwake(!catAwake);
async function meowOnce(){try{const voice=await WarmSound.meow();if(!catAwake){voice?.stop();return}catVoice=voice;$('home').classList.add('cat-meowing');if(voice)voice.onended=()=>{if(catVoice===voice)catVoice=null;$('home').classList.remove('cat-meowing');voice.disconnect()};}catch{$('home').classList.remove('cat-meowing');console.warn('Cat recording could not be played')}}

window.addEventListener('message',event=>{if(event.origin!==location.origin||event.source!==parent||event.data?.source!=='warm-isle-app')return;const d=event.data;if(d.type==='decorate')renderDecorationToggle(Boolean(d.value));if(d.type==='active'){if(d.value&&view==='home'){WarmSound.enter();scheduleCompanionBlink()}else{WarmSound.leave();stopCompanion()}}if(d.type==='chat-close'&&view==='home')scheduleCompanionBlink();});
window.parent.postMessage({source:'warm-isle-scene',type:'ready'},location.origin);
