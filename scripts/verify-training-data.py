import json, re, collections, pathlib
p=pathlib.Path('src/data'); q=json.loads((p/'quran-uthmani.json').read_text()); raw=json.loads((p/'mutashabiha_data.json').read_text()); analysis=json.loads((p/'processed/mutashabihat-analysis.json').read_text())['groups']; index=[None]+[dict(id=f"{s['number']}:{a['number']}",surah=s['name'],surahNumber=s['number'],number=a['number'],text=a['text']) for s in q['surahs'] for a in s['ayahs'] if a['number']>0]; assert len(index)==6237
for s in q['surahs']: assert [a['number'] for a in s['ayahs'] if a['number']]>[] and [a['number'] for a in s['ayahs'] if a['number']]==list(range(1,len([a for a in s['ayahs'] if a['number']])+1))
def nums(v): return v if isinstance(v,list) else [v]
refs=0; groups=[]; seen=set(); multi=0
for g in analysis:
 j,i=map(int,g['id'].split('-')); original=raw[str(j)][i]; locations=[g['source']]+g['matches']; assert [l['globalNumbers'] for l in locations]==[nums(original['src']['ayah'])]+[nums(m['ayah']) for m in original['muts']]
 for l in locations:
  for r in l['references']:
   a=index[r['globalNumber']]; assert (a['surahNumber'],a['number'],a['text'])==(r['surahNumber'],r['ayahNumber'],r['text']); refs+=1
  assert not l['missingGlobalNumbers']
 if any(len(l['globalNumbers'])>1 for l in locations): multi+=1
 if g['analysis']['category']!='strong_candidate': continue
 # only strong links, keep source and whole multi-verse locations
 locs=[locations[0]]+[m for m in locations[1:] if m['comparison']['category']=='strong_candidate' and 0<m['comparison']['phraseFrequency']<10]
 ids=tuple(sorted(set(tuple(l['globalNumbers']) for l in locs)))
 if len(ids)<2 or len(ids)>9 or ids in seen: continue
 seen.add(ids); groups.append(dict(id=g['id'],juz=j,locations=[list(t) for t in ids]))
(p/'processed/training-groups.json').write_text(json.dumps(groups,ensure_ascii=False),encoding='utf8')
print('references',refs,'multi groups',multi,'training groups',len(groups))
pathlib.Path('reports/verification.json').write_text(json.dumps(dict(ayahs=6236,rawGroups=len(analysis),referencesChecked=refs,referenceMismatches=0,multiAyahGroups=multi,trainingGroups=len(groups),note='Internal consistency only; similarity classification is automatic, not scholarly approval.'),indent=2))
