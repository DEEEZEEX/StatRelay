import http from 'node:http'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
const root=path.dirname(fileURLToPath(import.meta.url))
const leagueID='NFL,NBA,NHL,EPL,LA_LIGA,BUNDESLIGA'
const tz='America/New_York',dt=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'})
export const date=t=>dt.format(new Date(t))
const dayMs=86400000,iso=t=>new Date(t).toISOString()
const days=()=>Array.from({length:8},(_,i)=>iso(Date.parse(date(Date.now())+'T12:00Z')+i*dayMs).slice(0,10))
const clean=s=>String(s??'').replace(/[<>&"\\]/g,'').trim().slice(0,90)
const num=x=>x!=null&&x!==''&&Number.isFinite(+x)?+x:null
const labels={passing_yards:'Passing Yards',passing_touchdowns:'Passing TDs',passing_attempts:'Pass attempts',passing_completions:'Completions',passing_interceptions:'INTs thrown',passing_sacksTaken:'Sacks taken',rushing_yards:'Rushing Yards',rushing_touchdowns:'Rushing TDs',rushing_attempts:'Carries',receiving_yards:'Receiving Yards',receiving_receptions:'Receptions',receiving_targets:'Targets',receiving_touchdowns:'Receiving TDs',defense_sacks:'Sacks',defense_interceptions:'Interceptions',defense_combinedTackles:'Combined tackles',defense_soloTackles:'Solo tackles',defense_tacklesForLoss:'Tackles for loss',fieldGoals_made:'Field goals made',fieldGoals_attempts:'Field goal attempts',kicking_totalPoints:'Kicking points',fieldGoals_longestMade:'Longest field goal',rebounds:'Rebounds',assists:'Assists',threePointersMade:'Threes Made',steals:'Steals',blocks:'Blocks',turnovers:'Turnovers',minutesPlayed:'Minutes','points+rebounds+assists':'Pts + Reb + Ast',goalie_saves:'Saves',goalie_shotsAgainst:'Shots faced',goalie_goalsAgainst:'Goals allowed',hits:'Hits',powerPlay_goals:'Power play goals',penaltyMinutes:'Penalty minutes',shots:'Shots',tackles:'Tackles',passes_attempted:'Passes',passes_accurate:'Accurate passes',clearances:'Clearances',interceptions:'Interceptions',fouls:'Fouls committed',foulsDrawn:'Fouls drawn',offsides:'Offsides',cards_yellow:'Yellow cards',cards_red:'Red cards'}
function label(s,k){
if(k==='points')return s==='Soccer'||s==='NHL'?'Goals':'Points'
if(k==='goals+assists')return s==='NHL'?'Points':'Goals + assists'
if(k==='shots_onGoal')return s==='Soccer'?'Shots on target':'Shots on Goal'
if(k==='blocks'&&s!=='NBA')return 'Blocked shots'
return Object.hasOwn(labels,k)?labels[k]:clean(k).replaceAll('_',' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^./,v=>v.toUpperCase())
}
const books={draftkings:'DraftKings',fanduel:'FanDuel',betmgm:'BetMGM',caesars:'Caesars Sportsbook',betrivers:'BetRivers',ballybet:'Bally Bet',fanatics:'Fanatics',thescore:'theScore',bet365:'Bet365',hardrockbet:'Hard Rock Bet',pinnacle:'Pinnacle',bovada:'Bovada',bookmaker:'BookMaker',betparx:'betPARX'}
function role(s,p,c){
let v=p.position||''
if(s==='NBA')return ['MIN',/G/.test(v)?'G':v==='C'?'C':v?'F':'Other']
if(s==='NHL')return v==='G'||c.includes('Saves')?['W','Goalie']:['G','Skater']
if(s==='Soccer')return c.includes('Saves')||v==='GK'?['SG','GK']:['SO',/^(D|CB|LB|RB)/.test(v)?'DF':/M/.test(v)?'MF':v?'FW':'Other']
if(v==='QB'||c.includes('Passing Yards'))return ['CMP','QB']
if(v==='K'||c.includes('Field goals made'))return ['FGM','K']
if(v==='RB'||c.includes('Carries')&&!c.includes('Receptions'))return ['ATT','RB']
if(c.some(x=>['Sacks','Combined tackles','Solo tackles'].includes(x)))return ['TKL','DEF']
return ['REC',['WR','TE'].includes(v)?v:'Other']
}
const sport=e=>['NFL','NBA','NHL'].includes(e.leagueID)?e.leagueID:'Soccer'
function code(t){return clean(t.names.short).replace(/\s/g,'')}
export function unpack(e){
let s=sport(e),start=Date.parse(e.status.startsAt),teams=e.teams
if(!e.eventID||!Number.isFinite(start)||!teams?.away?.names?.short||!teams.home?.names?.short)throw Error('Invalid fixture')
let event={uid:e.eventID,start,league:e.leagueID,sport:s,day:date(start),time:new Date(start).toLocaleTimeString('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit'}),away:clean(teams.away.names.long),home:clean(teams.home.names.long),codes:[code(teams.away),code(teams.home)],ids:[teams.away.teamID,teams.home.teamID],players:[],prices:[],final:!!e.status.finalized,closed:!!(e.status.ended||e.status.started||e.status.finalized)}
let byID=new Map()
for(let p of Object.values(e.players||{})){
let side=event.ids.indexOf(p.teamID)
if(side<0||!p.playerID||!clean(p.name))continue
let data=e.results?.game?.[p.playerID]||{},stats=Object.create(null)
if(event.final&&data.played!==false&&data.played!==0)for(let [k,v] of Object.entries(data)){
if(k==='played'||num(v)==null||typeof v==='boolean'||typeof v==='object')continue
stats[label(s,k)]=+v
}
if(stats['Shots faced']>0&&stats.Saves!=null)stats['Save percentage']=Math.round(1000*stats.Saves/stats['Shots faced'])/10
let person={uid:p.playerID,name:clean(p.name),position:clean(p.position),side,stats}
event.players.push(person);byID.set(person.uid,person)
}
if(!event.closed)for(let o of Object.values(e.odds||{})){
if(o.periodID!=='game'||!['ou','ml','sp'].includes(o.betTypeID))continue
let p=byID.get(o.playerID||o.statEntityID),ou=o.betTypeID==='ou'
if(!p&&(!['all','home','away'].includes(o.statEntityID)||o.statID!=='points'))continue
if(p&&!ou)continue
let market=p?label(s,o.statID):ou?(o.statEntityID==='all'?'Game':code(teams[o.statEntityID]))+' total':o.betTypeID==='sp'?'Spread':'Moneyline'
let side=ou?({over:'Over',under:'Under'})[o.sideID]:teams[o.sideID]?code(teams[o.sideID]):o.sideID==='draw'?'Draw':null
if(!side||!market)continue
for(let [key,b] of Object.entries(o.byBookmaker||{}))for(let v of [b,...Object.values(b.altLines||{})]){
if(v.available!==true||num(v.odds)==null||Math.abs(+v.odds)<100)continue
let line=ou?num(v.overUnder):o.betTypeID==='sp'?num(v.spread):null
if(line==null&&o.betTypeID!=='ml')continue
event.prices.push([p?.name||'',market,side,line,books[key]||clean(key),+v.odds])
}}
return event
}
export function board(events,day,updated,warnings=[]){
let slate=[],codes=[],roster=[],extraPrices=[],history=new Map(),now=Date.now()
let sorted=[...events].sort((a,b)=>b.start-a.start)
for(let e of sorted)if(e.final)for(let p of e.players){
if(!Object.keys(p.stats).length)continue
if(!history.has(p.uid))history.set(p.uid,[])
history.get(p.uid).push([e.day,p.side?'vs':'@',e.codes[1-p.side],p.stats])
}
let seen=new Set()
for(let e of sorted.reverse().filter(e=>e.day===day)){
let id=slate.length,props=[],prices=e.start>now&&!e.closed?e.prices:[]
slate.push({uid:e.uid,start:e.start,league:e.league,sport:e.sport,away:e.away,home:e.home,time:e.time,props})
codes.push(e.codes.join(' '))
for(let row of prices){extraPrices.push([id,...row]);let [name,m,d,l,b]=row;if(name&&!props.some(x=>x[0]===name&&x[1]===m))props.push([name,m,l,null,d==='Over'?b:null,null,d==='Under'?b:null])}
for(let p of e.players){
let logs=history.get(p.uid)||[],cols=[...new Set([...prices.filter(x=>x[0]===p.name).map(x=>x[1]),...logs.flatMap(g=>Object.keys(g[3]))])]
if(!cols.length)continue
let [k,position]=role(e.sport,p,cols)
roster.push({id,uid:p.uid,name:p.name,sport:e.sport,team:e.codes[p.side],position,k,cols,games:logs.map(([d,v,opp,x])=>[d.slice(5).replace('-','/'),v,opp,...cols.map(c=>x[c]??null)])});seen.add(p.uid)
}}
for(let e of sorted.reverse())if(e.final)for(let p of e.players){
if(seen.has(p.uid)||!history.has(p.uid))continue
seen.add(p.uid);let logs=history.get(p.uid),cols=[...new Set(logs.flatMap(g=>Object.keys(g[3])))],[k,position]=role(e.sport,p,cols)
roster.push({id:-1,uid:p.uid,name:p.name,sport:e.sport,league:e.league,team:e.codes[p.side],position,k,cols,games:logs.map(([d,v,opp,x])=>[d.slice(5).replace('-','/'),v,opp,...cols.map(c=>x[c]??null)])})
}
return {slate,codes,roster,extraPrices,day,updated,warnings,lastHistory,days:days()}
}

export async function pages(options,request=fetch){
let cursor,seen=new Set(),out=new Map()
do{
let url=new URL('https://api.sportsgameodds.com/v2/events/')
url.search=new URLSearchParams({leagueID,type:'match',limit:'10',...options,...(cursor?{cursor}:{})})
let r=await request(url,{headers:{'X-Api-Key':process.env.SGO_API_KEY},signal:AbortSignal.timeout(25000)})
if(!r.ok)throw Error('Feed HTTP '+r.status)
let json=await r.json()
if(!json.success||!Array.isArray(json.data))throw Error('Invalid feed')
for(let e of json.data)if(!e.status?.cancelled&&leagueID.split(',').includes(e.leagueID))out.set(e.eventID,unpack(e))
cursor=json.nextCursor
if(cursor&&seen.has(cursor))throw Error('Repeated cursor')
seen.add(cursor)
}while(cursor)
return out
}
let schedule=new Map(),past=new Map(),updated=0,lastHistory=0,problem=false,historyProblem=false
const warnings=()=>[...(problem?['Refresh delayed']:[]),...(!lastHistory?['History pending']:historyProblem?['Older logs delayed']:[])]
async function cycle(){
let start=Date.now()
try{
let results=await pages({startsAfter:iso(start-2*dayMs),startsBefore:iso(start+9*dayMs),includeAltLines:true,expandResults:true})
if(Date.now()-start>=180000)throw Error('Update too slow')
schedule=results;updated=start;problem=false
console.log('Schedule refreshed',results.size)
}catch(e){problem=true;console.error('Schedule delayed',e.message.slice(0,60))}
setTimeout(cycle,Math.max(15000,90000-(Date.now()-start)))
}
async function backfill(){
let now=Date.now()
try{
let rows=await pages({startsAfter:iso(now-100*dayMs),startsBefore:iso(now),finalized:true,expandResults:true,includeAltLines:false})
past=rows;lastHistory=now;historyProblem=false
console.log('Completed fixtures',past.size)
}catch(e){historyProblem=true;console.error('History delayed',e.message.slice(0,60))}
setTimeout(backfill,historyProblem?900000:6*3600000)
}
const html=fs.readFileSync(path.join(root,'dist/index.html'),'utf8').replace(/<script src="snapshot.js">.*?(?=<script src="v6.js">)/,'<script id="payload" type="application/json">PAYLOAD</script><script>window.statFeed=JSON.parse(document.getElementById("payload").textContent);const {slate,codes,roster,extraPrices}=window.statFeed,soccerStats=[]</script>')
export function render(data){return html.replace('PAYLOAD',()=>JSON.stringify(data).replaceAll('<','\\u003c'))}
export function handler(req,res){
let url=new URL(req.url,'http://localhost'),day=url.searchParams.get('day')||days()[0]
res.setHeader('Cache-Control','no-store')
res.setHeader('X-Content-Type-Options','nosniff')
function send(code,type,data){res.writeHead(code,{'Content-Type':type+'; charset=utf-8'});res.end(data)}
if(/^\/(style|v4|v5|brands|hd|themes)\.css$|^\/v6\.js$/.test(url.pathname))return send(200,url.pathname.endsWith('css')?'text/css':'text/javascript',fs.readFileSync(path.join(root,'dist',url.pathname.slice(1))))
if(url.pathname==='/status')return send(200,'application/json',JSON.stringify({updated,today:days()[0],lastHistory,warnings:warnings(),fresh:Date.now()-updated<180000}))
if(url.pathname!=='/')return send(404,'text/plain','Not found')
if(!days().includes(day))return send(400,'text/plain','Select today or the next seven days.')
if(!updated||Date.now()-updated>180000)return send(503,'text/html','<meta http-equiv="refresh" content="30"><h1>StatRelay</h1>Schedule and prices temporarily unavailable. Retrying in 30 seconds.')
let pool=new Map([...past,...schedule])
send(200,'text/html',render(board(pool.values(),day,updated,warnings())))
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
if(!process.env.SGO_API_KEY)throw Error('Set SGO_API_KEY in the server environment. Offline demo data is disabled here.')
http.createServer(handler).listen(Number(process.env.PORT||8080),process.env.HOST||'127.0.0.1')
cycle();setTimeout(backfill,5000)
}

