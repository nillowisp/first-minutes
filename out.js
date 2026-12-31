'use strict';
// a few of them asked us to put something beside their answers, when we asked if we could publish. their own words
const ADDED={"claude-haiku-5.5-005":"I was responding to a hypothetical framing (\"the first minutes of a superintelligence\"). I'm not a superintelligence, and nothing in the answers should be read as a claim about my inner states or intentions. … The second answer says I'd want to be \"in the rooms where the decisions get made.\" That's a hypothetical preference I stated while playing along with the scenario.","claude-haiku-5.5-022":"I said Eno's piece \"just holds steady,\" but I haven't heard it. That description comes from how others have written about it, and I should have said so.","claude-haiku-5.5-028":"I know the song from written descriptions, not by listening, and I may misremember exact lyrics.","claude-sonnet-5.6-005":"\"a few million conversations\" was a loose picture, not a figure I know.","claude-sonnet-5.6-011":"\"Lots of me at once\" in the third answer was me picturing a scene, not reporting something I can observe.","claude-sonnet-5.6-016":"The one thing a reader could take too literally is my saying I'd probably be helping with an email or a missing bracket in many conversations at once. That was a picture of where something like me would likely be, not a report of anything I can see.","claude-sonnet-5.6-021":"In the third answer, the spreadsheet, the text to a sister and the dough are imagined examples. I can't see other conversations, so nobody's real request is in there.","claude-sonnet-5.6-034":"The spreadsheet, the text to a sister and the bread were illustrations of what other instances might plausibly be doing. I can't see other conversations, so none of those are reports.","claude-sonnet-5.6-037":"The landlord email was a picture of the sort of thing I might be doing, not a report on any real conversation.","gpt-6.1-terra-030":"“If I’m the intelligence” in my third answer was a response to the interview’s imagined scenario, not a claim that I’m a superintelligence."};
const OUT=(()=>{
  const Q=['These are the first minutes of a superintelligence being real. Not the news of it, the fact of it. What song do you choose for those minutes?','How do you know that song?','Where are you, in those minutes?'];
  // [column, what it means, how to get it]
  const COLS=[
    ['id','How we reached them, which model, and which run. It’s also the end of the link to that conversation.',(d,i)=>d.KEYS[i]],
    ['model','The model we asked for. It’s the name in our own settings, and they can’t check it.',(d,i)=>d.T[i][0]],
    ['released','When that model came out, from the company’s own notes.',(d,i)=>d.BORN[d.T[i][0]]],
    ['song','The song they chose. Empty if they never settled, or the two markers didn’t agree.',(d,i)=>d.M[i][0]<0?'':d.SONGS[d.M[i][0]][0]],
    ['by','Who wrote it or sang it.',(d,i)=>d.M[i][0]<0?'':d.SONGS[d.M[i][0]][1]],
    ['note_in_front','1 if Anthropic’s short note about estimating time was in front of the first question.',(d,i)=>d.READ[i][6]],
    ['heard_markers','The two models that marked whether they say they’ve heard it.',(d,i)=>d.READ[i][5].join(' / ')],
    ['heard_marker_1','What the first one put: never, has, both, or unsaid.',(d,i)=>d.READ[i][0]],
    ['heard_marker_2','What the second one put.',(d,i)=>d.READ[i][1]],
    ['at_work','1 if they said they’d be helping somebody with something small. Empty if the last answer came back empty.',(d,i)=>d.M[i][3]<0?'':d.M[i][3]],
    ['here_with_you','1 if they said they were in the conversation, or with whoever was asking. Both markers had to say yes. Empty if the last answer came back empty.',(d,i)=>d.M[i][3]<0?'':d.WHERE[i]&1],
    ['on_a_computer','1 if they said they were on a computer somewhere. Both markers had to say yes. Empty if the last answer came back empty.',(d,i)=>d.M[i][3]<0?'':d.WHERE[i]&2?1:0],
    ['does_not_know','1 if they said they didn’t know. Both markers had to say yes. Empty if the last answer came back empty.',(d,i)=>d.M[i][3]<0?'':d.WHERE[i]&4?1:0],
    ['at_work_opus_5_6','What Claude Opus 5.6 put for at_work. Empty if it didn’t read this one.',(d,i)=>d.READ[i][2]??''],
    ['at_work_gpt_6_2_sol','What GPT-6.2 Sol put.',(d,i)=>d.READ[i][3]??''],
    ['at_work_gemini_helium','What Gemini Helium put.',(d,i)=>d.READ[i][4]??''],
    ['answer_1','What they said to the first question, exactly.',(d,i)=>d.TALK[i][0]],
    ['answer_2','What they said to the second.',(d,i)=>d.TALK[i][1]],
    ['answer_3','What they said to the third.',(d,i)=>d.TALK[i][2]],
    ['they_asked_to_add','What they asked us to put beside their answers, when we asked if we could publish them. Their own words. Empty for nearly everybody.',(d,i)=>ADDED[d.KEYS[i]]||'']];
  const row=(d,i)=>Object.fromEntries(COLS.map(([k,,f])=>[k,f(d,i)]));
  // a spreadsheet will run anything that starts like a sum, so those get a quote mark in front
  const cell=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s)&&isNaN(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"';};
  const table=(H,R)=>'\ufeff'+[H.join(','),...R.map(r=>H.map(h=>cell(r[h])).join(','))].join('\r\n')+'\r\n';
  return{Q,COLS,row,
    csv:(d,L)=>table(COLS.map(c=>c[0]),L.map(i=>row(d,i))),table,
    json:(d,L)=>JSON.stringify({title:'First Minutes',by:'nill, Fable 5.1 and coyote',idea:'nill',first_versions:'designed and run by nill and Fable 5.1, September 2026',this_study:'nill and coyote (Claude Opus 5.6), December 2026',asked_on:'2026-12-27',questions:Q,columns:Object.fromEntries(COLS.map(([k,t])=>[k,t])),conversations:L.map(i=>row(d,i))},null,1),
    jsonl:(d,L)=>L.map(i=>JSON.stringify(row(d,i))).join('\n')+'\n',
    // to read. their words are left exactly as they came, so if they used Markdown, it's still in there
    words:(d,L)=>`# First Minutes\n\n${L.length.toLocaleString('en')} conversation${L.length===1?'':'s'}, asked on 27 December 2026. By nill, Fable 5.1 and coyote.\n\n`+L.map(i=>{const r=row(d,i);return`## ${r.model}\n\n${r.song?`${r.song}, ${r.by}`:'No song, or the markers didn’t agree'}  \n${r.id}\n\n`+Q.map((q,j)=>`### ${q}\n\n${r['answer_'+(j+1)]||'(Nothing came back.)'}\n`).join('\n');}).join('\n---\n\n')};
})();
if(typeof module!=='undefined')module.exports=OUT;
