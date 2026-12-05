import {useState,useRef,useEffect} from 'react';
import AyahDisplay from './AyahDisplay';
import Button from '../common/Button';
import {normalize} from '../RecitationLab';
export default function ExtendedQuestion({question:q,onAnswer}){
 const [text,setText]=useState(''),[location,setLocation]=useState(''),[checked,setChecked]=useState(false),[notice,setNotice]=useState('');const mic=useRef(null);
 useEffect(()=>()=>{mic.current?.abort();},[]);
 const complete=q.type==='complete';
 function voice(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){setNotice('التعرف الصوتي غير متاح؛ استخدم الكتابة.');return;}try{mic.current?.abort();const r=new R();mic.current=r;r.lang='ar-SA';r.onresult=e=>{setText(e.results[0][0].transcript);setNotice('راجع النص الذي تعرف عليه المتصفح قبل التحقق.');};r.onerror=()=>setNotice('تعذر التعرف على الصوت.');r.start();}catch{setNotice('تعذر تشغيل الميكروفون.');}}
 function submit(){if(checked)return;setChecked(true);onAnswer({correct:location===q.ayah.surah&&(!complete||normalize(text)===normalize(q.correctAnswer)),questionId:q.id});}
 return <section className="extended-question"><AyahDisplay text={complete?q.prompt+' …':q.ayah.text} label="السؤال"/>{complete&&<><label>أكمل الآية<textarea disabled={checked} value={text} onChange={e=>setText(e.target.value)}/></label><Button disabled={checked} onClick={voice}>إجابة صوتية تجريبية</Button><p role="status">{notice}</p></>}<label>في أي سورة وردت؟<select disabled={checked} value={location} onChange={e=>setLocation(e.target.value)}><option value="">اختر السورة</option>{(q.options||[...new Set([q.ayah.surah,...q.matches.map(a=>a.surah)])].sort()).map(s=><option key={s}>{s}</option>)}</select></label><Button disabled={checked||!location||(complete&&!text.trim())} onClick={submit}>تحقق</Button>{checked&&<><AyahDisplay text={q.ayah.text} surah={q.ayah.surah} ayahNumber={q.ayah.number}/>{q.matches.map(a=><AyahDisplay key={a.id} text={a.text} surah={a.surah} ayahNumber={a.number}/>)}</>}</section>;
}
