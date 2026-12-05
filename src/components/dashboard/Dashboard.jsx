import './Dashboard.css';
import QuickStats from './QuickStats';
import {labels} from '../../engine/questionEngine';
export default function Dashboard({onNavigate,onMode,onRecitation,stats}){
const tile=(icon,title,action)=><button key={title} className="home-tile" onClick={action}><span aria-hidden="true">{icon}</span>{title}</button>;
return <section className="dashboard"><h2>تمكين — رفيقك في حفظ القرآن وإتقانه</h2><h3>المتشابهات</h3><div className="home-grid">{Object.entries(labels).map(([k,v],i)=>tile(['⇄','☷','≠','…','⌖','↕','◫'][i],v,()=>onMode(k)))}</div><h3>الحفظ والاستظهار</h3><div className="home-grid">{[['shadow','التسميع بالتظليل','▧'],['words','إكمال الكلمات','…'],['complete','إكمال الآية','▤'],['continue','استئناف القراءة','▶']].map(([k,v,i])=>tile(i,v,()=>onRecitation(k)))}{tile('↕','ترتيب الآيات',()=>onMode('order','all'))}{tile('♫','الاستماع والتسجيل',()=>onRecitation('shadow'))}</div><h3>الأدوات</h3><div className="home-grid">{[['mushaf','المصحف','▤'],['statistics','الإحصائيات','▥'],['history','السجل','◷'],['settings','الإعدادات','⚙']].map(([k,v,i])=>tile(i,v,()=>onNavigate(k)))}</div><QuickStats data={stats}/></section>;
}