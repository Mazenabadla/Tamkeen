import {useState,useRef} from 'react';
const empty=()=>({total:0,correct:0,assisted:0,incorrect:0});
const add=(s,r)=>({...s,total:s.total+1,[r]:s[r]+1});
export default function useSession(){
 const [s,set]=useState({questions:[],index:0,roundStart:0,roundNumber:1,roundStats:empty(),sessionStats:empty(),rated:false,finished:false});
 const guard=useRef(false);
 const startSession=questions=>{guard.current=false;set({questions,index:0,roundStart:0,roundNumber:1,roundStats:empty(),sessionStats:empty(),rated:false,finished:false});};
 const recordAnswer=result=>{if(guard.current||s.finished||!s.questions[s.index]||!['correct','assisted','incorrect'].includes(result))return false;guard.current=true;set(p=>({...p,rated:true,roundStats:add(p.roundStats,result),sessionStats:add(p.sessionStats,result)}));return true;};
 const next=()=>{if(!s.rated)return;guard.current=false;set(p=>({...p,index:p.index+1,rated:false}));};
 const isRoundComplete=s.questions.length>0&&s.index>=s.questions.length;
 const addQuestions=questions=>{if(!isRoundComplete||s.finished||!questions.length)return;guard.current=false;set(p=>({...p,questions:[...p.questions,...questions],roundStart:p.questions.length,roundNumber:p.roundNumber+1,roundStats:empty(),rated:false}));};
 return {...s,currentQuestion:s.questions[s.index],currentIndex:s.index,completedQuestions:s.roundStats.total,roundSize:s.questions.length-s.roundStart,isRoundComplete,isSessionComplete:s.finished,startSession,recordAnswer,next,addQuestions,finishSession:()=>set(p=>({...p,finished:true}))};
}
