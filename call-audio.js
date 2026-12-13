// Caption times follow speaker changes in the two ElevenLabs recordings.
const dialogue={
 call:[
  [0,'You','Hello? Haan sir, boliye.'],
  [2.27,'Caller','Haan, suno… woh vendor wali payment abhi pending hai na?'],
  [6.65,'You','Ji sir, pachchees lakh wali? Aapka approval baaki hai.'],
  [10.49,'Caller','Haan, wahi. Abhi release kar do, main meeting mein hoon.'],
  [13.98,'Caller','Mail thodi der mein karta hoon.']
 ],
 reply:[
  [0,'You','Sir, abhi aapne pachchees lakh release karne ko kaha tha na?'],
  [3.41,'CFO','Maine toh koi payment nahi maangi.']
 ]
}
const duration={call:15.48,reply:6.07}
function caption(clip,seconds){
 const [,speaker,line]=dialogue[clip].findLast(([time])=>seconds>=time)
 return speaker+' · “'+line+'”'
}
// Scripted cues for the recorded request. Audio volume drives only the glass waveform.
const alertTime=12.65
// Hold the estimate while the employee speaks. Only the caller adds evidence.
const cues=[[0,0],[2.27,0],[2.95,17],[3.34,13],[4.3,32],[4.9,26],[5.8,48],[6.65,41],
 [10.49,41],[11.1,58],[11.65,52],[12.15,69],[alertTime,83],[13.4,87],[13.98,81],[14.8,89],[duration.call,92]]
function riskAt(seconds){
 const next=cues.findIndex(([time])=>time>seconds)
 let score=cues.at(-1)[1]
 if(next>0){
  const [start,low]=cues[next-1],[end,high]=cues[next]
  score=Math.round(low+(high-low)*(seconds-start)/(end-start))
 }
 return score
}
let player,currentClip,sound=true,tick
function stopAudio(){
 if(tick){gsap.ticker.remove(tick);tick=null}
 if(player){player.onended=player.onerror=null;player.pause();player=null}
}
function play(clip,done,onTime,offset=0){
 stopAudio()
 currentClip=clip
 const track=player=new Audio('assets/'+clip+'.m4a')
 track.muted=!sound
 track.currentTime=offset
 const end=()=>{
  if(player!==track)return
  stopAudio()
  done()
 }
 track.onended=end
 // Drive cues from playback, including seeks and buffering. Use a clock only if audio fails.
 let fallbackStart
 track.onerror=()=>{
  if(track!==player||fallbackStart!==undefined)return
  fallbackStart=performance.now()-1000*(track.currentTime||offset)
  track.pause()
  document.querySelector('[data-playback]').textContent='Captions only'
 }
 tick=()=>{
  if(track!==player)return
  const fallback=fallbackStart!==undefined
  const seconds=fallback?(performance.now()-fallbackStart)/1000:track.currentTime
  onTime?.(seconds)
  if(fallback&&seconds>=duration[clip])end()
 }
 gsap.ticker.add(tick)
 track.play().catch(()=>track.onerror?.())
}
