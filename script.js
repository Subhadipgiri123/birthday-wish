// Subhadip's birthday experience — all effects run locally in your browser.
const $ = (id) => document.getElementById(id);

// Star field
const canvas = $('stars'), ctx = canvas.getContext('2d');
let stars = [];
function resizeStars(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:Math.min(150,Math.floor(innerWidth/8))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.3,a:Math.random(),s:Math.random()*.012+.003}));}
function drawStars(){ctx.clearRect(0,0,innerWidth,innerHeight);stars.forEach(p=>{p.a+=p.s;if(p.a>1||p.a<.15)p.s*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,239,210,${p.a})`;ctx.fill();});requestAnimationFrame(drawStars)}
addEventListener('resize',resizeStars);resizeStars();drawStars();

function confetti(amount=100){
  const layer=$('confetti-layer');
  const colors=['#f6cf83','#f5a6cf','#8ce9f2','#b9a4ff','#ffffff'];
  for(let i=0;i<amount;i++){const el=document.createElement('i');el.className='confetti';el.style.left=Math.random()*100+'vw';el.style.background=colors[Math.floor(Math.random()*colors.length)];el.style.animationDuration=(3+Math.random()*3)+'s';el.style.animationDelay=(Math.random()*.7)+'s';el.style.transform=`rotate(${Math.random()*360}deg)`;layer.appendChild(el);setTimeout(()=>el.remove(),7000);}
}
function toast(msg='A little more birthday magic ✨'){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function sparkleBurst(count=18){for(let i=0;i<count;i++){const s=document.createElement('span');s.className='sparkle';s.textContent=Math.random()>.5?'✦':'✧';s.style.left=(20+Math.random()*60)+'vw';s.style.top=(25+Math.random()*55)+'vh';s.style.fontSize=(12+Math.random()*18)+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),1100)}}

$('startBtn').addEventListener('click',()=>{confetti(90);sparkleBurst();$('surprise').scrollIntoView({behavior:'smooth'});toast('Let the birthday magic begin! ✨')});
$('celebrateBtn').addEventListener('click',()=>{confetti(160);sparkleBurst(35);toast('Happy Birthday, Subhadip! 🎉')});
$('sparkBtn').addEventListener('click',()=>{sparkleBurst(30);confetti(35);toast()});

const box=$('giftBox'), message=$('giftMessage');
function openGift(){box.classList.add('open');message.classList.add('show');confetti(70);sparkleBurst(15);}
$('openGift').addEventListener('click',openGift);box.addEventListener('click',openGift);
$('closeGift').addEventListener('click',()=>{message.classList.remove('show');box.classList.remove('open')});

let wished=false;
$('candle').addEventListener('click',()=>{
  if(wished)return;wished=true;$('flame').classList.add('out');$('wishStatus').textContent='Wish sent! May it come true, Subhadip. ✨';confetti(90);sparkleBurst(25);toast('Your wish is on its way 🌠');
});

// Local photo preview: no upload or server involved.
$('photoInput').addEventListener('change',(e)=>{
  const file=e.target.files[0];if(!file)return;
  if(!file.type.startsWith('image/')){toast('Please choose an image file.');return;}
  const reader=new FileReader();reader.onload=()=>{$('photoPreview').src=reader.result;$('photoPreview').hidden=false;document.querySelector('.photo-placeholder').style.display='none';toast('Your memory has been added ❤️')};reader.readAsDataURL(file);
});

// A tiny original synthesized birthday chime. No external audio file required.
let audioCtx=null, musicOn=false, musicTimer=null, noteIndex=0;
const notes=[523.25,659.25,783.99,659.25,698.46,783.99,880,783.99,659.25,587.33,523.25,392];
function playNote(){
  if(!musicOn||!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
  osc.type='sine';osc.frequency.value=notes[noteIndex%notes.length];gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.045,audioCtx.currentTime+.03);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.42);
  osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.45);noteIndex++;
}
$('musicBtn').addEventListener('click',async()=>{
  if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==='suspended')await audioCtx.resume();
  musicOn=!musicOn;$('musicLabel').textContent=musicOn?'Music on':'Music off';$('musicBtn').style.color=musicOn?'#f6cf83':'';
  if(musicOn){playNote();musicTimer=setInterval(playNote,480);toast('Birthday chimes are playing ♫')}else{clearInterval(musicTimer);toast('Music paused')}
});

// Small reveal on scroll
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{duration:700,easing:'ease-out',fill:'both'});revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.feature-card,.photo-card,.section-heading,.gift-copy').forEach(el=>revealObserver.observe(el));
