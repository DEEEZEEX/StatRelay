const $=id=>document.getElementById(id)
const feed=window.statFeed,params=new URLSearchParams(location.search||''),day=feed?.day||'2026-12-27'
let competition='EPL'
const competitions={EPL:'Premier League',LA_LIGA:'La Liga',BUNDESLIGA:'Bundesliga'}
const inComp=g=>g?.sport!=='Soccer'||(g.league||'EPL')===competition
function paint(t){
let palette={Mint:'#48e6ac',Cobalt:'#76c5ff',Ember:'#ffab63',Iris:'#c2a0ff'}
if(!Object.hasOwn(palette,t))t='Mint'
document.body.dataset.tone=t
try{localStorage.setItem('tone',t)}catch{}
$('tones').replaceChildren(...Object.entries(palette).map(([k,c])=>{let b=btn('',()=>paint(k));b.innerHTML='<i style="background:'+c+'"></i>'+k;b.setAttribute('aria-pressed',k===t);return b}))
}
let tone=params.get('tone')
try{tone ||= localStorage.getItem('tone')}catch{}
paint(tone)
$('day').replaceChildren(...(feed?.days||[day]).map(d=>new Option(new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'America/New_York'}),d)))
$('day').value=day;$('day').disabled=!feed
$('day').onchange=()=>{location.href='/?day='+$('day').value+'&sport='+sport+'&league='+competition}
$('sync').textContent=feed?'Updated '+new Date(feed.updated).toLocaleTimeString('en-US',{timeZone:'America/New_York'})+' ET':'Offline preview · Saved prices'
if(feed){
$('scopeDate').textContent=day+' · ET'
if(feed.warnings.length){$('sync').className='warn';$('sync').textContent+=' · '+feed.warnings.join(' · ')}
document.querySelector('footer').textContent='StatRelay · SportsGameOdds · Available full-game markets and recent results only. Research only. No wagers.'
if(Object.hasOwn(competitions,params.get('league')))competition=params.get('league')
}

const rushData={"Shedeur Sanders":{"12/20":22,"12/13":23,"12/6":75,"11/29":0,"11/8":28,"11/1":0,"9/27":0},"Justin Herbert":{"12/17":8,"12/13":57,"12/6":14,"11/22":32,"11/16":51,"11/8":7,"11/1":15,"10/18":26,"10/11":54,"10/4":40,"9/27":17,"9/20":2,"9/13":29},"Jacoby Brissett":{"12/20":1,"12/13":-6,"11/29":4,"11/22":7,"11/16":2},"Malik Willis":{"12/20":38,"11/8":7,"11/1":2,"10/25":37,"10/11":74,"10/4":11,"9/27":56,"9/20":6,"9/13":39},"Geno Smith":{"12/20":-1,"12/13":26,"11/29":-2,"11/22":4,"11/15":0,"11/8":8,"11/1":4,"10/25":0,"10/18":-1,"10/11":7,"10/4":0,"9/27":12,"9/20":17,"9/13":7},"Tommy DeVito":{"12/21":2,"12/10":3,"12/6":31,"11/29":12,"11/15":19,"11/8":0,"9/27":2},"Baker Mayfield":{"12/20":32,"12/13":0,"12/6":20,"11/30":20,"11/22":36,"11/8":0,"11/1":14,"10/25":1,"9/27":6,"9/20":29,"9/13":30},"Bryce Young":{"12/20":9,"12/13":-3,"12/6":0,"11/30":0,"11/22":-2,"11/15":1,"11/8":13,"10/29":0,"10/25":9,"10/18":6,"10/4":3,"9/27":0,"9/20":6,"9/13":10},"Cameron Ward":{"12/20":8,"12/13":33,"12/6":7,"11/29":43,"11/22":3,"11/15":39,"11/1":41,"10/25":5,"10/18":7,"10/11":2,"10/4":27,"9/27":2,"9/20":7,"9/13":21},"Brock Purdy":{"12/17":15,"12/13":28,"12/6":10,"11/22":0,"11/15":21,"11/8":40,"10/25":5,"10/19":28,"10/11":6,"10/4":29,"9/27":34,"9/20":30,"9/10":29},"Dak Prescott":{"12/20":48,"12/7":21,"11/26":19,"11/22":9,"11/15":7,"11/8":1,"11/1":20,"10/26":8,"10/18":7,"10/8":0,"10/4":7,"9/27":19,"9/20":26,"9/13":14},"Patrick Mahomes":{"12/21":21,"12/13":22,"12/3":26,"11/26":2,"11/22":0,"11/15":15,"11/8":8,"11/1":6,"10/25":14,"10/18":16,"10/4":0,"9/27":1,"9/20":17,"9/14":23},"Trevor Lawrence":{"12/14":2,"12/6":46,"11/29":1,"11/22":7,"11/15":27,"11/5":-1,"11/1":10,"10/18":11,"10/11":25,"10/4":0,"9/27":25,"9/20":6,"9/13":3},"Josh Allen":{"12/19":47,"12/13":49,"12/6":70,"11/26":43,"11/22":0,"11/15":5,"11/9":15,"11/1":30,"10/18":1,"10/12":121,"10/4":4,"9/27":22,"9/17":69,"9/13":23,"12/25":25}}
if(!feed)for(let r of roster)if(r.k==='CMP')for(let g of r.games)g.push(rushData[r.name]?.[g[0]]??null)
const schema={
SO:soccerStats,SG:['Saves',...soccerStats],G:['Shots on Goal','Points','Assists','Goals','Hits','Blocked shots'],W:['Saves','Shots faced','Goals allowed','Minutes','Save percentage'],FC:['Goals','Shots','Shots on target','Passes','Fouls','Yellow cards'],
MIN:['Points','Rebounds','Assists','Threes Made','Steals','Blocks','Turnovers','Minutes','Pts + Reb + Ast'],
CMP:['Passing TDs','Passing Yards','INTs thrown','Completions','Pass attempts','Sacks taken','Rushing Yards'],
ATT:['Rushing Yards','Carries','Rushing TDs','Receiving Yards','Receptions','Targets','Receiving TDs','Scrimmage yards'],
REC:['Receiving Yards','Receptions','Targets','Receiving TDs','Rushing Yards','Carries','Rushing TDs','Scrimmage yards'],
FGM:['Field goals made','Field goal attempts','Extra points made','Kicking points','Longest field goal'],
TKL:['Sacks','Interceptions','Combined tackles','Solo tackles','Tackles for loss','Passes defended','Forced fumbles']}
const pos={FW:'Forwards',MF:'Midfielders',DF:'Defenders',GK:'Goalkeepers',Other:'Unclassified',Club:'Clubs',Skater:'Skaters',Goalie:'Goalies',All:'All positions',QB:'Quarterbacks',RB:'Running backs',WR:'Wide receivers',TE:'Tight ends',K:'Kickers',DEF:'Defense',G:'Guards',F:'Forwards',C:'Centers'}
const oldNames=['LeBron James','Stephen Curry','Jalen Brunson','Jayson Tatum']
if(!feed)for(let [who,data] of Object.entries({"Chuba Hubbard":{"team":"CAR","games":[["12/20","vs","CIN",100,19,2,10,3,5,0,110],["12/13","vs","NO",174,31,3,21,2,2,0,195],["12/6","@","MIN",51,11,0,41,4,6,0,92],["11/30","@","TB",198,25,3,22,4,5,0,220],["11/22","vs","BAL",120,27,2,0,0,0,0,120],["11/15","@","NO",92,27,2,80,5,5,0,172],["11/8","vs","DEN",79,16,0,17,4,5,0,96],["10/29","@","GB",81,22,1,38,7,8,0,119],["10/25","vs","TB",33,7,0,27,4,5,0,60],["10/18","@","PHI",120,28,1,1,1,2,0,121],["10/4","vs","DET",122,20,2,7,1,2,0,129],["9/27","@","CLE",82,19,0,28,4,4,0,110],["9/20","@","ATL",53,12,0,11,2,2,1,64],["9/13","vs","CHI",49,10,1,38,3,3,1,87]]},"Denzel Boston":{"team":"CLE","games":[["12/20","@","NYG",16,1,5,0,0,0,0,16],["12/13","vs","ATL",12,2,2,0,0,0,0,12],["12/6","vs","CIN",19,1,1,0,0,0,0,19],["11/15","vs","HOU",16,1,2,0,0,0,0,16],["11/8","@","NO",98,6,7,0,0,0,0,98],["11/1","@","PIT",37,6,12,0,0,0,0,37],["10/25","@","TEN",27,3,8,0,0,0,0,27],["10/18","vs","BAL",15,1,5,0,0,0,0,15],["10/11","@","NYJ",46,3,7,1,0,0,0,46],["10/1","vs","PIT",89,4,7,0,0,0,0,89],["9/27","vs","CAR",41,2,4,0,0,0,0,41],["9/20","@","TB",95,5,7,1,0,0,0,95],["9/13","@","JAX",59,2,4,1,0,0,0,59]]}}))Object.assign(roster.find(r=>r.name===who),data)
const sources=roster.map((r,i)=>{
if(!feed)if(r.k==='W')for(let g of r.games)g.push(g[4]>0&&Number.isFinite(g[3])?Math.round(1000*g[3]/g[4])/10:null)
r.index=i;r.markets=(r.cols||schema[r.k]).slice();if(r.sport==='Soccer'&&r.k!=='FC')r.markets=r.markets.filter((s,j)=>r.games.some(g=>Number.isFinite(g[3+j]))||feed);r.quotes=(slate[r.id]?.props||[]).filter(a=>a[0]===r.name)
for(let a of r.quotes)if(!r.markets.includes(a[1]))r.markets.push(a[1])
if(!feed)if(r.k==='MIN')for(let g of r.games)g.push(g[3]+g[4]+g[5])
r.opp=codes[r.id]?.split(' ').find(t=>r.team&&t!==r.team)||''
r.normal=r.name.toLowerCase().replace(/ø/g,'o').normalize('NFD').replace(/[\u0300-\u036f'’.]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
return r})
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return []}}
let saved=read('sr3saved'),slip=read(feed?'sr6slip':'sr3slip'),sport='NFL',game=-1,position='All',stat='',book='',filter='',page=0,only=false,active,threshold=0,side=0,n=10,against='',scroll=0,kind='stats'
const unique=a=>[...new Set(a)]
const fmt=x=>Number(x.toFixed(2)),sum=v=>v.reduce((a,b)=>a+b,0),avg=v=>v.length?fmt(sum(v)/v.length):'—'
const norm=x=>x.toLowerCase().replace(/ø/g,'o').normalize('NFD').replace(/[\u0300-\u036f'’.]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const price=x=>x>0?'+'+x:''+x
function persist(){try{localStorage.setItem('sr3saved',JSON.stringify(saved));localStorage.setItem(feed?'sr6slip':'sr3slip',JSON.stringify(slip))}catch{}}
function btn(label,fn,c=''){let b=document.createElement('button');b.textContent=label;b.onclick=fn;b.className=c;return b}
function tabs(id,a,selected,fn){$(id).replaceChildren(...a.map(([v,label])=>{let b=btn(label,()=>fn(v),v===selected?'on':'');b.setAttribute('aria-pressed',v===selected);return b}))}
function options(id,items,title,v){$(id).replaceChildren(new Option(title,''),...items.map(s=>new Option(s,s)));$(id).value=v}
function setLeague(v){sport=v;game=-1;position='All';stat=book=filter=$('filter').value='';only=false;page=0;$('games').scrollLeft=0;loadBoard()}
const names=["FanDuel","DraftKings","Caesars Sportsbook","BetRivers","Bally Bet","Fanatics","theScore","BetMGM","Bet365","Hard Rock Bet","Pinnacle","Bovada","BookMaker","betPARX"]
if(feed)for(let b of new Set(extraPrices.map(x=>x[5])))if(!names.includes(b))names.push(b)
let preferred=read('sr5books').filter(x=>typeof x==='string'),draft=[]
const allowed=b=>!preferred.length||preferred.includes(b)
function badge(b){if(names.indexOf(b)>=14||!names.includes(b)){let s=document.createElement('span');s.textContent=b;return s}let i=document.createElement('span');i.className='badge bk'+names.indexOf(b);i.title=b;i.setAttribute('role','img');i.setAttribute('aria-label',b);if(!names.includes(b))i.textContent=b;return i}
function refreshBooks(){
$('prefs').replaceChildren(...(preferred.length===1?[badge(preferred[0]),' Only']:['★ '+(preferred.length||'All')+' books']))
}
function editBooks(){
$('bookGrid').replaceChildren(...names.map(b=>{let on=draft.includes(b),el=btn('',()=>{draft=on?draft.filter(v=>v!==b):[...draft,b];editBooks()},on?'picked':'');el.append(badge(b),on?'★':'☆');el.title=b;el.setAttribute('aria-pressed',on);return el}))
}
$('prefs').onclick=()=>{draft=preferred.slice();editBooks();$('shops').showModal()}
$('resetBooks').onclick=()=>{draft=[];editBooks()}
$('applyBooks').onclick=()=>{preferred=draft;try{localStorage.setItem('sr5books',JSON.stringify(preferred))}catch{};refreshBooks();$('shops').close();book='';op=page=0;loadBoard();if(oddsMode)oddsFilters();if(active)offers()}
function quote(r,s){let q=r.quotes.find(a=>a[1]===s);if(!preferred.length)return q
let a=lineChoices(r,s);if(q&&a.some(x=>x[4]===q[2]))return q
if(a.length)return [r.name,s,a[0][4]]}
function range(r,s,count=10,opp='',venue=''){
let j=(r.cols||schema[r.k]).indexOf(s)
if(j<0)return []
let arr=r.games
let z=oldNames.indexOf(r.name)
if(!feed)if(opp&&z>=0&&[0,1,2,3,8].includes(j)){
let prior=previous[z].games.concat(logs[z].games.map(g=>[g[0]+'/'+(+g[0].split('/')[0]>9?24:25),...g.slice(1)]))
if(!z&&opp==='GSW')prior=warriors
arr=arr.map(g=>[g[0]+'/26',...g.slice(1)]).concat(prior.map(g=>[...g.slice(0,7),null,null,null,null,g[3]+g[4]+g[5]]))
}
return arr.filter(g=>(!opp||g[2]===opp)&&(!venue||g[1]===venue)&&Number.isFinite(g[j+3])).slice(0,count||999)
}
const vals=(r,s,a)=>a.map(g=>g[(r.cols||schema[r.k]).indexOf(s)+3])
function researchLine(v){return v.length?Math.max(.5,Math.round(sum(v)/v.length)-.5):.5}
function favorite(r,s){let key=r.name+'|'+s;let b=btn(saved.includes(key)?'★':'☆',e=>{e.stopPropagation();saved=saved.includes(key)?saved.filter(k=>k!==key):[...saved,key];persist();if(active){b.textContent=saved.includes(key)?'★':'☆'}else drawRows()},saved.includes(key)?'gold':'muted');b.setAttribute('aria-label','Save '+r.name+' '+s);return b}
function loadBoard(){
mainNav()
let games=slate.map((g,i)=>({...g,i})).filter(g=>g.sport===sport&&inComp(g))
$('comp').hidden=sport!=='Soccer'
tabs('comp',Object.entries(competitions),competition,v=>{competition=v;setLeague('Soccer')})
$('matchesEmpty').hidden=!!games.length
$('matchesEmpty').textContent=!feed?'No '+competitions[competition]+' fixtures in this snapshot. Showing two sample player logs.':'No fixtures returned for this date. Check data status or choose another day.'
$('games').replaceChildren(...[{i:-1},...games].map(({i,time})=>{let b=btn('',()=>{game=i;stat=book=filter=$('filter').value='';position='All';page=0;loadBoard()},game===i?'on':'')
b.innerHTML=i<0?'<b>All games</b><small>'+games.length+' matchups</small>':'<b>'+codes[i].replace(' ',' @ ')+'</b><small>'+(feed?time:time+(i>28?' AM':' PM'))+' ET</small>';return b}));$('games').parentElement.hidden=!games.length
tabs('positions',(sport==='NFL'?['All','QB','RB','WR','TE','K','DEF']:sport==='NHL'?['All','Skater','Goalie']:sport==='Soccer'?['All','FW','MF','DF','GK','Club']:['All','G','F','C']).concat(feed&&sources.some(r=>r.sport===sport&&r.position==='Other')?['Other']:[]).map(x=>[x,pos[x]]),position,v=>{position=v;stat=book='';page=0;loadBoard()})
$('positions').hidden=false;let pool=sources.filter(r=>(!feed||r.id>=0)&&r.sport===sport&&inComp(slate[r.id]||r)&&(game<0||game===r.id)&&(position==='All'||position===r.position))
options('market',unique(pool.flatMap(r=>r.markets)),'All props',stat)
options('book',unique(pool.flatMap(r=>(linesByName.get(r.name)||[]).filter(x=>x[4]!=null&&allowed(x[5])).map(x=>x[5]))).sort(),preferred.length?'Favorite books':'All books',book)
drawRows()
}
function drawRows(){
let entries=[]
for(let r of sources){
if(feed&&r.id<0||!inComp(slate[r.id]||r)||r.sport!==sport||game>=0&&game!==r.id||position!=='All'&&position!==r.position)continue
let g=slate[r.id]
if(!norm([r.name,r.team,g?.away,g?.home,codes[r.id]].join(' ')).includes(norm(filter)))continue
let markets=stat?[stat]:only||book?r.markets:[(!feed&&r.k==='SO'?((r.markets.find(s=>s===(r.position==='FW'?'Shots':r.position==='MF'?'Passes':'Tackles'))||r.markets[0])):r.quotes.find(x=>allowed(x[4])||allowed(x[6]))?.[1])||r.markets[0]]
for(let s of markets){
if(!r.markets.includes(s)||only&&!saved.includes(r.name+'|'+s))continue
let q=quote(r,s);if(book){let list=lineChoices(r,s).filter(x=>x[5]===book);if(!list.length)continue;if(!q||![q[4],q[6]].includes(book))q=[r.name,s,list[0][4]]}
entries.push({r,s,q})
}}
entries.sort((a,b)=>Number(a.r.k==="FC")-Number(b.r.k==="FC")||(a.r.id<0)-(b.r.id<0)||Number(!a.q)-Number(!b.q)||a.r.id-b.r.id||a.r.index-b.r.index)
$('starred').className=only?'saved':''
$('heading').textContent=stat|| (sport==='Soccer'?position==='Club'?'Club stats':'Soccer props':position==='All'?'Player props':pos[position])
$('scope').textContent=unique(entries.map(x=>x.r.name)).length+(sport==='Soccer'?' results · Club logs vary by player · ':' players · ')+(stat||only||book?'Filtered markets':'Open a player for all stats')+' · Over hit rates'
const labels=['Player','Prop','Line','Last 10','L5','L10','']
$('players').innerHTML='<div class="tr labels">'+labels.map(t=>'<span>'+t+'</span>').join('')+'</div>'
if(!entries.length)$('players').append(btn('No matches · Clear filters',()=>setLeague(sport)))
const pageCount=Math.max(1,Math.ceil(entries.length/14));page=Math.min(page,pageCount-1)
for(let {r,s,q} of entries.slice(page*14,page*14+14)){
let v=vals(r,s,range(r,s)),l=q?.[2]??researchLine(v),max=Math.max(...v,1,l),row=document.createElement('div')
let rate=a=>a.some(x=>x!==l)?Math.round(100*a.filter(x=>x>l).length/a.filter(x=>x!==l).length)+'%':'—'
row.className='tr';row.tabIndex=0;row.setAttribute('role','link');row.onclick=()=>openResult(r,s,book&&q?{l:q[2],side:+!lineChoices(r,s).some(x=>x[4]===q[2]&&x[5]===book&&x[3]==='Over')}:{} )
row.onkeydown=e=>{if(e.target===row&&e.key==='Enter')row.click()}
row.innerHTML='<div class="person"><span class="team">'+(r.team||r.position)+'</span><div><b>'+r.name+'</b><small>'+r.position+' · '+(r.id<0?'Recent logs':codes[r.id].replace(' ',' @ '))+'</small></div></div><div>'+s+'</div><div><b>'+(q||v.length?l:'—')+'</b><small>'+(q?'Listed':'Custom')+'</small></div><div class="mini">'+(v.length?v.slice().reverse().map(x=>'<i class="'+(x>l?'':x===l?'tie':'low')+'" style="height:'+Math.max(7,x/max*100)+'%"></i>').join(''):'No log')+'</div><b>'+rate(v.slice(0,5))+'</b><b>'+rate(v)+'</b>'
row.append(favorite(r,s));$('players').append(row)}
const turn=d=>{page+=d;drawRows();$('heading').scrollIntoView({block:'start'})}
let back=btn('Previous',()=>turn(-1)),next=btn('Next',()=>turn(1));back.disabled=page===0;next.disabled=page+1>=pageCount;$('pager').replaceChildren(back,'Page '+(page+1)+' of '+pageCount,next)
}
$('market').onchange=e=>{stat=e.target.value;page=0;drawRows()}
$('book').onchange=e=>{book=e.target.value;page=0;drawRows()}
$('filter').oninput=e=>{filter=e.target.value;page=0;drawRows()}
$('starred').onclick=()=>{only=!only;page=0;drawRows()}
$('prev').onclick=()=>$('games').scrollBy({left:-340,behavior:'smooth'})
$('next').onclick=()=>$('games').scrollBy({left:340,behavior:'smooth'})
let market=''
function openResult(r,s,opt={},push=true){
$('answerView').hidden=true;$('nav').hidden=true;
if(!active)scroll=window.scrollY
active=r;market=s;n=opt.n??10;against=opt.opp||'';side=opt.side||0;kind=opt.kind||'stats';$('venue').value=opt.venue||''
threshold=opt.l??quote(r,s)?.[2]??researchLine(vals(r,s,range(r,s)))
$('hint').hidden=true;$('browse').hidden=true;$('player').hidden=false
if(push)try{history.pushState({i:r.index,s,opt},'', '#research-'+r.index+'-'+encodeURIComponent(s))}catch{}
document.title=r.name+' · '+s+' | StatRelay'
$('season').textContent=feed?r.sport+' · Available logs · Board for '+day:r.sport==='Soccer'?'2026–27 · Available club matches only':r.sport+' · '+(r.sport==='NFL'?'2026':'2026–27')+' regular season'
$('intro').innerHTML='<div class="row"><div class="person"><span class="team">'+(r.team||r.position)+'</span><div><h3>'+r.name+'</h3><small>'+pos[r.position]+(r.id>=0?' · '+codes[r.id].replace(' ',' @ ')+' on '+day:' · Recent logs')+'</small></div></div><div id="save"></div></div><h1 id="answer" aria-live="polite"></h1><p id="context"></p><div class="chips" id="chips"></div>'
$('save').append(favorite(r,s))
tabs('chips',r.markets.map(t=>[t,t]),s,t=>openResult(r,t,{n,opp:against,venue:$('venue').value}))
$('line').min=0;$('line').max=Math.max(5,Math.ceil(threshold*1.5),...lineChoices(r,s).map(x=>x[4]),...vals(r,s,range(r,s,0)));$('line').value=threshold
render();window.scrollTo(0,0)
}
function browse(){
$('nav').hidden=false;$('answerView').hidden=true;
active=null;$('hint').hidden=true;$('browse').hidden=false;$('player').hidden=true;document.title='StatRelay · Player research';drawRows();window.scrollTo(0,scroll)
}
function home(){if(oddsMode&&!active&&$('answerView').hidden){oddsMode=false;mainNav()}if(active||!$('answerView').hidden)try{history.pushState(null,'','#players')}catch{};browse()}
$('back').onclick=home;$('home').onclick=home;$('home').onkeydown=e=>{if(e.key==='Enter')home()}
window.onpopstate=e=>{let z=e.state;if(z?.ask){showAnswer(sources[z.i],z.s,z.opt,false,z.ask);return}if(z?.odds){openOdds(false);return}if(!z){oddsMode=false;mainNav()}z?openResult(sources[z.i],z.s,z.opt,false):browse()}
function render(){
let r=active,s=market,j=(r.cols||schema[r.k]).indexOf(s),venue=$('venue').value
let rows=range(r,s,n,against,venue),v=vals(r,s,rows),size=v.length
const hit=x=>side?x<threshold:x>threshold
let h=v.filter(hit).length,ties=v.filter(x=>x===threshold).length,decisions=size-ties
const pct=(a,b)=>b?Math.round(100*a/b)+'%':'—',dir=side?'under':'over'
let wins=h+' of '+size,avgText=avg(v),total=sum(v)
let scope=(against?' vs '+against:'')+(venue==='vs'?' at home':venue?' on the road':'')
let label=s.toLowerCase().replace('tds','touchdowns').replace('ints thrown','interceptions thrown').replace('threes made','made threes').replace('pts + reb + ast','points, rebounds and assists combined')
if(total===1&&label.endsWith('s'))label=label.slice(0,-1)
let phrase=r.name+' recorded '+fmt(total)+' '+label+' in '+(n&&size===n?'the last ':'')+size+' games'+scope+'.'
if(kind==='hit')phrase=r.name+' went '+dir+' '+threshold+' '+label+' in '+wins+' games'+scope+'.'
else if(kind==='average'||/yards|minutes|points|assists|rebounds|longest|threes/i.test(s)&&kind!=='sum')phrase=r.name+' averaged '+avgText+' '+label+' across '+size+' games'+scope+'.'
if(kind==='high'||kind==='low')phrase=r.name+' had a '+kind+' of '+(kind==='high'?Math.max(...v):Math.min(...v))+' '+label+' across '+size+' games'+scope+'.'
$('answer').textContent=size?phrase.replace(/\b1 games\b/,'1 game'):'No matching '+s+' log for '+r.name+scope+'.'
$('context').textContent=size?rows.at(-1)[0]+' – '+rows[0][0]+' · '+(n&&n>size?'Only '+size+' games available · ':'')+wins+' '+dir+' '+threshold+(ties?' · '+ties+' pushes':'')+' · '+pct(h,decisions)+' hit rate'+(ties?' excluding pushes':''):'Choose another market or filter. Unavailable stats are never counted as zero.'
let windows=r.sport==='Soccer'?[[5,'L5'],[10,'L10']]:[[5,'L5'],[10,'L10'],[20,'L20'],[0,feed?'All logs':'Season']]
if(n&&![5,10,20].includes(n))windows.unshift([n,'L'+n])
if(r.k!=='FC'&&(r.opp||against))windows.push([-1,'vs '+(against||r.opp)])
tabs('windows',windows,against?-1:n,k=>{if(k===-1){against=against||r.opp;n=0}else{against='';n=k}render()})
tabs('sides',[[0,'Over'],[1,'Under']],side,i=>{side=i;kind='hit';render()})
$('stats').innerHTML=['Total','Average','Hit rate','Hits'].map((t,i)=>'<div><small>'+t+'</small><strong class="'+(i===2?'green':'')+'">'+(size?[fmt(total),avgText,pct(h,decisions),h+'/'+size][i]:'—')+'</strong></div>').join('')
let chart=$('plot');chart.hidden=!size;chart.replaceChildren();chart.classList.toggle('dense',size>10)
let lo=Math.min(0,...v),hi=Math.ceil(Math.max(threshold,...v,1)/4)*4,percent=x=>100*(x-lo)/(hi-lo)
for(let i=0;i<5;i++)chart.insertAdjacentHTML('beforeend','<div class="gridline" style="bottom:'+25*i+'%"><span>'+(Math.abs(25*i-percent(threshold))<10?'':fmt(lo+(hi-lo)*i/4))+'</span></div>')
let desc='Oldest to newest · Green = hit, coral = miss, gold = push'
$('info').textContent=size?desc:'No game data'
rows.slice().reverse().forEach((g,i)=>{let x=g[3+j],detail=g[0]+' '+g[1]+' '+g[2]+' · '+x+' '+s
let b=btn('',()=>$('info').textContent=detail,'bar');b.onfocus=b.onmouseenter=b.onclick;b.setAttribute('aria-label',detail)
b.innerHTML='<div class="'+(hit(x)?'':x===threshold?'tie':'miss')+'" style="height:max(3px,'+percent(x)+'%)">'+(size<=20?'<b>'+x+'</b>':'')+'</div>'+(size<=10||i%Math.ceil(size/9)===0?'<small>'+g[2]+'</small>':'');chart.append(b)})
chart.insertAdjacentHTML('beforeend','<div class="cut" style="bottom:'+percent(threshold)+'%"><span>'+threshold+'</span></div>')
$('num').value=threshold
$('rates').innerHTML=(r.sport==='Soccer'?[5,10]:[5,10,0]).map(k=>{let a=vals(r,s,range(r,s,k,against,venue)),b=a.filter(hit).length;return '<div class="rates"><small>'+(k?'Last '+k:against?'Meetings':r.sport==='Soccer'?'Available':feed?'All logs':'Season')+'</small><b>'+b+'/'+a.length+' · '+pct(b,a.filter(x=>x!==threshold).length)+'</b></div>'}).join('')
let cols=[j,...(r.cols||schema[r.k]).map((x,i)=>i).filter(i=>i!==j)]
$('log').innerHTML='<div class="row"><h2>Game log</h2><small>'+size+' games · Newest first</small></div>'+(size?'<table><thead><tr><th>Date</th><th>Opponent</th><th>'+s+'</th><th>Result</th>'+cols.slice(1).map(i=>'<th>'+(r.cols||schema[r.k])[i]+'</th>').join('')+'</tr></thead><tbody>'+rows.map(g=>'<tr><td>'+g[0]+'</td><td>'+g[1]+' '+g[2]+'</td><td class="main">'+g[3+j]+'</td><td class="'+(hit(g[3+j])?'green">Hit':g[3+j]===threshold?'gold">Push':'red">Miss')+'</td>'+cols.slice(1).map(i=>'<td>'+(g[3+i]??'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'')
offers()
}
$('venue').onchange=render
$('line').oninput=()=>{threshold=+$('line').value;kind='hit';render()}
for(let id of ['minus','plus'])$(id).onclick=()=>{$('line').value=threshold+(id==='minus'?-.5:.5);$('line').oninput()}
function ticket(){
persist();$('count').textContent=slip.length;let wrap=$('slip');wrap.innerHTML=slip.length?'<p>Saved selections · Check current prices</p>':'<p>Open a player and select a listed line to start your parlay.</p>'
let list=[]
for(let b of unique(slip.map(a=>a.book))){let t=document.createElement('h3');if(names.includes(b))t.append(badge(b));else t.textContent=b;wrap.append(t);list.push(b)
for(let a of slip.filter(x=>x.book===b)){let row=document.createElement('div'),text=document.createElement('div'),small=document.createElement('small')
row.className='row';text.textContent=a.name;small.textContent=a.pick+' '+a.odds;if(feed&&a.odds!=='Unpriced'&&!priceRows.some(row=>{let p=asPick(row);return p.key===a.key&&p.book===a.book&&p.pick===a.pick&&p.odds===a.odds}))small.textContent+=' · Saved price unavailable';text.append(small);list.push(a.name+' '+small.textContent)
row.append(text,btn('×',()=>{slip=slip.filter(x=>x!==a);ticket();if(active)offers();if(oddsMode)drawOdds()}));wrap.append(row)}}
if(slip.length){let note=document.createElement('p');note.textContent='Prices can change. Separate books are shown individually. No transfer or wager.';wrap.append(note,btn('Copy picks',async e=>{try{await navigator.clipboard.writeText(list.join('\n'));e.target.textContent='Copied'}catch{let a=document.createElement('textarea');a.value=list.join('\n');wrap.append(a);a.select()}}))}
}
$('slipBtn').onclick=()=>$('drawer').showModal();$('close').onclick=()=>$('drawer').close()
function hint(text,a=[]){
let h=$('hint');h.hidden=false;h.replaceChildren(text)
for(let r of a.slice(0,10))h.append(btn(r.name+' · '+(r.team||r.position),()=>{$('query').value=r.name;ask()}))
}
const aliases={warriors:'GSW',lakers:'LAL',knicks:'NYK',celtics:'BOS',bills:'BUF',packers:'GB',vikings:'MIN',broncos:'DEN',bengals:'CIN',rams:'LAR',bears:'CHI',commanders:'WAS',texans:'HOU',eagles:'PHI',seahawks:'SEA',giants:'NYG',lions:'DET',colts:'IND',bucks:'MIL',cavs:'CLE',sixers:'PHI',bulls:'CHI',suns:'PHX',pelicans:'NOP',mavericks:'DAL',raptors:'TOR'}
slate.forEach((g,i)=>[g.away,g.home].forEach((name,j)=>{aliases[name.split(' ').at(-1).toLowerCase()]=codes[i].split(' ')[j]}))
const rules=[
[/pass(?:ing)? (?:td|touchdown)|past (?:td|touchdown)|touchdown pass|thrown (?:td|touchdown)/,'Passing TDs'],
[/pass(?:ing)? (?:yards|yds)|past (?:yards|yds)/,'Passing Yards'],
[/rush(?:ing)? (?:td|touchdown)/,'Rushing TDs'],[/rush(?:ing)? (?:yards|yds)/,'Rushing Yards'],
[/rec(?:eiving)? (?:td|touchdown)/,'Receiving TDs'],[/rec(?:eiving)? (?:yards|yds)/,'Receiving Yards'],
[/recep|catches/,'Receptions'],[/targets?/,'Targets'],[/carries|rush attempts/,'Carries'],[/completions/,'Completions'],[/pass attempts/,'Pass attempts'],
[/longest (field goal|fg)/,'Longest field goal'],[/field goal attempts|fga/,'Field goal attempts'],[/field goals?|fgm/,'Field goals made'],[/extra points?|xpm/,'Extra points made'],[/kicking points/,'Kicking points'],
[/solo tackles/,'Solo tackles'],[/tackles for loss/,'Tackles for loss'],[/tackles/,'Combined tackles'],[/passes defended/,'Passes defended'],[/forced fumbles/,'Forced fumbles'],[/\bpra\b|points.*rebounds.*assists/,'Pts + Reb + Ast'],[/threes?|3pt|3pm/,'Threes Made'],[/rebounds?|\breb\b|boards/,'Rebounds'],[/assists?|\bast\b/,'Assists'],[/steals/,'Steals'],[/blocks/,'Blocks'],[/turnovers/,'Turnovers'],[/minutes/,'Minutes'],[/points|\bpts\b/,'Points']]
function ask(){$('suggest').hidden=true;
let raw=$('query').value.toLowerCase().replace(/[’']/g,'').replace(/(\d+)\s*\+/g,'at least $1').replace(/(\d+)\s*or more/g,'at least $1'),q=norm(raw).replace(/\b(?:previous|latest|most recent)\b/g,'last').replace(/\blast game\b/g,'last 1 game').replace(/\blast (\d+) (?:road|away) games/g,'last $1 away games').replace(/\b(last|past|recent) (one|two|three|four|five|six|seven|eight|nine|ten|twenty)\b/g,(_,p,n)=>p+' '+(n==='twenty'?20:'zero one two three four five six seven eight nine ten'.split(' ').indexOf(n)))
let full=sources.filter(x=>(' '+q+' ').includes(' '+x.normal+' ')||(' '+q+' ').includes(' '+x.normal+'s '))
if(full.some(x=>x.k!=='FC'))full=full.filter(x=>x.k!=='FC')
if(full.length>1)full=full.filter(x=>!full.some(y=>y!==x&&norm(y.name).includes(norm(x.name))))
if(full.length===2&&/\b(vs|versus|and|compare)\b/.test(q))return compareTwo(full,q)
if(/\b(first half|second half|quarter|playoffs?|career|without|injured|projected|projection|yesterday|tomorrow|last year|this week)\b/.test(q))return hint('That split is unavailable. Try a recent game count, venue or opponent.')
let matches=full.length?full:sources.filter(r=>r.normal.split(' ').some(w=>w.length>=3&&q.split(' ').includes(w)))
if(matches.length!==1){
let candidates=matches.length?matches:sources.filter(x=>norm(x.name).includes(q))
return hint(matches.length?'Which player? ':'Try a full player name and a stat. ',candidates)}
let r=matches[0],qb=r.k==='CMP'
if(feed&&/season/.test(q))return hint('Only recent finals are loaded. Try last 5 or last 10.')
if(/playoffs?|career|without|first half|quarter [1-4]|202[0-5]|injury|projection/.test(q))return hint('This search covers available game logs.')
let s=rules.find(([re])=>re.test(q))?.[1]
let explicit=r.markets.slice().sort((a,b)=>b.length-a.length).find(m=>(' '+q+' ').includes(' '+norm(m)+' '));if(explicit&&(!s||explicit.length>=s.length))s=explicit
if(/\b(yards?|yds)\b/.test(q)&&!s)s=qb?'Passing Yards':r.k==='ATT'?'Rushing Yards':r.k==='REC'?'Receiving Yards':'Yards'
if(/scrimmage/.test(q))s='Scrimmage yards'
if(r.k==='FC'||r.k==='G'||r.k==='W'){
if(/shots on target/.test(q))s='Shots on target'
else if(/shots faced/.test(q))s='Shots faced'
else if(/shots/.test(q))s=r.k==='G'?'Shots on Goal':'Shots'
else if(/saves/.test(q))s='Saves'
else if(/goals/.test(q))s=r.k==='W'?'Goals allowed':'Goals'
else if(/hits/.test(q))s='Hits'
else if(/passes/.test(q))s='Passes'
}
if(r.k==='SO'||r.k==='SG'){
let direct=r.markets.slice().sort((a,b)=>b.length-a.length).find(m=>(' '+q+' ').includes(' '+norm(m)+' '))
let alias=[[/goals? (and |plus )?assists?/,'Goals + assists'],[/completed pass|passes completed|accurate pass/,'Accurate passes'],[/key pass/,'Key passes'],[/clears?|clearances?/,'Clearances'],[/tackles?/,'Tackles'],[/shots? on (goal|target)|\bsot\b/,'Shots on target'],[/blocks?/,'Blocked shots'],[/fouls? (drawn|won)/,'Fouls drawn'],[/fouls?/,'Fouls committed'],[/dribbles?/,'Successful dribbles'],[/saves?/,'Saves'],[/passes|pass attempts/,'Passes'],[/shots?/,'Shots'],[/goals?/,'Goals']].find(([re])=>re.test(q))
s=/goals? (and |plus )?assists?|passes completed|shots? on goal/.test(q)?alias?.[1]:direct||alias?.[1]||s
if(!s&&q.replace(r.normal,'').replace(/\b(last|past|games?|matches|in|his|the|stats|show|me|for|recent|[0-9]+)\b/g,'').trim()&&full.length)return hint('Try '+r.name+' with '+r.markets.slice(0,6).join(', ')+'.')
}
if(r.k==='G'){
if(/blocked shots?|blocks?/.test(q))s='Blocked shots'
else if(/shots? on (target|goal)|\bsog\b/.test(q))s='Shots on Goal'
else if(/goals? (and |plus )?assists?/.test(q))s='Points'
}
if(r.k==='W'&&/save (percentage|pct)|save%/.test(raw))s='Save percentage'
if(!s&&/interceptions?|\bints?\b/.test(q))s=qb?'INTs thrown':'Interceptions'
if(!s&&/sacks?/.test(q))s=qb?'Sacks taken':'Sacks'
if(!s&&qb&&/tds?|touchdowns?/.test(q))s='Passing TDs'
if(!s&&/tds?|touchdowns?/.test(q))return hint('Specify passing, rushing or receiving touchdowns.')
if(r.k==='FGM'&&(!s||s==='Points')&&/points/.test(q))s='Kicking points'
if(s&&!r.markets.includes(s))return hint(s+' is unavailable for '+r.name+'. Open the player to see recorded markets. ',[r])
if(/\bhit rate\b/.test(q)&&!/(over|under|at least|above|below|more than|less than)\s*\d/.test(raw))return hint('Include a threshold, such as over 1.5 passing TDs.')
if(!s&&matches.length&&q.split(' ').filter(w=>!r.normal.split(' ').includes(w)).join(' ').replace(/\b(vs|against|versus) .*/,'').replace(/\b(what|show|me|are|the|his|last|past|recent|l|game|games|log|logs|in|for|stats|home|away|road|on|at|season|[0-9]+)\b/g,'').trim())return hint('I couldn’t match that stat. Try '+r.markets.slice(0,5).join(', ')+'.')
let count=q.match(/\b(?:past|last|recent|l)\s*(\d+)\b/),opp=q.match(/\b(?:vs|versus|against) (?:the )?([a-z0-9 ]+)/)
let team=''
if(opp){let words=opp[1].split(' '),alias=words.find(w=>aliases[w]);team=alias?aliases[alias]:words[0].toUpperCase();if(!/^[A-Z0-9]{2,3}$/.test(team))return hint('Use an opponent abbreviation, such as GSW or NE.')}
let line=raw.match(/(over|above|more than|at least|under|below|less than)\s*(\d+(?:\.\d+)?)/),bare=raw.match(/\b(\d+\.\d+)\b/)
let l=line?Number(line[2]):bare?Number(bare[1]):undefined,under=line&&/under|below|less/.test(line[1])
if(line?.[1]==='at least')l-=.5
if(l!=null&&(l<0||l>1000||l*2%1))return hint('Select a whole or half-unit line.')
if(count&&+count[1]<1)return hint('Enter at least one game.')
let kind=l!=null||/hit rate/.test(q)?'hit':/highest|most|max/.test(q)?'high':/lowest|fewest/.test(q)?'low':/average|avg|per game/.test(q)?'average':/total/.test(q)?'sum':'stats'
showAnswer(r,s||(qb&&r.markets.includes('Passing Yards')?'Passing Yards':r.markets[0]),{kind,l,side:under?1:0,n:count?+count[1]:team||q.includes('season')?0:10,opp:team,venue:/\bhome\b/.test(q)?'vs':/away|road/.test(q)?'@':''})
}
$('ask').onsubmit=e=>{e.preventDefault();ask()}
function suggest(){
let q=norm($('query').value),box=$('suggest'),list=[]
if(!q)list=['Josh Allen yards last 5 games','Bukayo Saka tackles last 10','Spencer Knight saves last 5']
else if(q.length>=2){
let match=sources.filter(r=>r.normal.includes(q)||q.startsWith(r.normal+' ')).slice(0,3)
for(let r of match){
let part=q.startsWith(r.normal+' ')?q.slice(r.normal.length+1):''
for(let s of r.markets.filter(m=>norm(m).includes(part)).slice(0,match.length===1?4:1))list.push(r.name+' '+s+' last 10 games')
}}
box.hidden=!list.length;box.replaceChildren(...list.map(t=>{let b=btn(t,()=>{$('query').value=t;ask()});b.type='button';return b}))
}
$('query').oninput=$('query').onfocus=suggest
$('ask').onfocusout=e=>{if(!$('ask').contains(e.relatedTarget))$('suggest').hidden=true}
$('query').onkeydown=e=>{if(e.key==='Escape')$('suggest').hidden=true}
function compareTwo(pair,q){
let stat=pair[0].markets.filter(s=>pair[1].markets.includes(s)).sort((a,b)=>b.length-a.length).find(s=>q.includes(norm(s)))
if(!stat)stat=rules.find(([re])=>re.test(q))?.[1]
if(!stat||pair.some(r=>!r.markets.includes(stat)))return hint('Choose a shared stat such as points or passing yards.')
if(/over|under|against|season|career|without|playoff|quarter|half/.test(q))return hint('Compare one stat with a recent game count and optional home or away split.')
let n=+(q.match(/(?:last|past|recent) *(\d+)/)?.[1]||10),venue=q.includes('home')?'vs':/away|road/.test(q)?'@':''
if(n<1)return hint('Enter a positive game count.')
active=null;$('nav').hidden=$('player').hidden=$('browse').hidden=$('hint').hidden=true
let v=$('answerView');v.hidden=false;v.innerHTML='<div class="row top"><button id="cmpBack">Back to research</button></div><section class="answerCard"><h1 id="cmpTitle"></h1><div id="compareRows"></div></section>'
$('cmpBack').onclick=home;$('cmpTitle').textContent=stat+' · Last '+n+(venue==='vs'?' home':venue?' away':'')+' games'
for(let r of pair){let a=vals(r,stat,range(r,stat,n,'',venue));$('compareRows').append(btn(r.name+' · '+(a.length?avg(a)+' average · '+fmt(sum(a))+' total · '+a.length+' games':'No data'),()=>showAnswer(r,stat,{kind:'average',n,venue,opp:''},true,r.name+' '+stat)))}
window.scrollTo(0,0)
}
const leagues=['NFL','NBA','NHL','Soccer']
let oddsMode=false,os='All',ot='All',op=0
const dict=new Map()
function record(row){
let [id,who,m,dir,line,b,v]=row
if(!Number.isFinite(v)||Math.abs(v)<100)return
let key=JSON.stringify(row.slice(0,6));dict.set(key,row)
}
slate.forEach((game,id)=>game.props.forEach(([name,m,l,o,b,u,c])=>{record([id,name,m,'Over',l,b,o]);record([id,name,m,'Under',l,c,u])}))
extraPrices.forEach(record)
let priceRows=[...dict.values()]
const linesByName=new Map()
for(let row of priceRows){if(!linesByName.has(row[1]))linesByName.set(row[1],[]);linesByName.get(row[1]).push(row)}
function lineChoices(r,s){return (linesByName.get(r.name)||[]).filter(x=>allowed(x[5])&&x[0]===r.id&&x[2]===s&&x[4]!=null)}
function mainNav(){
$('researchBoard').hidden=oddsMode;$('odds').hidden=!oddsMode
tabs('sports',[...leagues,'Odds'].map(x=>[x,x]),oddsMode?'Odds':sport,x=>{
if(x==='Odds')return openOdds()
oddsMode=false;setLeague(x);if(location.hash)try{history.pushState(null,'','#players')}catch{}
})
}
const marketKey=(id,name,m)=>feed?(slate[id]?.uid+'|'+name+'|'+m):name?name+'|'+m:id+'|'+m
function pickName(name,m,dir,l){
 if(!name)return m+' · '+dir+(l==null?'':' '+(l>0&&!['Over','Under'].includes(dir)?'+':'')+l)
 if(l===null)return m
 return dir==='Over'&&l%1===.5&&m!=='Sacks'?(l+.5)+'+ '+m+' (O '+l+')':dir+' '+l+' '+m
}

function togglePick(item){
if(feed&&(Date.now()-feed.updated>180000||slate.some(g=>item.key.startsWith(g.uid+"|")&&g.start<=Date.now()))&&item.odds!=='Unpriced')return hint('Those odds expired. Refresh the page for available prices.')
let same=slip.some(x=>x.key===item.key&&x.book===item.book&&x.pick===item.pick)
slip=slip.filter(x=>x.key!==item.key)
if(!same)slip.push(item)
ticket();if(active)offers();if(oddsMode)drawOdds()
}
function asPick([id,name,m,d,l,b,v]){return {key:marketKey(id,name,m),book:b,pick:pickName(name,m,d,l),name:name||codes[id].replace(' ',' @ '),odds:price(v)}}
const chosen=item=>slip.some(x=>x.key===item.key&&x.pick===item.pick&&x.book===item.book)
function changeLine(v){
if(!Number.isFinite(v)||v<0||v>10000||v*2%1){$('num').value=threshold;return}
$('line').max=Math.max(v,+$('line').max);$('line').value=v;$('line').oninput()
}
$('num').onchange=()=>changeLine(+$('num').value)
$('num').onkeydown=e=>{if(e.key==='Enter')$('num').blur()}
$('plus').onclick=()=>changeLine(threshold+.5)
function offers(){
let r=active,s=market,wrap=$('offer'),d=side?'Under':'Over',rows=lineChoices(r,s).filter(x=>x[3]===d),exact=rows.filter(x=>x[4]===threshold).sort((a,b)=>b[6]-a[6])
wrap.replaceChildren()
let choices=unique(rows.map(x=>x[4])).sort((a,b)=>a-b)
if(choices.length){
let title=document.createElement('small');title.textContent='Listed lines';wrap.append(title)
let list=document.createElement('div');list.className='ladder'
for(let l of choices){let label=!side&&l%1===.5&&s!=='Sacks'?(l+.5)+'+':d[0]+' '+l
list.append(btn(label,()=>changeLine(l),l===threshold?'on':''))}
wrap.append(list)
}
let detail=document.createElement('small')
if(exact.length){
detail.textContent='Captured prices · '+d+' '+threshold
wrap.append(detail)
for(let row of exact){let item=asPick(row)
let b=btn('',()=>togglePick(item),chosen(item)?'selectedQuote':'shopPrice');b.append(badge(item.book),chosen(item)?'✓ Remove':'+ Add',item.odds,exact.length>1&&row[6]===exact[0][6]?'Best':'');b.title=item.book;wrap.append(b)}
}else{
let item={name:r.name,key:marketKey(r.id,r.name,s),pick:d+' '+threshold+' '+s,book:'Custom lines',odds:'Unpriced'}
detail.textContent=preferred.length?'No favorite book has this price in the snapshot. Custom pick only.':'No exact price captured. This pick stays unpriced.'
wrap.append(detail,btn(chosen(item)?'Remove from parlay':'Add '+d+' '+threshold+' to parlay',()=>togglePick(item),'action'))
}
if(!side&&Number.isInteger(threshold)&&threshold>0&&s!=='Sacks'){
let desc=document.createElement('small');desc.textContent='Over '+threshold+' pushes at '+threshold+'.';wrap.append(desc,btn('Use '+threshold+'+ instead',()=>changeLine(threshold-.5)))
}
if(linesByName.has(r.name))wrap.append(btn('Compare all player odds',()=>{os=r.sport;ot='Player props';op=0;$('oq').value=r.name;openOdds()}))
}
function openOdds(push=true){
active=null;oddsMode=true;$('hint').hidden=$('answerView').hidden=$('player').hidden=true;$('browse').hidden=$('nav').hidden=false
mainNav();oddsFilters();document.title='Odds | StatRelay'
if(push)try{history.pushState({odds:true},'','#compare')}catch{}
window.scrollTo(0,0)
}
function oddsFilters(){
tabs('osports',['All',...leagues].map(x=>[x,x]),os,v=>{os=v;op=0;ot='All';$('oq').value='';oddsFilters()})
let pool=priceRows.filter(x=>allowed(x[5])&&(os==='All'||slate[x[0]].sport===os))
options('og',unique(pool.map(x=>slate[x[0]].sport+' · '+codes[x[0]].replace(' ',' @ '))),'All games','')
options('om',unique(pool.map(x=>x[2])).sort(),'All markets','')
options('ob',unique(pool.map(x=>x[5])).sort(),preferred.length?'Favorite books':'All books','')
drawOdds()
}
for(let k of ['og','om','ob','oq'])$(k).oninput=()=>{op=0;drawOdds()}
function drawOdds(){
let search=norm($('oq').value),grouped=new Map(),cnt=0
tabs('otype',['All','Game lines','Player props','Alternates'].map(x=>[x,x]),ot,x=>{op=0;ot=x;drawOdds()})
for(let row of priceRows){
let [id,name,m,d,l,b,v]=row,g=slate[id],gameName=g.sport+' · '+codes[id].replace(' ',' @ ')
if(!allowed(b)||os!=='All'&&os!==g.sport||$('og').value&&$('og').value!==gameName||$('om').value&&$('om').value!==m||$('ob').value&&$('ob').value!==b)continue
if(ot==='Game lines'&&name||ot==='Player props'&&!name||ot==='Alternates'&&(!name||l===null||!g.props.some(x=>x[0]===name&&x[1]===m&&x[2]!==l)))continue
if(search&&!norm([name,g.home,g.away,gameName,m,d,l].join(' ')).includes(search))continue
let key=JSON.stringify(row.slice(0,5))
if(!grouped.has(key))grouped.set(key,[])
grouped.get(key).push(row);cnt++
}
let groups=[...grouped.values()].sort((a,b)=>a[0][0]-b[0][0]||a[0][1].localeCompare(b[0][1])||a[0][2].localeCompare(b[0][2])||a[0][4]-b[0][4])
$('odCount').textContent=cnt.toLocaleString()+' prices · '+groups.length.toLocaleString()+' selections'
let pages=Math.max(1,Math.ceil(groups.length/14));op=Math.min(op,pages-1)
let grid=$('pricesGrid');grid.replaceChildren()
let focus=sources.find(r=>norm(r.name)===search&&linesByName.has(r.name))
if(focus){
let matches=linesByName.get(focus.name).filter(x=>allowed(x[5])&&x[0]===focus.id&&(!$('ob').value||$('ob').value===x[5]))
let box=document.createElement('div');box.className='focusCard'
let title=document.createElement('h2');title.textContent=focus.name+' · '+unique(matches.map(x=>x[5])).length+' books'
let chips=document.createElement('div');chips.className='chips'
for(let m of ['',...unique(matches.map(x=>x[2]))])chips.append(btn(m||'All props',()=>{$('om').value=m;op=0;drawOdds()},$('om').value===m?'on':''))
box.append(title,chips,btn('Clear player',()=>{$('oq').value='';$('om').value='';op=0;drawOdds()}));grid.append(box)
}
if(!groups.length)grid.append('No matching prices captured. Try another filter.')
for(let group of groups.slice(op*14,op*14+14)){
group.sort((a,b)=>b[6]-a[6]);let [id,name,m,d,l]=group[0],r=sources.find(x=>x.name===name&&x.id===id)
let row=document.createElement('div');row.className='odrow'
let canOpen=r&&r.markets.includes(m)&&l!==null
let label=canOpen?btn('',()=>openResult(r,m,{side:+(d==='Under'),l,kind:'hit'}),'playerLink'):document.createElement('div')
let heading=document.createElement('b');heading.textContent=name||codes[id].replace(' ',' @ ')
let sub=document.createElement('small');sub.textContent=(name?codes[id].replace(' ',' @ ')+' · ':'')+pickName(name,m,d,l)
label.append(heading,sub)
let cells=document.createElement('div');cells.className='prices'
for(let x of group){let item=asPick(x),b=btn('',()=>togglePick(item),chosen(item)?'selectedQuote':'')
let odds=document.createElement('strong');odds.textContent=(chosen(item)?'✓ ':'')+item.odds;b.append(badge(item.book),odds);b.title=item.book+' · '+item.pick;if(group.length>1&&x[6]===group[0][6]){b.classList.add('best');b.append('Best')}cells.append(b)}
row.append(label,cells);grid.append(row)
}
function move(delta){op+=delta;drawOdds();$('odCount').scrollIntoView({block:'start'})}
let prev=btn('Previous',()=>move(-1)),next=btn('Next',()=>move(1));prev.disabled=!op;next.disabled=op+1>=pages;$('opage').replaceChildren(prev,'Page '+(op+1)+' of '+pages,next)
}
function showAnswer(r,s,opt,push=true,query=$('query').value){
if(!active)scroll=window.scrollY
active=null;$('nav').hidden=$('browse').hidden=$('player').hidden=$('hint').hidden=true
let view=$('answerView');view.hidden=false;$('query').value=query
if(push)try{history.pushState({ask:query,i:r.index,s,opt},'','#answer-'+r.index+'-'+encodeURIComponent(s))}catch{}
document.title=r.name+' · Ask StatRelay'
view.innerHTML='<div class="row top"><button id="returnAsk">Back to research</button><small>Ask StatRelay · '+r.sport+' · Available game logs</small></div><section class="answerCard"><div id="question"></div><h1 id="sentence"></h1><p id="meaning"></p></section><section id="askLog"></section>'
$('returnAsk').onclick=home;$('question').textContent=query
$('suggest').hidden=true
let games=range(r,s,opt.n,opt.opp,opt.venue),v=vals(r,s,games),j=(r.cols||schema[r.k]).indexOf(s),len=v.length,total=fmt(sum(v)),label=s.toLowerCase().replace('tds','touchdowns').replace('ints thrown','interceptions thrown'),hdr=$('sentence')
let where=(opt.opp?' against '+opt.opp:'')+(opt.venue==='vs'?' at home':opt.venue?' on the road':'')
let count=(opt.n&&opt.n===len?'the last ':'')+len+' '+(len===1?'game':'games')+where
let quantity=opt.kind==='average'?avg(v):opt.kind==='high'?Math.max(...v):opt.kind==='low'?Math.min(...v):total
if(quantity===1&&label.endsWith('s')&&!label.endsWith('ss'))label=label.slice(0,-1)
let result=r.name+({average:' averaged ',high:' had a high of ',low:' had a low of '}[opt.kind]||' recorded ')+quantity+' '+label+' in '+count+'.'
if(s==='Save percentage'&&!['high','low'].includes(opt.kind))result=r.name+' averaged '+avg(v)+'% saves per appearance across '+count+'.'
if(opt.l!=null){let hits=v.filter(x=>opt.side?x<opt.l:x>opt.l).length;result=r.name+' went '+(opt.side?'under ':'over ')+opt.l+' '+label+' in '+hits+' of '+len+' games'+where+'.'}
if(!len){hdr.textContent='No matching '+label+' in these game logs.';$('meaning').textContent='Try a different stat, opponent or date range.';$('askLog').hidden=true;return}
hdr.textContent=result
$('meaning').textContent=(opt.n>len?'Only '+len+' qualifying games available. ':'')+avg(v)+' per game · '+Math.min(...v)+' low · '+Math.max(...v)+' high · '+games.at(-1)[0]+' – '+games[0][0]
let spark=document.createElement('div');spark.className='spark'
for(let g of games.slice().reverse().slice(-20)){let bar=document.createElement('span'),x=g[j+3];bar.style.height=Math.max(5,100*x/Math.max(1,...v))+'%';bar.title=g[0]+' '+g[2]+' · '+x+' '+s;bar.setAttribute("data-value",v.length>10?"":x);spark.append(bar)}
$('meaning').after(spark);$('meaning').after(btn('Research '+s+' →',()=>openResult(r,s,{...opt,n:opt.n||10})))
let cols=[j,...(r.cols||schema[r.k]).map((_,i)=>i).filter(i=>i!==j&&games.some(g=>g[3+i]!=null))]
const foot=(label,fn)=>'<tr><th colspan="2">'+label+'</th>'+cols.map(i=>{let numbers=games.map(g=>g[i+3]).filter(Number.isFinite);return '<th>'+(numbers.length===len?fmt(fn(numbers)):'—')+'</th>'}).join('')+'</tr>'
$('askLog').innerHTML='<div class="row"><h2>Game log</h2><small>'+r.name+' · '+s+'</small></div><div class="wide"><table><thead><tr><th>Date</th><th>Opponent</th>'+cols.map(i=>'<th>'+(r.cols||schema[r.k])[i]+'</th>').join('')+'</tr></thead><tbody>'+games.map((g,k)=>'<tr><td>'+g[0]+'</td><td>'+g[1]+' '+g[2]+'</td>'+cols.map(i=>'<td class="'+(i===j?'main':'')+'">'+(g[i+3]??'—')+'</td>').join('')+'</tr>').join('')+'</tbody><tfoot>'+foot('Total',sum)+foot('Average',avg)+'</tfoot></table></div>'
window.scrollTo(0,0)
}

refreshBooks();loadBoard();ticket()
if(leagues.includes(params.get('sport')))setLeague(params.get('sport'))
if(feed){
let last=feed.updated
let restore
try{restore=JSON.parse(sessionStorage.getItem('srRestore'));sessionStorage.removeItem('srRestore')}catch{}
if(restore&&restore.day===day){
let z=restore
if(z.query)$('query').value=z.query
game=slate.findIndex(g=>g.uid===z.event)
position=z.position;stat=z.stat;only=z.only;book=z.book;filter=$('filter').value=z.filter;page=z.page
loadBoard()
if(z.ask)ask()
else if(z.who){let r=sources.find(x=>x.uid===z.who);if(r?.markets.includes(z.market))openResult(r,z.market,z.opt,false)}
else if(z.odds){os=z.os;ot=z.ot;$('oq').value=z.oq;openOdds(false);for(let k of ['og','ob','om'])$(k).value=z[k];op=z.op;drawOdds()}
requestAnimationFrame(()=>window.scrollTo(0,z.y))
}
function reload(url){
try{sessionStorage.setItem('srRestore',JSON.stringify({day,query:$('query').value,ask:!$('answerView').hidden,event:slate[game]?.uid,position,stat,only,book,filter,page,who:active?.uid,market,opt:{n,opp:against,side,kind,l:threshold,venue:$('venue').value},odds:oddsMode,os,ot,op,oq:$('oq').value,og:$('og').value,ob:$('ob').value,om:$('om').value,y:window.scrollY}))}catch{}
url.hash='';location.replace(url)
}
async function check(){
try{
if(Date.now()-last>180000)expire();let res=await fetch('/status?day='+day,{cache:'no-store'});if(!res.ok)throw Error()
let info=await res.json()
if((!params.has('day')&&info.today!==day)||day<info.today){location.replace('/?sport='+sport+'&league='+competition);return}
if(!info.fresh)expire()
if((info.updated!==last||info.lastHistory!==feed.lastHistory)&&info.fresh){
let url=new URL(location.href);url.searchParams.set('sport',sport);url.searchParams.set('league',competition)
if(document.querySelector('dialog[open]')||['INPUT','SELECT'].includes(document.activeElement?.tagName)||document.hidden){
$('sync').replaceChildren(btn('New data · Refresh',()=>reload(url)));$('sync').className='warn'
}else reload(url)
}
if(Date.now()-last>180000)expire()
}catch{if(Date.now()-last>180000)expire()}
}
function expire(){if(feed.expired)return;feed.expired=true;priceRows=[];linesByName.clear();for(let r of sources)r.quotes=[];$('sync').textContent='Prices paused · Refresh to reconnect';$('sync').className='warn';drawRows();if(oddsMode)drawOdds();if(active)offers();ticket()}
setTimeout(expire,Math.max(0,180000-(Date.now()-feed.updated)));setInterval(check,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})
}
let initial=location.hash.match(/^#research-(\d+)-(.+)$/)
if(initial&&sources[initial[1]]){let r=sources[initial[1]],s=decodeURIComponent(initial[2]);if(r.markets.includes(s))openResult(r,s,{},false)}

if(location.hash==='#odds'||location.hash==='#compare')openOdds(false)
if(location.hash.startsWith('#answer-')&&history.state?.ask){let z=history.state;showAnswer(sources[z.i],z.s,z.opt,false,z.ask)}