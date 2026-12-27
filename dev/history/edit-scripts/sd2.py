p='../../../escape-from-ca.html'; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r("{x:568,y:146,f:0.4,text:'SEA WHIRLED","{x:568,y:266,f:0.4,text:'SEA WHIRLED")
r("{x:2620,y:182,f:0.4,text:'USS","{x:2640,y:258,f:0.4,text:'USS")
dome=s[s.index("    g.fillStyle(0x2a7ab0,1); g.fillCircle(470,56,17);"):]; dome=dome[:dome.index("\n")+1]
s=s.replace(dome,"")
r("    R(384,58,112,38,0xe6d2a4); R(384,58,112,2",dome+"    R(384,58,112,38,0xe6d2a4); R(384,58,112,2")
r("    this.add.rectangle(480,430,W,150,0x000000,0.78)","    const o=this.to<=1?-290:0;   // southern stages: card goes up top so it doesn't cover them\n    this.add.rectangle(480,430+o,W,150,0x000000,0.78)")
r("this.add.text(480,380,'STAGE '","this.add.text(480,380+o,'STAGE '"); r("this.add.text(480,432,s.tagline","this.add.text(480,432+o,s.tagline"); r("this.add.text(480,480,'PRESS RETURN',T(18","this.add.text(480,480+o,'PRESS RETURN',T(18")
open(p,'w',encoding='utf-8').write(s)
