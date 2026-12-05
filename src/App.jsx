import InteractiveQuestion from './components/questions/InteractiveQuestion';
import RecitationLab from './components/RecitationLab';
import {useState,useRef} from 'react';
import './App.css';
import './Tamkeen.css';
import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import Dashboard from './components/dashboard/Dashboard';
import TrainingModeSelector from './components/questions/TrainingModeSelector';
import SessionProgress from './components/session/SessionProgress';
import SessionSummary from './components/session/SessionSummary';
import SessionControls from './components/session/SessionControls';
import StatisticsOverview from './components/statistics/StatisticsOverview';
import StatisticsBreakdown from './components/statistics/StatisticsBreakdown';
import RecentSessions from './components/statistics/RecentSessions';
import Settings from './components/settings/Settings';
import Button from './components/common/Button';
import MushafViewer from './moshaf/MushafViewer';
import useSession from './hooks/useSession';
import useStatistics from './hooks/useStatistics';
import useSettings from './hooks/useSettings';
import {generateInitialQuestions,generateExtraQuestions,labels} from './engine/questionEngine';
export default function App(){
 const [page,setPage]=useState('dashboard'),[mode,setMode]=useState(''),[juz,setJuz]=useState(0),[message,setMessage]=useState('');
 const [method,setMethod]=useState('choice'),[multiple,setMultiple]=useState(false);
 const session=useSession(), {stats,recordAnswer,recordSession}=useStatistics(), {settings,updateSettings,resetSettings}=useSettings();
 const finished=useRef(false);
 const [orderCount,setOrderCount]=useState(2),[orderScope,setOrderScope]=useState('consecutive'),[orderKind,setOrderKind]=useState('all'),[recKind,setRecKind]=useState('shadow');
 const config={juz,orderCount,orderScope,orderKind};
 const top=useRef(null);
 const goTop=()=>requestAnimationFrame(()=>top.current?.scrollIntoView({block:'start'}));
 const start=m=>{const qs=generateInitialQuestions({mode:m,...config});setMode(m);setMessage(qs.length?'':'لا توجد أسئلة مناسبة لهذا الاختيار. جرّب جزءًا آخر أو المصحف كاملًا.');finished.current=false;session.startSession(qs);setPage('training');goTop();};
 const answer=a=>{const result=a.rating==='independent'?'correct':a.rating|| (a.correct?'correct':'incorrect');if(session.recordAnswer(result)){recordAnswer({result,mode});if(settings.soundEnabled){try{const AudioContext=window.AudioContext||window.webkitAudioContext;const ctx=new AudioContext();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=result==='correct'?660:330;g.gain.value=.045;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.12);o.onended=()=>ctx.close();}catch{}}}};
 const finish=()=>{if(finished.current)return;finished.current=true;if(session.sessionStats.total)recordSession({title:labels[mode],total:session.sessionStats.total});session.finishSession();goTop();};
 const restart=()=>{if(!session.finished&&session.sessionStats.total&&!window.confirm('إنهاء الجلسة وبدء أخرى؟'))return;if(!session.finished)finish();setMessage('');session.startSession([]);goTop();};
 const openMode=(m,kind='similar')=>{if(session.questions.length&&!session.finished&&!window.confirm('إنهاء الجلسة الحالية؟'))return;if(session.questions.length&&!session.finished)finish();session.startSession([]);setMode(m);setOrderKind(kind);setPage('training');};
 const extra=session.isRoundComplete&&!session.finished?generateExtraQuestions({mode,...config},session.questions):[];
 const Question=InteractiveQuestion;
 return <div className={`tamkeen-shell font-${settings.fontSize} ${settings.showAyahReference?'':'hide-reference'}`} dir="rtl"><Header/><div className="tamkeen-body"><Navigation activePage={page} onNavigate={setPage}/><main className="tamkeen-content">
 {page==='dashboard'&&<><Dashboard onNavigate={setPage} onMode={openMode} onRecitation={k=>{setRecKind(k);setPage('recitation');}} stats={stats}/><p className="data-note">الهدف اليومي: {settings.dailyGoal} سؤالًا.</p></>}
 {<section hidden={page!=='training'} className="training-page" ref={top}>
 {!session.questions.length?<><label className="scope-label">نطاق التدريب <select value={juz} onChange={e=>setJuz(Number(e.target.value))}><option value={0}>المصحف كاملًا</option>{Array.from({length:30},(_,i)=><option key={i+1} value={i+1}>الجزء {i+1}</option>)}</select></label><label className="scope-label">طريقة الإكمال <select value={method} onChange={e=>setMethod(e.target.value)}><option value="choice">اختيار</option><option value="written">كتابة</option><option value="voice">صوت تجريبي</option></select></label><label><input type="checkbox" checked={multiple} onChange={e=>setMultiple(e.target.checked)}/> عدة فراغات في السؤال</label>{mode?<div className="training-top"><h2>{labels[mode]}</h2><Button variant="outline" onClick={()=>setMode('')}>تغيير الاختبار</Button></div>:<TrainingModeSelector selectedMode={mode} onSelect={setMode}/>}{mode==='order'&&<div className="order-settings"><label>عدد الآيات <select value={orderCount} onChange={e=>setOrderCount(Number(e.target.value))}><option value={2}>آيتان</option><option value={3}>ثلاث آيات</option></select></label><label>النطاق <select value={orderScope} onChange={e=>setOrderScope(e.target.value)}><option value="consecutive">متتالية</option><option value="page" disabled>الصفحة نفسها (بانتظار بيانات الصفحات)</option><option value="surah">السورة نفسها</option><option value="quran">المصحف</option></select></label><label>النوع <select value={orderKind} onChange={e=>setOrderKind(e.target.value)}><option value="all">آيات عامة</option><option value="similar">متشابهات</option></select></label></div>}<Button disabled={!mode} onClick={()=>start(mode)}>بدء {labels[mode]||'التدريب'}</Button>{message&&<p role="status">{message}</p>}<p className="data-note">الأسئلة مبنية على مرشحات التشابه الآلية؛ لا تمثل حصرًا لجميع المتشابهات.</p></>:<>
 <div className="training-top sticky-actions"><h2>{labels[mode]}</h2><Button variant="outline" onClick={restart}>جلسة جديدة</Button>{!session.finished&&<Button variant="outline" onClick={()=>{if(window.confirm('إنهاء الجلسة الحالية؟'))finish();}}>إنهاء التدريب</Button>}{session.isRoundComplete&&!session.finished&&extra.length>0&&<Button onClick={()=>{session.addQuestions(extra);goTop();}}>+ {extra.length} أسئلة</Button>}</div>
 {!session.finished&&!session.isRoundComplete&&<><SessionProgress currentQuestion={session.currentIndex-session.roundStart+1} totalQuestions={session.roundSize} completedQuestions={session.completedQuestions}/><Question key={session.currentQuestion.id} question={session.currentQuestion} onAnswer={answer} method={method} multiple={multiple}/>{session.rated&&<Button onClick={()=>{session.next();goTop();}}>{session.currentIndex+1===session.questions.length?'عرض نتائج الجولة':'السؤال التالي'}</Button>}</>}
 {(session.isRoundComplete||session.finished)&&<><SessionSummary roundNumber={session.roundNumber} roundStats={session.roundStats} sessionStats={session.sessionStats} isSessionComplete={session.finished}/>{!session.finished&&extra.length===0&&<p>لا توجد أسئلة إضافية غير مكررة في هذا النطاق.</p>}{!session.finished&&extra.length>0&&extra.length<5&&<p>متاح {extra.length} أسئلة إضافية فقط.</p>}<SessionControls isRoundComplete={session.isRoundComplete||session.finished} isSessionComplete={session.finished} canContinue={extra.length>0} onContinue={()=>session.addQuestions(extra)} onFinish={finish} onRestart={restart}/></>}
 </>}
 </section>}
 {page==='statistics'&&<><StatisticsOverview stats={stats}/><StatisticsBreakdown breakdown={Object.entries(stats.breakdown).map(([id,v])=>({id,label:labels[id]||(id==='recitation'?'الحفظ والتلاوة':id),...v}))}/><RecentSessions sessions={stats.recentSessions}/></>}
 {page==='history'&&<RecentSessions sessions={stats.recentSessions}/>}
 {page==='settings'&&<Settings settings={settings} onChange={updateSettings} onReset={resetSettings}/>}
 {page==='mushaf'&&<MushafViewer/>}
 {page==='recitation'&&<RecitationLab initialKind={recKind} onAnswer={recordAnswer} onSession={recordSession}/>}
 <footer className="tamkeen-footer">النص القرآني: <a href="https://tanzil.net" target="_blank" rel="noreferrer">مشروع تنزيل (Tanzil)</a> — الرسم العثماني، الإصدار 1.1، دون تعديل على المصدر.</footer>
 </main></div></div>;
}
