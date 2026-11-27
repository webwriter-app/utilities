var Vu=Object.create,Pt=Object.defineProperty,Hu=Object.getOwnPropertyDescriptor,qu=Object.getOwnPropertyNames,Ci=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),st=t=>{throw TypeError(t)},Ei=(t,e,i)=>e in t?Pt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Ai=(t,e)=>Pt(t,"name",{value:e,configurable:!0}),f=(t,e)=>function(){return t&&(e=(0,t[qu(t)[0]])(t=0)),e},p=(t,e)=>{for(var i in e)Pt(t,i,{get:e[i],enumerable:!0})},Gu=t=>[,,,Vu(t?.[Ci("metadata")]??null)],xi=["class","method","getter","setter","accessor","field","value","get","set"],gt=t=>t!==void 0&&typeof t!="function"?st("Function expected"):t,Ku=(t,e,i,r,s)=>({kind:xi[t],name:e,metadata:r,addInitializer:n=>i._?st("Already initialized"):s.push(gt(n||null))}),Ju=(t,e)=>Ei(e,Ci("metadata"),t[3]),B=(t,e,i,r)=>{for(var s=0,n=t[e>>1],a=n&&n.length;s<a;s++)e&1?n[s].call(i):r=n[s].call(i,r);return r},z=(t,e,i,r,s,n)=>{var a,o,u,d,g,l=e&7,c=!!(e&8),h=!!(e&16),m=l>3?t.length+1:l?c?1:2:0,y=xi[l+5],A=l>3&&(t[m-1]=[]),_=t[m]||(t[m]=[]),$=l&&(!h&&!c&&(s=s.prototype),l<5&&(l>3||!h)&&Hu(l<4?s:{get[i](){return $i(this,n)},set[i](O){return Di(this,n,O)}},i));l?h&&l<4&&Ai(n,(l>2?"set ":l>1?"get ":"")+i):Ai(s,i);for(var T=r.length-1;T>=0;T--)d=Ku(l,i,u={},t[3],_),l&&(d.static=c,d.private=h,g=d.access={has:h?O=>Zu(s,O):O=>i in O},l^3&&(g.get=h?O=>(l^1?$i:Xu)(O,s,l^4?n:$.get):O=>O[i]),l>2&&(g.set=h?(O,L)=>Di(O,s,L,l^4?n:$.set):(O,L)=>O[i]=L)),o=(0,r[T])(l?l<4?h?n:$[y]:l>4?void 0:{get:$.get,set:$.set}:s,d),u._=1,l^4||o===void 0?gt(o)&&(l>4?A.unshift(o):l?h?n=o:$[y]=o:s=o):typeof o!="object"||o===null?st("Object expected"):(gt(a=o.get)&&($.get=a),gt(a=o.set)&&($.set=a),gt(a=o.init)&&A.unshift(a));return l||Ju(t,s),$&&Pt(s,i,$),h?l^4?n:$:s},vt=(t,e,i)=>Ei(t,typeof e!="symbol"?e+"":e,i),pe=(t,e,i)=>e.has(t)||st("Cannot "+i),Zu=(t,e)=>Object(e)!==e?st('Cannot use the "in" operator on this value'):t.has(e),$i=(t,e,i)=>(pe(t,e,"read from private field"),i?i.call(t):e.get(t)),U=(t,e,i)=>e.has(t)?st("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),Di=(t,e,i,r)=>(pe(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),Xu=(t,e,i)=>(pe(t,e,"access private method"),i),ki={};p(ki,{default:()=>Bi});var Bi,Yu=f({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Bi={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Si={};p(Si,{default:()=>Oi});var Oi,Qu=f({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){Oi={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),ji={};p(ji,{default:()=>Pi});var Pi,tl=f({"node_modules/@webwriter/widget/messages/settings/am.js"(){Pi={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),Fi={};p(Fi,{default:()=>Ni});var Ni,el=f({"node_modules/@webwriter/widget/messages/settings/ar.js"(){Ni={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),Ti={};p(Ti,{default:()=>Mi});var Mi,il=f({"node_modules/@webwriter/widget/messages/settings/az.js"(){Mi={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),Li={};p(Li,{default:()=>zi});var zi,rl=f({"node_modules/@webwriter/widget/messages/settings/be.js"(){zi={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Ri={};p(Ri,{default:()=>Ii});var Ii,sl=f({"node_modules/@webwriter/widget/messages/settings/bg.js"(){Ii={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ui={};p(Ui,{default:()=>Wi});var Wi,nl=f({"node_modules/@webwriter/widget/messages/settings/bn.js"(){Wi={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),Vi={};p(Vi,{default:()=>Hi});var Hi,al=f({"node_modules/@webwriter/widget/messages/settings/bs.js"(){Hi={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),qi={};p(qi,{default:()=>Gi});var Gi,ol=f({"node_modules/@webwriter/widget/messages/settings/ca.js"(){Gi={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),Ki={};p(Ki,{default:()=>Ji});var Ji,ul=f({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){Ji={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),Zi={};p(Zi,{default:()=>Xi});var Xi,ll=f({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){Xi={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Yi={};p(Yi,{default:()=>Qi});var Qi,dl=f({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){Qi={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),tr={};p(tr,{default:()=>er});var er,cl=f({"node_modules/@webwriter/widget/messages/settings/cs.js"(){er={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),ir={};p(ir,{default:()=>rr});var rr,hl=f({"node_modules/@webwriter/widget/messages/settings/cy.js"(){rr={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),sr={};p(sr,{default:()=>nr});var nr,pl=f({"node_modules/@webwriter/widget/messages/settings/da.js"(){nr={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),ar={};p(ar,{default:()=>or});var or,fl=f({"node_modules/@webwriter/widget/messages/settings/de.js"(){or={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),ur={};p(ur,{default:()=>lr});var lr,gl=f({"node_modules/@webwriter/widget/messages/settings/dv.js"(){lr={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),dr={};p(dr,{default:()=>cr});var cr,vl=f({"node_modules/@webwriter/widget/messages/settings/el.js"(){cr={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),hr={};p(hr,{default:()=>pr});var pr,ml=f({"node_modules/@webwriter/widget/messages/settings/es.js"(){pr={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),fr={};p(fr,{default:()=>gr});var gr,bl=f({"node_modules/@webwriter/widget/messages/settings/et.js"(){gr={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),vr={};p(vr,{default:()=>mr});var mr,wl=f({"node_modules/@webwriter/widget/messages/settings/eu.js"(){mr={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),br={};p(br,{default:()=>wr});var wr,yl=f({"node_modules/@webwriter/widget/messages/settings/fa.js"(){wr={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),yr={};p(yr,{default:()=>_r});var _r,_l=f({"node_modules/@webwriter/widget/messages/settings/fi.js"(){_r={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Cr={};p(Cr,{default:()=>Er});var Er,Cl=f({"node_modules/@webwriter/widget/messages/settings/fil.js"(){Er={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),Ar={};p(Ar,{default:()=>xr});var xr,El=f({"node_modules/@webwriter/widget/messages/settings/fr.js"(){xr={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),$r={};p($r,{default:()=>Dr});var Dr,Al=f({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Dr={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),kr={};p(kr,{default:()=>Br});var Br,xl=f({"node_modules/@webwriter/widget/messages/settings/gl.js"(){Br={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Sr={};p(Sr,{default:()=>Or});var Or,$l=f({"node_modules/@webwriter/widget/messages/settings/gu.js"(){Or={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),jr={};p(jr,{default:()=>Pr});var Pr,Dl=f({"node_modules/@webwriter/widget/messages/settings/ha.js"(){Pr={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),Fr={};p(Fr,{default:()=>Nr});var Nr,kl=f({"node_modules/@webwriter/widget/messages/settings/he.js"(){Nr={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),Tr={};p(Tr,{default:()=>Mr});var Mr,Bl=f({"node_modules/@webwriter/widget/messages/settings/hi.js"(){Mr={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),Lr={};p(Lr,{default:()=>zr});var zr,Sl=f({"node_modules/@webwriter/widget/messages/settings/hr.js"(){zr={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Rr={};p(Rr,{default:()=>Ir});var Ir,Ol=f({"node_modules/@webwriter/widget/messages/settings/hu.js"(){Ir={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),Ur={};p(Ur,{default:()=>Wr});var Wr,jl=f({"node_modules/@webwriter/widget/messages/settings/hy.js"(){Wr={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),Vr={};p(Vr,{default:()=>Hr});var Hr,Pl=f({"node_modules/@webwriter/widget/messages/settings/id.js"(){Hr={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),qr={};p(qr,{default:()=>Gr});var Gr,Fl=f({"node_modules/@webwriter/widget/messages/settings/is.js"(){Gr={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),Kr={};p(Kr,{default:()=>Jr});var Jr,Nl=f({"node_modules/@webwriter/widget/messages/settings/it.js"(){Jr={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),Zr={};p(Zr,{default:()=>Xr});var Xr,Tl=f({"node_modules/@webwriter/widget/messages/settings/ja.js"(){Xr={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),Yr={};p(Yr,{default:()=>Qr});var Qr,Ml=f({"node_modules/@webwriter/widget/messages/settings/jv.js"(){Qr={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),ts={};p(ts,{default:()=>es});var es,Ll=f({"node_modules/@webwriter/widget/messages/settings/ka.js"(){es={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),is={};p(is,{default:()=>rs});var rs,zl=f({"node_modules/@webwriter/widget/messages/settings/kk.js"(){rs={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),ss={};p(ss,{default:()=>ns});var ns,Rl=f({"node_modules/@webwriter/widget/messages/settings/km.js"(){ns={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),as={};p(as,{default:()=>os});var os,Il=f({"node_modules/@webwriter/widget/messages/settings/kn.js"(){os={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),us={};p(us,{default:()=>ls});var ls,Ul=f({"node_modules/@webwriter/widget/messages/settings/ko.js"(){ls={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),ds={};p(ds,{default:()=>cs});var cs,Wl=f({"node_modules/@webwriter/widget/messages/settings/ku.js"(){cs={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),hs={};p(hs,{default:()=>ps});var ps,Vl=f({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){ps={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),fs={};p(fs,{default:()=>gs});var gs,Hl=f({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){gs={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),vs={};p(vs,{default:()=>ms});var ms,ql=f({"node_modules/@webwriter/widget/messages/settings/ky.js"(){ms={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),bs={};p(bs,{default:()=>ws});var ws,Gl=f({"node_modules/@webwriter/widget/messages/settings/la.js"(){ws={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),ys={};p(ys,{default:()=>_s});var _s,Kl=f({"node_modules/@webwriter/widget/messages/settings/lb.js"(){_s={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),Cs={};p(Cs,{default:()=>Es});var Es,Jl=f({"node_modules/@webwriter/widget/messages/settings/lo.js"(){Es={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),As={};p(As,{default:()=>xs});var xs,Zl=f({"node_modules/@webwriter/widget/messages/settings/lt.js"(){xs={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),$s={};p($s,{default:()=>Ds});var Ds,Xl=f({"node_modules/@webwriter/widget/messages/settings/lv.js"(){Ds={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),ks={};p(ks,{default:()=>Bs});var Bs,Yl=f({"node_modules/@webwriter/widget/messages/settings/mk.js"(){Bs={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ss={};p(Ss,{default:()=>Os});var Os,Ql=f({"node_modules/@webwriter/widget/messages/settings/ml.js"(){Os={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),js={};p(js,{default:()=>Ps});var Ps,td=f({"node_modules/@webwriter/widget/messages/settings/mn.js"(){Ps={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),Fs={};p(Fs,{default:()=>Ns});var Ns,ed=f({"node_modules/@webwriter/widget/messages/settings/mr.js"(){Ns={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),Ts={};p(Ts,{default:()=>Ms});var Ms,id=f({"node_modules/@webwriter/widget/messages/settings/ms.js"(){Ms={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),Ls={};p(Ls,{default:()=>zs});var zs,rd=f({"node_modules/@webwriter/widget/messages/settings/mt.js"(){zs={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),Rs={};p(Rs,{default:()=>Is});var Is,sd=f({"node_modules/@webwriter/widget/messages/settings/my.js"(){Is={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),Us={};p(Us,{default:()=>Ws});var Ws,nd=f({"node_modules/@webwriter/widget/messages/settings/nb.js"(){Ws={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Vs={};p(Vs,{default:()=>Hs});var Hs,ad=f({"node_modules/@webwriter/widget/messages/settings/ne.js"(){Hs={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),qs={};p(qs,{default:()=>Gs});var Gs,od=f({"node_modules/@webwriter/widget/messages/settings/nl.js"(){Gs={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),Ks={};p(Ks,{default:()=>Js});var Js,ud=f({"node_modules/@webwriter/widget/messages/settings/nn.js"(){Js={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),Zs={};p(Zs,{default:()=>Xs});var Xs,ld=f({"node_modules/@webwriter/widget/messages/settings/no.js"(){Xs={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Ys={};p(Ys,{default:()=>Qs});var Qs,dd=f({"node_modules/@webwriter/widget/messages/settings/om.js"(){Qs={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),tn={};p(tn,{default:()=>en});var en,cd=f({"node_modules/@webwriter/widget/messages/settings/or.js"(){en={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),rn={};p(rn,{default:()=>sn});var sn,hd=f({"node_modules/@webwriter/widget/messages/settings/pa.js"(){sn={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),nn={};p(nn,{default:()=>an});var an,pd=f({"node_modules/@webwriter/widget/messages/settings/pl.js"(){an={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),on={};p(on,{default:()=>un});var un,fd=f({"node_modules/@webwriter/widget/messages/settings/ps.js"(){un={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),ln={};p(ln,{default:()=>dn});var dn,gd=f({"node_modules/@webwriter/widget/messages/settings/pt.js"(){dn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),cn={};p(cn,{default:()=>hn});var hn,vd=f({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){hn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),pn={};p(pn,{default:()=>fn});var fn,md=f({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){fn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),gn={};p(gn,{default:()=>vn});var vn,bd=f({"node_modules/@webwriter/widget/messages/settings/ro.js"(){vn={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),mn={};p(mn,{default:()=>bn});var bn,wd=f({"node_modules/@webwriter/widget/messages/settings/ru.js"(){bn={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),wn={};p(wn,{default:()=>yn});var yn,yd=f({"node_modules/@webwriter/widget/messages/settings/si.js"(){yn={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),_n={};p(_n,{default:()=>Cn});var Cn,_d=f({"node_modules/@webwriter/widget/messages/settings/sk.js"(){Cn={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),En={};p(En,{default:()=>An});var An,Cd=f({"node_modules/@webwriter/widget/messages/settings/sl.js"(){An={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),xn={};p(xn,{default:()=>$n});var $n,Ed=f({"node_modules/@webwriter/widget/messages/settings/so.js"(){$n={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),Dn={};p(Dn,{default:()=>kn});var kn,Ad=f({"node_modules/@webwriter/widget/messages/settings/sq.js"(){kn={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Bn={};p(Bn,{default:()=>Sn});var Sn,xd=f({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Sn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),On={};p(On,{default:()=>jn});var jn,$d=f({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){jn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Pn={};p(Pn,{default:()=>Fn});var Fn,Dd=f({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){Fn={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),Nn={};p(Nn,{default:()=>Tn});var Tn,kd=f({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){Tn={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Mn={};p(Mn,{default:()=>Ln});var Ln,Bd=f({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){Ln={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),zn={};p(zn,{default:()=>Rn});var Rn,Sd=f({"node_modules/@webwriter/widget/messages/settings/sv.js"(){Rn={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),In={};p(In,{default:()=>Un});var Un,Od=f({"node_modules/@webwriter/widget/messages/settings/sw.js"(){Un={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),Wn={};p(Wn,{default:()=>Vn});var Vn,jd=f({"node_modules/@webwriter/widget/messages/settings/ta.js"(){Vn={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),Hn={};p(Hn,{default:()=>qn});var qn,Pd=f({"node_modules/@webwriter/widget/messages/settings/te.js"(){qn={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),Gn={};p(Gn,{default:()=>Kn});var Kn,Fd=f({"node_modules/@webwriter/widget/messages/settings/tg.js"(){Kn={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),Jn={};p(Jn,{default:()=>Zn});var Zn,Nd=f({"node_modules/@webwriter/widget/messages/settings/th.js"(){Zn={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),Xn={};p(Xn,{default:()=>Yn});var Yn,Td=f({"node_modules/@webwriter/widget/messages/settings/ti.js"(){Yn={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),Qn={};p(Qn,{default:()=>ta});var ta,Md=f({"node_modules/@webwriter/widget/messages/settings/tk.js"(){ta={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),ea={};p(ea,{default:()=>ia});var ia,Ld=f({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){ia={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),ra={};p(ra,{default:()=>sa});var sa,zd=f({"node_modules/@webwriter/widget/messages/settings/tr.js"(){sa={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),na={};p(na,{default:()=>aa});var aa,Rd=f({"node_modules/@webwriter/widget/messages/settings/uk.js"(){aa={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),oa={};p(oa,{default:()=>ua});var ua,Id=f({"node_modules/@webwriter/widget/messages/settings/ur.js"(){ua={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),la={};p(la,{default:()=>da});var da,Ud=f({"node_modules/@webwriter/widget/messages/settings/uz.js"(){da={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),ca={};p(ca,{default:()=>ha});var ha,Wd=f({"node_modules/@webwriter/widget/messages/settings/vi.js"(){ha={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),pa={};p(pa,{default:()=>fa});var fa,Vd=f({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){fa={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),ga={};p(ga,{default:()=>va});var va,Hd=f({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){va={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),ma={};p(ma,{default:()=>ba});var ba,qd=f({"node_modules/@webwriter/widget/messages/settings/zh.js"(){ba={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),wa={};p(wa,{default:()=>ya});var ya,Gd=f({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){ya={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),_a={};p(_a,{default:()=>Ca});var Ca,Kd=f({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){Ca={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Ft=globalThis,fe=Ft.ShadowRoot&&(Ft.ShadyCSS===void 0||Ft.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ge=Symbol(),Ea=new WeakMap,Aa=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==ge)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(fe&&t===void 0){const i=e!==void 0&&e.length===1;i&&(t=Ea.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Ea.set(e,t))}return t}toString(){return this.cssText}},Jd=t=>new Aa(typeof t=="string"?t:t+"",void 0,ge),R=(t,...e)=>{const i=t.length===1?t[0]:e.reduce((r,s,n)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[n+1],t[0]);return new Aa(i,t,ge)},xa=(t,e)=>{if(fe)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of e){const r=document.createElement("style"),s=Ft.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=i.cssText,t.appendChild(r)}},$a=fe?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(const r of e.cssRules)i+=r.cssText;return Jd(i)})(t):t,{is:Zd,defineProperty:Xd,getOwnPropertyDescriptor:Yd,getOwnPropertyNames:Qd,getOwnPropertySymbols:tc,getPrototypeOf:ec}=Object,Nt=globalThis,Da=Nt.trustedTypes,ic=Da?Da.emptyScript:"",rc=Nt.reactiveElementPolyfillSupport,mt=(t,e)=>t,Tt={toAttribute(t,e){switch(e){case Boolean:t=t?ic:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},ve=(t,e)=>!Zd(t,e),ka={attribute:!0,type:String,converter:Tt,reflect:!1,useDefault:!1,hasChanged:ve};Symbol.metadata??=Symbol("metadata"),Nt.litPropertyMetadata??=new WeakMap;var nt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ka){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(t,i,e);r!==void 0&&Xd(this.prototype,t,r)}}static getPropertyDescriptor(t,e,i){const{get:r,set:s}=Yd(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:r,set(n){const a=r?.call(this);s?.call(this,n),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ka}static _$Ei(){if(this.hasOwnProperty(mt("elementProperties")))return;const t=ec(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(mt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(mt("properties"))){const e=this.properties,i=[...Qd(e),...tc(e)];for(const r of i)this.createProperty(r,e[r])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[i,r]of e)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[e,i]of this.elementProperties){const r=this._$Eu(e,i);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const r of i)e.unshift($a(r))}else t!==void 0&&e.push($a(t));return e}static _$Eu(t,e){const i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xa(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,i);if(r!==void 0&&i.reflect===!0){const s=(i.converter?.toAttribute!==void 0?i.converter:Tt).toAttribute(e,i.type);this._$Em=t,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,r=i._$Eh.get(t);if(r!==void 0&&this._$Em!==r){const s=i.getPropertyOptions(r),n=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Tt;this._$Em=r;const a=n.fromAttribute(e,s.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,e,i,r=!1,s){if(t!==void 0){const n=this.constructor;if(r===!1&&(s=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??ve)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:r,wrapped:s},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),s!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,s]of i){const{wrapped:n}=s,a=this[r];n!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,s,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};nt.elementStyles=[],nt.shadowRootOptions={mode:"open"},nt[mt("elementProperties")]=new Map,nt[mt("finalized")]=new Map,rc?.({ReactiveElement:nt}),(Nt.reactiveElementVersions??=[]).push("2.1.2");var me=globalThis,Ba=t=>t,Mt=me.trustedTypes,Sa=Mt?Mt.createPolicy("lit-html",{createHTML:t=>t}):void 0,be="$lit$",W=`lit$${Math.random().toFixed(9).slice(2)}$`,we="?"+W,sc=`<${we}>`,Z=document,bt=()=>Z.createComment(""),wt=t=>t===null||typeof t!="object"&&typeof t!="function",ye=Array.isArray,Oa=t=>ye(t)||typeof t?.[Symbol.iterator]=="function",_e=`[ 	
\f\r]`,yt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ja=/-->/g,Pa=/>/g,X=RegExp(`>|${_e}(?:([^\\s"'>=/]+)(${_e}*=${_e}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Fa=/'/g,Na=/"/g,Ta=/^(?:script|style|textarea|title)$/i,Ce=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),v=Ce(1),Lt=Ce(2),nc=Ce(3),M=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Ma=new WeakMap,Y=Z.createTreeWalker(Z,129);function La(t,e){if(!ye(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Sa!==void 0?Sa.createHTML(e):e}var za=(t,e)=>{const i=t.length-1,r=[];let s,n=e===2?"<svg>":e===3?"<math>":"",a=yt;for(let o=0;o<i;o++){const u=t[o];let d,g,l=-1,c=0;for(;c<u.length&&(a.lastIndex=c,g=a.exec(u),g!==null);)c=a.lastIndex,a===yt?g[1]==="!--"?a=ja:g[1]!==void 0?a=Pa:g[2]!==void 0?(Ta.test(g[2])&&(s=RegExp("</"+g[2],"g")),a=X):g[3]!==void 0&&(a=X):a===X?g[0]===">"?(a=s??yt,l=-1):g[1]===void 0?l=-2:(l=a.lastIndex-g[2].length,d=g[1],a=g[3]===void 0?X:g[3]==='"'?Na:Fa):a===Na||a===Fa?a=X:a===ja||a===Pa?a=yt:(a=X,s=void 0);const h=a===X&&t[o+1].startsWith("/>")?" ":"";n+=a===yt?u+sc:l>=0?(r.push(d),u.slice(0,l)+be+u.slice(l)+W+h):u+W+(l===-2?o:h)}return[La(t,n+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},Ee=class Ru{constructor({strings:e,_$litType$:i},r){let s;this.parts=[];let n=0,a=0;const o=e.length-1,u=this.parts,[d,g]=za(e,i);if(this.el=Ru.createElement(d,r),Y.currentNode=this.el.content,i===2||i===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(s=Y.nextNode())!==null&&u.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(const l of s.getAttributeNames())if(l.endsWith(be)){const c=g[a++],h=s.getAttribute(l).split(W),m=/([.?@])?(.*)/.exec(c);u.push({type:1,index:n,name:m[2],strings:h,ctor:m[1]==="."?Ia:m[1]==="?"?Ua:m[1]==="@"?Wa:_t}),s.removeAttribute(l)}else l.startsWith(W)&&(u.push({type:6,index:n}),s.removeAttribute(l));if(Ta.test(s.tagName)){const l=s.textContent.split(W),c=l.length-1;if(c>0){s.textContent=Mt?Mt.emptyScript:"";for(let h=0;h<c;h++)s.append(l[h],bt()),Y.nextNode(),u.push({type:2,index:++n});s.append(l[c],bt())}}}else if(s.nodeType===8)if(s.data===we)u.push({type:2,index:n});else{let l=-1;for(;(l=s.data.indexOf(W,l+1))!==-1;)u.push({type:7,index:n}),l+=W.length-1}n++}}static createElement(e,i){const r=Z.createElement("template");return r.innerHTML=e,r}};function Q(t,e,i=t,r){if(e===M)return e;let s=r!==void 0?i._$Co?.[r]:i._$Cl;const n=wt(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(t),s._$AT(t,i,r)),r!==void 0?(i._$Co??=[])[r]=s:i._$Cl=s),s!==void 0&&(e=Q(t,s._$AS(t,e.values),s,r)),e}var Ra=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,r=(t?.creationScope??Z).importNode(e,!0);Y.currentNode=r;let s=Y.nextNode(),n=0,a=0,o=i[0];for(;o!==void 0;){if(n===o.index){let u;o.type===2?u=new zt(s,s.nextSibling,this,t):o.type===1?u=new o.ctor(s,o.name,o.strings,this,t):o.type===6&&(u=new Va(s,this,t)),this._$AV.push(u),o=i[++a]}n!==o?.index&&(s=Y.nextNode(),n++)}return Y.currentNode=Z,r}p(t){let e=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},zt=class Iu{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,i,r,s){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&e?.nodeType===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=Q(this,e,i),wt(e)?e===b||e==null||e===""?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==M&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Oa(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==b&&wt(this._$AH)?this._$AA.nextSibling.data=e:this.T(Z.createTextNode(e)),this._$AH=e}$(e){const{values:i,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=Ee.createElement(La(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(i);else{const n=new Ra(s,this),a=n.u(this.options);n.p(i),this.T(a),this._$AH=n}}_$AC(e){let i=Ma.get(e.strings);return i===void 0&&Ma.set(e.strings,i=new Ee(e)),i}k(e){ye(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let r,s=0;for(const n of e)s===i.length?i.push(r=new Iu(this.O(bt()),this.O(bt()),this,this.options)):r=i[s],r._$AI(n),s++;s<i.length&&(this._$AR(r&&r._$AB.nextSibling,s),i.length=s)}_$AR(e=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);e!==this._$AB;){const r=Ba(e).nextSibling;Ba(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},_t=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,r,s){this.type=1,this._$AH=b,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=b}_$AI(t,e=this,i,r){const s=this.strings;let n=!1;if(s===void 0)t=Q(this,t,e,0),n=!wt(t)||t!==this._$AH&&t!==M,n&&(this._$AH=t);else{const a=t;let o,u;for(t=s[0],o=0;o<s.length-1;o++)u=Q(this,a[i+o],e,o),u===M&&(u=this._$AH[o]),n||=!wt(u)||u!==this._$AH[o],u===b?t=b:t!==b&&(t+=(u??"")+s[o+1]),this._$AH[o]=u}n&&!r&&this.j(t)}j(t){t===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ia=class extends _t{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===b?void 0:t}},Ua=class extends _t{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==b)}},Wa=class extends _t{constructor(t,e,i,r,s){super(t,e,i,r,s),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??b)===M)return;const i=this._$AH,r=t===b&&i!==b||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==b&&(i===b||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Va=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}},ac={M:be,P:W,A:we,C:1,L:za,R:Ra,D:Oa,V:Q,I:zt,H:_t,N:Ua,U:Wa,B:Ia,F:Va},oc=me.litHtmlPolyfillSupport;oc?.(Ee,zt),(me.litHtmlVersions??=[]).push("3.3.3");var uc=(t,e,i)=>{const r=i?.renderBefore??e;let s=r._$litPart$;if(s===void 0){const n=i?.renderBefore??null;r._$litPart$=s=new zt(e.insertBefore(bt(),n),n,void 0,i??{})}return s._$AI(t),s},Ae=globalThis,tt=class extends nt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=uc(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return M}};tt._$litElement$=!0,tt.finalized=!0,Ae.litElementHydrateSupport?.({LitElement:tt});var lc=Ae.litElementPolyfillSupport;lc?.({LitElement:tt}),(Ae.litElementVersions??=[]).push("4.2.2");function Ha(t,e){return Object.is(t,e)}var S=null,Ct=!1,Rt=1,It=Symbol("SIGNAL");function at(t){const e=S;return S=t,e}function dc(){return S}function cc(){return Ct}var xe={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Ut(t){if(Ct)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(S===null)return;S.consumerOnSignalRead(t);const e=S.nextProducerIndex++;if(ot(S),e<S.producerNode.length&&S.producerNode[e]!==t&&$e(S)){const i=S.producerNode[e];Wt(i,S.producerIndexOfThis[e])}S.producerNode[e]!==t&&(S.producerNode[e]=t,S.producerIndexOfThis[e]=$e(S)?Ka(t,S,e):0),S.producerLastReadVersion[e]=t.version}function hc(){Rt++}function qa(t){if(!(!t.dirty&&t.lastCleanEpoch===Rt)){if(!t.producerMustRecompute(t)&&!mc(t)){t.dirty=!1,t.lastCleanEpoch=Rt;return}t.producerRecomputeValue(t),t.dirty=!1,t.lastCleanEpoch=Rt}}function Ga(t){if(t.liveConsumerNode===void 0)return;const e=Ct;Ct=!0;try{for(const i of t.liveConsumerNode)i.dirty||fc(i)}finally{Ct=e}}function pc(){return S?.consumerAllowSignalWrites!==!1}function fc(t){t.dirty=!0,Ga(t),t.consumerMarkedDirty?.call(t.wrapper??t)}function gc(t){return t&&(t.nextProducerIndex=0),at(t)}function vc(t,e){if(at(e),!(!t||t.producerNode===void 0||t.producerIndexOfThis===void 0||t.producerLastReadVersion===void 0)){if($e(t))for(let i=t.nextProducerIndex;i<t.producerNode.length;i++)Wt(t.producerNode[i],t.producerIndexOfThis[i]);for(;t.producerNode.length>t.nextProducerIndex;)t.producerNode.pop(),t.producerLastReadVersion.pop(),t.producerIndexOfThis.pop()}}function mc(t){ot(t);for(let e=0;e<t.producerNode.length;e++){const i=t.producerNode[e],r=t.producerLastReadVersion[e];if(r!==i.version||(qa(i),r!==i.version))return!0}return!1}function Ka(t,e,i){if(De(t),ot(t),t.liveConsumerNode.length===0){t.watched?.call(t.wrapper);for(let r=0;r<t.producerNode.length;r++)t.producerIndexOfThis[r]=Ka(t.producerNode[r],t,r)}return t.liveConsumerIndexOfThis.push(i),t.liveConsumerNode.push(e)-1}function Wt(t,e){if(De(t),ot(t),typeof ngDevMode<"u"&&ngDevMode&&e>=t.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${e} is out of bounds of ${t.liveConsumerNode.length} consumers)`);if(t.liveConsumerNode.length===1){t.unwatched?.call(t.wrapper);for(let r=0;r<t.producerNode.length;r++)Wt(t.producerNode[r],t.producerIndexOfThis[r])}const i=t.liveConsumerNode.length-1;if(t.liveConsumerNode[e]=t.liveConsumerNode[i],t.liveConsumerIndexOfThis[e]=t.liveConsumerIndexOfThis[i],t.liveConsumerNode.length--,t.liveConsumerIndexOfThis.length--,e<t.liveConsumerNode.length){const r=t.liveConsumerIndexOfThis[e],s=t.liveConsumerNode[e];ot(s),s.producerIndexOfThis[r]=e}}function $e(t){return t.consumerIsAlwaysLive||(t?.liveConsumerNode?.length??0)>0}function ot(t){t.producerNode??=[],t.producerIndexOfThis??=[],t.producerLastReadVersion??=[]}function De(t){t.liveConsumerNode??=[],t.liveConsumerIndexOfThis??=[]}function Ja(t){if(qa(t),Ut(t),t.value===Se)throw t.error;return t.value}function bc(t){const e=Object.create(wc);e.computation=t;const i=()=>Ja(e);return i[It]=e,i}var ke=Symbol("UNSET"),Be=Symbol("COMPUTING"),Se=Symbol("ERRORED"),wc={...xe,value:ke,dirty:!0,error:null,equal:Ha,producerMustRecompute(t){return t.value===ke||t.value===Be},producerRecomputeValue(t){if(t.value===Be)throw new Error("Detected cycle in computations.");const e=t.value;t.value=Be;const i=gc(t);let r,s=!1;try{r=t.computation.call(t.wrapper),s=e!==ke&&e!==Se&&t.equal.call(t.wrapper,e,r)}catch(n){r=Se,t.error=n}finally{vc(t,i)}if(s){t.value=e;return}t.value=r,t.version++}};function yc(){throw new Error}var _c=yc;function Cc(){_c()}function Ec(t){const e=Object.create($c);e.value=t;const i=()=>(Ut(e),e.value);return i[It]=e,i}function Ac(){return Ut(this),this.value}function xc(t,e){pc()||Cc(),t.equal.call(t.wrapper,t.value,e)||(t.value=e,Dc(t))}var $c={...xe,equal:Ha,value:void 0};function Dc(t){t.version++,hc(),Ga(t)}var j=Symbol("node"),k;(t=>{class e{[j];#t(){}static{t.isState=s=>typeof s=="object"&&#t in s}constructor(s,n={}){const o=Ec(s)[It];if(this[j]=o,o.wrapper=this,n){const u=n.equals;u&&(o.equal=u),o.watched=n[t.subtle.watched],o.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return Ac.call(this[j])}set(s){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(cc())throw new Error("Writes to signals not permitted during Watcher callback");const n=this[j];xc(n,s)}}t.State=e;class i{[j];#t(){}static{t.isComputed=s=>typeof s=="object"&&#t in s}constructor(s,n){const o=bc(s)[It];if(o.consumerAllowSignalWrites=!0,this[j]=o,o.wrapper=this,n){const u=n.equals;u&&(o.equal=u),o.watched=n[t.subtle.watched],o.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return Ja(this[j])}}t.Computed=i,(r=>{function s(l){let c,h=null;try{h=at(null),c=l()}finally{at(h)}return c}r.untrack=s;function n(l){if(!(0,t.isComputed)(l)&&!(0,t.isWatcher)(l))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return l[j].producerNode?.map(c=>c.wrapper)??[]}r.introspectSources=n;function a(l){if(!(0,t.isComputed)(l)&&!(0,t.isState)(l))throw new TypeError("Called introspectSinks without a Signal argument");return l[j].liveConsumerNode?.map(c=>c.wrapper)??[]}r.introspectSinks=a;function o(l){if(!(0,t.isComputed)(l)&&!(0,t.isState)(l))throw new TypeError("Called hasSinks without a Signal argument");const c=l[j].liveConsumerNode;return c?c.length>0:!1}r.hasSinks=o;function u(l){if(!(0,t.isComputed)(l)&&!(0,t.isWatcher)(l))throw new TypeError("Called hasSources without a Computed or Watcher argument");const c=l[j].producerNode;return c?c.length>0:!1}r.hasSources=u;class d{[j];#t(){}static{t.isWatcher=c=>#t in c}constructor(c){let h=Object.create(xe);h.wrapper=this,h.consumerMarkedDirty=c,h.consumerIsAlwaysLive=!0,h.consumerAllowSignalWrites=!1,h.producerNode=[],this[j]=h}#e(c){for(const h of c)if(!(0,t.isComputed)(h)&&!(0,t.isState)(h))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...c){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(c);const h=this[j];h.dirty=!1;const m=at(h);for(const y of c)Ut(y[j]);at(m)}unwatch(...c){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(c);const h=this[j];ot(h);for(let m=h.producerNode.length-1;m>=0;m--)if(c.includes(h.producerNode[m].wrapper)){Wt(h.producerNode[m],h.producerIndexOfThis[m]);const y=h.producerNode.length-1;if(h.producerNode[m]=h.producerNode[y],h.producerIndexOfThis[m]=h.producerIndexOfThis[y],h.producerNode.length--,h.producerIndexOfThis.length--,h.nextProducerIndex--,m<h.producerNode.length){const A=h.producerIndexOfThis[m],_=h.producerNode[m];De(_),_.liveConsumerIndexOfThis[A]=m}}}getPending(){if(!(0,t.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[j].producerNode.filter(h=>h.dirty).map(h=>h.wrapper)}}r.Watcher=d;function g(){return dc()?.wrapper}r.currentComputed=g,r.watched=Symbol("watched"),r.unwatched=Symbol("unwatched")})(t.subtle||(t.subtle={}))})(k||(k={}));var Oe=!1,Za=new k.subtle.Watcher(()=>{Oe||(Oe=!0,queueMicrotask(()=>{Oe=!1;for(const t of Za.getPending())t.get();Za.watch()}))}),kc=Symbol("SignalWatcherBrand"),Bc=new FinalizationRegistry(t=>{t.unwatch(...k.subtle.introspectSources(t))}),Xa=new WeakMap;function Sc(t){return t[kc]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),t):class extends t{constructor(){super(...arguments),this._$St=new Map,this._$So=new k.State(0),this._$Si=!1}_$Sl(){var e,i;const r=[],s=[];this._$St.forEach((a,o)=>{(a?.beforeUpdate?r:s).push(o)});const n=(e=this.h)===null||e===void 0?void 0:e.getPending().filter(a=>a!==this._$Su&&!this._$St.has(a));r.forEach(a=>a.get()),(i=this._$Su)===null||i===void 0||i.get(),n.forEach(a=>a.get()),s.forEach(a=>a.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new k.Computed(()=>{this._$So.get(),super.performUpdate()});const e=this.h=new k.subtle.Watcher(function(){const i=Xa.get(this);i!==void 0&&(i._$Si===!1&&(new Set(this.getPending()).has(i._$Su)?i.requestUpdate():i._$Sv()),this.watch())});Xa.set(e,this),Bc.register(this,e),e.watch(this._$Su),e.watch(...Array.from(this._$St).map(([i])=>i))}_$Sp(){if(this.h===void 0)return;let e=!1;this.h.unwatch(...k.subtle.introspectSources(this.h).filter(i=>{var r;const s=((r=this._$St.get(i))===null||r===void 0?void 0:r.manualDispose)!==!0;return s&&this._$St.delete(i),e||(e=!s),s})),e||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(e,i){var r;this._$S_();const s=new k.Computed(()=>{e()});return this.h.watch(s),this._$St.set(s,i),(r=i?.beforeUpdate)!==null&&r!==void 0&&r?k.subtle.untrack(()=>s.get()):this.updateComplete.then(()=>k.subtle.untrack(()=>s.get())),()=>{this._$St.delete(s),this.h.unwatch(s),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var V={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Vt=t=>(...e)=>({_$litDirective$:t,values:e}),Ht=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},{I:Oc}=ac,Ya=t=>t,jc=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e,Qa=t=>t.strings===void 0,to=()=>document.createComment(""),Et=(t,e,i)=>{const r=t._$AA.parentNode,s=e===void 0?t._$AB:e._$AA;if(i===void 0){const n=r.insertBefore(to(),s),a=r.insertBefore(to(),s);i=new Oc(n,a,t,t.options)}else{const n=i._$AB.nextSibling,a=i._$AM,o=a!==t;if(o){let u;i._$AQ?.(t),i._$AM=t,i._$AP!==void 0&&(u=t._$AU)!==a._$AU&&i._$AP(u)}if(n!==s||o){let u=i._$AA;for(;u!==n;){const d=Ya(u).nextSibling;Ya(r).insertBefore(u,s),u=d}}}return i},et=(t,e,i=t)=>(t._$AI(e,i),t),Pc={},eo=(t,e=Pc)=>t._$AH=e,Fc=t=>t._$AH,je=t=>{t._$AR(),t._$AA.remove()},At=(t,e)=>{const i=t._$AN;if(i===void 0)return!1;for(const r of i)r._$AO?.(e,!1),At(r,e);return!0},qt=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while(i?.size===0)},io=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),Mc(e)}};function Nc(t){this._$AN!==void 0?(qt(this),this._$AM=t,io(this)):this._$AM=t}function Tc(t,e=!1,i=0){const r=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(e)if(Array.isArray(r))for(let n=i;n<r.length;n++)At(r[n],!1),qt(r[n]);else r!=null&&(At(r,!1),qt(r));else At(this,t)}var Mc=t=>{t.type==V.CHILD&&(t._$AP??=Tc,t._$AQ??=Nc)},Lc=class extends Ht{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),io(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(At(this,t),qt(this))}setValue(t){if(Qa(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}},Pe=!1,Fe=new k.subtle.Watcher(async()=>{Pe||(Pe=!0,queueMicrotask(()=>{Pe=!1;for(const t of Fe.getPending())t.get();Fe.watch()}))}),zc=class extends Lc{_$S_(){var t,e;this._$Sm===void 0&&(this._$Sj=new k.Computed(()=>{var i;const r=(i=this._$SW)===null||i===void 0?void 0:i.get();return this.setValue(r),r}),this._$Sm=(e=(t=this._$Sk)===null||t===void 0?void 0:t.h)!==null&&e!==void 0?e:Fe,this._$Sm.watch(this._$Sj),k.subtle.untrack(()=>{var i;return(i=this._$Sj)===null||i===void 0?void 0:i.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(t){return k.subtle.untrack(()=>t.get())}update(t,[e]){var i,r;return(i=this._$Sk)!==null&&i!==void 0||(this._$Sk=(r=t.options)===null||r===void 0?void 0:r.host),e!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=e,this._$S_(),k.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},Rc=Vt(zc),ro=t=>(e,...i)=>t(e,...i.map(r=>r instanceof k.State||r instanceof k.Computed?Rc(r):r)),Rh=ro(v),Ih=ro(Lt),Uh=k.State,Wh=k.Computed;function so(t,e){return new Promise(i=>{let r=!1;const s=a=>{r||(r=!0,i(a))},n=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:e?.media,accept:e?.accept,resolve:s}});t.dispatchEvent(n),n.defaultPrevented||s(null)})}var Gt=t=>typeof t=="number"&&Number.isFinite(t),Kt=t=>typeof t=="string",no=t=>typeof t=="boolean",ao=t=>Array.isArray(t)&&t.every(Gt),oo=t=>{if(!t||typeof t!="object")return!1;const{columns:e,rows:i}=t;return Array.isArray(e)&&e.every(Kt)&&Array.isArray(i)&&i.every(r=>Array.isArray(r)&&r.every(s=>s===null||Kt(s)||Gt(s)))},uo={number:Gt,string:Kt,boolean:no,series:ao,table:oo};function Ic(t,e){return Object.hasOwn(uo,t)&&uo[t](e)}function Uc(t,e){const{accepts:i}=t;return!Array.isArray(i)||!i.length?!0:typeof e=="string"&&i.includes(e)}var lo=["label","description","placeholder","confirm","disabledReason"],co=["hidden","disabled","readOnly"],Wc={hidden:!1,disabled:!0,readOnly:!0},ho=["options","children"];function Ne(t){if(!t||typeof t!="object")return!1;const e=t;return lo.some(i=>typeof e[i]=="function")||co.some(i=>typeof e[i]=="function")||ho.some(i=>Array.isArray(e[i])&&e[i].some(Ne))}function po(t,e){if(!Ne(e))return e;const i={...e};for(const r of lo)if(typeof i[r]=="function")try{i[r]=i[r](t)}catch{i[r]=void 0}for(const r of co)if(typeof i[r]=="function"){let s;try{s=i[r](t)}catch{s=Wc[r]}i[r]=s===void 0?void 0:!!s}for(const r of ho)Array.isArray(i[r])&&(i[r]=i[r].map(s=>po(t,s)));return i}function fo(t){return!!t&&typeof t=="object"&&Object.values(t).some(Ne)}function Jt(t,e){return fo(e)?Object.fromEntries(Object.entries(e).map(([i,r])=>[i,po(t,r)])):e}var Vc=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Te(t){const e=t.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(e)&&!Vc.has(e)}var Zt=new WeakMap,go=["datapending","datachange","dataerror","datarelease"],vo=["contenteditable","lang","shared","id","standalone"];function Me(t){for(let e=t;e;){const i=e.closest("[lang]");if(i)return i.getAttribute("lang")??"";const r=e.getRootNode();e=r instanceof ShadowRoot?r.host:null}return""}var Hc=class{constructor(t,e={}){this.host=t,this.callbacks=e}#t;#e;#i;#n=new Set;#o;get lang(){return this.callbacks.language?.()??Me(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(t){t===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",t)}getSnapshot=()=>{const t=this.dataBlock,e=this.#o,i=Object.fromEntries((this.callbacks.attributes?.()??[]).map(n=>[n,this.host.getAttribute(n)])),r=e&&Object.keys(i).length===Object.keys(e.attributes).length&&Object.entries(i).every(([n,a])=>e.attributes[n]===a),s={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:r?e.attributes:Object.freeze(i),data:t?.textContent??null,dataType:this.#m(t),dataBlock:t,dataSlot:t?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#E(t),dataError:this.#p};return e&&Object.entries(s).every(([n,a])=>e[n]===a)?e:this.#o=Object.freeze(s)};subscribe=t=>(this.#n.add(t),()=>{this.#n.delete(t)});#r(t,e){this.callbacks.update?.(t,e),this.#n.forEach(i=>i())}attributeChanged(t,e,i){e!==i&&(t==="lang"||t==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(t)&&this.#r(t,e)):t==="shared"||t==="id"?(this.#d=null,this.host.isConnected?this.#v():this.callbacks.attributes?.().includes(t)&&this.#r(t,e)):this.#r(t,e))}contextChanged(){const t=this.lang,e=this.editable;if(t!==this.#e){const i=this.#e;this.#e=t,this.#r("lang",i)}if(e!==this.#i){const i=this.#i;this.#i=e,this.#r("editable",i)}}get dataBlock(){const t=Array.from(this.host.children).filter(e=>e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.localName==="script"&&Te(e.type)&&!e.hasAttribute("src"));return t.find(e=>this.#s(e))??t[0]??null}#s(t){return!!t&&t.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(t.type)}#a(t){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),t?.type,t?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(e=>e.nodeType===7&&e.nodeName==="ww-grouping").map(e=>e.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#m(this.dataBlock)}#m(t){return t?.type??this.host.constructor.dataType}#u;#f;#d=null;#C;#c=!1;#g;#h="local";#l=!1;#b;#p=null;get dataReady(){return this.#E(this.dataBlock)}#E(t){if(!this.host.isConnected)return!1;if(!this.#s(t))return!0;const e=this.#a(t);return t===this.#u&&this.#f===e&&(!this.#c||t===this.#d&&this.#C===e)}#y(t=this.dataBlock){return{block:t,mode:this.#h}}#v(){if(!(!this.host.isConnected||this.#l)){this.#l=!0;try{const t=this.dataBlock,e=this.#a(t);if(t!==this.#u||e!==this.#f){if(this.#u=t,this.#f=e,this.#d=null,this.#p=null,this.#c=!1,this.#h="local",this.#s(t)){const i=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,r=new i("datarequest",{bubbles:!0,cancelable:!0});t.dispatchEvent(r)||(this.#c=!0)}this.#c||this.#w("local")}else!this.#c&&this.data!==this.#g&&this.#w("local");this.#r("data")}finally{this.#l=!1}}}#w(t){this.#h=t,this.#d=this.dataBlock,this.#C=this.#a(this.#d),this.#g=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#y()),this.#r("data")}#A=t=>{const e=this.dataBlock;if(!this.host.isConnected||!e||t.target!==e||!this.#s(e))return;if(t.type==="datarelease"){this.#u=void 0,this.#v();return}const i=t.detail;this.#c=!0,this.#u=e,this.#f=this.#a(e),i?.mode?this.#h=i.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),t.type==="datachange"?this.#w(this.#h):(t.type==="datapending"?(this.#d=null,this.#p=null,this.callbacks.dataPending?.(this.#y(e))):(this.#p=new Error(i?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#y(e))),this.#r("data"))};setData(t,e,i={}){if(!Te(t))throw new TypeError(`'${t}' is not a data block type`);if(Object.keys(i).some(a=>a.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#v();const r=this.dataBlock;if(r&&this.#c&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const s=t==="application/json"?e.replace(/</g,"\\u003c"):e;if(/<\/script[\s/>]/i.test(s))throw new TypeError("Data blocks cannot contain a closing script tag");const n=r??this.host.ownerDocument.createElement("script");for(const[a,o]of Object.entries(i))n.setAttribute(a,o);n.type=t,n.textContent=s,r||this.host.append(n),this.#r("data")}connect(){const{host:t}=this;if(this.#t)return;const e=this.#t=t.ownerDocument,i=e.defaultView?.MutationObserver??MutationObserver;let r=Zt.get(e);if(!r){const n=new Set,a=new i(()=>n.forEach(o=>o.contextChanged()));a.observe(e.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),r={runtimes:n,observer:a},Zt.set(e,r)}r.runtimes.add(this),this.#e=void 0,this.contextChanged();const s=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const n of go)s.addEventListener.call(t,n,this.#A);this.#b=new i(()=>this.#v()),this.#b.observe(t,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#u=void 0,this.#v()}disconnect(){const t=this.#t;if(!t)return;this.#t=void 0,this.#b?.disconnect(),this.#b=void 0;const e=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const r of go)e.removeEventListener.call(this.host,r,this.#A);this.#d=null;const i=Zt.get(t);i?.runtimes.delete(this),i&&!i.runtimes.size&&(i.observer.disconnect(),Zt.delete(t))}},ut=Vt(class extends Ht{constructor(t){if(super(t),t.type!==V.PROPERTY&&t.type!==V.ATTRIBUTE&&t.type!==V.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Qa(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===M||e===b)return e;const i=t.element,r=t.name;if(t.type===V.PROPERTY){if(e===i[r])return M}else if(t.type===V.BOOLEAN_ATTRIBUTE){if(!!e===i.hasAttribute(r))return M}else if(t.type===V.ATTRIBUTE&&i.getAttribute(r)===e+"")return M;return eo(t),e}}),mo=(t,e,i)=>{const r=new Map;for(let s=e;s<=i;s++)r.set(t[s],s);return r},Le=Vt(class extends Ht{constructor(t){if(super(t),t.type!==V.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let r;i===void 0?i=e:e!==void 0&&(r=e);const s=[],n=[];let a=0;for(const o of t)s[a]=r?r(o,a):a,n[a]=i(o,a),a++;return{values:n,keys:s}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,r]){const s=Fc(t),{values:n,keys:a}=this.dt(e,i,r);if(!Array.isArray(s))return this.ut=a,n;const o=this.ut??=[],u=[];let d,g,l=0,c=s.length-1,h=0,m=n.length-1;for(;l<=c&&h<=m;)if(s[l]===null)l++;else if(s[c]===null)c--;else if(o[l]===a[h])u[h]=et(s[l],n[h]),l++,h++;else if(o[c]===a[m])u[m]=et(s[c],n[m]),c--,m--;else if(o[l]===a[m])u[m]=et(s[l],n[m]),Et(t,u[m+1],s[l]),l++,m--;else if(o[c]===a[h])u[h]=et(s[c],n[h]),Et(t,s[l],s[c]),c--,h++;else if(d===void 0&&(d=mo(a,h,m),g=mo(o,l,c)),d.has(o[l]))if(d.has(o[c])){const y=g.get(a[h]),A=y!==void 0?s[y]:null;if(A===null){const _=Et(t,s[l]);et(_,n[h]),u[h]=_}else u[h]=et(A,n[h]),Et(t,s[l],A),s[y]=null;h++}else je(s[c]),c--;else je(s[l]),l++;for(;h<=m;){const y=Et(t,u[m+1]);et(y,n[h]),u[h++]=y}for(;l<=c;){const y=s[l++];y!==null&&je(y)}return this.ut=a,eo(t,u),M}}),bo={};p(bo,{compatibleControl:()=>xo,formatWidgetDuration:()=>yo,isRecord:()=>N,isWidgetFileFormat:()=>Jc,localizedText:()=>Do,matchesWidgetFileFormat:()=>Zc,parseWidgetDuration:()=>_o,readWidgetOption:()=>i0,validWidgetOptionValue:()=>r0,widgetActionRows:()=>n0,widgetActionState:()=>Qc,widgetConversionMethod:()=>a0,widgetDeclarations:()=>e0,widgetOptionAttribute:()=>Eo,widgetOptionAttributeValue:()=>t0,widgetOptionControls:()=>qc,widgetOptionDeclaration:()=>ko,widgetOptionGroupState:()=>Xc,widgetOptionState:()=>$o,widgetOptionType:()=>Co,widgetOptionTypes:()=>wo,widgetOptionValue:()=>ct,widgetReferenceOption:()=>s0,widgetTreeLeaves:()=>Xt});var wo=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],qc=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],Gc=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,Kc=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function Jc(t){return typeof t=="string"&&(Gc.test(t)||Kc.test(t))}function Zc(t,e){const i=e.toLowerCase();return i.startsWith(".")?t.name.toLowerCase().endsWith(i):t.type.split(";",1)[0].trim().toLowerCase()===i}function yo(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(9).split("."),r=Number(e),s=Math.floor(r/3600),n=Math.floor(r/60)%60,a=i.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:n}:${String(r%60).padStart(2,"0")}${a?`.${a}`:""}`}function _o(t){const e=t.trim().split(":");if(e.length>3||!e.every((s,n)=>(n===e.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(s)))return;const i=e.map(Number);if(i.slice(1).some(s=>s>=60))return;const r=i.reduce((s,n)=>s*60+n,0);return Number.isFinite(r)?r:void 0}var N=t=>!!t&&typeof t=="object"&&!Array.isArray(t),lt=t=>typeof t=="number"&&Number.isFinite(t)?t:void 0,dt=t=>typeof t=="string"?t:void 0,P=(t,e)=>{if(typeof t=="string")return t;if(!N(t))return;const i=Object.entries(t).filter(r=>typeof r[1]=="string");return Do(Object.fromEntries(i),e)},ze=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,e=>e.toUpperCase());function Co(t){return t===Boolean?"boolean":t===Number?"number":t===Array?"array":t===Object?"object":t===String||t===void 0?"string":wo.includes(t)?t:"string"}function Eo(t,e){return e.attribute===!1?null:typeof e.attribute=="string"?e.attribute:t.toLowerCase()}function ct(t,e=0){return t==null||e>8?null:typeof t=="string"||typeof t=="boolean"?t:typeof t=="number"?Number.isFinite(t)?t:null:Array.isArray(t)?t.slice(0,1e3).map(i=>ct(i,e+1)):N(t)&&Object.getPrototypeOf(t)===Object.prototype||N(t)&&Object.getPrototypeOf(t)===null?Object.fromEntries(Object.entries(t).slice(0,1e3).map(([i,r])=>[i,ct(r,e+1)])):null}var Ao=(t,e)=>({...t.hidden===!0?{hidden:!0}:{},...t.disabled===!0?{disabled:!0}:{},...P(t.disabledReason,e)?{disabledReason:P(t.disabledReason,e)}:{}});function Xc(t,e,i){const r=N(e)?e:{};return{name:t,label:P(r.label,i)??ze(t),...P(r.description,i)?{description:P(r.description,i)}:{},...r.collapsible===!0?{collapsible:!0}:{},...r.collapsed===!0?{collapsed:!0}:{},...r.advanced===!0?{advanced:!0}:{}}}var xo=(t,e,i)=>t==="boolean"?e==="checkbox"||e==="switch":t==="string"?e==="language":t==="number"?e==="input"||e==="range"||e==="duration":t==="select"?e==="select"||i===!0&&e==="tree"||!i&&(e==="radio"||e==="segmented"):!1;function Yc(t,e){const i=new Set;let r=1e3;const s=(n,a=0)=>a>8?[]:n.slice(0,Math.max(0,r)).flatMap(o=>{if(r--<=0||!N(o))return[];const u=P(o.label,e)??dt(o.value)??"Group",d=P(o.description,e),g={label:u,...d?{description:d}:{}};if(Array.isArray(o.children)){const l=s(o.children,a+1);return l.length?[{...g,children:l}]:[]}return typeof o.value!="string"||i.has(o.value)?[]:(i.add(o.value),[{...g,value:o.value}])});return s(t)}function Xt(t){return t.flatMap(e=>e.children?Xt(e.children):typeof e.value=="string"?[{value:e.value,label:e.label,...e.description?{description:e.description}:{}}]:[])}function $o(t,e,i,r){const s=N(e)?e:{},n=Co(s.type),a=n==="select"&&s.multiple===!0&&s.control==="tree"?Yc(Array.isArray(s.options)?s.options:[],r):void 0,o=a?Xt(a):Array.isArray(s.options)?s.options.flatMap(d=>N(d)&&typeof d.value=="string"?[{value:d.value,label:P(d.label,r)??d.value,...P(d.description,r)?{description:P(d.description,r)}:{}}]:[]):void 0,u={...Ao(s,r),name:t,type:n,label:P(s.label,r)??ze(t),attribute:Eo(t,s),value:ct(i),...n==="boolean"&&s.attribute!==!1&&s.inverted===!0?{inverted:!0}:{},description:P(s.description,r),placeholder:P(s.placeholder,r),multiline:s.multiline===!0||void 0,min:lt(s.min),max:lt(s.max),step:lt(s.step),pattern:dt(s.pattern),minlength:lt(s.minlength),maxlength:lt(s.maxlength),swatches:Array.isArray(s.swatches)?s.swatches.filter(d=>typeof d=="string"):void 0,media:n==="media"&&(s.media==="image"||s.media==="audio"||s.media==="video")?s.media:void 0,accept:n==="media"?dt(s.accept):void 0,multiple:s.multiple===!0||void 0,choices:o,tree:a,selector:n==="reference"?dt(s.selector):void 0,excludeSelf:n==="reference"&&typeof s.excludeSelf=="boolean"?s.excludeSelf:void 0,group:dt(s.group),control:xo(n,s.control,s.multiple)?s.control:void 0,unit:dt(s.unit),steps:n==="number"&&Array.isArray(s.steps)?[...new Set(s.steps.filter(d=>lt(d)!==void 0))].sort((d,g)=>d-g):void 0,readOnly:s.readOnly===!0||void 0};return Object.fromEntries(Object.entries(u).filter(([,d])=>d!==void 0))}function Qc(t,e,i){const r=N(e)?e:{},s=P(r.description,i);return{name:t,label:P(r.label,i)??ze(t),...s?{description:s}:{},...Ao(r,i),...typeof r.group=="string"?{group:r.group}:{},...typeof r.buttonGroup=="string"?{buttonGroup:r.buttonGroup}:{},...typeof r.icon=="string"?{icon:r.icon}:{},...r.intent==="default"||r.intent==="danger"?{intent:r.intent}:{},...P(r.confirm,i)?{confirm:P(r.confirm,i)}:{},...N(r.input)&&r.input.type==="file"?{input:{type:"file",...typeof r.input.accept=="string"?{accept:r.input.accept}:{},...r.input.multiple===!0?{multiple:!0}:{}}}:{}}}function t0(t,e,i=!1,r=!1){return t==="boolean"?e===!r?"":null:e===null||e===""?null:t==="object"||t==="array"||t==="select"&&i?JSON.stringify(e):String(e)}function Do(t,e){if(typeof t=="string")return t;if(!t)return;const i=e.toLowerCase(),r=Object.keys(t).find(a=>a.toLowerCase()===i),s=i.split("-")[0],n=Object.keys(t).find(a=>a.toLowerCase()===s);return r&&t[r]||n&&t[n]||t._}function e0(t,e){const i=r=>{try{const s=t[r],n=N(s)?s:t.constructor[r];return N(n)?r==="convertFrom"||r==="convertTo"?n:Jt(t,n)??{}:{}}catch{return{}}};return e==="options"?{...i("dynamicOptions"),...i(e)}:i(e)}function ko(t,e,i){if(!N(i)||typeof i.attribute=="string"||i.attribute===!1)return i;let r;try{r=t.constructor.elementProperties}catch{return i}const s=r instanceof Map?r.get(e):void 0;return N(s)?typeof s.attribute=="string"||s.attribute===!1?{...i,attribute:s.attribute}:s.state===!0?{...i,attribute:!1}:i:i}function i0(t,e,i,r){const s=ko(t,e,i);let n=null;try{n=t[e]}catch{}const a=$o(e,s,n,r);if(a.inverted&&a.attribute!==null)return{...a,value:!t.hasAttribute(a.attribute)};if(n!==void 0||a.attribute===null)return a;const o=t.getAttribute(a.attribute),u=a.type==="boolean"?o!==null:a.type==="number"&&o!==null?Number(o):o;return{...a,value:ct(u)}}function r0(t,e,i){if(e===null||e==="")return!0;if(t.type==="boolean")return typeof e=="boolean";if(t.type==="number")return typeof e=="number"&&Number.isFinite(e)&&(t.control!=="duration"||e>=0)&&(t.min===void 0||e>=t.min)&&(t.max===void 0||e<=t.max)&&(!t.steps?.length||t.steps.includes(e))&&(t.control!=="duration"||!t.step||t.step<=0||Math.abs((e-(t.min??0))/t.step-Math.round((e-(t.min??0))/t.step))<1e-7);if(t.type==="reference")return typeof e=="string"&&!!t.choices?.some(r=>r.value===e);if(t.type==="select"){let r=null;if(t.control==="tree")try{r=i[t.name]}catch{return!1}const s=n=>typeof n=="string"&&(t.control==="tree"?!!t.choices?.some(a=>a.value===n)||Array.isArray(r)&&r.includes(n):!t.choices?.length||t.choices.some(a=>a.value===n));return t.multiple?Array.isArray(e)&&e.every(s):s(e)}return!0}function s0(t,e,i,r,s=i){if(e.type!=="reference")return e;const n=new Map;s.querySelectorAll("[id]").forEach(a=>{a.id&&n.set(a.id,(n.get(a.id)??0)+1)});try{const a=Array.from(i.querySelectorAll(e.selector??"*")).flatMap(o=>{if(!r(o)||!o.id||n.get(o.id)!==1||e.excludeSelf!==!1&&o===t)return[];const u=o.getAttribute("aria-label")||o.getAttribute("title")||o.localName;return[{value:o.id,label:`${u} #${o.id}`}]});return{...e,choices:a,...typeof e.value=="string"&&e.value&&!a.some(o=>o.value===e.value)?{referenceMissing:!0}:{}}}catch{return{...e,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function n0(t){const e=[];for(const i of t){const r=e.at(-1);i.buttonGroup&&r?.[0].buttonGroup===i.buttonGroup?r.push(i):e.push([i])}return e}function a0(t,e){try{const i=typeof e=="string"?t[e]:e;return typeof i=="function"?i:void 0}catch{return}}var o0=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],u0=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),Bo=t=>t.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function So(t){try{return new Intl.Locale(t).language}catch{return""}}function l0(t){const e=new Intl.DisplayNames([t],{type:"language",fallback:"none"});return e.resolvedOptions().locale.split("-")[0]===t.split("-")[0]?e.of(t):void 0}var Yt=[...o0].sort((t,e)=>t.name.localeCompare(e.name,"en",{sensitivity:"base"})).map(({code:t,name:e})=>{const i=l0(t),r=i&&Bo(i)!==Bo(e)&&!t.startsWith("en-")?`${e} (${i})`:e;return{value:t,label:r,description:t}}),d0=new Map(Yt.map(t=>[t.value,So(t.value)]));function c0(t=globalThis.navigator?.languages??[]){const e=new Set(t.map(So)),i=[],r=[];for(const s of Yt)(e.has(d0.get(s.value))?i:r).push(s);return!i.length||!r.length?Yt:[...i,{...r[0],dividerBefore:!0},...r.slice(1)]}function h0(t){const e=Yt.find(i=>i.value.toLowerCase()===t.toLowerCase());if(e)return e.label;try{return u0.of(t)??t}catch{return t}}var p0=globalThis.HTMLElement??class{},f0=class Uu extends p0{static observedAttributes=["label","value","placeholder","disabled"];#t;#e;#i;#n=new Map;constructor(){super();const e=this.attachShadow({mode:"open",delegatesFocus:!0}),i=this.ownerDocument,r=i.createElement("style");r.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#t=i.createElement("select"),this.#t.setAttribute("part","control"),this.#e=i.createElement("option"),this.#e.value="",this.#i=i.createElement("option"),this.#t.append(this.#e);for(const{value:s,label:n}of c0(i.defaultView?.navigator.languages)){const a=i.createElement("option");a.value=s,a.textContent=n,this.#n.set(s.toLowerCase(),s),this.#t.append(a)}this.#t.addEventListener("change",s=>{s.stopPropagation(),!this.disabled&&(this.value=this.#t.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),e.append(r,this.#t)}get label(){return this.getAttribute("label")??"Language"}set label(e){this.setAttribute("label",e)}get value(){return this.getAttribute("value")??""}set value(e){e?this.setAttribute("value",e):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(e){e===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",e)}connectedCallback(){for(const e of Uu.observedAttributes){if(!Object.hasOwn(this,e))continue;const i=Reflect.get(this,e);Reflect.deleteProperty(this,e),Reflect.set(this,e,i)}this.#t.setAttribute("aria-label",this.label),this.#t.disabled=this.disabled,this.#e.textContent=this.placeholder,this.#o()}attributeChangedCallback(e,i,r){i!==r&&(e==="value"?this.#o():e==="label"?this.#t.setAttribute("aria-label",this.label):e==="disabled"?this.#t.disabled=this.disabled:e==="placeholder"&&(this.#e.textContent=this.placeholder))}#o(){const e=this.value,i=this.#n.get(e.toLowerCase());e&&!i?(this.#i.value=e,this.#i.textContent=h0(e),this.#e.after(this.#i)):this.#i.remove(),this.#t.value=i??e}};function g0(){const t=globalThis.customElements;t&&!t.get("ww-language-picker")&&t.define("ww-language-picker",f0)}var Oo=R`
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

`;function v0(t,e){if(t.type==="boolean")return e.checked;if(t.type==="select"&&t.multiple)return Array.from(e.selectedOptions,i=>i.value);if(t.type==="number"){if(!e.value.trim())return null;if(t.control!=="duration")return Number(e.value);const i=_o(e.value),r=t.step&&t.step>0?(i-(t.min??0))/t.step:0;if(i===void 0||t.min!==void 0&&i<t.min||t.max!==void 0&&i>t.max||Math.abs(r-Math.round(r))>1e-7){e.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),e.reportValidity();return}return i}if(t.type==="object"||t.type==="array"){if(!e.value.trim())return null;try{return ct(JSON.parse(e.value))}catch{e.setCustomValidity("Enter valid JSON"),e.reportValidity();return}}return e.value}function jo(t,e,i="",r){if(t.hidden)return b;const s=!!(t.disabled||t.readOnly),n=c=>{s||e(t.name,c)},a=c=>{if(s)return;const h=c.currentTarget;if("setCustomValidity"in h&&h.setCustomValidity(""),"checkValidity"in h&&!h.checkValidity()){h.reportValidity();return}const m=v0(t,h);m!==void 0&&n(m)},o=v`${t.description?v`<span class="develop-field-help">${t.description}</span>`:b}
    ${t.disabledReason&&s?v`<span class="develop-field-help">${t.disabledReason}</span>`:b}`,u=t.unit?v`<span class="widget-option-unit">${t.unit}</span>`:b,d=r?.label??v`<span class="develop-field-label" id=${`widget-${i}${t.name}`}>${t.label}</span>`;if(t.type==="boolean")return v`
    <label class="develop-field widget-option-checkbox" title=${t.disabledReason??t.description??""}>
      <input type="checkbox" class=${t.control==="switch"?"editor-switch":b} role=${t.control==="switch"?"switch":b}
        .checked=${t.value===!0} ?disabled=${s} @change=${a} />
      <span class="develop-field-label">${t.label}</span>${u}
    </label>${o}
  `;const g=t.value===null?"":typeof t.value=="object"?JSON.stringify(t.value,void 0,2):String(t.value);if(t.type==="select"&&t.control==="tree"){const c=new Set(Array.isArray(t.value)?t.value.filter(A=>typeof A=="string"):[]),h=(A,_)=>{const $=new Set(c);for(const T of A)_?$.add(T):$.delete(T);n([...$])},m=(A,_,$)=>{const T=Xt(A).map(L=>L.value),O=T.filter(L=>c.has(L)).length;return v`<label><input type="checkbox" data-tree-group=${$??b} ?data-tree-select-all=${$===void 0}
        .checked=${T.length>0&&O===T.length} .indeterminate=${O>0&&O<T.length}
        ?disabled=${s||!T.length} @click=${L=>L.stopPropagation()}
        @change=${L=>h(T,L.currentTarget.checked)} />${_}</label>`},y=A=>v`<ul>${A.map(_=>v`<li>
      ${_.children?v`<details><summary>${m(_.children,_.label,_.label)}</summary>
        ${y(_.children)}</details>`:v`<label title=${_.description??""}>
        <input type="checkbox" data-value=${_.value} .checked=${c.has(_.value)} ?disabled=${s}
          @change=${$=>h([_.value],$.currentTarget.checked)} />${_.label}</label>`}
    </li>`)}</ul>`;return v`<div class="develop-field widget-option-field">${d}
      <div class="widget-option-tree" role="group" aria-label=${t.label}>
        ${m(t.tree??[],"Select all")}${y(t.tree??[])}
      </div>${o}</div>`}if(t.type==="select"&&(t.control==="radio"||t.control==="segmented")){const c=`widget-${i}${t.name}`;return v`<div class="develop-field widget-option-field">
      ${d}
      <div class=${t.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${t.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,t.choices?.length??1))}`:b}
        role="group" aria-labelledby=${c}>
        ${(t.choices??[]).map(h=>t.control==="radio"?v`
          <label><input type="radio" name=${c} value=${h.value} .checked=${t.value===h.value}
            ?disabled=${s} @change=${()=>n(h.value)} />${h.label}</label>`:v`
          <button type="button" aria-pressed=${t.value===h.value} title=${h.description??h.label}
            ?disabled=${s} @click=${()=>n(h.value)}>${h.label}</button>`)}
      </div>${u}${o}
    </div>`}let l;if(t.type==="number"&&t.control==="duration")l=v`<input type="text" data-duration aria-label=${t.label} inputmode="decimal" .value=${typeof t.value=="number"?yo(t.value):""}
      placeholder=${t.placeholder??"m:ss"} min=${t.min??0} max=${t.max??b} step=${t.step??b}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a} />`;else if(t.type==="reference"||t.type==="select"){const c=t.choices??[],h=!!(g&&!c.some(m=>m.value===g));l=r?v`<style-combobox .label=${t.label} .editable=${!1} .disabled=${s}
      .multiple=${!!t.multiple} .values=${Array.isArray(t.value)?t.value.map(String):[]}
      .value=${g} .placeholder=${t.placeholder??"Default"}
      .options=${[...t.multiple?[]:[{value:"",label:"Default"}],...!t.multiple&&h?[{value:g,label:t.type==="reference"?`Missing reference: #${g}`:g,disabled:t.type==="reference"}]:[],...c]}
      @combobox-change=${m=>{if(m.stopPropagation(),t.type==="reference"&&m.detail.value&&!c.some(A=>A.value===m.detail.value))return;const y=m.detail.values??[];t.multiple?n(c.length?y.filter(A=>c.some(_=>_.value===A)):y):n(m.detail.value||null)}}></style-combobox>`:v`<select aria-label=${t.label} ?multiple=${t.multiple} ?disabled=${s} @change=${a}>
      ${t.multiple?b:v`<option value="" .selected=${!g}>${t.placeholder??"Default"}</option>`}
      ${!t.multiple&&h?v`<option .value=${g} .selected=${!0} ?disabled=${t.type==="reference"}>${t.type==="reference"?`Missing reference: #${g}`:g}</option>`:b}
      ${c.map(m=>v`<option .value=${m.value}
        .selected=${Array.isArray(t.value)?t.value.includes(m.value):m.value===g}>${m.label}</option>`)}
    </select>`}else if(t.type==="number"&&t.control==="range"){const c=[...new Set(t.steps??[])].sort((y,A)=>y-A).filter(y=>(t.min===void 0||y>=t.min)&&(t.max===void 0||y<=t.max)),h=c.length>0,m=typeof t.value=="number"?t.value:t.min??c[0]??0;l=v`<input type="range" aria-label=${t.label} min=${h?0:t.min??0} max=${h?c.length-1:t.max??100}
      step=${h?1:t.step??1} .value=${String(h?Math.max(0,c.indexOf(m)):m)}
      aria-valuetext=${`${g}${t.unit?` ${t.unit}`:""}`} ?disabled=${s}
      @input=${y=>{const A=y.currentTarget;n(h?c[Number(A.value)]:Number(A.value))}} /><output>${g}</output>`}else if(r&&t.type==="number"&&t.control!=="input"){const c=t.steps?.length?t.steps:[t.min??0,(t.min??0)+(t.step??1),t.max??(t.min??0)+10*(t.step??1)],h=[...new Set(c)].filter(m=>(t.min===void 0||m>=t.min)&&(t.max===void 0||m<=t.max));l=v`<style-combobox .showValue=${!0} .label=${`${t.label}${t.unit?` (${t.unit})`:""}`} .value=${g}
      .unit=${t.unit??""} .disabled=${s} .placeholder=${t.placeholder??"Default"}
      .options=${h.map((m,y)=>({value:String(m),label:t.steps?.length?"Value":["Low","Medium","High"][y]}))}
      @combobox-change=${m=>{m.stopPropagation();const y=m.detail.value.trim(),A=Number(y),_=document.createElement("input");if(_.type="number",_.required=!0,t.min!==void 0&&(_.min=String(t.min)),t.max!==void 0&&(_.max=String(t.max)),_.step=t.step===void 0?"any":String(t.step),_.value=y,!y||Number.isFinite(A)&&_.checkValidity()&&(!t.steps?.length||t.steps.includes(A)))n(y?A:null);else{const $=m.currentTarget;$.value=g,$.close(!0)}}}></style-combobox>`}else t.type==="color"?l=r?v`<ribbon-combobox variant="color" .name=${`widget-${i}${t.name}`} .label=${t.label}
      .value=${r.safeColor(g)} .swatches=${t.swatches??[]} .disabled=${s}
      @ribbon-combobox-change=${c=>{c.stopPropagation(),n(c.detail.value||null)}}></ribbon-combobox>`:v`<input type="color" aria-label=${t.label} .value=${g}
      ?disabled=${s} @change=${a} />
      ${t.swatches?.length?v`<select aria-label=${`${t.label} presets`} ?disabled=${s} @change=${a}>
        <option value="" .selected=${!t.swatches.includes(g)}>Custom</option>
        ${t.swatches.map(c=>v`<option .value=${c} .selected=${c===g}>${c}</option>`)}
      </select>`:b}`:t.type==="media"?l=v`<div class="widget-option-media">
      <input type="url" aria-label=${t.label} .value=${g} placeholder=${t.placeholder??"https://\u2026"}
        ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a} />
      <button type="button" class="widget-option-media-pick" ?disabled=${s}
        @click=${async c=>{const h=c.currentTarget,m=r?.pickMedia?await r.pickMedia(t):await so(h,{media:t.media,accept:t.accept});m!==null&&!s&&n(m)}}>Choose…</button>
      ${g&&!s?v`<button type="button" class="widget-option-media-clear" @click=${()=>n(null)}>Clear</button>`:b}
    </div>`:t.type==="object"||t.type==="array"?l=v`<textarea data-json aria-label=${t.label} spellcheck="false" .value=${g} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a}></textarea>`:t.type==="string"&&t.control==="language"?(g0(),l=v`<ww-language-picker .label=${t.label} .value=${g} .placeholder=${t.placeholder} .disabled=${s}
      @change=${c=>n(c.currentTarget.value||null)}></ww-language-picker>`):t.type==="string"&&t.multiline?l=v`<textarea aria-label=${t.label} .value=${g} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      minlength=${t.minlength??b} maxlength=${t.maxlength??b} @change=${a}></textarea>`:l=v`<input type=${t.type==="string"?"text":t.type} aria-label=${t.label} .value=${g} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      min=${t.min??b} max=${t.max??b} step=${t.step??(!r&&t.type==="number"?"any":b)}
      pattern=${t.pattern??b} minlength=${t.minlength??b} maxlength=${t.maxlength??b}
      @change=${a} />`;return v`<div class="develop-field widget-option-field">${d}
    <span class="widget-option-value">${l}${r&&t.type==="number"&&!t.control?b:u}</span>${o}</div>`}function Po(t,e,i,r,s){const n=t.filter(d=>!d.hidden),a=e.filter(d=>!d.hidden);if(!n.length&&!a.length)return b;const o=d=>v`
    ${n.filter(g=>(g.group||void 0)===d).map(r)}
    ${s(a.filter(g=>(g.group||void 0)===d))}`,u=[...i];for(const d of[...n,...a])d.group&&!u.some(g=>g.name===d.group)&&u.push({name:d.group,label:d.group});return v`<div class="widget-options">${o()}
    ${Le(u.filter(d=>[...n,...a].some(g=>g.group===d.name)),d=>d.name,d=>v`
      <section class="widget-option-group" data-group=${d.name}>
        ${d.collapsible||d.advanced?v`<details .open=${!d.collapsed&&!d.advanced}>
          <summary>${d.label}</summary>
          ${d.description?v`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${o(d.name)}</div>
        </details>`:v`<strong>${d.label}</strong>
          ${d.description?v`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${o(d.name)}</div>`}
      </section>`)}
  </div>`}var Fo=Object.defineProperty,m0=Object.getOwnPropertyDescriptor,b0=Object.getOwnPropertyNames,w0=Object.prototype.hasOwnProperty,y0=(t,e)=>{for(var i in e)Fo(t,i,{get:e[i],enumerable:!0})},No=(t,e,i,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of b0(e))!w0.call(t,s)&&s!==i&&Fo(t,s,{get:()=>e[s],enumerable:!(r=m0(e,s))||r.enumerable});return t},To=(t,e,i)=>(No(t,e,"default"),i&&No(i,e,"default")),Mo={};y0(Mo,{BrowserWidgetResultStorage:()=>zo,HttpWidgetResultStorage:()=>Io,LitElementWw:()=>Go,WidgetDrawer:()=>E0,WidgetResultConflict:()=>ht,effectAccepts:()=>Uc,hasShape:()=>Ic,isBoolean:()=>no,isDataBlockType:()=>Te,isNumber:()=>Gt,isSeries:()=>ao,isString:()=>Kt,isTable:()=>oo,renderWidgetOptionField:()=>jo,renderWidgetOptions:()=>Po,requestMedia:()=>so,resolveDeclarations:()=>Jt,widgetOptionControlStyles:()=>Oo,widgetResultEndpoint:()=>Re});var D={};To(D,bo);var ht=class extends Error{constructor(){super("A newer result is already saved.")}};function Qt(t){return t==="application/json"||t==="application/xml"}function Lo(t){if(t.type==="application/json")t.text.trim()&&JSON.parse(t.text);else{if(/<\/script[\s/>]/i.test(t.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(t.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var zo=class{constructor(t,e){this.storage=t,this.key=e}async load(t){t.throwIfAborted();const e=this.storage.getItem(this.key);if(e===null)return null;const i=JSON.parse(e);if(!Qt(i?.type)||typeof i.text!="string")throw new Error("The browser result is invalid.");return{type:i.type,text:i.text,revision:e}}async save(t,e,i){if(i.throwIfAborted(),this.storage.getItem(this.key)!==e)throw new ht;const r=JSON.stringify(t);return this.storage.setItem(this.key,r),r}};function Re(t,e){const i=new URL(t,e);if(!["http:","https:"].includes(i.protocol)||i.username||i.password||i.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return i}function Ro(t){const e=t.headers.get("ETag");return e&&/^"[!#-~\u0080-\u00ff]*"$/.test(e)?e:null}var Io=class{constructor(t,e=globalThis.fetch.bind(globalThis)){this.request=e,this.endpoint=Re(t.href,t.href)}endpoint;fetch(t,e){return this.request(this.endpoint.href,{...t,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([e,AbortSignal.timeout(15e3)])})}async load(t){const e=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},t);if(e.status===404)return null;if(e.status!==200)throw new Error(`Could not load the remote result (HTTP ${e.status}).`);const i=e.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!Qt(i))throw new Error("The endpoint must return a JSON or XML result.");const r=Ro(e);if(!r)throw new Error("The endpoint must return a strong ETag.");return{type:i,text:await e.text(),revision:r}}async save(t,e,i){const r=await this.fetch({method:"PUT",headers:{"Content-Type":t.type,...e===null?{"If-None-Match":"*"}:{"If-Match":e}},body:t.text},i);if(r.status===412)throw new ht;if(![200,201,204].includes(r.status))throw new Error(`Could not save the remote result (HTTP ${r.status}).`);const s=Ro(r);if(s)return s;const n=await this.load(i);if(n?.type===t.type&&n.text===t.text)return n.revision;throw new ht}};function _0(t){const e=[];for(let n=t;n;){const a=n.getRootNode();if(n.id&&Array.from(a.querySelectorAll("[id]")).filter(o=>o.id===n.id).length===1)e.unshift(`#${n.id}`);else{const o=n.parentNode?.children;e.unshift(`${n.localName}:${o?Array.from(o).indexOf(n):0}`)}n.parentElement&&!e[0].startsWith("#")?n=n.parentElement:n="host"in a?a.host:null}const{origin:i,pathname:r,search:s}=new URL(t.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([i,r,s,e])}`}function Uo(t){return Array.from(t.children).find(e=>e.localName==="script"&&e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.getAttribute("slot")==="data"&&Qt(e.getAttribute("type"))&&!e.hasAttribute("src"))}var C0=class{constructor(t,e,i,r,s){this.block=t,this.type=e,this.defaults=i,this.storage=r,this.update=s,this.widget=t.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=t.textContent??"",t.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&Uo(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=t=>{t.target!==this.block||t.defaultPrevented||(t.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(t,e={}){this.block.dispatchEvent(new CustomEvent(t,{bubbles:!0,detail:{mode:"local",...e}}))}report(t,e){this.status={state:t,message:e},this.update(this.status),t==="loading"&&this.notify("datapending"),(t==="saving"||t==="saved"||t==="error"||t==="conflict")&&this.notify("datapersistence",{state:t==="saving"?"pending":t==="saved"?"saved":"error",message:e})}fail(t){if(this.controller.signal.aborted)return;const e=t instanceof Error?t.message:String(t);this.ready||this.notify("dataerror",{message:e}),this.report(t instanceof ht?"conflict":"error",e)}async load(){const t=this.controller.signal;this.report("loading");try{const e=await this.storage.load(t);if(t.aborted||!this.current)return;if(e&&e.type!==this.type)throw new Error("The saved result uses a different format.");e&&Lo(e),this.revision=e?.revision??null;const i=e?.text??this.defaults;this.saved=this.type==="application/json"?i.replace(/</g,"\\u003c"):i;const r=this.block.textContent!==this.loadBase;!r&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),e&&r&&this.dirty?this.fail(new ht):(this.report(e?"saved":"ready"),this.flush())}catch(e){this.fail(e)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const t=this.block.textContent??"";t!==this.observed&&(this.observed=t,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const t=this.controller.signal;this.saving=!0;try{for(;!t.aborted&&this.current&&this.dirty;){const e={type:this.type,text:this.block.textContent??""};Lo(e),this.report("saving");const i=await this.storage.save(e,this.revision,t);if(t.aborted||!this.current)return;this.revision=i,this.saved=e.text}!t.aborted&&this.status.state==="saving"&&this.report("saved")}catch(e){this.fail(e)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},Wo=new WeakMap,Vo={kind:"browser"},E0=class extends tt{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[Oo,R`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(t){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(e=>{const i=this.target;e.some(({target:r})=>r===i||r.parentNode===i||this.binding?.block.contains(r))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),t.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=t=>{t.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(t=this.target){return!!t&&t===this.target&&this.isConnected&&t.isConnected&&t.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const t=this.ownerDocument.defaultView?.localStorage;if(!t)throw new Error("Browser storage is unavailable.");return t}endpoint(t){if(!t.trim())throw new Error("Enter a storage endpoint.");return Re(t.trim(),this.ownerDocument.baseURI).href}sync(){const t=this.target;if(!this.active(t)){this.setting!==void 0&&this.reset();return}const e=t.getAttribute("standalone").trim(),i=t.id;if(e!==this.setting||i!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=e,this.identity=i,this.key=_0(t);let n=null;try{n=this.browserStorage().getItem(this.preferenceKey)}catch{}const a=n??e;this.draftKind=a?"http":"browser",this.draftUrl=a||e;try{this.destination=a?{kind:"http",url:this.endpoint(a)}:Vo,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const r=Uo(t),s=r?.type;if(this.binding&&(this.binding.block!==r||this.binding.type!==s)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!r||!Qt(s)){this.defaults=void 0;return}if(this.defaults?.block!==r||this.defaults.type!==s){const n=Wo.get(r),a=n?.type===s?n:{type:s,text:r.textContent??""};Wo.set(r,a),this.defaults={block:r,...a}}!this.binding&&this.destination&&!this.status&&this.bind(r,s),this.binding?.changed()}bind(t,e){if(!(!this.destination||!this.defaults||!this.key))try{const i=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new zo(this.browserStorage(),this.key):new Io(new URL(this.destination.url)));this.binding=new C0(t,e,this.defaults.text,i,r=>{this.status=r,this.requestUpdate()})}catch(i){this.status={state:"error",message:this.message(i)},t.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=t=>{t.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(Vo)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=t=>{t.preventDefault();const e=t.currentTarget.querySelector("#storage-url");if(!e)return;let i;try{i=this.endpoint(e.value)}catch(r){e.setCustomValidity(this.message(r)),e.reportValidity();return}this.switchStorage({kind:"http",url:i})&&(this.draftUrl=i),this.requestUpdate()};switchStorage(t){if(this.status?.state==="saving")return!1;if(t.kind===this.destination?.kind&&(t.kind==="browser"||this.destination.kind==="http"&&this.destination.url===t.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=t;try{this.browserStorage().setItem(this.preferenceKey,t.kind==="http"?t.url:"")}catch{}return this.sync(),!0}message(t){const e=t instanceof Error?t.message:String(t??"");return e.trim()?e:"The action could not be completed."}confirm(t){return this.ownerDocument.defaultView?.confirm?.(t)===!0}locale(t){return t.closest("[lang]")?.getAttribute("lang")??t.ownerDocument.documentElement.lang??"en"}option(t,e,i){const r=(0,D.readWidgetOption)(t,e,i,this.locale(t));return(0,D.widgetReferenceOption)(t,r,t.getRootNode(),s=>s.namespaceURI==="http://www.w3.org/1999/xhtml"&&s.localName.includes("-")&&s.matches(":defined"))}setOption=(t,e)=>{const i=this.target;if(!this.active(i))return;const r=(0,D.widgetDeclarations)(i,"options");if(!Object.hasOwn(r,t))return;const s=this.option(i,t,r[t]);if(s.hidden||s.disabled||s.readOnly||!(0,D.validWidgetOptionValue)(s,e,i)){this.requestUpdate();return}try{if(s.attribute===null)i[t]=e;else{const n=s.attribute.toLowerCase();if(n.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(n))throw new TypeError(`The ${n} attribute cannot be set as an option.`);const a=(0,D.widgetOptionAttributeValue)(s.type,e,s.multiple,s.inverted);if(a===null)i.removeAttribute(s.attribute);else{const o=a.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(n)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(o))throw new TypeError("The option contains an unsafe URL.");i.setAttribute(s.attribute,a)}}this.actionError=void 0}catch(n){this.actionError={name:"",message:this.message(n)}}this.requestUpdate()};action(t,e){const i=(0,D.widgetDeclarations)(t,"actions"),r=Object.hasOwn(i,e)?(0,D.widgetConversionMethod)(t,e):void 0;return r?{method:r,state:(0,D.widgetActionState)(e,i[e],this.locale(t))}:void 0}async run(t,e){if(this.running)return;const i=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await e()}catch(r){this.running===i&&(this.actionError={name:t,message:this.message(r)})}finally{this.running===i&&(this.running=void 0,this.requestUpdate())}}invoke=t=>{const e=this.target;if(!this.active(e)||this.running||this.fileSelection)return;const i=this.action(e,t);if(!i||i.state.hidden||i.state.disabled||i.state.confirm&&!this.confirm(i.state.confirm))return;const r=async s=>{const n=this.action(e,t);!this.active(e)||n?.method!==i.method||n.state.hidden||n.state.disabled||n.state.confirm!==i.state.confirm||JSON.stringify(n.state.input)!==JSON.stringify(i.state.input)||s&&!n.state.input?.multiple&&s.length!==1||await this.run(t,async()=>{s?await i.method.call(e,s):await i.method.call(e)})};i.state.input?this.pick({accept:i.state.input.accept??"",multiple:i.state.input.multiple,select:r}):r()};pick(t){const e=this.renderRoot.querySelector("input[type=file]");e.accept=t.accept,e.multiple=t.multiple===!0,e.value="",this.fileSelection=t;try{e.click()}catch(i){this.fileSelection=void 0,this.actionError={name:"",message:this.message(i)}}this.requestUpdate()}filePicked=t=>{const e=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!e||t.type==="cancel")return;const i=Array.from(t.currentTarget.files??[]);i.length&&e.select(i)};formats(t,e){return Object.entries((0,D.widgetDeclarations)(t,e)).filter(([i,r])=>(0,D.isWidgetFileFormat)(i)&&(0,D.widgetConversionMethod)(t,r)).map(([i])=>i)}convert(t,e,i){if(!this.active(t)||this.running||this.fileSelection)return;const r=()=>{const a=(0,D.widgetDeclarations)(t,e);return Object.hasOwn(a,i)?(0,D.widgetConversionMethod)(t,a[i]):void 0},s=r();if(!s)return;const n=async a=>this.run(`${e}:${i}`,async()=>{if(!this.active(t)||r()!==s)return;const o=a?.[0];if(e==="convertFrom"&&(!o||!(0,D.matchesWidgetFileFormat)(o,i)))throw new TypeError(`Choose a ${i} file to import.`);const u=o?t.outerHTML:null,d=await(o?s.call(t,o):s.call(t));if(!(!this.active(t)||r()!==s)){if(d===null||d===!1){if(o)throw new Error("The file could not be imported into the selected widget.");return}if(u!==null&&u!==t.outerHTML)throw new Error("The widget changed before the file could be imported.");if(o){if(typeof d!="function")throw new TypeError("A file importer must return a function that applies the imported content.");d.call(t)}else{const g=t.ownerDocument.defaultView;if(!(d instanceof g.File)||!d.name||!(0,D.matchesWidgetFileFormat)(d,i))throw new TypeError(`The widget must return a ${i} file.`);const l=g.URL.createObjectURL(d),c=t.ownerDocument.createElement("a");c.href=l,c.download=d.name,c.click(),g.setTimeout(()=>g.URL.revokeObjectURL(l),1e3)}}});e==="convertFrom"?this.pick({accept:i,select:n}):n()}renderActions(t){const e=i=>v`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${i.intent??b}
        ?disabled=${i.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(i.name)}>${i.label}</button>
      ${i.description?v`<span class="develop-field-help">${i.description}</span>`:b}
      ${i.disabled&&i.disabledReason?v`<span class="develop-field-help">${i.disabledReason}</span>`:b}
      ${this.actionError?.name===i.name?v`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:b}
    </div>`;return v`<div class="widget-actions">${(0,D.widgetActionRows)(t).map(i=>i.length===1?e(i[0]):v`<div class="choice-group widget-action-group" role="group">${i.map(e)}</div>`)}</div>`}renderConversions(t){const e=this.formats(t,"convertFrom"),i=this.formats(t,"convertTo");if(!e.length&&!i.length)return b;const r=(s,n,a)=>s.map(o=>v`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(t,n,o)}>${a} ${o}</button>
    `);return v`<div class="conversion-group" role="group" aria-label="Import and export">
      ${r(e,"convertFrom","Import")}${r(i,"convertTo","Export")}
    </div>`}renderStorage(){const t=this.status?.state==="saving";return v`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${ut(this.draftKind)} ?disabled=${t} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?v`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${ut(this.draftUrl)} @input=${e=>{const i=e.currentTarget;i.setCustomValidity(""),this.draftUrl=i.value}}>
        <button type="submit" ?disabled=${t}>Apply</button>
      </div>`:b}
    </form>`}render(){const t=this.target;if(!this.active(t))return b;const e=Object.entries((0,D.widgetDeclarations)(t,"options")).map(([a,o])=>this.option(t,a,o)),i=Object.keys((0,D.widgetDeclarations)(t,"actions")).flatMap(a=>{const o=this.action(t,a);return o?[o.state]:[]}),r=Object.entries((0,D.widgetDeclarations)(t,"optionGroups")).map(([a,o])=>(0,D.widgetOptionGroupState)(a,o,this.locale(t))),s=Po(e,i,r,a=>jo(a,this.setOption),a=>this.renderActions(a)),n=this.renderConversions(t);return s===b&&n===b&&!this.defaults?b:v`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${s}${n}
        ${this.running?v`<span role="status">Working…</span>`:b}
        ${this.actionError&&!i.some(a=>a.name===this.actionError?.name)?v`<p class="error" role="alert">${this.actionError.message}</p>`:b}
        ${this.defaults?this.renderStorage():b}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};To(Mo,D);var Ho=new WeakMap,qo=new WeakMap;function A0(t){const e=t.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(e?.hostname??""))return;const i=t.constructor;let r=qo.get(i);r||qo.set(i,r=new Set);const s=t,n=a=>{if(!a||typeof a!="object")return!1;const o=Object.getPrototypeOf(a);return o===Object.prototype||o===null};for(const a of["permissions","options","actions","data","localize"]){if(r.has(a))continue;let o;try{const u=s[a];o=a==="data"?!Object.hasOwn(t,a):u===void 0||(a==="localize"?typeof u?.getLocale=="function"&&typeof u?.setLocale=="function":n(u)&&Object.values(u).every(n))}catch{o=!1}o||(r.add(a),console.warn(`<${t.localName}> uses "${a}" for a value that conflicts with the WebWriter widget API.`))}}var Go=class extends Sc(tt){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const t=this.constructor;for(const e of["options","actions","permissions","optionGroups"])e in this||!fo(t[e])||Object.defineProperty(this,e,{configurable:!0,get:()=>Jt(this,t[e]),set:i=>Object.defineProperty(this,e,{value:i,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const t=this.constructor;let e=Ho.get(t);if(!e){e=new CustomElementRegistry;for(const[i,r]of Object.entries(t.scopedElements))e.define(i,r);Ho.set(t,e)}return e}createRenderRoot(){const t=this.constructor,e=this.registry,i=this.shadowRoot??this.attachShadow({...t.shadowRootOptions,customElementRegistry:e});xa(i,t.elementStyles),this.renderOptions.renderBefore??=i.firstChild;const r=i.customElementRegistry;return this.renderOptions.creationScope={importNode:(s,n)=>this.ownerDocument.importNode(s,{customElementRegistry:r,selfOnly:!n})},i}get editable(){return this.isContentEditable}get standalone(){return this.#t.standalone}set standalone(t){this.#t.standalone=t}get lang(){return Me(this)}set lang(t){t==null?this.removeAttribute("lang"):this.setAttribute("lang",t)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...vo])]}attributeChangedCallback(t,e,i){super.attributeChangedCallback(t,e,i),vo.includes(t)&&this.#t.attributeChanged(t,e,i)}#t=new Hc(this,{language:()=>this.lang,editable:()=>this.editable,update:(t,e)=>{if(this.requestUpdate(t,e),t==="lang"&&this.isConnected&&this.localize){const i=r=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:r}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),i)}catch(r){i(r)}}},dataPending:t=>this.dataPending(t),dataChanged:(t,e)=>this.dataChanged(t,e),dataError:(t,e)=>this.dataError(t,e)});get widgetRuntime(){return this.#t}languageChanged(){this.#t.contextChanged()}get data(){return this.#t.data}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#t.dataType}get dataReady(){return this.#t.dataReady}dataPending(t){}dataChanged(t,e){}dataError(t,e){}setData(t,e,i={}){this.#t.setData(t,e,i)}#e=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),A0(this),this.renderRoot.addEventListener("slotchange",this.#e),this.#t.connect()}disconnectedCallback(){this.#t.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#e),super.disconnectedCallback()}},x0=["permissions","options","actions","data","localize"];function Ko(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var Jo=new WeakMap;function it(t,e,i){if(!Ko())return;const r=Jo.get(t)??Jo.set(t,new Set).get(t);r.has(e)||(r.add(e),console.warn(i))}function $0(t,e){if(Ko())for(const i of x0){let r;try{r=t[i]}catch{continue}r===e&&it(t.constructor,`member:${i}`,`<${t.localName}>: the public member "${i}" holds a module controller. The editor reads "${i}" as a declaration, so store the controller in a private field (#${i}).`)}}function D0(t,e,i){const r=new AbortController,s=new AbortController,n=new MutationObserver(()=>o()),a=()=>{n.disconnect(),s.abort()},o=()=>s.signal.aborted?!r.signal.aborted:e()?!0:(a(),r.abort(),!1);if(i?.aborted)a();else{for(let u=t;u;){n.observe(u,{attributes:!0});const d=u.getRootNode();u=d instanceof ShadowRoot?d.host:null}i?.addEventListener("abort",a,{once:!0,signal:s.signal}),o()}return{signal:r.signal,check:o}}var Zo=class{constructor(t,e={}){this.host=t,this.#t=e.root??(()=>t.shadowRoot)}#t;#e=null;#i=new Set;#n=new Set;get root(){const t=this.#t();if(!t)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return t}get connected(){return this.#e!==null}connect(){this.#e||(this.#e=new AbortController,$0(this.host,this),this.onConnect())}disconnect(){const t=this.#e;t&&(this.#e=null,t.abort())}refresh(){if(this.#e){for(const t of[...this.#n])t.check();this.onRefresh()}}subscribe(t){return this.#i.add(t),()=>this.#i.delete(t)}onConnect(){}onRefresh(){}get signal(){if(!this.#e)throw new Error(`${this.constructor.name} is not connected`);return this.#e.signal}listen(t,e,i,r={}){t.addEventListener(e,i,{...r,signal:this.signal})}cleanup(t){this.signal.addEventListener("abort",t,{once:!0})}notify(){for(const t of[...this.#i])t()}whileAllowed(t,e){const i=e?AbortSignal.any([e,this.signal]):this.signal,r=D0(this.host,t,i);if(!i.aborted&&!r.signal.aborted){this.#n.add(r);const s=()=>this.#n.delete(r);i.addEventListener("abort",s,{once:!0}),r.signal.addEventListener("abort",s,{once:!0})}return r.signal}},k0={no:"nb",nb:"no"},B0={cnr:"sr-ME"},Ie=t=>t.trim().replace(/_/g,"-").toLowerCase();function Ue(t,e,i){if(!t)return;const r=[];for(let a=t;a;a=a.includes("-")?a.slice(0,a.lastIndexOf("-")):"")r.push(a);const s=r[r.length-1];for(const a of r)if(a!==s||a===t){const o=e.get(a);if(o)return o}for(const a of r){const o=i?.get(a),u=o&&Ue(Ie(o),e,null);if(u)return u}const n=[s];try{const a=new Intl.Locale(t).maximize(),o=a.script==="Aran"?"Arab":a.script,u=e.get(`${a.language}-${o}`.toLowerCase())??e.get(`${a.language}-${a.region}`.toLowerCase());if(u)return u;a.language!==s&&n.push(a.language)}catch{}for(const a of n){const o=e.get(a);if(o)return o}for(const a of n)for(const[o,u]of e)if(o.startsWith(`${a}-`))return u}function S0(t,e,i,r={}){const s=new Map([e,...i].map(l=>[l.toLowerCase(),l])),n=new Map(Object.entries({...B0,...r}).map(([l,c])=>[Ie(l),c])),a=Ie(t),o=Ue(a,s,n);if(o)return o;const[u,...d]=a.split("-"),g=k0[u];return g&&Ue([g,...d].join("-"),s,n)||e}var We="en";function O0(t,e={}){const i={},r=new Map,s=new Map;for(const[n,a]of Object.entries(e))typeof a=="function"?r.set(n,a):i[n]=a;return{defaults:t,locales:Object.keys(e),catalogs:i,load(n){if(Object.hasOwn(i,n))return Promise.resolve(i[n]);const a=r.get(n);if(!a)return Promise.resolve(void 0);let o=s.get(n);return o||(o=new Promise(d=>d(a())).then(d=>i[n]=d.default).finally(()=>s.delete(n)),s.set(n,o)),o}}}function j0(t){for(let e=t;e;){const i=e.widgetRuntime,r=i?i.lang:Me(e);if(r||e.closest("[lang]"))return r;const s=e.getRootNode();e=s instanceof ShadowRoot?s.host:null}return""}function P0(t,e){return S0(e,We,t.locales)}function F0(t,e,i){return{...t.defaults,...t.catalogs[e],...typeof i=="function"?i():i}}var te=new WeakMap;function N0(t,e){let i=te.get(t);if(!i){const n=new Set,a=new MutationObserver(()=>{for(const o of[...n])o()});a.observe(t,{attributes:!0,attributeFilter:["lang"],subtree:!0}),te.set(t,i={observer:a,listeners:n})}const{observer:r,listeners:s}=i;return s.add(e),()=>{s.delete(e),!(s.size>0||te.get(t)!==i)&&(r.disconnect(),te.delete(t))}}function Xo(t,e){const i=[];for(let r=t;r;){const s=r.widgetRuntime,n=r.getRootNode();s&&i.push(s.subscribe(e)),(!s||n instanceof ShadowRoot)&&i.push(N0(n,e)),r=n instanceof ShadowRoot?n.host:null}return()=>i.forEach(r=>r())}var T0=class{#t;#e;#i;#n=null;#o=null;#r=new Set;#s;constructor(t,e,i){this.#t=t,this.#e=e,this.#i=i}get language(){return j0(this.#t)}get locale(){const t=this.language;return this.#n?.language!==t&&(this.#n={language:t,locale:P0(this.#e,t)}),this.#n.locale}get loaded(){const t=this.locale;return t===We||Object.hasOwn(this.#e.catalogs,t)}get current(){const t=this.locale,e=this.#e.catalogs[t];if(e||this.#a(t),this.#o?.locale===t&&this.#o.catalog===e)return this.#o.table;const i=F0(this.#e,t,this.#i);return typeof this.#i!="function"&&(this.#o={locale:t,catalog:e,table:i}),i}follow(t){const e=()=>`${this.locale} ${this.loaded}`;let i=e();const r=()=>{this.#a(this.locale);const o=e();o!==i&&(i=o,t())},s=Xo(this.#t,r),n=()=>{this.#s=void 0,r()},a=this.#t.ownerDocument.defaultView;return a?.addEventListener("online",n),this.#r.add(r),this.#s=void 0,this.#a(this.locale),()=>{this.#r.delete(r),a?.removeEventListener("online",n),s()}}#a(t){t===this.#s||t===We||Object.hasOwn(this.#e.catalogs,t)||(this.#s=t,this.#e.load(t).then(()=>[...this.#r].forEach(e=>e()),e=>{const i={locale:t,error:e};this.#t.dispatchEvent(new CustomEvent("localizationerror",{detail:i,bubbles:!0,composed:!0}))}))}},M0={"af-NA":()=>Promise.resolve().then(()=>(Yu(),ki)),"af-ZA":()=>Promise.resolve().then(()=>(Qu(),Si)),am:()=>Promise.resolve().then(()=>(tl(),ji)),ar:()=>Promise.resolve().then(()=>(el(),Fi)),az:()=>Promise.resolve().then(()=>(il(),Ti)),be:()=>Promise.resolve().then(()=>(rl(),Li)),bg:()=>Promise.resolve().then(()=>(sl(),Ri)),bn:()=>Promise.resolve().then(()=>(nl(),Ui)),bs:()=>Promise.resolve().then(()=>(al(),Vi)),ca:()=>Promise.resolve().then(()=>(ol(),qi)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(ul(),Ki)),ckb:()=>Promise.resolve().then(()=>(ll(),Zi)),"ckb-Arab":()=>Promise.resolve().then(()=>(dl(),Yi)),cs:()=>Promise.resolve().then(()=>(cl(),tr)),cy:()=>Promise.resolve().then(()=>(hl(),ir)),da:()=>Promise.resolve().then(()=>(pl(),sr)),de:()=>Promise.resolve().then(()=>(fl(),ar)),dv:()=>Promise.resolve().then(()=>(gl(),ur)),el:()=>Promise.resolve().then(()=>(vl(),dr)),es:()=>Promise.resolve().then(()=>(ml(),hr)),et:()=>Promise.resolve().then(()=>(bl(),fr)),eu:()=>Promise.resolve().then(()=>(wl(),vr)),fa:()=>Promise.resolve().then(()=>(yl(),br)),fi:()=>Promise.resolve().then(()=>(_l(),yr)),fil:()=>Promise.resolve().then(()=>(Cl(),Cr)),fr:()=>Promise.resolve().then(()=>(El(),Ar)),ga:()=>Promise.resolve().then(()=>(Al(),$r)),gl:()=>Promise.resolve().then(()=>(xl(),kr)),gu:()=>Promise.resolve().then(()=>($l(),Sr)),ha:()=>Promise.resolve().then(()=>(Dl(),jr)),he:()=>Promise.resolve().then(()=>(kl(),Fr)),hi:()=>Promise.resolve().then(()=>(Bl(),Tr)),hr:()=>Promise.resolve().then(()=>(Sl(),Lr)),hu:()=>Promise.resolve().then(()=>(Ol(),Rr)),hy:()=>Promise.resolve().then(()=>(jl(),Ur)),id:()=>Promise.resolve().then(()=>(Pl(),Vr)),is:()=>Promise.resolve().then(()=>(Fl(),qr)),it:()=>Promise.resolve().then(()=>(Nl(),Kr)),ja:()=>Promise.resolve().then(()=>(Tl(),Zr)),jv:()=>Promise.resolve().then(()=>(Ml(),Yr)),ka:()=>Promise.resolve().then(()=>(Ll(),ts)),kk:()=>Promise.resolve().then(()=>(zl(),is)),km:()=>Promise.resolve().then(()=>(Rl(),ss)),kn:()=>Promise.resolve().then(()=>(Il(),as)),ko:()=>Promise.resolve().then(()=>(Ul(),us)),ku:()=>Promise.resolve().then(()=>(Wl(),ds)),"ku-Arab":()=>Promise.resolve().then(()=>(Vl(),hs)),"ku-Latn":()=>Promise.resolve().then(()=>(Hl(),fs)),ky:()=>Promise.resolve().then(()=>(ql(),vs)),la:()=>Promise.resolve().then(()=>(Gl(),bs)),lb:()=>Promise.resolve().then(()=>(Kl(),ys)),lo:()=>Promise.resolve().then(()=>(Jl(),Cs)),lt:()=>Promise.resolve().then(()=>(Zl(),As)),lv:()=>Promise.resolve().then(()=>(Xl(),$s)),mk:()=>Promise.resolve().then(()=>(Yl(),ks)),ml:()=>Promise.resolve().then(()=>(Ql(),Ss)),mn:()=>Promise.resolve().then(()=>(td(),js)),mr:()=>Promise.resolve().then(()=>(ed(),Fs)),ms:()=>Promise.resolve().then(()=>(id(),Ts)),mt:()=>Promise.resolve().then(()=>(rd(),Ls)),my:()=>Promise.resolve().then(()=>(sd(),Rs)),nb:()=>Promise.resolve().then(()=>(nd(),Us)),ne:()=>Promise.resolve().then(()=>(ad(),Vs)),nl:()=>Promise.resolve().then(()=>(od(),qs)),nn:()=>Promise.resolve().then(()=>(ud(),Ks)),no:()=>Promise.resolve().then(()=>(ld(),Zs)),om:()=>Promise.resolve().then(()=>(dd(),Ys)),or:()=>Promise.resolve().then(()=>(cd(),tn)),pa:()=>Promise.resolve().then(()=>(hd(),rn)),pl:()=>Promise.resolve().then(()=>(pd(),nn)),ps:()=>Promise.resolve().then(()=>(fd(),on)),pt:()=>Promise.resolve().then(()=>(gd(),ln)),"pt-BR":()=>Promise.resolve().then(()=>(vd(),cn)),"pt-PT":()=>Promise.resolve().then(()=>(md(),pn)),ro:()=>Promise.resolve().then(()=>(bd(),gn)),ru:()=>Promise.resolve().then(()=>(wd(),mn)),si:()=>Promise.resolve().then(()=>(yd(),wn)),sk:()=>Promise.resolve().then(()=>(_d(),_n)),sl:()=>Promise.resolve().then(()=>(Cd(),En)),so:()=>Promise.resolve().then(()=>(Ed(),xn)),sq:()=>Promise.resolve().then(()=>(Ad(),Dn)),sr:()=>Promise.resolve().then(()=>(xd(),Bn)),"sr-Cyrl":()=>Promise.resolve().then(()=>($d(),On)),"sr-Latn":()=>Promise.resolve().then(()=>(Dd(),Pn)),"sr-ME":()=>Promise.resolve().then(()=>(kd(),Nn)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(Bd(),Mn)),sv:()=>Promise.resolve().then(()=>(Sd(),zn)),sw:()=>Promise.resolve().then(()=>(Od(),In)),ta:()=>Promise.resolve().then(()=>(jd(),Wn)),te:()=>Promise.resolve().then(()=>(Pd(),Hn)),tg:()=>Promise.resolve().then(()=>(Fd(),Gn)),th:()=>Promise.resolve().then(()=>(Nd(),Jn)),ti:()=>Promise.resolve().then(()=>(Td(),Xn)),tk:()=>Promise.resolve().then(()=>(Md(),Qn)),tpi:()=>Promise.resolve().then(()=>(Ld(),ea)),tr:()=>Promise.resolve().then(()=>(zd(),ra)),uk:()=>Promise.resolve().then(()=>(Rd(),na)),ur:()=>Promise.resolve().then(()=>(Id(),oa)),uz:()=>Promise.resolve().then(()=>(Ud(),la)),vi:()=>Promise.resolve().then(()=>(Wd(),ca)),"yue-Hans":()=>Promise.resolve().then(()=>(Vd(),pa)),"yue-Hant":()=>Promise.resolve().then(()=>(Hd(),ga)),zh:()=>Promise.resolve().then(()=>(qd(),ma)),"zh-Hans":()=>Promise.resolve().then(()=>(Gd(),wa)),"zh-Hant":()=>Promise.resolve().then(()=>(Kd(),_a))},L0=O0({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},M0);function z0(t,e){const i=new CSSStyleSheet;return i.replaceSync(e),t.adoptedStyleSheets=[i,...t.adoptedStyleSheets],Object.assign(()=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(s=>s!==i)},{sheet:i})}var Yo="ww-permissionsrequest";function ee(t){if(!t||typeof t!="object")return!1;const e=Object.getPrototypeOf(t);return e===Object.prototype||e===null}function R0(t){let e=t;for(let i=e.getRootNode();i instanceof ShadowRoot;i=e.getRootNode())e=i.host;return e}function Ve(t){let e;const i={provide:r=>e=r};return t.dispatchEvent(new CustomEvent(Yo,{detail:i,bubbles:!0,composed:!0})),e}function I0(t,e){return(Ve(t)??new U0(R0(t))).can(e)}var U0=class extends Zo{#t;#e={editing:!1,granted:[]};#i;#n=null;#o="";constructor(t,e={}){super(t,e),this.#t=e}get names(){const t=Object.keys(this.#s);return t.includes("edit")?(it(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),t.filter(e=>e!=="edit")):t}attributeOf(t){const e=this.#t.attribute?.(t);if(e)return e;const i=this.#s[t];if(ee(i)&&typeof i.attribute=="string")return i.attribute;const r=this.host.constructor.elementProperties,s=r instanceof Map?r.get(t):void 0,n=ee(s)?s.attribute:void 0;return typeof n=="string"?n:t.toLowerCase()}get editing(){return this.#t.editing?this.#t.editing():this.#i?this.#i.editing:this.#r?.editable??this.host.isContentEditable}can(t){return this.editing?!0:t==="edit"?!1:this.names.includes(t)?this.host.hasAttribute(this.attributeOf(t)):this.#i?.can(t)??!1}getSnapshot(){return this.#e}onConnect(){this.#i=this.#t.editing?void 0:Ve(this.host),this.#i&&this.cleanup(this.#i.subscribe(()=>this.#a(!0))),this.listen(this.host,Yo,e=>{e.target===this.host&&(e.stopPropagation(),e.detail.provide(this))}),this.cleanup(z0(this.root,"[data-ww-can][hidden] { display: none !important; }"));const t=this.#r;t&&this.cleanup(t.subscribe(()=>this.#a())),this.#n=new MutationObserver(()=>this.#a()),this.cleanup(()=>{this.#n?.disconnect(),this.#n=null,this.#o="",this.#i=void 0}),this.#a()}onRefresh(){this.#a()}get#r(){return this.host.widgetRuntime}get#s(){const t=this.host,e=t.permissions;if(ee(e))return e;const i=t.constructor.permissions;return ee(i)?i:{}}#a(t=!1){const e=this.names,i=["contenteditable",...e.map(o=>this.attributeOf(o))];this.#n&&i.join()!==this.#o&&(this.#o=i.join(),this.#n.observe(this.host,{attributeFilter:i}));const r=this.editing,s=e.filter(o=>this.host.hasAttribute(this.attributeOf(o))),n=this.#e,a=t||r!==n.editing||s.join()!==n.granted.join();a&&(this.#e={editing:r,granted:s});for(const o of this.root.querySelectorAll("[data-ww-can]")){const u=this.can(o.dataset.wwCan);o.dataset.wwCanMode==="disable"?o.inert===u&&(o.inert=!u):!!o.hidden===u&&(o.hidden=!u)}a&&this.notify()}},ie=new WeakMap;function He(t,e,i){t.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:i}))}function W0(t){const e=[];for(let i=t;i;)i=i instanceof ShadowRoot?i.host:i.parentNode,i&&e.push(i);return e}function Qo(t,e){if(ie.get(t)!==e)return;ie.delete(t),e.watch?.disconnect();const i=t.isConnected?void 0:e.path.find(r=>r.isConnected);He(t,"ww-transactionend"),i&&He(i,"ww-transactionend",{host:t})}function V0(t,e){if(!(e.watch||!t.isConnected)){e.watch=new MutationObserver(()=>{t.isConnected||Qo(t,e)});for(const i of e.path)(i.nodeType===Node.DOCUMENT_NODE||i.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&e.watch.observe(i,{childList:!0,subtree:!0})}}function tu(t,e){let i=ie.get(t);i?i.depth++:(i={depth:1,path:W0(t)},ie.set(t,i),He(t,"ww-transactionstart"));const r=i,s=()=>{--r.depth===0&&Qo(t,r)};let n;try{n=e()}catch(a){throw s(),a}return n instanceof Promise?(V0(t,r),n.finally(s)):(s(),n)}var H0=["label","description","placeholder"],qe=t=>typeof t.label=="function"||typeof t.description=="function"||!!t.children?.some(qe);function H(t){const{type:e}=t;return e===Boolean||e==="boolean"?"boolean":e===Number||e==="number"?"number":e==="select"&&t.multiple===!0?"list":"string"}var q0=Object.freeze([]);function rt(t){const e=H(t);return t.default===void 0?e==="boolean"?!1:e==="list"?q0:void 0:Ke(t,t.default)?.value??t.default}var Ge=t=>H(t)==="boolean"&&t.default===!0;function re(t,e){const i=t.replace(/[A-Z]/g,r=>`-${r.toLowerCase()}`);return e.attribute??(Ge(e)?`no-${i}`:i)}function se(t){const e=i=>i.flatMap(r=>r.children?e(r.children):r.value===void 0?[]:[r]);return e(t.options??[])}function ne(t,e){return typeof t!="object"||typeof e!="object"?t===e:t.length===e.length&&t.every((i,r)=>i===e[r])}var eu=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,iu=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,ru={date:new RegExp(`^${eu}$`),time:new RegExp(`^${iu}$`),"datetime-local":new RegExp(`^${eu}T${iu}$`),color:/^#[0-9a-f]{6}$/};function G0(t,e){const{type:i,pattern:r,minlength:s,maxlength:n}=t;if(typeof i=="string"&&ru[i]&&!ru[i].test(e)||s!==void 0&&e.length<s||n!==void 0&&e.length>n)return!1;if(i==="select"){const a=se(t);if(a.length&&!a.some(o=>o.value===e))return!1}if(r===void 0)return!0;try{return new RegExp(`^(?:${r})$`,"v").test(e)}catch{return!0}}function K0(t,e){const{steps:i,control:r}=t,s=t.min??(r==="duration"?0:-1/0),n=Math.min(Math.max(e,s),t.max??1/0);return i?.length?i.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a):n}function Ke(t,e){switch(H(t)){case"boolean":return typeof e=="boolean"?{value:e}:null;case"number":{const i=typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN;return Number.isFinite(i)?{value:K0(t,i)}:null}case"list":{if(!Array.isArray(e)||!e.every(s=>typeof s=="string"))return null;const i=se(t).map(s=>s.value);if(i.length&&!e.every(s=>i.includes(s)))return null;const r=i.length?i.filter(s=>e.includes(s)):[...new Set(e)];return{value:Object.freeze(r)}}default:{if(typeof e!="string"&&typeof e!="number")return null;const i=t.type==="color"?String(e).toLowerCase():String(e);return G0(t,i)?{value:i}:null}}}var Je=t=>t==null||t==="";function ae(t,e,i=rt(t)){if(Je(e))return rt(t);const r=Ke(t,e);return r?r.value:i}function su(t,e){const i=H(t);if(i==="boolean")return e!==null!==Ge(t);if(i!=="list"||Je(e))return ae(t,e);let r;try{r=JSON.parse(e)}catch{return rt(t)}if(!Array.isArray(r))return rt(t);const s=se(t).map(n=>n.value);return ae(t,r.filter(n=>typeof n=="string"&&(!s.length||s.includes(n))))}function nu(t,e){const i=ae(t,e);return i===void 0||ne(i,rt(t))?null:typeof i=="boolean"?"":typeof i=="object"?JSON.stringify(i):String(i)}function oe(t,e){if(typeof t!="object")return t;const i=Object.keys(t),r=n=>i.find(a=>a.toLowerCase()===n),s=r(e.toLowerCase())??r(e.toLowerCase().split("-")[0])??"_";return t[s]??t._}function au(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(3).split("."),r=Number(e),s=Math.floor(r/3600),n=Math.floor(r/60)%60,a=i.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:String(n)}:${String(r%60).padStart(2,"0")}${a?`.${a}`:""}`}function J0(t){const e=t.trim().split(":"),i=(s,n)=>(n===e.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(s);if(e.length>3||!e.every(i))return;const r=e.map(Number);if(!r.slice(1).some(s=>s>=60))return r.reduce((s,n)=>s*60+n,0)}var Z0=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,ou=/^(text|search|url|tel|email|password|textarea)$/,Ze=t=>t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement,Xe=(t,e)=>e.control==="duration"&&ou.test(t.type),Ye=(t,e)=>t.type==="range"&&!!e.steps?.length,X0=(t,e)=>t.type==="radio"||t.type==="checkbox"&&e!=="boolean";function xt(t,e,i){t.getAttribute(e)!==i&&t.setAttribute(e,i)}function Y0(t,e,i,r){const s=H(e);if(t instanceof HTMLSelectElement&&s==="list")return{value:[...t.selectedOptions].map(a=>a.value)};if(t.type==="checkbox"){const a=t;if(s==="boolean")return{value:a.checked};if(s!=="list")return a.checked?{value:a.value}:{value:null};const o=(Array.isArray(i)?i:[]).filter(u=>u!==a.value);return{value:a.checked?[...o,a.value]:o}}if(t.type==="radio")return t.checked?{value:t.value}:void 0;if(s==="list")return;if(s!=="number")return{value:t.value};if(t.value.trim()==="")return r?{value:null}:void 0;if(Ye(t,e))return{value:e.steps[Number(t.value)]};const n=Xe(t,e)?J0(t.value):Number(t.value);return n===void 0||Number.isNaN(n)?void 0:{value:n}}function uu(t,e,i){const r=H(e),s=Array.isArray(i)?i:[];if(t instanceof HTMLSelectElement&&r==="list")for(const n of t.options)n.selected=s.includes(n.value);else if(t.type==="checkbox"||t.type==="radio"){const n=t;n.checked=r==="boolean"?i===!0:r==="list"?s.includes(n.value):n.value===String(i??"")}else{let n=String(i??"");typeof i=="number"&&Ye(t,e)?n=String(e.steps.indexOf(i)):typeof i=="number"&&Xe(t,e)&&(n=au(i)),t.value!==n&&(t.value=n)}}function Q0(t){if(t.hasAttribute("aria-labelledby"))return!0;for(const e of t.labels??[]){const i=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let r=i.nextNode();r;r=i.nextNode())if(!t.contains(r)&&r.nodeValue?.trim())return!0}return!1}var th=new Set([Object,Array,"object","array"]),eh=class extends Zo{#t;#e;#i={values:{},disabled:{}};#n="";#o=new Map;#r=new WeakMap;#s=null;#a=new Map;#m=!1;constructor(t,e={}){super(t,e),this.#t=e,this.#e=new T0(t,L0,e.messages)}get declarations(){return this.#t.declarations??this.host.constructor.settings??{}}get language(){return this.#e.language}get(t){const e=this.declarations[t];if(!e)return;const i=this.host.getAttribute(re(t,e)),r=this.#o.get(t);if(r&&r.text===i)return r.value;const s=su(e,i);return this.#o.set(t,{text:i,value:s}),s}set(t,e){const i=this.declarations[t];if(!i)return!1;const r=Je(e)?{value:rt(i)}:Ke(i,e);if(!r)return!1;if(ne(r.value,this.get(t)))return!0;const s=re(t,i),n=nu(i,r.value),{rendered:a}=this.#t;return tu(this.host,()=>(n===null?this.host.removeAttribute(s):this.host.setAttribute(s,n),a?.())),!0}disabledOf(t){const e=this.declarations[t]?.disabled;return e?.(this.host)||!1}labelOf(t,e){const i=this.declarations[t];if(e===void 0)return oe(this.#u(i?.label),this.language)??t;const r=i?se(i).find(s=>s.value===e):void 0;return oe(this.#u(r?.label),this.language)??e}#u(t){return typeof t=="function"?t(this.host):t}#f(t){return t.some(qe)?t.map(({label:e,description:i,children:r,...s})=>({...s,...e===void 0?{}:{label:this.#u(e)},...i===void 0?{}:{description:this.#u(i)},...r?{children:this.#f(r)}:{}})):t}#d(t){const e=H0.filter(r=>typeof t[r]=="function").map(r=>[r,this.#u(t[r])]),i=t.options?.some(qe)?[["options",this.#f(t.options)]]:[];return Object.fromEntries([...e,...i])}editorOptions(){const t=this.#t.negativeBooleans==="property",e=Object.entries(this.declarations).map(([i,r])=>{const{default:s,disabled:n,...a}=r,o=this.disabledOf(i),u=re(i,r),d=Ge(r)?t?{attribute:!1}:{attribute:u,inverted:!0}:{attribute:u},g=o?o===!0?{disabled:!0}:{disabled:!0,disabledReason:o}:{};return[i,{...a,...this.#d(r),...d,...g}]});return Object.fromEntries(e)}defineProperties(t=this.host){for(const e of Object.keys(this.declarations))Object.defineProperty(t,e,{get:()=>this.get(e),set:i=>void this.set(e,i),configurable:!0,enumerable:!0})}getSnapshot(){return this.#i}onConnect(){this.#C();const t=new MutationObserver(()=>this.#g());t.observe(this.host,{attributes:!0}),this.cleanup(()=>t.disconnect()),this.cleanup(Xo(this.host,()=>this.#g())),this.cleanup(this.#e.follow(()=>this.#g())),this.listen(this.root,"input",e=>this.#w(e,!1)),this.listen(this.root,"change",e=>this.#w(e,!0)),this.listen(this.root,"focusout",e=>{this.#s&&e.target===this.#s.control&&this.#x(this.#s.control)}),this.cleanup(()=>{this.#_();for(const e of this.#a.values())e.remove();this.#a.clear(),this.#o.clear(),this.#m=!1}),this.#n=this.#c(),this.#g()}onRefresh(){this.#g()}#C(){const{host:t}=this,e=t.constructor,i=t.optionGroups??e.optionGroups??{};for(const[r,s]of Object.entries(this.declarations)){const n=Object.getOwnPropertyDescriptor(t,r);n&&"value"in n&&it(e,`setting-shadowed:${r}`,`<${t.localName}>: a class field named "${r}" shadows the setting of that name. Remove the field; the setting provides the property.`),th.has(s.type)&&it(e,`setting-type:${r}`,`<${t.localName}>: the setting "${r}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),s.group!==void 0&&!Object.hasOwn(i,s.group)&&it(e,`setting-group:${s.group}`,`<${t.localName}>: the setting "${r}" names the group "${s.group}", which is not declared in static optionGroups.`)}}#c(){const t=Object.entries(this.declarations);return JSON.stringify([this.language,t.map(([e])=>this.disabledOf(e)),t.map(([,e])=>this.#d(e))])}#g(){const t=Object.keys(this.declarations),e=Object.fromEntries(t.map(u=>[u,this.get(u)])),i=Object.fromEntries(t.map(u=>[u,this.disabledOf(u)]).filter(([,u])=>u)),r=this.#i,s=!t.every(u=>u in r.values&&ne(e[u],r.values[u]))||JSON.stringify(i)!==JSON.stringify(r.disabled);s&&(this.#i={values:e,disabled:i});const n=this.#c();n!==this.#n&&(this.#n=n,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:a}=this;for(const u of a.querySelectorAll("[data-ww-setting-label]"))this.#b(u);const o=[...a.querySelectorAll("[data-ww-setting]")].filter(Ze);for(const u of o)this.#p(u,!1);this.#h(o),s&&this.notify()}#h(t){this.#m||!t.some(e=>e.closest("[data-ww-can]"))||(this.#m=!0,!Ve(this.host)&&it(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#l(t,e,i){const r=this.#r.get(t)?.get(e),s=t.getAttribute(e);if(s!==null&&s!==r)return;if(i===null){s!==null&&t.removeAttribute(e),this.#r.get(t)?.delete(e);return}xt(t,e,i),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set(e,i)}#b(t){const[e,i]=t.dataset.wwSettingLabel.split("=",2);if(!this.declarations[e])return;const r=this.#r.get(t)?.get("text");if(t.childNodes.length&&t.textContent!==r)return;const s=this.labelOf(e,i);t.textContent!==s&&(t.textContent=s),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set("text",s)}#p(t,e){const i=t.dataset.wwSetting,r=this.declarations[i];if(!r){it(this.host.constructor,`setting-unknown:${i}`,`<${this.host.localName}>: data-ww-setting="${i}" names no declared setting.`);return}const s=H(r);this.#E(t,r,s),t instanceof HTMLSelectElement&&this.#y(t,r),t.type==="color"&&this.#v(t,i,r),!e&&Z0.test(t.type)&&this.root.activeElement===t||(uu(t,r,this.get(i)),t.setCustomValidity(""));const a=this.disabledOf(i);t.disabled!==!!a&&(t.disabled=!!a);const o=a&&a!==!0?oe(a,this.language)??null:null;this.#l(t,"aria-description",o),this.#l(t,"title",o);const u=Q0(t)?null:X0(t,s)?this.labelOf(i,t.value):this.labelOf(i);this.#l(t,"aria-label",u)}#E(t,e,i){if(i==="number"&&(t.type==="number"||t.type==="range")){const{steps:r}=e,s=Ye(t,e),n=s?{min:0,max:r.length-1,step:1}:{min:e.min,max:e.max,step:e.step};for(const[u,d]of Object.entries(n))d!==void 0&&xt(t,u,String(d));if(n.step===void 0&&this.#l(t,"step","any"),t.type!=="range")return;const a=this.get(t.dataset.wwSetting),o=typeof a!="number"?null:e.control==="duration"?au(a):e.unit?`${a} ${e.unit}`:s?String(a):null;this.#l(t,"aria-valuetext",o)}else if(i==="string"&&ou.test(t.type)){const{pattern:r,minlength:s,maxlength:n}=e;r!==void 0&&t.localName==="input"&&xt(t,"pattern",r),s!==void 0&&xt(t,"minlength",String(s)),n!==void 0&&xt(t,"maxlength",String(n))}}#y(t,e){if([...t.children].some(l=>!l.hasAttribute("data-ww-choice")))return;const{language:i}=this,r=l=>oe(l.label,i)??l.value??"",s=e.unit?` ${e.unit}`:"",n=H(e)==="number"?(e.steps??[]).map(l=>({value:String(l),label:`${l}${s}`})):this.#f(e.options??[]),a=l=>l.children?l.children.flatMap(a):l.value===void 0?[]:[l],o=JSON.stringify([i,n]);if(this.#r.get(t)?.get("choices")===o&&t.options.length===n.flatMap(a).length)return;const u=t.ownerDocument,d=l=>{const c=u.createElement("option");return c.setAttribute("data-ww-choice",""),c.value=l.value,c.textContent=r(l),c};t.replaceChildren(...n.flatMap(l=>{if(!l.children)return l.value===void 0?[]:[d(l)];const c=u.createElement("optgroup");return c.setAttribute("data-ww-choice",""),c.label=r(l),c.append(...a(l).map(d)),[c]})),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set("choices",o)}#v(t,e,i){const r=i.swatches??[],s=`ww-swatches-${e}`,n=t.getAttribute("list");if(n!==null&&n!==this.#r.get(t)?.get("list"))return;let a=this.#a.get(e);if(!r.length){a?.remove(),this.#a.delete(e),this.#l(t,"list",null);return}a||(a=t.ownerDocument.createElement("datalist"),a.id=s,a.setAttribute("data-ww-swatches",""),this.#a.set(e,a)),[...a.options].map(o=>o.value).join()!==r.join()&&a.replaceChildren(...r.map(o=>{const u=t.ownerDocument.createElement("option");return u.value=o,u})),a.parentNode!==this.root&&this.root.append(a),this.#l(t,"list",s)}#w(t,e){const i=t.target.closest?.("[data-ww-setting]");if(!Ze(i))return;const r=i.dataset.wwSetting,s=this.declarations[r];if(!s)return;const n=i.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(r)||n&&!I0(this.host,n)){this.#s?.control===i&&this.#_(),uu(i,s,this.get(r));return}const a=Y0(i,s,this.get(r),e);if(a){this.#A(i);const o=this.set(r,a.value);i.setCustomValidity(o?"":this.#e.current.invalid)}else H(s)==="number"&&i.value.trim()!==""&&Xe(i,s)&&i.setCustomValidity(this.#e.current.invalidDuration);e&&this.#x(i)}#A(t){if(this.#s&&this.#s.control!==t&&this.#_(),!this.#s){let e;tu(this.host,()=>new Promise(i=>e=i)),this.#s={control:t,close:e,timer:void 0}}clearTimeout(this.#s.timer),this.#s.timer=setTimeout(()=>this.#_(),this.#t.entryTimeout??5e3)}#x(t){this.#_();const e=t.dataset.wwSetting;for(const i of this.root.querySelectorAll("[data-ww-setting]"))Ze(i)&&i.dataset.wwSetting===e&&this.#p(i,!0)}#_(){const t=this.#s;if(!t)return;this.#s=null,clearTimeout(t.timer);const e=this.connected?this.#t.rendered?.():void 0;e?e.then(t.close,t.close):t.close()}},Qe=new WeakMap,lu=new WeakSet;function ih(t,e,i){const r={attribute:re(e,i),reflect:!0,noAccessor:!0,converter:{fromAttribute:s=>su(i,s),toAttribute:s=>nu(i,s)}};t.createProperty(e,r),Object.defineProperty(t.prototype,e,{get(){const s=Qe.get(this);return s&&e in s?s[e]:rt(i)},set(s){const n=this[e],a=ae(i,s,n);if(ne(a,n))return;const o=Qe.get(this)??Qe.set(this,{}).get(this);o[e]=a,this.requestUpdate(e,n)},configurable:!0,enumerable:!0})}function rh(t,e,i={}){class r extends t{static settings=e;static finalize(){if(!lu.has(this)){lu.add(this);const n=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[a,o]of Object.entries(n??{}))ih(this,a,o)}t.finalize.call(this)}settingsCore=new eh(this,{...i,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...n){super(...n);const a=this.constructor;for(const u of Object.keys(a.settings??{}))this.requestUpdate(u,void 0,{...a.getPropertyOptions(u),reflect:!1});const o=this.settingsCore;this.addController({hostConnected:()=>o.connect(),hostDisconnected:()=>o.disconnect(),hostUpdated:()=>o.refresh()})}get options(){return{...Jt(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return r}var sh=R`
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
`,ti=new Set,pt=new Map,q,ei="ltr",ii="en",du=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(du){const t=new MutationObserver(hu);ei=document.documentElement.dir||"ltr",ii=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function cu(...t){t.map(e=>{const i=e.$code.toLowerCase();pt.has(i)?pt.set(i,Object.assign(Object.assign({},pt.get(i)),e)):pt.set(i,e),q||(q=e)}),hu()}function hu(){du&&(ei=document.documentElement.dir||"ltr",ii=document.documentElement.lang||navigator.language),[...ti.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var nh=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){ti.add(this.host)}hostDisconnected(){ti.delete(this.host)}dir(){return`${this.host.dir||ei}`.toLowerCase()}lang(){const t=`${this.host.lang||ii}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return q?q.$code.toLowerCase():"en"}}getTranslationData(t){var e,i;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const s=r.language.toLowerCase(),n=(i=(e=r.region)===null||e===void 0?void 0:e.toLowerCase())!==null&&i!==void 0?i:"",a=pt.get(`${s}-${n}`),o=pt.get(s);return{locale:r,language:s,region:n,primary:a,secondary:o}}exists(t,e){var i;const{primary:r,secondary:s}=this.getTranslationData((i=e.lang)!==null&&i!==void 0?i:this.lang());return e=Object.assign({includeFallback:!1},e),!!(r&&r[t]||s&&s[t]||e.includeFallback&&q&&q[t])}term(t,...e){const{primary:i,secondary:r}=this.getTranslationData(this.lang());let s;if(i&&i[t])s=i[t];else if(r&&r[t])s=r[t];else if(q&&q[t])s=q[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof s=="function"?s(...e):s}date(t,e){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),e).format(t)}number(t,e){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),e).format(t)}relativeTime(t,e,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(t,e)}},pu={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};cu(pu);var ah=pu,fu=class extends nh{};cu(ah);var ue=R`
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
`,gu=Object.defineProperty,oh=Object.defineProperties,uh=Object.getOwnPropertyDescriptor,lh=Object.getOwnPropertyDescriptors,vu=Object.getOwnPropertySymbols,dh=Object.prototype.hasOwnProperty,ch=Object.prototype.propertyIsEnumerable,mu=t=>{throw TypeError(t)},bu=(t,e,i)=>e in t?gu(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,$t=(t,e)=>{for(var i in e||(e={}))dh.call(e,i)&&bu(t,i,e[i]);if(vu)for(var i of vu(e))ch.call(e,i)&&bu(t,i,e[i]);return t},wu=(t,e)=>oh(t,lh(e)),w=(t,e,i,r)=>{for(var s=r>1?void 0:r?uh(e,i):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(s=(r?a(e,i,s):a(s))||s);return r&&s&&gu(e,i,s),s},yu=(t,e,i)=>e.has(t)||mu("Cannot "+i),hh=(t,e,i)=>(yu(t,e,"read from private field"),i?i.call(t):e.get(t)),ph=(t,e,i)=>e.has(t)?mu("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),fh=(t,e,i,r)=>(yu(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),gh=t=>(e,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},vh={attribute:!0,type:String,converter:Tt,reflect:!1,hasChanged:ve},mh=(t=vh,e,i)=>{const{kind:r,metadata:s}=i;let n=globalThis.litPropertyMetadata.get(s);if(n===void 0&&globalThis.litPropertyMetadata.set(s,n=new Map),r==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),r==="accessor"){const{name:a}=i;return{set(o){const u=e.get.call(this);e.set.call(this,o),this.requestUpdate(a,u,t,!0,o)},init(o){return o!==void 0&&this.C(a,void 0,t,o),o}}}if(r==="setter"){const{name:a}=i;return function(o){const u=this[a];e.call(this,o),this.requestUpdate(a,u,t,!0,o)}}throw Error("Unsupported decorator location: "+r)};function C(t){return(e,i)=>typeof i=="object"?mh(t,e,i):((r,s,n)=>{const a=s.hasOwnProperty(n);return s.constructor.createProperty(n,r),a?Object.getOwnPropertyDescriptor(s,n):void 0})(t,e,i)}function I(t){return C({...t,state:!0,attribute:!1})}var _u=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,i),i);function le(t,e){return(i,r,s)=>{const n=a=>a.renderRoot?.querySelector(t)??null;if(e){const{get:a,set:o}=typeof r=="object"?i:s??(()=>{const u=Symbol();return{get(){return this[u]},set(d){this[u]=d}}})();return _u(i,r,{get(){let u=a.call(this);return u===void 0&&(u=n(this),(u!==null||this.hasUpdated)&&o.call(this,u)),u}})}return _u(i,r,{get(){return n(this)}})}}var de,J=class extends tt{constructor(){super(),ph(this,de,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){const i=new CustomEvent(t,$t({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(i),i}static define(t,e=this,i={}){const r=customElements.get(t);if(!r){try{customElements.define(t,e,i)}catch{customElements.define(t,class extends e{},i)}return}let s=" (unknown version)",n=s;"version"in e&&e.version&&(s=" v"+e.version),"version"in r&&r.version&&(n=" v"+r.version),!(s&&n&&s===n)&&console.warn(`Attempted to register <${t}>${s}, but <${t}>${n} has already been registered.`)}attributeChangedCallback(t,e,i){hh(this,de)||(this.constructor.elementProperties.forEach((r,s)=>{r.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),fh(this,de,!0)),super.attributeChangedCallback(t,e,i)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,i)=>{t.has(i)&&this[i]==null&&(this[i]=e)})}};de=new WeakMap,J.version="2.20.1",J.dependencies={},w([C()],J.prototype,"dir",2),w([C()],J.prototype,"lang",2);var Cu=class extends J{constructor(){super(...arguments),this.localize=new fu(this)}render(){return v`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};Cu.styles=[ue,sh];var Dt=new WeakMap,kt=new WeakMap,Bt=new WeakMap,ri=new WeakSet,ce=new WeakMap,bh=class{constructor(t,e){this.handleFormData=i=>{const r=this.options.disabled(this.host),s=this.options.name(this.host),n=this.options.value(this.host),a=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!r&&!a&&typeof s=="string"&&s.length>0&&typeof n<"u"&&(Array.isArray(n)?n.forEach(o=>{i.formData.append(s,o.toString())}):i.formData.append(s,n.toString()))},this.handleFormSubmit=i=>{var r;const s=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&((r=Dt.get(this.form))==null||r.forEach(a=>{this.setUserInteracted(a,!0)})),this.form&&!this.form.noValidate&&!s&&!n(this.host)&&(i.preventDefault(),i.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),ce.set(this.host,[])},this.handleInteraction=i=>{const r=ce.get(this.host);r.includes(i.type)||r.push(i.type),r.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const r of i)if(typeof r.checkValidity=="function"&&!r.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const r of i)if(typeof r.reportValidity=="function"&&!r.reportValidity())return!1}return!0},(this.host=t).addController(this),this.options=$t({form:i=>{const r=i.form;if(r){const n=i.getRootNode().querySelector(`#${r}`);if(n)return n}return i.closest("form")},name:i=>i.name,value:i=>i.value,defaultValue:i=>i.defaultValue,disabled:i=>{var r;return(r=i.disabled)!=null?r:!1},reportValidity:i=>typeof i.reportValidity=="function"?i.reportValidity():!0,checkValidity:i=>typeof i.checkValidity=="function"?i.checkValidity():!0,setValue:(i,r)=>i.value=r,assumeInteractionOn:["sl-input"]},e)}hostConnected(){const t=this.options.form(this.host);t&&this.attachForm(t),ce.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),ce.delete(this.host),this.options.assumeInteractionOn.forEach(t=>{this.host.removeEventListener(t,this.handleInteraction)})}hostUpdated(){const t=this.options.form(this.host);t||this.detachForm(),t&&this.form!==t&&(this.detachForm(),this.attachForm(t)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(t){t?(this.form=t,Dt.has(this.form)?Dt.get(this.form).add(this.host):Dt.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),kt.has(this.form)||(kt.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Bt.has(this.form)||(Bt.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const t=Dt.get(this.form);t&&(t.delete(this.host),t.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),kt.has(this.form)&&(this.form.reportValidity=kt.get(this.form),kt.delete(this.form)),Bt.has(this.form)&&(this.form.checkValidity=Bt.get(this.form),Bt.delete(this.form)),this.form=void 0))}setUserInteracted(t,e){e?ri.add(t):ri.delete(t),t.requestUpdate()}doAction(t,e){if(this.form){const i=document.createElement("button");i.type=t,i.style.position="absolute",i.style.width="0",i.style.height="0",i.style.clipPath="inset(50%)",i.style.overflow="hidden",i.style.whiteSpace="nowrap",e&&(i.name=e.name,i.value=e.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(r=>{e.hasAttribute(r)&&i.setAttribute(r,e.getAttribute(r))})),this.form.append(i),i.click(),i.remove()}}getForm(){var t;return(t=this.form)!=null?t:null}reset(t){this.doAction("reset",t)}submit(t){this.doAction("submit",t)}setValidity(t){const e=this.host,i=!!ri.has(e),r=!!e.required;e.toggleAttribute("data-required",r),e.toggleAttribute("data-optional",!r),e.toggleAttribute("data-invalid",!t),e.toggleAttribute("data-valid",t),e.toggleAttribute("data-user-invalid",!t&&i),e.toggleAttribute("data-user-valid",t&&i)}updateValidity(){const t=this.host;this.setValidity(t.validity.valid)}emitInvalidEvent(t){const e=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||e.preventDefault(),this.host.dispatchEvent(e)||t?.preventDefault()}},si=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),Vh=Object.freeze(wu($t({},si),{valid:!1,valueMissing:!0})),Hh=Object.freeze(wu($t({},si),{valid:!1,customError:!0})),wh=R`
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
`,yh=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=i=>{const r=i.target;(this.slotNames.includes("[default]")&&!r.name||r.name&&this.slotNames.includes(r.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},ni="";function Eu(t){ni=t}function _h(t=""){if(!ni){const e=[...document.getElementsByTagName("script")],i=e.find(r=>r.hasAttribute("data-shoelace"));if(i)Eu(i.getAttribute("data-shoelace"));else{const r=e.find(n=>/shoelace(\.min)?\.js($|\?)/.test(n.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(n.src));let s="";r&&(s=r.getAttribute("src")),Eu(s.split("/").slice(0,-1).join("/"))}}return ni.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var Ch={name:"default",resolver:t=>_h(`assets/icons/${t}.svg`)},Eh=Ch,Au={caret:`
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
  `},Ah={name:"system",resolver:t=>t in Au?`data:image/svg+xml,${encodeURIComponent(Au[t])}`:""},xh=Ah,$h=[Eh,xh],ai=[];function Dh(t){ai.push(t)}function kh(t){ai=ai.filter(e=>e!==t)}function xu(t){return $h.find(e=>e.name===t)}var Bh=R`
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
`;function oi(t,e){const i=$t({waitUntilFirstUpdate:!1},e);return(r,s)=>{const{update:n}=r,a=Array.isArray(t)?t:[t];r.update=function(o){a.forEach(u=>{const d=u;if(o.has(d)){const g=o.get(d),l=this[d];g!==l&&(!i.waitUntilFirstUpdate||this.hasUpdated)&&this[s](g,l)}}),n.call(this,o)}}}var St=Symbol(),he=Symbol(),ui,li=new Map,G=class extends J{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var i;let r;if(e?.spriteSheet)return this.svg=v`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(r=await fetch(t,{mode:"cors"}),!r.ok)return r.status===410?St:he}catch{return he}try{const s=document.createElement("div");s.innerHTML=await r.text();const n=s.firstElementChild;if(((i=n?.tagName)==null?void 0:i.toLowerCase())!=="svg")return St;ui||(ui=new DOMParser);const o=ui.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):St}catch{return St}}connectedCallback(){super.connectedCallback(),Dh(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),kh(this)}getIconSource(){const t=xu(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;const{url:e,fromLibrary:i}=this.getIconSource(),r=i?xu(this.library):void 0;if(!e){this.svg=null;return}let s=li.get(e);if(s||(s=this.resolveIcon(e,r),li.set(e,s)),!this.initialRender)return;const n=await s;if(n===he&&li.delete(e),e===this.getIconSource().url){if(jc(n)){if(this.svg=n,r){await this.updateComplete;const a=this.shadowRoot.querySelector("[part='svg']");typeof r.mutator=="function"&&a&&r.mutator(a)}return}switch(n){case he:case St:this.svg=null,this.emit("sl-error");break;default:this.svg=n.cloneNode(!0),(t=r?.mutator)==null||t.call(r,this.svg),this.emit("sl-load")}}}render(){return this.svg}};G.styles=[ue,Bh],w([I()],G.prototype,"svg",2),w([C({reflect:!0})],G.prototype,"name",2),w([C()],G.prototype,"src",2),w([C()],G.prototype,"label",2),w([C({reflect:!0})],G.prototype,"library",2),w([oi("label")],G.prototype,"handleLabelChange",1),w([oi(["name","src","library"])],G.prototype,"setIcon",1);var Sh=Vt(class extends Ht{constructor(t){if(super(t),t.type!==V.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}const i=t.element.classList;for(const r of this.st)r in e||(i.remove(r),this.st.delete(r));for(const r in e){const s=!!e[r];s===this.st.has(r)||this.nt?.has(r)||(s?(i.add(r),this.st.add(r)):(i.remove(r),this.st.delete(r)))}return M}}),$u=Symbol.for(""),Oh=t=>{if(t?.r===$u)return t?._$litStatic$},Du=(t,...e)=>({_$litStatic$:e.reduce((i,r,s)=>i+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(r)+t[s+1],t[0]),r:$u}),ku=new Map,di=t=>(e,...i)=>{const r=i.length;let s,n;const a=[],o=[];let u,d=0,g=!1;for(;d<r;){for(u=e[d];d<r&&(n=i[d],(s=Oh(n))!==void 0);)u+=s+e[++d],g=!0;d!==r&&o.push(n),a.push(u),d++}if(d===r&&a.push(e[r]),g){const l=a.join("$$lit$$");(e=ku.get(l))===void 0&&(a.raw=a,ku.set(l,e=a)),i=o}return t(e,...i)},ci=di(v),qh=di(Lt),Gh=di(nc),K=t=>t??b,x=class extends J{constructor(){super(...arguments),this.formControlController=new bh(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new yh(this,"[default]","prefix","suffix"),this.localize=new fu(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:si}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(t){this.isButton()&&(this.button.setCustomValidity(t),this.formControlController.updateValidity())}render(){const t=this.isLink(),e=t?Du`a`:Du`button`;return ci`
      <${e}
        part="base"
        class=${Sh({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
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
        ${this.caret?ci` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?ci`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${e}>
    `}};x.styles=[ue,wh],x.dependencies={"sl-icon":G,"sl-spinner":Cu},w([le(".button")],x.prototype,"button",2),w([I()],x.prototype,"hasFocus",2),w([I()],x.prototype,"invalid",2),w([C()],x.prototype,"title",2),w([C({reflect:!0})],x.prototype,"variant",2),w([C({reflect:!0})],x.prototype,"size",2),w([C({type:Boolean,reflect:!0})],x.prototype,"caret",2),w([C({type:Boolean,reflect:!0})],x.prototype,"disabled",2),w([C({type:Boolean,reflect:!0})],x.prototype,"loading",2),w([C({type:Boolean,reflect:!0})],x.prototype,"outline",2),w([C({type:Boolean,reflect:!0})],x.prototype,"pill",2),w([C({type:Boolean,reflect:!0})],x.prototype,"circle",2),w([C()],x.prototype,"type",2),w([C()],x.prototype,"name",2),w([C()],x.prototype,"value",2),w([C()],x.prototype,"href",2),w([C()],x.prototype,"target",2),w([C()],x.prototype,"rel",2),w([C()],x.prototype,"download",2),w([C()],x.prototype,"form",2),w([C({attribute:"formaction"})],x.prototype,"formAction",2),w([C({attribute:"formenctype"})],x.prototype,"formEnctype",2),w([C({attribute:"formmethod"})],x.prototype,"formMethod",2),w([C({attribute:"formnovalidate",type:Boolean})],x.prototype,"formNoValidate",2),w([C({attribute:"formtarget"})],x.prototype,"formTarget",2),w([oi("disabled",{waitUntilFirstUpdate:!0})],x.prototype,"handleDisabledChange",1);var jh=R`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,Ot=class extends J{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(t){const e=jt(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(t){const e=jt(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(t){const e=jt(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(t){const e=jt(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const t=[...this.defaultSlot.assignedElements({flatten:!0})];t.forEach(e=>{const i=t.indexOf(e),r=jt(e);r&&(r.toggleAttribute("data-sl-button-group__button",!0),r.toggleAttribute("data-sl-button-group__button--first",i===0),r.toggleAttribute("data-sl-button-group__button--inner",i>0&&i<t.length-1),r.toggleAttribute("data-sl-button-group__button--last",i===t.length-1),r.toggleAttribute("data-sl-button-group__button--radio",r.tagName.toLowerCase()==="sl-radio-button"))})}render(){return v`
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
    `}};Ot.styles=[ue,jh],w([le("slot")],Ot.prototype,"defaultSlot",2),w([I()],Ot.prototype,"disableRole",2),w([C()],Ot.prototype,"label",2);function jt(t){var e;const i="sl-button, sl-radio-button";return(e=t.closest(i))!=null?e:t.querySelector(i)}var Ph=R`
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
`,Fh=R`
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
`,Nh=R`
	:host { inline-size: max-content; }
	.launch { flex: 1; }
	.drawer {
		--sl-shadow-medium: 0 2px 8px #202e3d1c;
		box-sizing: border-box;
		position: fixed;
		inset: 0 0 0 auto;
		margin: 0;
		inline-size: min(66.667dvw, 100%);
		block-size: 100dvh;
		max-block-size: 100dvh;
		padding: 0;
		border: 0;
		border-inline-start: 1px solid var(--applet-border);
		box-shadow: -8px 0 32px #202e3d26;
		background: #f8f9fa;
		color: var(--sl-color-neutral-900, #202835);
		overflow: hidden;
	}
	.drawer:popover-open {
		display: flex;
		flex-direction: column;
		animation: open .18s ease-out;
	}
	@keyframes open {
		from { transform: translateX(100%); }
		to { transform: translateX(0); }
	}
	@media (max-width: 520px) { .drawer { inline-size: 96dvw; } }
	@media (prefers-reduced-motion: reduce) { .drawer:popover-open { animation: none; } }
	.toolbar, .sections { padding: 10px clamp(8px, 2vw, 20px); }
	.toolbar {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		align-items: center;
		border-bottom: 1px solid var(--applet-border);
		background: white;
	}
	.toolbar h2 { min-inline-size: 0; flex: 1; font-size: .95rem; margin: 0; }
	.sections {
		overflow: auto;
		display: grid;
		align-content: start;
		gap: 9px;
	}
	.note {
		padding: 8px;
		display: grid;
		gap: 6px;
		border-radius: 5px;
		border: 1px solid var(--applet-border);
		background: white;
		min-inline-size: 0;
	}
	.note h3 { font-size: .9rem; margin: 0; }
	.note p { margin: 0; }
	.prompt { color: #526170; }
	.note textarea { min-block-size: 4rem; resize: vertical; }
	.ink {
		display: block;
		inline-size: 100%;
		block-size: clamp(7rem, 26vw, 14rem);
		color: #24384b;
		background: #fbfcfd;
		border: 1px solid var(--applet-border);
		border-radius: 4px;
		box-sizing: border-box;
	}
	.ink.active { touch-action: none; cursor: crosshair; }
	polyline { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
	.row-actions { display: flex; gap: 4px; align-items: center; }
	.table-wrap { overflow-x: auto; }
	table { border-spacing: 4px; width: 100%; font-size: .8rem; }
	td { min-width: 4rem; }
	.status { min-height: 1.2em; color: #526170; }
`,ft={free:{name:["Freie Notizen","Free notes"],sections:[["Notizen","Notes"]]},experiment:{name:["Versuchsprotokoll","Experiment report"],sections:[["Fragestellung","Research question"],["Vermutung","Hypothesis"],["Aufbau und Durchf\xFChrung","Setup and procedure"],["Beobachtungen und Messwerte","Observations and measurements"],["Auswertung","Evaluation"]]},source:{name:["Quellenanalyse","Source analysis"],sections:[["Herkunft","Origin"],["Kernaussage","Main claim"],["Belege","Evidence"],["Einordnung","Context"]]},comparison:{name:["Vergleich","Comparison"],sections:[["Vergleichskriterien","Comparison criteria"],["Befunde zu A","Findings for A"],["Befunde zu B","Findings for B"],["Gemeinsamkeiten und Unterschiede","Similarities and differences"],["Fazit","Conclusion"]]},media:{name:["Text oder Medien erschlie\xDFen","Analyse text or media"],sections:[["Kernaussage","Main idea"],["Wichtige Stelle","Key passage"],["Eigene Erkl\xE4rung","My explanation"],["Offene Frage","Open question"]]},solution:{name:["L\xF6sungsweg dokumentieren","Document a solution"],sections:[["Gegeben und gesucht","Known and unknown"],["Ansatz","Method"],["Rechenweg oder Skizze","Calculation or sketch"],["Ergebnispr\xFCfung","Check the result"]]},reflection:{name:["Lernreflexion","Learning reflection"],sections:[["Das habe ich verstanden","What I understood"],["Hier bin ich unsicher","What I am unsure about"],["N\xE4chster Schritt","Next step"]]}},Th=Object.keys(ft).map(t=>{const[e,i]=ft[t].name;return{value:t,label:{_:i,de:e,"de-DE":e}}});function Mh(t,e,i){if(e)try{const{base:r,sections:s}=JSON.parse(e);if(r===t&&Array.isArray(s)&&s.length&&s.every(n=>n&&typeof n.id=="string"&&typeof n.title=="string"&&(n.prompt===void 0||typeof n.prompt=="string")&&(n.columns===void 0||Array.isArray(n.columns)&&n.columns.every(a=>typeof a=="string"))))return s}catch{}return(ft[t]??ft.free).sections.map((r,s)=>({id:`${t}-${s}`,title:r[i==="de"?0:1]}))}var Bu={text:"",strokes:[],rows:[]},Lh=Lt`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
	<path d="M4 20l4.5-1 11-11-3.5-3.5-11 11L4 20zm10.5-14L18 9.5"/>
</svg>`,Su,Ou,ju,Pu,Fu,Nu,Tu,Mu,Lu,hi,zu,E,pi,fi,gi,vi,mi,bi,wi,yi,_i;zu=[gh("webwriter-applet-notes")];var F=class Wu extends(hi=rh(Go,{template:{type:"select",default:"free",label:{_:"Note template",de:"Notizvorlage"},options:Th}}),Lu=[C({attribute:"template-layout",reflect:!0})],Mu=[I()],Tu=[I()],Nu=[I()],Fu=[I()],Pu=[I()],ju=[I()],Ou=[le(".drawer")],Su=[le(".launch")],hi){constructor(){super(...arguments),U(this,pi,B(E,8,this,"")),B(E,11,this),U(this,fi,B(E,12,this,!1)),B(E,15,this),U(this,gi,B(E,16,this,!1)),B(E,19,this),U(this,vi,B(E,20,this,!1)),B(E,23,this),U(this,mi,B(E,24,this,[])),B(E,27,this),U(this,bi,B(E,28,this,{})),B(E,31,this),U(this,wi,B(E,32,this,!1)),B(E,35,this),U(this,yi,B(E,36,this)),B(E,39,this),U(this,_i,B(E,40,this)),B(E,43,this),vt(this,"drawings",new Map),vt(this,"memory",new Map)}get locale(){return this.lang.toLowerCase().startsWith("de")?"de":"en"}text(e,i){return this.locale==="de"?e:i}get sections(){return Mh(this.template,this.templateLayout,this.locale)}get storageKey(){if(!this.id)return;const{origin:e,pathname:i,search:r}=this.ownerDocument.location??location;return Wu.storagePrefix+JSON.stringify([e,i,r,this.id,this.template])}willUpdate(e){if(super.willUpdate(e),!this.hasUpdated||e.has("template")){this.draft=this.memory.get(this.template)??{};const i=this.storageKey;if(this.saveUnavailable=!i,i)try{const r=this.ownerDocument.defaultView.localStorage.getItem(i);r&&(this.draft=JSON.parse(r))}catch{this.saveUnavailable=!0}this.drawings.clear(),this.configuring=!1}}write(e,i){const r={...this.draft,[e]:{...this.draft[e]??Bu,...i}};this.draft=r,this.memory.set(this.template,r);const s=this.storageKey;if(s)try{this.ownerDocument.defaultView.localStorage.setItem(s,JSON.stringify(r))}catch{this.saveUnavailable=!0}}toggleDrawer(e){e?(this.drawer.showPopover(),this.open=!0,this.drawer.querySelector("h2")?.focus()):(this.drawer.hidePopover(),this.open=!1,this.configuring=!1,this.launcher.focus())}startStroke(e,i){if(!this.ink||i.button!==0||this.drawings.has(e))return;i.currentTarget.setPointerCapture(i.pointerId),this.drawings.set(e,{pointer:i.pointerId,points:[]}),this.extendStroke(e,i)}extendStroke(e,i){const r=this.drawings.get(e);if(r?.pointer!==i.pointerId)return;const s=i.currentTarget,{left:n,top:a,width:o,height:u}=s.getBoundingClientRect();if(!o||!u)return;const d=i.getCoalescedEvents?.()??[];for(const g of d.length?d:[i]){const l=Math.max(0,Math.min(900,(g.clientX-n)/o*900)),c=Math.max(0,Math.min(240,(g.clientY-a)/u*240));r.points.push(`${l.toFixed(1)},${c.toFixed(1)}`)}s.querySelector(".preview")?.setAttribute("points",r.points.join(" "))}finishStroke(e,i){const r=this.drawings.get(e);if(r?.pointer!==i.pointerId||(i.type==="pointerup"&&this.extendStroke(e,i),this.drawings.delete(e),i.currentTarget.querySelector(".preview")?.removeAttribute("points"),i.type!=="pointerup"||!r.points.length))return;const n=r.points[0];if(r.points.every(a=>a===n)){const[a,o]=n.split(",").map(Number);r.points.push(`${a+.1},${o}`)}this.write(e,{strokes:[...this.draft[e]?.strokes??[],{points:r.points.join(" "),time:performance.timeOrigin+performance.now()}]})}get lastDrawn(){let e=-1/0,i;for(const r of this.sections){const s=this.draft[r.id]?.strokes.at(-1);s&&s.time>e&&(e=s.time,i=r.id)}return i}undoStroke(){const e=this.lastDrawn;e&&this.write(e,{strokes:this.draft[e].strokes.slice(0,-1)})}renderTable(e,i){const r=e.columns??[];return r.length?v`<div class="table-wrap"><table aria-label=${e.title}>
			<thead><tr>${r.map(s=>v`<th scope="col">${s}</th>`)}</tr></thead>
			<tbody>${i.map((s,n)=>v`<tr>${r.map((a,o)=>v`<td>
				<input aria-label=${`${a}, ${n+1}`} .value=${ut(s[o]??"")}
					@input=${u=>{const d=i.map(g=>[...g]);d[n][o]=u.target.value,this.write(e.id,{rows:d})}}>
			</td>`)}</tr>`)}</tbody>
		</table><sl-button size="small" type="button" @click=${()=>this.write(e.id,{rows:[...i,r.map(()=>"")]})}>
			${this.text("Messwert hinzuf\xFCgen","Add measurement")}</sl-button></div>`:b}renderSection(e){const i=this.draft[e.id]??Bu;return v`<section class="note">
			<h3>${e.title}</h3>
			${e.prompt?v`<p class="prompt">${e.prompt}</p>`:b}
			${!this.ink||i.text?v`<textarea aria-label=${e.title} .value=${ut(i.text)} ?readonly=${this.ink}
				@input=${r=>this.write(e.id,{text:r.target.value})}></textarea>`:b}
			${this.ink||i.strokes.length?v`<svg class=${this.ink?"ink active":"ink"}
				viewBox="0 0 900 240" preserveAspectRatio="none" role="img" aria-label=${this.text("Handschrift","Handwriting")}
				@pointerdown=${r=>this.startStroke(e.id,r)}
				@pointermove=${r=>this.extendStroke(e.id,r)}
				@pointerup=${r=>this.finishStroke(e.id,r)}
				@pointercancel=${r=>this.finishStroke(e.id,r)}
				@lostpointercapture=${r=>this.finishStroke(e.id,r)}>
				${i.strokes.map(r=>Lt`<polyline points=${r.points}></polyline>`)}
				<polyline class="preview"></polyline>
			</svg>`:b}
			${this.renderTable(e,i.rows)}
		</section>`}updateLayout(e,i){this.layoutDraft=this.layoutDraft.map(r=>r.id===e?{...r,...i}:r)}moveSection(e,i){const r=[...this.layoutDraft];[r[e],r[e+i]]=[r[e+i],r[e]],this.layoutDraft=r}renderTemplateEditor(){return v`
			${Le(this.layoutDraft,e=>e.id,(e,i)=>v`<section class="note">
				<label>${this.text("\xDCberschrift","Heading")} <input .value=${ut(e.title)} @input=${r=>this.updateLayout(e.id,{title:r.target.value})}></label>
				<label>${this.text("Leitfrage","Prompt")} <input .value=${ut(e.prompt??"")} @input=${r=>this.updateLayout(e.id,{prompt:r.target.value})}></label>
				<label>${this.text("Tabellenspalten (mit | trennen)","Table columns (separate with |)")}
					<input .value=${(e.columns??[]).join(" | ")} @change=${r=>this.updateLayout(e.id,{columns:r.target.value.split("|").map(s=>s.trim()).filter(Boolean)})}></label>
				<div class="row-actions">
					<sl-button size="small" type="button" aria-label=${this.text("Nach oben","Move up")} ?disabled=${i===0}
						@click=${()=>this.moveSection(i,-1)}>↑</sl-button>
					<sl-button size="small" type="button" aria-label=${this.text("Nach unten","Move down")} ?disabled=${i===this.layoutDraft.length-1}
						@click=${()=>this.moveSection(i,1)}>↓</sl-button>
					<sl-button size="small" type="button" ?disabled=${this.layoutDraft.length<=1}
						@click=${()=>this.layoutDraft=this.layoutDraft.filter(r=>r.id!==e.id)}>${this.text("Entfernen","Remove")}</sl-button>
				</div>
			</section>`)}
			<div class="row-actions">
				<sl-button size="small" type="button" @click=${()=>this.layoutDraft=[...this.layoutDraft,{id:crypto.randomUUID(),title:this.text("Neuer Abschnitt","New section")}]}>${this.text("Abschnitt hinzuf\xFCgen","Add section")}</sl-button>
				<sl-button size="small" type="button" variant="primary" ?disabled=${this.layoutDraft.some(e=>!e.title.trim())}
					@click=${()=>{this.templateLayout=JSON.stringify({base:this.template,sections:this.layoutDraft}),this.configuring=!1}}>${this.text("Vorlage speichern","Save template")}</sl-button>
			</div>`}render(){const e=(ft[this.template]??ft.free).name[this.locale==="de"?0:1],i=this.text("Notizen","Notes");return v`
			<sl-button class="launch" size="small" type="button" aria-label=${i} title=${i} aria-expanded=${this.open}
				@click=${()=>this.toggleDrawer(!0)}>${Lh}</sl-button>
			<aside class="drawer" popover="manual" role="region" aria-labelledby="drawer-title" contenteditable="false"
				data-ww-capture-selection="false" @keydown=${r=>{r.key==="Escape"&&(r.stopPropagation(),this.toggleDrawer(!1))}}>
				<header class="toolbar">
					<h2 id="drawer-title" tabindex="-1">${e}</h2>
					${this.configuring?b:v`<sl-button-group label=${this.text("Eingabe","Input mode")}>
						<sl-button size="small" type="button" variant=${this.ink?"default":"primary"} aria-pressed=${!this.ink}
							@click=${()=>this.ink=!1}>${this.text("Tippen","Type")}</sl-button>
						<sl-button size="small" type="button" variant=${this.ink?"primary":"default"} aria-pressed=${this.ink}
							@click=${()=>this.ink=!0}>${this.text("Stift","Pen")}</sl-button>
						<sl-button size="small" type="button" ?disabled=${!this.lastDrawn}
							@click=${()=>this.undoStroke()}>${this.text("Strich zur\xFCck","Undo stroke")}</sl-button>
					</sl-button-group>`}
					${this.editable?v`<sl-button size="small" type="button" @click=${()=>{this.configuring=!this.configuring,this.configuring&&(this.layoutDraft=this.sections)}}>${this.configuring?this.text("Abbrechen","Cancel"):this.text("Vorlage bearbeiten","Edit template")}</sl-button>`:b}
					<sl-button size="small" type="button" title=${this.text("Schlie\xDFen","Close")} aria-label=${this.text("Schlie\xDFen","Close")}
						@click=${()=>this.toggleDrawer(!1)}>×</sl-button>
				</header>
				<div class="sections">
					${this.configuring?this.renderTemplateEditor():Le(this.sections,r=>r.id,r=>this.renderSection(r))}
					${this.saveUnavailable&&Object.keys(this.draft).length?v`<p class="status" role="status">${this.text("Notizen bleiben nur w\xE4hrend dieser Sitzung erhalten.","Notes are kept for this session only.")}</p>`:b}
				</div>
			</aside>`}};E=Gu(hi),pi=new WeakMap,fi=new WeakMap,gi=new WeakMap,vi=new WeakMap,mi=new WeakMap,bi=new WeakMap,wi=new WeakMap,yi=new WeakMap,_i=new WeakMap,z(E,4,"templateLayout",Lu,F,pi),z(E,4,"open",Mu,F,fi),z(E,4,"ink",Tu,F,gi),z(E,4,"configuring",Nu,F,vi),z(E,4,"layoutDraft",Fu,F,mi),z(E,4,"draft",Pu,F,bi),z(E,4,"saveUnavailable",ju,F,wi),z(E,4,"drawer",Ou,F,yi),z(E,4,"launcher",Su,F,_i),F=z(E,0,"WebwriterAppletNotes",zu,F),vt(F,"scopedElements",{"sl-button":x,"sl-button-group":Ot}),vt(F,"styles",[Ph,Fh,Nh]),vt(F,"storagePrefix","webwriter-applet-notes/v1/"),B(E,1,F);var zh=F;export{zh as WebwriterAppletNotes};/*! Bundled license information:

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
