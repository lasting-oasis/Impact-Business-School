(()=>{
const root=document.getElementById('impact-guide');
const one=q=>root.querySelector(q),all=q=>Array.from(root.querySelectorAll(q));
const catalog = impactCatalog.concat(schoolCurriculum.lessons.map(lesson=>
 ['Lesson', lesson.title, lesson.summary, lesson.path, lesson.code]));
const facts=['48 guides','4 open questions','3 drafts','48 resources','Planned','Concept'];
// Card name, summary, expanded title and copy, two label/path pairs and illustration name.
const areas=[
 ['Academy','Why quote $162 for a clean with $18 in supplies?','What should Rosa charge?','Rosa counts her time, supplies and a share of monthly bills. Try her fictional numbers below. Choose from 48 lessons across seven courses, 48 practical guides and one foundation capstone.','Read the pricing guide','academy/guides/price-a-job.html#worked-example','Browse the Academy','academy/index.html','book'],
 ['Research','Do written exclusions reduce disputes?','How would you test that?','Does Dana expect carpet shampooing to be included? First define a dispute. Compare similar jobs quoted with and without written exclusions over the same period. This is an open question. No results have been published.','Read the question','research/index.html#q2','See the research method','research/index.html','lens'],
 ['Blueprints','When should an invoice reminder stop?','Build a financial system','Stop reminders after payment and pause them during a dispute. Test the routine before using it with customers. The three draft blueprints are available to read and still need testing in a real business.','Follow the money','blueprints/financial-system.html','All blueprints','blueprints/index.html','plan'],
 ['Resource Library','Can I cover my bills if a customer pays late?','Will there be enough cash next month?','Enter your opening balance, when customers will pay and when bills are due. The cash-flow sheet flags weeks below a minimum you choose. A late payment can change the forecast.','Get the cash-flow sheet','library/index.html#twelve-week-cash-flow','All resources','library/index.html','folder'],
 ['Build Log','How will we know if a lesson is clear?','Could readers explain the $162 quote?','A proposed test asks five first-time owners to explain the cost, target and quote without hints. No test results or log entries have been published.','Read the proposed test','build-log/index.html#reader-test','Open the Build Log','build-log/index.html','journal'],
 ['Certification','Could you price an unfamiliar job and explain it?','How could someone show their skills?','The proposal distinguishes finishing a lesson from demonstrating a skill in an unfamiliar situation. No assessments or credentials are offered.','Compare the four levels','certification/index.html#four-different-things-that-can-be-confused','Read the proposal','certification/index.html','award']
];
const problems=[
  ['Write your own quote','Put the scope, exclusions and price in one reusable document.','Get the quote template','library/index.html#quote-template'],
  ['Plan a reply','Choose a missed-call reply and decide when you need to follow up yourself.','See sample replies','library/index.html#missed-call-replies'],
  ['Check your listings','Keep one reliable set of hours, contact details and service areas for every listing.','Use the facts sheet','library/index.html#profile-facts-sheet'],
  ['Set ground rules','Agree with another owner on who makes the introduction, when to ask permission and what to record.','Use the referral note','library/index.html#referral-note'],
];
const cases=[
 [
 ['“Quotes take forever.”','You remember two customers calling back for a price. How long did they actually wait?'],
 ['Log each request and reply.','For every request, note when the details were complete and when the quote went out. Record which trades were involved.'],
 ['Look for a pattern.','In five fictional jobs, the two that needed another trade took three days each. The others took one day. Check how long it took to get the second price.'],
 ['Try a follow-up reminder.','Flag missing prices after a day. A person decides whether to call. Compare turnaround times and time spent checking reminders.']
 ],
 [
 ['“I keep missing work.”','A missed call might be a new customer, an existing one or a wrong number. Which calls need a reply?'],
 ['Keep a callback log.','Record when each call arrived, when someone responded and whether the customer booked.'],
 ['Count the calls.','In a fictional week, six calls needed a reply and four got one that day. Check what happened to the remaining two.'],
 ['Test a callback queue.','Flag calls still awaiting a response at closing time. Check for duplicate calls and track how much staff time the queue takes.']
 ],
 [
 ['“Nobody nearby finds us.”','Ask new customers where they heard about the business. Some may remember a neighbor rather than a listing.'],
 ['Use consistent labels.','Record the first source each customer mentions. Include an unknown option and keep inquiries separate from paid jobs.'],
 ['Compare sources.','In a fictional sample of ten inquiries, four came from search, three from referrals and three were unknown. Check which became jobs.'],
  ['Schedule a weekly tally.','Group the records by source automatically. Review missing entries before deciding where to spend more time.']
 ],
 [
  ['“We send work back and forth.”','Two owners remember making introductions. Neither knows which customers actually reached the other business.'],
  ['Agree on a record.','With permission, record the date, who made the introduction and whether the customer got in touch. Avoid sharing private details without consent.'],
  ['Check what followed.','In a fictional month, eight introductions led to five conversations and two jobs. Count those outcomes separately.'],
  ['Schedule a review.','Set a monthly reminder to reconcile introductions with confirmed outcomes. Ask each owner to check the record before sharing totals.']
 ]
];
const illustration = name =>
  '<svg class="scene-art" viewBox="0 0 144 112" aria-hidden="true"><use href="assets/illustrations.svg#'+name+'"/></svg>';
const arrow='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 16L16 4M5 4H16V15"/></svg>';
const plus='<svg class="iplus" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 10H18M10 2V18"/></svg>';
const link=(path,txt)=>'<a class="ilink" target="_blank" rel="noopener noreferrer" href="'+path+'">'+txt+arrow+'</a>';
const topics=all('.ipicks button'),stages=all('.isteps button');
const hero=one('.ihero'),canvas=one('.ifield'),grid=one('.igrid'),panel=one('.istudy'),quick=one('.iquick button');
let topic=0,stage=0,open=-1;
const results=one('.iresults'),search=one('.isearchbox input'),home=one('.iinside');
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const browseNames=['Guide','Open question','Blueprint','Resource'];
const labelKinds=['Academy guides','Open questions','Blueprints','Resource Library'];
const clean=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
const normal={
  pricing:'price',prices:'price',priced:'price',charge:'price',charging:'price',costs:'cost',invoicing:'invoice',payment:'pay',paid:'pay',payments:'pay',
  clients:'customer',customers:'customer',client:'customer',calls:'call',calling:'call',unanswered:'missed',missing:'missed',phonecalls:'call',
  bookkeeper:'bookkeeping',books:'bookkeeping',bookings:'booking',appointments:'appointment',agreements:'contract',contracts:'contract',
  partners:'partner',referrals:'referral',estimates:'estimate',quoting:'quote',leads:'lead',quotes:'quote',invoices:'invoice',
  reviews:'review',sites:'website',site:'website',websites:'website',cashflow:'cash flow',inventory:'stock',automation:'automate',
  automated:'automate',templates:'template',emails:'email',guides:'guide',jobs:'job',services:'service'
};
const ignore=new Set('the how can i my a for to in do have an of me need what is get getting help with are on when you about want am we who where should could would more much please keeps send new'.split(' '));
function tokens(s){
 return clean(s).split(' ').flatMap(v=>(Object.hasOwn(normal,v)?normal[v]:v).split(' ')).filter(v=>v&&!ignore.has(v));
}
const synonyms={price:['quote','estimate'],quote:['estimate'],estimate:['quote'],pay:['invoice','receivable'],invoice:['pay'],unpaid:['invoice','pay'],cash:['money'],find:['local','directory'],partner:['referral','directory'],referral:['partner'],website:['web'],booking:['appointment'],appointment:['booking'],customer:['client'],lead:['customer'],marketing:['social','listing'],local:['listing'],directory:['listing'],phone:['call'],call:['phone'],late:['overdue','invoice'],payroll:['bookkeeping'],tool:['resource'],starting:['start','register'],start:['register','launch'],hire:['helper','staff']};
const indexed=catalog.map(([category,title,desc,path,terms],id)=>({
 id, category, title, desc, path, terms,
 words:new Set(tokens(title)), body:new Set(tokens([category,desc,terms,path].join(' ')))
}));
const recommendations=[
 ['found',['academy/paths/get-found-nearby.html','library/index.html#profile-facts-sheet']],
 ['price',['academy/guides/price-a-job.html','library/index.html#price-sheet','research/index.html#q1']],
 ['quote',['academy/guides/quote-template.html','library/index.html#quote-template','academy/guides/follow-up-quotes.html']],
 ['referral',['academy/guides/referral-arrangement.html','library/index.html#referral-note']],
 ['customer',['academy/paths/get-found-nearby.html','library/index.html#profile-facts-sheet']],
 ['lead',['academy/paths/get-found-nearby.html','library/index.html#inquiry-form-sheet']],
 ['pay',['academy/paths/get-paid-on-time.html','library/index.html#who-owes-me','academy/guides/invoices-that-get-paid.html']],
 ['invoice',['academy/guides/invoices-that-get-paid.html','library/index.html#who-owes-me']],
 ['missed',['academy/guides/text-back-missed-calls.html','library/index.html#missed-call-replies']],
 ['local',['academy/paths/get-found-nearby.html','library/index.html#profile-facts-sheet']],
 ['partner',['academy/guides/referral-arrangement.html']],
 ['cash',['library/index.html#twelve-week-cash-flow','academy/guides/twelve-week-cash-flow.html']],
 ['booking',['academy/guides/booking-page.html','library/index.html#booking-page-settings']],
 ['stock',['academy/guides/track-stock-and-reorder.html','library/index.html#stock-sheet']]
];
let term='',kind=-1,page=0,matched=[];
function findRecords(q,k){
 const words=[...new Set(tokens(q))];
 const preferred=recommendations.find(([key])=>words.includes(key))?.[1]||[];
 const scored=[];
 for(const row of indexed){
  let points=0,hits=0;
  if(k>=0){
   if(row.category!==browseNames[k])continue;
  }else if(q){
   if(!words.length)continue;
   for(const w of words){
    let p=row.words.has(w)?12:row.body.has(w)?5:0;
    if(!p&&w.length>=3&&[...row.words].some(s=>s.startsWith(w)))p=8;
    if(!p&&Object.hasOwn(synonyms,w)&&synonyms[w].some(s=>row.words.has(s)||row.body.has(s)))p=2;
    if(p){points+=p;hits++}
   }
   const pick=preferred.indexOf(row.path);
   const pin=pick>=0&&(words.length===1||words.every(v=>['customer','lead','local','missed','call','invoice','unpaid','cash','flow','price','job','quote','referral','partner'].includes(v)));
   if(pin)points=90-pick*7;
   if(!pin&&hits<Math.ceil(words.length*.57))continue;
   if(hits===words.length)points+=10;
   if(clean(row.title).includes(clean(q))&&!pin)points+=12;
   if(row.path==='#'+q.toLowerCase())points+=24;
  }
  scored.push({...row,points});
 }
 scored.sort((a,b)=>b.points-a.points||a.id-b.id);
 return scored;
}
function showMatches(){
 const count=matched.length;
 const batch=5;
 page=Math.max(0,Math.min(page,Math.ceil(count/batch)-1));
 const label=kind>=0?labelKinds[kind]:term?'“'+term+'”':'School library';
 one('.iresults h2').textContent=label;
 one('.imatches').innerHTML=matched.slice(page*batch,(page+1)*batch).map(row=>{
  const {category,title,desc,path,terms}=row;
  const more=category==='Guide'?'Related resource · '+terms:desc;
  return '<a class="imatch" href="'+safe(path)+'"><div><strong class="res">'+safe(category)+'</strong></div><div><b>'+safe(title)+'</b>'+(more?'<small>'+safe(more)+'</small>':'')+'</div><aside>'+arrow+'</aside></a>';
 }).join('')||'<div class="inone">No matches yet. Try “quote”, “bookkeeping” or “local customers”.</div>';
 all('.imatch').forEach(a => {
   if (a.hash && a.getAttribute('href').startsWith('#')) {
     a.onclick = e => {
       e.preventDefault();
       clearSearch();
       openStory(a.hash.slice(1));
     };
   }
 });
 const nav=one('.ipages');
 nav.innerHTML=count?'<span aria-live="polite">'+(page*batch+1)+'–'+Math.min(count,(page+1)*batch)+' of '+count+' results</span><div class="ipair">'+(page>0?'<button class="cursor-interaction" data-back>← Previous</button>':'')+(count>(page+1)*batch?'<button class="cursor-interaction" data-ahead>Next →</button>':'')+'</div>':'';
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{
  page+=b.hasAttribute('data-ahead')?1:-1;showMatches();
  one('.imatch').focus({preventScroll:true});results.scrollIntoView({block:'start'})
 });
 one('.iclose').textContent=kind>=0?'Back to sections ×':'Clear search ×';
}
function runSearch(q,k=-1){
 term=q.trim().slice(0,80);kind=k;page=0;
 search.value=term;
 matched=findRecords(term,k);
 results.hidden=false;home.hidden=true;root.classList.add('finding');
 showMatches();
 one('.iclose').focus({preventScroll:true});
 root.scrollIntoView({block:'start'});
}
function clearSearch(focus=false){
 const wasBrowsing=kind>=0;
 results.hidden=true;home.hidden=false;root.classList.remove('finding');search.value='';
 term='';kind=-1;page=0;
 if(focus&&wasBrowsing&&open!==-1){
  const launch=one('.imake:not(.practice-link)');
  if(launch){launch.focus({preventScroll:true});launch.scrollIntoView({block:'center'});return}
 }
 if(focus){search.focus({preventScroll:true});root.scrollIntoView({block:'start'})}
}
one('.isearchbox button').onclick=()=>runSearch(search.value);
search.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();runSearch(search.value)}};
one('.iclose').onclick=()=>clearSearch(true);
search.addEventListener('input',()=>{if(!search.value&&term)clearSearch()});
all('.isuggest button').forEach(button=>button.onclick=()=>runSearch(button.textContent));
const dollar=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
function makeLab(t,n){
 const descriptions=[
  ['What does one job cost?',['Hours','Pay per hour','Other costs'],[3,30,36],([h,p,c])=>dollar(h*p+c)+' in job costs','Fictional example in USD. Other costs include $18 in supplies and $18 in overhead. The total is before profit, fees and applicable taxes.'],
  ['What happens in one week?',['Starting cash','Cash in','Cash out'],[750,600,950],([b,i,o])=>dollar(b+i-o)+(b+i-o<0?' · shortfall':' · closing cash'),'Example in USD. Change the cash you expect to collect and check the result.']
 ];
 if(n===0||n===3){
  const [ttl,labels,amounts,compute,caption]=descriptions[n===0?0:1];
  t.innerHTML='<strong>'+ttl+'</strong><div class="inum">'+labels.map((s,i)=>'<label>'+s+'<input type="number" min="0" max="1000000" step="any" inputmode="decimal" value="'+amounts[i]+'"></label>').join('')+'</div><output aria-live="polite"></output><small>'+caption+'</small>';
  function update(){
   const vals=Array.from(t.querySelectorAll('input'),a=>a.valueAsNumber);
   if(!vals.every(v=>Number.isFinite(v)&&v>=0&&v<=1000000)){t.querySelector('output').textContent='Use amounts from 0 to 1,000,000.';return}
   if(n===3){
    const cents=vals.map(v=>Math.round((v+Number.EPSILON)*100));
    const total=cents[0]+cents[1]-cents[2];
    t.querySelector('output').textContent=dollar(total/100)+(total<0?' · shortfall':' · closing cash');
   }else t.querySelector('output').textContent=compute(vals);
  }
  t.oninput=update;update();return;
 }
 if(n===1){
  t.innerHTML='<strong>Try a fictional comparison</strong><p>Three of 20 jobs without written exclusions led to disputes. Compare 20 jobs with exclusions.</p><label>Disputes with exclusions <input type="range" min="0" max="20" value="2" step="1"></label><div class="ireadout"><span>Without</span>3 of 20 · 15%</div><div class="ichart" aria-hidden="true"><span style="width:15%"></span></div><div class="ireadout" aria-live="polite"><span>With</span><b></b></div><div class="ichart" aria-hidden="true"><span data-sample></span></div><small>These sample counts cannot tell us whether the wording caused the difference.</small>';
  const r=t.querySelector('input');
  function update(){const v=r.valueAsNumber;t.querySelector('b').textContent=v+' of 20 · '+(v*5)+'%';t.querySelector('[data-sample]').style.width=(v*5)+'%'}
  t.oninput=update;update();return;
 }
 const sets=[null,null,
   ['Follow Rosa’s fictional job',[['Quote','Dana accepts quote 0012 for $162. No cash has moved.'],['Invoice','The work is complete. Invoice 0007 for $162 is due March 17.'],['Payment','Dana pays $60. Record the payment and leave $102 open.']]],
   null,
   ['Reader test · proposed',[['Ask','Ask permission before recording an answer.'],['Measure','Note each step readers miss and how long it takes.'],['Revisit','Report counts, limits and edits, including changes that did not help.']]],
   ['Which shows practical skill?',[['Read a guide','Reading shows completion. To assess skill, ask the reader to do the task.'],['Prepare a quote','A new job gives someone a chance to choose costs, explain the price and defend assumptions.']]]];
 const [heading,choices]=sets[n];
 t.innerHTML='<strong>'+heading+'</strong><div class="ipair" role="group" aria-label="'+heading+'">'+choices.map(c=>'<button class="cursor-interaction">'+c[0]+'</button>').join('')+'</div><p aria-live="polite"></p>';
 const buttons=Array.from(t.querySelectorAll('button'));
 const pick=i=>{mark(buttons,i);t.querySelector('p').textContent=choices[i][1]};
 buttons.forEach((b,i)=>b.onclick=()=>pick(i));pick(0);
}
const mark=(buttons,n)=>buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
let ripple=null,anim=0;
function pulse(ev){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||ev.target.closest('button,a,input,form'))return;
 const bounds=hero.getBoundingClientRect();
 ripple=[ev.clientX-bounds.left,ev.clientY-bounds.top,performance.now()];
 if(!anim)anim=requestAnimationFrame(dots);
}
hero.addEventListener('pointerdown',pulse);
function dots(){
 if(anim){cancelAnimationFrame(anim);anim=0}
 const age=ripple?(performance.now()-ripple[2])/930:1;
 if(age>=1)ripple=null;
 const w=hero.clientWidth,h=hero.clientHeight;
 if(!w||!h)return;
 const scale=Math.min(devicePixelRatio||1,2);
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 const g=canvas.getContext('2d');if(!g)return;
 g.scale(scale,scale);
 const mobile=w<=675;
 const col='#2147e5';
 const pitch=Math.max(w/58,11);
 for(let j=0;j<=33;j++){
  const z=j/33,depth=Math.pow(z,2.65);
  const step=pitch*(.15+1.13*depth);
  const start=w*.56+Math.sin(z*7)*w*.032;
  g.beginPath();
  for(let k=-Math.ceil(start/step)-1;k<Math.ceil((w-start)/step)+2;k++){
   const x=start+k*step,v=x/w;
   const turn=1/(1+Math.exp(-16*(v-.65)));
   const crest=mobile?.21+.13*Math.sin(6*v):.12+.63*turn;
   const horizon=h*(1-crest);
   const wave=Math.sin(v*8.4+z*3.7)*h*.056+Math.cos(v*12-z*6)*h*.022;
   let y=horizon+(h*1.05-horizon)*depth+wave*(.2+z*.8);
   if(ripple){
    const dist=Math.hypot(x-ripple[0],y-ripple[1])-age*w*.68;
    y-=Math.cos(dist*.07)*Math.exp(-dist*dist/4300)*24*(1-age);
   }
   const r=Math.max(.18,step*(.13+.265*z)*(.32+.68*(mobile?1:turn)))*(mobile?1:.95);
   if(!mobile&&v<.54&&y<h*.84)continue;
   g.moveTo(x+r,y);g.arc(x,y,r,0,Math.PI*2);
  }
  g.fillStyle=col;g.globalAlpha=.27+.73*z;g.fill();
 }
 if(ripple)anim=requestAnimationFrame(dots);
}
function place(){
 const detail=one('.ideep');if(!detail||open<0)return;
 const items=all('.itile'),cols=root.clientWidth<=675?2:3;
 const end=Math.min(items.length-1,Math.floor(open/cols)*cols+cols-1);
 if(items[end].nextElementSibling!==detail)items[end].after(detail);
}
function openStory(id){
 if(id==='curriculum'||id==='cm-capstone'){
  if(id==='cm-capstone')curriculumMap.show('capstone');
  else curriculumMap.overview();
  return;
 }
 const story=document.getElementById(id);
 if(id==='model'){
  story.querySelector('input:checked').focus({preventScroll:true});
  story.scrollIntoView({block:'start'});
  return;
 }
 if(!story || !story.closest('.casebook'))return;
 story.open=true;
 story.scrollIntoView({block:'start'});
 story.querySelector('summary').focus({preventScroll:true});
}
function expand(n,scroll=false){
 one('.ideep')?.remove();open=n;
 const items=all('.itile');
 items.forEach((el,i)=>{el.setAttribute('aria-expanded',String(n===i));el.removeAttribute('aria-controls')});
 if(open<0)return;
 const d=areas[n],box=document.createElement('div');
 box.className='ideep';box.id='impact-area-detail';
 const cat=n<4?n:-1;
 box.innerHTML='<button class="ix cursor-interaction" aria-label="Close detail">×</button><div class="itry"><div><h3>'+d[2]+'</h3><p>'+d[3]+'</p><div class="ipair">'+(cat<0?'':'<button type="button" class="imake cursor-interaction">Browse '+facts[n]+' →</button>')+link(d[5],d[4])+link(d[7],d[6])+'</div></div><div class="itest"></div></div>';
 makeLab(box.querySelector('.itest'),n);
 const [id,text]=[['pricing','Try Rosa’s quote'],['intro','Check Dana’s scope'],['payment','Test a reminder'],['payment','Track a payment'],['pricing','Try the example'],['bakery','Try a new case']][n];
 const launch=document.createElement('button');
 launch.className='imake practice-link cursor-interaction';
 launch.textContent=text+' ↓';
 launch.onclick=()=>openStory(id);
 box.querySelector('.ipair').append(launch);
 if(cat>=0)box.querySelector('.imake').onclick=()=>runSearch('',cat);
 grid.append(box);items[n].setAttribute('aria-controls',box.id);place();
 box.querySelector('.ix').onclick=()=>{expand(-1);items[n].focus({preventScroll:true})};
 if(scroll){box.scrollIntoView({block:'nearest'});box.querySelector('.ix').focus({preventScroll:true})}
}
grid.innerHTML=areas.map((a,i)=>'<button type="button" class="itile cursor-interaction" aria-expanded="false">'+illustration(a[8])+'<span class="icategory"><small>'+facts[i]+'</small></span>'+plus+'<b>'+a[0]+'</b><span>'+a[1]+'</span></button>').join('');
all('.itile').forEach((b,i)=>b.onclick=()=>{expand(open===i?-1:i,true)});
function chooseStage(n){
 stage=n;mark(stages,n);
 const note=cases[topic][n];
 one('.iexample').innerHTML=illustration([['estimate','phone','store','introduce'][topic],'journal','lens','workflow'][n])+'<div><h3>'+note[0]+'</h3><p>'+note[1]+'</p></div>';
}
function chooseTopic(n){
 topic=n;mark(topics,n);
 const [title,body,label,path]=problems[n];
 one('.exercise').innerHTML='<h3>'+title+'</h3><p>'+body+'</p>'+link(path,label);
 chooseStage(stage)
}
function study(expanded){
 panel.hidden=!expanded;
 quick.setAttribute('aria-expanded',String(expanded));
 quick.textContent=expanded?'Hide the four stages ↑':'Try the four stages ↓';
}
all('.iart a, .pickup-links a').forEach(link=>{
 link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  openStory(link.hash.slice(1));
 };
});
topics.forEach((b,n)=>b.onclick=()=>{chooseTopic(n)});
stages.forEach((b,n)=>b.onclick=()=>{chooseStage(n)});
quick.onclick=()=>{study(panel.hidden);if(!panel.hidden)panel.scrollIntoView({block:'nearest'})};
root.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(!results.hidden)clearSearch(true);
 else if(open>=0)one('.ix').click();
});
all('.school-nav a, .ifoot a').forEach(a=>a.addEventListener('click',()=>{if(!results.hidden)clearSearch()}));
chooseTopic(0);
study(false);
new ResizeObserver(()=>{dots();place()}).observe(hero);
if(location.hash==='#cm-capstone')curriculumMap.show('capstone');
})();
