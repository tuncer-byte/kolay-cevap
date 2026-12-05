"""1-8. sınıf MEB ders/çalışma kitaplarının listesini ve resmî kapaklarını tymm.meb.gov.tr'den alır.
Kullanım: python3 scripts/kapaklari-indir.py  (yalnızca eksik kapakları indirir)"""
import json,re,sys,subprocess,os
# tymm.meb.gov.tr kitap listesini sayfa sayfa çeker
it=[]
for sayfa in range(1, 40):
    r=subprocess.run(['curl','-sfL','-A','Mozilla/5.0',f'https://tymm.meb.gov.tr/Kitap/GetDersKitaplariList?page={sayfa}&kademe=temel-egitim'],capture_output=True,text=True)
    d=json.loads(r.stdout or '{}'); it+=d.get('items',[])
    if not d.get('hasMore'): break
TR=str.maketrans('çğıöşüÇĞİÖŞÜ','cgiosuCGIOSU')
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.translate(TR).lower()).strip('-')
def duzelt(s):
    s=re.sub(r'\bVe\b','ve',s); s=s.replace("Kur'an-ı Kerim","Kur'an-ı Kerim")
    return s
out=[]
for i in it:
    t=i['title']
    m=re.match(r'(.+?)\s+(\d)\.\s*Sınıf\s+(.*)$',t)
    if not m or 'Kılavuz' in t: continue
    ders,sinif,kalan=m.group(1).strip(),int(m.group(2)),m.group(3)
    ders=ders.replace('Çoklu Yabancı Dil Eğitim Modeli ','').replace(' Dersi','')
    cydem='Çoklu Yabancı Dil' in t
    if ders=='Sosyal Bilgileri': ders='Sosyal Bilgiler'
    ders=duzelt(ders)
    if cydem: ders=f'{ders} (ÇYDEM)'
    if 'İlk Okuma Yazma' in kalan: tur='ilk-okuma'; turAd='İlk Okuma Yazma Kitabı'
    elif 'Çalışma' in kalan: tur='calisma'; turAd='Çalışma Kitabı'
    else: tur='ders'; turAd='Ders Kitabı'
    n=re.search(r'\((\d)\.Kitap\)',kalan); no=int(n.group(1)) if n else None
    ds=slug(ders.replace(' (ÇYDEM)','-cydem').replace("'",''))
    dosya=f"{sinif}-sinif-{ds}-{tur}-kitabi{'-'+str(no) if no else ''}.webp"
    out.append(dict(id=i['id'],sinif=sinif,ders=ders,dersSlug=ds,tur=tur,turAd=turAd,no=no,
        ad=f"{sinif}. Sınıf {ders} {turAd}{f' {no}. Kitap' if no else ''}",
        kapak='/kapak/'+dosya,resmiSayfa='https://tymm.meb.gov.tr'+i['detailPath'],_img=i['imageUrl']))
out.sort(key=lambda x:(x['sinif'],x['ders'],x['tur'],x['no'] or 0))
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
hedef=os.path.join(KOK,'public')
for b in out:
    p=hedef+b['kapak']
    if not os.path.exists(p):
        subprocess.run(['curl','-sfL','-A','Mozilla/5.0','https://tymm.meb.gov.tr'+b.pop('_img'),'-o',p])
    else: b.pop('_img')
json.dump(out,open(os.path.join(KOK,'src/data/meb-kitaplar.json'),'w'),ensure_ascii=False,indent=1)
print(len(out))
