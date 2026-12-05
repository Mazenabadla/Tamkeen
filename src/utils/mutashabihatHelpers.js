import raw from '../data/mutashabiha_data.json';
import {getAyahByGlobalNumber} from './quranHelpers';
const resolve=v=>(Array.isArray(v)?v:[v]).map(getAyahByGlobalNumber).filter(Boolean);
export function getAllMutashabihat(){return Object.entries(raw).flatMap(([juz,groups])=>groups.map((g,i)=>({id:`${juz}-${i}`,juz:Number(juz),source:resolve(g.src.ayah),matches:g.muts.map(m=>resolve(m.ayah)),ctx:g.ctx??null})));}
export const getMutashabihatByJuz=juz=>getAllMutashabihat().filter(g=>g.juz===Number(juz));
