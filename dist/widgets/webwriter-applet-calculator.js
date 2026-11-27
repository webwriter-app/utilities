var sl=Object.create,Pt=Object.defineProperty,nl=Object.getOwnPropertyDescriptor,al=Object.getOwnPropertyNames,Dr=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),ot=t=>{throw TypeError(t)},kr=(t,e,r)=>e in t?Pt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,Br=(t,e)=>Pt(t,"name",{value:e,configurable:!0}),f=(t,e)=>function(){return t&&(e=(0,t[al(t)[0]])(t=0)),e},p=(t,e)=>{for(var r in e)Pt(t,r,{get:e[r],enumerable:!0})},ol=t=>[,,,sl(t?.[Dr("metadata")]??null)],Sr=["class","method","getter","setter","accessor","field","value","get","set"],gt=t=>t!==void 0&&typeof t!="function"?ot("Function expected"):t,ul=(t,e,r,i,s)=>({kind:Sr[t],name:e,metadata:i,addInitializer:n=>r._?ot("Already initialized"):s.push(gt(n||null))}),ll=(t,e)=>kr(e,Dr("metadata"),t[3]),O=(t,e,r,i)=>{for(var s=0,n=t[e>>1],a=n&&n.length;s<a;s++)e&1?n[s].call(r):i=n[s].call(r,i);return i},W=(t,e,r,i,s,n)=>{var a,o,u,d,v,l=e&7,h=!!(e&8),c=!!(e&16),g=l>3?t.length+1:l?h?1:2:0,y=Sr[l+5],E=l>3&&(t[g-1]=[]),_=t[g]||(t[g]=[]),$=l&&(!c&&!h&&(s=s.prototype),l<5&&(l>3||!c)&&nl(l<4?s:{get[r](){return jr(this,n)},set[r](S){return Pr(this,n,S)}},r));l?c&&l<4&&Br(n,(l>2?"set ":l>1?"get ":"")+r):Br(s,r);for(var T=i.length-1;T>=0;T--)d=ul(l,r,u={},t[3],_),l&&(d.static=h,d.private=c,v=d.access={has:c?S=>dl(s,S):S=>r in S},l^3&&(v.get=c?S=>(l^1?jr:cl)(S,s,l^4?n:$.get):S=>S[r]),l>2&&(v.set=c?(S,z)=>Pr(S,s,z,l^4?n:$.set):(S,z)=>S[r]=z)),o=(0,i[T])(l?l<4?c?n:$[y]:l>4?void 0:{get:$.get,set:$.set}:s,d),u._=1,l^4||o===void 0?gt(o)&&(l>4?E.unshift(o):l?c?n=o:$[y]=o:s=o):typeof o!="object"||o===null?ot("Object expected"):(gt(a=o.get)&&($.get=a),gt(a=o.set)&&($.set=a),gt(a=o.init)&&E.unshift(a));return l||ll(t,s),$&&Pt(s,r,$),c?l^4?n:$:s},Or=(t,e,r)=>kr(t,typeof e!="symbol"?e+"":e,r),pe=(t,e,r)=>e.has(t)||ot("Cannot "+r),dl=(t,e)=>Object(e)!==e?ot('Cannot use the "in" operator on this value'):t.has(e),jr=(t,e,r)=>(pe(t,e,"read from private field"),r?r.call(t):e.get(t)),J=(t,e,r)=>e.has(t)?ot("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),Pr=(t,e,r,i)=>(pe(t,e,"write to private field"),i?i.call(t,r):e.set(t,r),r),cl=(t,e,r)=>(pe(t,e,"access private method"),r),Fr={};p(Fr,{default:()=>Nr});var Nr,hl=f({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Nr={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Tr={};p(Tr,{default:()=>Mr});var Mr,pl=f({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){Mr={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),zr={};p(zr,{default:()=>Lr});var Lr,fl=f({"node_modules/@webwriter/widget/messages/settings/am.js"(){Lr={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),Rr={};p(Rr,{default:()=>Ir});var Ir,vl=f({"node_modules/@webwriter/widget/messages/settings/ar.js"(){Ir={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),Ur={};p(Ur,{default:()=>Wr});var Wr,gl=f({"node_modules/@webwriter/widget/messages/settings/az.js"(){Wr={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),Vr={};p(Vr,{default:()=>qr});var qr,ml=f({"node_modules/@webwriter/widget/messages/settings/be.js"(){qr={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Hr={};p(Hr,{default:()=>Gr});var Gr,bl=f({"node_modules/@webwriter/widget/messages/settings/bg.js"(){Gr={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Kr={};p(Kr,{default:()=>Jr});var Jr,wl=f({"node_modules/@webwriter/widget/messages/settings/bn.js"(){Jr={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),Zr={};p(Zr,{default:()=>Xr});var Xr,yl=f({"node_modules/@webwriter/widget/messages/settings/bs.js"(){Xr={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Qr={};p(Qr,{default:()=>Yr});var Yr,_l=f({"node_modules/@webwriter/widget/messages/settings/ca.js"(){Yr={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),ti={};p(ti,{default:()=>ei});var ei,Cl=f({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){ei={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),ri={};p(ri,{default:()=>ii});var ii,El=f({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){ii={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),si={};p(si,{default:()=>ni});var ni,Al=f({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){ni={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),ai={};p(ai,{default:()=>oi});var oi,xl=f({"node_modules/@webwriter/widget/messages/settings/cs.js"(){oi={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),ui={};p(ui,{default:()=>li});var li,$l=f({"node_modules/@webwriter/widget/messages/settings/cy.js"(){li={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),di={};p(di,{default:()=>ci});var ci,Dl=f({"node_modules/@webwriter/widget/messages/settings/da.js"(){ci={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),hi={};p(hi,{default:()=>pi});var pi,kl=f({"node_modules/@webwriter/widget/messages/settings/de.js"(){pi={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),fi={};p(fi,{default:()=>vi});var vi,Bl=f({"node_modules/@webwriter/widget/messages/settings/dv.js"(){vi={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),gi={};p(gi,{default:()=>mi});var mi,Sl=f({"node_modules/@webwriter/widget/messages/settings/el.js"(){mi={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),bi={};p(bi,{default:()=>wi});var wi,Ol=f({"node_modules/@webwriter/widget/messages/settings/es.js"(){wi={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),yi={};p(yi,{default:()=>_i});var _i,jl=f({"node_modules/@webwriter/widget/messages/settings/et.js"(){_i={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),Ci={};p(Ci,{default:()=>Ei});var Ei,Pl=f({"node_modules/@webwriter/widget/messages/settings/eu.js"(){Ei={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),Ai={};p(Ai,{default:()=>xi});var xi,Fl=f({"node_modules/@webwriter/widget/messages/settings/fa.js"(){xi={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),$i={};p($i,{default:()=>Di});var Di,Nl=f({"node_modules/@webwriter/widget/messages/settings/fi.js"(){Di={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),ki={};p(ki,{default:()=>Bi});var Bi,Tl=f({"node_modules/@webwriter/widget/messages/settings/fil.js"(){Bi={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),Si={};p(Si,{default:()=>Oi});var Oi,Ml=f({"node_modules/@webwriter/widget/messages/settings/fr.js"(){Oi={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),ji={};p(ji,{default:()=>Pi});var Pi,zl=f({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Pi={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Fi={};p(Fi,{default:()=>Ni});var Ni,Ll=f({"node_modules/@webwriter/widget/messages/settings/gl.js"(){Ni={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Ti={};p(Ti,{default:()=>Mi});var Mi,Rl=f({"node_modules/@webwriter/widget/messages/settings/gu.js"(){Mi={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),zi={};p(zi,{default:()=>Li});var Li,Il=f({"node_modules/@webwriter/widget/messages/settings/ha.js"(){Li={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),Ri={};p(Ri,{default:()=>Ii});var Ii,Ul=f({"node_modules/@webwriter/widget/messages/settings/he.js"(){Ii={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),Ui={};p(Ui,{default:()=>Wi});var Wi,Wl=f({"node_modules/@webwriter/widget/messages/settings/hi.js"(){Wi={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),Vi={};p(Vi,{default:()=>qi});var qi,Vl=f({"node_modules/@webwriter/widget/messages/settings/hr.js"(){qi={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Hi={};p(Hi,{default:()=>Gi});var Gi,ql=f({"node_modules/@webwriter/widget/messages/settings/hu.js"(){Gi={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),Ki={};p(Ki,{default:()=>Ji});var Ji,Hl=f({"node_modules/@webwriter/widget/messages/settings/hy.js"(){Ji={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),Zi={};p(Zi,{default:()=>Xi});var Xi,Gl=f({"node_modules/@webwriter/widget/messages/settings/id.js"(){Xi={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),Qi={};p(Qi,{default:()=>Yi});var Yi,Kl=f({"node_modules/@webwriter/widget/messages/settings/is.js"(){Yi={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),ts={};p(ts,{default:()=>es});var es,Jl=f({"node_modules/@webwriter/widget/messages/settings/it.js"(){es={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),rs={};p(rs,{default:()=>is});var is,Zl=f({"node_modules/@webwriter/widget/messages/settings/ja.js"(){is={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),ss={};p(ss,{default:()=>ns});var ns,Xl=f({"node_modules/@webwriter/widget/messages/settings/jv.js"(){ns={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),as={};p(as,{default:()=>os});var os,Ql=f({"node_modules/@webwriter/widget/messages/settings/ka.js"(){os={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),us={};p(us,{default:()=>ls});var ls,Yl=f({"node_modules/@webwriter/widget/messages/settings/kk.js"(){ls={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),ds={};p(ds,{default:()=>cs});var cs,td=f({"node_modules/@webwriter/widget/messages/settings/km.js"(){cs={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),hs={};p(hs,{default:()=>ps});var ps,ed=f({"node_modules/@webwriter/widget/messages/settings/kn.js"(){ps={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),fs={};p(fs,{default:()=>vs});var vs,rd=f({"node_modules/@webwriter/widget/messages/settings/ko.js"(){vs={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),gs={};p(gs,{default:()=>ms});var ms,id=f({"node_modules/@webwriter/widget/messages/settings/ku.js"(){ms={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),bs={};p(bs,{default:()=>ws});var ws,sd=f({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){ws={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),ys={};p(ys,{default:()=>_s});var _s,nd=f({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){_s={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),Cs={};p(Cs,{default:()=>Es});var Es,ad=f({"node_modules/@webwriter/widget/messages/settings/ky.js"(){Es={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),As={};p(As,{default:()=>xs});var xs,od=f({"node_modules/@webwriter/widget/messages/settings/la.js"(){xs={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),$s={};p($s,{default:()=>Ds});var Ds,ud=f({"node_modules/@webwriter/widget/messages/settings/lb.js"(){Ds={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),ks={};p(ks,{default:()=>Bs});var Bs,ld=f({"node_modules/@webwriter/widget/messages/settings/lo.js"(){Bs={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),Ss={};p(Ss,{default:()=>Os});var Os,dd=f({"node_modules/@webwriter/widget/messages/settings/lt.js"(){Os={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),js={};p(js,{default:()=>Ps});var Ps,cd=f({"node_modules/@webwriter/widget/messages/settings/lv.js"(){Ps={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),Fs={};p(Fs,{default:()=>Ns});var Ns,hd=f({"node_modules/@webwriter/widget/messages/settings/mk.js"(){Ns={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ts={};p(Ts,{default:()=>Ms});var Ms,pd=f({"node_modules/@webwriter/widget/messages/settings/ml.js"(){Ms={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),zs={};p(zs,{default:()=>Ls});var Ls,fd=f({"node_modules/@webwriter/widget/messages/settings/mn.js"(){Ls={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),Rs={};p(Rs,{default:()=>Is});var Is,vd=f({"node_modules/@webwriter/widget/messages/settings/mr.js"(){Is={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),Us={};p(Us,{default:()=>Ws});var Ws,gd=f({"node_modules/@webwriter/widget/messages/settings/ms.js"(){Ws={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),Vs={};p(Vs,{default:()=>qs});var qs,md=f({"node_modules/@webwriter/widget/messages/settings/mt.js"(){qs={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),Hs={};p(Hs,{default:()=>Gs});var Gs,bd=f({"node_modules/@webwriter/widget/messages/settings/my.js"(){Gs={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),Ks={};p(Ks,{default:()=>Js});var Js,wd=f({"node_modules/@webwriter/widget/messages/settings/nb.js"(){Js={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Zs={};p(Zs,{default:()=>Xs});var Xs,yd=f({"node_modules/@webwriter/widget/messages/settings/ne.js"(){Xs={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),Qs={};p(Qs,{default:()=>Ys});var Ys,_d=f({"node_modules/@webwriter/widget/messages/settings/nl.js"(){Ys={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),tn={};p(tn,{default:()=>en});var en,Cd=f({"node_modules/@webwriter/widget/messages/settings/nn.js"(){en={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),rn={};p(rn,{default:()=>sn});var sn,Ed=f({"node_modules/@webwriter/widget/messages/settings/no.js"(){sn={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),nn={};p(nn,{default:()=>an});var an,Ad=f({"node_modules/@webwriter/widget/messages/settings/om.js"(){an={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),on={};p(on,{default:()=>un});var un,xd=f({"node_modules/@webwriter/widget/messages/settings/or.js"(){un={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),ln={};p(ln,{default:()=>dn});var dn,$d=f({"node_modules/@webwriter/widget/messages/settings/pa.js"(){dn={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),cn={};p(cn,{default:()=>hn});var hn,Dd=f({"node_modules/@webwriter/widget/messages/settings/pl.js"(){hn={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),pn={};p(pn,{default:()=>fn});var fn,kd=f({"node_modules/@webwriter/widget/messages/settings/ps.js"(){fn={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),vn={};p(vn,{default:()=>gn});var gn,Bd=f({"node_modules/@webwriter/widget/messages/settings/pt.js"(){gn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),mn={};p(mn,{default:()=>bn});var bn,Sd=f({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){bn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),wn={};p(wn,{default:()=>yn});var yn,Od=f({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){yn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),_n={};p(_n,{default:()=>Cn});var Cn,jd=f({"node_modules/@webwriter/widget/messages/settings/ro.js"(){Cn={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),En={};p(En,{default:()=>An});var An,Pd=f({"node_modules/@webwriter/widget/messages/settings/ru.js"(){An={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),xn={};p(xn,{default:()=>$n});var $n,Fd=f({"node_modules/@webwriter/widget/messages/settings/si.js"(){$n={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),Dn={};p(Dn,{default:()=>kn});var kn,Nd=f({"node_modules/@webwriter/widget/messages/settings/sk.js"(){kn={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),Bn={};p(Bn,{default:()=>Sn});var Sn,Td=f({"node_modules/@webwriter/widget/messages/settings/sl.js"(){Sn={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),On={};p(On,{default:()=>jn});var jn,Md=f({"node_modules/@webwriter/widget/messages/settings/so.js"(){jn={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),Pn={};p(Pn,{default:()=>Fn});var Fn,zd=f({"node_modules/@webwriter/widget/messages/settings/sq.js"(){Fn={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Nn={};p(Nn,{default:()=>Tn});var Tn,Ld=f({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Tn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Mn={};p(Mn,{default:()=>zn});var zn,Rd=f({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){zn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ln={};p(Ln,{default:()=>Rn});var Rn,Id=f({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){Rn={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),In={};p(In,{default:()=>Un});var Un,Ud=f({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){Un={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Wn={};p(Wn,{default:()=>Vn});var Vn,Wd=f({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){Vn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),qn={};p(qn,{default:()=>Hn});var Hn,Vd=f({"node_modules/@webwriter/widget/messages/settings/sv.js"(){Hn={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),Gn={};p(Gn,{default:()=>Kn});var Kn,qd=f({"node_modules/@webwriter/widget/messages/settings/sw.js"(){Kn={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),Jn={};p(Jn,{default:()=>Zn});var Zn,Hd=f({"node_modules/@webwriter/widget/messages/settings/ta.js"(){Zn={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),Xn={};p(Xn,{default:()=>Qn});var Qn,Gd=f({"node_modules/@webwriter/widget/messages/settings/te.js"(){Qn={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),Yn={};p(Yn,{default:()=>ta});var ta,Kd=f({"node_modules/@webwriter/widget/messages/settings/tg.js"(){ta={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),ea={};p(ea,{default:()=>ra});var ra,Jd=f({"node_modules/@webwriter/widget/messages/settings/th.js"(){ra={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),ia={};p(ia,{default:()=>sa});var sa,Zd=f({"node_modules/@webwriter/widget/messages/settings/ti.js"(){sa={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),na={};p(na,{default:()=>aa});var aa,Xd=f({"node_modules/@webwriter/widget/messages/settings/tk.js"(){aa={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),oa={};p(oa,{default:()=>ua});var ua,Qd=f({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){ua={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),la={};p(la,{default:()=>da});var da,Yd=f({"node_modules/@webwriter/widget/messages/settings/tr.js"(){da={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),ca={};p(ca,{default:()=>ha});var ha,tc=f({"node_modules/@webwriter/widget/messages/settings/uk.js"(){ha={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),pa={};p(pa,{default:()=>fa});var fa,ec=f({"node_modules/@webwriter/widget/messages/settings/ur.js"(){fa={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),va={};p(va,{default:()=>ga});var ga,rc=f({"node_modules/@webwriter/widget/messages/settings/uz.js"(){ga={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),ma={};p(ma,{default:()=>ba});var ba,ic=f({"node_modules/@webwriter/widget/messages/settings/vi.js"(){ba={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),wa={};p(wa,{default:()=>ya});var ya,sc=f({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){ya={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),_a={};p(_a,{default:()=>Ca});var Ca,nc=f({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){Ca={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),Ea={};p(Ea,{default:()=>Aa});var Aa,ac=f({"node_modules/@webwriter/widget/messages/settings/zh.js"(){Aa={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),xa={};p(xa,{default:()=>$a});var $a,oc=f({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){$a={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Da={};p(Da,{default:()=>ka});var ka,uc=f({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){ka={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Ft=globalThis,fe=Ft.ShadowRoot&&(Ft.ShadyCSS===void 0||Ft.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ve=Symbol(),Ba=new WeakMap,Sa=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==ve)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(fe&&t===void 0){const r=e!==void 0&&e.length===1;r&&(t=Ba.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&Ba.set(e,t))}return t}toString(){return this.cssText}},lc=t=>new Sa(typeof t=="string"?t:t+"",void 0,ve),I=(t,...e)=>{const r=t.length===1?t[0]:e.reduce((i,s,n)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[n+1],t[0]);return new Sa(r,t,ve)},Oa=(t,e)=>{if(fe)t.adoptedStyleSheets=e.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of e){const i=document.createElement("style"),s=Ft.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=r.cssText,t.appendChild(i)}},ja=fe?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let r="";for(const i of e.cssRules)r+=i.cssText;return lc(r)})(t):t,{is:dc,defineProperty:cc,getOwnPropertyDescriptor:hc,getOwnPropertyNames:pc,getOwnPropertySymbols:fc,getPrototypeOf:vc}=Object,Nt=globalThis,Pa=Nt.trustedTypes,gc=Pa?Pa.emptyScript:"",mc=Nt.reactiveElementPolyfillSupport,mt=(t,e)=>t,Tt={toAttribute(t,e){switch(e){case Boolean:t=t?gc:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let r=t;switch(e){case Boolean:r=t!==null;break;case Number:r=t===null?null:Number(t);break;case Object:case Array:try{r=JSON.parse(t)}catch{r=null}}return r}},ge=(t,e)=>!dc(t,e),Fa={attribute:!0,type:String,converter:Tt,reflect:!1,useDefault:!1,hasChanged:ge};Symbol.metadata??=Symbol("metadata"),Nt.litPropertyMetadata??=new WeakMap;var ut=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Fa){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const r=Symbol(),i=this.getPropertyDescriptor(t,r,e);i!==void 0&&cc(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){const{get:i,set:s}=hc(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:i,set(n){const a=i?.call(this);s?.call(this,n),this.requestUpdate(t,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Fa}static _$Ei(){if(this.hasOwnProperty(mt("elementProperties")))return;const t=vc(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(mt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(mt("properties"))){const e=this.properties,r=[...pc(e),...fc(e)];for(const i of r)this.createProperty(i,e[i])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(const[e,r]of this.elementProperties){const i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const r=new Set(t.flat(1/0).reverse());for(const i of r)e.unshift(ja(i))}else t!==void 0&&e.push(ja(t));return e}static _$Eu(t,e){const r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Oa(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){const r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){const s=(r.converter?.toAttribute!==void 0?r.converter:Tt).toAttribute(e,r.type);this._$Em=t,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(t,e){const r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const s=r.getPropertyOptions(i),n=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Tt;this._$Em=i;const a=n.fromAttribute(e,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,r,i=!1,s){if(t!==void 0){const n=this.constructor;if(i===!1&&(s=this[t]),r??=n.getPropertyOptions(t),!((r.hasChanged??ge)(s,e)||r.useDefault&&r.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:s},n){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),s!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[i,s]of r){const{wrapped:n}=s,a=this[i];n!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};ut.elementStyles=[],ut.shadowRootOptions={mode:"open"},ut[mt("elementProperties")]=new Map,ut[mt("finalized")]=new Map,mc?.({ReactiveElement:ut}),(Nt.reactiveElementVersions??=[]).push("2.1.2");var me=globalThis,Na=t=>t,Mt=me.trustedTypes,Ta=Mt?Mt.createPolicy("lit-html",{createHTML:t=>t}):void 0,be="$lit$",V=`lit$${Math.random().toFixed(9).slice(2)}$`,we="?"+V,bc=`<${we}>`,X=document,bt=()=>X.createComment(""),wt=t=>t===null||typeof t!="object"&&typeof t!="function",ye=Array.isArray,Ma=t=>ye(t)||typeof t?.[Symbol.iterator]=="function",_e=`[ 	
\f\r]`,yt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,za=/-->/g,La=/>/g,Q=RegExp(`>|${_e}(?:([^\\s"'>=/]+)(${_e}*=${_e}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ra=/'/g,Ia=/"/g,Ua=/^(?:script|style|textarea|title)$/i,Ce=t=>(e,...r)=>({_$litType$:t,strings:e,values:r}),m=Ce(1),Wa=Ce(2),wc=Ce(3),M=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Va=new WeakMap,Y=X.createTreeWalker(X,129);function qa(t,e){if(!ye(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ta!==void 0?Ta.createHTML(e):e}var Ha=(t,e)=>{const r=t.length-1,i=[];let s,n=e===2?"<svg>":e===3?"<math>":"",a=yt;for(let o=0;o<r;o++){const u=t[o];let d,v,l=-1,h=0;for(;h<u.length&&(a.lastIndex=h,v=a.exec(u),v!==null);)h=a.lastIndex,a===yt?v[1]==="!--"?a=za:v[1]!==void 0?a=La:v[2]!==void 0?(Ua.test(v[2])&&(s=RegExp("</"+v[2],"g")),a=Q):v[3]!==void 0&&(a=Q):a===Q?v[0]===">"?(a=s??yt,l=-1):v[1]===void 0?l=-2:(l=a.lastIndex-v[2].length,d=v[1],a=v[3]===void 0?Q:v[3]==='"'?Ia:Ra):a===Ia||a===Ra?a=Q:a===za||a===La?a=yt:(a=Q,s=void 0);const c=a===Q&&t[o+1].startsWith("/>")?" ":"";n+=a===yt?u+bc:l>=0?(i.push(d),u.slice(0,l)+be+u.slice(l)+V+c):u+V+(l===-2?o:c)}return[qa(t,n+(t[r]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},Ee=class el{constructor({strings:e,_$litType$:r},i){let s;this.parts=[];let n=0,a=0;const o=e.length-1,u=this.parts,[d,v]=Ha(e,r);if(this.el=el.createElement(d,i),Y.currentNode=this.el.content,r===2||r===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(s=Y.nextNode())!==null&&u.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(const l of s.getAttributeNames())if(l.endsWith(be)){const h=v[a++],c=s.getAttribute(l).split(V),g=/([.?@])?(.*)/.exec(h);u.push({type:1,index:n,name:g[2],strings:c,ctor:g[1]==="."?Ka:g[1]==="?"?Ja:g[1]==="@"?Za:_t}),s.removeAttribute(l)}else l.startsWith(V)&&(u.push({type:6,index:n}),s.removeAttribute(l));if(Ua.test(s.tagName)){const l=s.textContent.split(V),h=l.length-1;if(h>0){s.textContent=Mt?Mt.emptyScript:"";for(let c=0;c<h;c++)s.append(l[c],bt()),Y.nextNode(),u.push({type:2,index:++n});s.append(l[h],bt())}}}else if(s.nodeType===8)if(s.data===we)u.push({type:2,index:n});else{let l=-1;for(;(l=s.data.indexOf(V,l+1))!==-1;)u.push({type:7,index:n}),l+=V.length-1}n++}}static createElement(e,r){const i=X.createElement("template");return i.innerHTML=e,i}};function tt(t,e,r=t,i){if(e===M)return e;let s=i!==void 0?r._$Co?.[i]:r._$Cl;const n=wt(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(t),s._$AT(t,r,i)),i!==void 0?(r._$Co??=[])[i]=s:r._$Cl=s),s!==void 0&&(e=tt(t,s._$AS(t,e.values),s,i)),e}var Ga=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??X).importNode(e,!0);Y.currentNode=i;let s=Y.nextNode(),n=0,a=0,o=r[0];for(;o!==void 0;){if(n===o.index){let u;o.type===2?u=new zt(s,s.nextSibling,this,t):o.type===1?u=new o.ctor(s,o.name,o.strings,this,t):o.type===6&&(u=new Xa(s,this,t)),this._$AV.push(u),o=r[++a]}n!==o?.index&&(s=Y.nextNode(),n++)}return Y.currentNode=X,i}p(t){let e=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}},zt=class rl{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,r,i,s){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=r,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&e?.nodeType===11&&(e=r.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,r=this){e=tt(this,e,r),wt(e)?e===b||e==null||e===""?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==M&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ma(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==b&&wt(this._$AH)?this._$AA.nextSibling.data=e:this.T(X.createTextNode(e)),this._$AH=e}$(e){const{values:r,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Ee.createElement(qa(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(r);else{const n=new Ga(s,this),a=n.u(this.options);n.p(r),this.T(a),this._$AH=n}}_$AC(e){let r=Va.get(e.strings);return r===void 0&&Va.set(e.strings,r=new Ee(e)),r}k(e){ye(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let i,s=0;for(const n of e)s===r.length?r.push(i=new rl(this.O(bt()),this.O(bt()),this,this.options)):i=r[s],i._$AI(n),s++;s<r.length&&(this._$AR(i&&i._$AB.nextSibling,s),r.length=s)}_$AR(e=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);e!==this._$AB;){const i=Na(e).nextSibling;Na(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},_t=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,s){this.type=1,this._$AH=b,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=b}_$AI(t,e=this,r,i){const s=this.strings;let n=!1;if(s===void 0)t=tt(this,t,e,0),n=!wt(t)||t!==this._$AH&&t!==M,n&&(this._$AH=t);else{const a=t;let o,u;for(t=s[0],o=0;o<s.length-1;o++)u=tt(this,a[r+o],e,o),u===M&&(u=this._$AH[o]),n||=!wt(u)||u!==this._$AH[o],u===b?t=b:t!==b&&(t+=(u??"")+s[o+1]),this._$AH[o]=u}n&&!i&&this.j(t)}j(t){t===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ka=class extends _t{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===b?void 0:t}},Ja=class extends _t{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==b)}},Za=class extends _t{constructor(t,e,r,i,s){super(t,e,r,i,s),this.type=5}_$AI(t,e=this){if((t=tt(this,t,e,0)??b)===M)return;const r=this._$AH,i=t===b&&r!==b||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,s=t!==b&&(r===b||i);i&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Xa=class{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){tt(this,t)}},yc={M:be,P:V,A:we,C:1,L:Ha,R:Ga,D:Ma,V:tt,I:zt,H:_t,N:Ja,U:Za,B:Ka,F:Xa},_c=me.litHtmlPolyfillSupport;_c?.(Ee,zt),(me.litHtmlVersions??=[]).push("3.3.3");var Cc=(t,e,r)=>{const i=r?.renderBefore??e;let s=i._$litPart$;if(s===void 0){const n=r?.renderBefore??null;i._$litPart$=s=new zt(e.insertBefore(bt(),n),n,void 0,r??{})}return s._$AI(t),s},Ae=globalThis,et=class extends ut{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Cc(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return M}};et._$litElement$=!0,et.finalized=!0,Ae.litElementHydrateSupport?.({LitElement:et});var Ec=Ae.litElementPolyfillSupport;Ec?.({LitElement:et}),(Ae.litElementVersions??=[]).push("4.2.2");function Qa(t,e){return Object.is(t,e)}var B=null,Ct=!1,Lt=1,Rt=Symbol("SIGNAL");function lt(t){const e=B;return B=t,e}function Ac(){return B}function xc(){return Ct}var xe={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function It(t){if(Ct)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(B===null)return;B.consumerOnSignalRead(t);const e=B.nextProducerIndex++;if(dt(B),e<B.producerNode.length&&B.producerNode[e]!==t&&$e(B)){const r=B.producerNode[e];Ut(r,B.producerIndexOfThis[e])}B.producerNode[e]!==t&&(B.producerNode[e]=t,B.producerIndexOfThis[e]=$e(B)?eo(t,B,e):0),B.producerLastReadVersion[e]=t.version}function $c(){Lt++}function Ya(t){if(!(!t.dirty&&t.lastCleanEpoch===Lt)){if(!t.producerMustRecompute(t)&&!Oc(t)){t.dirty=!1,t.lastCleanEpoch=Lt;return}t.producerRecomputeValue(t),t.dirty=!1,t.lastCleanEpoch=Lt}}function to(t){if(t.liveConsumerNode===void 0)return;const e=Ct;Ct=!0;try{for(const r of t.liveConsumerNode)r.dirty||kc(r)}finally{Ct=e}}function Dc(){return B?.consumerAllowSignalWrites!==!1}function kc(t){t.dirty=!0,to(t),t.consumerMarkedDirty?.call(t.wrapper??t)}function Bc(t){return t&&(t.nextProducerIndex=0),lt(t)}function Sc(t,e){if(lt(e),!(!t||t.producerNode===void 0||t.producerIndexOfThis===void 0||t.producerLastReadVersion===void 0)){if($e(t))for(let r=t.nextProducerIndex;r<t.producerNode.length;r++)Ut(t.producerNode[r],t.producerIndexOfThis[r]);for(;t.producerNode.length>t.nextProducerIndex;)t.producerNode.pop(),t.producerLastReadVersion.pop(),t.producerIndexOfThis.pop()}}function Oc(t){dt(t);for(let e=0;e<t.producerNode.length;e++){const r=t.producerNode[e],i=t.producerLastReadVersion[e];if(i!==r.version||(Ya(r),i!==r.version))return!0}return!1}function eo(t,e,r){if(De(t),dt(t),t.liveConsumerNode.length===0){t.watched?.call(t.wrapper);for(let i=0;i<t.producerNode.length;i++)t.producerIndexOfThis[i]=eo(t.producerNode[i],t,i)}return t.liveConsumerIndexOfThis.push(r),t.liveConsumerNode.push(e)-1}function Ut(t,e){if(De(t),dt(t),typeof ngDevMode<"u"&&ngDevMode&&e>=t.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${e} is out of bounds of ${t.liveConsumerNode.length} consumers)`);if(t.liveConsumerNode.length===1){t.unwatched?.call(t.wrapper);for(let i=0;i<t.producerNode.length;i++)Ut(t.producerNode[i],t.producerIndexOfThis[i])}const r=t.liveConsumerNode.length-1;if(t.liveConsumerNode[e]=t.liveConsumerNode[r],t.liveConsumerIndexOfThis[e]=t.liveConsumerIndexOfThis[r],t.liveConsumerNode.length--,t.liveConsumerIndexOfThis.length--,e<t.liveConsumerNode.length){const i=t.liveConsumerIndexOfThis[e],s=t.liveConsumerNode[e];dt(s),s.producerIndexOfThis[i]=e}}function $e(t){return t.consumerIsAlwaysLive||(t?.liveConsumerNode?.length??0)>0}function dt(t){t.producerNode??=[],t.producerIndexOfThis??=[],t.producerLastReadVersion??=[]}function De(t){t.liveConsumerNode??=[],t.liveConsumerIndexOfThis??=[]}function ro(t){if(Ya(t),It(t),t.value===Se)throw t.error;return t.value}function jc(t){const e=Object.create(Pc);e.computation=t;const r=()=>ro(e);return r[Rt]=e,r}var ke=Symbol("UNSET"),Be=Symbol("COMPUTING"),Se=Symbol("ERRORED"),Pc={...xe,value:ke,dirty:!0,error:null,equal:Qa,producerMustRecompute(t){return t.value===ke||t.value===Be},producerRecomputeValue(t){if(t.value===Be)throw new Error("Detected cycle in computations.");const e=t.value;t.value=Be;const r=Bc(t);let i,s=!1;try{i=t.computation.call(t.wrapper),s=e!==ke&&e!==Se&&t.equal.call(t.wrapper,e,i)}catch(n){i=Se,t.error=n}finally{Sc(t,r)}if(s){t.value=e;return}t.value=i,t.version++}};function Fc(){throw new Error}var Nc=Fc;function Tc(){Nc()}function Mc(t){const e=Object.create(Rc);e.value=t;const r=()=>(It(e),e.value);return r[Rt]=e,r}function zc(){return It(this),this.value}function Lc(t,e){Dc()||Tc(),t.equal.call(t.wrapper,t.value,e)||(t.value=e,Ic(t))}var Rc={...xe,equal:Qa,value:void 0};function Ic(t){t.version++,$c(),to(t)}var j=Symbol("node"),k;(t=>{class e{[j];#t(){}static{t.isState=s=>typeof s=="object"&&#t in s}constructor(s,n={}){const o=Mc(s)[Rt];if(this[j]=o,o.wrapper=this,n){const u=n.equals;u&&(o.equal=u),o.watched=n[t.subtle.watched],o.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return zc.call(this[j])}set(s){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(xc())throw new Error("Writes to signals not permitted during Watcher callback");const n=this[j];Lc(n,s)}}t.State=e;class r{[j];#t(){}static{t.isComputed=s=>typeof s=="object"&&#t in s}constructor(s,n){const o=jc(s)[Rt];if(o.consumerAllowSignalWrites=!0,this[j]=o,o.wrapper=this,n){const u=n.equals;u&&(o.equal=u),o.watched=n[t.subtle.watched],o.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return ro(this[j])}}t.Computed=r,(i=>{function s(l){let h,c=null;try{c=lt(null),h=l()}finally{lt(c)}return h}i.untrack=s;function n(l){if(!(0,t.isComputed)(l)&&!(0,t.isWatcher)(l))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return l[j].producerNode?.map(h=>h.wrapper)??[]}i.introspectSources=n;function a(l){if(!(0,t.isComputed)(l)&&!(0,t.isState)(l))throw new TypeError("Called introspectSinks without a Signal argument");return l[j].liveConsumerNode?.map(h=>h.wrapper)??[]}i.introspectSinks=a;function o(l){if(!(0,t.isComputed)(l)&&!(0,t.isState)(l))throw new TypeError("Called hasSinks without a Signal argument");const h=l[j].liveConsumerNode;return h?h.length>0:!1}i.hasSinks=o;function u(l){if(!(0,t.isComputed)(l)&&!(0,t.isWatcher)(l))throw new TypeError("Called hasSources without a Computed or Watcher argument");const h=l[j].producerNode;return h?h.length>0:!1}i.hasSources=u;class d{[j];#t(){}static{t.isWatcher=h=>#t in h}constructor(h){let c=Object.create(xe);c.wrapper=this,c.consumerMarkedDirty=h,c.consumerIsAlwaysLive=!0,c.consumerAllowSignalWrites=!1,c.producerNode=[],this[j]=c}#e(h){for(const c of h)if(!(0,t.isComputed)(c)&&!(0,t.isState)(c))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...h){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(h);const c=this[j];c.dirty=!1;const g=lt(c);for(const y of h)It(y[j]);lt(g)}unwatch(...h){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(h);const c=this[j];dt(c);for(let g=c.producerNode.length-1;g>=0;g--)if(h.includes(c.producerNode[g].wrapper)){Ut(c.producerNode[g],c.producerIndexOfThis[g]);const y=c.producerNode.length-1;if(c.producerNode[g]=c.producerNode[y],c.producerIndexOfThis[g]=c.producerIndexOfThis[y],c.producerNode.length--,c.producerIndexOfThis.length--,c.nextProducerIndex--,g<c.producerNode.length){const E=c.producerIndexOfThis[g],_=c.producerNode[g];De(_),_.liveConsumerIndexOfThis[E]=g}}}getPending(){if(!(0,t.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[j].producerNode.filter(c=>c.dirty).map(c=>c.wrapper)}}i.Watcher=d;function v(){return Ac()?.wrapper}i.currentComputed=v,i.watched=Symbol("watched"),i.unwatched=Symbol("unwatched")})(t.subtle||(t.subtle={}))})(k||(k={}));var Oe=!1,io=new k.subtle.Watcher(()=>{Oe||(Oe=!0,queueMicrotask(()=>{Oe=!1;for(const t of io.getPending())t.get();io.watch()}))}),Uc=Symbol("SignalWatcherBrand"),Wc=new FinalizationRegistry(t=>{t.unwatch(...k.subtle.introspectSources(t))}),so=new WeakMap;function Vc(t){return t[Uc]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),t):class extends t{constructor(){super(...arguments),this._$St=new Map,this._$So=new k.State(0),this._$Si=!1}_$Sl(){var e,r;const i=[],s=[];this._$St.forEach((a,o)=>{(a?.beforeUpdate?i:s).push(o)});const n=(e=this.h)===null||e===void 0?void 0:e.getPending().filter(a=>a!==this._$Su&&!this._$St.has(a));i.forEach(a=>a.get()),(r=this._$Su)===null||r===void 0||r.get(),n.forEach(a=>a.get()),s.forEach(a=>a.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new k.Computed(()=>{this._$So.get(),super.performUpdate()});const e=this.h=new k.subtle.Watcher(function(){const r=so.get(this);r!==void 0&&(r._$Si===!1&&(new Set(this.getPending()).has(r._$Su)?r.requestUpdate():r._$Sv()),this.watch())});so.set(e,this),Wc.register(this,e),e.watch(this._$Su),e.watch(...Array.from(this._$St).map(([r])=>r))}_$Sp(){if(this.h===void 0)return;let e=!1;this.h.unwatch(...k.subtle.introspectSources(this.h).filter(r=>{var i;const s=((i=this._$St.get(r))===null||i===void 0?void 0:i.manualDispose)!==!0;return s&&this._$St.delete(r),e||(e=!s),s})),e||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(e,r){var i;this._$S_();const s=new k.Computed(()=>{e()});return this.h.watch(s),this._$St.set(s,r),(i=r?.beforeUpdate)!==null&&i!==void 0&&i?k.subtle.untrack(()=>s.get()):this.updateComplete.then(()=>k.subtle.untrack(()=>s.get())),()=>{this._$St.delete(s),this.h.unwatch(s),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var q={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Wt=t=>(...e)=>({_$litDirective$:t,values:e}),Vt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,r){this._$Ct=t,this._$AM=e,this._$Ci=r}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},{I:qc}=yc,no=t=>t,Hc=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e,ao=t=>t.strings===void 0,oo=()=>document.createComment(""),Et=(t,e,r)=>{const i=t._$AA.parentNode,s=e===void 0?t._$AB:e._$AA;if(r===void 0){const n=i.insertBefore(oo(),s),a=i.insertBefore(oo(),s);r=new qc(n,a,t,t.options)}else{const n=r._$AB.nextSibling,a=r._$AM,o=a!==t;if(o){let u;r._$AQ?.(t),r._$AM=t,r._$AP!==void 0&&(u=t._$AU)!==a._$AU&&r._$AP(u)}if(n!==s||o){let u=r._$AA;for(;u!==n;){const d=no(u).nextSibling;no(i).insertBefore(u,s),u=d}}}return r},rt=(t,e,r=t)=>(t._$AI(e,r),t),Gc={},uo=(t,e=Gc)=>t._$AH=e,Kc=t=>t._$AH,je=t=>{t._$AR(),t._$AA.remove()},At=(t,e)=>{const r=t._$AN;if(r===void 0)return!1;for(const i of r)i._$AO?.(e,!1),At(i,e);return!0},qt=t=>{let e,r;do{if((e=t._$AM)===void 0)break;r=e._$AN,r.delete(t),t=e}while(r?.size===0)},lo=t=>{for(let e;e=t._$AM;t=e){let r=e._$AN;if(r===void 0)e._$AN=r=new Set;else if(r.has(t))break;r.add(t),Xc(e)}};function Jc(t){this._$AN!==void 0?(qt(this),this._$AM=t,lo(this)):this._$AM=t}function Zc(t,e=!1,r=0){const i=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(e)if(Array.isArray(i))for(let n=r;n<i.length;n++)At(i[n],!1),qt(i[n]);else i!=null&&(At(i,!1),qt(i));else At(this,t)}var Xc=t=>{t.type==q.CHILD&&(t._$AP??=Zc,t._$AQ??=Jc)},Qc=class extends Vt{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,r){super._$AT(t,e,r),lo(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(At(this,t),qt(this))}setValue(t){if(ao(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}},Pe=!1,Fe=new k.subtle.Watcher(async()=>{Pe||(Pe=!0,queueMicrotask(()=>{Pe=!1;for(const t of Fe.getPending())t.get();Fe.watch()}))}),Yc=class extends Qc{_$S_(){var t,e;this._$Sm===void 0&&(this._$Sj=new k.Computed(()=>{var r;const i=(r=this._$SW)===null||r===void 0?void 0:r.get();return this.setValue(i),i}),this._$Sm=(e=(t=this._$Sk)===null||t===void 0?void 0:t.h)!==null&&e!==void 0?e:Fe,this._$Sm.watch(this._$Sj),k.subtle.untrack(()=>{var r;return(r=this._$Sj)===null||r===void 0?void 0:r.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(t){return k.subtle.untrack(()=>t.get())}update(t,[e]){var r,i;return(r=this._$Sk)!==null&&r!==void 0||(this._$Sk=(i=t.options)===null||i===void 0?void 0:i.host),e!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=e,this._$S_(),k.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},t0=Wt(Yc),co=t=>(e,...r)=>t(e,...r.map(i=>i instanceof k.State||i instanceof k.Computed?t0(i):i)),dp=co(m),cp=co(Wa),hp=k.State,pp=k.Computed;function ho(t,e){return new Promise(r=>{let i=!1;const s=a=>{i||(i=!0,r(a))},n=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:e?.media,accept:e?.accept,resolve:s}});t.dispatchEvent(n),n.defaultPrevented||s(null)})}var Ht=t=>typeof t=="number"&&Number.isFinite(t),Gt=t=>typeof t=="string",po=t=>typeof t=="boolean",fo=t=>Array.isArray(t)&&t.every(Ht),vo=t=>{if(!t||typeof t!="object")return!1;const{columns:e,rows:r}=t;return Array.isArray(e)&&e.every(Gt)&&Array.isArray(r)&&r.every(i=>Array.isArray(i)&&i.every(s=>s===null||Gt(s)||Ht(s)))},go={number:Ht,string:Gt,boolean:po,series:fo,table:vo};function e0(t,e){return Object.hasOwn(go,t)&&go[t](e)}function r0(t,e){const{accepts:r}=t;return!Array.isArray(r)||!r.length?!0:typeof e=="string"&&r.includes(e)}var mo=["label","description","placeholder","confirm","disabledReason"],bo=["hidden","disabled","readOnly"],i0={hidden:!1,disabled:!0,readOnly:!0},wo=["options","children"];function Ne(t){if(!t||typeof t!="object")return!1;const e=t;return mo.some(r=>typeof e[r]=="function")||bo.some(r=>typeof e[r]=="function")||wo.some(r=>Array.isArray(e[r])&&e[r].some(Ne))}function yo(t,e){if(!Ne(e))return e;const r={...e};for(const i of mo)if(typeof r[i]=="function")try{r[i]=r[i](t)}catch{r[i]=void 0}for(const i of bo)if(typeof r[i]=="function"){let s;try{s=r[i](t)}catch{s=i0[i]}r[i]=s===void 0?void 0:!!s}for(const i of wo)Array.isArray(r[i])&&(r[i]=r[i].map(s=>yo(t,s)));return r}function _o(t){return!!t&&typeof t=="object"&&Object.values(t).some(Ne)}function Kt(t,e){return _o(e)?Object.fromEntries(Object.entries(e).map(([r,i])=>[r,yo(t,i)])):e}var s0=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Te(t){const e=t.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(e)&&!s0.has(e)}var Jt=new WeakMap,Co=["datapending","datachange","dataerror","datarelease"],Eo=["contenteditable","lang","shared","id","standalone"];function Me(t){for(let e=t;e;){const r=e.closest("[lang]");if(r)return r.getAttribute("lang")??"";const i=e.getRootNode();e=i instanceof ShadowRoot?i.host:null}return""}var n0=class{constructor(t,e={}){this.host=t,this.callbacks=e}#t;#e;#r;#n=new Set;#o;get lang(){return this.callbacks.language?.()??Me(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(t){t===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",t)}getSnapshot=()=>{const t=this.dataBlock,e=this.#o,r=Object.fromEntries((this.callbacks.attributes?.()??[]).map(n=>[n,this.host.getAttribute(n)])),i=e&&Object.keys(r).length===Object.keys(e.attributes).length&&Object.entries(r).every(([n,a])=>e.attributes[n]===a),s={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:i?e.attributes:Object.freeze(r),data:t?.textContent??null,dataType:this.#m(t),dataBlock:t,dataSlot:t?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#E(t),dataError:this.#p};return e&&Object.entries(s).every(([n,a])=>e[n]===a)?e:this.#o=Object.freeze(s)};subscribe=t=>(this.#n.add(t),()=>{this.#n.delete(t)});#i(t,e){this.callbacks.update?.(t,e),this.#n.forEach(r=>r())}attributeChanged(t,e,r){e!==r&&(t==="lang"||t==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(t)&&this.#i(t,e)):t==="shared"||t==="id"?(this.#d=null,this.host.isConnected?this.#g():this.callbacks.attributes?.().includes(t)&&this.#i(t,e)):this.#i(t,e))}contextChanged(){const t=this.lang,e=this.editable;if(t!==this.#e){const r=this.#e;this.#e=t,this.#i("lang",r)}if(e!==this.#r){const r=this.#r;this.#r=e,this.#i("editable",r)}}get dataBlock(){const t=Array.from(this.host.children).filter(e=>e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.localName==="script"&&Te(e.type)&&!e.hasAttribute("src"));return t.find(e=>this.#s(e))??t[0]??null}#s(t){return!!t&&t.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(t.type)}#a(t){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),t?.type,t?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(e=>e.nodeType===7&&e.nodeName==="ww-grouping").map(e=>e.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#m(this.dataBlock)}#m(t){return t?.type??this.host.constructor.dataType}#u;#f;#d=null;#C;#c=!1;#v;#h="local";#l=!1;#b;#p=null;get dataReady(){return this.#E(this.dataBlock)}#E(t){if(!this.host.isConnected)return!1;if(!this.#s(t))return!0;const e=this.#a(t);return t===this.#u&&this.#f===e&&(!this.#c||t===this.#d&&this.#C===e)}#y(t=this.dataBlock){return{block:t,mode:this.#h}}#g(){if(!(!this.host.isConnected||this.#l)){this.#l=!0;try{const t=this.dataBlock,e=this.#a(t);if(t!==this.#u||e!==this.#f){if(this.#u=t,this.#f=e,this.#d=null,this.#p=null,this.#c=!1,this.#h="local",this.#s(t)){const r=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,i=new r("datarequest",{bubbles:!0,cancelable:!0});t.dispatchEvent(i)||(this.#c=!0)}this.#c||this.#w("local")}else!this.#c&&this.data!==this.#v&&this.#w("local");this.#i("data")}finally{this.#l=!1}}}#w(t){this.#h=t,this.#d=this.dataBlock,this.#C=this.#a(this.#d),this.#v=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#y()),this.#i("data")}#A=t=>{const e=this.dataBlock;if(!this.host.isConnected||!e||t.target!==e||!this.#s(e))return;if(t.type==="datarelease"){this.#u=void 0,this.#g();return}const r=t.detail;this.#c=!0,this.#u=e,this.#f=this.#a(e),r?.mode?this.#h=r.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),t.type==="datachange"?this.#w(this.#h):(t.type==="datapending"?(this.#d=null,this.#p=null,this.callbacks.dataPending?.(this.#y(e))):(this.#p=new Error(r?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#y(e))),this.#i("data"))};setData(t,e,r={}){if(!Te(t))throw new TypeError(`'${t}' is not a data block type`);if(Object.keys(r).some(a=>a.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#g();const i=this.dataBlock;if(i&&this.#c&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const s=t==="application/json"?e.replace(/</g,"\\u003c"):e;if(/<\/script[\s/>]/i.test(s))throw new TypeError("Data blocks cannot contain a closing script tag");const n=i??this.host.ownerDocument.createElement("script");for(const[a,o]of Object.entries(r))n.setAttribute(a,o);n.type=t,n.textContent=s,i||this.host.append(n),this.#i("data")}connect(){const{host:t}=this;if(this.#t)return;const e=this.#t=t.ownerDocument,r=e.defaultView?.MutationObserver??MutationObserver;let i=Jt.get(e);if(!i){const n=new Set,a=new r(()=>n.forEach(o=>o.contextChanged()));a.observe(e.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),i={runtimes:n,observer:a},Jt.set(e,i)}i.runtimes.add(this),this.#e=void 0,this.contextChanged();const s=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const n of Co)s.addEventListener.call(t,n,this.#A);this.#b=new r(()=>this.#g()),this.#b.observe(t,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#u=void 0,this.#g()}disconnect(){const t=this.#t;if(!t)return;this.#t=void 0,this.#b?.disconnect(),this.#b=void 0;const e=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const i of Co)e.removeEventListener.call(this.host,i,this.#A);this.#d=null;const r=Jt.get(t);r?.runtimes.delete(this),r&&!r.runtimes.size&&(r.observer.disconnect(),Jt.delete(t))}},Ao=Wt(class extends Vt{constructor(t){if(super(t),t.type!==q.PROPERTY&&t.type!==q.ATTRIBUTE&&t.type!==q.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ao(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===M||e===b)return e;const r=t.element,i=t.name;if(t.type===q.PROPERTY){if(e===r[i])return M}else if(t.type===q.BOOLEAN_ATTRIBUTE){if(!!e===r.hasAttribute(i))return M}else if(t.type===q.ATTRIBUTE&&r.getAttribute(i)===e+"")return M;return uo(t),e}}),xo=(t,e,r)=>{const i=new Map;for(let s=e;s<=r;s++)i.set(t[s],s);return i},a0=Wt(class extends Vt{constructor(t){if(super(t),t.type!==q.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,r){let i;r===void 0?r=e:e!==void 0&&(i=e);const s=[],n=[];let a=0;for(const o of t)s[a]=i?i(o,a):a,n[a]=r(o,a),a++;return{values:n,keys:s}}render(t,e,r){return this.dt(t,e,r).values}update(t,[e,r,i]){const s=Kc(t),{values:n,keys:a}=this.dt(e,r,i);if(!Array.isArray(s))return this.ut=a,n;const o=this.ut??=[],u=[];let d,v,l=0,h=s.length-1,c=0,g=n.length-1;for(;l<=h&&c<=g;)if(s[l]===null)l++;else if(s[h]===null)h--;else if(o[l]===a[c])u[c]=rt(s[l],n[c]),l++,c++;else if(o[h]===a[g])u[g]=rt(s[h],n[g]),h--,g--;else if(o[l]===a[g])u[g]=rt(s[l],n[g]),Et(t,u[g+1],s[l]),l++,g--;else if(o[h]===a[c])u[c]=rt(s[h],n[c]),Et(t,s[l],s[h]),h--,c++;else if(d===void 0&&(d=xo(a,c,g),v=xo(o,l,h)),d.has(o[l]))if(d.has(o[h])){const y=v.get(a[c]),E=y!==void 0?s[y]:null;if(E===null){const _=Et(t,s[l]);rt(_,n[c]),u[c]=_}else u[c]=rt(E,n[c]),Et(t,s[l],E),s[y]=null;c++}else je(s[h]),h--;else je(s[l]),l++;for(;c<=g;){const y=Et(t,u[g+1]);rt(y,n[c]),u[c++]=y}for(;l<=h;){const y=s[l++];y!==null&&je(y)}return this.ut=a,uo(t,u),M}}),$o={};p($o,{compatibleControl:()=>Po,formatWidgetDuration:()=>ko,isRecord:()=>F,isWidgetFileFormat:()=>d0,localizedText:()=>No,matchesWidgetFileFormat:()=>c0,parseWidgetDuration:()=>Bo,readWidgetOption:()=>m0,validWidgetOptionValue:()=>b0,widgetActionRows:()=>y0,widgetActionState:()=>f0,widgetConversionMethod:()=>_0,widgetDeclarations:()=>g0,widgetOptionAttribute:()=>Oo,widgetOptionAttributeValue:()=>v0,widgetOptionControls:()=>o0,widgetOptionDeclaration:()=>To,widgetOptionGroupState:()=>h0,widgetOptionState:()=>Fo,widgetOptionType:()=>So,widgetOptionTypes:()=>Do,widgetOptionValue:()=>pt,widgetReferenceOption:()=>w0,widgetTreeLeaves:()=>Zt});var Do=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],o0=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],u0=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,l0=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function d0(t){return typeof t=="string"&&(u0.test(t)||l0.test(t))}function c0(t,e){const r=e.toLowerCase();return r.startsWith(".")?t.name.toLowerCase().endsWith(r):t.type.split(";",1)[0].trim().toLowerCase()===r}function ko(t){if(!Number.isFinite(t)||t<0)return"";const[e,r=""]=t.toFixed(9).split("."),i=Number(e),s=Math.floor(i/3600),n=Math.floor(i/60)%60,a=r.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:n}:${String(i%60).padStart(2,"0")}${a?`.${a}`:""}`}function Bo(t){const e=t.trim().split(":");if(e.length>3||!e.every((s,n)=>(n===e.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(s)))return;const r=e.map(Number);if(r.slice(1).some(s=>s>=60))return;const i=r.reduce((s,n)=>s*60+n,0);return Number.isFinite(i)?i:void 0}var F=t=>!!t&&typeof t=="object"&&!Array.isArray(t),ct=t=>typeof t=="number"&&Number.isFinite(t)?t:void 0,ht=t=>typeof t=="string"?t:void 0,P=(t,e)=>{if(typeof t=="string")return t;if(!F(t))return;const r=Object.entries(t).filter(i=>typeof i[1]=="string");return No(Object.fromEntries(r),e)},ze=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,e=>e.toUpperCase());function So(t){return t===Boolean?"boolean":t===Number?"number":t===Array?"array":t===Object?"object":t===String||t===void 0?"string":Do.includes(t)?t:"string"}function Oo(t,e){return e.attribute===!1?null:typeof e.attribute=="string"?e.attribute:t.toLowerCase()}function pt(t,e=0){return t==null||e>8?null:typeof t=="string"||typeof t=="boolean"?t:typeof t=="number"?Number.isFinite(t)?t:null:Array.isArray(t)?t.slice(0,1e3).map(r=>pt(r,e+1)):F(t)&&Object.getPrototypeOf(t)===Object.prototype||F(t)&&Object.getPrototypeOf(t)===null?Object.fromEntries(Object.entries(t).slice(0,1e3).map(([r,i])=>[r,pt(i,e+1)])):null}var jo=(t,e)=>({...t.hidden===!0?{hidden:!0}:{},...t.disabled===!0?{disabled:!0}:{},...P(t.disabledReason,e)?{disabledReason:P(t.disabledReason,e)}:{}});function h0(t,e,r){const i=F(e)?e:{};return{name:t,label:P(i.label,r)??ze(t),...P(i.description,r)?{description:P(i.description,r)}:{},...i.collapsible===!0?{collapsible:!0}:{},...i.collapsed===!0?{collapsed:!0}:{},...i.advanced===!0?{advanced:!0}:{}}}var Po=(t,e,r)=>t==="boolean"?e==="checkbox"||e==="switch":t==="string"?e==="language":t==="number"?e==="input"||e==="range"||e==="duration":t==="select"?e==="select"||r===!0&&e==="tree"||!r&&(e==="radio"||e==="segmented"):!1;function p0(t,e){const r=new Set;let i=1e3;const s=(n,a=0)=>a>8?[]:n.slice(0,Math.max(0,i)).flatMap(o=>{if(i--<=0||!F(o))return[];const u=P(o.label,e)??ht(o.value)??"Group",d=P(o.description,e),v={label:u,...d?{description:d}:{}};if(Array.isArray(o.children)){const l=s(o.children,a+1);return l.length?[{...v,children:l}]:[]}return typeof o.value!="string"||r.has(o.value)?[]:(r.add(o.value),[{...v,value:o.value}])});return s(t)}function Zt(t){return t.flatMap(e=>e.children?Zt(e.children):typeof e.value=="string"?[{value:e.value,label:e.label,...e.description?{description:e.description}:{}}]:[])}function Fo(t,e,r,i){const s=F(e)?e:{},n=So(s.type),a=n==="select"&&s.multiple===!0&&s.control==="tree"?p0(Array.isArray(s.options)?s.options:[],i):void 0,o=a?Zt(a):Array.isArray(s.options)?s.options.flatMap(d=>F(d)&&typeof d.value=="string"?[{value:d.value,label:P(d.label,i)??d.value,...P(d.description,i)?{description:P(d.description,i)}:{}}]:[]):void 0,u={...jo(s,i),name:t,type:n,label:P(s.label,i)??ze(t),attribute:Oo(t,s),value:pt(r),...n==="boolean"&&s.attribute!==!1&&s.inverted===!0?{inverted:!0}:{},description:P(s.description,i),placeholder:P(s.placeholder,i),multiline:s.multiline===!0||void 0,min:ct(s.min),max:ct(s.max),step:ct(s.step),pattern:ht(s.pattern),minlength:ct(s.minlength),maxlength:ct(s.maxlength),swatches:Array.isArray(s.swatches)?s.swatches.filter(d=>typeof d=="string"):void 0,media:n==="media"&&(s.media==="image"||s.media==="audio"||s.media==="video")?s.media:void 0,accept:n==="media"?ht(s.accept):void 0,multiple:s.multiple===!0||void 0,choices:o,tree:a,selector:n==="reference"?ht(s.selector):void 0,excludeSelf:n==="reference"&&typeof s.excludeSelf=="boolean"?s.excludeSelf:void 0,group:ht(s.group),control:Po(n,s.control,s.multiple)?s.control:void 0,unit:ht(s.unit),steps:n==="number"&&Array.isArray(s.steps)?[...new Set(s.steps.filter(d=>ct(d)!==void 0))].sort((d,v)=>d-v):void 0,readOnly:s.readOnly===!0||void 0};return Object.fromEntries(Object.entries(u).filter(([,d])=>d!==void 0))}function f0(t,e,r){const i=F(e)?e:{},s=P(i.description,r);return{name:t,label:P(i.label,r)??ze(t),...s?{description:s}:{},...jo(i,r),...typeof i.group=="string"?{group:i.group}:{},...typeof i.buttonGroup=="string"?{buttonGroup:i.buttonGroup}:{},...typeof i.icon=="string"?{icon:i.icon}:{},...i.intent==="default"||i.intent==="danger"?{intent:i.intent}:{},...P(i.confirm,r)?{confirm:P(i.confirm,r)}:{},...F(i.input)&&i.input.type==="file"?{input:{type:"file",...typeof i.input.accept=="string"?{accept:i.input.accept}:{},...i.input.multiple===!0?{multiple:!0}:{}}}:{}}}function v0(t,e,r=!1,i=!1){return t==="boolean"?e===!i?"":null:e===null||e===""?null:t==="object"||t==="array"||t==="select"&&r?JSON.stringify(e):String(e)}function No(t,e){if(typeof t=="string")return t;if(!t)return;const r=e.toLowerCase(),i=Object.keys(t).find(a=>a.toLowerCase()===r),s=r.split("-")[0],n=Object.keys(t).find(a=>a.toLowerCase()===s);return i&&t[i]||n&&t[n]||t._}function g0(t,e){const r=i=>{try{const s=t[i],n=F(s)?s:t.constructor[i];return F(n)?i==="convertFrom"||i==="convertTo"?n:Kt(t,n)??{}:{}}catch{return{}}};return e==="options"?{...r("dynamicOptions"),...r(e)}:r(e)}function To(t,e,r){if(!F(r)||typeof r.attribute=="string"||r.attribute===!1)return r;let i;try{i=t.constructor.elementProperties}catch{return r}const s=i instanceof Map?i.get(e):void 0;return F(s)?typeof s.attribute=="string"||s.attribute===!1?{...r,attribute:s.attribute}:s.state===!0?{...r,attribute:!1}:r:r}function m0(t,e,r,i){const s=To(t,e,r);let n=null;try{n=t[e]}catch{}const a=Fo(e,s,n,i);if(a.inverted&&a.attribute!==null)return{...a,value:!t.hasAttribute(a.attribute)};if(n!==void 0||a.attribute===null)return a;const o=t.getAttribute(a.attribute),u=a.type==="boolean"?o!==null:a.type==="number"&&o!==null?Number(o):o;return{...a,value:pt(u)}}function b0(t,e,r){if(e===null||e==="")return!0;if(t.type==="boolean")return typeof e=="boolean";if(t.type==="number")return typeof e=="number"&&Number.isFinite(e)&&(t.control!=="duration"||e>=0)&&(t.min===void 0||e>=t.min)&&(t.max===void 0||e<=t.max)&&(!t.steps?.length||t.steps.includes(e))&&(t.control!=="duration"||!t.step||t.step<=0||Math.abs((e-(t.min??0))/t.step-Math.round((e-(t.min??0))/t.step))<1e-7);if(t.type==="reference")return typeof e=="string"&&!!t.choices?.some(i=>i.value===e);if(t.type==="select"){let i=null;if(t.control==="tree")try{i=r[t.name]}catch{return!1}const s=n=>typeof n=="string"&&(t.control==="tree"?!!t.choices?.some(a=>a.value===n)||Array.isArray(i)&&i.includes(n):!t.choices?.length||t.choices.some(a=>a.value===n));return t.multiple?Array.isArray(e)&&e.every(s):s(e)}return!0}function w0(t,e,r,i,s=r){if(e.type!=="reference")return e;const n=new Map;s.querySelectorAll("[id]").forEach(a=>{a.id&&n.set(a.id,(n.get(a.id)??0)+1)});try{const a=Array.from(r.querySelectorAll(e.selector??"*")).flatMap(o=>{if(!i(o)||!o.id||n.get(o.id)!==1||e.excludeSelf!==!1&&o===t)return[];const u=o.getAttribute("aria-label")||o.getAttribute("title")||o.localName;return[{value:o.id,label:`${u} #${o.id}`}]});return{...e,choices:a,...typeof e.value=="string"&&e.value&&!a.some(o=>o.value===e.value)?{referenceMissing:!0}:{}}}catch{return{...e,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function y0(t){const e=[];for(const r of t){const i=e.at(-1);r.buttonGroup&&i?.[0].buttonGroup===r.buttonGroup?i.push(r):e.push([r])}return e}function _0(t,e){try{const r=typeof e=="string"?t[e]:e;return typeof r=="function"?r:void 0}catch{return}}var C0=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],E0=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),Mo=t=>t.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function zo(t){try{return new Intl.Locale(t).language}catch{return""}}function A0(t){const e=new Intl.DisplayNames([t],{type:"language",fallback:"none"});return e.resolvedOptions().locale.split("-")[0]===t.split("-")[0]?e.of(t):void 0}var Xt=[...C0].sort((t,e)=>t.name.localeCompare(e.name,"en",{sensitivity:"base"})).map(({code:t,name:e})=>{const r=A0(t),i=r&&Mo(r)!==Mo(e)&&!t.startsWith("en-")?`${e} (${r})`:e;return{value:t,label:i,description:t}}),x0=new Map(Xt.map(t=>[t.value,zo(t.value)]));function $0(t=globalThis.navigator?.languages??[]){const e=new Set(t.map(zo)),r=[],i=[];for(const s of Xt)(e.has(x0.get(s.value))?r:i).push(s);return!r.length||!i.length?Xt:[...r,{...i[0],dividerBefore:!0},...i.slice(1)]}function D0(t){const e=Xt.find(r=>r.value.toLowerCase()===t.toLowerCase());if(e)return e.label;try{return E0.of(t)??t}catch{return t}}var k0=globalThis.HTMLElement??class{},B0=class il extends k0{static observedAttributes=["label","value","placeholder","disabled"];#t;#e;#r;#n=new Map;constructor(){super();const e=this.attachShadow({mode:"open",delegatesFocus:!0}),r=this.ownerDocument,i=r.createElement("style");i.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#t=r.createElement("select"),this.#t.setAttribute("part","control"),this.#e=r.createElement("option"),this.#e.value="",this.#r=r.createElement("option"),this.#t.append(this.#e);for(const{value:s,label:n}of $0(r.defaultView?.navigator.languages)){const a=r.createElement("option");a.value=s,a.textContent=n,this.#n.set(s.toLowerCase(),s),this.#t.append(a)}this.#t.addEventListener("change",s=>{s.stopPropagation(),!this.disabled&&(this.value=this.#t.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),e.append(i,this.#t)}get label(){return this.getAttribute("label")??"Language"}set label(e){this.setAttribute("label",e)}get value(){return this.getAttribute("value")??""}set value(e){e?this.setAttribute("value",e):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(e){e===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",e)}connectedCallback(){for(const e of il.observedAttributes){if(!Object.hasOwn(this,e))continue;const r=Reflect.get(this,e);Reflect.deleteProperty(this,e),Reflect.set(this,e,r)}this.#t.setAttribute("aria-label",this.label),this.#t.disabled=this.disabled,this.#e.textContent=this.placeholder,this.#o()}attributeChangedCallback(e,r,i){r!==i&&(e==="value"?this.#o():e==="label"?this.#t.setAttribute("aria-label",this.label):e==="disabled"?this.#t.disabled=this.disabled:e==="placeholder"&&(this.#e.textContent=this.placeholder))}#o(){const e=this.value,r=this.#n.get(e.toLowerCase());e&&!r?(this.#r.value=e,this.#r.textContent=D0(e),this.#e.after(this.#r)):this.#r.remove(),this.#t.value=r??e}};function S0(){const t=globalThis.customElements;t&&!t.get("ww-language-picker")&&t.define("ww-language-picker",B0)}var Lo=I`
  .widget-options {
    display: grid;
    gap: 0.45rem;
    min-width: 12rem;
  }

  .widget-options .widget-option-field :is(input:not([type="checkbox"], [type="radio"], [type="range"]), textarea) {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    padding: .2rem;
    border: var(--editor-control-border-width, .5px) solid #c5ccd5;
    border-radius: 4px;
    color: #2f3742;
    background: transparent;
    font: inherit;
    font-size: .68rem;
  }
  .widget-options .widget-option-field input:not([type="checkbox"], [type="radio"], [type="range"]) {
    height: 1.7rem;
    min-height: 1.7rem;
  }
  .widget-options .widget-option-field :is(input, textarea):focus-visible {
    border-color: #c5ccd5;
    outline: 2px solid #b9d7f5;
    outline-offset: 0;
  }
  .widget-options .widget-option-field :is(input, textarea):invalid {border-color: #c2413a;}
  .widget-options :is(input, textarea):disabled {opacity: .55; cursor: default;}
  .widget-options input:is([type="checkbox"], [type="radio"]) {accent-color: #3977c7;}
  .widget-options input.editor-switch {--switch-width: 1.9rem; --switch-height: 1.05rem;}

  .develop-field.widget-option-checkbox {
    flex-direction: row;
    align-items: center;
    gap: 0.35rem;
  }

  .widget-option-group, .widget-option-group-fields {
    display: grid;
    gap: 0.45rem;
    min-width: 0;
  }

  .widget-option-group {
    border-top: 1px solid #dce3ec;
    padding-top: 0.45rem;
    font-size: 0.7rem;
    color: #526b86;
  }

  .widget-option-group > details > summary { cursor: pointer; font-weight: 600; }
  .widget-option-group > details[open] > summary { margin-bottom: 0.45rem; }
  .widget-option-group p { margin: 0; }
  .widget-option-value { display: flex; align-items: center; gap: 0.35rem; min-width: 0; }
  .widget-option-value > style-combobox {flex: 1; min-width: 0;}
  .widget-option-value > ribbon-combobox {flex: 0 0 auto;}
  .widget-option-value:has(> .widget-option-unit):not(:has(input[type="range"])) {gap: 0;}
  .widget-option-value:has(> .widget-option-unit) > input {border-top-right-radius: 0; border-bottom-right-radius: 0;}
  .widget-option-value > .widget-option-unit {display: flex; align-items: center; align-self: stretch; padding: 0 .3rem; border: var(--editor-control-border-width, .5px) solid #c5ccd5; border-left: 0; border-radius: 0 4px 4px 0; font-size: .55rem;}
  .widget-option-value:has(input[type="range"]) > .widget-option-unit {border: 0; padding: 0;}
  .widget-option-value input[type="range"] {width: 100%; min-width: 0; height: 1.2rem; min-height: 0; padding: 0; border: 0; box-shadow: none; background: transparent; accent-color: #3977c7;}
  .widget-option-value > input, .widget-option-value > select, .widget-option-value > textarea, .widget-option-media { flex: 1; min-width: 0; }
  .widget-option-media { display: flex; align-items: center; gap: 0.25rem; }
  .widget-option-media > input { flex: 1; min-width: 0; }
  .widget-option-media > button { flex: 0 0 auto; min-height: 1.7rem; padding: 0 .45rem; border: var(--editor-control-border-width, .5px) solid #c5ccd5; border-radius: 4px; background: #f8fafc; color: #2f3742; font: inherit; font-size: .68rem; cursor: pointer; }
  .widget-option-media > button:disabled { opacity: .55; cursor: default; }
  .widget-option-value output, .widget-option-unit { flex: 0 0 auto; }
  .widget-option-field > .develop-field-help { grid-column: 1 / -1; }
  .widget-option-tree { min-width: 0; overflow-wrap: anywhere; }
  .widget-option-tree ul { list-style: none; padding: 0; padding-inline-start: 0.8rem; margin: 0.25rem 0 0; }
  .widget-option-tree li { margin: 0.25rem 0; }
  .widget-option-tree label { display: inline-flex; align-items: flex-start; gap: 0.3rem; max-width: 100%; }
  .widget-option-tree input { flex: 0 0 auto; margin: .05rem 0 0; }
  .widget-option-tree :is(summary, li > label) { box-sizing: border-box; padding-inline-start: 0.8rem; }
  .widget-option-tree summary {cursor: pointer; list-style-position: outside;}
  .widget-option-tree summary > label {vertical-align: top;}
  .widget-option-unit { color: #526b86; font-size: 0.65rem; }
  .widget-option-radios { display: grid; gap: 0.3rem; }
  .widget-option-radios label { display: flex; align-items: center; gap: 0.3rem; }
  .widget-option-segmented button {min-height: 1.7rem; padding: .15rem .2rem; font: .68rem/1.2 system-ui, sans-serif; overflow-wrap: anywhere;}
  .widget-option-segmented button:disabled {opacity: .55; cursor: default;}
  .widget-action-item { display: grid; gap: 0.2rem; min-width: 0; }
  .widget-action-error { color: #b0342c; font-size: 0.65rem; overflow-wrap: anywhere; }
  .widget-action[data-intent="danger"] {--ribbon-control-color: #a72c25;}
  .widget-actions {display: grid; gap: .3rem; min-width: 0;}
  .choice-group.widget-action-group {
    display: flex;
    flex-wrap: wrap;
    background: #c5ccd5;
    --widget-action-border-width: 0;
    --widget-action-border-radius: 0;
  }
  .widget-action-group > .widget-action-item {flex: 1 1 5rem; background: #f7f7f7;}
  .widget-action-group > .widget-action-item > :is(.develop-field-help, .widget-action-error) {padding: 0 .3rem .2rem;}

`;function O0(t,e){if(t.type==="boolean")return e.checked;if(t.type==="select"&&t.multiple)return Array.from(e.selectedOptions,r=>r.value);if(t.type==="number"){if(!e.value.trim())return null;if(t.control!=="duration")return Number(e.value);const r=Bo(e.value),i=t.step&&t.step>0?(r-(t.min??0))/t.step:0;if(r===void 0||t.min!==void 0&&r<t.min||t.max!==void 0&&r>t.max||Math.abs(i-Math.round(i))>1e-7){e.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),e.reportValidity();return}return r}if(t.type==="object"||t.type==="array"){if(!e.value.trim())return null;try{return pt(JSON.parse(e.value))}catch{e.setCustomValidity("Enter valid JSON"),e.reportValidity();return}}return e.value}function Ro(t,e,r="",i){if(t.hidden)return b;const s=!!(t.disabled||t.readOnly),n=h=>{s||e(t.name,h)},a=h=>{if(s)return;const c=h.currentTarget;if("setCustomValidity"in c&&c.setCustomValidity(""),"checkValidity"in c&&!c.checkValidity()){c.reportValidity();return}const g=O0(t,c);g!==void 0&&n(g)},o=m`${t.description?m`<span class="develop-field-help">${t.description}</span>`:b}
    ${t.disabledReason&&s?m`<span class="develop-field-help">${t.disabledReason}</span>`:b}`,u=t.unit?m`<span class="widget-option-unit">${t.unit}</span>`:b,d=i?.label??m`<span class="develop-field-label" id=${`widget-${r}${t.name}`}>${t.label}</span>`;if(t.type==="boolean")return m`
    <label class="develop-field widget-option-checkbox" title=${t.disabledReason??t.description??""}>
      <input type="checkbox" class=${t.control==="switch"?"editor-switch":b} role=${t.control==="switch"?"switch":b}
        .checked=${t.value===!0} ?disabled=${s} @change=${a} />
      <span class="develop-field-label">${t.label}</span>${u}
    </label>${o}
  `;const v=t.value===null?"":typeof t.value=="object"?JSON.stringify(t.value,void 0,2):String(t.value);if(t.type==="select"&&t.control==="tree"){const h=new Set(Array.isArray(t.value)?t.value.filter(E=>typeof E=="string"):[]),c=(E,_)=>{const $=new Set(h);for(const T of E)_?$.add(T):$.delete(T);n([...$])},g=(E,_,$)=>{const T=Zt(E).map(z=>z.value),S=T.filter(z=>h.has(z)).length;return m`<label><input type="checkbox" data-tree-group=${$??b} ?data-tree-select-all=${$===void 0}
        .checked=${T.length>0&&S===T.length} .indeterminate=${S>0&&S<T.length}
        ?disabled=${s||!T.length} @click=${z=>z.stopPropagation()}
        @change=${z=>c(T,z.currentTarget.checked)} />${_}</label>`},y=E=>m`<ul>${E.map(_=>m`<li>
      ${_.children?m`<details><summary>${g(_.children,_.label,_.label)}</summary>
        ${y(_.children)}</details>`:m`<label title=${_.description??""}>
        <input type="checkbox" data-value=${_.value} .checked=${h.has(_.value)} ?disabled=${s}
          @change=${$=>c([_.value],$.currentTarget.checked)} />${_.label}</label>`}
    </li>`)}</ul>`;return m`<div class="develop-field widget-option-field">${d}
      <div class="widget-option-tree" role="group" aria-label=${t.label}>
        ${g(t.tree??[],"Select all")}${y(t.tree??[])}
      </div>${o}</div>`}if(t.type==="select"&&(t.control==="radio"||t.control==="segmented")){const h=`widget-${r}${t.name}`;return m`<div class="develop-field widget-option-field">
      ${d}
      <div class=${t.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${t.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,t.choices?.length??1))}`:b}
        role="group" aria-labelledby=${h}>
        ${(t.choices??[]).map(c=>t.control==="radio"?m`
          <label><input type="radio" name=${h} value=${c.value} .checked=${t.value===c.value}
            ?disabled=${s} @change=${()=>n(c.value)} />${c.label}</label>`:m`
          <button type="button" aria-pressed=${t.value===c.value} title=${c.description??c.label}
            ?disabled=${s} @click=${()=>n(c.value)}>${c.label}</button>`)}
      </div>${u}${o}
    </div>`}let l;if(t.type==="number"&&t.control==="duration")l=m`<input type="text" data-duration aria-label=${t.label} inputmode="decimal" .value=${typeof t.value=="number"?ko(t.value):""}
      placeholder=${t.placeholder??"m:ss"} min=${t.min??0} max=${t.max??b} step=${t.step??b}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a} />`;else if(t.type==="reference"||t.type==="select"){const h=t.choices??[],c=!!(v&&!h.some(g=>g.value===v));l=i?m`<style-combobox .label=${t.label} .editable=${!1} .disabled=${s}
      .multiple=${!!t.multiple} .values=${Array.isArray(t.value)?t.value.map(String):[]}
      .value=${v} .placeholder=${t.placeholder??"Default"}
      .options=${[...t.multiple?[]:[{value:"",label:"Default"}],...!t.multiple&&c?[{value:v,label:t.type==="reference"?`Missing reference: #${v}`:v,disabled:t.type==="reference"}]:[],...h]}
      @combobox-change=${g=>{if(g.stopPropagation(),t.type==="reference"&&g.detail.value&&!h.some(E=>E.value===g.detail.value))return;const y=g.detail.values??[];t.multiple?n(h.length?y.filter(E=>h.some(_=>_.value===E)):y):n(g.detail.value||null)}}></style-combobox>`:m`<select aria-label=${t.label} ?multiple=${t.multiple} ?disabled=${s} @change=${a}>
      ${t.multiple?b:m`<option value="" .selected=${!v}>${t.placeholder??"Default"}</option>`}
      ${!t.multiple&&c?m`<option .value=${v} .selected=${!0} ?disabled=${t.type==="reference"}>${t.type==="reference"?`Missing reference: #${v}`:v}</option>`:b}
      ${h.map(g=>m`<option .value=${g.value}
        .selected=${Array.isArray(t.value)?t.value.includes(g.value):g.value===v}>${g.label}</option>`)}
    </select>`}else if(t.type==="number"&&t.control==="range"){const h=[...new Set(t.steps??[])].sort((y,E)=>y-E).filter(y=>(t.min===void 0||y>=t.min)&&(t.max===void 0||y<=t.max)),c=h.length>0,g=typeof t.value=="number"?t.value:t.min??h[0]??0;l=m`<input type="range" aria-label=${t.label} min=${c?0:t.min??0} max=${c?h.length-1:t.max??100}
      step=${c?1:t.step??1} .value=${String(c?Math.max(0,h.indexOf(g)):g)}
      aria-valuetext=${`${v}${t.unit?` ${t.unit}`:""}`} ?disabled=${s}
      @input=${y=>{const E=y.currentTarget;n(c?h[Number(E.value)]:Number(E.value))}} /><output>${v}</output>`}else if(i&&t.type==="number"&&t.control!=="input"){const h=t.steps?.length?t.steps:[t.min??0,(t.min??0)+(t.step??1),t.max??(t.min??0)+10*(t.step??1)],c=[...new Set(h)].filter(g=>(t.min===void 0||g>=t.min)&&(t.max===void 0||g<=t.max));l=m`<style-combobox .showValue=${!0} .label=${`${t.label}${t.unit?` (${t.unit})`:""}`} .value=${v}
      .unit=${t.unit??""} .disabled=${s} .placeholder=${t.placeholder??"Default"}
      .options=${c.map((g,y)=>({value:String(g),label:t.steps?.length?"Value":["Low","Medium","High"][y]}))}
      @combobox-change=${g=>{g.stopPropagation();const y=g.detail.value.trim(),E=Number(y),_=document.createElement("input");if(_.type="number",_.required=!0,t.min!==void 0&&(_.min=String(t.min)),t.max!==void 0&&(_.max=String(t.max)),_.step=t.step===void 0?"any":String(t.step),_.value=y,!y||Number.isFinite(E)&&_.checkValidity()&&(!t.steps?.length||t.steps.includes(E)))n(y?E:null);else{const $=g.currentTarget;$.value=v,$.close(!0)}}}></style-combobox>`}else t.type==="color"?l=i?m`<ribbon-combobox variant="color" .name=${`widget-${r}${t.name}`} .label=${t.label}
      .value=${i.safeColor(v)} .swatches=${t.swatches??[]} .disabled=${s}
      @ribbon-combobox-change=${h=>{h.stopPropagation(),n(h.detail.value||null)}}></ribbon-combobox>`:m`<input type="color" aria-label=${t.label} .value=${v}
      ?disabled=${s} @change=${a} />
      ${t.swatches?.length?m`<select aria-label=${`${t.label} presets`} ?disabled=${s} @change=${a}>
        <option value="" .selected=${!t.swatches.includes(v)}>Custom</option>
        ${t.swatches.map(h=>m`<option .value=${h} .selected=${h===v}>${h}</option>`)}
      </select>`:b}`:t.type==="media"?l=m`<div class="widget-option-media">
      <input type="url" aria-label=${t.label} .value=${v} placeholder=${t.placeholder??"https://\u2026"}
        ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a} />
      <button type="button" class="widget-option-media-pick" ?disabled=${s}
        @click=${async h=>{const c=h.currentTarget,g=i?.pickMedia?await i.pickMedia(t):await ho(c,{media:t.media,accept:t.accept});g!==null&&!s&&n(g)}}>Choose…</button>
      ${v&&!s?m`<button type="button" class="widget-option-media-clear" @click=${()=>n(null)}>Clear</button>`:b}
    </div>`:t.type==="object"||t.type==="array"?l=m`<textarea data-json aria-label=${t.label} spellcheck="false" .value=${v} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a}></textarea>`:t.type==="string"&&t.control==="language"?(S0(),l=m`<ww-language-picker .label=${t.label} .value=${v} .placeholder=${t.placeholder} .disabled=${s}
      @change=${h=>n(h.currentTarget.value||null)}></ww-language-picker>`):t.type==="string"&&t.multiline?l=m`<textarea aria-label=${t.label} .value=${v} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      minlength=${t.minlength??b} maxlength=${t.maxlength??b} @change=${a}></textarea>`:l=m`<input type=${t.type==="string"?"text":t.type} aria-label=${t.label} .value=${v} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      min=${t.min??b} max=${t.max??b} step=${t.step??(!i&&t.type==="number"?"any":b)}
      pattern=${t.pattern??b} minlength=${t.minlength??b} maxlength=${t.maxlength??b}
      @change=${a} />`;return m`<div class="develop-field widget-option-field">${d}
    <span class="widget-option-value">${l}${i&&t.type==="number"&&!t.control?b:u}</span>${o}</div>`}function Io(t,e,r,i,s){const n=t.filter(d=>!d.hidden),a=e.filter(d=>!d.hidden);if(!n.length&&!a.length)return b;const o=d=>m`
    ${n.filter(v=>(v.group||void 0)===d).map(i)}
    ${s(a.filter(v=>(v.group||void 0)===d))}`,u=[...r];for(const d of[...n,...a])d.group&&!u.some(v=>v.name===d.group)&&u.push({name:d.group,label:d.group});return m`<div class="widget-options">${o()}
    ${a0(u.filter(d=>[...n,...a].some(v=>v.group===d.name)),d=>d.name,d=>m`
      <section class="widget-option-group" data-group=${d.name}>
        ${d.collapsible||d.advanced?m`<details .open=${!d.collapsed&&!d.advanced}>
          <summary>${d.label}</summary>
          ${d.description?m`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${o(d.name)}</div>
        </details>`:m`<strong>${d.label}</strong>
          ${d.description?m`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${o(d.name)}</div>`}
      </section>`)}
  </div>`}var Uo=Object.defineProperty,j0=Object.getOwnPropertyDescriptor,P0=Object.getOwnPropertyNames,F0=Object.prototype.hasOwnProperty,N0=(t,e)=>{for(var r in e)Uo(t,r,{get:e[r],enumerable:!0})},Wo=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of P0(e))!F0.call(t,s)&&s!==r&&Uo(t,s,{get:()=>e[s],enumerable:!(i=j0(e,s))||i.enumerable});return t},Vo=(t,e,r)=>(Wo(t,e,"default"),r&&Wo(r,e,"default")),qo={};N0(qo,{BrowserWidgetResultStorage:()=>Go,HttpWidgetResultStorage:()=>Jo,LitElementWw:()=>eu,WidgetDrawer:()=>z0,WidgetResultConflict:()=>ft,effectAccepts:()=>r0,hasShape:()=>e0,isBoolean:()=>po,isDataBlockType:()=>Te,isNumber:()=>Ht,isSeries:()=>fo,isString:()=>Gt,isTable:()=>vo,renderWidgetOptionField:()=>Ro,renderWidgetOptions:()=>Io,requestMedia:()=>ho,resolveDeclarations:()=>Kt,widgetOptionControlStyles:()=>Lo,widgetResultEndpoint:()=>Le});var D={};Vo(D,$o);var ft=class extends Error{constructor(){super("A newer result is already saved.")}};function Qt(t){return t==="application/json"||t==="application/xml"}function Ho(t){if(t.type==="application/json")t.text.trim()&&JSON.parse(t.text);else{if(/<\/script[\s/>]/i.test(t.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(t.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var Go=class{constructor(t,e){this.storage=t,this.key=e}async load(t){t.throwIfAborted();const e=this.storage.getItem(this.key);if(e===null)return null;const r=JSON.parse(e);if(!Qt(r?.type)||typeof r.text!="string")throw new Error("The browser result is invalid.");return{type:r.type,text:r.text,revision:e}}async save(t,e,r){if(r.throwIfAborted(),this.storage.getItem(this.key)!==e)throw new ft;const i=JSON.stringify(t);return this.storage.setItem(this.key,i),i}};function Le(t,e){const r=new URL(t,e);if(!["http:","https:"].includes(r.protocol)||r.username||r.password||r.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return r}function Ko(t){const e=t.headers.get("ETag");return e&&/^"[!#-~\u0080-\u00ff]*"$/.test(e)?e:null}var Jo=class{constructor(t,e=globalThis.fetch.bind(globalThis)){this.request=e,this.endpoint=Le(t.href,t.href)}endpoint;fetch(t,e){return this.request(this.endpoint.href,{...t,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([e,AbortSignal.timeout(15e3)])})}async load(t){const e=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},t);if(e.status===404)return null;if(e.status!==200)throw new Error(`Could not load the remote result (HTTP ${e.status}).`);const r=e.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!Qt(r))throw new Error("The endpoint must return a JSON or XML result.");const i=Ko(e);if(!i)throw new Error("The endpoint must return a strong ETag.");return{type:r,text:await e.text(),revision:i}}async save(t,e,r){const i=await this.fetch({method:"PUT",headers:{"Content-Type":t.type,...e===null?{"If-None-Match":"*"}:{"If-Match":e}},body:t.text},r);if(i.status===412)throw new ft;if(![200,201,204].includes(i.status))throw new Error(`Could not save the remote result (HTTP ${i.status}).`);const s=Ko(i);if(s)return s;const n=await this.load(r);if(n?.type===t.type&&n.text===t.text)return n.revision;throw new ft}};function T0(t){const e=[];for(let n=t;n;){const a=n.getRootNode();if(n.id&&Array.from(a.querySelectorAll("[id]")).filter(o=>o.id===n.id).length===1)e.unshift(`#${n.id}`);else{const o=n.parentNode?.children;e.unshift(`${n.localName}:${o?Array.from(o).indexOf(n):0}`)}n.parentElement&&!e[0].startsWith("#")?n=n.parentElement:n="host"in a?a.host:null}const{origin:r,pathname:i,search:s}=new URL(t.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([r,i,s,e])}`}function Zo(t){return Array.from(t.children).find(e=>e.localName==="script"&&e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.getAttribute("slot")==="data"&&Qt(e.getAttribute("type"))&&!e.hasAttribute("src"))}var M0=class{constructor(t,e,r,i,s){this.block=t,this.type=e,this.defaults=r,this.storage=i,this.update=s,this.widget=t.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=t.textContent??"",t.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&Zo(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=t=>{t.target!==this.block||t.defaultPrevented||(t.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(t,e={}){this.block.dispatchEvent(new CustomEvent(t,{bubbles:!0,detail:{mode:"local",...e}}))}report(t,e){this.status={state:t,message:e},this.update(this.status),t==="loading"&&this.notify("datapending"),(t==="saving"||t==="saved"||t==="error"||t==="conflict")&&this.notify("datapersistence",{state:t==="saving"?"pending":t==="saved"?"saved":"error",message:e})}fail(t){if(this.controller.signal.aborted)return;const e=t instanceof Error?t.message:String(t);this.ready||this.notify("dataerror",{message:e}),this.report(t instanceof ft?"conflict":"error",e)}async load(){const t=this.controller.signal;this.report("loading");try{const e=await this.storage.load(t);if(t.aborted||!this.current)return;if(e&&e.type!==this.type)throw new Error("The saved result uses a different format.");e&&Ho(e),this.revision=e?.revision??null;const r=e?.text??this.defaults;this.saved=this.type==="application/json"?r.replace(/</g,"\\u003c"):r;const i=this.block.textContent!==this.loadBase;!i&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),e&&i&&this.dirty?this.fail(new ft):(this.report(e?"saved":"ready"),this.flush())}catch(e){this.fail(e)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const t=this.block.textContent??"";t!==this.observed&&(this.observed=t,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const t=this.controller.signal;this.saving=!0;try{for(;!t.aborted&&this.current&&this.dirty;){const e={type:this.type,text:this.block.textContent??""};Ho(e),this.report("saving");const r=await this.storage.save(e,this.revision,t);if(t.aborted||!this.current)return;this.revision=r,this.saved=e.text}!t.aborted&&this.status.state==="saving"&&this.report("saved")}catch(e){this.fail(e)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},Xo=new WeakMap,Qo={kind:"browser"},z0=class extends et{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[Lo,I`
    :host { display: block; min-inline-size: 0; font: 0.875rem/1.4 system-ui, sans-serif; color: #263548; }
    details { min-inline-size: 0; }
    .drawer { border: 1px solid #c5ccd5; border-radius: .4rem; background: #fff; }
    .drawer > summary { cursor: pointer; padding: .45rem .65rem; font-weight: 600; }
    .contents { display: grid; gap: .65rem; padding: 0 .65rem .65rem; }
    .widget-options { min-width: 0; }
    .develop-field { display: grid; gap: .3rem; min-width: 0; }
    .develop-field.widget-option-checkbox { display: flex; }
    .develop-field-label, .storage-controls label { font-weight: 600; }
    .develop-field-help { color: #4f6075; font-size: .75rem; }
    .widget-option-group { font-size: inherit; }
    .widget-options .widget-option-field :is(input:not([type="checkbox"], [type="radio"], [type="range"]), textarea),
    input, select, button { font: inherit; }
    select, #storage-url, button {
      box-sizing: border-box; max-inline-size: 100%; min-inline-size: 0; padding: .22rem .4rem;
      border: 1px solid #c5ccd5; border-radius: .25rem; background: #fff; color: inherit;
    }
    button { cursor: pointer; white-space: normal; overflow-wrap: anywhere; }
    button:disabled { cursor: default; opacity: .55; }
    :is(button, input, select, summary):focus-visible { outline: 2px solid #3977c7; outline-offset: 2px; }
    .widget-action { width: 100%; }
    .widget-action[data-intent="danger"], .error { color: #a72c25; }
    .choice-group, .conversion-group { display: flex; flex-wrap: wrap; gap: .25rem; }
    .choice-group > * { flex: 1 1 auto; }
    .storage-controls {
      display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .3rem .5rem;
      min-width: 0; border-top: 1px solid #dce3ec; padding-block-start: .5rem;
    }
    .storage-endpoint { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .3rem; }
    .widget-option-value > input[type="color"] { flex: 0 1 auto; inline-size: 3rem; }
    @media print { :host { display: none; } }
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(t){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(e=>{const r=this.target;e.some(({target:i})=>i===r||i.parentNode===r||this.binding?.block.contains(i))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),t.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=t=>{t.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(t=this.target){return!!t&&t===this.target&&this.isConnected&&t.isConnected&&t.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const t=this.ownerDocument.defaultView?.localStorage;if(!t)throw new Error("Browser storage is unavailable.");return t}endpoint(t){if(!t.trim())throw new Error("Enter a storage endpoint.");return Le(t.trim(),this.ownerDocument.baseURI).href}sync(){const t=this.target;if(!this.active(t)){this.setting!==void 0&&this.reset();return}const e=t.getAttribute("standalone").trim(),r=t.id;if(e!==this.setting||r!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=e,this.identity=r,this.key=T0(t);let n=null;try{n=this.browserStorage().getItem(this.preferenceKey)}catch{}const a=n??e;this.draftKind=a?"http":"browser",this.draftUrl=a||e;try{this.destination=a?{kind:"http",url:this.endpoint(a)}:Qo,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const i=Zo(t),s=i?.type;if(this.binding&&(this.binding.block!==i||this.binding.type!==s)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!i||!Qt(s)){this.defaults=void 0;return}if(this.defaults?.block!==i||this.defaults.type!==s){const n=Xo.get(i),a=n?.type===s?n:{type:s,text:i.textContent??""};Xo.set(i,a),this.defaults={block:i,...a}}!this.binding&&this.destination&&!this.status&&this.bind(i,s),this.binding?.changed()}bind(t,e){if(!(!this.destination||!this.defaults||!this.key))try{const r=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new Go(this.browserStorage(),this.key):new Jo(new URL(this.destination.url)));this.binding=new M0(t,e,this.defaults.text,r,i=>{this.status=i,this.requestUpdate()})}catch(r){this.status={state:"error",message:this.message(r)},t.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=t=>{t.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(Qo)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=t=>{t.preventDefault();const e=t.currentTarget.querySelector("#storage-url");if(!e)return;let r;try{r=this.endpoint(e.value)}catch(i){e.setCustomValidity(this.message(i)),e.reportValidity();return}this.switchStorage({kind:"http",url:r})&&(this.draftUrl=r),this.requestUpdate()};switchStorage(t){if(this.status?.state==="saving")return!1;if(t.kind===this.destination?.kind&&(t.kind==="browser"||this.destination.kind==="http"&&this.destination.url===t.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=t;try{this.browserStorage().setItem(this.preferenceKey,t.kind==="http"?t.url:"")}catch{}return this.sync(),!0}message(t){const e=t instanceof Error?t.message:String(t??"");return e.trim()?e:"The action could not be completed."}confirm(t){return this.ownerDocument.defaultView?.confirm?.(t)===!0}locale(t){return t.closest("[lang]")?.getAttribute("lang")??t.ownerDocument.documentElement.lang??"en"}option(t,e,r){const i=(0,D.readWidgetOption)(t,e,r,this.locale(t));return(0,D.widgetReferenceOption)(t,i,t.getRootNode(),s=>s.namespaceURI==="http://www.w3.org/1999/xhtml"&&s.localName.includes("-")&&s.matches(":defined"))}setOption=(t,e)=>{const r=this.target;if(!this.active(r))return;const i=(0,D.widgetDeclarations)(r,"options");if(!Object.hasOwn(i,t))return;const s=this.option(r,t,i[t]);if(s.hidden||s.disabled||s.readOnly||!(0,D.validWidgetOptionValue)(s,e,r)){this.requestUpdate();return}try{if(s.attribute===null)r[t]=e;else{const n=s.attribute.toLowerCase();if(n.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(n))throw new TypeError(`The ${n} attribute cannot be set as an option.`);const a=(0,D.widgetOptionAttributeValue)(s.type,e,s.multiple,s.inverted);if(a===null)r.removeAttribute(s.attribute);else{const o=a.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(n)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(o))throw new TypeError("The option contains an unsafe URL.");r.setAttribute(s.attribute,a)}}this.actionError=void 0}catch(n){this.actionError={name:"",message:this.message(n)}}this.requestUpdate()};action(t,e){const r=(0,D.widgetDeclarations)(t,"actions"),i=Object.hasOwn(r,e)?(0,D.widgetConversionMethod)(t,e):void 0;return i?{method:i,state:(0,D.widgetActionState)(e,r[e],this.locale(t))}:void 0}async run(t,e){if(this.running)return;const r=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await e()}catch(i){this.running===r&&(this.actionError={name:t,message:this.message(i)})}finally{this.running===r&&(this.running=void 0,this.requestUpdate())}}invoke=t=>{const e=this.target;if(!this.active(e)||this.running||this.fileSelection)return;const r=this.action(e,t);if(!r||r.state.hidden||r.state.disabled||r.state.confirm&&!this.confirm(r.state.confirm))return;const i=async s=>{const n=this.action(e,t);!this.active(e)||n?.method!==r.method||n.state.hidden||n.state.disabled||n.state.confirm!==r.state.confirm||JSON.stringify(n.state.input)!==JSON.stringify(r.state.input)||s&&!n.state.input?.multiple&&s.length!==1||await this.run(t,async()=>{s?await r.method.call(e,s):await r.method.call(e)})};r.state.input?this.pick({accept:r.state.input.accept??"",multiple:r.state.input.multiple,select:i}):i()};pick(t){const e=this.renderRoot.querySelector("input[type=file]");e.accept=t.accept,e.multiple=t.multiple===!0,e.value="",this.fileSelection=t;try{e.click()}catch(r){this.fileSelection=void 0,this.actionError={name:"",message:this.message(r)}}this.requestUpdate()}filePicked=t=>{const e=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!e||t.type==="cancel")return;const r=Array.from(t.currentTarget.files??[]);r.length&&e.select(r)};formats(t,e){return Object.entries((0,D.widgetDeclarations)(t,e)).filter(([r,i])=>(0,D.isWidgetFileFormat)(r)&&(0,D.widgetConversionMethod)(t,i)).map(([r])=>r)}convert(t,e,r){if(!this.active(t)||this.running||this.fileSelection)return;const i=()=>{const a=(0,D.widgetDeclarations)(t,e);return Object.hasOwn(a,r)?(0,D.widgetConversionMethod)(t,a[r]):void 0},s=i();if(!s)return;const n=async a=>this.run(`${e}:${r}`,async()=>{if(!this.active(t)||i()!==s)return;const o=a?.[0];if(e==="convertFrom"&&(!o||!(0,D.matchesWidgetFileFormat)(o,r)))throw new TypeError(`Choose a ${r} file to import.`);const u=o?t.outerHTML:null,d=await(o?s.call(t,o):s.call(t));if(!(!this.active(t)||i()!==s)){if(d===null||d===!1){if(o)throw new Error("The file could not be imported into the selected widget.");return}if(u!==null&&u!==t.outerHTML)throw new Error("The widget changed before the file could be imported.");if(o){if(typeof d!="function")throw new TypeError("A file importer must return a function that applies the imported content.");d.call(t)}else{const v=t.ownerDocument.defaultView;if(!(d instanceof v.File)||!d.name||!(0,D.matchesWidgetFileFormat)(d,r))throw new TypeError(`The widget must return a ${r} file.`);const l=v.URL.createObjectURL(d),h=t.ownerDocument.createElement("a");h.href=l,h.download=d.name,h.click(),v.setTimeout(()=>v.URL.revokeObjectURL(l),1e3)}}});e==="convertFrom"?this.pick({accept:r,select:n}):n()}renderActions(t){const e=r=>m`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${r.intent??b}
        ?disabled=${r.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(r.name)}>${r.label}</button>
      ${r.description?m`<span class="develop-field-help">${r.description}</span>`:b}
      ${r.disabled&&r.disabledReason?m`<span class="develop-field-help">${r.disabledReason}</span>`:b}
      ${this.actionError?.name===r.name?m`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:b}
    </div>`;return m`<div class="widget-actions">${(0,D.widgetActionRows)(t).map(r=>r.length===1?e(r[0]):m`<div class="choice-group widget-action-group" role="group">${r.map(e)}</div>`)}</div>`}renderConversions(t){const e=this.formats(t,"convertFrom"),r=this.formats(t,"convertTo");if(!e.length&&!r.length)return b;const i=(s,n,a)=>s.map(o=>m`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(t,n,o)}>${a} ${o}</button>
    `);return m`<div class="conversion-group" role="group" aria-label="Import and export">
      ${i(e,"convertFrom","Import")}${i(r,"convertTo","Export")}
    </div>`}renderStorage(){const t=this.status?.state==="saving";return m`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${Ao(this.draftKind)} ?disabled=${t} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?m`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${Ao(this.draftUrl)} @input=${e=>{const r=e.currentTarget;r.setCustomValidity(""),this.draftUrl=r.value}}>
        <button type="submit" ?disabled=${t}>Apply</button>
      </div>`:b}
    </form>`}render(){const t=this.target;if(!this.active(t))return b;const e=Object.entries((0,D.widgetDeclarations)(t,"options")).map(([a,o])=>this.option(t,a,o)),r=Object.keys((0,D.widgetDeclarations)(t,"actions")).flatMap(a=>{const o=this.action(t,a);return o?[o.state]:[]}),i=Object.entries((0,D.widgetDeclarations)(t,"optionGroups")).map(([a,o])=>(0,D.widgetOptionGroupState)(a,o,this.locale(t))),s=Io(e,r,i,a=>Ro(a,this.setOption),a=>this.renderActions(a)),n=this.renderConversions(t);return s===b&&n===b&&!this.defaults?b:m`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${s}${n}
        ${this.running?m`<span role="status">Working…</span>`:b}
        ${this.actionError&&!r.some(a=>a.name===this.actionError?.name)?m`<p class="error" role="alert">${this.actionError.message}</p>`:b}
        ${this.defaults?this.renderStorage():b}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};Vo(qo,D);var Yo=new WeakMap,tu=new WeakMap;function L0(t){const e=t.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(e?.hostname??""))return;const r=t.constructor;let i=tu.get(r);i||tu.set(r,i=new Set);const s=t,n=a=>{if(!a||typeof a!="object")return!1;const o=Object.getPrototypeOf(a);return o===Object.prototype||o===null};for(const a of["permissions","options","actions","data","localize"]){if(i.has(a))continue;let o;try{const u=s[a];o=a==="data"?!Object.hasOwn(t,a):u===void 0||(a==="localize"?typeof u?.getLocale=="function"&&typeof u?.setLocale=="function":n(u)&&Object.values(u).every(n))}catch{o=!1}o||(i.add(a),console.warn(`<${t.localName}> uses "${a}" for a value that conflicts with the WebWriter widget API.`))}}var eu=class extends Vc(et){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const t=this.constructor;for(const e of["options","actions","permissions","optionGroups"])e in this||!_o(t[e])||Object.defineProperty(this,e,{configurable:!0,get:()=>Kt(this,t[e]),set:r=>Object.defineProperty(this,e,{value:r,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const t=this.constructor;let e=Yo.get(t);if(!e){e=new CustomElementRegistry;for(const[r,i]of Object.entries(t.scopedElements))e.define(r,i);Yo.set(t,e)}return e}createRenderRoot(){const t=this.constructor,e=this.registry,r=this.shadowRoot??this.attachShadow({...t.shadowRootOptions,customElementRegistry:e});Oa(r,t.elementStyles),this.renderOptions.renderBefore??=r.firstChild;const i=r.customElementRegistry;return this.renderOptions.creationScope={importNode:(s,n)=>this.ownerDocument.importNode(s,{customElementRegistry:i,selfOnly:!n})},r}get editable(){return this.isContentEditable}get standalone(){return this.#t.standalone}set standalone(t){this.#t.standalone=t}get lang(){return Me(this)}set lang(t){t==null?this.removeAttribute("lang"):this.setAttribute("lang",t)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...Eo])]}attributeChangedCallback(t,e,r){super.attributeChangedCallback(t,e,r),Eo.includes(t)&&this.#t.attributeChanged(t,e,r)}#t=new n0(this,{language:()=>this.lang,editable:()=>this.editable,update:(t,e)=>{if(this.requestUpdate(t,e),t==="lang"&&this.isConnected&&this.localize){const r=i=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:i}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),r)}catch(i){r(i)}}},dataPending:t=>this.dataPending(t),dataChanged:(t,e)=>this.dataChanged(t,e),dataError:(t,e)=>this.dataError(t,e)});get widgetRuntime(){return this.#t}languageChanged(){this.#t.contextChanged()}get data(){return this.#t.data}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#t.dataType}get dataReady(){return this.#t.dataReady}dataPending(t){}dataChanged(t,e){}dataError(t,e){}setData(t,e,r={}){this.#t.setData(t,e,r)}#e=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),L0(this),this.renderRoot.addEventListener("slotchange",this.#e),this.#t.connect()}disconnectedCallback(){this.#t.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#e),super.disconnectedCallback()}},R0=["permissions","options","actions","data","localize"];function ru(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var iu=new WeakMap;function it(t,e,r){if(!ru())return;const i=iu.get(t)??iu.set(t,new Set).get(t);i.has(e)||(i.add(e),console.warn(r))}function I0(t,e){if(ru())for(const r of R0){let i;try{i=t[r]}catch{continue}i===e&&it(t.constructor,`member:${r}`,`<${t.localName}>: the public member "${r}" holds a module controller. The editor reads "${r}" as a declaration, so store the controller in a private field (#${r}).`)}}function U0(t,e,r){const i=new AbortController,s=new AbortController,n=new MutationObserver(()=>o()),a=()=>{n.disconnect(),s.abort()},o=()=>s.signal.aborted?!i.signal.aborted:e()?!0:(a(),i.abort(),!1);if(r?.aborted)a();else{for(let u=t;u;){n.observe(u,{attributes:!0});const d=u.getRootNode();u=d instanceof ShadowRoot?d.host:null}r?.addEventListener("abort",a,{once:!0,signal:s.signal}),o()}return{signal:i.signal,check:o}}var su=class{constructor(t,e={}){this.host=t,this.#t=e.root??(()=>t.shadowRoot)}#t;#e=null;#r=new Set;#n=new Set;get root(){const t=this.#t();if(!t)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return t}get connected(){return this.#e!==null}connect(){this.#e||(this.#e=new AbortController,I0(this.host,this),this.onConnect())}disconnect(){const t=this.#e;t&&(this.#e=null,t.abort())}refresh(){if(this.#e){for(const t of[...this.#n])t.check();this.onRefresh()}}subscribe(t){return this.#r.add(t),()=>this.#r.delete(t)}onConnect(){}onRefresh(){}get signal(){if(!this.#e)throw new Error(`${this.constructor.name} is not connected`);return this.#e.signal}listen(t,e,r,i={}){t.addEventListener(e,r,{...i,signal:this.signal})}cleanup(t){this.signal.addEventListener("abort",t,{once:!0})}notify(){for(const t of[...this.#r])t()}whileAllowed(t,e){const r=e?AbortSignal.any([e,this.signal]):this.signal,i=U0(this.host,t,r);if(!r.aborted&&!i.signal.aborted){this.#n.add(i);const s=()=>this.#n.delete(i);r.addEventListener("abort",s,{once:!0}),i.signal.addEventListener("abort",s,{once:!0})}return i.signal}},W0={no:"nb",nb:"no"},V0={cnr:"sr-ME"},Re=t=>t.trim().replace(/_/g,"-").toLowerCase();function Ie(t,e,r){if(!t)return;const i=[];for(let a=t;a;a=a.includes("-")?a.slice(0,a.lastIndexOf("-")):"")i.push(a);const s=i[i.length-1];for(const a of i)if(a!==s||a===t){const o=e.get(a);if(o)return o}for(const a of i){const o=r?.get(a),u=o&&Ie(Re(o),e,null);if(u)return u}const n=[s];try{const a=new Intl.Locale(t).maximize(),o=a.script==="Aran"?"Arab":a.script,u=e.get(`${a.language}-${o}`.toLowerCase())??e.get(`${a.language}-${a.region}`.toLowerCase());if(u)return u;a.language!==s&&n.push(a.language)}catch{}for(const a of n){const o=e.get(a);if(o)return o}for(const a of n)for(const[o,u]of e)if(o.startsWith(`${a}-`))return u}function q0(t,e,r,i={}){const s=new Map([e,...r].map(l=>[l.toLowerCase(),l])),n=new Map(Object.entries({...V0,...i}).map(([l,h])=>[Re(l),h])),a=Re(t),o=Ie(a,s,n);if(o)return o;const[u,...d]=a.split("-"),v=W0[u];return v&&Ie([v,...d].join("-"),s,n)||e}var Ue="en";function H0(t,e={}){const r={},i=new Map,s=new Map;for(const[n,a]of Object.entries(e))typeof a=="function"?i.set(n,a):r[n]=a;return{defaults:t,locales:Object.keys(e),catalogs:r,load(n){if(Object.hasOwn(r,n))return Promise.resolve(r[n]);const a=i.get(n);if(!a)return Promise.resolve(void 0);let o=s.get(n);return o||(o=new Promise(d=>d(a())).then(d=>r[n]=d.default).finally(()=>s.delete(n)),s.set(n,o)),o}}}function G0(t){for(let e=t;e;){const r=e.widgetRuntime,i=r?r.lang:Me(e);if(i||e.closest("[lang]"))return i;const s=e.getRootNode();e=s instanceof ShadowRoot?s.host:null}return""}function K0(t,e){return q0(e,Ue,t.locales)}function J0(t,e,r){return{...t.defaults,...t.catalogs[e],...typeof r=="function"?r():r}}var Yt=new WeakMap;function Z0(t,e){let r=Yt.get(t);if(!r){const n=new Set,a=new MutationObserver(()=>{for(const o of[...n])o()});a.observe(t,{attributes:!0,attributeFilter:["lang"],subtree:!0}),Yt.set(t,r={observer:a,listeners:n})}const{observer:i,listeners:s}=r;return s.add(e),()=>{s.delete(e),!(s.size>0||Yt.get(t)!==r)&&(i.disconnect(),Yt.delete(t))}}function nu(t,e){const r=[];for(let i=t;i;){const s=i.widgetRuntime,n=i.getRootNode();s&&r.push(s.subscribe(e)),(!s||n instanceof ShadowRoot)&&r.push(Z0(n,e)),i=n instanceof ShadowRoot?n.host:null}return()=>r.forEach(i=>i())}var X0=class{#t;#e;#r;#n=null;#o=null;#i=new Set;#s;constructor(t,e,r){this.#t=t,this.#e=e,this.#r=r}get language(){return G0(this.#t)}get locale(){const t=this.language;return this.#n?.language!==t&&(this.#n={language:t,locale:K0(this.#e,t)}),this.#n.locale}get loaded(){const t=this.locale;return t===Ue||Object.hasOwn(this.#e.catalogs,t)}get current(){const t=this.locale,e=this.#e.catalogs[t];if(e||this.#a(t),this.#o?.locale===t&&this.#o.catalog===e)return this.#o.table;const r=J0(this.#e,t,this.#r);return typeof this.#r!="function"&&(this.#o={locale:t,catalog:e,table:r}),r}follow(t){const e=()=>`${this.locale} ${this.loaded}`;let r=e();const i=()=>{this.#a(this.locale);const o=e();o!==r&&(r=o,t())},s=nu(this.#t,i),n=()=>{this.#s=void 0,i()},a=this.#t.ownerDocument.defaultView;return a?.addEventListener("online",n),this.#i.add(i),this.#s=void 0,this.#a(this.locale),()=>{this.#i.delete(i),a?.removeEventListener("online",n),s()}}#a(t){t===this.#s||t===Ue||Object.hasOwn(this.#e.catalogs,t)||(this.#s=t,this.#e.load(t).then(()=>[...this.#i].forEach(e=>e()),e=>{const r={locale:t,error:e};this.#t.dispatchEvent(new CustomEvent("localizationerror",{detail:r,bubbles:!0,composed:!0}))}))}},Q0={"af-NA":()=>Promise.resolve().then(()=>(hl(),Fr)),"af-ZA":()=>Promise.resolve().then(()=>(pl(),Tr)),am:()=>Promise.resolve().then(()=>(fl(),zr)),ar:()=>Promise.resolve().then(()=>(vl(),Rr)),az:()=>Promise.resolve().then(()=>(gl(),Ur)),be:()=>Promise.resolve().then(()=>(ml(),Vr)),bg:()=>Promise.resolve().then(()=>(bl(),Hr)),bn:()=>Promise.resolve().then(()=>(wl(),Kr)),bs:()=>Promise.resolve().then(()=>(yl(),Zr)),ca:()=>Promise.resolve().then(()=>(_l(),Qr)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(Cl(),ti)),ckb:()=>Promise.resolve().then(()=>(El(),ri)),"ckb-Arab":()=>Promise.resolve().then(()=>(Al(),si)),cs:()=>Promise.resolve().then(()=>(xl(),ai)),cy:()=>Promise.resolve().then(()=>($l(),ui)),da:()=>Promise.resolve().then(()=>(Dl(),di)),de:()=>Promise.resolve().then(()=>(kl(),hi)),dv:()=>Promise.resolve().then(()=>(Bl(),fi)),el:()=>Promise.resolve().then(()=>(Sl(),gi)),es:()=>Promise.resolve().then(()=>(Ol(),bi)),et:()=>Promise.resolve().then(()=>(jl(),yi)),eu:()=>Promise.resolve().then(()=>(Pl(),Ci)),fa:()=>Promise.resolve().then(()=>(Fl(),Ai)),fi:()=>Promise.resolve().then(()=>(Nl(),$i)),fil:()=>Promise.resolve().then(()=>(Tl(),ki)),fr:()=>Promise.resolve().then(()=>(Ml(),Si)),ga:()=>Promise.resolve().then(()=>(zl(),ji)),gl:()=>Promise.resolve().then(()=>(Ll(),Fi)),gu:()=>Promise.resolve().then(()=>(Rl(),Ti)),ha:()=>Promise.resolve().then(()=>(Il(),zi)),he:()=>Promise.resolve().then(()=>(Ul(),Ri)),hi:()=>Promise.resolve().then(()=>(Wl(),Ui)),hr:()=>Promise.resolve().then(()=>(Vl(),Vi)),hu:()=>Promise.resolve().then(()=>(ql(),Hi)),hy:()=>Promise.resolve().then(()=>(Hl(),Ki)),id:()=>Promise.resolve().then(()=>(Gl(),Zi)),is:()=>Promise.resolve().then(()=>(Kl(),Qi)),it:()=>Promise.resolve().then(()=>(Jl(),ts)),ja:()=>Promise.resolve().then(()=>(Zl(),rs)),jv:()=>Promise.resolve().then(()=>(Xl(),ss)),ka:()=>Promise.resolve().then(()=>(Ql(),as)),kk:()=>Promise.resolve().then(()=>(Yl(),us)),km:()=>Promise.resolve().then(()=>(td(),ds)),kn:()=>Promise.resolve().then(()=>(ed(),hs)),ko:()=>Promise.resolve().then(()=>(rd(),fs)),ku:()=>Promise.resolve().then(()=>(id(),gs)),"ku-Arab":()=>Promise.resolve().then(()=>(sd(),bs)),"ku-Latn":()=>Promise.resolve().then(()=>(nd(),ys)),ky:()=>Promise.resolve().then(()=>(ad(),Cs)),la:()=>Promise.resolve().then(()=>(od(),As)),lb:()=>Promise.resolve().then(()=>(ud(),$s)),lo:()=>Promise.resolve().then(()=>(ld(),ks)),lt:()=>Promise.resolve().then(()=>(dd(),Ss)),lv:()=>Promise.resolve().then(()=>(cd(),js)),mk:()=>Promise.resolve().then(()=>(hd(),Fs)),ml:()=>Promise.resolve().then(()=>(pd(),Ts)),mn:()=>Promise.resolve().then(()=>(fd(),zs)),mr:()=>Promise.resolve().then(()=>(vd(),Rs)),ms:()=>Promise.resolve().then(()=>(gd(),Us)),mt:()=>Promise.resolve().then(()=>(md(),Vs)),my:()=>Promise.resolve().then(()=>(bd(),Hs)),nb:()=>Promise.resolve().then(()=>(wd(),Ks)),ne:()=>Promise.resolve().then(()=>(yd(),Zs)),nl:()=>Promise.resolve().then(()=>(_d(),Qs)),nn:()=>Promise.resolve().then(()=>(Cd(),tn)),no:()=>Promise.resolve().then(()=>(Ed(),rn)),om:()=>Promise.resolve().then(()=>(Ad(),nn)),or:()=>Promise.resolve().then(()=>(xd(),on)),pa:()=>Promise.resolve().then(()=>($d(),ln)),pl:()=>Promise.resolve().then(()=>(Dd(),cn)),ps:()=>Promise.resolve().then(()=>(kd(),pn)),pt:()=>Promise.resolve().then(()=>(Bd(),vn)),"pt-BR":()=>Promise.resolve().then(()=>(Sd(),mn)),"pt-PT":()=>Promise.resolve().then(()=>(Od(),wn)),ro:()=>Promise.resolve().then(()=>(jd(),_n)),ru:()=>Promise.resolve().then(()=>(Pd(),En)),si:()=>Promise.resolve().then(()=>(Fd(),xn)),sk:()=>Promise.resolve().then(()=>(Nd(),Dn)),sl:()=>Promise.resolve().then(()=>(Td(),Bn)),so:()=>Promise.resolve().then(()=>(Md(),On)),sq:()=>Promise.resolve().then(()=>(zd(),Pn)),sr:()=>Promise.resolve().then(()=>(Ld(),Nn)),"sr-Cyrl":()=>Promise.resolve().then(()=>(Rd(),Mn)),"sr-Latn":()=>Promise.resolve().then(()=>(Id(),Ln)),"sr-ME":()=>Promise.resolve().then(()=>(Ud(),In)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(Wd(),Wn)),sv:()=>Promise.resolve().then(()=>(Vd(),qn)),sw:()=>Promise.resolve().then(()=>(qd(),Gn)),ta:()=>Promise.resolve().then(()=>(Hd(),Jn)),te:()=>Promise.resolve().then(()=>(Gd(),Xn)),tg:()=>Promise.resolve().then(()=>(Kd(),Yn)),th:()=>Promise.resolve().then(()=>(Jd(),ea)),ti:()=>Promise.resolve().then(()=>(Zd(),ia)),tk:()=>Promise.resolve().then(()=>(Xd(),na)),tpi:()=>Promise.resolve().then(()=>(Qd(),oa)),tr:()=>Promise.resolve().then(()=>(Yd(),la)),uk:()=>Promise.resolve().then(()=>(tc(),ca)),ur:()=>Promise.resolve().then(()=>(ec(),pa)),uz:()=>Promise.resolve().then(()=>(rc(),va)),vi:()=>Promise.resolve().then(()=>(ic(),ma)),"yue-Hans":()=>Promise.resolve().then(()=>(sc(),wa)),"yue-Hant":()=>Promise.resolve().then(()=>(nc(),_a)),zh:()=>Promise.resolve().then(()=>(ac(),Ea)),"zh-Hans":()=>Promise.resolve().then(()=>(oc(),xa)),"zh-Hant":()=>Promise.resolve().then(()=>(uc(),Da))},Y0=H0({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},Q0);function th(t,e){const r=new CSSStyleSheet;return r.replaceSync(e),t.adoptedStyleSheets=[r,...t.adoptedStyleSheets],Object.assign(()=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(s=>s!==r)},{sheet:r})}var au="ww-permissionsrequest";function te(t){if(!t||typeof t!="object")return!1;const e=Object.getPrototypeOf(t);return e===Object.prototype||e===null}function eh(t){let e=t;for(let r=e.getRootNode();r instanceof ShadowRoot;r=e.getRootNode())e=r.host;return e}function We(t){let e;const r={provide:i=>e=i};return t.dispatchEvent(new CustomEvent(au,{detail:r,bubbles:!0,composed:!0})),e}function rh(t,e){return(We(t)??new ih(eh(t))).can(e)}var ih=class extends su{#t;#e={editing:!1,granted:[]};#r;#n=null;#o="";constructor(t,e={}){super(t,e),this.#t=e}get names(){const t=Object.keys(this.#s);return t.includes("edit")?(it(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),t.filter(e=>e!=="edit")):t}attributeOf(t){const e=this.#t.attribute?.(t);if(e)return e;const r=this.#s[t];if(te(r)&&typeof r.attribute=="string")return r.attribute;const i=this.host.constructor.elementProperties,s=i instanceof Map?i.get(t):void 0,n=te(s)?s.attribute:void 0;return typeof n=="string"?n:t.toLowerCase()}get editing(){return this.#t.editing?this.#t.editing():this.#r?this.#r.editing:this.#i?.editable??this.host.isContentEditable}can(t){return this.editing?!0:t==="edit"?!1:this.names.includes(t)?this.host.hasAttribute(this.attributeOf(t)):this.#r?.can(t)??!1}getSnapshot(){return this.#e}onConnect(){this.#r=this.#t.editing?void 0:We(this.host),this.#r&&this.cleanup(this.#r.subscribe(()=>this.#a(!0))),this.listen(this.host,au,e=>{e.target===this.host&&(e.stopPropagation(),e.detail.provide(this))}),this.cleanup(th(this.root,"[data-ww-can][hidden] { display: none !important; }"));const t=this.#i;t&&this.cleanup(t.subscribe(()=>this.#a())),this.#n=new MutationObserver(()=>this.#a()),this.cleanup(()=>{this.#n?.disconnect(),this.#n=null,this.#o="",this.#r=void 0}),this.#a()}onRefresh(){this.#a()}get#i(){return this.host.widgetRuntime}get#s(){const t=this.host,e=t.permissions;if(te(e))return e;const r=t.constructor.permissions;return te(r)?r:{}}#a(t=!1){const e=this.names,r=["contenteditable",...e.map(o=>this.attributeOf(o))];this.#n&&r.join()!==this.#o&&(this.#o=r.join(),this.#n.observe(this.host,{attributeFilter:r}));const i=this.editing,s=e.filter(o=>this.host.hasAttribute(this.attributeOf(o))),n=this.#e,a=t||i!==n.editing||s.join()!==n.granted.join();a&&(this.#e={editing:i,granted:s});for(const o of this.root.querySelectorAll("[data-ww-can]")){const u=this.can(o.dataset.wwCan);o.dataset.wwCanMode==="disable"?o.inert===u&&(o.inert=!u):!!o.hidden===u&&(o.hidden=!u)}a&&this.notify()}},ee=new WeakMap;function Ve(t,e,r){t.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:r}))}function sh(t){const e=[];for(let r=t;r;)r=r instanceof ShadowRoot?r.host:r.parentNode,r&&e.push(r);return e}function ou(t,e){if(ee.get(t)!==e)return;ee.delete(t),e.watch?.disconnect();const r=t.isConnected?void 0:e.path.find(i=>i.isConnected);Ve(t,"ww-transactionend"),r&&Ve(r,"ww-transactionend",{host:t})}function nh(t,e){if(!(e.watch||!t.isConnected)){e.watch=new MutationObserver(()=>{t.isConnected||ou(t,e)});for(const r of e.path)(r.nodeType===Node.DOCUMENT_NODE||r.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&e.watch.observe(r,{childList:!0,subtree:!0})}}function uu(t,e){let r=ee.get(t);r?r.depth++:(r={depth:1,path:sh(t)},ee.set(t,r),Ve(t,"ww-transactionstart"));const i=r,s=()=>{--i.depth===0&&ou(t,i)};let n;try{n=e()}catch(a){throw s(),a}return n instanceof Promise?(nh(t,i),n.finally(s)):(s(),n)}var ah=["label","description","placeholder"],qe=t=>typeof t.label=="function"||typeof t.description=="function"||!!t.children?.some(qe);function H(t){const{type:e}=t;return e===Boolean||e==="boolean"?"boolean":e===Number||e==="number"?"number":e==="select"&&t.multiple===!0?"list":"string"}var oh=Object.freeze([]);function st(t){const e=H(t);return t.default===void 0?e==="boolean"?!1:e==="list"?oh:void 0:Ge(t,t.default)?.value??t.default}var He=t=>H(t)==="boolean"&&t.default===!0;function re(t,e){const r=t.replace(/[A-Z]/g,i=>`-${i.toLowerCase()}`);return e.attribute??(He(e)?`no-${r}`:r)}function ie(t){const e=r=>r.flatMap(i=>i.children?e(i.children):i.value===void 0?[]:[i]);return e(t.options??[])}function se(t,e){return typeof t!="object"||typeof e!="object"?t===e:t.length===e.length&&t.every((r,i)=>r===e[i])}var lu=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,du=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,cu={date:new RegExp(`^${lu}$`),time:new RegExp(`^${du}$`),"datetime-local":new RegExp(`^${lu}T${du}$`),color:/^#[0-9a-f]{6}$/};function uh(t,e){const{type:r,pattern:i,minlength:s,maxlength:n}=t;if(typeof r=="string"&&cu[r]&&!cu[r].test(e)||s!==void 0&&e.length<s||n!==void 0&&e.length>n)return!1;if(r==="select"){const a=ie(t);if(a.length&&!a.some(o=>o.value===e))return!1}if(i===void 0)return!0;try{return new RegExp(`^(?:${i})$`,"v").test(e)}catch{return!0}}function lh(t,e){const{steps:r,control:i}=t,s=t.min??(i==="duration"?0:-1/0),n=Math.min(Math.max(e,s),t.max??1/0);return r?.length?r.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a):n}function Ge(t,e){switch(H(t)){case"boolean":return typeof e=="boolean"?{value:e}:null;case"number":{const r=typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN;return Number.isFinite(r)?{value:lh(t,r)}:null}case"list":{if(!Array.isArray(e)||!e.every(s=>typeof s=="string"))return null;const r=ie(t).map(s=>s.value);if(r.length&&!e.every(s=>r.includes(s)))return null;const i=r.length?r.filter(s=>e.includes(s)):[...new Set(e)];return{value:Object.freeze(i)}}default:{if(typeof e!="string"&&typeof e!="number")return null;const r=t.type==="color"?String(e).toLowerCase():String(e);return uh(t,r)?{value:r}:null}}}var Ke=t=>t==null||t==="";function ne(t,e,r=st(t)){if(Ke(e))return st(t);const i=Ge(t,e);return i?i.value:r}function hu(t,e){const r=H(t);if(r==="boolean")return e!==null!==He(t);if(r!=="list"||Ke(e))return ne(t,e);let i;try{i=JSON.parse(e)}catch{return st(t)}if(!Array.isArray(i))return st(t);const s=ie(t).map(n=>n.value);return ne(t,i.filter(n=>typeof n=="string"&&(!s.length||s.includes(n))))}function pu(t,e){const r=ne(t,e);return r===void 0||se(r,st(t))?null:typeof r=="boolean"?"":typeof r=="object"?JSON.stringify(r):String(r)}function ae(t,e){if(typeof t!="object")return t;const r=Object.keys(t),i=n=>r.find(a=>a.toLowerCase()===n),s=i(e.toLowerCase())??i(e.toLowerCase().split("-")[0])??"_";return t[s]??t._}function fu(t){if(!Number.isFinite(t)||t<0)return"";const[e,r=""]=t.toFixed(3).split("."),i=Number(e),s=Math.floor(i/3600),n=Math.floor(i/60)%60,a=r.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:String(n)}:${String(i%60).padStart(2,"0")}${a?`.${a}`:""}`}function dh(t){const e=t.trim().split(":"),r=(s,n)=>(n===e.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(s);if(e.length>3||!e.every(r))return;const i=e.map(Number);if(!i.slice(1).some(s=>s>=60))return i.reduce((s,n)=>s*60+n,0)}var ch=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,vu=/^(text|search|url|tel|email|password|textarea)$/,Je=t=>t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement,Ze=(t,e)=>e.control==="duration"&&vu.test(t.type),Xe=(t,e)=>t.type==="range"&&!!e.steps?.length,hh=(t,e)=>t.type==="radio"||t.type==="checkbox"&&e!=="boolean";function xt(t,e,r){t.getAttribute(e)!==r&&t.setAttribute(e,r)}function ph(t,e,r,i){const s=H(e);if(t instanceof HTMLSelectElement&&s==="list")return{value:[...t.selectedOptions].map(a=>a.value)};if(t.type==="checkbox"){const a=t;if(s==="boolean")return{value:a.checked};if(s!=="list")return a.checked?{value:a.value}:{value:null};const o=(Array.isArray(r)?r:[]).filter(u=>u!==a.value);return{value:a.checked?[...o,a.value]:o}}if(t.type==="radio")return t.checked?{value:t.value}:void 0;if(s==="list")return;if(s!=="number")return{value:t.value};if(t.value.trim()==="")return i?{value:null}:void 0;if(Xe(t,e))return{value:e.steps[Number(t.value)]};const n=Ze(t,e)?dh(t.value):Number(t.value);return n===void 0||Number.isNaN(n)?void 0:{value:n}}function gu(t,e,r){const i=H(e),s=Array.isArray(r)?r:[];if(t instanceof HTMLSelectElement&&i==="list")for(const n of t.options)n.selected=s.includes(n.value);else if(t.type==="checkbox"||t.type==="radio"){const n=t;n.checked=i==="boolean"?r===!0:i==="list"?s.includes(n.value):n.value===String(r??"")}else{let n=String(r??"");typeof r=="number"&&Xe(t,e)?n=String(e.steps.indexOf(r)):typeof r=="number"&&Ze(t,e)&&(n=fu(r)),t.value!==n&&(t.value=n)}}function fh(t){if(t.hasAttribute("aria-labelledby"))return!0;for(const e of t.labels??[]){const r=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let i=r.nextNode();i;i=r.nextNode())if(!t.contains(i)&&i.nodeValue?.trim())return!0}return!1}var vh=new Set([Object,Array,"object","array"]),gh=class extends su{#t;#e;#r={values:{},disabled:{}};#n="";#o=new Map;#i=new WeakMap;#s=null;#a=new Map;#m=!1;constructor(t,e={}){super(t,e),this.#t=e,this.#e=new X0(t,Y0,e.messages)}get declarations(){return this.#t.declarations??this.host.constructor.settings??{}}get language(){return this.#e.language}get(t){const e=this.declarations[t];if(!e)return;const r=this.host.getAttribute(re(t,e)),i=this.#o.get(t);if(i&&i.text===r)return i.value;const s=hu(e,r);return this.#o.set(t,{text:r,value:s}),s}set(t,e){const r=this.declarations[t];if(!r)return!1;const i=Ke(e)?{value:st(r)}:Ge(r,e);if(!i)return!1;if(se(i.value,this.get(t)))return!0;const s=re(t,r),n=pu(r,i.value),{rendered:a}=this.#t;return uu(this.host,()=>(n===null?this.host.removeAttribute(s):this.host.setAttribute(s,n),a?.())),!0}disabledOf(t){const e=this.declarations[t]?.disabled;return e?.(this.host)||!1}labelOf(t,e){const r=this.declarations[t];if(e===void 0)return ae(this.#u(r?.label),this.language)??t;const i=r?ie(r).find(s=>s.value===e):void 0;return ae(this.#u(i?.label),this.language)??e}#u(t){return typeof t=="function"?t(this.host):t}#f(t){return t.some(qe)?t.map(({label:e,description:r,children:i,...s})=>({...s,...e===void 0?{}:{label:this.#u(e)},...r===void 0?{}:{description:this.#u(r)},...i?{children:this.#f(i)}:{}})):t}#d(t){const e=ah.filter(i=>typeof t[i]=="function").map(i=>[i,this.#u(t[i])]),r=t.options?.some(qe)?[["options",this.#f(t.options)]]:[];return Object.fromEntries([...e,...r])}editorOptions(){const t=this.#t.negativeBooleans==="property",e=Object.entries(this.declarations).map(([r,i])=>{const{default:s,disabled:n,...a}=i,o=this.disabledOf(r),u=re(r,i),d=He(i)?t?{attribute:!1}:{attribute:u,inverted:!0}:{attribute:u},v=o?o===!0?{disabled:!0}:{disabled:!0,disabledReason:o}:{};return[r,{...a,...this.#d(i),...d,...v}]});return Object.fromEntries(e)}defineProperties(t=this.host){for(const e of Object.keys(this.declarations))Object.defineProperty(t,e,{get:()=>this.get(e),set:r=>void this.set(e,r),configurable:!0,enumerable:!0})}getSnapshot(){return this.#r}onConnect(){this.#C();const t=new MutationObserver(()=>this.#v());t.observe(this.host,{attributes:!0}),this.cleanup(()=>t.disconnect()),this.cleanup(nu(this.host,()=>this.#v())),this.cleanup(this.#e.follow(()=>this.#v())),this.listen(this.root,"input",e=>this.#w(e,!1)),this.listen(this.root,"change",e=>this.#w(e,!0)),this.listen(this.root,"focusout",e=>{this.#s&&e.target===this.#s.control&&this.#x(this.#s.control)}),this.cleanup(()=>{this.#_();for(const e of this.#a.values())e.remove();this.#a.clear(),this.#o.clear(),this.#m=!1}),this.#n=this.#c(),this.#v()}onRefresh(){this.#v()}#C(){const{host:t}=this,e=t.constructor,r=t.optionGroups??e.optionGroups??{};for(const[i,s]of Object.entries(this.declarations)){const n=Object.getOwnPropertyDescriptor(t,i);n&&"value"in n&&it(e,`setting-shadowed:${i}`,`<${t.localName}>: a class field named "${i}" shadows the setting of that name. Remove the field; the setting provides the property.`),vh.has(s.type)&&it(e,`setting-type:${i}`,`<${t.localName}>: the setting "${i}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),s.group!==void 0&&!Object.hasOwn(r,s.group)&&it(e,`setting-group:${s.group}`,`<${t.localName}>: the setting "${i}" names the group "${s.group}", which is not declared in static optionGroups.`)}}#c(){const t=Object.entries(this.declarations);return JSON.stringify([this.language,t.map(([e])=>this.disabledOf(e)),t.map(([,e])=>this.#d(e))])}#v(){const t=Object.keys(this.declarations),e=Object.fromEntries(t.map(u=>[u,this.get(u)])),r=Object.fromEntries(t.map(u=>[u,this.disabledOf(u)]).filter(([,u])=>u)),i=this.#r,s=!t.every(u=>u in i.values&&se(e[u],i.values[u]))||JSON.stringify(r)!==JSON.stringify(i.disabled);s&&(this.#r={values:e,disabled:r});const n=this.#c();n!==this.#n&&(this.#n=n,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:a}=this;for(const u of a.querySelectorAll("[data-ww-setting-label]"))this.#b(u);const o=[...a.querySelectorAll("[data-ww-setting]")].filter(Je);for(const u of o)this.#p(u,!1);this.#h(o),s&&this.notify()}#h(t){this.#m||!t.some(e=>e.closest("[data-ww-can]"))||(this.#m=!0,!We(this.host)&&it(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#l(t,e,r){const i=this.#i.get(t)?.get(e),s=t.getAttribute(e);if(s!==null&&s!==i)return;if(r===null){s!==null&&t.removeAttribute(e),this.#i.get(t)?.delete(e);return}xt(t,e,r),(this.#i.get(t)??this.#i.set(t,new Map).get(t)).set(e,r)}#b(t){const[e,r]=t.dataset.wwSettingLabel.split("=",2);if(!this.declarations[e])return;const i=this.#i.get(t)?.get("text");if(t.childNodes.length&&t.textContent!==i)return;const s=this.labelOf(e,r);t.textContent!==s&&(t.textContent=s),(this.#i.get(t)??this.#i.set(t,new Map).get(t)).set("text",s)}#p(t,e){const r=t.dataset.wwSetting,i=this.declarations[r];if(!i){it(this.host.constructor,`setting-unknown:${r}`,`<${this.host.localName}>: data-ww-setting="${r}" names no declared setting.`);return}const s=H(i);this.#E(t,i,s),t instanceof HTMLSelectElement&&this.#y(t,i),t.type==="color"&&this.#g(t,r,i),!e&&ch.test(t.type)&&this.root.activeElement===t||(gu(t,i,this.get(r)),t.setCustomValidity(""));const a=this.disabledOf(r);t.disabled!==!!a&&(t.disabled=!!a);const o=a&&a!==!0?ae(a,this.language)??null:null;this.#l(t,"aria-description",o),this.#l(t,"title",o);const u=fh(t)?null:hh(t,s)?this.labelOf(r,t.value):this.labelOf(r);this.#l(t,"aria-label",u)}#E(t,e,r){if(r==="number"&&(t.type==="number"||t.type==="range")){const{steps:i}=e,s=Xe(t,e),n=s?{min:0,max:i.length-1,step:1}:{min:e.min,max:e.max,step:e.step};for(const[u,d]of Object.entries(n))d!==void 0&&xt(t,u,String(d));if(n.step===void 0&&this.#l(t,"step","any"),t.type!=="range")return;const a=this.get(t.dataset.wwSetting),o=typeof a!="number"?null:e.control==="duration"?fu(a):e.unit?`${a} ${e.unit}`:s?String(a):null;this.#l(t,"aria-valuetext",o)}else if(r==="string"&&vu.test(t.type)){const{pattern:i,minlength:s,maxlength:n}=e;i!==void 0&&t.localName==="input"&&xt(t,"pattern",i),s!==void 0&&xt(t,"minlength",String(s)),n!==void 0&&xt(t,"maxlength",String(n))}}#y(t,e){if([...t.children].some(l=>!l.hasAttribute("data-ww-choice")))return;const{language:r}=this,i=l=>ae(l.label,r)??l.value??"",s=e.unit?` ${e.unit}`:"",n=H(e)==="number"?(e.steps??[]).map(l=>({value:String(l),label:`${l}${s}`})):this.#f(e.options??[]),a=l=>l.children?l.children.flatMap(a):l.value===void 0?[]:[l],o=JSON.stringify([r,n]);if(this.#i.get(t)?.get("choices")===o&&t.options.length===n.flatMap(a).length)return;const u=t.ownerDocument,d=l=>{const h=u.createElement("option");return h.setAttribute("data-ww-choice",""),h.value=l.value,h.textContent=i(l),h};t.replaceChildren(...n.flatMap(l=>{if(!l.children)return l.value===void 0?[]:[d(l)];const h=u.createElement("optgroup");return h.setAttribute("data-ww-choice",""),h.label=i(l),h.append(...a(l).map(d)),[h]})),(this.#i.get(t)??this.#i.set(t,new Map).get(t)).set("choices",o)}#g(t,e,r){const i=r.swatches??[],s=`ww-swatches-${e}`,n=t.getAttribute("list");if(n!==null&&n!==this.#i.get(t)?.get("list"))return;let a=this.#a.get(e);if(!i.length){a?.remove(),this.#a.delete(e),this.#l(t,"list",null);return}a||(a=t.ownerDocument.createElement("datalist"),a.id=s,a.setAttribute("data-ww-swatches",""),this.#a.set(e,a)),[...a.options].map(o=>o.value).join()!==i.join()&&a.replaceChildren(...i.map(o=>{const u=t.ownerDocument.createElement("option");return u.value=o,u})),a.parentNode!==this.root&&this.root.append(a),this.#l(t,"list",s)}#w(t,e){const r=t.target.closest?.("[data-ww-setting]");if(!Je(r))return;const i=r.dataset.wwSetting,s=this.declarations[i];if(!s)return;const n=r.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(i)||n&&!rh(this.host,n)){this.#s?.control===r&&this.#_(),gu(r,s,this.get(i));return}const a=ph(r,s,this.get(i),e);if(a){this.#A(r);const o=this.set(i,a.value);r.setCustomValidity(o?"":this.#e.current.invalid)}else H(s)==="number"&&r.value.trim()!==""&&Ze(r,s)&&r.setCustomValidity(this.#e.current.invalidDuration);e&&this.#x(r)}#A(t){if(this.#s&&this.#s.control!==t&&this.#_(),!this.#s){let e;uu(this.host,()=>new Promise(r=>e=r)),this.#s={control:t,close:e,timer:void 0}}clearTimeout(this.#s.timer),this.#s.timer=setTimeout(()=>this.#_(),this.#t.entryTimeout??5e3)}#x(t){this.#_();const e=t.dataset.wwSetting;for(const r of this.root.querySelectorAll("[data-ww-setting]"))Je(r)&&r.dataset.wwSetting===e&&this.#p(r,!0)}#_(){const t=this.#s;if(!t)return;this.#s=null,clearTimeout(t.timer);const e=this.connected?this.#t.rendered?.():void 0;e?e.then(t.close,t.close):t.close()}},Qe=new WeakMap,mu=new WeakSet;function mh(t,e,r){const i={attribute:re(e,r),reflect:!0,noAccessor:!0,converter:{fromAttribute:s=>hu(r,s),toAttribute:s=>pu(r,s)}};t.createProperty(e,i),Object.defineProperty(t.prototype,e,{get(){const s=Qe.get(this);return s&&e in s?s[e]:st(r)},set(s){const n=this[e],a=ne(r,s,n);if(se(a,n))return;const o=Qe.get(this)??Qe.set(this,{}).get(this);o[e]=a,this.requestUpdate(e,n)},configurable:!0,enumerable:!0})}function bh(t,e,r={}){class i extends t{static settings=e;static finalize(){if(!mu.has(this)){mu.add(this);const n=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[a,o]of Object.entries(n??{}))mh(this,a,o)}t.finalize.call(this)}settingsCore=new gh(this,{...r,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...n){super(...n);const a=this.constructor;for(const u of Object.keys(a.settings??{}))this.requestUpdate(u,void 0,{...a.getPropertyOptions(u),reflect:!1});const o=this.settingsCore;this.addController({hostConnected:()=>o.connect(),hostDisconnected:()=>o.disconnect(),hostUpdated:()=>o.refresh()})}get options(){return{...Kt(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return i}var wh=I`
  :host {
    --track-width: 2px;
    --track-color: rgb(128 128 128 / 25%);
    --indicator-color: var(--sl-color-primary-600);
    --speed: 2s;

    display: inline-flex;
    width: 1em;
    height: 1em;
    flex: none;
  }

  .spinner {
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
  }

  .spinner__track,
  .spinner__indicator {
    fill: none;
    stroke-width: var(--track-width);
    r: calc(0.5em - var(--track-width) / 2);
    cx: 0.5em;
    cy: 0.5em;
    transform-origin: 50% 50%;
  }

  .spinner__track {
    stroke: var(--track-color);
    transform-origin: 0% 0%;
  }

  .spinner__indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: 150% 75%;
    animation: spin var(--speed) linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
      stroke-dasharray: 0.05em, 3em;
    }

    50% {
      transform: rotate(450deg);
      stroke-dasharray: 1.375em, 1.375em;
    }

    100% {
      transform: rotate(1080deg);
      stroke-dasharray: 0.05em, 3em;
    }
  }
`,Ye=new Set,vt=new Map,G,tr="ltr",er="en",bu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(bu){const t=new MutationObserver(yu);tr=document.documentElement.dir||"ltr",er=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function wu(...t){t.map(e=>{const r=e.$code.toLowerCase();vt.has(r)?vt.set(r,Object.assign(Object.assign({},vt.get(r)),e)):vt.set(r,e),G||(G=e)}),yu()}function yu(){bu&&(tr=document.documentElement.dir||"ltr",er=document.documentElement.lang||navigator.language),[...Ye.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var yh=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Ye.add(this.host)}hostDisconnected(){Ye.delete(this.host)}dir(){return`${this.host.dir||tr}`.toLowerCase()}lang(){const t=`${this.host.lang||er}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return G?G.$code.toLowerCase():"en"}}getTranslationData(t){var e,r;let i;try{i=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const s=i.language.toLowerCase(),n=(r=(e=i.region)===null||e===void 0?void 0:e.toLowerCase())!==null&&r!==void 0?r:"",a=vt.get(`${s}-${n}`),o=vt.get(s);return{locale:i,language:s,region:n,primary:a,secondary:o}}exists(t,e){var r;const{primary:i,secondary:s}=this.getTranslationData((r=e.lang)!==null&&r!==void 0?r:this.lang());return e=Object.assign({includeFallback:!1},e),!!(i&&i[t]||s&&s[t]||e.includeFallback&&G&&G[t])}term(t,...e){const{primary:r,secondary:i}=this.getTranslationData(this.lang());let s;if(r&&r[t])s=r[t];else if(i&&i[t])s=i[t];else if(G&&G[t])s=G[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof s=="function"?s(...e):s}date(t,e){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),e).format(t)}number(t,e){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),e).format(t)}relativeTime(t,e,r){return new Intl.RelativeTimeFormat(this.lang(),r).format(t,e)}},_u={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};wu(_u);var _h=_u,Cu=class extends yh{};wu(_h);var oe=I`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden] {
    display: none !important;
  }
`,Eu=Object.defineProperty,Ch=Object.defineProperties,Eh=Object.getOwnPropertyDescriptor,Ah=Object.getOwnPropertyDescriptors,Au=Object.getOwnPropertySymbols,xh=Object.prototype.hasOwnProperty,$h=Object.prototype.propertyIsEnumerable,xu=t=>{throw TypeError(t)},$u=(t,e,r)=>e in t?Eu(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,$t=(t,e)=>{for(var r in e||(e={}))xh.call(e,r)&&$u(t,r,e[r]);if(Au)for(var r of Au(e))$h.call(e,r)&&$u(t,r,e[r]);return t},Du=(t,e)=>Ch(t,Ah(e)),w=(t,e,r,i)=>{for(var s=i>1?void 0:i?Eh(e,r):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(s=(i?a(e,r,s):a(s))||s);return i&&s&&Eu(e,r,s),s},ku=(t,e,r)=>e.has(t)||xu("Cannot "+r),Dh=(t,e,r)=>(ku(t,e,"read from private field"),r?r.call(t):e.get(t)),kh=(t,e,r)=>e.has(t)?xu("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),Bh=(t,e,r,i)=>(ku(t,e,"write to private field"),i?i.call(t,r):e.set(t,r),r),Sh=t=>(e,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},Oh={attribute:!0,type:String,converter:Tt,reflect:!1,hasChanged:ge},jh=(t=Oh,e,r)=>{const{kind:i,metadata:s}=r;let n=globalThis.litPropertyMetadata.get(s);if(n===void 0&&globalThis.litPropertyMetadata.set(s,n=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(r.name,t),i==="accessor"){const{name:a}=r;return{set(o){const u=e.get.call(this);e.set.call(this,o),this.requestUpdate(a,u,t,!0,o)},init(o){return o!==void 0&&this.C(a,void 0,t,o),o}}}if(i==="setter"){const{name:a}=r;return function(o){const u=this[a];e.call(this,o),this.requestUpdate(a,u,t,!0,o)}}throw Error("Unsupported decorator location: "+i)};function C(t){return(e,r)=>typeof r=="object"?jh(t,e,r):((i,s,n)=>{const a=s.hasOwnProperty(n);return s.constructor.createProperty(n,i),a?Object.getOwnPropertyDescriptor(s,n):void 0})(t,e,r)}function L(t){return C({...t,state:!0,attribute:!1})}var Bu=(t,e,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,r),r);function rr(t,e){return(r,i,s)=>{const n=a=>a.renderRoot?.querySelector(t)??null;if(e){const{get:a,set:o}=typeof i=="object"?r:s??(()=>{const u=Symbol();return{get(){return this[u]},set(d){this[u]=d}}})();return Bu(r,i,{get(){let u=a.call(this);return u===void 0&&(u=n(this),(u!==null||this.hasUpdated)&&o.call(this,u)),u}})}return Bu(r,i,{get(){return n(this)}})}}var ue,Z=class extends et{constructor(){super(),kh(this,ue,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){const r=new CustomEvent(t,$t({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(r),r}static define(t,e=this,r={}){const i=customElements.get(t);if(!i){try{customElements.define(t,e,r)}catch{customElements.define(t,class extends e{},r)}return}let s=" (unknown version)",n=s;"version"in e&&e.version&&(s=" v"+e.version),"version"in i&&i.version&&(n=" v"+i.version),!(s&&n&&s===n)&&console.warn(`Attempted to register <${t}>${s}, but <${t}>${n} has already been registered.`)}attributeChangedCallback(t,e,r){Dh(this,ue)||(this.constructor.elementProperties.forEach((i,s)=>{i.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),Bh(this,ue,!0)),super.attributeChangedCallback(t,e,r)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,r)=>{t.has(r)&&this[r]==null&&(this[r]=e)})}};ue=new WeakMap,Z.version="2.20.1",Z.dependencies={},w([C()],Z.prototype,"dir",2),w([C()],Z.prototype,"lang",2);var ir=class extends Z{constructor(){super(...arguments),this.localize=new Cu(this)}render(){return m`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};ir.styles=[oe,wh];var Dt=new WeakMap,kt=new WeakMap,Bt=new WeakMap,sr=new WeakSet,le=new WeakMap,Ph=class{constructor(t,e){this.handleFormData=r=>{const i=this.options.disabled(this.host),s=this.options.name(this.host),n=this.options.value(this.host),a=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!i&&!a&&typeof s=="string"&&s.length>0&&typeof n<"u"&&(Array.isArray(n)?n.forEach(o=>{r.formData.append(s,o.toString())}):r.formData.append(s,n.toString()))},this.handleFormSubmit=r=>{var i;const s=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&((i=Dt.get(this.form))==null||i.forEach(a=>{this.setUserInteracted(a,!0)})),this.form&&!this.form.noValidate&&!s&&!n(this.host)&&(r.preventDefault(),r.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),le.set(this.host,[])},this.handleInteraction=r=>{const i=le.get(this.host);i.includes(r.type)||i.push(r.type),i.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const r=this.form.querySelectorAll("*");for(const i of r)if(typeof i.checkValidity=="function"&&!i.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const r=this.form.querySelectorAll("*");for(const i of r)if(typeof i.reportValidity=="function"&&!i.reportValidity())return!1}return!0},(this.host=t).addController(this),this.options=$t({form:r=>{const i=r.form;if(i){const n=r.getRootNode().querySelector(`#${i}`);if(n)return n}return r.closest("form")},name:r=>r.name,value:r=>r.value,defaultValue:r=>r.defaultValue,disabled:r=>{var i;return(i=r.disabled)!=null?i:!1},reportValidity:r=>typeof r.reportValidity=="function"?r.reportValidity():!0,checkValidity:r=>typeof r.checkValidity=="function"?r.checkValidity():!0,setValue:(r,i)=>r.value=i,assumeInteractionOn:["sl-input"]},e)}hostConnected(){const t=this.options.form(this.host);t&&this.attachForm(t),le.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),le.delete(this.host),this.options.assumeInteractionOn.forEach(t=>{this.host.removeEventListener(t,this.handleInteraction)})}hostUpdated(){const t=this.options.form(this.host);t||this.detachForm(),t&&this.form!==t&&(this.detachForm(),this.attachForm(t)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(t){t?(this.form=t,Dt.has(this.form)?Dt.get(this.form).add(this.host):Dt.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),kt.has(this.form)||(kt.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Bt.has(this.form)||(Bt.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const t=Dt.get(this.form);t&&(t.delete(this.host),t.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),kt.has(this.form)&&(this.form.reportValidity=kt.get(this.form),kt.delete(this.form)),Bt.has(this.form)&&(this.form.checkValidity=Bt.get(this.form),Bt.delete(this.form)),this.form=void 0))}setUserInteracted(t,e){e?sr.add(t):sr.delete(t),t.requestUpdate()}doAction(t,e){if(this.form){const r=document.createElement("button");r.type=t,r.style.position="absolute",r.style.width="0",r.style.height="0",r.style.clipPath="inset(50%)",r.style.overflow="hidden",r.style.whiteSpace="nowrap",e&&(r.name=e.name,r.value=e.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(i=>{e.hasAttribute(i)&&r.setAttribute(i,e.getAttribute(i))})),this.form.append(r),r.click(),r.remove()}}getForm(){var t;return(t=this.form)!=null?t:null}reset(t){this.doAction("reset",t)}submit(t){this.doAction("submit",t)}setValidity(t){const e=this.host,r=!!sr.has(e),i=!!e.required;e.toggleAttribute("data-required",i),e.toggleAttribute("data-optional",!i),e.toggleAttribute("data-invalid",!t),e.toggleAttribute("data-valid",t),e.toggleAttribute("data-user-invalid",!t&&r),e.toggleAttribute("data-user-valid",t&&r)}updateValidity(){const t=this.host;this.setValidity(t.validity.valid)}emitInvalidEvent(t){const e=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||e.preventDefault(),this.host.dispatchEvent(e)||t?.preventDefault()}},nr=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),fp=Object.freeze(Du($t({},nr),{valid:!1,valueMissing:!0})),vp=Object.freeze(Du($t({},nr),{valid:!1,customError:!0})),Fh=I`
  :host {
    display: inline-block;
    position: relative;
    width: auto;
    cursor: pointer;
  }

  .button {
    display: inline-flex;
    align-items: stretch;
    justify-content: center;
    width: 100%;
    border-style: solid;
    border-width: var(--sl-input-border-width);
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-font-weight-semibold);
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    padding: 0;
    transition:
      var(--sl-transition-x-fast) background-color,
      var(--sl-transition-x-fast) color,
      var(--sl-transition-x-fast) border,
      var(--sl-transition-x-fast) box-shadow;
    cursor: inherit;
  }

  .button::-moz-focus-inner {
    border: 0;
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* When disabled, prevent mouse events from bubbling up from children */
  .button--disabled * {
    pointer-events: none;
  }

  .button__prefix,
  .button__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .button__label {
    display: inline-block;
  }

  .button__label::slotted(sl-icon) {
    vertical-align: -2px;
  }

  /*
   * Standard buttons
   */

  /* Default */
  .button--standard.button--default {
    background-color: var(--sl-color-neutral-0);
    border-color: var(--sl-input-border-color);
    color: var(--sl-color-neutral-700);
  }

  .button--standard.button--default:hover:not(.button--disabled) {
    background-color: var(--sl-color-primary-50);
    border-color: var(--sl-color-primary-300);
    color: var(--sl-color-primary-700);
  }

  .button--standard.button--default:active:not(.button--disabled) {
    background-color: var(--sl-color-primary-100);
    border-color: var(--sl-color-primary-400);
    color: var(--sl-color-primary-700);
  }

  /* Primary */
  .button--standard.button--primary {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--primary:hover:not(.button--disabled) {
    background-color: var(--sl-color-primary-500);
    border-color: var(--sl-color-primary-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--primary:active:not(.button--disabled) {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  /* Success */
  .button--standard.button--success {
    background-color: var(--sl-color-success-600);
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--success:hover:not(.button--disabled) {
    background-color: var(--sl-color-success-500);
    border-color: var(--sl-color-success-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--success:active:not(.button--disabled) {
    background-color: var(--sl-color-success-600);
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  /* Neutral */
  .button--standard.button--neutral {
    background-color: var(--sl-color-neutral-600);
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--neutral:hover:not(.button--disabled) {
    background-color: var(--sl-color-neutral-500);
    border-color: var(--sl-color-neutral-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--neutral:active:not(.button--disabled) {
    background-color: var(--sl-color-neutral-600);
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  /* Warning */
  .button--standard.button--warning {
    background-color: var(--sl-color-warning-600);
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }
  .button--standard.button--warning:hover:not(.button--disabled) {
    background-color: var(--sl-color-warning-500);
    border-color: var(--sl-color-warning-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--warning:active:not(.button--disabled) {
    background-color: var(--sl-color-warning-600);
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }

  /* Danger */
  .button--standard.button--danger {
    background-color: var(--sl-color-danger-600);
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--danger:hover:not(.button--disabled) {
    background-color: var(--sl-color-danger-500);
    border-color: var(--sl-color-danger-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--danger:active:not(.button--disabled) {
    background-color: var(--sl-color-danger-600);
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  /*
   * Outline buttons
   */

  .button--outline {
    background: none;
    border: solid 1px;
  }

  /* Default */
  .button--outline.button--default {
    border-color: var(--sl-input-border-color);
    color: var(--sl-color-neutral-700);
  }

  .button--outline.button--default:hover:not(.button--disabled),
  .button--outline.button--default.button--checked:not(.button--disabled) {
    border-color: var(--sl-color-primary-600);
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--default:active:not(.button--disabled) {
    border-color: var(--sl-color-primary-700);
    background-color: var(--sl-color-primary-700);
    color: var(--sl-color-neutral-0);
  }

  /* Primary */
  .button--outline.button--primary {
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-primary-600);
  }

  .button--outline.button--primary:hover:not(.button--disabled),
  .button--outline.button--primary.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--primary:active:not(.button--disabled) {
    border-color: var(--sl-color-primary-700);
    background-color: var(--sl-color-primary-700);
    color: var(--sl-color-neutral-0);
  }

  /* Success */
  .button--outline.button--success {
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-success-600);
  }

  .button--outline.button--success:hover:not(.button--disabled),
  .button--outline.button--success.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--success:active:not(.button--disabled) {
    border-color: var(--sl-color-success-700);
    background-color: var(--sl-color-success-700);
    color: var(--sl-color-neutral-0);
  }

  /* Neutral */
  .button--outline.button--neutral {
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-600);
  }

  .button--outline.button--neutral:hover:not(.button--disabled),
  .button--outline.button--neutral.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--neutral:active:not(.button--disabled) {
    border-color: var(--sl-color-neutral-700);
    background-color: var(--sl-color-neutral-700);
    color: var(--sl-color-neutral-0);
  }

  /* Warning */
  .button--outline.button--warning {
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-warning-600);
  }

  .button--outline.button--warning:hover:not(.button--disabled),
  .button--outline.button--warning.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--warning:active:not(.button--disabled) {
    border-color: var(--sl-color-warning-700);
    background-color: var(--sl-color-warning-700);
    color: var(--sl-color-neutral-0);
  }

  /* Danger */
  .button--outline.button--danger {
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-danger-600);
  }

  .button--outline.button--danger:hover:not(.button--disabled),
  .button--outline.button--danger.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--danger:active:not(.button--disabled) {
    border-color: var(--sl-color-danger-700);
    background-color: var(--sl-color-danger-700);
    color: var(--sl-color-neutral-0);
  }

  @media (forced-colors: active) {
    .button.button--outline.button--checked:not(.button--disabled) {
      outline: solid 2px transparent;
    }
  }

  /*
   * Text buttons
   */

  .button--text {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-600);
  }

  .button--text:hover:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-500);
  }

  .button--text:focus-visible:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-500);
  }

  .button--text:active:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-700);
  }

  /*
   * Size modifiers
   */

  .button--small {
    height: auto;
    min-height: var(--sl-input-height-small);
    font-size: var(--sl-button-font-size-small);
    line-height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-small);
  }

  .button--medium {
    height: auto;
    min-height: var(--sl-input-height-medium);
    font-size: var(--sl-button-font-size-medium);
    line-height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-medium);
  }

  .button--large {
    height: auto;
    min-height: var(--sl-input-height-large);
    font-size: var(--sl-button-font-size-large);
    line-height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-large);
  }

  /*
   * Pill modifier
   */

  .button--pill.button--small {
    border-radius: var(--sl-input-height-small);
  }

  .button--pill.button--medium {
    border-radius: var(--sl-input-height-medium);
  }

  .button--pill.button--large {
    border-radius: var(--sl-input-height-large);
  }

  /*
   * Circle modifier
   */

  .button--circle {
    padding-left: 0;
    padding-right: 0;
  }

  .button--circle.button--small {
    width: var(--sl-input-height-small);
    border-radius: 50%;
  }

  .button--circle.button--medium {
    width: var(--sl-input-height-medium);
    border-radius: 50%;
  }

  .button--circle.button--large {
    width: var(--sl-input-height-large);
    border-radius: 50%;
  }

  .button--circle .button__prefix,
  .button--circle .button__suffix,
  .button--circle .button__caret {
    display: none;
  }

  /*
   * Caret modifier
   */

  .button--caret .button__suffix {
    display: none;
  }

  .button--caret .button__caret {
    height: auto;
  }

  /*
   * Loading modifier
   */

  .button--loading {
    position: relative;
    cursor: wait;
  }

  .button--loading .button__prefix,
  .button--loading .button__label,
  .button--loading .button__suffix,
  .button--loading .button__caret {
    visibility: hidden;
  }

  .button--loading sl-spinner {
    --indicator-color: currentColor;
    position: absolute;
    font-size: 1em;
    height: 1em;
    width: 1em;
    top: calc(50% - 0.5em);
    left: calc(50% - 0.5em);
  }

  /*
   * Badges
   */

  .button ::slotted(sl-badge) {
    position: absolute;
    top: 0;
    right: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  .button--rtl ::slotted(sl-badge) {
    right: auto;
    left: 0;
    translate: -50% -50%;
  }

  /*
   * Button spacing
   */

  .button--has-label.button--small .button__label {
    padding: 0 var(--sl-spacing-small);
  }

  .button--has-label.button--medium .button__label {
    padding: 0 var(--sl-spacing-medium);
  }

  .button--has-label.button--large .button__label {
    padding: 0 var(--sl-spacing-large);
  }

  .button--has-prefix.button--small {
    padding-inline-start: var(--sl-spacing-x-small);
  }

  .button--has-prefix.button--small .button__label {
    padding-inline-start: var(--sl-spacing-x-small);
  }

  .button--has-prefix.button--medium {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--medium .button__label {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--large {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--large .button__label {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-suffix.button--small,
  .button--caret.button--small {
    padding-inline-end: var(--sl-spacing-x-small);
  }

  .button--has-suffix.button--small .button__label,
  .button--caret.button--small .button__label {
    padding-inline-end: var(--sl-spacing-x-small);
  }

  .button--has-suffix.button--medium,
  .button--caret.button--medium {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--medium .button__label,
  .button--caret.button--medium .button__label {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--large,
  .button--caret.button--large {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--large .button__label,
  .button--caret.button--large .button__label {
    padding-inline-end: var(--sl-spacing-small);
  }

  /*
   * Button groups support a variety of button types (e.g. buttons with tooltips, buttons as dropdown triggers, etc.).
   * This means buttons aren't always direct descendants of the button group, thus we can't target them with the
   * ::slotted selector. To work around this, the button group component does some magic to add these special classes to
   * buttons and we style them here instead.
   */

  :host([data-sl-button-group__button--first]:not([data-sl-button-group__button--last])) .button {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([data-sl-button-group__button--inner]) .button {
    border-radius: 0;
  }

  :host([data-sl-button-group__button--last]:not([data-sl-button-group__button--first])) .button {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* All except the first */
  :host([data-sl-button-group__button]:not([data-sl-button-group__button--first])) {
    margin-inline-start: calc(-1 * var(--sl-input-border-width));
  }

  /* Add a visual separator between solid buttons */
  :host(
      [data-sl-button-group__button]:not(
          [data-sl-button-group__button--first],
          [data-sl-button-group__button--radio],
          [variant='default']
        ):not(:hover)
    )
    .button:after {
    content: '';
    position: absolute;
    top: 0;
    inset-inline-start: 0;
    bottom: 0;
    border-left: solid 1px rgb(128 128 128 / 33%);
    mix-blend-mode: multiply;
  }

  /* Bump hovered, focused, and checked buttons up so their focus ring isn't clipped */
  :host([data-sl-button-group__button--hover]) {
    z-index: 1;
  }

  /* Focus and checked are always on top */
  :host([data-sl-button-group__button--focus]),
  :host([data-sl-button-group__button][checked]) {
    z-index: 2;
  }
`,Nh=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=r=>{const i=r.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},ar="";function Su(t){ar=t}function Th(t=""){if(!ar){const e=[...document.getElementsByTagName("script")],r=e.find(i=>i.hasAttribute("data-shoelace"));if(r)Su(r.getAttribute("data-shoelace"));else{const i=e.find(n=>/shoelace(\.min)?\.js($|\?)/.test(n.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(n.src));let s="";i&&(s=i.getAttribute("src")),Su(s.split("/").slice(0,-1).join("/"))}}return ar.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var Mh={name:"default",resolver:t=>Th(`assets/icons/${t}.svg`)},zh=Mh,Ou={caret:`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-left" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
    </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-copy" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V2Zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H6ZM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1H2Z"/>
    </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye" viewBox="0 0 16 16">
      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
    </svg>
  `,"eye-slash":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-slash" viewBox="0 0 16 16">
      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
      <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
    </svg>
  `,eyedropper:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eyedropper" viewBox="0 0 16 16">
      <path d="M13.354.646a1.207 1.207 0 0 0-1.708 0L8.5 3.793l-.646-.647a.5.5 0 1 0-.708.708L8.293 5l-7.147 7.146A.5.5 0 0 0 1 12.5v1.793l-.854.853a.5.5 0 1 0 .708.707L1.707 15H3.5a.5.5 0 0 0 .354-.146L11 7.707l1.146 1.147a.5.5 0 0 0 .708-.708l-.647-.646 3.147-3.146a1.207 1.207 0 0 0 0-1.708l-2-2zM2 12.707l7-7L10.293 7l-7 7H2v-1.293z"></path>
    </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-grip-vertical" viewBox="0 0 16 16">
      <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"></path>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"person-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-fill" viewBox="0 0 16 16">
      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
    </svg>
  `,"play-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-play-fill" viewBox="0 0 16 16">
      <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
    </svg>
  `,"pause-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pause-fill" viewBox="0 0 16 16">
      <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5zm5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5z"></path>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `,"star-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
    </svg>
  `,"x-lg":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-lg" viewBox="0 0 16 16">
      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
    </svg>
  `,"x-circle-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle-fill" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"></path>
    </svg>
  `},Lh={name:"system",resolver:t=>t in Ou?`data:image/svg+xml,${encodeURIComponent(Ou[t])}`:""},Rh=Lh,Ih=[zh,Rh],or=[];function Uh(t){or.push(t)}function Wh(t){or=or.filter(e=>e!==t)}function ju(t){return Ih.find(e=>e.name===t)}var Vh=I`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`;function ur(t,e){const r=$t({waitUntilFirstUpdate:!1},e);return(i,s)=>{const{update:n}=i,a=Array.isArray(t)?t:[t];i.update=function(o){a.forEach(u=>{const d=u;if(o.has(d)){const v=o.get(d),l=this[d];v!==l&&(!r.waitUntilFirstUpdate||this.hasUpdated)&&this[s](v,l)}}),n.call(this,o)}}}var St=Symbol(),de=Symbol(),lr,dr=new Map,U=class extends Z{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var r;let i;if(e?.spriteSheet)return this.svg=m`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(i=await fetch(t,{mode:"cors"}),!i.ok)return i.status===410?St:de}catch{return de}try{const s=document.createElement("div");s.innerHTML=await i.text();const n=s.firstElementChild;if(((r=n?.tagName)==null?void 0:r.toLowerCase())!=="svg")return St;lr||(lr=new DOMParser);const o=lr.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):St}catch{return St}}connectedCallback(){super.connectedCallback(),Uh(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Wh(this)}getIconSource(){const t=ju(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;const{url:e,fromLibrary:r}=this.getIconSource(),i=r?ju(this.library):void 0;if(!e){this.svg=null;return}let s=dr.get(e);if(s||(s=this.resolveIcon(e,i),dr.set(e,s)),!this.initialRender)return;const n=await s;if(n===de&&dr.delete(e),e===this.getIconSource().url){if(Hc(n)){if(this.svg=n,i){await this.updateComplete;const a=this.shadowRoot.querySelector("[part='svg']");typeof i.mutator=="function"&&a&&i.mutator(a)}return}switch(n){case de:case St:this.svg=null,this.emit("sl-error");break;default:this.svg=n.cloneNode(!0),(t=i?.mutator)==null||t.call(i,this.svg),this.emit("sl-load")}}}render(){return this.svg}};U.styles=[oe,Vh],w([L()],U.prototype,"svg",2),w([C({reflect:!0})],U.prototype,"name",2),w([C()],U.prototype,"src",2),w([C()],U.prototype,"label",2),w([C({reflect:!0})],U.prototype,"library",2),w([ur("label")],U.prototype,"handleLabelChange",1),w([ur(["name","src","library"])],U.prototype,"setIcon",1);var qh=Wt(class extends Vt{constructor(t){if(super(t),t.type!==q.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}const r=t.element.classList;for(const i of this.st)i in e||(r.remove(i),this.st.delete(i));for(const i in e){const s=!!e[i];s===this.st.has(i)||this.nt?.has(i)||(s?(r.add(i),this.st.add(i)):(r.remove(i),this.st.delete(i)))}return M}}),Pu=Symbol.for(""),Hh=t=>{if(t?.r===Pu)return t?._$litStatic$},Fu=(t,...e)=>({_$litStatic$:e.reduce((r,i,s)=>r+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+t[s+1],t[0]),r:Pu}),Nu=new Map,cr=t=>(e,...r)=>{const i=r.length;let s,n;const a=[],o=[];let u,d=0,v=!1;for(;d<i;){for(u=e[d];d<i&&(n=r[d],(s=Hh(n))!==void 0);)u+=s+e[++d],v=!0;d!==i&&o.push(n),a.push(u),d++}if(d===i&&a.push(e[i]),v){const l=a.join("$$lit$$");(e=Nu.get(l))===void 0&&(a.raw=a,Nu.set(l,e=a)),r=o}return t(e,...r)},hr=cr(m),gp=cr(Wa),mp=cr(wc),K=t=>t??b,A=class extends Z{constructor(){super(...arguments),this.formControlController=new Ph(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new Nh(this,"[default]","prefix","suffix"),this.localize=new Cu(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:nr}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(t){this.isButton()&&(this.button.setCustomValidity(t),this.formControlController.updateValidity())}render(){const t=this.isLink(),e=t?Fu`a`:Fu`button`;return hr`
      <${e}
        part="base"
        class=${qh({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${K(t?void 0:this.disabled)}
        type=${K(t?void 0:this.type)}
        title=${this.title}
        name=${K(t?void 0:this.name)}
        value=${K(t?void 0:this.value)}
        href=${K(t&&!this.disabled?this.href:void 0)}
        target=${K(t?this.target:void 0)}
        download=${K(t?this.download:void 0)}
        rel=${K(t?this.rel:void 0)}
        role=${K(t?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        <slot part="label" class="button__label"></slot>
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?hr` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?hr`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${e}>
    `}};A.styles=[oe,Fh],A.dependencies={"sl-icon":U,"sl-spinner":ir},w([rr(".button")],A.prototype,"button",2),w([L()],A.prototype,"hasFocus",2),w([L()],A.prototype,"invalid",2),w([C()],A.prototype,"title",2),w([C({reflect:!0})],A.prototype,"variant",2),w([C({reflect:!0})],A.prototype,"size",2),w([C({type:Boolean,reflect:!0})],A.prototype,"caret",2),w([C({type:Boolean,reflect:!0})],A.prototype,"disabled",2),w([C({type:Boolean,reflect:!0})],A.prototype,"loading",2),w([C({type:Boolean,reflect:!0})],A.prototype,"outline",2),w([C({type:Boolean,reflect:!0})],A.prototype,"pill",2),w([C({type:Boolean,reflect:!0})],A.prototype,"circle",2),w([C()],A.prototype,"type",2),w([C()],A.prototype,"name",2),w([C()],A.prototype,"value",2),w([C()],A.prototype,"href",2),w([C()],A.prototype,"target",2),w([C()],A.prototype,"rel",2),w([C()],A.prototype,"download",2),w([C()],A.prototype,"form",2),w([C({attribute:"formaction"})],A.prototype,"formAction",2),w([C({attribute:"formenctype"})],A.prototype,"formEnctype",2),w([C({attribute:"formmethod"})],A.prototype,"formMethod",2),w([C({attribute:"formnovalidate",type:Boolean})],A.prototype,"formNoValidate",2),w([C({attribute:"formtarget"})],A.prototype,"formTarget",2),w([ur("disabled",{waitUntilFirstUpdate:!0})],A.prototype,"handleDisabledChange",1);var Gh=I`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,Ot=class extends Z{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(t){const e=jt(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(t){const e=jt(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(t){const e=jt(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(t){const e=jt(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const t=[...this.defaultSlot.assignedElements({flatten:!0})];t.forEach(e=>{const r=t.indexOf(e),i=jt(e);i&&(i.toggleAttribute("data-sl-button-group__button",!0),i.toggleAttribute("data-sl-button-group__button--first",r===0),i.toggleAttribute("data-sl-button-group__button--inner",r>0&&r<t.length-1),i.toggleAttribute("data-sl-button-group__button--last",r===t.length-1),i.toggleAttribute("data-sl-button-group__button--radio",i.tagName.toLowerCase()==="sl-radio-button"))})}render(){return m`
      <div
        part="base"
        class="button-group"
        role="${this.disableRole?"presentation":"group"}"
        aria-label=${this.label}
        @focusout=${this.handleBlur}
        @focusin=${this.handleFocus}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      >
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};Ot.styles=[oe,Gh],w([rr("slot")],Ot.prototype,"defaultSlot",2),w([L()],Ot.prototype,"disableRole",2),w([C()],Ot.prototype,"label",2);function jt(t){var e;const r="sl-button, sl-radio-button";return(e=t.closest(r))!=null?e:t.querySelector(r)}var R=class extends Error{constructor(t){super(t),this.code=t}},pr=/\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[a-z][a-z0-9]*|[+*/^%()-])/iy,Tu={sqrt:Math.sqrt,abs:Math.abs,inv:t=>zu(1,t),sin:(t,e)=>vr(Math.sin,t,e),cos:(t,e)=>vr(Math.cos,t,e),tan:(t,e)=>{const r=Mu(t,e);if(Math.abs(Math.cos(r))<1e-15)throw new R("domain");return vr(Math.tan,t,e)},log:Math.log10,ln:Math.log,exp:Math.exp,pow10:t=>10**t},fr=256;function Mu(t,e){return e==="deg"?t%360*(Math.PI/180):t}function vr(t,e,r){const i=t(Mu(e,r));return r==="deg"&&e%90===0?Math.round(i):i}function nt(t){if(Number.isNaN(t))throw new R("domain");if(!Number.isFinite(t))throw new R("range");return t}function zu(t,e){if(e===0)throw new R("division");return t/e}function Kh(t){if(t.length>fr)throw new R("range");const e=[],r=t.trim();for(pr.lastIndex=0;pr.lastIndex<r.length;){const i=pr.exec(r);if(!i)throw new R("syntax");e.push(i[1].toLowerCase())}return e}var Jh=class{constructor(t,e){this.tokens=t,this.unit=e}index=0;parse(){const t=this.sum();if(this.index!==this.tokens.length)throw new R("syntax");return t}consume(t){return this.tokens[this.index]!==t?!1:(this.index+=1,!0)}sum(){let t=this.product();for(;;)if(this.consume("+"))t=nt(t+this.product());else if(this.consume("-"))t=nt(t-this.product());else return t}product(){let t=this.unary();for(;;)if(this.consume("*"))t=nt(t*this.unary());else if(this.consume("/"))t=nt(zu(t,this.unary()));else return t}unary(){if(this.consume("+"))return this.unary();if(this.consume("-"))return-this.unary();const t=this.percent();return this.consume("^")?nt(t**this.unary()):t}percent(){let t=this.atom();for(;this.consume("%");)t/=100;return t}group(){const t=this.sum();if(!this.consume(")"))throw new R("syntax");return t}atom(){if(this.consume("("))return this.group();const t=this.tokens[this.index++];if(t==="pi")return Math.PI;if(t==="e")return Math.E;if(t&&/^[.\d]/.test(t))return nt(Number(t));if(t&&Object.hasOwn(Tu,t)&&this.consume("(")){const e=Tu[t],r=this.group();if((t==="ln"||t==="log")&&r<=0)throw new R("domain");return nt(e(r,this.unit))}throw new R("syntax")}};function Zh(t,e="deg"){return new Jh(Kh(t),e).parse()}function Lu(t){const e=Number(t.toPrecision(15));return(Number.isFinite(e)?e:t).toString()}var ce={expression:""},at=/(?:[\d.%)]|pi|e)$/,Ru=/(?:[)%]|pi|e)$/,Iu=/^[+*/^-]$/,Xh=/(?:\d+(?:\.\d*)?|\.\d+)$/;function Uu(t){return(t.match(/\(/g)?.length??0)-(t.match(/\)/g)?.length??0)}function gr(t){return t+")".repeat(Math.max(0,Uu(t)))}function mr(t,e){if(!t)return ce;const r=gr(t);try{return{expression:r,result:Zh(r,e)}}catch(i){if(i instanceof R)return{expression:t,error:i.code};throw i}}function Qh(t,e){if(at.test(t)||e==="-"&&t!=="-"&&!/[+*/^-]-$/.test(t))return t+e;const r=t.replace(/[+*/^-]+$/,"");return at.test(r)?r+e:t}function Yh(t,e){if(e===")")return Uu(t)>0&&at.test(t)?t+e:t;if(e==="."){if(Ru.test(t))return t+"*0.";const s=t.match(Xh)?.[0];return s?.includes(".")?t:t+(s?".":"0.")}const i=(e==="pi"||e==="e"||e==="("?at:Ru).test(t)?"*":"";return t+i+e}function Wu(t,e,r){const{expression:i}=t,s=t.result?.toString();if(e==="clear")return ce;if(e==="backspace")return{expression:i.replace(/(?:[a-z][a-z0-9]*\(|pi|.)$/,"")};if(e==="=")return s===void 0?mr(i,r):t;if(e==="square"){const d=s??i;return at.test(d)?mr(`(${gr(d)})^2`,r):t}if(e.endsWith("(")&&e!=="("){const d=e.slice(0,-1);return s!==void 0||at.test(i)?mr(`${d}(${gr(s??i)})`,r):i.length+e.length<=fr?{expression:i+e}:t}const n=Iu.test(e)||e==="%",a=s===void 0?i:n?s:"",o=e==="^"&&s?.startsWith("-")?`(${a})`:a,u=Iu.test(e)?Qh(o,e):e==="%"?at.test(o)?o+e:o:Yh(o,e);return u.length<=fr?{expression:u}:t}var tp=I`
	label {
		min-inline-size: 0;
		display: grid;
		gap: 3px;
		color: var(--sl-color-neutral-700, #405163);
		font-size: .75rem;
	}
	:is(input, select, textarea) {
		box-sizing: border-box;
		inline-size: 100%;
		min-inline-size: 0;
		min-block-size: 1.9rem;
		border: 1px solid var(--applet-border);
		border-radius: 4px;
		padding: 4px 6px;
		background: white;
		color: var(--sl-color-neutral-900, #202835);
		font: inherit;
	}
	:is(input, select, textarea):focus-visible {
		outline: 2px solid var(--applet-accent);
		outline-offset: 1px;
	}
`,he={length:[["mm",.001],["cm",.01],["m",1],["km",1e3],["in",.0254],["ft",.3048],["mi",1609.344],["pm",1e-12],["\xC5",1e-10]],area:[["mm\xB2",1e-6],["cm\xB2",1e-4],["m\xB2",1],["ha",1e4],["km\xB2",1e6]],volume:[["\xB5L",1e-6],["mL",.001],["L",1],["cm\xB3",.001],["m\xB3",1e3]],mass:[["mg",1e-6],["g",.001],["kg",1],["t",1e3],["lb",.45359237]],time:[["ms",.001],["s",1],["min",60],["h",3600],["d",86400]],temperature:[["\xB0C",1,-273.15],["K",1],["\xB0F",5/9,-459.67]]},ep=Object.keys(he);function Vu(t){return he[t].map(([e])=>e)}function rp(t,e,r,i){const s=t.trim().replace(",",".");if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s))return;const n=he[e].find(([c])=>c===r),a=he[e].find(([c])=>c===i);if(!n||!a)return;const o=Number(s),[,u,d=0]=n,[,v,l=0]=a,h=r===i?o:(o-d)*u/v+l;return Number.isFinite(h)?h:void 0}var ip=I`
	:host {
		--applet-border: var(--sl-color-neutral-300, #d6dae0);
		--applet-accent: #087db6;
		--sl-color-primary-500: #2198d0;
		--sl-color-primary-600: var(--applet-accent);
		--sl-color-primary-700: #076898;
		display: flex;
		box-sizing: border-box;
		max-inline-size: 100%;
		resize: both;
		overflow: auto;
		scrollbar-width: thin;
		border: 1px solid var(--applet-border);
		border-radius: 6px;
		box-shadow: 0 1px 4px #202e3d1c;
		background: #f8f9fa;
		color: var(--sl-color-neutral-900, #202835);
		font: 0.875rem/1.25 system-ui, sans-serif;
	}

	.sr-only {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
`,sp=[{value:"basic",label:{_:"Basic",de:"Grundrechenarten","de-DE":"Grundrechenarten"}},{value:"extended",label:{_:"Extended",de:"Erweitert","de-DE":"Erweitert"}},{value:"scientific",label:{_:"Scientific",de:"Wissenschaftlich","de-DE":"Wissenschaftlich"}}],qu={de:{calculator:"Taschenrechner",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Geteilt",multiply:"Mal",minus:"Minus",plus:"Plus",decimal:"Dezimalkomma",open:"Klammer auf",close:"Klammer zu",square:"Quadrieren",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Betrag",ten:"Zehnerpotenz",degrees:"Grad. Zum Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Eingabe pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des Wertebereichs"},en:{calculator:"Calculator",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal point",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range"}},np=[{key:"clear",face:"AC",label:"clear",tone:"utility"},{key:"backspace",face:"\u232B",label:"backspace",tone:"utility"},{key:"%",label:"percent",tone:"utility"},{key:"/",face:"\xF7",label:"divide",tone:"operator"},{key:"7"},{key:"8"},{key:"9"},{key:"*",face:"\xD7",label:"multiply",tone:"operator"},{key:"4"},{key:"5"},{key:"6"},{key:"-",face:"\u2212",label:"minus",tone:"operator"},{key:"1"},{key:"2"},{key:"3"},{key:"+",label:"plus",tone:"operator"},{key:"0"},{key:".",label:"decimal"},{key:"=",label:"equals",tone:"equals"}],ap=[{key:"(",label:"open"},{key:")",label:"close"},{key:"square",face:"x\xB2",label:"square"},{key:"sqrt(",face:"\u221A",label:"root"},{key:"pi",face:"\u03C0"},{key:"^",face:"x\u02B8",label:"power"},{key:"inv(",face:"1/x",label:"reciprocal"},{key:"abs(",face:"|x|",label:"absolute"}],op=[{key:"sin(",face:"sin"},{key:"cos(",face:"cos"},{key:"tan(",face:"tan"},{key:"e"},{key:"log(",face:"log"},{key:"ln(",face:"ln"},{key:"exp(",face:"e\u02E3"},{key:"pow10(",face:"10\u02E3",label:"ten"}],up={Enter:"=",Escape:"clear",Delete:"clear",Backspace:"backspace",",":".","\u2212":"-","\xD7":"*","\xF7":"/",\u03C0:"pi"},lp={pi:"\u03C0",sqrt:"\u221A",pow10:"10^",inv:"1\xF7","*":"\xD7","/":"\xF7","-":"\u2212"},Hu,Gu,Ku,Ju,Zu,Xu,Qu,Yu,br,tl,x,wr,yr,_r,Cr,Er,Ar,xr,$r;tl=[Sh("webwriter-applet-calculator")];var N=class extends(br=bh(eu,{level:{type:"select",default:"basic",label:{_:"Calculator level",de:"Schwierigkeitsstufe","de-DE":"Schwierigkeitsstufe"},options:[...sp]}}),Yu=[L()],Qu=[L()],Xu=[L()],Zu=[L()],Ju=[L()],Ku=[L()],Gu=[L()],Hu=[rr(".calculator")],br){constructor(){super(...arguments),J(this,wr,O(x,8,this,ce)),O(x,11,this),J(this,yr,O(x,12,this,"deg")),O(x,15,this),J(this,_r,O(x,16,this,"calculate")),O(x,19,this),J(this,Cr,O(x,20,this,"length")),O(x,23,this),J(this,Er,O(x,24,this,"cm")),O(x,27,this),J(this,Ar,O(x,28,this,"m")),O(x,31,this),J(this,xr,O(x,32,this,"")),O(x,35,this),J(this,$r,O(x,36,this,null)),O(x,39,this)}get german(){return this.lang.toLowerCase().startsWith("de")}get labels(){return this.german?qu.de:qu.en}get keys(){const t=this.level;return[...t==="basic"?[]:ap,...t==="scientific"?op:[],...np]}willUpdate(t){super.willUpdate(t),t.has("level")&&(this.calculation=ce,this.angle="deg")}updated(t){super.updated(t);for(const e of this.renderRoot.querySelectorAll(".line"))e.scrollLeft=e.scrollWidth}pretty(t){const e=t.replace(/pi|sqrt|pow10|inv|[*\/-]/g,r=>lp[r]);return this.german?e.replace(/\./g,","):e}press(t,e){this.calculation=Wu(this.calculation,t,this.angle),e&&e.detail>0&&this.surface?.focus({preventScroll:!0})}keyDown(t){if(t.ctrlKey||t.metaKey||t.altKey||t.isComposing||t.key==="Enter"&&t.target!==this.surface)return;const e=up[t.key]??t.key;this.keys.some(r=>r.key===e)&&(t.preventDefault(),t.stopPropagation(),this.press(e))}changeAngle(t){this.angle=this.angle==="deg"?"rad":"deg",this.calculation.result!==void 0&&(this.calculation=Wu({expression:this.calculation.expression},"=",this.angle)),t.detail>0&&this.surface?.focus({preventScroll:!0})}renderKey(t){const e=t.face??(t.key==="."&&this.german?",":t.key),r=t.label?this.labels[t.label]:e;return m`<sl-button class="key ${t.tone??(t.key.length>1?"function":"")}" data-key=${t.key}
			type="button" size="small" variant=${t.tone==="equals"?"primary":"default"} title=${r}
			@click=${i=>this.press(t.key,i)}>
			${t.label?m`<span aria-hidden="true">${e}</span><span class="sr-only">${r}</span>`:e}
		</sl-button>`}renderConverter(){const t=this.german,e=t?["L\xE4nge","Fl\xE4che","Volumen","Masse","Zeit","Temperatur"]:["Length","Area","Volume","Mass","Time","Temperature"],r=Vu(this.quantity),i=rp(this.amount,this.quantity,this.from,this.to),s=n=>r.map(a=>m`<option value=${a} ?selected=${a===n}>${a}</option>`);return m`<section class="converter" aria-label=${t?"Einheitenumrechner":"Unit converter"}>
			<label>${t?"Gr\xF6\xDFe":"Quantity"} <select .value=${this.quantity} @change=${n=>{this.quantity=n.target.value,[this.from,this.to]=Vu(this.quantity)}}>${ep.map((n,a)=>m`<option value=${n} ?selected=${n===this.quantity}>${e[a]}</option>`)}</select></label>
			<label>${t?"Wert":"Value"} <input inputmode="decimal" .value=${this.amount} @input=${n=>{this.amount=n.target.value}}></label>
			<div class="unit-pair">
				<label>${t?"Von":"From"} <select .value=${this.from} @change=${n=>this.from=n.target.value}>${s(this.from)}</select></label>
				<sl-button type="button" size="small" aria-label=${t?"Einheiten tauschen":"Swap units"}
					@click=${()=>{[this.from,this.to]=[this.to,this.from]}}>⇄</sl-button>
				<label>${t?"Nach":"To"} <select .value=${this.to} @change=${n=>this.to=n.target.value}>${s(this.to)}</select></label>
			</div>
			<output class="conversion-result" aria-live="polite">${i===void 0?"\u2014":`${this.pretty(Lu(i))} ${this.to}`}</output>
			${i===void 0?b:m`<sl-button type="button" size="small" @click=${()=>{this.calculation={expression:"",result:i},this.mode="calculate",this.updateComplete.then(()=>this.surface?.focus({preventScroll:!0}))}}>${t?"Im Rechner verwenden":"Use in calculator"}</sl-button>`}
		</section>`}render(){const t=(e,r)=>m`
			<sl-button type="button" size="small" variant=${this.mode===e?"primary":"default"}
				aria-pressed=${this.mode===e} @click=${()=>{this.mode=e}}>${r}</sl-button>`;return m`<div class="applet" contenteditable="false" data-ww-capture-selection="false">
			<sl-button-group class="mode" label=${this.german?"Modus":"Mode"}>
				${t("calculate",this.german?"Rechnen":"Calculate")}
				${t("convert",this.german?"Umrechnen":"Convert")}
			</sl-button-group>
			${this.mode==="calculate"?this.renderCalculator():this.renderConverter()}
		</div>`}renderCalculator(){const{expression:t,result:e,error:r}=this.calculation,i=r?this.pretty(t):e===void 0||!t?"":`${this.pretty(t)} =`,s=r?this.labels[r]:this.pretty(e===void 0?t||"0":Lu(e)),n=this.angle==="deg"?this.labels.degrees:this.labels.radians;return m`
			<section class="calculator" tabindex="0" aria-label=${this.labels.calculator} lang=${this.german?"de":"en"}
				data-ww-capture-selection="false" @keydown=${this.keyDown}>
				<div class="display" dir="ltr">
					<div class="display-top">
						${this.level==="scientific"?m`<sl-button class="angle" type="button" size="small" pill title=${n} @click=${this.changeAngle}>
							<span aria-hidden="true">${this.angle.toUpperCase()}</span><span class="sr-only">${n}</span>
						</sl-button>`:b}
						<span class="line tape" title=${i}>${i}</span>
					</div>
					<output class="line answer ${r?"error":""}" aria-live="polite" title=${s}>${s}</output>
				</div>
				<div class="keys" dir="ltr">${this.keys.map(a=>this.renderKey(a))}</div>
			</section>
		`}};x=ol(br),wr=new WeakMap,yr=new WeakMap,_r=new WeakMap,Cr=new WeakMap,Er=new WeakMap,Ar=new WeakMap,xr=new WeakMap,$r=new WeakMap,W(x,4,"calculation",Yu,N,wr),W(x,4,"angle",Qu,N,yr),W(x,4,"mode",Xu,N,_r),W(x,4,"quantity",Zu,N,Cr),W(x,4,"from",Ju,N,Er),W(x,4,"to",Ku,N,Ar),W(x,4,"amount",Gu,N,xr),W(x,4,"surface",Hu,N,$r),N=W(x,0,"WebwriterAppletCalculator",tl,N),Or(N,"scopedElements",{"sl-button":A,"sl-button-group":Ot,"sl-icon":U,"sl-spinner":ir}),Or(N,"styles",[ip,tp,I`
		:host {
			inline-size: 236px;
			min-inline-size: min(166px, 100%);
			min-block-size: 212px;
		}

		.applet { flex: 1; min-inline-size: 0; display: flex; flex-direction: column; }
		.mode { align-self: start; margin: 6px 7px 0; }
		.converter { padding: 7px; display: grid; align-content: start; gap: 6px; }
		.unit-pair { display: grid; grid-template-columns: 1fr auto 1fr; gap: 4px; align-items: end; }
		.conversion-result {
			box-sizing: border-box; min-width: 0; padding: 5px 7px; border-radius: 4px;
			background: #fff; border: 1px solid var(--applet-border);
			font: 1rem/1.35 ui-monospace, monospace; overflow-wrap: anywhere;
		}

		.calculator {
			box-sizing: border-box;
			min-inline-size: 0;
			flex: 1;
			display: grid;
			grid-template-rows: auto 1fr;
			gap: 7px;
			padding: 7px 7px 10px;
		}

		.calculator:focus-visible {
			outline: 2px solid var(--applet-accent);
			outline-offset: -2px;
			border-radius: inherit;
		}

		.display {
			position: sticky;
			top: 0;
			z-index: 1;
			min-inline-size: 0;
			min-block-size: 52px;
			padding: 4px 7px;
			border: 1px solid var(--applet-border);
			border-radius: 5px;
			background: #fff;
			box-shadow: inset 0 1px 2px #202e3d0d;
			font: 1.2rem/1.25 ui-monospace, monospace;
			text-align: right;
		}

		.display-top {
			min-block-size: 1rem;
			display: flex;
			align-items: center;
			gap: 5px;
			font-size: .7rem;
			color: #526170;
		}

		.tape { flex: 1; }
		.line {
			display: block;
			min-inline-size: 0;
			white-space: nowrap;
			overflow-x: auto;
			scrollbar-width: none;
		}
		.line::-webkit-scrollbar { display: none; }
		.answer { margin-block-start: 2px; min-block-size: 1.3em; }
		.error { color: #aa2727; font: 600 .75rem/1.25 system-ui, sans-serif; white-space: normal; }

		.angle::part(base) {
			min-block-size: 19px;
			font: 600 .65rem/1 system-ui, sans-serif;
			color: #075881;
			border-color: #b2d9ef;
			background: #eef8fd;
		}
		.angle::part(label) { padding-inline: 6px; }

		.keys {
			min-inline-size: 0;
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr));
			grid-auto-rows: minmax(31px, 1fr);
			gap: 4px;
		}

		.key { min-inline-size: 0; min-block-size: 0; }
		.key::part(base) {
			inline-size: 100%;
			block-size: 100%;
			min-block-size: 0;
			align-items: center;
			justify-content: center;
			border-radius: 5px;
			box-shadow: 0 1px 2px #202e3d19;
			font-size: .875rem;
			line-height: 1;
			font-weight: 600;
		}
		.key::part(label) { padding-inline: 3px; }
		.key[data-key="0"] { grid-column: span 2; }
		.operator::part(base), .utility::part(base), .function::part(base) {
			background: #f4f8fa;
			color: #24445a;
		}
		.operator::part(base) { font-size: 1.05rem; color: #08618f; }
		.function::part(base) { font-size: .78rem; }
		.key:not(.equals):hover::part(base) { background: #eaf4f9; border-color: #9bc8de; }
		.key:active::part(base) { box-shadow: inset 0 1px 2px #202e3d24; }
	`]),O(x,1,N);export{N as WebwriterAppletCalculator};/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
lit-html/async-directive.js:
lit-html/directives/repeat.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

signal-polyfill/dist/index.js:
  (**
   * @license
   * Copyright Google LLC All Rights Reserved.
   *
   * Use of this source code is governed by an MIT-style license that can be
   * found in the LICENSE file at https://angular.io/license
   *)
  (**
   * @license
   * Copyright 2024 Bloomberg Finance L.P.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@lit-labs/signals/lib/signal-watcher.js:
@lit-labs/signals/lib/watch.js:
@lit-labs/signals/lib/html-tag.js:
@lit-labs/signals/index.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/directives/live.js:
lit-html/static.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
