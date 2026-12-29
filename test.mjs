import {board,pages,date,render,unpack,handler} from './server.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const t=Date.now()+86400000
let evt={leagueID:'NFL',eventID:'future',status:{startsAt:new Date(t).toISOString()},teams:{away:{teamID:'a',names:{long:'Buffalo Bills',short:'BUF'}},home:{teamID:'b',names:{long:'Miami Dolphins',short:'MIA'}}},players:{p:{playerID:'p',teamID:'a',name:'Test Quarterback'}},odds:{o:{periodID:'game',statID:'passing_yards',statEntityID:'p',betTypeID:'ou',sideID:'over',byBookmaker:{fanduel:{available:true,odds:'-105',overUnder:'260.5',altLines:[{available:true,odds:'-190',overUnder:'210.5'},{available:false,odds:'+125',overUnder:'280.5'}]},draftkings:{available:false,odds:'+900',overUnder:'260.5'}}}}}
let past={...evt,eventID:'old',status:{startsAt:new Date(t-3*86400000).toISOString(),finalized:true},results:{game:{p:{passing_yards:273,passing_touchdowns:0,passing_completions:null}}}}
let count=0
let map=await pages({},async url=>{count++;assert.equal(url.searchParams.get('leagueID'),'NFL,NBA,NHL,EPL,LA_LIGA,BUNDESLIGA');return {ok:true,json:async()=>url.searchParams.get('cursor')?{success:true,data:[past]}:{success:true,data:[evt],nextCursor:'page2'}}})
assert.equal(count,2)
let data=board(map.values(),date(t),Date.now())
assert.equal(data.extraPrices.length,2)
assert.deepEqual(data.extraPrices[1],[0,'Test Quarterback','Passing Yards','Over',210.5,'FanDuel',-190])
assert.deepEqual(data.roster[0].games[0].slice(3),[273,0])
assert.equal(data.roster[0].k,'CMP')
assert.equal(unpack({...evt,status:{...evt.status,started:true}}).prices.length,0)
assert.equal(date('2026-12-28T04:59:00Z'),'2026-12-27')
assert.equal(date('2026-12-28T05:00:00Z'),'2026-12-28')
assert.equal(date('2026-07-01T04:00:00Z'),'2026-07-01')
assert(!render(data).includes('snapshot.js'))
assert(!render(data).includes('soccer.js'))
assert(!render(data).includes('SGO_API_KEY'))
assert(!render({...data,t:'</script><bad>'}).includes('<bad>'))
for(let leagueID of ['LA_LIGA','BUNDESLIGA','EPL'])assert.equal(unpack({...evt,leagueID}).sport,'Soccer')
await assert.rejects(pages({},async()=>({ok:false,status:429})),/429/)
await assert.rejects(pages({},async()=>({ok:true,json:async()=>({success:true,data:[],nextCursor:'x'})})),/Repeated/)
let status
handler({url:'/'},{setHeader(){},writeHead(s){status=s},end(){}})
assert.equal(status,503)
if(process.argv.includes('--preview'))fs.writeFileSync('../work/connected.html',render(data).replace('<head>','<head><base href="../statrelay/dist/">'))
console.log('Passed feed, price, result, ET boundary, pagination, downtime and template checks')
