var bu=Object.create,qt=Object.defineProperty,wu=Object.getOwnPropertyDescriptor,yu=Object.getOwnPropertyNames,Wi=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),ft=t=>{throw TypeError(t)},Hi=(t,e,i)=>e in t?qt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,qi=(t,e)=>qt(t,"name",{value:e,configurable:!0}),v=(t,e)=>function(){return t&&(e=(0,t[yu(t)[0]])(t=0)),e},f=(t,e)=>{for(var i in e)qt(t,i,{get:e[i],enumerable:!0})},_u=t=>[,,,bu(t?.[Wi("metadata")]??null)],Gi=["class","method","getter","setter","accessor","field","value","get","set"],$t=t=>t!==void 0&&typeof t!="function"?ft("Function expected"):t,xu=(t,e,i,r,s)=>({kind:Gi[t],name:e,metadata:r,addInitializer:n=>i._?ft("Already initialized"):s.push($t(n||null))}),Cu=(t,e)=>Hi(e,Wi("metadata"),t[3]),O=(t,e,i,r)=>{for(var s=0,n=t[e>>1],a=n&&n.length;s<a;s++)e&1?n[s].call(i):r=n[s].call(i,r);return r},K=(t,e,i,r,s,n)=>{var a,o,l,d,m,u=e&7,p=!!(e&8),h=!!(e&16),w=u>3?t.length+1:u?p?1:2:0,C=Gi[u+5],k=u>3&&(t[w-1]=[]),A=t[w]||(t[w]=[]),S=u&&(!h&&!p&&(s=s.prototype),u<5&&(u>3||!h)&&wu(u<4?s:{get[i](){return Ki(this,n)},set[i](T){return Ji(this,n,T)}},i));u?h&&u<4&&qi(n,(u>2?"set ":u>1?"get ":"")+i):qi(s,i);for(var R=r.length-1;R>=0;R--)d=xu(u,i,l={},t[3],A),u&&(d.static=p,d.private=h,m=d.access={has:h?T=>Eu(s,T):T=>i in T},u^3&&(m.get=h?T=>(u^1?Ki:Au)(T,s,u^4?n:S.get):T=>T[i]),u>2&&(m.set=h?(T,G)=>Ji(T,s,G,u^4?n:S.set):(T,G)=>T[i]=G)),o=(0,r[R])(u?u<4?h?n:S[C]:u>4?void 0:{get:S.get,set:S.set}:s,d),l._=1,u^4||o===void 0?$t(o)&&(u>4?k.unshift(o):u?h?n=o:S[C]=o:s=o):typeof o!="object"||o===null?ft("Object expected"):($t(a=o.get)&&(S.get=a),$t(a=o.set)&&(S.set=a),$t(a=o.init)&&k.unshift(a));return u||Cu(t,s),S&&qt(s,i,S),h?u^4?n:S:s},kt=(t,e,i)=>Hi(t,typeof e!="symbol"?e+"":e,i),De=(t,e,i)=>e.has(t)||ft("Cannot "+i),Eu=(t,e)=>Object(e)!==e?ft('Cannot use the "in" operator on this value'):t.has(e),Ki=(t,e,i)=>(De(t,e,"read from private field"),i?i.call(t):e.get(t)),Y=(t,e,i)=>e.has(t)?ft("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),Ji=(t,e,i,r)=>(De(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),Au=(t,e,i)=>(De(t,e,"access private method"),i),Zi={};f(Zi,{default:()=>Xi});var Xi,$u=v({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Xi={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Yi={};f(Yi,{default:()=>Qi});var Qi,ku=v({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){Qi={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),tr={};f(tr,{default:()=>er});var er,Du=v({"node_modules/@webwriter/widget/messages/settings/am.js"(){er={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),ir={};f(ir,{default:()=>rr});var rr,Su=v({"node_modules/@webwriter/widget/messages/settings/ar.js"(){rr={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),sr={};f(sr,{default:()=>nr});var nr,Bu=v({"node_modules/@webwriter/widget/messages/settings/az.js"(){nr={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),ar={};f(ar,{default:()=>or});var or,Ou=v({"node_modules/@webwriter/widget/messages/settings/be.js"(){or={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),lr={};f(lr,{default:()=>ur});var ur,Fu=v({"node_modules/@webwriter/widget/messages/settings/bg.js"(){ur={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),dr={};f(dr,{default:()=>cr});var cr,zu=v({"node_modules/@webwriter/widget/messages/settings/bn.js"(){cr={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),hr={};f(hr,{default:()=>pr});var pr,Tu=v({"node_modules/@webwriter/widget/messages/settings/bs.js"(){pr={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),fr={};f(fr,{default:()=>vr});var vr,ju=v({"node_modules/@webwriter/widget/messages/settings/ca.js"(){vr={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),gr={};f(gr,{default:()=>mr});var mr,Pu=v({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){mr={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),br={};f(br,{default:()=>wr});var wr,Nu=v({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){wr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),yr={};f(yr,{default:()=>_r});var _r,Lu=v({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){_r={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),xr={};f(xr,{default:()=>Cr});var Cr,Mu=v({"node_modules/@webwriter/widget/messages/settings/cs.js"(){Cr={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),Er={};f(Er,{default:()=>Ar});var Ar,Ru=v({"node_modules/@webwriter/widget/messages/settings/cy.js"(){Ar={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),$r={};f($r,{default:()=>kr});var kr,Iu=v({"node_modules/@webwriter/widget/messages/settings/da.js"(){kr={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),Dr={};f(Dr,{default:()=>Sr});var Sr,Uu=v({"node_modules/@webwriter/widget/messages/settings/de.js"(){Sr={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),Br={};f(Br,{default:()=>Or});var Or,Vu=v({"node_modules/@webwriter/widget/messages/settings/dv.js"(){Or={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),Fr={};f(Fr,{default:()=>zr});var zr,Wu=v({"node_modules/@webwriter/widget/messages/settings/el.js"(){zr={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),Tr={};f(Tr,{default:()=>jr});var jr,Hu=v({"node_modules/@webwriter/widget/messages/settings/es.js"(){jr={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),Pr={};f(Pr,{default:()=>Nr});var Nr,qu=v({"node_modules/@webwriter/widget/messages/settings/et.js"(){Nr={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),Lr={};f(Lr,{default:()=>Mr});var Mr,Gu=v({"node_modules/@webwriter/widget/messages/settings/eu.js"(){Mr={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),Rr={};f(Rr,{default:()=>Ir});var Ir,Ku=v({"node_modules/@webwriter/widget/messages/settings/fa.js"(){Ir={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),Ur={};f(Ur,{default:()=>Vr});var Vr,Ju=v({"node_modules/@webwriter/widget/messages/settings/fi.js"(){Vr={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Wr={};f(Wr,{default:()=>Hr});var Hr,Zu=v({"node_modules/@webwriter/widget/messages/settings/fil.js"(){Hr={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),qr={};f(qr,{default:()=>Gr});var Gr,Xu=v({"node_modules/@webwriter/widget/messages/settings/fr.js"(){Gr={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),Kr={};f(Kr,{default:()=>Jr});var Jr,Yu=v({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Jr={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Zr={};f(Zr,{default:()=>Xr});var Xr,Qu=v({"node_modules/@webwriter/widget/messages/settings/gl.js"(){Xr={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Yr={};f(Yr,{default:()=>Qr});var Qr,td=v({"node_modules/@webwriter/widget/messages/settings/gu.js"(){Qr={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),ts={};f(ts,{default:()=>es});var es,ed=v({"node_modules/@webwriter/widget/messages/settings/ha.js"(){es={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),is={};f(is,{default:()=>rs});var rs,id=v({"node_modules/@webwriter/widget/messages/settings/he.js"(){rs={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),ss={};f(ss,{default:()=>ns});var ns,rd=v({"node_modules/@webwriter/widget/messages/settings/hi.js"(){ns={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),as={};f(as,{default:()=>os});var os,sd=v({"node_modules/@webwriter/widget/messages/settings/hr.js"(){os={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),ls={};f(ls,{default:()=>us});var us,nd=v({"node_modules/@webwriter/widget/messages/settings/hu.js"(){us={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),ds={};f(ds,{default:()=>cs});var cs,ad=v({"node_modules/@webwriter/widget/messages/settings/hy.js"(){cs={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),hs={};f(hs,{default:()=>ps});var ps,od=v({"node_modules/@webwriter/widget/messages/settings/id.js"(){ps={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),fs={};f(fs,{default:()=>vs});var vs,ld=v({"node_modules/@webwriter/widget/messages/settings/is.js"(){vs={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),gs={};f(gs,{default:()=>ms});var ms,ud=v({"node_modules/@webwriter/widget/messages/settings/it.js"(){ms={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),bs={};f(bs,{default:()=>ws});var ws,dd=v({"node_modules/@webwriter/widget/messages/settings/ja.js"(){ws={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),ys={};f(ys,{default:()=>_s});var _s,cd=v({"node_modules/@webwriter/widget/messages/settings/jv.js"(){_s={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),xs={};f(xs,{default:()=>Cs});var Cs,hd=v({"node_modules/@webwriter/widget/messages/settings/ka.js"(){Cs={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),Es={};f(Es,{default:()=>As});var As,pd=v({"node_modules/@webwriter/widget/messages/settings/kk.js"(){As={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),$s={};f($s,{default:()=>ks});var ks,fd=v({"node_modules/@webwriter/widget/messages/settings/km.js"(){ks={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),Ds={};f(Ds,{default:()=>Ss});var Ss,vd=v({"node_modules/@webwriter/widget/messages/settings/kn.js"(){Ss={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),Bs={};f(Bs,{default:()=>Os});var Os,gd=v({"node_modules/@webwriter/widget/messages/settings/ko.js"(){Os={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),Fs={};f(Fs,{default:()=>zs});var zs,md=v({"node_modules/@webwriter/widget/messages/settings/ku.js"(){zs={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),Ts={};f(Ts,{default:()=>js});var js,bd=v({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){js={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Ps={};f(Ps,{default:()=>Ns});var Ns,wd=v({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){Ns={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),Ls={};f(Ls,{default:()=>Ms});var Ms,yd=v({"node_modules/@webwriter/widget/messages/settings/ky.js"(){Ms={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),Rs={};f(Rs,{default:()=>Is});var Is,_d=v({"node_modules/@webwriter/widget/messages/settings/la.js"(){Is={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),Us={};f(Us,{default:()=>Vs});var Vs,xd=v({"node_modules/@webwriter/widget/messages/settings/lb.js"(){Vs={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),Ws={};f(Ws,{default:()=>Hs});var Hs,Cd=v({"node_modules/@webwriter/widget/messages/settings/lo.js"(){Hs={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),qs={};f(qs,{default:()=>Gs});var Gs,Ed=v({"node_modules/@webwriter/widget/messages/settings/lt.js"(){Gs={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),Ks={};f(Ks,{default:()=>Js});var Js,Ad=v({"node_modules/@webwriter/widget/messages/settings/lv.js"(){Js={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),Zs={};f(Zs,{default:()=>Xs});var Xs,$d=v({"node_modules/@webwriter/widget/messages/settings/mk.js"(){Xs={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ys={};f(Ys,{default:()=>Qs});var Qs,kd=v({"node_modules/@webwriter/widget/messages/settings/ml.js"(){Qs={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),tn={};f(tn,{default:()=>en});var en,Dd=v({"node_modules/@webwriter/widget/messages/settings/mn.js"(){en={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),rn={};f(rn,{default:()=>sn});var sn,Sd=v({"node_modules/@webwriter/widget/messages/settings/mr.js"(){sn={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),nn={};f(nn,{default:()=>an});var an,Bd=v({"node_modules/@webwriter/widget/messages/settings/ms.js"(){an={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),on={};f(on,{default:()=>ln});var ln,Od=v({"node_modules/@webwriter/widget/messages/settings/mt.js"(){ln={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),un={};f(un,{default:()=>dn});var dn,Fd=v({"node_modules/@webwriter/widget/messages/settings/my.js"(){dn={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),cn={};f(cn,{default:()=>hn});var hn,zd=v({"node_modules/@webwriter/widget/messages/settings/nb.js"(){hn={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),pn={};f(pn,{default:()=>fn});var fn,Td=v({"node_modules/@webwriter/widget/messages/settings/ne.js"(){fn={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),vn={};f(vn,{default:()=>gn});var gn,jd=v({"node_modules/@webwriter/widget/messages/settings/nl.js"(){gn={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),mn={};f(mn,{default:()=>bn});var bn,Pd=v({"node_modules/@webwriter/widget/messages/settings/nn.js"(){bn={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),wn={};f(wn,{default:()=>yn});var yn,Nd=v({"node_modules/@webwriter/widget/messages/settings/no.js"(){yn={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),_n={};f(_n,{default:()=>xn});var xn,Ld=v({"node_modules/@webwriter/widget/messages/settings/om.js"(){xn={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),Cn={};f(Cn,{default:()=>En});var En,Md=v({"node_modules/@webwriter/widget/messages/settings/or.js"(){En={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),An={};f(An,{default:()=>$n});var $n,Rd=v({"node_modules/@webwriter/widget/messages/settings/pa.js"(){$n={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),kn={};f(kn,{default:()=>Dn});var Dn,Id=v({"node_modules/@webwriter/widget/messages/settings/pl.js"(){Dn={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),Sn={};f(Sn,{default:()=>Bn});var Bn,Ud=v({"node_modules/@webwriter/widget/messages/settings/ps.js"(){Bn={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),On={};f(On,{default:()=>Fn});var Fn,Vd=v({"node_modules/@webwriter/widget/messages/settings/pt.js"(){Fn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),zn={};f(zn,{default:()=>Tn});var Tn,Wd=v({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){Tn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),jn={};f(jn,{default:()=>Pn});var Pn,Hd=v({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){Pn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),Nn={};f(Nn,{default:()=>Ln});var Ln,qd=v({"node_modules/@webwriter/widget/messages/settings/ro.js"(){Ln={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),Mn={};f(Mn,{default:()=>Rn});var Rn,Gd=v({"node_modules/@webwriter/widget/messages/settings/ru.js"(){Rn={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),In={};f(In,{default:()=>Un});var Un,Kd=v({"node_modules/@webwriter/widget/messages/settings/si.js"(){Un={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),Vn={};f(Vn,{default:()=>Wn});var Wn,Jd=v({"node_modules/@webwriter/widget/messages/settings/sk.js"(){Wn={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),Hn={};f(Hn,{default:()=>qn});var qn,Zd=v({"node_modules/@webwriter/widget/messages/settings/sl.js"(){qn={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),Gn={};f(Gn,{default:()=>Kn});var Kn,Xd=v({"node_modules/@webwriter/widget/messages/settings/so.js"(){Kn={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),Jn={};f(Jn,{default:()=>Zn});var Zn,Yd=v({"node_modules/@webwriter/widget/messages/settings/sq.js"(){Zn={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Xn={};f(Xn,{default:()=>Yn});var Yn,Qd=v({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Yn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Qn={};f(Qn,{default:()=>ta});var ta,tc=v({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){ta={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),ea={};f(ea,{default:()=>ia});var ia,ec=v({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){ia={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),ra={};f(ra,{default:()=>sa});var sa,ic=v({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){sa={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),na={};f(na,{default:()=>aa});var aa,rc=v({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){aa={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),oa={};f(oa,{default:()=>la});var la,sc=v({"node_modules/@webwriter/widget/messages/settings/sv.js"(){la={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),ua={};f(ua,{default:()=>da});var da,nc=v({"node_modules/@webwriter/widget/messages/settings/sw.js"(){da={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),ca={};f(ca,{default:()=>ha});var ha,ac=v({"node_modules/@webwriter/widget/messages/settings/ta.js"(){ha={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),pa={};f(pa,{default:()=>fa});var fa,oc=v({"node_modules/@webwriter/widget/messages/settings/te.js"(){fa={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),va={};f(va,{default:()=>ga});var ga,lc=v({"node_modules/@webwriter/widget/messages/settings/tg.js"(){ga={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),ma={};f(ma,{default:()=>ba});var ba,uc=v({"node_modules/@webwriter/widget/messages/settings/th.js"(){ba={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),wa={};f(wa,{default:()=>ya});var ya,dc=v({"node_modules/@webwriter/widget/messages/settings/ti.js"(){ya={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),_a={};f(_a,{default:()=>xa});var xa,cc=v({"node_modules/@webwriter/widget/messages/settings/tk.js"(){xa={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),Ca={};f(Ca,{default:()=>Ea});var Ea,hc=v({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){Ea={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),Aa={};f(Aa,{default:()=>$a});var $a,pc=v({"node_modules/@webwriter/widget/messages/settings/tr.js"(){$a={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),ka={};f(ka,{default:()=>Da});var Da,fc=v({"node_modules/@webwriter/widget/messages/settings/uk.js"(){Da={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Sa={};f(Sa,{default:()=>Ba});var Ba,vc=v({"node_modules/@webwriter/widget/messages/settings/ur.js"(){Ba={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),Oa={};f(Oa,{default:()=>Fa});var Fa,gc=v({"node_modules/@webwriter/widget/messages/settings/uz.js"(){Fa={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),za={};f(za,{default:()=>Ta});var Ta,mc=v({"node_modules/@webwriter/widget/messages/settings/vi.js"(){Ta={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),ja={};f(ja,{default:()=>Pa});var Pa,bc=v({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){Pa={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),Na={};f(Na,{default:()=>La});var La,wc=v({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){La={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),Ma={};f(Ma,{default:()=>Ra});var Ra,yc=v({"node_modules/@webwriter/widget/messages/settings/zh.js"(){Ra={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Ia={};f(Ia,{default:()=>Ua});var Ua,_c=v({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){Ua={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Va={};f(Va,{default:()=>Wa});var Wa,xc=v({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){Wa={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Gt=globalThis,Se=Gt.ShadowRoot&&(Gt.ShadyCSS===void 0||Gt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Be=Symbol(),Ha=new WeakMap,qa=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==Be)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(Se&&t===void 0){const i=e!==void 0&&e.length===1;i&&(t=Ha.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Ha.set(e,t))}return t}toString(){return this.cssText}},Cc=t=>new qa(typeof t=="string"?t:t+"",void 0,Be),L=(t,...e)=>{const i=t.length===1?t[0]:e.reduce((r,s,n)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[n+1],t[0]);return new qa(i,t,Be)},Ga=(t,e)=>{if(Se)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of e){const r=document.createElement("style"),s=Gt.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=i.cssText,t.appendChild(r)}},Ka=Se?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(const r of e.cssRules)i+=r.cssText;return Cc(i)})(t):t,{is:Ec,defineProperty:Ac,getOwnPropertyDescriptor:$c,getOwnPropertyNames:kc,getOwnPropertySymbols:Dc,getPrototypeOf:Sc}=Object,Kt=globalThis,Ja=Kt.trustedTypes,Bc=Ja?Ja.emptyScript:"",Oc=Kt.reactiveElementPolyfillSupport,Dt=(t,e)=>t,vt={toAttribute(t,e){switch(e){case Boolean:t=t?Bc:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},Oe=(t,e)=>!Ec(t,e),Za={attribute:!0,type:String,converter:vt,reflect:!1,useDefault:!1,hasChanged:Oe};Symbol.metadata??=Symbol("metadata"),Kt.litPropertyMetadata??=new WeakMap;var gt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Za){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(t,i,e);r!==void 0&&Ac(this.prototype,t,r)}}static getPropertyDescriptor(t,e,i){const{get:r,set:s}=$c(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:r,set(n){const a=r?.call(this);s?.call(this,n),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Za}static _$Ei(){if(this.hasOwnProperty(Dt("elementProperties")))return;const t=Sc(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Dt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Dt("properties"))){const e=this.properties,i=[...kc(e),...Dc(e)];for(const r of i)this.createProperty(r,e[r])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[i,r]of e)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[e,i]of this.elementProperties){const r=this._$Eu(e,i);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const r of i)e.unshift(Ka(r))}else t!==void 0&&e.push(Ka(t));return e}static _$Eu(t,e){const i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ga(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,i);if(r!==void 0&&i.reflect===!0){const s=(i.converter?.toAttribute!==void 0?i.converter:vt).toAttribute(e,i.type);this._$Em=t,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,r=i._$Eh.get(t);if(r!==void 0&&this._$Em!==r){const s=i.getPropertyOptions(r),n=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:vt;this._$Em=r;const a=n.fromAttribute(e,s.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,e,i,r=!1,s){if(t!==void 0){const n=this.constructor;if(r===!1&&(s=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??Oe)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:r,wrapped:s},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),s!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,s]of i){const{wrapped:n}=s,a=this[r];n!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,s,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};gt.elementStyles=[],gt.shadowRootOptions={mode:"open"},gt[Dt("elementProperties")]=new Map,gt[Dt("finalized")]=new Map,Oc?.({ReactiveElement:gt}),(Kt.reactiveElementVersions??=[]).push("2.1.2");var Fe=globalThis,Xa=t=>t,Jt=Fe.trustedTypes,Ya=Jt?Jt.createPolicy("lit-html",{createHTML:t=>t}):void 0,ze="$lit$",Q=`lit$${Math.random().toFixed(9).slice(2)}$`,Te="?"+Q,Fc=`<${Te}>`,nt=document,St=()=>nt.createComment(""),Bt=t=>t===null||typeof t!="object"&&typeof t!="function",je=Array.isArray,Qa=t=>je(t)||typeof t?.[Symbol.iterator]=="function",Pe=`[ 	
\f\r]`,Ot=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,to=/-->/g,eo=/>/g,at=RegExp(`>|${Pe}(?:([^\\s"'>=/]+)(${Pe}*=${Pe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),io=/'/g,ro=/"/g,so=/^(?:script|style|textarea|title)$/i,Ne=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),b=Ne(1),Zt=Ne(2),zc=Ne(3),W=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),no=new WeakMap,ot=nt.createTreeWalker(nt,129);function ao(t,e){if(!je(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ya!==void 0?Ya.createHTML(e):e}var oo=(t,e)=>{const i=t.length-1,r=[];let s,n=e===2?"<svg>":e===3?"<math>":"",a=Ot;for(let o=0;o<i;o++){const l=t[o];let d,m,u=-1,p=0;for(;p<l.length&&(a.lastIndex=p,m=a.exec(l),m!==null);)p=a.lastIndex,a===Ot?m[1]==="!--"?a=to:m[1]!==void 0?a=eo:m[2]!==void 0?(so.test(m[2])&&(s=RegExp("</"+m[2],"g")),a=at):m[3]!==void 0&&(a=at):a===at?m[0]===">"?(a=s??Ot,u=-1):m[1]===void 0?u=-2:(u=a.lastIndex-m[2].length,d=m[1],a=m[3]===void 0?at:m[3]==='"'?ro:io):a===ro||a===io?a=at:a===to||a===eo?a=Ot:(a=at,s=void 0);const h=a===at&&t[o+1].startsWith("/>")?" ":"";n+=a===Ot?l+Fc:u>=0?(r.push(d),l.slice(0,u)+ze+l.slice(u)+Q+h):l+Q+(u===-2?o:h)}return[ao(t,n+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},Le=class fu{constructor({strings:e,_$litType$:i},r){let s;this.parts=[];let n=0,a=0;const o=e.length-1,l=this.parts,[d,m]=oo(e,i);if(this.el=fu.createElement(d,r),ot.currentNode=this.el.content,i===2||i===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(s=ot.nextNode())!==null&&l.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(const u of s.getAttributeNames())if(u.endsWith(ze)){const p=m[a++],h=s.getAttribute(u).split(Q),w=/([.?@])?(.*)/.exec(p);l.push({type:1,index:n,name:w[2],strings:h,ctor:w[1]==="."?uo:w[1]==="?"?co:w[1]==="@"?ho:Ft}),s.removeAttribute(u)}else u.startsWith(Q)&&(l.push({type:6,index:n}),s.removeAttribute(u));if(so.test(s.tagName)){const u=s.textContent.split(Q),p=u.length-1;if(p>0){s.textContent=Jt?Jt.emptyScript:"";for(let h=0;h<p;h++)s.append(u[h],St()),ot.nextNode(),l.push({type:2,index:++n});s.append(u[p],St())}}}else if(s.nodeType===8)if(s.data===Te)l.push({type:2,index:n});else{let u=-1;for(;(u=s.data.indexOf(Q,u+1))!==-1;)l.push({type:7,index:n}),u+=Q.length-1}n++}}static createElement(e,i){const r=nt.createElement("template");return r.innerHTML=e,r}};function lt(t,e,i=t,r){if(e===W)return e;let s=r!==void 0?i._$Co?.[r]:i._$Cl;const n=Bt(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(t),s._$AT(t,i,r)),r!==void 0?(i._$Co??=[])[r]=s:i._$Cl=s),s!==void 0&&(e=lt(t,s._$AS(t,e.values),s,r)),e}var lo=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,r=(t?.creationScope??nt).importNode(e,!0);ot.currentNode=r;let s=ot.nextNode(),n=0,a=0,o=i[0];for(;o!==void 0;){if(n===o.index){let l;o.type===2?l=new Xt(s,s.nextSibling,this,t):o.type===1?l=new o.ctor(s,o.name,o.strings,this,t):o.type===6&&(l=new po(s,this,t)),this._$AV.push(l),o=i[++a]}n!==o?.index&&(s=ot.nextNode(),n++)}return ot.currentNode=nt,r}p(t){let e=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},Xt=class vu{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,i,r,s){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&e?.nodeType===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=lt(this,e,i),Bt(e)?e===y||e==null||e===""?(this._$AH!==y&&this._$AR(),this._$AH=y):e!==this._$AH&&e!==W&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Qa(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==y&&Bt(this._$AH)?this._$AA.nextSibling.data=e:this.T(nt.createTextNode(e)),this._$AH=e}$(e){const{values:i,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=Le.createElement(ao(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(i);else{const n=new lo(s,this),a=n.u(this.options);n.p(i),this.T(a),this._$AH=n}}_$AC(e){let i=no.get(e.strings);return i===void 0&&no.set(e.strings,i=new Le(e)),i}k(e){je(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let r,s=0;for(const n of e)s===i.length?i.push(r=new vu(this.O(St()),this.O(St()),this,this.options)):r=i[s],r._$AI(n),s++;s<i.length&&(this._$AR(r&&r._$AB.nextSibling,s),i.length=s)}_$AR(e=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);e!==this._$AB;){const r=Xa(e).nextSibling;Xa(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ft=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,r,s){this.type=1,this._$AH=y,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=y}_$AI(t,e=this,i,r){const s=this.strings;let n=!1;if(s===void 0)t=lt(this,t,e,0),n=!Bt(t)||t!==this._$AH&&t!==W,n&&(this._$AH=t);else{const a=t;let o,l;for(t=s[0],o=0;o<s.length-1;o++)l=lt(this,a[i+o],e,o),l===W&&(l=this._$AH[o]),n||=!Bt(l)||l!==this._$AH[o],l===y?t=y:t!==y&&(t+=(l??"")+s[o+1]),this._$AH[o]=l}n&&!r&&this.j(t)}j(t){t===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},uo=class extends Ft{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===y?void 0:t}},co=class extends Ft{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==y)}},ho=class extends Ft{constructor(t,e,i,r,s){super(t,e,i,r,s),this.type=5}_$AI(t,e=this){if((t=lt(this,t,e,0)??y)===W)return;const i=this._$AH,r=t===y&&i!==y||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==y&&(i===y||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},po=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){lt(this,t)}},Tc={M:ze,P:Q,A:Te,C:1,L:oo,R:lo,D:Qa,V:lt,I:Xt,H:Ft,N:co,U:ho,B:uo,F:po},jc=Fe.litHtmlPolyfillSupport;jc?.(Le,Xt),(Fe.litHtmlVersions??=[]).push("3.3.3");var Pc=(t,e,i)=>{const r=i?.renderBefore??e;let s=r._$litPart$;if(s===void 0){const n=i?.renderBefore??null;r._$litPart$=s=new Xt(e.insertBefore(St(),n),n,void 0,i??{})}return s._$AI(t),s},Me=globalThis,ut=class extends gt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Pc(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};ut._$litElement$=!0,ut.finalized=!0,Me.litElementHydrateSupport?.({LitElement:ut});var Nc=Me.litElementPolyfillSupport;Nc?.({LitElement:ut}),(Me.litElementVersions??=[]).push("4.2.2");function fo(t,e){return Object.is(t,e)}var z=null,zt=!1,Yt=1,Qt=Symbol("SIGNAL");function mt(t){const e=z;return z=t,e}function Lc(){return z}function Mc(){return zt}var Re={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function te(t){if(zt)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(z===null)return;z.consumerOnSignalRead(t);const e=z.nextProducerIndex++;if(bt(z),e<z.producerNode.length&&z.producerNode[e]!==t&&Ie(z)){const i=z.producerNode[e];ee(i,z.producerIndexOfThis[e])}z.producerNode[e]!==t&&(z.producerNode[e]=t,z.producerIndexOfThis[e]=Ie(z)?mo(t,z,e):0),z.producerLastReadVersion[e]=t.version}function Rc(){Yt++}function vo(t){if(!(!t.dirty&&t.lastCleanEpoch===Yt)){if(!t.producerMustRecompute(t)&&!Hc(t)){t.dirty=!1,t.lastCleanEpoch=Yt;return}t.producerRecomputeValue(t),t.dirty=!1,t.lastCleanEpoch=Yt}}function go(t){if(t.liveConsumerNode===void 0)return;const e=zt;zt=!0;try{for(const i of t.liveConsumerNode)i.dirty||Uc(i)}finally{zt=e}}function Ic(){return z?.consumerAllowSignalWrites!==!1}function Uc(t){t.dirty=!0,go(t),t.consumerMarkedDirty?.call(t.wrapper??t)}function Vc(t){return t&&(t.nextProducerIndex=0),mt(t)}function Wc(t,e){if(mt(e),!(!t||t.producerNode===void 0||t.producerIndexOfThis===void 0||t.producerLastReadVersion===void 0)){if(Ie(t))for(let i=t.nextProducerIndex;i<t.producerNode.length;i++)ee(t.producerNode[i],t.producerIndexOfThis[i]);for(;t.producerNode.length>t.nextProducerIndex;)t.producerNode.pop(),t.producerLastReadVersion.pop(),t.producerIndexOfThis.pop()}}function Hc(t){bt(t);for(let e=0;e<t.producerNode.length;e++){const i=t.producerNode[e],r=t.producerLastReadVersion[e];if(r!==i.version||(vo(i),r!==i.version))return!0}return!1}function mo(t,e,i){if(Ue(t),bt(t),t.liveConsumerNode.length===0){t.watched?.call(t.wrapper);for(let r=0;r<t.producerNode.length;r++)t.producerIndexOfThis[r]=mo(t.producerNode[r],t,r)}return t.liveConsumerIndexOfThis.push(i),t.liveConsumerNode.push(e)-1}function ee(t,e){if(Ue(t),bt(t),typeof ngDevMode<"u"&&ngDevMode&&e>=t.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${e} is out of bounds of ${t.liveConsumerNode.length} consumers)`);if(t.liveConsumerNode.length===1){t.unwatched?.call(t.wrapper);for(let r=0;r<t.producerNode.length;r++)ee(t.producerNode[r],t.producerIndexOfThis[r])}const i=t.liveConsumerNode.length-1;if(t.liveConsumerNode[e]=t.liveConsumerNode[i],t.liveConsumerIndexOfThis[e]=t.liveConsumerIndexOfThis[i],t.liveConsumerNode.length--,t.liveConsumerIndexOfThis.length--,e<t.liveConsumerNode.length){const r=t.liveConsumerIndexOfThis[e],s=t.liveConsumerNode[e];bt(s),s.producerIndexOfThis[r]=e}}function Ie(t){return t.consumerIsAlwaysLive||(t?.liveConsumerNode?.length??0)>0}function bt(t){t.producerNode??=[],t.producerIndexOfThis??=[],t.producerLastReadVersion??=[]}function Ue(t){t.liveConsumerNode??=[],t.liveConsumerIndexOfThis??=[]}function bo(t){if(vo(t),te(t),t.value===He)throw t.error;return t.value}function qc(t){const e=Object.create(Gc);e.computation=t;const i=()=>bo(e);return i[Qt]=e,i}var Ve=Symbol("UNSET"),We=Symbol("COMPUTING"),He=Symbol("ERRORED"),Gc={...Re,value:Ve,dirty:!0,error:null,equal:fo,producerMustRecompute(t){return t.value===Ve||t.value===We},producerRecomputeValue(t){if(t.value===We)throw new Error("Detected cycle in computations.");const e=t.value;t.value=We;const i=Vc(t);let r,s=!1;try{r=t.computation.call(t.wrapper),s=e!==Ve&&e!==He&&t.equal.call(t.wrapper,e,r)}catch(n){r=He,t.error=n}finally{Wc(t,i)}if(s){t.value=e;return}t.value=r,t.version++}};function Kc(){throw new Error}var Jc=Kc;function Zc(){Jc()}function Xc(t){const e=Object.create(th);e.value=t;const i=()=>(te(e),e.value);return i[Qt]=e,i}function Yc(){return te(this),this.value}function Qc(t,e){Ic()||Zc(),t.equal.call(t.wrapper,t.value,e)||(t.value=e,eh(t))}var th={...Re,equal:fo,value:void 0};function eh(t){t.version++,Rc(),go(t)}var j=Symbol("node"),F;(t=>{class e{[j];#t(){}static{t.isState=s=>typeof s=="object"&&#t in s}constructor(s,n={}){const o=Xc(s)[Qt];if(this[j]=o,o.wrapper=this,n){const l=n.equals;l&&(o.equal=l),o.watched=n[t.subtle.watched],o.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return Yc.call(this[j])}set(s){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(Mc())throw new Error("Writes to signals not permitted during Watcher callback");const n=this[j];Qc(n,s)}}t.State=e;class i{[j];#t(){}static{t.isComputed=s=>typeof s=="object"&&#t in s}constructor(s,n){const o=qc(s)[Qt];if(o.consumerAllowSignalWrites=!0,this[j]=o,o.wrapper=this,n){const l=n.equals;l&&(o.equal=l),o.watched=n[t.subtle.watched],o.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return bo(this[j])}}t.Computed=i,(r=>{function s(u){let p,h=null;try{h=mt(null),p=u()}finally{mt(h)}return p}r.untrack=s;function n(u){if(!(0,t.isComputed)(u)&&!(0,t.isWatcher)(u))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return u[j].producerNode?.map(p=>p.wrapper)??[]}r.introspectSources=n;function a(u){if(!(0,t.isComputed)(u)&&!(0,t.isState)(u))throw new TypeError("Called introspectSinks without a Signal argument");return u[j].liveConsumerNode?.map(p=>p.wrapper)??[]}r.introspectSinks=a;function o(u){if(!(0,t.isComputed)(u)&&!(0,t.isState)(u))throw new TypeError("Called hasSinks without a Signal argument");const p=u[j].liveConsumerNode;return p?p.length>0:!1}r.hasSinks=o;function l(u){if(!(0,t.isComputed)(u)&&!(0,t.isWatcher)(u))throw new TypeError("Called hasSources without a Computed or Watcher argument");const p=u[j].producerNode;return p?p.length>0:!1}r.hasSources=l;class d{[j];#t(){}static{t.isWatcher=p=>#t in p}constructor(p){let h=Object.create(Re);h.wrapper=this,h.consumerMarkedDirty=p,h.consumerIsAlwaysLive=!0,h.consumerAllowSignalWrites=!1,h.producerNode=[],this[j]=h}#e(p){for(const h of p)if(!(0,t.isComputed)(h)&&!(0,t.isState)(h))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...p){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(p);const h=this[j];h.dirty=!1;const w=mt(h);for(const C of p)te(C[j]);mt(w)}unwatch(...p){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(p);const h=this[j];bt(h);for(let w=h.producerNode.length-1;w>=0;w--)if(p.includes(h.producerNode[w].wrapper)){ee(h.producerNode[w],h.producerIndexOfThis[w]);const C=h.producerNode.length-1;if(h.producerNode[w]=h.producerNode[C],h.producerIndexOfThis[w]=h.producerIndexOfThis[C],h.producerNode.length--,h.producerIndexOfThis.length--,h.nextProducerIndex--,w<h.producerNode.length){const k=h.producerIndexOfThis[w],A=h.producerNode[w];Ue(A),A.liveConsumerIndexOfThis[k]=w}}}getPending(){if(!(0,t.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[j].producerNode.filter(h=>h.dirty).map(h=>h.wrapper)}}r.Watcher=d;function m(){return Lc()?.wrapper}r.currentComputed=m,r.watched=Symbol("watched"),r.unwatched=Symbol("unwatched")})(t.subtle||(t.subtle={}))})(F||(F={}));var qe=!1,wo=new F.subtle.Watcher(()=>{qe||(qe=!0,queueMicrotask(()=>{qe=!1;for(const t of wo.getPending())t.get();wo.watch()}))}),ih=Symbol("SignalWatcherBrand"),rh=new FinalizationRegistry(t=>{t.unwatch(...F.subtle.introspectSources(t))}),yo=new WeakMap;function sh(t){return t[ih]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),t):class extends t{constructor(){super(...arguments),this._$St=new Map,this._$So=new F.State(0),this._$Si=!1}_$Sl(){var e,i;const r=[],s=[];this._$St.forEach((a,o)=>{(a?.beforeUpdate?r:s).push(o)});const n=(e=this.h)===null||e===void 0?void 0:e.getPending().filter(a=>a!==this._$Su&&!this._$St.has(a));r.forEach(a=>a.get()),(i=this._$Su)===null||i===void 0||i.get(),n.forEach(a=>a.get()),s.forEach(a=>a.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new F.Computed(()=>{this._$So.get(),super.performUpdate()});const e=this.h=new F.subtle.Watcher(function(){const i=yo.get(this);i!==void 0&&(i._$Si===!1&&(new Set(this.getPending()).has(i._$Su)?i.requestUpdate():i._$Sv()),this.watch())});yo.set(e,this),rh.register(this,e),e.watch(this._$Su),e.watch(...Array.from(this._$St).map(([i])=>i))}_$Sp(){if(this.h===void 0)return;let e=!1;this.h.unwatch(...F.subtle.introspectSources(this.h).filter(i=>{var r;const s=((r=this._$St.get(i))===null||r===void 0?void 0:r.manualDispose)!==!0;return s&&this._$St.delete(i),e||(e=!s),s})),e||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(e,i){var r;this._$S_();const s=new F.Computed(()=>{e()});return this.h.watch(s),this._$St.set(s,i),(r=i?.beforeUpdate)!==null&&r!==void 0&&r?F.subtle.untrack(()=>s.get()):this.updateComplete.then(()=>F.subtle.untrack(()=>s.get())),()=>{this._$St.delete(s),this.h.unwatch(s),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var tt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ie=t=>(...e)=>({_$litDirective$:t,values:e}),re=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},{I:nh}=Tc,_o=t=>t,ah=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e,xo=t=>t.strings===void 0,Co=()=>document.createComment(""),Tt=(t,e,i)=>{const r=t._$AA.parentNode,s=e===void 0?t._$AB:e._$AA;if(i===void 0){const n=r.insertBefore(Co(),s),a=r.insertBefore(Co(),s);i=new nh(n,a,t,t.options)}else{const n=i._$AB.nextSibling,a=i._$AM,o=a!==t;if(o){let l;i._$AQ?.(t),i._$AM=t,i._$AP!==void 0&&(l=t._$AU)!==a._$AU&&i._$AP(l)}if(n!==s||o){let l=i._$AA;for(;l!==n;){const d=_o(l).nextSibling;_o(r).insertBefore(l,s),l=d}}}return i},dt=(t,e,i=t)=>(t._$AI(e,i),t),oh={},Eo=(t,e=oh)=>t._$AH=e,lh=t=>t._$AH,Ge=t=>{t._$AR(),t._$AA.remove()},jt=(t,e)=>{const i=t._$AN;if(i===void 0)return!1;for(const r of i)r._$AO?.(e,!1),jt(r,e);return!0},se=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while(i?.size===0)},Ao=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),ch(e)}};function uh(t){this._$AN!==void 0?(se(this),this._$AM=t,Ao(this)):this._$AM=t}function dh(t,e=!1,i=0){const r=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(e)if(Array.isArray(r))for(let n=i;n<r.length;n++)jt(r[n],!1),se(r[n]);else r!=null&&(jt(r,!1),se(r));else jt(this,t)}var ch=t=>{t.type==tt.CHILD&&(t._$AP??=dh,t._$AQ??=uh)},hh=class extends re{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),Ao(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(jt(this,t),se(this))}setValue(t){if(xo(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}},Ke=!1,Je=new F.subtle.Watcher(async()=>{Ke||(Ke=!0,queueMicrotask(()=>{Ke=!1;for(const t of Je.getPending())t.get();Je.watch()}))}),ph=class extends hh{_$S_(){var t,e;this._$Sm===void 0&&(this._$Sj=new F.Computed(()=>{var i;const r=(i=this._$SW)===null||i===void 0?void 0:i.get();return this.setValue(r),r}),this._$Sm=(e=(t=this._$Sk)===null||t===void 0?void 0:t.h)!==null&&e!==void 0?e:Je,this._$Sm.watch(this._$Sj),F.subtle.untrack(()=>{var i;return(i=this._$Sj)===null||i===void 0?void 0:i.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(t){return F.subtle.untrack(()=>t.get())}update(t,[e]){var i,r;return(i=this._$Sk)!==null&&i!==void 0||(this._$Sk=(r=t.options)===null||r===void 0?void 0:r.host),e!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=e,this._$S_(),F.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},fh=ie(ph),$o=t=>(e,...i)=>t(e,...i.map(r=>r instanceof F.State||r instanceof F.Computed?fh(r):r)),Sp=$o(b),Bp=$o(Zt),Op=F.State,Fp=F.Computed;function ko(t,e){return new Promise(i=>{let r=!1;const s=a=>{r||(r=!0,i(a))},n=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:e?.media,accept:e?.accept,resolve:s}});t.dispatchEvent(n),n.defaultPrevented||s(null)})}var ne=t=>typeof t=="number"&&Number.isFinite(t),ae=t=>typeof t=="string",Do=t=>typeof t=="boolean",So=t=>Array.isArray(t)&&t.every(ne),Bo=t=>{if(!t||typeof t!="object")return!1;const{columns:e,rows:i}=t;return Array.isArray(e)&&e.every(ae)&&Array.isArray(i)&&i.every(r=>Array.isArray(r)&&r.every(s=>s===null||ae(s)||ne(s)))},Oo={number:ne,string:ae,boolean:Do,series:So,table:Bo};function vh(t,e){return Object.hasOwn(Oo,t)&&Oo[t](e)}function gh(t,e){const{accepts:i}=t;return!Array.isArray(i)||!i.length?!0:typeof e=="string"&&i.includes(e)}var Fo=["label","description","placeholder","confirm","disabledReason"],zo=["hidden","disabled","readOnly"],mh={hidden:!1,disabled:!0,readOnly:!0},To=["options","children"];function Ze(t){if(!t||typeof t!="object")return!1;const e=t;return Fo.some(i=>typeof e[i]=="function")||zo.some(i=>typeof e[i]=="function")||To.some(i=>Array.isArray(e[i])&&e[i].some(Ze))}function jo(t,e){if(!Ze(e))return e;const i={...e};for(const r of Fo)if(typeof i[r]=="function")try{i[r]=i[r](t)}catch{i[r]=void 0}for(const r of zo)if(typeof i[r]=="function"){let s;try{s=i[r](t)}catch{s=mh[r]}i[r]=s===void 0?void 0:!!s}for(const r of To)Array.isArray(i[r])&&(i[r]=i[r].map(s=>jo(t,s)));return i}function Po(t){return!!t&&typeof t=="object"&&Object.values(t).some(Ze)}function oe(t,e){return Po(e)?Object.fromEntries(Object.entries(e).map(([i,r])=>[i,jo(t,r)])):e}var bh=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Xe(t){const e=t.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(e)&&!bh.has(e)}var le=new WeakMap,No=["datapending","datachange","dataerror","datarelease"],Lo=["contenteditable","lang","shared","id","standalone"];function Ye(t){for(let e=t;e;){const i=e.closest("[lang]");if(i)return i.getAttribute("lang")??"";const r=e.getRootNode();e=r instanceof ShadowRoot?r.host:null}return""}var wh=class{constructor(t,e={}){this.host=t,this.callbacks=e}#t;#e;#i;#n=new Set;#o;get lang(){return this.callbacks.language?.()??Ye(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(t){t===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",t)}getSnapshot=()=>{const t=this.dataBlock,e=this.#o,i=Object.fromEntries((this.callbacks.attributes?.()??[]).map(n=>[n,this.host.getAttribute(n)])),r=e&&Object.keys(i).length===Object.keys(e.attributes).length&&Object.entries(i).every(([n,a])=>e.attributes[n]===a),s={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:r?e.attributes:Object.freeze(i),data:t?.textContent??null,dataType:this.#m(t),dataBlock:t,dataSlot:t?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#C(t),dataError:this.#p};return e&&Object.entries(s).every(([n,a])=>e[n]===a)?e:this.#o=Object.freeze(s)};subscribe=t=>(this.#n.add(t),()=>{this.#n.delete(t)});#r(t,e){this.callbacks.update?.(t,e),this.#n.forEach(i=>i())}attributeChanged(t,e,i){e!==i&&(t==="lang"||t==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(t)&&this.#r(t,e)):t==="shared"||t==="id"?(this.#d=null,this.host.isConnected?this.#g():this.callbacks.attributes?.().includes(t)&&this.#r(t,e)):this.#r(t,e))}contextChanged(){const t=this.lang,e=this.editable;if(t!==this.#e){const i=this.#e;this.#e=t,this.#r("lang",i)}if(e!==this.#i){const i=this.#i;this.#i=e,this.#r("editable",i)}}get dataBlock(){const t=Array.from(this.host.children).filter(e=>e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.localName==="script"&&Xe(e.type)&&!e.hasAttribute("src"));return t.find(e=>this.#s(e))??t[0]??null}#s(t){return!!t&&t.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(t.type)}#a(t){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),t?.type,t?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(e=>e.nodeType===7&&e.nodeName==="ww-grouping").map(e=>e.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#m(this.dataBlock)}#m(t){return t?.type??this.host.constructor.dataType}#l;#f;#d=null;#x;#c=!1;#v;#h="local";#u=!1;#b;#p=null;get dataReady(){return this.#C(this.dataBlock)}#C(t){if(!this.host.isConnected)return!1;if(!this.#s(t))return!0;const e=this.#a(t);return t===this.#l&&this.#f===e&&(!this.#c||t===this.#d&&this.#x===e)}#y(t=this.dataBlock){return{block:t,mode:this.#h}}#g(){if(!(!this.host.isConnected||this.#u)){this.#u=!0;try{const t=this.dataBlock,e=this.#a(t);if(t!==this.#l||e!==this.#f){if(this.#l=t,this.#f=e,this.#d=null,this.#p=null,this.#c=!1,this.#h="local",this.#s(t)){const i=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,r=new i("datarequest",{bubbles:!0,cancelable:!0});t.dispatchEvent(r)||(this.#c=!0)}this.#c||this.#w("local")}else!this.#c&&this.data!==this.#v&&this.#w("local");this.#r("data")}finally{this.#u=!1}}}#w(t){this.#h=t,this.#d=this.dataBlock,this.#x=this.#a(this.#d),this.#v=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#y()),this.#r("data")}#E=t=>{const e=this.dataBlock;if(!this.host.isConnected||!e||t.target!==e||!this.#s(e))return;if(t.type==="datarelease"){this.#l=void 0,this.#g();return}const i=t.detail;this.#c=!0,this.#l=e,this.#f=this.#a(e),i?.mode?this.#h=i.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),t.type==="datachange"?this.#w(this.#h):(t.type==="datapending"?(this.#d=null,this.#p=null,this.callbacks.dataPending?.(this.#y(e))):(this.#p=new Error(i?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#y(e))),this.#r("data"))};setData(t,e,i={}){if(!Xe(t))throw new TypeError(`'${t}' is not a data block type`);if(Object.keys(i).some(a=>a.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#g();const r=this.dataBlock;if(r&&this.#c&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const s=t==="application/json"?e.replace(/</g,"\\u003c"):e;if(/<\/script[\s/>]/i.test(s))throw new TypeError("Data blocks cannot contain a closing script tag");const n=r??this.host.ownerDocument.createElement("script");for(const[a,o]of Object.entries(i))n.setAttribute(a,o);n.type=t,n.textContent=s,r||this.host.append(n),this.#r("data")}connect(){const{host:t}=this;if(this.#t)return;const e=this.#t=t.ownerDocument,i=e.defaultView?.MutationObserver??MutationObserver;let r=le.get(e);if(!r){const n=new Set,a=new i(()=>n.forEach(o=>o.contextChanged()));a.observe(e.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),r={runtimes:n,observer:a},le.set(e,r)}r.runtimes.add(this),this.#e=void 0,this.contextChanged();const s=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const n of No)s.addEventListener.call(t,n,this.#E);this.#b=new i(()=>this.#g()),this.#b.observe(t,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#l=void 0,this.#g()}disconnect(){const t=this.#t;if(!t)return;this.#t=void 0,this.#b?.disconnect(),this.#b=void 0;const e=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const r of No)e.removeEventListener.call(this.host,r,this.#E);this.#d=null;const i=le.get(t);i?.runtimes.delete(this),i&&!i.runtimes.size&&(i.observer.disconnect(),le.delete(t))}},rt=ie(class extends re{constructor(t){if(super(t),t.type!==tt.PROPERTY&&t.type!==tt.ATTRIBUTE&&t.type!==tt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!xo(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===W||e===y)return e;const i=t.element,r=t.name;if(t.type===tt.PROPERTY){if(e===i[r])return W}else if(t.type===tt.BOOLEAN_ATTRIBUTE){if(!!e===i.hasAttribute(r))return W}else if(t.type===tt.ATTRIBUTE&&i.getAttribute(r)===e+"")return W;return Eo(t),e}}),Mo=(t,e,i)=>{const r=new Map;for(let s=e;s<=i;s++)r.set(t[s],s);return r},Qe=ie(class extends re{constructor(t){if(super(t),t.type!==tt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let r;i===void 0?i=e:e!==void 0&&(r=e);const s=[],n=[];let a=0;for(const o of t)s[a]=r?r(o,a):a,n[a]=i(o,a),a++;return{values:n,keys:s}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,r]){const s=lh(t),{values:n,keys:a}=this.dt(e,i,r);if(!Array.isArray(s))return this.ut=a,n;const o=this.ut??=[],l=[];let d,m,u=0,p=s.length-1,h=0,w=n.length-1;for(;u<=p&&h<=w;)if(s[u]===null)u++;else if(s[p]===null)p--;else if(o[u]===a[h])l[h]=dt(s[u],n[h]),u++,h++;else if(o[p]===a[w])l[w]=dt(s[p],n[w]),p--,w--;else if(o[u]===a[w])l[w]=dt(s[u],n[w]),Tt(t,l[w+1],s[u]),u++,w--;else if(o[p]===a[h])l[h]=dt(s[p],n[h]),Tt(t,s[u],s[p]),p--,h++;else if(d===void 0&&(d=Mo(a,h,w),m=Mo(o,u,p)),d.has(o[u]))if(d.has(o[p])){const C=m.get(a[h]),k=C!==void 0?s[C]:null;if(k===null){const A=Tt(t,s[u]);dt(A,n[h]),l[h]=A}else l[h]=dt(k,n[h]),Tt(t,s[u],k),s[C]=null;h++}else Ge(s[p]),p--;else Ge(s[u]),u++;for(;h<=w;){const C=Tt(t,l[w+1]);dt(C,n[h]),l[h++]=C}for(;u<=p;){const C=s[u++];C!==null&&Ge(C)}return this.ut=a,Eo(t,l),W}}),Ro={};f(Ro,{compatibleControl:()=>Go,formatWidgetDuration:()=>Uo,isRecord:()=>M,isWidgetFileFormat:()=>Ch,localizedText:()=>Jo,matchesWidgetFileFormat:()=>Eh,parseWidgetDuration:()=>Vo,readWidgetOption:()=>Bh,validWidgetOptionValue:()=>Oh,widgetActionRows:()=>zh,widgetActionState:()=>kh,widgetConversionMethod:()=>Th,widgetDeclarations:()=>Sh,widgetOptionAttribute:()=>Ho,widgetOptionAttributeValue:()=>Dh,widgetOptionControls:()=>yh,widgetOptionDeclaration:()=>Zo,widgetOptionGroupState:()=>Ah,widgetOptionState:()=>Ko,widgetOptionType:()=>Wo,widgetOptionTypes:()=>Io,widgetOptionValue:()=>_t,widgetReferenceOption:()=>Fh,widgetTreeLeaves:()=>ue});var Io=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],yh=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],_h=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,xh=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function Ch(t){return typeof t=="string"&&(_h.test(t)||xh.test(t))}function Eh(t,e){const i=e.toLowerCase();return i.startsWith(".")?t.name.toLowerCase().endsWith(i):t.type.split(";",1)[0].trim().toLowerCase()===i}function Uo(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(9).split("."),r=Number(e),s=Math.floor(r/3600),n=Math.floor(r/60)%60,a=i.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:n}:${String(r%60).padStart(2,"0")}${a?`.${a}`:""}`}function Vo(t){const e=t.trim().split(":");if(e.length>3||!e.every((s,n)=>(n===e.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(s)))return;const i=e.map(Number);if(i.slice(1).some(s=>s>=60))return;const r=i.reduce((s,n)=>s*60+n,0);return Number.isFinite(r)?r:void 0}var M=t=>!!t&&typeof t=="object"&&!Array.isArray(t),wt=t=>typeof t=="number"&&Number.isFinite(t)?t:void 0,yt=t=>typeof t=="string"?t:void 0,P=(t,e)=>{if(typeof t=="string")return t;if(!M(t))return;const i=Object.entries(t).filter(r=>typeof r[1]=="string");return Jo(Object.fromEntries(i),e)},ti=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,e=>e.toUpperCase());function Wo(t){return t===Boolean?"boolean":t===Number?"number":t===Array?"array":t===Object?"object":t===String||t===void 0?"string":Io.includes(t)?t:"string"}function Ho(t,e){return e.attribute===!1?null:typeof e.attribute=="string"?e.attribute:t.toLowerCase()}function _t(t,e=0){return t==null||e>8?null:typeof t=="string"||typeof t=="boolean"?t:typeof t=="number"?Number.isFinite(t)?t:null:Array.isArray(t)?t.slice(0,1e3).map(i=>_t(i,e+1)):M(t)&&Object.getPrototypeOf(t)===Object.prototype||M(t)&&Object.getPrototypeOf(t)===null?Object.fromEntries(Object.entries(t).slice(0,1e3).map(([i,r])=>[i,_t(r,e+1)])):null}var qo=(t,e)=>({...t.hidden===!0?{hidden:!0}:{},...t.disabled===!0?{disabled:!0}:{},...P(t.disabledReason,e)?{disabledReason:P(t.disabledReason,e)}:{}});function Ah(t,e,i){const r=M(e)?e:{};return{name:t,label:P(r.label,i)??ti(t),...P(r.description,i)?{description:P(r.description,i)}:{},...r.collapsible===!0?{collapsible:!0}:{},...r.collapsed===!0?{collapsed:!0}:{},...r.advanced===!0?{advanced:!0}:{}}}var Go=(t,e,i)=>t==="boolean"?e==="checkbox"||e==="switch":t==="string"?e==="language":t==="number"?e==="input"||e==="range"||e==="duration":t==="select"?e==="select"||i===!0&&e==="tree"||!i&&(e==="radio"||e==="segmented"):!1;function $h(t,e){const i=new Set;let r=1e3;const s=(n,a=0)=>a>8?[]:n.slice(0,Math.max(0,r)).flatMap(o=>{if(r--<=0||!M(o))return[];const l=P(o.label,e)??yt(o.value)??"Group",d=P(o.description,e),m={label:l,...d?{description:d}:{}};if(Array.isArray(o.children)){const u=s(o.children,a+1);return u.length?[{...m,children:u}]:[]}return typeof o.value!="string"||i.has(o.value)?[]:(i.add(o.value),[{...m,value:o.value}])});return s(t)}function ue(t){return t.flatMap(e=>e.children?ue(e.children):typeof e.value=="string"?[{value:e.value,label:e.label,...e.description?{description:e.description}:{}}]:[])}function Ko(t,e,i,r){const s=M(e)?e:{},n=Wo(s.type),a=n==="select"&&s.multiple===!0&&s.control==="tree"?$h(Array.isArray(s.options)?s.options:[],r):void 0,o=a?ue(a):Array.isArray(s.options)?s.options.flatMap(d=>M(d)&&typeof d.value=="string"?[{value:d.value,label:P(d.label,r)??d.value,...P(d.description,r)?{description:P(d.description,r)}:{}}]:[]):void 0,l={...qo(s,r),name:t,type:n,label:P(s.label,r)??ti(t),attribute:Ho(t,s),value:_t(i),...n==="boolean"&&s.attribute!==!1&&s.inverted===!0?{inverted:!0}:{},description:P(s.description,r),placeholder:P(s.placeholder,r),multiline:s.multiline===!0||void 0,min:wt(s.min),max:wt(s.max),step:wt(s.step),pattern:yt(s.pattern),minlength:wt(s.minlength),maxlength:wt(s.maxlength),swatches:Array.isArray(s.swatches)?s.swatches.filter(d=>typeof d=="string"):void 0,media:n==="media"&&(s.media==="image"||s.media==="audio"||s.media==="video")?s.media:void 0,accept:n==="media"?yt(s.accept):void 0,multiple:s.multiple===!0||void 0,choices:o,tree:a,selector:n==="reference"?yt(s.selector):void 0,excludeSelf:n==="reference"&&typeof s.excludeSelf=="boolean"?s.excludeSelf:void 0,group:yt(s.group),control:Go(n,s.control,s.multiple)?s.control:void 0,unit:yt(s.unit),steps:n==="number"&&Array.isArray(s.steps)?[...new Set(s.steps.filter(d=>wt(d)!==void 0))].sort((d,m)=>d-m):void 0,readOnly:s.readOnly===!0||void 0};return Object.fromEntries(Object.entries(l).filter(([,d])=>d!==void 0))}function kh(t,e,i){const r=M(e)?e:{},s=P(r.description,i);return{name:t,label:P(r.label,i)??ti(t),...s?{description:s}:{},...qo(r,i),...typeof r.group=="string"?{group:r.group}:{},...typeof r.buttonGroup=="string"?{buttonGroup:r.buttonGroup}:{},...typeof r.icon=="string"?{icon:r.icon}:{},...r.intent==="default"||r.intent==="danger"?{intent:r.intent}:{},...P(r.confirm,i)?{confirm:P(r.confirm,i)}:{},...M(r.input)&&r.input.type==="file"?{input:{type:"file",...typeof r.input.accept=="string"?{accept:r.input.accept}:{},...r.input.multiple===!0?{multiple:!0}:{}}}:{}}}function Dh(t,e,i=!1,r=!1){return t==="boolean"?e===!r?"":null:e===null||e===""?null:t==="object"||t==="array"||t==="select"&&i?JSON.stringify(e):String(e)}function Jo(t,e){if(typeof t=="string")return t;if(!t)return;const i=e.toLowerCase(),r=Object.keys(t).find(a=>a.toLowerCase()===i),s=i.split("-")[0],n=Object.keys(t).find(a=>a.toLowerCase()===s);return r&&t[r]||n&&t[n]||t._}function Sh(t,e){const i=r=>{try{const s=t[r],n=M(s)?s:t.constructor[r];return M(n)?r==="convertFrom"||r==="convertTo"?n:oe(t,n)??{}:{}}catch{return{}}};return e==="options"?{...i("dynamicOptions"),...i(e)}:i(e)}function Zo(t,e,i){if(!M(i)||typeof i.attribute=="string"||i.attribute===!1)return i;let r;try{r=t.constructor.elementProperties}catch{return i}const s=r instanceof Map?r.get(e):void 0;return M(s)?typeof s.attribute=="string"||s.attribute===!1?{...i,attribute:s.attribute}:s.state===!0?{...i,attribute:!1}:i:i}function Bh(t,e,i,r){const s=Zo(t,e,i);let n=null;try{n=t[e]}catch{}const a=Ko(e,s,n,r);if(a.inverted&&a.attribute!==null)return{...a,value:!t.hasAttribute(a.attribute)};if(n!==void 0||a.attribute===null)return a;const o=t.getAttribute(a.attribute),l=a.type==="boolean"?o!==null:a.type==="number"&&o!==null?Number(o):o;return{...a,value:_t(l)}}function Oh(t,e,i){if(e===null||e==="")return!0;if(t.type==="boolean")return typeof e=="boolean";if(t.type==="number")return typeof e=="number"&&Number.isFinite(e)&&(t.control!=="duration"||e>=0)&&(t.min===void 0||e>=t.min)&&(t.max===void 0||e<=t.max)&&(!t.steps?.length||t.steps.includes(e))&&(t.control!=="duration"||!t.step||t.step<=0||Math.abs((e-(t.min??0))/t.step-Math.round((e-(t.min??0))/t.step))<1e-7);if(t.type==="reference")return typeof e=="string"&&!!t.choices?.some(r=>r.value===e);if(t.type==="select"){let r=null;if(t.control==="tree")try{r=i[t.name]}catch{return!1}const s=n=>typeof n=="string"&&(t.control==="tree"?!!t.choices?.some(a=>a.value===n)||Array.isArray(r)&&r.includes(n):!t.choices?.length||t.choices.some(a=>a.value===n));return t.multiple?Array.isArray(e)&&e.every(s):s(e)}return!0}function Fh(t,e,i,r,s=i){if(e.type!=="reference")return e;const n=new Map;s.querySelectorAll("[id]").forEach(a=>{a.id&&n.set(a.id,(n.get(a.id)??0)+1)});try{const a=Array.from(i.querySelectorAll(e.selector??"*")).flatMap(o=>{if(!r(o)||!o.id||n.get(o.id)!==1||e.excludeSelf!==!1&&o===t)return[];const l=o.getAttribute("aria-label")||o.getAttribute("title")||o.localName;return[{value:o.id,label:`${l} #${o.id}`}]});return{...e,choices:a,...typeof e.value=="string"&&e.value&&!a.some(o=>o.value===e.value)?{referenceMissing:!0}:{}}}catch{return{...e,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function zh(t){const e=[];for(const i of t){const r=e.at(-1);i.buttonGroup&&r?.[0].buttonGroup===i.buttonGroup?r.push(i):e.push([i])}return e}function Th(t,e){try{const i=typeof e=="string"?t[e]:e;return typeof i=="function"?i:void 0}catch{return}}var jh=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],Ph=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),Xo=t=>t.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function Yo(t){try{return new Intl.Locale(t).language}catch{return""}}function Nh(t){const e=new Intl.DisplayNames([t],{type:"language",fallback:"none"});return e.resolvedOptions().locale.split("-")[0]===t.split("-")[0]?e.of(t):void 0}var de=[...jh].sort((t,e)=>t.name.localeCompare(e.name,"en",{sensitivity:"base"})).map(({code:t,name:e})=>{const i=Nh(t),r=i&&Xo(i)!==Xo(e)&&!t.startsWith("en-")?`${e} (${i})`:e;return{value:t,label:r,description:t}}),Lh=new Map(de.map(t=>[t.value,Yo(t.value)]));function Mh(t=globalThis.navigator?.languages??[]){const e=new Set(t.map(Yo)),i=[],r=[];for(const s of de)(e.has(Lh.get(s.value))?i:r).push(s);return!i.length||!r.length?de:[...i,{...r[0],dividerBefore:!0},...r.slice(1)]}function Rh(t){const e=de.find(i=>i.value.toLowerCase()===t.toLowerCase());if(e)return e.label;try{return Ph.of(t)??t}catch{return t}}var Ih=globalThis.HTMLElement??class{},Uh=class gu extends Ih{static observedAttributes=["label","value","placeholder","disabled"];#t;#e;#i;#n=new Map;constructor(){super();const e=this.attachShadow({mode:"open",delegatesFocus:!0}),i=this.ownerDocument,r=i.createElement("style");r.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#t=i.createElement("select"),this.#t.setAttribute("part","control"),this.#e=i.createElement("option"),this.#e.value="",this.#i=i.createElement("option"),this.#t.append(this.#e);for(const{value:s,label:n}of Mh(i.defaultView?.navigator.languages)){const a=i.createElement("option");a.value=s,a.textContent=n,this.#n.set(s.toLowerCase(),s),this.#t.append(a)}this.#t.addEventListener("change",s=>{s.stopPropagation(),!this.disabled&&(this.value=this.#t.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),e.append(r,this.#t)}get label(){return this.getAttribute("label")??"Language"}set label(e){this.setAttribute("label",e)}get value(){return this.getAttribute("value")??""}set value(e){e?this.setAttribute("value",e):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(e){e===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",e)}connectedCallback(){for(const e of gu.observedAttributes){if(!Object.hasOwn(this,e))continue;const i=Reflect.get(this,e);Reflect.deleteProperty(this,e),Reflect.set(this,e,i)}this.#t.setAttribute("aria-label",this.label),this.#t.disabled=this.disabled,this.#e.textContent=this.placeholder,this.#o()}attributeChangedCallback(e,i,r){i!==r&&(e==="value"?this.#o():e==="label"?this.#t.setAttribute("aria-label",this.label):e==="disabled"?this.#t.disabled=this.disabled:e==="placeholder"&&(this.#e.textContent=this.placeholder))}#o(){const e=this.value,i=this.#n.get(e.toLowerCase());e&&!i?(this.#i.value=e,this.#i.textContent=Rh(e),this.#e.after(this.#i)):this.#i.remove(),this.#t.value=i??e}};function Vh(){const t=globalThis.customElements;t&&!t.get("ww-language-picker")&&t.define("ww-language-picker",Uh)}var Qo=L`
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

`;function Wh(t,e){if(t.type==="boolean")return e.checked;if(t.type==="select"&&t.multiple)return Array.from(e.selectedOptions,i=>i.value);if(t.type==="number"){if(!e.value.trim())return null;if(t.control!=="duration")return Number(e.value);const i=Vo(e.value),r=t.step&&t.step>0?(i-(t.min??0))/t.step:0;if(i===void 0||t.min!==void 0&&i<t.min||t.max!==void 0&&i>t.max||Math.abs(r-Math.round(r))>1e-7){e.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),e.reportValidity();return}return i}if(t.type==="object"||t.type==="array"){if(!e.value.trim())return null;try{return _t(JSON.parse(e.value))}catch{e.setCustomValidity("Enter valid JSON"),e.reportValidity();return}}return e.value}function tl(t,e,i="",r){if(t.hidden)return y;const s=!!(t.disabled||t.readOnly),n=p=>{s||e(t.name,p)},a=p=>{if(s)return;const h=p.currentTarget;if("setCustomValidity"in h&&h.setCustomValidity(""),"checkValidity"in h&&!h.checkValidity()){h.reportValidity();return}const w=Wh(t,h);w!==void 0&&n(w)},o=b`${t.description?b`<span class="develop-field-help">${t.description}</span>`:y}
    ${t.disabledReason&&s?b`<span class="develop-field-help">${t.disabledReason}</span>`:y}`,l=t.unit?b`<span class="widget-option-unit">${t.unit}</span>`:y,d=r?.label??b`<span class="develop-field-label" id=${`widget-${i}${t.name}`}>${t.label}</span>`;if(t.type==="boolean")return b`
    <label class="develop-field widget-option-checkbox" title=${t.disabledReason??t.description??""}>
      <input type="checkbox" class=${t.control==="switch"?"editor-switch":y} role=${t.control==="switch"?"switch":y}
        .checked=${t.value===!0} ?disabled=${s} @change=${a} />
      <span class="develop-field-label">${t.label}</span>${l}
    </label>${o}
  `;const m=t.value===null?"":typeof t.value=="object"?JSON.stringify(t.value,void 0,2):String(t.value);if(t.type==="select"&&t.control==="tree"){const p=new Set(Array.isArray(t.value)?t.value.filter(k=>typeof k=="string"):[]),h=(k,A)=>{const S=new Set(p);for(const R of k)A?S.add(R):S.delete(R);n([...S])},w=(k,A,S)=>{const R=ue(k).map(G=>G.value),T=R.filter(G=>p.has(G)).length;return b`<label><input type="checkbox" data-tree-group=${S??y} ?data-tree-select-all=${S===void 0}
        .checked=${R.length>0&&T===R.length} .indeterminate=${T>0&&T<R.length}
        ?disabled=${s||!R.length} @click=${G=>G.stopPropagation()}
        @change=${G=>h(R,G.currentTarget.checked)} />${A}</label>`},C=k=>b`<ul>${k.map(A=>b`<li>
      ${A.children?b`<details><summary>${w(A.children,A.label,A.label)}</summary>
        ${C(A.children)}</details>`:b`<label title=${A.description??""}>
        <input type="checkbox" data-value=${A.value} .checked=${p.has(A.value)} ?disabled=${s}
          @change=${S=>h([A.value],S.currentTarget.checked)} />${A.label}</label>`}
    </li>`)}</ul>`;return b`<div class="develop-field widget-option-field">${d}
      <div class="widget-option-tree" role="group" aria-label=${t.label}>
        ${w(t.tree??[],"Select all")}${C(t.tree??[])}
      </div>${o}</div>`}if(t.type==="select"&&(t.control==="radio"||t.control==="segmented")){const p=`widget-${i}${t.name}`;return b`<div class="develop-field widget-option-field">
      ${d}
      <div class=${t.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${t.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,t.choices?.length??1))}`:y}
        role="group" aria-labelledby=${p}>
        ${(t.choices??[]).map(h=>t.control==="radio"?b`
          <label><input type="radio" name=${p} value=${h.value} .checked=${t.value===h.value}
            ?disabled=${s} @change=${()=>n(h.value)} />${h.label}</label>`:b`
          <button type="button" aria-pressed=${t.value===h.value} title=${h.description??h.label}
            ?disabled=${s} @click=${()=>n(h.value)}>${h.label}</button>`)}
      </div>${l}${o}
    </div>`}let u;if(t.type==="number"&&t.control==="duration")u=b`<input type="text" data-duration aria-label=${t.label} inputmode="decimal" .value=${typeof t.value=="number"?Uo(t.value):""}
      placeholder=${t.placeholder??"m:ss"} min=${t.min??0} max=${t.max??y} step=${t.step??y}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a} />`;else if(t.type==="reference"||t.type==="select"){const p=t.choices??[],h=!!(m&&!p.some(w=>w.value===m));u=r?b`<style-combobox .label=${t.label} .editable=${!1} .disabled=${s}
      .multiple=${!!t.multiple} .values=${Array.isArray(t.value)?t.value.map(String):[]}
      .value=${m} .placeholder=${t.placeholder??"Default"}
      .options=${[...t.multiple?[]:[{value:"",label:"Default"}],...!t.multiple&&h?[{value:m,label:t.type==="reference"?`Missing reference: #${m}`:m,disabled:t.type==="reference"}]:[],...p]}
      @combobox-change=${w=>{if(w.stopPropagation(),t.type==="reference"&&w.detail.value&&!p.some(k=>k.value===w.detail.value))return;const C=w.detail.values??[];t.multiple?n(p.length?C.filter(k=>p.some(A=>A.value===k)):C):n(w.detail.value||null)}}></style-combobox>`:b`<select aria-label=${t.label} ?multiple=${t.multiple} ?disabled=${s} @change=${a}>
      ${t.multiple?y:b`<option value="" .selected=${!m}>${t.placeholder??"Default"}</option>`}
      ${!t.multiple&&h?b`<option .value=${m} .selected=${!0} ?disabled=${t.type==="reference"}>${t.type==="reference"?`Missing reference: #${m}`:m}</option>`:y}
      ${p.map(w=>b`<option .value=${w.value}
        .selected=${Array.isArray(t.value)?t.value.includes(w.value):w.value===m}>${w.label}</option>`)}
    </select>`}else if(t.type==="number"&&t.control==="range"){const p=[...new Set(t.steps??[])].sort((C,k)=>C-k).filter(C=>(t.min===void 0||C>=t.min)&&(t.max===void 0||C<=t.max)),h=p.length>0,w=typeof t.value=="number"?t.value:t.min??p[0]??0;u=b`<input type="range" aria-label=${t.label} min=${h?0:t.min??0} max=${h?p.length-1:t.max??100}
      step=${h?1:t.step??1} .value=${String(h?Math.max(0,p.indexOf(w)):w)}
      aria-valuetext=${`${m}${t.unit?` ${t.unit}`:""}`} ?disabled=${s}
      @input=${C=>{const k=C.currentTarget;n(h?p[Number(k.value)]:Number(k.value))}} /><output>${m}</output>`}else if(r&&t.type==="number"&&t.control!=="input"){const p=t.steps?.length?t.steps:[t.min??0,(t.min??0)+(t.step??1),t.max??(t.min??0)+10*(t.step??1)],h=[...new Set(p)].filter(w=>(t.min===void 0||w>=t.min)&&(t.max===void 0||w<=t.max));u=b`<style-combobox .showValue=${!0} .label=${`${t.label}${t.unit?` (${t.unit})`:""}`} .value=${m}
      .unit=${t.unit??""} .disabled=${s} .placeholder=${t.placeholder??"Default"}
      .options=${h.map((w,C)=>({value:String(w),label:t.steps?.length?"Value":["Low","Medium","High"][C]}))}
      @combobox-change=${w=>{w.stopPropagation();const C=w.detail.value.trim(),k=Number(C),A=document.createElement("input");if(A.type="number",A.required=!0,t.min!==void 0&&(A.min=String(t.min)),t.max!==void 0&&(A.max=String(t.max)),A.step=t.step===void 0?"any":String(t.step),A.value=C,!C||Number.isFinite(k)&&A.checkValidity()&&(!t.steps?.length||t.steps.includes(k)))n(C?k:null);else{const S=w.currentTarget;S.value=m,S.close(!0)}}}></style-combobox>`}else t.type==="color"?u=r?b`<ribbon-combobox variant="color" .name=${`widget-${i}${t.name}`} .label=${t.label}
      .value=${r.safeColor(m)} .swatches=${t.swatches??[]} .disabled=${s}
      @ribbon-combobox-change=${p=>{p.stopPropagation(),n(p.detail.value||null)}}></ribbon-combobox>`:b`<input type="color" aria-label=${t.label} .value=${m}
      ?disabled=${s} @change=${a} />
      ${t.swatches?.length?b`<select aria-label=${`${t.label} presets`} ?disabled=${s} @change=${a}>
        <option value="" .selected=${!t.swatches.includes(m)}>Custom</option>
        ${t.swatches.map(p=>b`<option .value=${p} .selected=${p===m}>${p}</option>`)}
      </select>`:y}`:t.type==="media"?u=b`<div class="widget-option-media">
      <input type="url" aria-label=${t.label} .value=${m} placeholder=${t.placeholder??"https://\u2026"}
        ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a} />
      <button type="button" class="widget-option-media-pick" ?disabled=${s}
        @click=${async p=>{const h=p.currentTarget,w=r?.pickMedia?await r.pickMedia(t):await ko(h,{media:t.media,accept:t.accept});w!==null&&!s&&n(w)}}>Choose…</button>
      ${m&&!s?b`<button type="button" class="widget-option-media-clear" @click=${()=>n(null)}>Clear</button>`:y}
    </div>`:t.type==="object"||t.type==="array"?u=b`<textarea data-json aria-label=${t.label} spellcheck="false" .value=${m} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a}></textarea>`:t.type==="string"&&t.control==="language"?(Vh(),u=b`<ww-language-picker .label=${t.label} .value=${m} .placeholder=${t.placeholder} .disabled=${s}
      @change=${p=>n(p.currentTarget.value||null)}></ww-language-picker>`):t.type==="string"&&t.multiline?u=b`<textarea aria-label=${t.label} .value=${m} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      minlength=${t.minlength??y} maxlength=${t.maxlength??y} @change=${a}></textarea>`:u=b`<input type=${t.type==="string"?"text":t.type} aria-label=${t.label} .value=${m} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      min=${t.min??y} max=${t.max??y} step=${t.step??(!r&&t.type==="number"?"any":y)}
      pattern=${t.pattern??y} minlength=${t.minlength??y} maxlength=${t.maxlength??y}
      @change=${a} />`;return b`<div class="develop-field widget-option-field">${d}
    <span class="widget-option-value">${u}${r&&t.type==="number"&&!t.control?y:l}</span>${o}</div>`}function el(t,e,i,r,s){const n=t.filter(d=>!d.hidden),a=e.filter(d=>!d.hidden);if(!n.length&&!a.length)return y;const o=d=>b`
    ${n.filter(m=>(m.group||void 0)===d).map(r)}
    ${s(a.filter(m=>(m.group||void 0)===d))}`,l=[...i];for(const d of[...n,...a])d.group&&!l.some(m=>m.name===d.group)&&l.push({name:d.group,label:d.group});return b`<div class="widget-options">${o()}
    ${Qe(l.filter(d=>[...n,...a].some(m=>m.group===d.name)),d=>d.name,d=>b`
      <section class="widget-option-group" data-group=${d.name}>
        ${d.collapsible||d.advanced?b`<details .open=${!d.collapsed&&!d.advanced}>
          <summary>${d.label}</summary>
          ${d.description?b`<p class="develop-field-help">${d.description}</p>`:y}
          <div class="widget-option-group-fields">${o(d.name)}</div>
        </details>`:b`<strong>${d.label}</strong>
          ${d.description?b`<p class="develop-field-help">${d.description}</p>`:y}
          <div class="widget-option-group-fields">${o(d.name)}</div>`}
      </section>`)}
  </div>`}var il=Object.defineProperty,Hh=Object.getOwnPropertyDescriptor,qh=Object.getOwnPropertyNames,Gh=Object.prototype.hasOwnProperty,Kh=(t,e)=>{for(var i in e)il(t,i,{get:e[i],enumerable:!0})},rl=(t,e,i,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of qh(e))!Gh.call(t,s)&&s!==i&&il(t,s,{get:()=>e[s],enumerable:!(r=Hh(e,s))||r.enumerable});return t},sl=(t,e,i)=>(rl(t,e,"default"),i&&rl(i,e,"default")),nl={};Kh(nl,{BrowserWidgetResultStorage:()=>ol,HttpWidgetResultStorage:()=>ul,LitElementWw:()=>vl,WidgetDrawer:()=>Xh,WidgetResultConflict:()=>xt,effectAccepts:()=>gh,hasShape:()=>vh,isBoolean:()=>Do,isDataBlockType:()=>Xe,isNumber:()=>ne,isSeries:()=>So,isString:()=>ae,isTable:()=>Bo,renderWidgetOptionField:()=>tl,renderWidgetOptions:()=>el,requestMedia:()=>ko,resolveDeclarations:()=>oe,widgetOptionControlStyles:()=>Qo,widgetResultEndpoint:()=>ei});var B={};sl(B,Ro);var xt=class extends Error{constructor(){super("A newer result is already saved.")}};function ce(t){return t==="application/json"||t==="application/xml"}function al(t){if(t.type==="application/json")t.text.trim()&&JSON.parse(t.text);else{if(/<\/script[\s/>]/i.test(t.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(t.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var ol=class{constructor(t,e){this.storage=t,this.key=e}async load(t){t.throwIfAborted();const e=this.storage.getItem(this.key);if(e===null)return null;const i=JSON.parse(e);if(!ce(i?.type)||typeof i.text!="string")throw new Error("The browser result is invalid.");return{type:i.type,text:i.text,revision:e}}async save(t,e,i){if(i.throwIfAborted(),this.storage.getItem(this.key)!==e)throw new xt;const r=JSON.stringify(t);return this.storage.setItem(this.key,r),r}};function ei(t,e){const i=new URL(t,e);if(!["http:","https:"].includes(i.protocol)||i.username||i.password||i.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return i}function ll(t){const e=t.headers.get("ETag");return e&&/^"[!#-~\u0080-\u00ff]*"$/.test(e)?e:null}var ul=class{constructor(t,e=globalThis.fetch.bind(globalThis)){this.request=e,this.endpoint=ei(t.href,t.href)}endpoint;fetch(t,e){return this.request(this.endpoint.href,{...t,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([e,AbortSignal.timeout(15e3)])})}async load(t){const e=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},t);if(e.status===404)return null;if(e.status!==200)throw new Error(`Could not load the remote result (HTTP ${e.status}).`);const i=e.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!ce(i))throw new Error("The endpoint must return a JSON or XML result.");const r=ll(e);if(!r)throw new Error("The endpoint must return a strong ETag.");return{type:i,text:await e.text(),revision:r}}async save(t,e,i){const r=await this.fetch({method:"PUT",headers:{"Content-Type":t.type,...e===null?{"If-None-Match":"*"}:{"If-Match":e}},body:t.text},i);if(r.status===412)throw new xt;if(![200,201,204].includes(r.status))throw new Error(`Could not save the remote result (HTTP ${r.status}).`);const s=ll(r);if(s)return s;const n=await this.load(i);if(n?.type===t.type&&n.text===t.text)return n.revision;throw new xt}};function Jh(t){const e=[];for(let n=t;n;){const a=n.getRootNode();if(n.id&&Array.from(a.querySelectorAll("[id]")).filter(o=>o.id===n.id).length===1)e.unshift(`#${n.id}`);else{const o=n.parentNode?.children;e.unshift(`${n.localName}:${o?Array.from(o).indexOf(n):0}`)}n.parentElement&&!e[0].startsWith("#")?n=n.parentElement:n="host"in a?a.host:null}const{origin:i,pathname:r,search:s}=new URL(t.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([i,r,s,e])}`}function dl(t){return Array.from(t.children).find(e=>e.localName==="script"&&e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.getAttribute("slot")==="data"&&ce(e.getAttribute("type"))&&!e.hasAttribute("src"))}var Zh=class{constructor(t,e,i,r,s){this.block=t,this.type=e,this.defaults=i,this.storage=r,this.update=s,this.widget=t.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=t.textContent??"",t.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&dl(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=t=>{t.target!==this.block||t.defaultPrevented||(t.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(t,e={}){this.block.dispatchEvent(new CustomEvent(t,{bubbles:!0,detail:{mode:"local",...e}}))}report(t,e){this.status={state:t,message:e},this.update(this.status),t==="loading"&&this.notify("datapending"),(t==="saving"||t==="saved"||t==="error"||t==="conflict")&&this.notify("datapersistence",{state:t==="saving"?"pending":t==="saved"?"saved":"error",message:e})}fail(t){if(this.controller.signal.aborted)return;const e=t instanceof Error?t.message:String(t);this.ready||this.notify("dataerror",{message:e}),this.report(t instanceof xt?"conflict":"error",e)}async load(){const t=this.controller.signal;this.report("loading");try{const e=await this.storage.load(t);if(t.aborted||!this.current)return;if(e&&e.type!==this.type)throw new Error("The saved result uses a different format.");e&&al(e),this.revision=e?.revision??null;const i=e?.text??this.defaults;this.saved=this.type==="application/json"?i.replace(/</g,"\\u003c"):i;const r=this.block.textContent!==this.loadBase;!r&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),e&&r&&this.dirty?this.fail(new xt):(this.report(e?"saved":"ready"),this.flush())}catch(e){this.fail(e)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const t=this.block.textContent??"";t!==this.observed&&(this.observed=t,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const t=this.controller.signal;this.saving=!0;try{for(;!t.aborted&&this.current&&this.dirty;){const e={type:this.type,text:this.block.textContent??""};al(e),this.report("saving");const i=await this.storage.save(e,this.revision,t);if(t.aborted||!this.current)return;this.revision=i,this.saved=e.text}!t.aborted&&this.status.state==="saving"&&this.report("saved")}catch(e){this.fail(e)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},cl=new WeakMap,hl={kind:"browser"},Xh=class extends ut{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[Qo,L`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(t){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(e=>{const i=this.target;e.some(({target:r})=>r===i||r.parentNode===i||this.binding?.block.contains(r))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),t.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=t=>{t.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(t=this.target){return!!t&&t===this.target&&this.isConnected&&t.isConnected&&t.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const t=this.ownerDocument.defaultView?.localStorage;if(!t)throw new Error("Browser storage is unavailable.");return t}endpoint(t){if(!t.trim())throw new Error("Enter a storage endpoint.");return ei(t.trim(),this.ownerDocument.baseURI).href}sync(){const t=this.target;if(!this.active(t)){this.setting!==void 0&&this.reset();return}const e=t.getAttribute("standalone").trim(),i=t.id;if(e!==this.setting||i!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=e,this.identity=i,this.key=Jh(t);let n=null;try{n=this.browserStorage().getItem(this.preferenceKey)}catch{}const a=n??e;this.draftKind=a?"http":"browser",this.draftUrl=a||e;try{this.destination=a?{kind:"http",url:this.endpoint(a)}:hl,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const r=dl(t),s=r?.type;if(this.binding&&(this.binding.block!==r||this.binding.type!==s)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!r||!ce(s)){this.defaults=void 0;return}if(this.defaults?.block!==r||this.defaults.type!==s){const n=cl.get(r),a=n?.type===s?n:{type:s,text:r.textContent??""};cl.set(r,a),this.defaults={block:r,...a}}!this.binding&&this.destination&&!this.status&&this.bind(r,s),this.binding?.changed()}bind(t,e){if(!(!this.destination||!this.defaults||!this.key))try{const i=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new ol(this.browserStorage(),this.key):new ul(new URL(this.destination.url)));this.binding=new Zh(t,e,this.defaults.text,i,r=>{this.status=r,this.requestUpdate()})}catch(i){this.status={state:"error",message:this.message(i)},t.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=t=>{t.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(hl)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=t=>{t.preventDefault();const e=t.currentTarget.querySelector("#storage-url");if(!e)return;let i;try{i=this.endpoint(e.value)}catch(r){e.setCustomValidity(this.message(r)),e.reportValidity();return}this.switchStorage({kind:"http",url:i})&&(this.draftUrl=i),this.requestUpdate()};switchStorage(t){if(this.status?.state==="saving")return!1;if(t.kind===this.destination?.kind&&(t.kind==="browser"||this.destination.kind==="http"&&this.destination.url===t.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=t;try{this.browserStorage().setItem(this.preferenceKey,t.kind==="http"?t.url:"")}catch{}return this.sync(),!0}message(t){const e=t instanceof Error?t.message:String(t??"");return e.trim()?e:"The action could not be completed."}confirm(t){return this.ownerDocument.defaultView?.confirm?.(t)===!0}locale(t){return t.closest("[lang]")?.getAttribute("lang")??t.ownerDocument.documentElement.lang??"en"}option(t,e,i){const r=(0,B.readWidgetOption)(t,e,i,this.locale(t));return(0,B.widgetReferenceOption)(t,r,t.getRootNode(),s=>s.namespaceURI==="http://www.w3.org/1999/xhtml"&&s.localName.includes("-")&&s.matches(":defined"))}setOption=(t,e)=>{const i=this.target;if(!this.active(i))return;const r=(0,B.widgetDeclarations)(i,"options");if(!Object.hasOwn(r,t))return;const s=this.option(i,t,r[t]);if(s.hidden||s.disabled||s.readOnly||!(0,B.validWidgetOptionValue)(s,e,i)){this.requestUpdate();return}try{if(s.attribute===null)i[t]=e;else{const n=s.attribute.toLowerCase();if(n.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(n))throw new TypeError(`The ${n} attribute cannot be set as an option.`);const a=(0,B.widgetOptionAttributeValue)(s.type,e,s.multiple,s.inverted);if(a===null)i.removeAttribute(s.attribute);else{const o=a.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(n)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(o))throw new TypeError("The option contains an unsafe URL.");i.setAttribute(s.attribute,a)}}this.actionError=void 0}catch(n){this.actionError={name:"",message:this.message(n)}}this.requestUpdate()};action(t,e){const i=(0,B.widgetDeclarations)(t,"actions"),r=Object.hasOwn(i,e)?(0,B.widgetConversionMethod)(t,e):void 0;return r?{method:r,state:(0,B.widgetActionState)(e,i[e],this.locale(t))}:void 0}async run(t,e){if(this.running)return;const i=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await e()}catch(r){this.running===i&&(this.actionError={name:t,message:this.message(r)})}finally{this.running===i&&(this.running=void 0,this.requestUpdate())}}invoke=t=>{const e=this.target;if(!this.active(e)||this.running||this.fileSelection)return;const i=this.action(e,t);if(!i||i.state.hidden||i.state.disabled||i.state.confirm&&!this.confirm(i.state.confirm))return;const r=async s=>{const n=this.action(e,t);!this.active(e)||n?.method!==i.method||n.state.hidden||n.state.disabled||n.state.confirm!==i.state.confirm||JSON.stringify(n.state.input)!==JSON.stringify(i.state.input)||s&&!n.state.input?.multiple&&s.length!==1||await this.run(t,async()=>{s?await i.method.call(e,s):await i.method.call(e)})};i.state.input?this.pick({accept:i.state.input.accept??"",multiple:i.state.input.multiple,select:r}):r()};pick(t){const e=this.renderRoot.querySelector("input[type=file]");e.accept=t.accept,e.multiple=t.multiple===!0,e.value="",this.fileSelection=t;try{e.click()}catch(i){this.fileSelection=void 0,this.actionError={name:"",message:this.message(i)}}this.requestUpdate()}filePicked=t=>{const e=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!e||t.type==="cancel")return;const i=Array.from(t.currentTarget.files??[]);i.length&&e.select(i)};formats(t,e){return Object.entries((0,B.widgetDeclarations)(t,e)).filter(([i,r])=>(0,B.isWidgetFileFormat)(i)&&(0,B.widgetConversionMethod)(t,r)).map(([i])=>i)}convert(t,e,i){if(!this.active(t)||this.running||this.fileSelection)return;const r=()=>{const a=(0,B.widgetDeclarations)(t,e);return Object.hasOwn(a,i)?(0,B.widgetConversionMethod)(t,a[i]):void 0},s=r();if(!s)return;const n=async a=>this.run(`${e}:${i}`,async()=>{if(!this.active(t)||r()!==s)return;const o=a?.[0];if(e==="convertFrom"&&(!o||!(0,B.matchesWidgetFileFormat)(o,i)))throw new TypeError(`Choose a ${i} file to import.`);const l=o?t.outerHTML:null,d=await(o?s.call(t,o):s.call(t));if(!(!this.active(t)||r()!==s)){if(d===null||d===!1){if(o)throw new Error("The file could not be imported into the selected widget.");return}if(l!==null&&l!==t.outerHTML)throw new Error("The widget changed before the file could be imported.");if(o){if(typeof d!="function")throw new TypeError("A file importer must return a function that applies the imported content.");d.call(t)}else{const m=t.ownerDocument.defaultView;if(!(d instanceof m.File)||!d.name||!(0,B.matchesWidgetFileFormat)(d,i))throw new TypeError(`The widget must return a ${i} file.`);const u=m.URL.createObjectURL(d),p=t.ownerDocument.createElement("a");p.href=u,p.download=d.name,p.click(),m.setTimeout(()=>m.URL.revokeObjectURL(u),1e3)}}});e==="convertFrom"?this.pick({accept:i,select:n}):n()}renderActions(t){const e=i=>b`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${i.intent??y}
        ?disabled=${i.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(i.name)}>${i.label}</button>
      ${i.description?b`<span class="develop-field-help">${i.description}</span>`:y}
      ${i.disabled&&i.disabledReason?b`<span class="develop-field-help">${i.disabledReason}</span>`:y}
      ${this.actionError?.name===i.name?b`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:y}
    </div>`;return b`<div class="widget-actions">${(0,B.widgetActionRows)(t).map(i=>i.length===1?e(i[0]):b`<div class="choice-group widget-action-group" role="group">${i.map(e)}</div>`)}</div>`}renderConversions(t){const e=this.formats(t,"convertFrom"),i=this.formats(t,"convertTo");if(!e.length&&!i.length)return y;const r=(s,n,a)=>s.map(o=>b`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(t,n,o)}>${a} ${o}</button>
    `);return b`<div class="conversion-group" role="group" aria-label="Import and export">
      ${r(e,"convertFrom","Import")}${r(i,"convertTo","Export")}
    </div>`}renderStorage(){const t=this.status?.state==="saving";return b`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${rt(this.draftKind)} ?disabled=${t} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?b`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${rt(this.draftUrl)} @input=${e=>{const i=e.currentTarget;i.setCustomValidity(""),this.draftUrl=i.value}}>
        <button type="submit" ?disabled=${t}>Apply</button>
      </div>`:y}
    </form>`}render(){const t=this.target;if(!this.active(t))return y;const e=Object.entries((0,B.widgetDeclarations)(t,"options")).map(([a,o])=>this.option(t,a,o)),i=Object.keys((0,B.widgetDeclarations)(t,"actions")).flatMap(a=>{const o=this.action(t,a);return o?[o.state]:[]}),r=Object.entries((0,B.widgetDeclarations)(t,"optionGroups")).map(([a,o])=>(0,B.widgetOptionGroupState)(a,o,this.locale(t))),s=el(e,i,r,a=>tl(a,this.setOption),a=>this.renderActions(a)),n=this.renderConversions(t);return s===y&&n===y&&!this.defaults?y:b`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${s}${n}
        ${this.running?b`<span role="status">Working…</span>`:y}
        ${this.actionError&&!i.some(a=>a.name===this.actionError?.name)?b`<p class="error" role="alert">${this.actionError.message}</p>`:y}
        ${this.defaults?this.renderStorage():y}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};sl(nl,B);var pl=new WeakMap,fl=new WeakMap;function Yh(t){const e=t.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(e?.hostname??""))return;const i=t.constructor;let r=fl.get(i);r||fl.set(i,r=new Set);const s=t,n=a=>{if(!a||typeof a!="object")return!1;const o=Object.getPrototypeOf(a);return o===Object.prototype||o===null};for(const a of["permissions","options","actions","data","localize"]){if(r.has(a))continue;let o;try{const l=s[a];o=a==="data"?!Object.hasOwn(t,a):l===void 0||(a==="localize"?typeof l?.getLocale=="function"&&typeof l?.setLocale=="function":n(l)&&Object.values(l).every(n))}catch{o=!1}o||(r.add(a),console.warn(`<${t.localName}> uses "${a}" for a value that conflicts with the WebWriter widget API.`))}}var vl=class extends sh(ut){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const t=this.constructor;for(const e of["options","actions","permissions","optionGroups"])e in this||!Po(t[e])||Object.defineProperty(this,e,{configurable:!0,get:()=>oe(this,t[e]),set:i=>Object.defineProperty(this,e,{value:i,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const t=this.constructor;let e=pl.get(t);if(!e){e=new CustomElementRegistry;for(const[i,r]of Object.entries(t.scopedElements))e.define(i,r);pl.set(t,e)}return e}createRenderRoot(){const t=this.constructor,e=this.registry,i=this.shadowRoot??this.attachShadow({...t.shadowRootOptions,customElementRegistry:e});Ga(i,t.elementStyles),this.renderOptions.renderBefore??=i.firstChild;const r=i.customElementRegistry;return this.renderOptions.creationScope={importNode:(s,n)=>this.ownerDocument.importNode(s,{customElementRegistry:r,selfOnly:!n})},i}get editable(){return this.isContentEditable}get standalone(){return this.#t.standalone}set standalone(t){this.#t.standalone=t}get lang(){return Ye(this)}set lang(t){t==null?this.removeAttribute("lang"):this.setAttribute("lang",t)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...Lo])]}attributeChangedCallback(t,e,i){super.attributeChangedCallback(t,e,i),Lo.includes(t)&&this.#t.attributeChanged(t,e,i)}#t=new wh(this,{language:()=>this.lang,editable:()=>this.editable,update:(t,e)=>{if(this.requestUpdate(t,e),t==="lang"&&this.isConnected&&this.localize){const i=r=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:r}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),i)}catch(r){i(r)}}},dataPending:t=>this.dataPending(t),dataChanged:(t,e)=>this.dataChanged(t,e),dataError:(t,e)=>this.dataError(t,e)});get widgetRuntime(){return this.#t}languageChanged(){this.#t.contextChanged()}get data(){return this.#t.data}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#t.dataType}get dataReady(){return this.#t.dataReady}dataPending(t){}dataChanged(t,e){}dataError(t,e){}setData(t,e,i={}){this.#t.setData(t,e,i)}#e=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),Yh(this),this.renderRoot.addEventListener("slotchange",this.#e),this.#t.connect()}disconnectedCallback(){this.#t.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#e),super.disconnectedCallback()}},Qh=["permissions","options","actions","data","localize"];function gl(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var ml=new WeakMap;function ct(t,e,i){if(!gl())return;const r=ml.get(t)??ml.set(t,new Set).get(t);r.has(e)||(r.add(e),console.warn(i))}function t0(t,e){if(gl())for(const i of Qh){let r;try{r=t[i]}catch{continue}r===e&&ct(t.constructor,`member:${i}`,`<${t.localName}>: the public member "${i}" holds a module controller. The editor reads "${i}" as a declaration, so store the controller in a private field (#${i}).`)}}function e0(t,e,i){const r=new AbortController,s=new AbortController,n=new MutationObserver(()=>o()),a=()=>{n.disconnect(),s.abort()},o=()=>s.signal.aborted?!r.signal.aborted:e()?!0:(a(),r.abort(),!1);if(i?.aborted)a();else{for(let l=t;l;){n.observe(l,{attributes:!0});const d=l.getRootNode();l=d instanceof ShadowRoot?d.host:null}i?.addEventListener("abort",a,{once:!0,signal:s.signal}),o()}return{signal:r.signal,check:o}}var bl=class{constructor(t,e={}){this.host=t,this.#t=e.root??(()=>t.shadowRoot)}#t;#e=null;#i=new Set;#n=new Set;get root(){const t=this.#t();if(!t)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return t}get connected(){return this.#e!==null}connect(){this.#e||(this.#e=new AbortController,t0(this.host,this),this.onConnect())}disconnect(){const t=this.#e;t&&(this.#e=null,t.abort())}refresh(){if(this.#e){for(const t of[...this.#n])t.check();this.onRefresh()}}subscribe(t){return this.#i.add(t),()=>this.#i.delete(t)}onConnect(){}onRefresh(){}get signal(){if(!this.#e)throw new Error(`${this.constructor.name} is not connected`);return this.#e.signal}listen(t,e,i,r={}){t.addEventListener(e,i,{...r,signal:this.signal})}cleanup(t){this.signal.addEventListener("abort",t,{once:!0})}notify(){for(const t of[...this.#i])t()}whileAllowed(t,e){const i=e?AbortSignal.any([e,this.signal]):this.signal,r=e0(this.host,t,i);if(!i.aborted&&!r.signal.aborted){this.#n.add(r);const s=()=>this.#n.delete(r);i.addEventListener("abort",s,{once:!0}),r.signal.addEventListener("abort",s,{once:!0})}return r.signal}},i0={no:"nb",nb:"no"},r0={cnr:"sr-ME"},ii=t=>t.trim().replace(/_/g,"-").toLowerCase();function ri(t,e,i){if(!t)return;const r=[];for(let a=t;a;a=a.includes("-")?a.slice(0,a.lastIndexOf("-")):"")r.push(a);const s=r[r.length-1];for(const a of r)if(a!==s||a===t){const o=e.get(a);if(o)return o}for(const a of r){const o=i?.get(a),l=o&&ri(ii(o),e,null);if(l)return l}const n=[s];try{const a=new Intl.Locale(t).maximize(),o=a.script==="Aran"?"Arab":a.script,l=e.get(`${a.language}-${o}`.toLowerCase())??e.get(`${a.language}-${a.region}`.toLowerCase());if(l)return l;a.language!==s&&n.push(a.language)}catch{}for(const a of n){const o=e.get(a);if(o)return o}for(const a of n)for(const[o,l]of e)if(o.startsWith(`${a}-`))return l}function s0(t,e,i,r={}){const s=new Map([e,...i].map(u=>[u.toLowerCase(),u])),n=new Map(Object.entries({...r0,...r}).map(([u,p])=>[ii(u),p])),a=ii(t),o=ri(a,s,n);if(o)return o;const[l,...d]=a.split("-"),m=i0[l];return m&&ri([m,...d].join("-"),s,n)||e}var si="en";function n0(t,e={}){const i={},r=new Map,s=new Map;for(const[n,a]of Object.entries(e))typeof a=="function"?r.set(n,a):i[n]=a;return{defaults:t,locales:Object.keys(e),catalogs:i,load(n){if(Object.hasOwn(i,n))return Promise.resolve(i[n]);const a=r.get(n);if(!a)return Promise.resolve(void 0);let o=s.get(n);return o||(o=new Promise(d=>d(a())).then(d=>i[n]=d.default).finally(()=>s.delete(n)),s.set(n,o)),o}}}function a0(t){for(let e=t;e;){const i=e.widgetRuntime,r=i?i.lang:Ye(e);if(r||e.closest("[lang]"))return r;const s=e.getRootNode();e=s instanceof ShadowRoot?s.host:null}return""}function o0(t,e){return s0(e,si,t.locales)}function l0(t,e,i){return{...t.defaults,...t.catalogs[e],...typeof i=="function"?i():i}}var he=new WeakMap;function u0(t,e){let i=he.get(t);if(!i){const n=new Set,a=new MutationObserver(()=>{for(const o of[...n])o()});a.observe(t,{attributes:!0,attributeFilter:["lang"],subtree:!0}),he.set(t,i={observer:a,listeners:n})}const{observer:r,listeners:s}=i;return s.add(e),()=>{s.delete(e),!(s.size>0||he.get(t)!==i)&&(r.disconnect(),he.delete(t))}}function wl(t,e){const i=[];for(let r=t;r;){const s=r.widgetRuntime,n=r.getRootNode();s&&i.push(s.subscribe(e)),(!s||n instanceof ShadowRoot)&&i.push(u0(n,e)),r=n instanceof ShadowRoot?n.host:null}return()=>i.forEach(r=>r())}var d0=class{#t;#e;#i;#n=null;#o=null;#r=new Set;#s;constructor(t,e,i){this.#t=t,this.#e=e,this.#i=i}get language(){return a0(this.#t)}get locale(){const t=this.language;return this.#n?.language!==t&&(this.#n={language:t,locale:o0(this.#e,t)}),this.#n.locale}get loaded(){const t=this.locale;return t===si||Object.hasOwn(this.#e.catalogs,t)}get current(){const t=this.locale,e=this.#e.catalogs[t];if(e||this.#a(t),this.#o?.locale===t&&this.#o.catalog===e)return this.#o.table;const i=l0(this.#e,t,this.#i);return typeof this.#i!="function"&&(this.#o={locale:t,catalog:e,table:i}),i}follow(t){const e=()=>`${this.locale} ${this.loaded}`;let i=e();const r=()=>{this.#a(this.locale);const o=e();o!==i&&(i=o,t())},s=wl(this.#t,r),n=()=>{this.#s=void 0,r()},a=this.#t.ownerDocument.defaultView;return a?.addEventListener("online",n),this.#r.add(r),this.#s=void 0,this.#a(this.locale),()=>{this.#r.delete(r),a?.removeEventListener("online",n),s()}}#a(t){t===this.#s||t===si||Object.hasOwn(this.#e.catalogs,t)||(this.#s=t,this.#e.load(t).then(()=>[...this.#r].forEach(e=>e()),e=>{const i={locale:t,error:e};this.#t.dispatchEvent(new CustomEvent("localizationerror",{detail:i,bubbles:!0,composed:!0}))}))}},c0={"af-NA":()=>Promise.resolve().then(()=>($u(),Zi)),"af-ZA":()=>Promise.resolve().then(()=>(ku(),Yi)),am:()=>Promise.resolve().then(()=>(Du(),tr)),ar:()=>Promise.resolve().then(()=>(Su(),ir)),az:()=>Promise.resolve().then(()=>(Bu(),sr)),be:()=>Promise.resolve().then(()=>(Ou(),ar)),bg:()=>Promise.resolve().then(()=>(Fu(),lr)),bn:()=>Promise.resolve().then(()=>(zu(),dr)),bs:()=>Promise.resolve().then(()=>(Tu(),hr)),ca:()=>Promise.resolve().then(()=>(ju(),fr)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(Pu(),gr)),ckb:()=>Promise.resolve().then(()=>(Nu(),br)),"ckb-Arab":()=>Promise.resolve().then(()=>(Lu(),yr)),cs:()=>Promise.resolve().then(()=>(Mu(),xr)),cy:()=>Promise.resolve().then(()=>(Ru(),Er)),da:()=>Promise.resolve().then(()=>(Iu(),$r)),de:()=>Promise.resolve().then(()=>(Uu(),Dr)),dv:()=>Promise.resolve().then(()=>(Vu(),Br)),el:()=>Promise.resolve().then(()=>(Wu(),Fr)),es:()=>Promise.resolve().then(()=>(Hu(),Tr)),et:()=>Promise.resolve().then(()=>(qu(),Pr)),eu:()=>Promise.resolve().then(()=>(Gu(),Lr)),fa:()=>Promise.resolve().then(()=>(Ku(),Rr)),fi:()=>Promise.resolve().then(()=>(Ju(),Ur)),fil:()=>Promise.resolve().then(()=>(Zu(),Wr)),fr:()=>Promise.resolve().then(()=>(Xu(),qr)),ga:()=>Promise.resolve().then(()=>(Yu(),Kr)),gl:()=>Promise.resolve().then(()=>(Qu(),Zr)),gu:()=>Promise.resolve().then(()=>(td(),Yr)),ha:()=>Promise.resolve().then(()=>(ed(),ts)),he:()=>Promise.resolve().then(()=>(id(),is)),hi:()=>Promise.resolve().then(()=>(rd(),ss)),hr:()=>Promise.resolve().then(()=>(sd(),as)),hu:()=>Promise.resolve().then(()=>(nd(),ls)),hy:()=>Promise.resolve().then(()=>(ad(),ds)),id:()=>Promise.resolve().then(()=>(od(),hs)),is:()=>Promise.resolve().then(()=>(ld(),fs)),it:()=>Promise.resolve().then(()=>(ud(),gs)),ja:()=>Promise.resolve().then(()=>(dd(),bs)),jv:()=>Promise.resolve().then(()=>(cd(),ys)),ka:()=>Promise.resolve().then(()=>(hd(),xs)),kk:()=>Promise.resolve().then(()=>(pd(),Es)),km:()=>Promise.resolve().then(()=>(fd(),$s)),kn:()=>Promise.resolve().then(()=>(vd(),Ds)),ko:()=>Promise.resolve().then(()=>(gd(),Bs)),ku:()=>Promise.resolve().then(()=>(md(),Fs)),"ku-Arab":()=>Promise.resolve().then(()=>(bd(),Ts)),"ku-Latn":()=>Promise.resolve().then(()=>(wd(),Ps)),ky:()=>Promise.resolve().then(()=>(yd(),Ls)),la:()=>Promise.resolve().then(()=>(_d(),Rs)),lb:()=>Promise.resolve().then(()=>(xd(),Us)),lo:()=>Promise.resolve().then(()=>(Cd(),Ws)),lt:()=>Promise.resolve().then(()=>(Ed(),qs)),lv:()=>Promise.resolve().then(()=>(Ad(),Ks)),mk:()=>Promise.resolve().then(()=>($d(),Zs)),ml:()=>Promise.resolve().then(()=>(kd(),Ys)),mn:()=>Promise.resolve().then(()=>(Dd(),tn)),mr:()=>Promise.resolve().then(()=>(Sd(),rn)),ms:()=>Promise.resolve().then(()=>(Bd(),nn)),mt:()=>Promise.resolve().then(()=>(Od(),on)),my:()=>Promise.resolve().then(()=>(Fd(),un)),nb:()=>Promise.resolve().then(()=>(zd(),cn)),ne:()=>Promise.resolve().then(()=>(Td(),pn)),nl:()=>Promise.resolve().then(()=>(jd(),vn)),nn:()=>Promise.resolve().then(()=>(Pd(),mn)),no:()=>Promise.resolve().then(()=>(Nd(),wn)),om:()=>Promise.resolve().then(()=>(Ld(),_n)),or:()=>Promise.resolve().then(()=>(Md(),Cn)),pa:()=>Promise.resolve().then(()=>(Rd(),An)),pl:()=>Promise.resolve().then(()=>(Id(),kn)),ps:()=>Promise.resolve().then(()=>(Ud(),Sn)),pt:()=>Promise.resolve().then(()=>(Vd(),On)),"pt-BR":()=>Promise.resolve().then(()=>(Wd(),zn)),"pt-PT":()=>Promise.resolve().then(()=>(Hd(),jn)),ro:()=>Promise.resolve().then(()=>(qd(),Nn)),ru:()=>Promise.resolve().then(()=>(Gd(),Mn)),si:()=>Promise.resolve().then(()=>(Kd(),In)),sk:()=>Promise.resolve().then(()=>(Jd(),Vn)),sl:()=>Promise.resolve().then(()=>(Zd(),Hn)),so:()=>Promise.resolve().then(()=>(Xd(),Gn)),sq:()=>Promise.resolve().then(()=>(Yd(),Jn)),sr:()=>Promise.resolve().then(()=>(Qd(),Xn)),"sr-Cyrl":()=>Promise.resolve().then(()=>(tc(),Qn)),"sr-Latn":()=>Promise.resolve().then(()=>(ec(),ea)),"sr-ME":()=>Promise.resolve().then(()=>(ic(),ra)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(rc(),na)),sv:()=>Promise.resolve().then(()=>(sc(),oa)),sw:()=>Promise.resolve().then(()=>(nc(),ua)),ta:()=>Promise.resolve().then(()=>(ac(),ca)),te:()=>Promise.resolve().then(()=>(oc(),pa)),tg:()=>Promise.resolve().then(()=>(lc(),va)),th:()=>Promise.resolve().then(()=>(uc(),ma)),ti:()=>Promise.resolve().then(()=>(dc(),wa)),tk:()=>Promise.resolve().then(()=>(cc(),_a)),tpi:()=>Promise.resolve().then(()=>(hc(),Ca)),tr:()=>Promise.resolve().then(()=>(pc(),Aa)),uk:()=>Promise.resolve().then(()=>(fc(),ka)),ur:()=>Promise.resolve().then(()=>(vc(),Sa)),uz:()=>Promise.resolve().then(()=>(gc(),Oa)),vi:()=>Promise.resolve().then(()=>(mc(),za)),"yue-Hans":()=>Promise.resolve().then(()=>(bc(),ja)),"yue-Hant":()=>Promise.resolve().then(()=>(wc(),Na)),zh:()=>Promise.resolve().then(()=>(yc(),Ma)),"zh-Hans":()=>Promise.resolve().then(()=>(_c(),Ia)),"zh-Hant":()=>Promise.resolve().then(()=>(xc(),Va))},h0=n0({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},c0);function p0(t,e){const i=new CSSStyleSheet;return i.replaceSync(e),t.adoptedStyleSheets=[i,...t.adoptedStyleSheets],Object.assign(()=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(s=>s!==i)},{sheet:i})}var yl="ww-permissionsrequest";function pe(t){if(!t||typeof t!="object")return!1;const e=Object.getPrototypeOf(t);return e===Object.prototype||e===null}function f0(t){let e=t;for(let i=e.getRootNode();i instanceof ShadowRoot;i=e.getRootNode())e=i.host;return e}function ni(t){let e;const i={provide:r=>e=r};return t.dispatchEvent(new CustomEvent(yl,{detail:i,bubbles:!0,composed:!0})),e}function v0(t,e){return(ni(t)??new g0(f0(t))).can(e)}var g0=class extends bl{#t;#e={editing:!1,granted:[]};#i;#n=null;#o="";constructor(t,e={}){super(t,e),this.#t=e}get names(){const t=Object.keys(this.#s);return t.includes("edit")?(ct(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),t.filter(e=>e!=="edit")):t}attributeOf(t){const e=this.#t.attribute?.(t);if(e)return e;const i=this.#s[t];if(pe(i)&&typeof i.attribute=="string")return i.attribute;const r=this.host.constructor.elementProperties,s=r instanceof Map?r.get(t):void 0,n=pe(s)?s.attribute:void 0;return typeof n=="string"?n:t.toLowerCase()}get editing(){return this.#t.editing?this.#t.editing():this.#i?this.#i.editing:this.#r?.editable??this.host.isContentEditable}can(t){return this.editing?!0:t==="edit"?!1:this.names.includes(t)?this.host.hasAttribute(this.attributeOf(t)):this.#i?.can(t)??!1}getSnapshot(){return this.#e}onConnect(){this.#i=this.#t.editing?void 0:ni(this.host),this.#i&&this.cleanup(this.#i.subscribe(()=>this.#a(!0))),this.listen(this.host,yl,e=>{e.target===this.host&&(e.stopPropagation(),e.detail.provide(this))}),this.cleanup(p0(this.root,"[data-ww-can][hidden] { display: none !important; }"));const t=this.#r;t&&this.cleanup(t.subscribe(()=>this.#a())),this.#n=new MutationObserver(()=>this.#a()),this.cleanup(()=>{this.#n?.disconnect(),this.#n=null,this.#o="",this.#i=void 0}),this.#a()}onRefresh(){this.#a()}get#r(){return this.host.widgetRuntime}get#s(){const t=this.host,e=t.permissions;if(pe(e))return e;const i=t.constructor.permissions;return pe(i)?i:{}}#a(t=!1){const e=this.names,i=["contenteditable",...e.map(o=>this.attributeOf(o))];this.#n&&i.join()!==this.#o&&(this.#o=i.join(),this.#n.observe(this.host,{attributeFilter:i}));const r=this.editing,s=e.filter(o=>this.host.hasAttribute(this.attributeOf(o))),n=this.#e,a=t||r!==n.editing||s.join()!==n.granted.join();a&&(this.#e={editing:r,granted:s});for(const o of this.root.querySelectorAll("[data-ww-can]")){const l=this.can(o.dataset.wwCan);o.dataset.wwCanMode==="disable"?o.inert===l&&(o.inert=!l):!!o.hidden===l&&(o.hidden=!l)}a&&this.notify()}},fe=new WeakMap;function ai(t,e,i){t.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:i}))}function m0(t){const e=[];for(let i=t;i;)i=i instanceof ShadowRoot?i.host:i.parentNode,i&&e.push(i);return e}function _l(t,e){if(fe.get(t)!==e)return;fe.delete(t),e.watch?.disconnect();const i=t.isConnected?void 0:e.path.find(r=>r.isConnected);ai(t,"ww-transactionend"),i&&ai(i,"ww-transactionend",{host:t})}function b0(t,e){if(!(e.watch||!t.isConnected)){e.watch=new MutationObserver(()=>{t.isConnected||_l(t,e)});for(const i of e.path)(i.nodeType===Node.DOCUMENT_NODE||i.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&e.watch.observe(i,{childList:!0,subtree:!0})}}function xl(t,e){let i=fe.get(t);i?i.depth++:(i={depth:1,path:m0(t)},fe.set(t,i),ai(t,"ww-transactionstart"));const r=i,s=()=>{--r.depth===0&&_l(t,r)};let n;try{n=e()}catch(a){throw s(),a}return n instanceof Promise?(b0(t,r),n.finally(s)):(s(),n)}var w0=["label","description","placeholder"],oi=t=>typeof t.label=="function"||typeof t.description=="function"||!!t.children?.some(oi);function et(t){const{type:e}=t;return e===Boolean||e==="boolean"?"boolean":e===Number||e==="number"?"number":e==="select"&&t.multiple===!0?"list":"string"}var y0=Object.freeze([]);function ht(t){const e=et(t);return t.default===void 0?e==="boolean"?!1:e==="list"?y0:void 0:ui(t,t.default)?.value??t.default}var li=t=>et(t)==="boolean"&&t.default===!0;function ve(t,e){const i=t.replace(/[A-Z]/g,r=>`-${r.toLowerCase()}`);return e.attribute??(li(e)?`no-${i}`:i)}function ge(t){const e=i=>i.flatMap(r=>r.children?e(r.children):r.value===void 0?[]:[r]);return e(t.options??[])}function me(t,e){return typeof t!="object"||typeof e!="object"?t===e:t.length===e.length&&t.every((i,r)=>i===e[r])}var Cl=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,El=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,Al={date:new RegExp(`^${Cl}$`),time:new RegExp(`^${El}$`),"datetime-local":new RegExp(`^${Cl}T${El}$`),color:/^#[0-9a-f]{6}$/};function _0(t,e){const{type:i,pattern:r,minlength:s,maxlength:n}=t;if(typeof i=="string"&&Al[i]&&!Al[i].test(e)||s!==void 0&&e.length<s||n!==void 0&&e.length>n)return!1;if(i==="select"){const a=ge(t);if(a.length&&!a.some(o=>o.value===e))return!1}if(r===void 0)return!0;try{return new RegExp(`^(?:${r})$`,"v").test(e)}catch{return!0}}function x0(t,e){const{steps:i,control:r}=t,s=t.min??(r==="duration"?0:-1/0),n=Math.min(Math.max(e,s),t.max??1/0);return i?.length?i.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a):n}function ui(t,e){switch(et(t)){case"boolean":return typeof e=="boolean"?{value:e}:null;case"number":{const i=typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN;return Number.isFinite(i)?{value:x0(t,i)}:null}case"list":{if(!Array.isArray(e)||!e.every(s=>typeof s=="string"))return null;const i=ge(t).map(s=>s.value);if(i.length&&!e.every(s=>i.includes(s)))return null;const r=i.length?i.filter(s=>e.includes(s)):[...new Set(e)];return{value:Object.freeze(r)}}default:{if(typeof e!="string"&&typeof e!="number")return null;const i=t.type==="color"?String(e).toLowerCase():String(e);return _0(t,i)?{value:i}:null}}}var di=t=>t==null||t==="";function be(t,e,i=ht(t)){if(di(e))return ht(t);const r=ui(t,e);return r?r.value:i}function $l(t,e){const i=et(t);if(i==="boolean")return e!==null!==li(t);if(i!=="list"||di(e))return be(t,e);let r;try{r=JSON.parse(e)}catch{return ht(t)}if(!Array.isArray(r))return ht(t);const s=ge(t).map(n=>n.value);return be(t,r.filter(n=>typeof n=="string"&&(!s.length||s.includes(n))))}function kl(t,e){const i=be(t,e);return i===void 0||me(i,ht(t))?null:typeof i=="boolean"?"":typeof i=="object"?JSON.stringify(i):String(i)}function we(t,e){if(typeof t!="object")return t;const i=Object.keys(t),r=n=>i.find(a=>a.toLowerCase()===n),s=r(e.toLowerCase())??r(e.toLowerCase().split("-")[0])??"_";return t[s]??t._}function Dl(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(3).split("."),r=Number(e),s=Math.floor(r/3600),n=Math.floor(r/60)%60,a=i.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:String(n)}:${String(r%60).padStart(2,"0")}${a?`.${a}`:""}`}function C0(t){const e=t.trim().split(":"),i=(s,n)=>(n===e.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(s);if(e.length>3||!e.every(i))return;const r=e.map(Number);if(!r.slice(1).some(s=>s>=60))return r.reduce((s,n)=>s*60+n,0)}var E0=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,Sl=/^(text|search|url|tel|email|password|textarea)$/,ci=t=>t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement,hi=(t,e)=>e.control==="duration"&&Sl.test(t.type),pi=(t,e)=>t.type==="range"&&!!e.steps?.length,A0=(t,e)=>t.type==="radio"||t.type==="checkbox"&&e!=="boolean";function Pt(t,e,i){t.getAttribute(e)!==i&&t.setAttribute(e,i)}function $0(t,e,i,r){const s=et(e);if(t instanceof HTMLSelectElement&&s==="list")return{value:[...t.selectedOptions].map(a=>a.value)};if(t.type==="checkbox"){const a=t;if(s==="boolean")return{value:a.checked};if(s!=="list")return a.checked?{value:a.value}:{value:null};const o=(Array.isArray(i)?i:[]).filter(l=>l!==a.value);return{value:a.checked?[...o,a.value]:o}}if(t.type==="radio")return t.checked?{value:t.value}:void 0;if(s==="list")return;if(s!=="number")return{value:t.value};if(t.value.trim()==="")return r?{value:null}:void 0;if(pi(t,e))return{value:e.steps[Number(t.value)]};const n=hi(t,e)?C0(t.value):Number(t.value);return n===void 0||Number.isNaN(n)?void 0:{value:n}}function Bl(t,e,i){const r=et(e),s=Array.isArray(i)?i:[];if(t instanceof HTMLSelectElement&&r==="list")for(const n of t.options)n.selected=s.includes(n.value);else if(t.type==="checkbox"||t.type==="radio"){const n=t;n.checked=r==="boolean"?i===!0:r==="list"?s.includes(n.value):n.value===String(i??"")}else{let n=String(i??"");typeof i=="number"&&pi(t,e)?n=String(e.steps.indexOf(i)):typeof i=="number"&&hi(t,e)&&(n=Dl(i)),t.value!==n&&(t.value=n)}}function k0(t){if(t.hasAttribute("aria-labelledby"))return!0;for(const e of t.labels??[]){const i=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let r=i.nextNode();r;r=i.nextNode())if(!t.contains(r)&&r.nodeValue?.trim())return!0}return!1}var D0=new Set([Object,Array,"object","array"]),S0=class extends bl{#t;#e;#i={values:{},disabled:{}};#n="";#o=new Map;#r=new WeakMap;#s=null;#a=new Map;#m=!1;constructor(t,e={}){super(t,e),this.#t=e,this.#e=new d0(t,h0,e.messages)}get declarations(){return this.#t.declarations??this.host.constructor.settings??{}}get language(){return this.#e.language}get(t){const e=this.declarations[t];if(!e)return;const i=this.host.getAttribute(ve(t,e)),r=this.#o.get(t);if(r&&r.text===i)return r.value;const s=$l(e,i);return this.#o.set(t,{text:i,value:s}),s}set(t,e){const i=this.declarations[t];if(!i)return!1;const r=di(e)?{value:ht(i)}:ui(i,e);if(!r)return!1;if(me(r.value,this.get(t)))return!0;const s=ve(t,i),n=kl(i,r.value),{rendered:a}=this.#t;return xl(this.host,()=>(n===null?this.host.removeAttribute(s):this.host.setAttribute(s,n),a?.())),!0}disabledOf(t){const e=this.declarations[t]?.disabled;return e?.(this.host)||!1}labelOf(t,e){const i=this.declarations[t];if(e===void 0)return we(this.#l(i?.label),this.language)??t;const r=i?ge(i).find(s=>s.value===e):void 0;return we(this.#l(r?.label),this.language)??e}#l(t){return typeof t=="function"?t(this.host):t}#f(t){return t.some(oi)?t.map(({label:e,description:i,children:r,...s})=>({...s,...e===void 0?{}:{label:this.#l(e)},...i===void 0?{}:{description:this.#l(i)},...r?{children:this.#f(r)}:{}})):t}#d(t){const e=w0.filter(r=>typeof t[r]=="function").map(r=>[r,this.#l(t[r])]),i=t.options?.some(oi)?[["options",this.#f(t.options)]]:[];return Object.fromEntries([...e,...i])}editorOptions(){const t=this.#t.negativeBooleans==="property",e=Object.entries(this.declarations).map(([i,r])=>{const{default:s,disabled:n,...a}=r,o=this.disabledOf(i),l=ve(i,r),d=li(r)?t?{attribute:!1}:{attribute:l,inverted:!0}:{attribute:l},m=o?o===!0?{disabled:!0}:{disabled:!0,disabledReason:o}:{};return[i,{...a,...this.#d(r),...d,...m}]});return Object.fromEntries(e)}defineProperties(t=this.host){for(const e of Object.keys(this.declarations))Object.defineProperty(t,e,{get:()=>this.get(e),set:i=>void this.set(e,i),configurable:!0,enumerable:!0})}getSnapshot(){return this.#i}onConnect(){this.#x();const t=new MutationObserver(()=>this.#v());t.observe(this.host,{attributes:!0}),this.cleanup(()=>t.disconnect()),this.cleanup(wl(this.host,()=>this.#v())),this.cleanup(this.#e.follow(()=>this.#v())),this.listen(this.root,"input",e=>this.#w(e,!1)),this.listen(this.root,"change",e=>this.#w(e,!0)),this.listen(this.root,"focusout",e=>{this.#s&&e.target===this.#s.control&&this.#A(this.#s.control)}),this.cleanup(()=>{this.#_();for(const e of this.#a.values())e.remove();this.#a.clear(),this.#o.clear(),this.#m=!1}),this.#n=this.#c(),this.#v()}onRefresh(){this.#v()}#x(){const{host:t}=this,e=t.constructor,i=t.optionGroups??e.optionGroups??{};for(const[r,s]of Object.entries(this.declarations)){const n=Object.getOwnPropertyDescriptor(t,r);n&&"value"in n&&ct(e,`setting-shadowed:${r}`,`<${t.localName}>: a class field named "${r}" shadows the setting of that name. Remove the field; the setting provides the property.`),D0.has(s.type)&&ct(e,`setting-type:${r}`,`<${t.localName}>: the setting "${r}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),s.group!==void 0&&!Object.hasOwn(i,s.group)&&ct(e,`setting-group:${s.group}`,`<${t.localName}>: the setting "${r}" names the group "${s.group}", which is not declared in static optionGroups.`)}}#c(){const t=Object.entries(this.declarations);return JSON.stringify([this.language,t.map(([e])=>this.disabledOf(e)),t.map(([,e])=>this.#d(e))])}#v(){const t=Object.keys(this.declarations),e=Object.fromEntries(t.map(l=>[l,this.get(l)])),i=Object.fromEntries(t.map(l=>[l,this.disabledOf(l)]).filter(([,l])=>l)),r=this.#i,s=!t.every(l=>l in r.values&&me(e[l],r.values[l]))||JSON.stringify(i)!==JSON.stringify(r.disabled);s&&(this.#i={values:e,disabled:i});const n=this.#c();n!==this.#n&&(this.#n=n,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:a}=this;for(const l of a.querySelectorAll("[data-ww-setting-label]"))this.#b(l);const o=[...a.querySelectorAll("[data-ww-setting]")].filter(ci);for(const l of o)this.#p(l,!1);this.#h(o),s&&this.notify()}#h(t){this.#m||!t.some(e=>e.closest("[data-ww-can]"))||(this.#m=!0,!ni(this.host)&&ct(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#u(t,e,i){const r=this.#r.get(t)?.get(e),s=t.getAttribute(e);if(s!==null&&s!==r)return;if(i===null){s!==null&&t.removeAttribute(e),this.#r.get(t)?.delete(e);return}Pt(t,e,i),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set(e,i)}#b(t){const[e,i]=t.dataset.wwSettingLabel.split("=",2);if(!this.declarations[e])return;const r=this.#r.get(t)?.get("text");if(t.childNodes.length&&t.textContent!==r)return;const s=this.labelOf(e,i);t.textContent!==s&&(t.textContent=s),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set("text",s)}#p(t,e){const i=t.dataset.wwSetting,r=this.declarations[i];if(!r){ct(this.host.constructor,`setting-unknown:${i}`,`<${this.host.localName}>: data-ww-setting="${i}" names no declared setting.`);return}const s=et(r);this.#C(t,r,s),t instanceof HTMLSelectElement&&this.#y(t,r),t.type==="color"&&this.#g(t,i,r),!e&&E0.test(t.type)&&this.root.activeElement===t||(Bl(t,r,this.get(i)),t.setCustomValidity(""));const a=this.disabledOf(i);t.disabled!==!!a&&(t.disabled=!!a);const o=a&&a!==!0?we(a,this.language)??null:null;this.#u(t,"aria-description",o),this.#u(t,"title",o);const l=k0(t)?null:A0(t,s)?this.labelOf(i,t.value):this.labelOf(i);this.#u(t,"aria-label",l)}#C(t,e,i){if(i==="number"&&(t.type==="number"||t.type==="range")){const{steps:r}=e,s=pi(t,e),n=s?{min:0,max:r.length-1,step:1}:{min:e.min,max:e.max,step:e.step};for(const[l,d]of Object.entries(n))d!==void 0&&Pt(t,l,String(d));if(n.step===void 0&&this.#u(t,"step","any"),t.type!=="range")return;const a=this.get(t.dataset.wwSetting),o=typeof a!="number"?null:e.control==="duration"?Dl(a):e.unit?`${a} ${e.unit}`:s?String(a):null;this.#u(t,"aria-valuetext",o)}else if(i==="string"&&Sl.test(t.type)){const{pattern:r,minlength:s,maxlength:n}=e;r!==void 0&&t.localName==="input"&&Pt(t,"pattern",r),s!==void 0&&Pt(t,"minlength",String(s)),n!==void 0&&Pt(t,"maxlength",String(n))}}#y(t,e){if([...t.children].some(u=>!u.hasAttribute("data-ww-choice")))return;const{language:i}=this,r=u=>we(u.label,i)??u.value??"",s=e.unit?` ${e.unit}`:"",n=et(e)==="number"?(e.steps??[]).map(u=>({value:String(u),label:`${u}${s}`})):this.#f(e.options??[]),a=u=>u.children?u.children.flatMap(a):u.value===void 0?[]:[u],o=JSON.stringify([i,n]);if(this.#r.get(t)?.get("choices")===o&&t.options.length===n.flatMap(a).length)return;const l=t.ownerDocument,d=u=>{const p=l.createElement("option");return p.setAttribute("data-ww-choice",""),p.value=u.value,p.textContent=r(u),p};t.replaceChildren(...n.flatMap(u=>{if(!u.children)return u.value===void 0?[]:[d(u)];const p=l.createElement("optgroup");return p.setAttribute("data-ww-choice",""),p.label=r(u),p.append(...a(u).map(d)),[p]})),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set("choices",o)}#g(t,e,i){const r=i.swatches??[],s=`ww-swatches-${e}`,n=t.getAttribute("list");if(n!==null&&n!==this.#r.get(t)?.get("list"))return;let a=this.#a.get(e);if(!r.length){a?.remove(),this.#a.delete(e),this.#u(t,"list",null);return}a||(a=t.ownerDocument.createElement("datalist"),a.id=s,a.setAttribute("data-ww-swatches",""),this.#a.set(e,a)),[...a.options].map(o=>o.value).join()!==r.join()&&a.replaceChildren(...r.map(o=>{const l=t.ownerDocument.createElement("option");return l.value=o,l})),a.parentNode!==this.root&&this.root.append(a),this.#u(t,"list",s)}#w(t,e){const i=t.target.closest?.("[data-ww-setting]");if(!ci(i))return;const r=i.dataset.wwSetting,s=this.declarations[r];if(!s)return;const n=i.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(r)||n&&!v0(this.host,n)){this.#s?.control===i&&this.#_(),Bl(i,s,this.get(r));return}const a=$0(i,s,this.get(r),e);if(a){this.#E(i);const o=this.set(r,a.value);i.setCustomValidity(o?"":this.#e.current.invalid)}else et(s)==="number"&&i.value.trim()!==""&&hi(i,s)&&i.setCustomValidity(this.#e.current.invalidDuration);e&&this.#A(i)}#E(t){if(this.#s&&this.#s.control!==t&&this.#_(),!this.#s){let e;xl(this.host,()=>new Promise(i=>e=i)),this.#s={control:t,close:e,timer:void 0}}clearTimeout(this.#s.timer),this.#s.timer=setTimeout(()=>this.#_(),this.#t.entryTimeout??5e3)}#A(t){this.#_();const e=t.dataset.wwSetting;for(const i of this.root.querySelectorAll("[data-ww-setting]"))ci(i)&&i.dataset.wwSetting===e&&this.#p(i,!0)}#_(){const t=this.#s;if(!t)return;this.#s=null,clearTimeout(t.timer);const e=this.connected?this.#t.rendered?.():void 0;e?e.then(t.close,t.close):t.close()}},fi=new WeakMap,Ol=new WeakSet;function B0(t,e,i){const r={attribute:ve(e,i),reflect:!0,noAccessor:!0,converter:{fromAttribute:s=>$l(i,s),toAttribute:s=>kl(i,s)}};t.createProperty(e,r),Object.defineProperty(t.prototype,e,{get(){const s=fi.get(this);return s&&e in s?s[e]:ht(i)},set(s){const n=this[e],a=be(i,s,n);if(me(a,n))return;const o=fi.get(this)??fi.set(this,{}).get(this);o[e]=a,this.requestUpdate(e,n)},configurable:!0,enumerable:!0})}function O0(t,e,i={}){class r extends t{static settings=e;static finalize(){if(!Ol.has(this)){Ol.add(this);const n=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[a,o]of Object.entries(n??{}))B0(this,a,o)}t.finalize.call(this)}settingsCore=new S0(this,{...i,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...n){super(...n);const a=this.constructor;for(const l of Object.keys(a.settings??{}))this.requestUpdate(l,void 0,{...a.getPropertyOptions(l),reflect:!1});const o=this.settingsCore;this.addController({hostConnected:()=>o.connect(),hostDisconnected:()=>o.disconnect(),hostUpdated:()=>o.refresh()})}get options(){return{...oe(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return r}var F0=L`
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
`,vi=new Set,Ct=new Map,it,gi="ltr",mi="en",Fl=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Fl){const t=new MutationObserver(Tl);gi=document.documentElement.dir||"ltr",mi=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function zl(...t){t.map(e=>{const i=e.$code.toLowerCase();Ct.has(i)?Ct.set(i,Object.assign(Object.assign({},Ct.get(i)),e)):Ct.set(i,e),it||(it=e)}),Tl()}function Tl(){Fl&&(gi=document.documentElement.dir||"ltr",mi=document.documentElement.lang||navigator.language),[...vi.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var z0=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){vi.add(this.host)}hostDisconnected(){vi.delete(this.host)}dir(){return`${this.host.dir||gi}`.toLowerCase()}lang(){const t=`${this.host.lang||mi}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return it?it.$code.toLowerCase():"en"}}getTranslationData(t){var e,i;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const s=r.language.toLowerCase(),n=(i=(e=r.region)===null||e===void 0?void 0:e.toLowerCase())!==null&&i!==void 0?i:"",a=Ct.get(`${s}-${n}`),o=Ct.get(s);return{locale:r,language:s,region:n,primary:a,secondary:o}}exists(t,e){var i;const{primary:r,secondary:s}=this.getTranslationData((i=e.lang)!==null&&i!==void 0?i:this.lang());return e=Object.assign({includeFallback:!1},e),!!(r&&r[t]||s&&s[t]||e.includeFallback&&it&&it[t])}term(t,...e){const{primary:i,secondary:r}=this.getTranslationData(this.lang());let s;if(i&&i[t])s=i[t];else if(r&&r[t])s=r[t];else if(it&&it[t])s=it[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof s=="function"?s(...e):s}date(t,e){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),e).format(t)}number(t,e){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),e).format(t)}relativeTime(t,e,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(t,e)}},jl={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};zl(jl);var T0=jl,ye=class extends z0{};zl(T0);var st=L`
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
`,Pl=Object.defineProperty,j0=Object.defineProperties,P0=Object.getOwnPropertyDescriptor,N0=Object.getOwnPropertyDescriptors,Nl=Object.getOwnPropertySymbols,L0=Object.prototype.hasOwnProperty,M0=Object.prototype.propertyIsEnumerable,bi=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),wi=t=>{throw TypeError(t)},Ll=(t,e,i)=>e in t?Pl(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Et=(t,e)=>{for(var i in e||(e={}))L0.call(e,i)&&Ll(t,i,e[i]);if(Nl)for(var i of Nl(e))M0.call(e,i)&&Ll(t,i,e[i]);return t},yi=(t,e)=>j0(t,N0(e)),c=(t,e,i,r)=>{for(var s=r>1?void 0:r?P0(e,i):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(s=(r?a(e,i,s):a(s))||s);return r&&s&&Pl(e,i,s),s},Ml=(t,e,i)=>e.has(t)||wi("Cannot "+i),R0=(t,e,i)=>(Ml(t,e,"read from private field"),i?i.call(t):e.get(t)),I0=(t,e,i)=>e.has(t)?wi("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),U0=(t,e,i,r)=>(Ml(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),V0=function(t,e){this[0]=t,this[1]=e},W0=t=>{var e=t[bi("asyncIterator")],i=!1,r,s={};return e==null?(e=t[bi("iterator")](),r=n=>s[n]=a=>e[n](a)):(e=e.call(t),r=n=>s[n]=a=>{if(i){if(i=!1,n==="throw")throw a;return a}return i=!0,{done:!1,value:new V0(new Promise(o=>{var l=e[n](a);l instanceof Object||wi("Object expected"),o(l)}),1)}}),s[bi("iterator")]=()=>s,r("next"),"throw"in e?r("throw"):s.throw=n=>{throw n},"return"in e&&r("return"),s},H0=t=>(e,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},q0={attribute:!0,type:String,converter:vt,reflect:!1,hasChanged:Oe},G0=(t=q0,e,i)=>{const{kind:r,metadata:s}=i;let n=globalThis.litPropertyMetadata.get(s);if(n===void 0&&globalThis.litPropertyMetadata.set(s,n=new Map),r==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),r==="accessor"){const{name:a}=i;return{set(o){const l=e.get.call(this);e.set.call(this,o),this.requestUpdate(a,l,t,!0,o)},init(o){return o!==void 0&&this.C(a,void 0,t,o),o}}}if(r==="setter"){const{name:a}=i;return function(o){const l=this[a];e.call(this,o),this.requestUpdate(a,l,t,!0,o)}}throw Error("Unsupported decorator location: "+r)};function g(t){return(e,i)=>typeof i=="object"?G0(t,e,i):((r,s,n)=>{const a=s.hasOwnProperty(n);return s.constructor.createProperty(n,r),a?Object.getOwnPropertyDescriptor(s,n):void 0})(t,e,i)}function I(t){return g({...t,state:!0,attribute:!1})}var Rl=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,i),i);function H(t,e){return(i,r,s)=>{const n=a=>a.renderRoot?.querySelector(t)??null;if(e){const{get:a,set:o}=typeof r=="object"?i:s??(()=>{const l=Symbol();return{get(){return this[l]},set(d){this[l]=d}}})();return Rl(i,r,{get(){let l=a.call(this);return l===void 0&&(l=n(this),(l!==null||this.hasUpdated)&&o.call(this,l)),l}})}return Rl(i,r,{get(){return n(this)}})}}var _e,q=class extends ut{constructor(){super(),I0(this,_e,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){const i=new CustomEvent(t,Et({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(i),i}static define(t,e=this,i={}){const r=customElements.get(t);if(!r){try{customElements.define(t,e,i)}catch{customElements.define(t,class extends e{},i)}return}let s=" (unknown version)",n=s;"version"in e&&e.version&&(s=" v"+e.version),"version"in r&&r.version&&(n=" v"+r.version),!(s&&n&&s===n)&&console.warn(`Attempted to register <${t}>${s}, but <${t}>${n} has already been registered.`)}attributeChangedCallback(t,e,i){R0(this,_e)||(this.constructor.elementProperties.forEach((r,s)=>{r.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),U0(this,_e,!0)),super.attributeChangedCallback(t,e,i)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,i)=>{t.has(i)&&this[i]==null&&(this[i]=e)})}};_e=new WeakMap,q.version="2.20.1",q.dependencies={},c([g()],q.prototype,"dir",2),c([g()],q.prototype,"lang",2);var Il=class extends q{constructor(){super(...arguments),this.localize=new ye(this)}render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};Il.styles=[st,F0];var Nt=new WeakMap,Lt=new WeakMap,Mt=new WeakMap,_i=new WeakSet,xe=new WeakMap,xi=class{constructor(t,e){this.handleFormData=i=>{const r=this.options.disabled(this.host),s=this.options.name(this.host),n=this.options.value(this.host),a=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!r&&!a&&typeof s=="string"&&s.length>0&&typeof n<"u"&&(Array.isArray(n)?n.forEach(o=>{i.formData.append(s,o.toString())}):i.formData.append(s,n.toString()))},this.handleFormSubmit=i=>{var r;const s=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&((r=Nt.get(this.form))==null||r.forEach(a=>{this.setUserInteracted(a,!0)})),this.form&&!this.form.noValidate&&!s&&!n(this.host)&&(i.preventDefault(),i.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),xe.set(this.host,[])},this.handleInteraction=i=>{const r=xe.get(this.host);r.includes(i.type)||r.push(i.type),r.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const r of i)if(typeof r.checkValidity=="function"&&!r.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const r of i)if(typeof r.reportValidity=="function"&&!r.reportValidity())return!1}return!0},(this.host=t).addController(this),this.options=Et({form:i=>{const r=i.form;if(r){const n=i.getRootNode().querySelector(`#${r}`);if(n)return n}return i.closest("form")},name:i=>i.name,value:i=>i.value,defaultValue:i=>i.defaultValue,disabled:i=>{var r;return(r=i.disabled)!=null?r:!1},reportValidity:i=>typeof i.reportValidity=="function"?i.reportValidity():!0,checkValidity:i=>typeof i.checkValidity=="function"?i.checkValidity():!0,setValue:(i,r)=>i.value=r,assumeInteractionOn:["sl-input"]},e)}hostConnected(){const t=this.options.form(this.host);t&&this.attachForm(t),xe.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),xe.delete(this.host),this.options.assumeInteractionOn.forEach(t=>{this.host.removeEventListener(t,this.handleInteraction)})}hostUpdated(){const t=this.options.form(this.host);t||this.detachForm(),t&&this.form!==t&&(this.detachForm(),this.attachForm(t)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(t){t?(this.form=t,Nt.has(this.form)?Nt.get(this.form).add(this.host):Nt.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),Lt.has(this.form)||(Lt.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Mt.has(this.form)||(Mt.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const t=Nt.get(this.form);t&&(t.delete(this.host),t.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),Lt.has(this.form)&&(this.form.reportValidity=Lt.get(this.form),Lt.delete(this.form)),Mt.has(this.form)&&(this.form.checkValidity=Mt.get(this.form),Mt.delete(this.form)),this.form=void 0))}setUserInteracted(t,e){e?_i.add(t):_i.delete(t),t.requestUpdate()}doAction(t,e){if(this.form){const i=document.createElement("button");i.type=t,i.style.position="absolute",i.style.width="0",i.style.height="0",i.style.clipPath="inset(50%)",i.style.overflow="hidden",i.style.whiteSpace="nowrap",e&&(i.name=e.name,i.value=e.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(r=>{e.hasAttribute(r)&&i.setAttribute(r,e.getAttribute(r))})),this.form.append(i),i.click(),i.remove()}}getForm(){var t;return(t=this.form)!=null?t:null}reset(t){this.doAction("reset",t)}submit(t){this.doAction("submit",t)}setValidity(t){const e=this.host,i=!!_i.has(e),r=!!e.required;e.toggleAttribute("data-required",r),e.toggleAttribute("data-optional",!r),e.toggleAttribute("data-invalid",!t),e.toggleAttribute("data-valid",t),e.toggleAttribute("data-user-invalid",!t&&i),e.toggleAttribute("data-user-valid",t&&i)}updateValidity(){const t=this.host;this.setValidity(t.validity.valid)}emitInvalidEvent(t){const e=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||e.preventDefault(),this.host.dispatchEvent(e)||t?.preventDefault()}},Ci=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),zp=Object.freeze(yi(Et({},Ci),{valid:!1,valueMissing:!0})),Tp=Object.freeze(yi(Et({},Ci),{valid:!1,customError:!0})),K0=L`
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
`,Ce=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=i=>{const r=i.target;(this.slotNames.includes("[default]")&&!r.name||r.name&&this.slotNames.includes(r.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},Ei="";function Ul(t){Ei=t}function J0(t=""){if(!Ei){const e=[...document.getElementsByTagName("script")],i=e.find(r=>r.hasAttribute("data-shoelace"));if(i)Ul(i.getAttribute("data-shoelace"));else{const r=e.find(n=>/shoelace(\.min)?\.js($|\?)/.test(n.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(n.src));let s="";r&&(s=r.getAttribute("src")),Ul(s.split("/").slice(0,-1).join("/"))}}return Ei.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var Z0={name:"default",resolver:t=>J0(`assets/icons/${t}.svg`)},X0=Z0,Vl={caret:`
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
  `},Y0={name:"system",resolver:t=>t in Vl?`data:image/svg+xml,${encodeURIComponent(Vl[t])}`:""},Q0=Y0,tp=[X0,Q0],Ai=[];function ep(t){Ai.push(t)}function ip(t){Ai=Ai.filter(e=>e!==t)}function Wl(t){return tp.find(e=>e.name===t)}var rp=L`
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
`;function J(t,e){const i=Et({waitUntilFirstUpdate:!1},e);return(r,s)=>{const{update:n}=r,a=Array.isArray(t)?t:[t];r.update=function(o){a.forEach(l=>{const d=l;if(o.has(d)){const m=o.get(d),u=this[d];m!==u&&(!i.waitUntilFirstUpdate||this.hasUpdated)&&this[s](m,u)}}),n.call(this,o)}}}var Rt=Symbol(),Ee=Symbol(),$i,ki=new Map,Z=class extends q{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var i;let r;if(e?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(r=await fetch(t,{mode:"cors"}),!r.ok)return r.status===410?Rt:Ee}catch{return Ee}try{const s=document.createElement("div");s.innerHTML=await r.text();const n=s.firstElementChild;if(((i=n?.tagName)==null?void 0:i.toLowerCase())!=="svg")return Rt;$i||($i=new DOMParser);const o=$i.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):Rt}catch{return Rt}}connectedCallback(){super.connectedCallback(),ep(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),ip(this)}getIconSource(){const t=Wl(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;const{url:e,fromLibrary:i}=this.getIconSource(),r=i?Wl(this.library):void 0;if(!e){this.svg=null;return}let s=ki.get(e);if(s||(s=this.resolveIcon(e,r),ki.set(e,s)),!this.initialRender)return;const n=await s;if(n===Ee&&ki.delete(e),e===this.getIconSource().url){if(ah(n)){if(this.svg=n,r){await this.updateComplete;const a=this.shadowRoot.querySelector("[part='svg']");typeof r.mutator=="function"&&a&&r.mutator(a)}return}switch(n){case Ee:case Rt:this.svg=null,this.emit("sl-error");break;default:this.svg=n.cloneNode(!0),(t=r?.mutator)==null||t.call(r,this.svg),this.emit("sl-load")}}}render(){return this.svg}};Z.styles=[st,rp],c([I()],Z.prototype,"svg",2),c([g({reflect:!0})],Z.prototype,"name",2),c([g()],Z.prototype,"src",2),c([g()],Z.prototype,"label",2),c([g({reflect:!0})],Z.prototype,"library",2),c([J("label")],Z.prototype,"handleLabelChange",1),c([J(["name","src","library"])],Z.prototype,"setIcon",1);var pt=ie(class extends re{constructor(t){if(super(t),t.type!==tt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}const i=t.element.classList;for(const r of this.st)r in e||(i.remove(r),this.st.delete(r));for(const r in e){const s=!!e[r];s===this.st.has(r)||this.nt?.has(r)||(s?(i.add(r),this.st.add(r)):(i.remove(r),this.st.delete(r)))}return W}}),Hl=Symbol.for(""),sp=t=>{if(t?.r===Hl)return t?._$litStatic$},Ae=(t,...e)=>({_$litStatic$:e.reduce((i,r,s)=>i+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(r)+t[s+1],t[0]),r:Hl}),ql=new Map,Di=t=>(e,...i)=>{const r=i.length;let s,n;const a=[],o=[];let l,d=0,m=!1;for(;d<r;){for(l=e[d];d<r&&(n=i[d],(s=sp(n))!==void 0);)l+=s+e[++d],m=!0;d!==r&&o.push(n),a.push(l),d++}if(d===r&&a.push(e[r]),m){const u=a.join("$$lit$$");(e=ql.get(u))===void 0&&(a.raw=a,ql.set(u,e=a)),i=o}return t(e,...i)},$e=Di(b),jp=Di(Zt),Pp=Di(zc),_=t=>t??y,D=class extends q{constructor(){super(...arguments),this.formControlController=new xi(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new Ce(this,"[default]","prefix","suffix"),this.localize=new ye(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:Ci}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(t){this.isButton()&&(this.button.setCustomValidity(t),this.formControlController.updateValidity())}render(){const t=this.isLink(),e=t?Ae`a`:Ae`button`;return $e`
      <${e}
        part="base"
        class=${pt({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${_(t?void 0:this.disabled)}
        type=${_(t?void 0:this.type)}
        title=${this.title}
        name=${_(t?void 0:this.name)}
        value=${_(t?void 0:this.value)}
        href=${_(t&&!this.disabled?this.href:void 0)}
        target=${_(t?this.target:void 0)}
        download=${_(t?this.download:void 0)}
        rel=${_(t?this.rel:void 0)}
        role=${_(t?void 0:"button")}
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
        ${this.caret?$e` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?$e`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${e}>
    `}};D.styles=[st,K0],D.dependencies={"sl-icon":Z,"sl-spinner":Il},c([H(".button")],D.prototype,"button",2),c([I()],D.prototype,"hasFocus",2),c([I()],D.prototype,"invalid",2),c([g()],D.prototype,"title",2),c([g({reflect:!0})],D.prototype,"variant",2),c([g({reflect:!0})],D.prototype,"size",2),c([g({type:Boolean,reflect:!0})],D.prototype,"caret",2),c([g({type:Boolean,reflect:!0})],D.prototype,"disabled",2),c([g({type:Boolean,reflect:!0})],D.prototype,"loading",2),c([g({type:Boolean,reflect:!0})],D.prototype,"outline",2),c([g({type:Boolean,reflect:!0})],D.prototype,"pill",2),c([g({type:Boolean,reflect:!0})],D.prototype,"circle",2),c([g()],D.prototype,"type",2),c([g()],D.prototype,"name",2),c([g()],D.prototype,"value",2),c([g()],D.prototype,"href",2),c([g()],D.prototype,"target",2),c([g()],D.prototype,"rel",2),c([g()],D.prototype,"download",2),c([g()],D.prototype,"form",2),c([g({attribute:"formaction"})],D.prototype,"formAction",2),c([g({attribute:"formenctype"})],D.prototype,"formEnctype",2),c([g({attribute:"formmethod"})],D.prototype,"formMethod",2),c([g({attribute:"formnovalidate",type:Boolean})],D.prototype,"formNoValidate",2),c([g({attribute:"formtarget"})],D.prototype,"formTarget",2),c([J("disabled",{waitUntilFirstUpdate:!0})],D.prototype,"handleDisabledChange",1);var np=L`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,It=class extends q{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(t){const e=Ut(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(t){const e=Ut(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(t){const e=Ut(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(t){const e=Ut(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const t=[...this.defaultSlot.assignedElements({flatten:!0})];t.forEach(e=>{const i=t.indexOf(e),r=Ut(e);r&&(r.toggleAttribute("data-sl-button-group__button",!0),r.toggleAttribute("data-sl-button-group__button--first",i===0),r.toggleAttribute("data-sl-button-group__button--inner",i>0&&i<t.length-1),r.toggleAttribute("data-sl-button-group__button--last",i===t.length-1),r.toggleAttribute("data-sl-button-group__button--radio",r.tagName.toLowerCase()==="sl-radio-button"))})}render(){return b`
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
    `}};It.styles=[st,np],c([H("slot")],It.prototype,"defaultSlot",2),c([I()],It.prototype,"disableRole",2),c([g()],It.prototype,"label",2);function Ut(t){var e;const i="sl-button, sl-radio-button";return(e=t.closest(i))!=null?e:t.querySelector(i)}var ap=L`
  :host {
    --size: 25rem;
    --header-spacing: var(--sl-spacing-large);
    --body-spacing: var(--sl-spacing-large);
    --footer-spacing: var(--sl-spacing-large);

    display: contents;
  }

  .drawer {
    top: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: hidden;
  }

  .drawer--contained {
    position: absolute;
    z-index: initial;
  }

  .drawer--fixed {
    position: fixed;
    z-index: var(--sl-z-index-drawer);
  }

  .drawer__panel {
    position: absolute;
    display: flex;
    flex-direction: column;
    z-index: 2;
    max-width: 100%;
    max-height: 100%;
    background-color: var(--sl-panel-background-color);
    box-shadow: var(--sl-shadow-x-large);
    overflow: auto;
    pointer-events: all;
  }

  .drawer__panel:focus {
    outline: none;
  }

  .drawer--top .drawer__panel {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .drawer--end .drawer__panel {
    top: 0;
    inset-inline-end: 0;
    bottom: auto;
    inset-inline-start: auto;
    width: var(--size);
    height: 100%;
  }

  .drawer--bottom .drawer__panel {
    top: auto;
    inset-inline-end: auto;
    bottom: 0;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .drawer--start .drawer__panel {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: var(--size);
    height: 100%;
  }

  .drawer__header {
    display: flex;
  }

  .drawer__title {
    flex: 1 1 auto;
    font: inherit;
    font-size: var(--sl-font-size-large);
    line-height: var(--sl-line-height-dense);
    padding: var(--header-spacing);
    margin: 0;
  }

  .drawer__header-actions {
    flex-shrink: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--sl-spacing-2x-small);
    padding: 0 var(--header-spacing);
  }

  .drawer__header-actions sl-icon-button,
  .drawer__header-actions ::slotted(sl-icon-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--sl-font-size-medium);
  }

  .drawer__body {
    flex: 1 1 auto;
    display: block;
    padding: var(--body-spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .drawer__footer {
    text-align: right;
    padding: var(--footer-spacing);
  }

  .drawer__footer ::slotted(sl-button:not(:last-of-type)) {
    margin-inline-end: var(--sl-spacing-x-small);
  }

  .drawer:not(.drawer--has-footer) .drawer__footer {
    display: none;
  }

  .drawer__overlay {
    display: block;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background-color: var(--sl-overlay-background-color);
    pointer-events: all;
  }

  .drawer--contained .drawer__overlay {
    display: none;
  }

  @media (forced-colors: active) {
    .drawer__panel {
      border: solid 1px var(--sl-color-neutral-0);
    }
  }
`;function*Si(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*W0(Si(t.shadowRoot.activeElement))))}function op(){return[...Si()].pop()}var Gl=new WeakMap;function Kl(t){let e=Gl.get(t);return e||(e=window.getComputedStyle(t,null),Gl.set(t,e)),e}function lp(t){if(typeof t.checkVisibility=="function")return t.checkVisibility({checkOpacity:!1,checkVisibilityCSS:!0});const e=Kl(t);return e.visibility!=="hidden"&&e.display!=="none"}function up(t){const e=Kl(t),{overflowY:i,overflowX:r}=e;return i==="scroll"||r==="scroll"?!0:i!=="auto"||r!=="auto"?!1:t.scrollHeight>t.clientHeight&&i==="auto"||t.scrollWidth>t.clientWidth&&r==="auto"}function dp(t){const e=t.tagName.toLowerCase(),i=Number(t.getAttribute("tabindex"));if(t.hasAttribute("tabindex")&&(isNaN(i)||i<=-1)||t.hasAttribute("disabled")||t.closest("[inert]"))return!1;if(e==="input"&&t.getAttribute("type")==="radio"){const n=t.getRootNode(),a=`input[type='radio'][name="${t.getAttribute("name")}"]`,o=n.querySelector(`${a}:checked`);return o?o===t:n.querySelector(a)===t}return lp(t)?(e==="audio"||e==="video")&&t.hasAttribute("controls")||t.hasAttribute("tabindex")||t.hasAttribute("contenteditable")&&t.getAttribute("contenteditable")!=="false"||["button","input","select","textarea","a","audio","video","summary","iframe"].includes(e)?!0:up(t):!1}function cp(t,e){var i;return((i=t.getRootNode({composed:!0}))==null?void 0:i.host)!==e}function Jl(t){const e=new WeakMap,i=[];function r(s){if(s instanceof Element){if(s.hasAttribute("inert")||s.closest("[inert]")||e.has(s))return;e.set(s,!0),!i.includes(s)&&dp(s)&&i.push(s),s instanceof HTMLSlotElement&&cp(s,t)&&s.assignedElements({flatten:!0}).forEach(n=>{r(n)}),s.shadowRoot!==null&&s.shadowRoot.mode==="open"&&r(s.shadowRoot)}for(const n of s.children)r(n)}return r(t),i.sort((s,n)=>{const a=Number(s.getAttribute("tabindex"))||0;return(Number(n.getAttribute("tabindex"))||0)-a})}var Vt=[],hp=class{constructor(t){this.tabDirection="forward",this.handleFocusIn=()=>{this.isActive()&&this.checkFocus()},this.handleKeyDown=e=>{var i;if(e.key!=="Tab"||this.isExternalActivated||!this.isActive())return;const r=op();if(this.previousFocus=r,this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus))return;e.shiftKey?this.tabDirection="backward":this.tabDirection="forward";const s=Jl(this.element);let n=s.findIndex(o=>o===r);this.previousFocus=this.currentFocus;const a=this.tabDirection==="forward"?1:-1;for(;;){n+a>=s.length?n=0:n+a<0?n=s.length-1:n+=a,this.previousFocus=this.currentFocus;const o=s[n];if(this.tabDirection==="backward"&&this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus)||o&&this.possiblyHasTabbableChildren(o))return;e.preventDefault(),this.currentFocus=o,(i=this.currentFocus)==null||i.focus({preventScroll:!1});const l=[...Si()];if(l.includes(this.currentFocus)||!l.includes(this.previousFocus))break}setTimeout(()=>this.checkFocus())},this.handleKeyUp=()=>{this.tabDirection="forward"},this.element=t,this.elementsWithTabbableControls=["iframe"]}activate(){Vt.push(this.element),document.addEventListener("focusin",this.handleFocusIn),document.addEventListener("keydown",this.handleKeyDown),document.addEventListener("keyup",this.handleKeyUp)}deactivate(){Vt=Vt.filter(t=>t!==this.element),this.currentFocus=null,document.removeEventListener("focusin",this.handleFocusIn),document.removeEventListener("keydown",this.handleKeyDown),document.removeEventListener("keyup",this.handleKeyUp)}isActive(){return Vt[Vt.length-1]===this.element}activateExternal(){this.isExternalActivated=!0}deactivateExternal(){this.isExternalActivated=!1}checkFocus(){if(this.isActive()&&!this.isExternalActivated){const t=Jl(this.element);if(!this.element.matches(":focus-within")){const e=t[0],i=t[t.length-1],r=this.tabDirection==="forward"?e:i;typeof r?.focus=="function"&&(this.currentFocus=r,r.focus({preventScroll:!1}))}}}possiblyHasTabbableChildren(t){return this.elementsWithTabbableControls.includes(t.tagName.toLowerCase())||t.hasAttribute("controls")}},Bi=new Set;function pp(){const t=document.documentElement.clientWidth;return Math.abs(window.innerWidth-t)}function fp(){const t=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(t)||!t?0:t}function Oi(t){if(Bi.add(t),!document.documentElement.classList.contains("sl-scroll-lock")){const e=pp()+fp();let i=getComputedStyle(document.documentElement).scrollbarGutter;(!i||i==="auto")&&(i="stable"),e<2&&(i=""),document.documentElement.style.setProperty("--sl-scroll-lock-gutter",i),document.documentElement.classList.add("sl-scroll-lock"),document.documentElement.style.setProperty("--sl-scroll-lock-size",`${e}px`)}}function Fi(t){Bi.delete(t),Bi.size===0&&(document.documentElement.classList.remove("sl-scroll-lock"),document.documentElement.style.removeProperty("--sl-scroll-lock-size"))}var vp=t=>{var e;const{activeElement:i}=document;i&&t.contains(i)&&((e=document.activeElement)==null||e.blur())},gp=L`
  :host {
    display: inline-block;
    color: var(--sl-color-neutral-600);
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--sl-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--sl-spacing-x-small);
    cursor: pointer;
    transition: var(--sl-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--sl-color-primary-600);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--sl-color-primary-700);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`,U=class extends q{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(t){this.disabled&&(t.preventDefault(),t.stopPropagation())}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=!!this.href,e=t?Ae`a`:Ae`button`;return $e`
      <${e}
        part="base"
        class=${pt({"icon-button":!0,"icon-button--disabled":!t&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${_(t?void 0:this.disabled)}
        type=${_(t?void 0:"button")}
        href=${_(t?this.href:void 0)}
        target=${_(t?this.target:void 0)}
        download=${_(t?this.download:void 0)}
        rel=${_(t&&this.target?"noreferrer noopener":void 0)}
        role=${_(t?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        aria-label="${this.label}"
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <sl-icon
          class="icon-button__icon"
          name=${_(this.name)}
          library=${_(this.library)}
          src=${_(this.src)}
          aria-hidden="true"
        ></sl-icon>
      </${e}>
    `}};U.styles=[st,gp],U.dependencies={"sl-icon":Z},c([H(".icon-button")],U.prototype,"button",2),c([I()],U.prototype,"hasFocus",2),c([g()],U.prototype,"name",2),c([g()],U.prototype,"library",2),c([g()],U.prototype,"src",2),c([g()],U.prototype,"href",2),c([g()],U.prototype,"target",2),c([g()],U.prototype,"download",2),c([g()],U.prototype,"label",2),c([g({type:Boolean,reflect:!0})],U.prototype,"disabled",2);var Zl=new Map,mp=new WeakMap;function bp(t){return t??{keyframes:[],options:{duration:0}}}function Xl(t,e){return e.toLowerCase()==="rtl"?{keyframes:t.rtlKeyframes||t.keyframes,options:t.options}:t}function X(t,e){Zl.set(t,bp(e))}function Wt(t,e,i){const r=mp.get(t);if(r?.[e])return Xl(r[e],i.dir);const s=Zl.get(e);return s?Xl(s,i.dir):{keyframes:[],options:{duration:0}}}function Yl(t,e){return new Promise(i=>{function r(s){s.target===t&&(t.removeEventListener(e,r),i())}t.addEventListener(e,r)})}function Ht(t,e,i){return new Promise(r=>{if(i?.duration===1/0)throw new Error("Promise-based animations must be finite.");const s=t.animate(e,yi(Et({},i),{duration:wp()?0:i.duration}));s.addEventListener("cancel",r,{once:!0}),s.addEventListener("finish",r,{once:!0})})}function wp(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ke(t){return Promise.all(t.getAnimations().map(e=>new Promise(i=>{e.cancel(),requestAnimationFrame(i)})))}function Ql(t){return t.charAt(0).toUpperCase()+t.slice(1)}var V=class extends q{constructor(){super(...arguments),this.hasSlotController=new Ce(this,"footer"),this.localize=new ye(this),this.modal=new hp(this),this.open=!1,this.label="",this.placement="end",this.contained=!1,this.noHeader=!1,this.handleDocumentKeyDown=t=>{this.contained||t.key==="Escape"&&this.modal.isActive()&&this.open&&(t.stopImmediatePropagation(),this.requestClose("keyboard"))}}firstUpdated(){this.drawer.hidden=!this.open,this.open&&(this.addOpenListeners(),this.contained||(this.modal.activate(),Oi(this)))}disconnectedCallback(){super.disconnectedCallback(),Fi(this),this.removeOpenListeners()}requestClose(t){if(this.emit("sl-request-close",{cancelable:!0,detail:{source:t}}).defaultPrevented){const i=Wt(this,"drawer.denyClose",{dir:this.localize.dir()});Ht(this.panel,i.keyframes,i.options);return}this.hide()}addOpenListeners(){var t;"CloseWatcher"in window?((t=this.closeWatcher)==null||t.destroy(),this.contained||(this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>this.requestClose("keyboard"))):document.addEventListener("keydown",this.handleDocumentKeyDown)}removeOpenListeners(){var t;document.removeEventListener("keydown",this.handleDocumentKeyDown),(t=this.closeWatcher)==null||t.destroy()}async handleOpenChange(){if(this.open){this.emit("sl-show"),this.addOpenListeners(),this.originalTrigger=document.activeElement,this.contained||(this.modal.activate(),Oi(this));const t=this.querySelector("[autofocus]");t&&t.removeAttribute("autofocus"),await Promise.all([ke(this.drawer),ke(this.overlay)]),this.drawer.hidden=!1,requestAnimationFrame(()=>{this.emit("sl-initial-focus",{cancelable:!0}).defaultPrevented||(t?t.focus({preventScroll:!0}):this.panel.focus({preventScroll:!0})),t&&t.setAttribute("autofocus","")});const e=Wt(this,`drawer.show${Ql(this.placement)}`,{dir:this.localize.dir()}),i=Wt(this,"drawer.overlay.show",{dir:this.localize.dir()});await Promise.all([Ht(this.panel,e.keyframes,e.options),Ht(this.overlay,i.keyframes,i.options)]),this.emit("sl-after-show")}else{vp(this),this.emit("sl-hide"),this.removeOpenListeners(),this.contained||(this.modal.deactivate(),Fi(this)),await Promise.all([ke(this.drawer),ke(this.overlay)]);const t=Wt(this,`drawer.hide${Ql(this.placement)}`,{dir:this.localize.dir()}),e=Wt(this,"drawer.overlay.hide",{dir:this.localize.dir()});await Promise.all([Ht(this.overlay,e.keyframes,e.options).then(()=>{this.overlay.hidden=!0}),Ht(this.panel,t.keyframes,t.options).then(()=>{this.panel.hidden=!0})]),this.drawer.hidden=!0,this.overlay.hidden=!1,this.panel.hidden=!1;const i=this.originalTrigger;typeof i?.focus=="function"&&setTimeout(()=>i.focus()),this.emit("sl-after-hide")}}handleNoModalChange(){this.open&&!this.contained&&(this.modal.activate(),Oi(this)),this.open&&this.contained&&(this.modal.deactivate(),Fi(this))}async show(){if(!this.open)return this.open=!0,Yl(this,"sl-after-show")}async hide(){if(this.open)return this.open=!1,Yl(this,"sl-after-hide")}render(){return b`
      <div
        part="base"
        class=${pt({drawer:!0,"drawer--open":this.open,"drawer--top":this.placement==="top","drawer--end":this.placement==="end","drawer--bottom":this.placement==="bottom","drawer--start":this.placement==="start","drawer--contained":this.contained,"drawer--fixed":!this.contained,"drawer--rtl":this.localize.dir()==="rtl","drawer--has-footer":this.hasSlotController.test("footer")})}
      >
        <div part="overlay" class="drawer__overlay" @click=${()=>this.requestClose("overlay")} tabindex="-1"></div>

        <div
          part="panel"
          class="drawer__panel"
          role="dialog"
          aria-modal="true"
          aria-hidden=${this.open?"false":"true"}
          aria-label=${_(this.noHeader?this.label:void 0)}
          aria-labelledby=${_(this.noHeader?void 0:"title")}
          tabindex="0"
        >
          ${this.noHeader?"":b`
                <header part="header" class="drawer__header">
                  <h2 part="title" class="drawer__title" id="title">
                    <!-- If there's no label, use an invisible character to prevent the header from collapsing -->
                    <slot name="label"> ${this.label.length>0?this.label:"\uFEFF"} </slot>
                  </h2>
                  <div part="header-actions" class="drawer__header-actions">
                    <slot name="header-actions"></slot>
                    <sl-icon-button
                      part="close-button"
                      exportparts="base:close-button__base"
                      class="drawer__close"
                      name="x-lg"
                      label=${this.localize.term("close")}
                      library="system"
                      @click=${()=>this.requestClose("close-button")}
                    ></sl-icon-button>
                  </div>
                </header>
              `}

          <slot part="body" class="drawer__body"></slot>

          <footer part="footer" class="drawer__footer">
            <slot name="footer"></slot>
          </footer>
        </div>
      </div>
    `}};V.styles=[st,ap],V.dependencies={"sl-icon-button":U},c([H(".drawer")],V.prototype,"drawer",2),c([H(".drawer__panel")],V.prototype,"panel",2),c([H(".drawer__overlay")],V.prototype,"overlay",2),c([g({type:Boolean,reflect:!0})],V.prototype,"open",2),c([g({reflect:!0})],V.prototype,"label",2),c([g({reflect:!0})],V.prototype,"placement",2),c([g({type:Boolean,reflect:!0})],V.prototype,"contained",2),c([g({attribute:"no-header",type:Boolean,reflect:!0})],V.prototype,"noHeader",2),c([J("open",{waitUntilFirstUpdate:!0})],V.prototype,"handleOpenChange",1),c([J("contained",{waitUntilFirstUpdate:!0})],V.prototype,"handleNoModalChange",1),X("drawer.showTop",{keyframes:[{opacity:0,translate:"0 -100%"},{opacity:1,translate:"0 0"}],options:{duration:250,easing:"ease"}}),X("drawer.hideTop",{keyframes:[{opacity:1,translate:"0 0"},{opacity:0,translate:"0 -100%"}],options:{duration:250,easing:"ease"}}),X("drawer.showEnd",{keyframes:[{opacity:0,translate:"100%"},{opacity:1,translate:"0"}],rtlKeyframes:[{opacity:0,translate:"-100%"},{opacity:1,translate:"0"}],options:{duration:250,easing:"ease"}}),X("drawer.hideEnd",{keyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"100%"}],rtlKeyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"-100%"}],options:{duration:250,easing:"ease"}}),X("drawer.showBottom",{keyframes:[{opacity:0,translate:"0 100%"},{opacity:1,translate:"0 0"}],options:{duration:250,easing:"ease"}}),X("drawer.hideBottom",{keyframes:[{opacity:1,translate:"0 0"},{opacity:0,translate:"0 100%"}],options:{duration:250,easing:"ease"}}),X("drawer.showStart",{keyframes:[{opacity:0,translate:"-100%"},{opacity:1,translate:"0"}],rtlKeyframes:[{opacity:0,translate:"100%"},{opacity:1,translate:"0"}],options:{duration:250,easing:"ease"}}),X("drawer.hideStart",{keyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"-100%"}],rtlKeyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"100%"}],options:{duration:250,easing:"ease"}}),X("drawer.denyClose",{keyframes:[{scale:1},{scale:1.01},{scale:1}],options:{duration:250}}),X("drawer.overlay.show",{keyframes:[{opacity:0},{opacity:1}],options:{duration:250}}),X("drawer.overlay.hide",{keyframes:[{opacity:1},{opacity:0}],options:{duration:250}});var yp=L`
  :host {
    display: block;
  }

  .input {
    flex: 1 1 auto;
    display: inline-flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    width: 100%;
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-input-font-weight);
    letter-spacing: var(--sl-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: text;
    transition:
      var(--sl-transition-fast) color,
      var(--sl-transition-fast) border,
      var(--sl-transition-fast) box-shadow,
      var(--sl-transition-fast) background-color;
  }

  /* Standard inputs */
  .input--standard {
    background-color: var(--sl-input-background-color);
    border: solid var(--sl-input-border-width) var(--sl-input-border-color);
  }

  .input--standard:hover:not(.input--disabled) {
    background-color: var(--sl-input-background-color-hover);
    border-color: var(--sl-input-border-color-hover);
  }

  .input--standard.input--focused:not(.input--disabled) {
    background-color: var(--sl-input-background-color-focus);
    border-color: var(--sl-input-border-color-focus);
    box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-input-focus-ring-color);
  }

  .input--standard.input--focused:not(.input--disabled) .input__control {
    color: var(--sl-input-color-focus);
  }

  .input--standard.input--disabled {
    background-color: var(--sl-input-background-color-disabled);
    border-color: var(--sl-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input--standard.input--disabled .input__control {
    color: var(--sl-input-color-disabled);
  }

  .input--standard.input--disabled .input__control::placeholder {
    color: var(--sl-input-placeholder-color-disabled);
  }

  /* Filled inputs */
  .input--filled {
    border: none;
    background-color: var(--sl-input-filled-background-color);
    color: var(--sl-input-color);
  }

  .input--filled:hover:not(.input--disabled) {
    background-color: var(--sl-input-filled-background-color-hover);
  }

  .input--filled.input--focused:not(.input--disabled) {
    background-color: var(--sl-input-filled-background-color-focus);
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .input--filled.input--disabled {
    background-color: var(--sl-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input__control {
    flex: 1 1 auto;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    min-width: 0;
    height: 100%;
    color: var(--sl-input-color);
    border: none;
    background: inherit;
    box-shadow: none;
    padding: 0;
    margin: 0;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .input__control::-webkit-search-decoration,
  .input__control::-webkit-search-cancel-button,
  .input__control::-webkit-search-results-button,
  .input__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .input__control:-webkit-autofill,
  .input__control:-webkit-autofill:hover,
  .input__control:-webkit-autofill:focus,
  .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--sl-input-height-large) var(--sl-input-background-color-hover) inset !important;
    -webkit-text-fill-color: var(--sl-color-primary-500);
    caret-color: var(--sl-input-color);
  }

  .input--filled .input__control:-webkit-autofill,
  .input--filled .input__control:-webkit-autofill:hover,
  .input--filled .input__control:-webkit-autofill:focus,
  .input--filled .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--sl-input-height-large) var(--sl-input-filled-background-color) inset !important;
  }

  .input__control::placeholder {
    color: var(--sl-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  .input:hover:not(.input--disabled) .input__control {
    color: var(--sl-input-color-hover);
  }

  .input__control:focus {
    outline: none;
  }

  .input__prefix,
  .input__suffix {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;
  }

  .input__prefix ::slotted(sl-icon),
  .input__suffix ::slotted(sl-icon) {
    color: var(--sl-input-icon-color);
  }

  /*
   * Size modifiers
   */

  .input--small {
    border-radius: var(--sl-input-border-radius-small);
    font-size: var(--sl-input-font-size-small);
    height: var(--sl-input-height-small);
  }

  .input--small .input__control {
    height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    padding: 0 var(--sl-input-spacing-small);
  }

  .input--small .input__clear,
  .input--small .input__password-toggle {
    width: calc(1em + var(--sl-input-spacing-small) * 2);
  }

  .input--small .input__prefix ::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-small);
  }

  .input--small .input__suffix ::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-small);
  }

  .input--medium {
    border-radius: var(--sl-input-border-radius-medium);
    font-size: var(--sl-input-font-size-medium);
    height: var(--sl-input-height-medium);
  }

  .input--medium .input__control {
    height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    padding: 0 var(--sl-input-spacing-medium);
  }

  .input--medium .input__clear,
  .input--medium .input__password-toggle {
    width: calc(1em + var(--sl-input-spacing-medium) * 2);
  }

  .input--medium .input__prefix ::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-medium);
  }

  .input--medium .input__suffix ::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-medium);
  }

  .input--large {
    border-radius: var(--sl-input-border-radius-large);
    font-size: var(--sl-input-font-size-large);
    height: var(--sl-input-height-large);
  }

  .input--large .input__control {
    height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    padding: 0 var(--sl-input-spacing-large);
  }

  .input--large .input__clear,
  .input--large .input__password-toggle {
    width: calc(1em + var(--sl-input-spacing-large) * 2);
  }

  .input--large .input__prefix ::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-large);
  }

  .input--large .input__suffix ::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-large);
  }

  /*
   * Pill modifier
   */

  .input--pill.input--small {
    border-radius: var(--sl-input-height-small);
  }

  .input--pill.input--medium {
    border-radius: var(--sl-input-height-medium);
  }

  .input--pill.input--large {
    border-radius: var(--sl-input-height-large);
  }

  /*
   * Clearable + Password Toggle
   */

  .input__clear,
  .input__password-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--sl-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--sl-transition-fast) color;
    cursor: pointer;
  }

  .input__clear:hover,
  .input__password-toggle:hover {
    color: var(--sl-input-icon-color-hover);
  }

  .input__clear:focus,
  .input__password-toggle:focus {
    outline: none;
  }

  /* Don't show the browser's password toggle in Edge */
  ::-ms-reveal {
    display: none;
  }

  /* Hide the built-in number spinner */
  .input--no-spin-buttons input[type='number']::-webkit-outer-spin-button,
  .input--no-spin-buttons input[type='number']::-webkit-inner-spin-button {
    -webkit-appearance: none;
    display: none;
  }

  .input--no-spin-buttons input[type='number'] {
    -moz-appearance: textfield;
  }
`,tu=(t="value")=>(e,i)=>{const r=e.constructor,s=r.prototype.attributeChangedCallback;r.prototype.attributeChangedCallback=function(n,a,o){var l;const d=r.getPropertyOptions(t),m=typeof d.attribute=="string"?d.attribute:t;if(n===m){const u=d.converter||vt,h=(typeof u=="function"?u:(l=u?.fromAttribute)!=null?l:vt.fromAttribute)(o,d.type);this[t]!==h&&(this[i]=h)}s.call(this,n,a,o)}},eu=L`
  .form-control .form-control__label {
    display: none;
  }

  .form-control .form-control__help-text {
    display: none;
  }

  /* Label */
  .form-control--has-label .form-control__label {
    display: inline-block;
    color: var(--sl-input-label-color);
    margin-bottom: var(--sl-spacing-3x-small);
  }

  .form-control--has-label.form-control--small .form-control__label {
    font-size: var(--sl-input-label-font-size-small);
  }

  .form-control--has-label.form-control--medium .form-control__label {
    font-size: var(--sl-input-label-font-size-medium);
  }

  .form-control--has-label.form-control--large .form-control__label {
    font-size: var(--sl-input-label-font-size-large);
  }

  :host([required]) .form-control--has-label .form-control__label::after {
    content: var(--sl-input-required-content);
    margin-inline-start: var(--sl-input-required-content-offset);
    color: var(--sl-input-required-content-color);
  }

  /* Help text */
  .form-control--has-help-text .form-control__help-text {
    display: block;
    color: var(--sl-input-help-text-color);
    margin-top: var(--sl-spacing-3x-small);
  }

  .form-control--has-help-text.form-control--small .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-small);
  }

  .form-control--has-help-text.form-control--medium .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-medium);
  }

  .form-control--has-help-text.form-control--large .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-large);
  }

  .form-control--has-help-text.form-control--radio-group .form-control__help-text {
    margin-top: var(--sl-spacing-2x-small);
  }
`,x=class extends q{constructor(){super(...arguments),this.formControlController=new xi(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new Ce(this,"help-text","label"),this.localize=new ye(this),this.hasFocus=!1,this.title="",this.__numberInput=Object.assign(document.createElement("input"),{type:"number"}),this.__dateInput=Object.assign(document.createElement("input"),{type:"date"}),this.type="text",this.name="",this.value="",this.defaultValue="",this.size="medium",this.filled=!1,this.pill=!1,this.label="",this.helpText="",this.clearable=!1,this.disabled=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form="",this.required=!1,this.spellcheck=!0}get valueAsDate(){var t;return this.__dateInput.type=this.type,this.__dateInput.value=this.value,((t=this.input)==null?void 0:t.valueAsDate)||this.__dateInput.valueAsDate}set valueAsDate(t){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=t,this.value=this.__dateInput.value}get valueAsNumber(){var t;return this.__numberInput.value=this.value,((t=this.input)==null?void 0:t.valueAsNumber)||this.__numberInput.valueAsNumber}set valueAsNumber(t){this.__numberInput.valueAsNumber=t,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.emit("sl-change")}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit("sl-input")}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}handleKeyDown(t){const e=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!e&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,i="none"){this.input.setSelectionRange(t,e,i)}setRangeText(t,e,i,r="preserve"){const s=e??this.input.selectionStart,n=i??this.input.selectionEnd;this.input.setRangeText(t,s,n,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){const t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,r=this.helpText?!0:!!e,n=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value=="number"||this.value.length>0);return b`
      <div
        part="form-control"
        class=${pt({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${i?"false":"true"}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${pt({input:!0,"input--small":this.size==="small","input--medium":this.size==="medium","input--large":this.size==="large","input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
          >
            <span part="prefix" class="input__prefix">
              <slot name="prefix"></slot>
            </span>

            <input
              part="input"
              id="input"
              class="input__control"
              type=${this.type==="password"&&this.passwordVisible?"text":this.type}
              title=${this.title}
              name=${_(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${_(this.placeholder)}
              minlength=${_(this.minlength)}
              maxlength=${_(this.maxlength)}
              min=${_(this.min)}
              max=${_(this.max)}
              step=${_(this.step)}
              .value=${rt(this.value)}
              autocapitalize=${_(this.autocapitalize)}
              autocomplete=${_(this.autocomplete)}
              autocorrect=${_(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${_(this.pattern)}
              enterkeyhint=${_(this.enterkeyhint)}
              inputmode=${_(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @invalid=${this.handleInvalid}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${n?b`
                  <button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    aria-label=${this.localize.term("clearEntry")}
                    @click=${this.handleClearClick}
                    tabindex="-1"
                  >
                    <slot name="clear-icon">
                      <sl-icon name="x-circle-fill" library="system"></sl-icon>
                    </slot>
                  </button>
                `:""}
            ${this.passwordToggle&&!this.disabled?b`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?"hidePassword":"showPassword")}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?b`
                          <slot name="show-password-icon">
                            <sl-icon name="eye-slash" library="system"></sl-icon>
                          </slot>
                        `:b`
                          <slot name="hide-password-icon">
                            <sl-icon name="eye" library="system"></sl-icon>
                          </slot>
                        `}
                  </button>
                `:""}

            <span part="suffix" class="input__suffix">
              <slot name="suffix"></slot>
            </span>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};x.styles=[st,eu,yp],x.dependencies={"sl-icon":Z},c([H(".input__control")],x.prototype,"input",2),c([I()],x.prototype,"hasFocus",2),c([g()],x.prototype,"title",2),c([g({reflect:!0})],x.prototype,"type",2),c([g()],x.prototype,"name",2),c([g()],x.prototype,"value",2),c([tu()],x.prototype,"defaultValue",2),c([g({reflect:!0})],x.prototype,"size",2),c([g({type:Boolean,reflect:!0})],x.prototype,"filled",2),c([g({type:Boolean,reflect:!0})],x.prototype,"pill",2),c([g()],x.prototype,"label",2),c([g({attribute:"help-text"})],x.prototype,"helpText",2),c([g({type:Boolean})],x.prototype,"clearable",2),c([g({type:Boolean,reflect:!0})],x.prototype,"disabled",2),c([g()],x.prototype,"placeholder",2),c([g({type:Boolean,reflect:!0})],x.prototype,"readonly",2),c([g({attribute:"password-toggle",type:Boolean})],x.prototype,"passwordToggle",2),c([g({attribute:"password-visible",type:Boolean})],x.prototype,"passwordVisible",2),c([g({attribute:"no-spin-buttons",type:Boolean})],x.prototype,"noSpinButtons",2),c([g({reflect:!0})],x.prototype,"form",2),c([g({type:Boolean,reflect:!0})],x.prototype,"required",2),c([g()],x.prototype,"pattern",2),c([g({type:Number})],x.prototype,"minlength",2),c([g({type:Number})],x.prototype,"maxlength",2),c([g()],x.prototype,"min",2),c([g()],x.prototype,"max",2),c([g()],x.prototype,"step",2),c([g()],x.prototype,"autocapitalize",2),c([g()],x.prototype,"autocorrect",2),c([g()],x.prototype,"autocomplete",2),c([g({type:Boolean})],x.prototype,"autofocus",2),c([g()],x.prototype,"enterkeyhint",2),c([g({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],x.prototype,"spellcheck",2),c([g()],x.prototype,"inputmode",2),c([J("disabled",{waitUntilFirstUpdate:!0})],x.prototype,"handleDisabledChange",1),c([J("step",{waitUntilFirstUpdate:!0})],x.prototype,"handleStepChange",1),c([J("value",{waitUntilFirstUpdate:!0})],x.prototype,"handleValueChange",1);var _p=L`
  :host {
    display: block;
  }

  .textarea {
    display: grid;
    align-items: center;
    position: relative;
    width: 100%;
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-input-font-weight);
    line-height: var(--sl-line-height-normal);
    letter-spacing: var(--sl-input-letter-spacing);
    vertical-align: middle;
    transition:
      var(--sl-transition-fast) color,
      var(--sl-transition-fast) border,
      var(--sl-transition-fast) box-shadow,
      var(--sl-transition-fast) background-color;
    cursor: text;
  }

  /* Standard textareas */
  .textarea--standard {
    background-color: var(--sl-input-background-color);
    border: solid var(--sl-input-border-width) var(--sl-input-border-color);
  }

  .textarea--standard:hover:not(.textarea--disabled) {
    background-color: var(--sl-input-background-color-hover);
    border-color: var(--sl-input-border-color-hover);
  }
  .textarea--standard:hover:not(.textarea--disabled) .textarea__control {
    color: var(--sl-input-color-hover);
  }

  .textarea--standard.textarea--focused:not(.textarea--disabled) {
    background-color: var(--sl-input-background-color-focus);
    border-color: var(--sl-input-border-color-focus);
    color: var(--sl-input-color-focus);
    box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-input-focus-ring-color);
  }

  .textarea--standard.textarea--focused:not(.textarea--disabled) .textarea__control {
    color: var(--sl-input-color-focus);
  }

  .textarea--standard.textarea--disabled {
    background-color: var(--sl-input-background-color-disabled);
    border-color: var(--sl-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .textarea__control,
  .textarea__size-adjuster {
    grid-area: 1 / 1 / 2 / 2;
  }

  .textarea__size-adjuster {
    visibility: hidden;
    pointer-events: none;
    opacity: 0;
  }

  .textarea--standard.textarea--disabled .textarea__control {
    color: var(--sl-input-color-disabled);
  }

  .textarea--standard.textarea--disabled .textarea__control::placeholder {
    color: var(--sl-input-placeholder-color-disabled);
  }

  /* Filled textareas */
  .textarea--filled {
    border: none;
    background-color: var(--sl-input-filled-background-color);
    color: var(--sl-input-color);
  }

  .textarea--filled:hover:not(.textarea--disabled) {
    background-color: var(--sl-input-filled-background-color-hover);
  }

  .textarea--filled.textarea--focused:not(.textarea--disabled) {
    background-color: var(--sl-input-filled-background-color-focus);
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .textarea--filled.textarea--disabled {
    background-color: var(--sl-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .textarea__control {
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: 1.4;
    color: var(--sl-input-color);
    border: none;
    background: none;
    box-shadow: none;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .textarea__control::-webkit-search-decoration,
  .textarea__control::-webkit-search-cancel-button,
  .textarea__control::-webkit-search-results-button,
  .textarea__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .textarea__control::placeholder {
    color: var(--sl-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  .textarea__control:focus {
    outline: none;
  }

  /*
   * Size modifiers
   */

  .textarea--small {
    border-radius: var(--sl-input-border-radius-small);
    font-size: var(--sl-input-font-size-small);
  }

  .textarea--small .textarea__control {
    padding: 0.5em var(--sl-input-spacing-small);
  }

  .textarea--medium {
    border-radius: var(--sl-input-border-radius-medium);
    font-size: var(--sl-input-font-size-medium);
  }

  .textarea--medium .textarea__control {
    padding: 0.5em var(--sl-input-spacing-medium);
  }

  .textarea--large {
    border-radius: var(--sl-input-border-radius-large);
    font-size: var(--sl-input-font-size-large);
  }

  .textarea--large .textarea__control {
    padding: 0.5em var(--sl-input-spacing-large);
  }

  /*
   * Resize types
   */

  .textarea--resize-none .textarea__control {
    resize: none;
  }

  .textarea--resize-vertical .textarea__control {
    resize: vertical;
  }

  .textarea--resize-auto .textarea__control {
    height: auto;
    resize: none;
    overflow-y: hidden;
  }
`,$=class extends q{constructor(){super(...arguments),this.formControlController=new xi(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new Ce(this,"help-text","label"),this.hasFocus=!1,this.title="",this.name="",this.value="",this.size="medium",this.filled=!1,this.label="",this.helpText="",this.placeholder="",this.rows=4,this.resize="vertical",this.disabled=!1,this.readonly=!1,this.form="",this.required=!1,this.spellcheck=!0,this.defaultValue=""}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.setTextareaHeight()),this.updateComplete.then(()=>{this.setTextareaHeight(),this.resizeObserver.observe(this.input)})}firstUpdated(){this.formControlController.updateValidity()}disconnectedCallback(){var t;super.disconnectedCallback(),this.input&&((t=this.resizeObserver)==null||t.unobserve(this.input))}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.setTextareaHeight(),this.emit("sl-change")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.emit("sl-input")}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}setTextareaHeight(){this.resize==="auto"?(this.sizeAdjuster.style.height=`${this.input.clientHeight}px`,this.input.style.height="auto",this.input.style.height=`${this.input.scrollHeight}px`):this.input.style.height=""}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleRowsChange(){this.setTextareaHeight()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity(),this.setTextareaHeight()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(t){if(t){typeof t.top=="number"&&(this.input.scrollTop=t.top),typeof t.left=="number"&&(this.input.scrollLeft=t.left);return}return{top:this.input.scrollTop,left:this.input.scrollTop}}setSelectionRange(t,e,i="none"){this.input.setSelectionRange(t,e,i)}setRangeText(t,e,i,r="preserve"){const s=e??this.input.selectionStart,n=i??this.input.selectionEnd;this.input.setRangeText(t,s,n,r),this.value!==this.input.value&&(this.value=this.input.value,this.setTextareaHeight())}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){const t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,r=this.helpText?!0:!!e;return b`
      <div
        part="form-control"
        class=${pt({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${i?"false":"true"}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${pt({textarea:!0,"textarea--small":this.size==="small","textarea--medium":this.size==="medium","textarea--large":this.size==="large","textarea--standard":!this.filled,"textarea--filled":this.filled,"textarea--disabled":this.disabled,"textarea--focused":this.hasFocus,"textarea--empty":!this.value,"textarea--resize-none":this.resize==="none","textarea--resize-vertical":this.resize==="vertical","textarea--resize-auto":this.resize==="auto"})}
          >
            <textarea
              part="textarea"
              id="input"
              class="textarea__control"
              title=${this.title}
              name=${_(this.name)}
              .value=${rt(this.value)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${_(this.placeholder)}
              rows=${_(this.rows)}
              minlength=${_(this.minlength)}
              maxlength=${_(this.maxlength)}
              autocapitalize=${_(this.autocapitalize)}
              autocorrect=${_(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${_(this.spellcheck)}
              enterkeyhint=${_(this.enterkeyhint)}
              inputmode=${_(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @invalid=${this.handleInvalid}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            ></textarea>
            <!-- This "adjuster" exists to prevent layout shifting. https://github.com/shoelace-style/shoelace/issues/2180 -->
            <div part="textarea-adjuster" class="textarea__size-adjuster" ?hidden=${this.resize!=="auto"}></div>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};$.styles=[st,eu,_p],c([H(".textarea__control")],$.prototype,"input",2),c([H(".textarea__size-adjuster")],$.prototype,"sizeAdjuster",2),c([I()],$.prototype,"hasFocus",2),c([g()],$.prototype,"title",2),c([g()],$.prototype,"name",2),c([g()],$.prototype,"value",2),c([g({reflect:!0})],$.prototype,"size",2),c([g({type:Boolean,reflect:!0})],$.prototype,"filled",2),c([g()],$.prototype,"label",2),c([g({attribute:"help-text"})],$.prototype,"helpText",2),c([g()],$.prototype,"placeholder",2),c([g({type:Number})],$.prototype,"rows",2),c([g()],$.prototype,"resize",2),c([g({type:Boolean,reflect:!0})],$.prototype,"disabled",2),c([g({type:Boolean,reflect:!0})],$.prototype,"readonly",2),c([g({reflect:!0})],$.prototype,"form",2),c([g({type:Boolean,reflect:!0})],$.prototype,"required",2),c([g({type:Number})],$.prototype,"minlength",2),c([g({type:Number})],$.prototype,"maxlength",2),c([g()],$.prototype,"autocapitalize",2),c([g()],$.prototype,"autocorrect",2),c([g()],$.prototype,"autocomplete",2),c([g({type:Boolean})],$.prototype,"autofocus",2),c([g()],$.prototype,"enterkeyhint",2),c([g({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],$.prototype,"spellcheck",2),c([g()],$.prototype,"inputmode",2),c([tu()],$.prototype,"defaultValue",2),c([J("disabled",{waitUntilFirstUpdate:!0})],$.prototype,"handleDisabledChange",1),c([J("rows",{waitUntilFirstUpdate:!0})],$.prototype,"handleRowsChange",1),c([J("value",{waitUntilFirstUpdate:!0})],$.prototype,"handleValueChange",1);var xp=L`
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
`,Cp=L`
	:host {
		--sl-input-height-small: 1.9rem;
		--sl-input-border-color: var(--applet-border);
		--sl-input-label-color: var(--sl-color-neutral-700, #405163);
		--sl-input-label-font-size-small: .75rem;
	}
	:is(sl-input, sl-select, sl-textarea) {
		min-inline-size: 0;
		inline-size: 100%;
		--sl-input-spacing-small: var(--sl-spacing-x-small);
	}
	sl-select::part(display-input) { text-overflow: ellipsis; }
`,Ep=L`
	:host { inline-size: max-content; }
	.launch { flex: 1; }
	.drawer-shell {
		box-sizing: border-box;
		position: fixed;
		inset: 0 0 0 auto;
		margin: 0;
		inline-size: min(66.667dvw, 100%);
		block-size: 100dvh;
		max-block-size: none;
		padding: 0;
		border: 0;
		background: transparent;
		overflow: visible;
	}
	sl-drawer { --size: 100%; --body-spacing: 0; --sl-panel-background-color: #f8f9fa; }
	sl-drawer::part(panel) {
		border-inline-start: 1px solid var(--applet-border);
		box-shadow: -8px 0 32px #202e3d26;
		color: var(--sl-color-neutral-900, #202835);
		overflow: hidden;
	}
	sl-drawer::part(base) { overflow: visible; }
	sl-drawer::part(body) { min-block-size: 0; display: flex; flex-direction: column; overflow: hidden; }
	@media (max-width: 520px) { .drawer-shell { inline-size: 96dvw; } }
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
		flex: 1;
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
	sl-textarea::part(form-control-label), .table-wrap sl-input::part(form-control-label) {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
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
`,At={free:{name:["Freie Notizen","Free notes"],sections:[["Notizen","Notes"]]},experiment:{name:["Versuchsprotokoll","Experiment report"],sections:[["Fragestellung","Research question"],["Vermutung","Hypothesis"],["Aufbau und Durchf\xFChrung","Setup and procedure"],["Beobachtungen und Messwerte","Observations and measurements"],["Auswertung","Evaluation"]]},source:{name:["Quellenanalyse","Source analysis"],sections:[["Herkunft","Origin"],["Kernaussage","Main claim"],["Belege","Evidence"],["Einordnung","Context"]]},comparison:{name:["Vergleich","Comparison"],sections:[["Vergleichskriterien","Comparison criteria"],["Befunde zu A","Findings for A"],["Befunde zu B","Findings for B"],["Gemeinsamkeiten und Unterschiede","Similarities and differences"],["Fazit","Conclusion"]]},media:{name:["Text oder Medien erschlie\xDFen","Analyse text or media"],sections:[["Kernaussage","Main idea"],["Wichtige Stelle","Key passage"],["Eigene Erkl\xE4rung","My explanation"],["Offene Frage","Open question"]]},solution:{name:["L\xF6sungsweg dokumentieren","Document a solution"],sections:[["Gegeben und gesucht","Known and unknown"],["Ansatz","Method"],["Rechenweg oder Skizze","Calculation or sketch"],["Ergebnispr\xFCfung","Check the result"]]},reflection:{name:["Lernreflexion","Learning reflection"],sections:[["Das habe ich verstanden","What I understood"],["Hier bin ich unsicher","What I am unsure about"],["N\xE4chster Schritt","Next step"]]}},Ap=Object.keys(At).map(t=>{const[e,i]=At[t].name;return{value:t,label:{_:i,de:e,"de-DE":e}}});function $p(t,e,i){if(e)try{const{base:r,sections:s}=JSON.parse(e);if(r===t&&Array.isArray(s)&&s.length&&s.every(n=>n&&typeof n.id=="string"&&typeof n.title=="string"&&(n.prompt===void 0||typeof n.prompt=="string")&&(n.columns===void 0||Array.isArray(n.columns)&&n.columns.every(a=>typeof a=="string"))))return s}catch{}return(At[t]??At.free).sections.map((r,s)=>({id:`${t}-${s}`,title:r[i==="de"?0:1]}))}var iu={text:"",strokes:[],rows:[]},kp=Zt`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
	<path d="M4 20l4.5-1 11-11-3.5-3.5-11 11L4 20zm10.5-14L18 9.5"/>
</svg>`,ru,su,nu,au,ou,lu,uu,du,cu,hu,zi,pu,E,Ti,ji,Pi,Ni,Li,Mi,Ri,Ii,Ui,Vi;pu=[H0("webwriter-applet-notes")];var N=class mu extends(zi=O0(vl,{template:{type:"select",default:"free",label:{_:"Note template",de:"Notizvorlage"},options:Ap}}),hu=[g({attribute:"template-layout",reflect:!0})],cu=[I()],du=[I()],uu=[I()],lu=[I()],ou=[I()],au=[I()],nu=[H(".drawer-shell")],su=[H("sl-drawer")],ru=[H(".launch")],zi){constructor(){super(...arguments),Y(this,Ti,O(E,8,this,"")),O(E,11,this),Y(this,ji,O(E,12,this,!1)),O(E,15,this),Y(this,Pi,O(E,16,this,!1)),O(E,19,this),Y(this,Ni,O(E,20,this,!1)),O(E,23,this),Y(this,Li,O(E,24,this,[])),O(E,27,this),Y(this,Mi,O(E,28,this,{})),O(E,31,this),Y(this,Ri,O(E,32,this,!1)),O(E,35,this),Y(this,Ii,O(E,36,this)),O(E,39,this),Y(this,Ui,O(E,40,this)),O(E,43,this),Y(this,Vi,O(E,44,this)),O(E,47,this),kt(this,"drawings",new Map),kt(this,"memory",new Map)}get locale(){return this.lang.toLowerCase().startsWith("de")?"de":"en"}text(e,i){return this.locale==="de"?e:i}get sections(){return $p(this.template,this.templateLayout,this.locale)}get storageKey(){if(!this.id)return;const{origin:e,pathname:i,search:r}=this.ownerDocument.location??location;return mu.storagePrefix+JSON.stringify([e,i,r,this.id,this.template])}willUpdate(e){if(super.willUpdate(e),!this.hasUpdated||e.has("template")){this.draft=this.memory.get(this.template)??{};const i=this.storageKey;if(this.saveUnavailable=!i,i)try{const r=this.ownerDocument.defaultView.localStorage.getItem(i);r&&(this.draft=JSON.parse(r))}catch{this.saveUnavailable=!0}this.drawings.clear(),this.configuring=!1}}write(e,i){const r={...this.draft,[e]:{...this.draft[e]??iu,...i}};this.draft=r,this.memory.set(this.template,r);const s=this.storageKey;if(s)try{this.ownerDocument.defaultView.localStorage.setItem(s,JSON.stringify(r))}catch{this.saveUnavailable=!0}}openDrawer(){this.shell.matches(":popover-open")||this.shell.showPopover(),this.open=!0}closeDrawer(){this.open=!1,this.configuring=!1}focusDrawer(e){e.preventDefault(),this.drawer.shadowRoot?.querySelector('[part="panel"]')?.setAttribute("aria-modal","false"),this.renderRoot.querySelector("#drawer-title")?.focus({preventScroll:!0})}finishClosing(){this.open||(this.shell.matches(":popover-open")&&this.shell.hidePopover(),this.launcher.focus({preventScroll:!0}))}startStroke(e,i){if(!this.ink||i.button!==0||this.drawings.has(e))return;i.currentTarget.setPointerCapture(i.pointerId),this.drawings.set(e,{pointer:i.pointerId,points:[]}),this.extendStroke(e,i)}extendStroke(e,i){const r=this.drawings.get(e);if(r?.pointer!==i.pointerId)return;const s=i.currentTarget,{left:n,top:a,width:o,height:l}=s.getBoundingClientRect();if(!o||!l)return;const d=i.getCoalescedEvents?.()??[];for(const m of d.length?d:[i]){const u=Math.max(0,Math.min(900,(m.clientX-n)/o*900)),p=Math.max(0,Math.min(240,(m.clientY-a)/l*240));r.points.push(`${u.toFixed(1)},${p.toFixed(1)}`)}s.querySelector(".preview")?.setAttribute("points",r.points.join(" "))}finishStroke(e,i){const r=this.drawings.get(e);if(r?.pointer!==i.pointerId||(i.type==="pointerup"&&this.extendStroke(e,i),this.drawings.delete(e),i.currentTarget.querySelector(".preview")?.removeAttribute("points"),i.type!=="pointerup"||!r.points.length))return;const n=r.points[0];if(r.points.every(a=>a===n)){const[a,o]=n.split(",").map(Number);r.points.push(`${a+.1},${o}`)}this.write(e,{strokes:[...this.draft[e]?.strokes??[],{points:r.points.join(" "),time:performance.timeOrigin+performance.now()}]})}get lastDrawn(){let e=-1/0,i;for(const r of this.sections){const s=this.draft[r.id]?.strokes.at(-1);s&&s.time>e&&(e=s.time,i=r.id)}return i}undoStroke(){const e=this.lastDrawn;e&&this.write(e,{strokes:this.draft[e].strokes.slice(0,-1)})}renderTable(e,i){const r=e.columns??[];return r.length?b`<div class="table-wrap"><table aria-label=${e.title}>
			<thead><tr>${r.map(s=>b`<th scope="col">${s}</th>`)}</tr></thead>
			<tbody>${i.map((s,n)=>b`<tr>${r.map((a,o)=>b`<td>
				<sl-input size="small" label=${`${a}, ${n+1}`} .value=${rt(s[o]??"")}
					@sl-input=${l=>{const d=i.map(m=>[...m]);d[n][o]=l.currentTarget.value,this.write(e.id,{rows:d})}}></sl-input>
			</td>`)}</tr>`)}</tbody>
		</table><sl-button size="small" type="button" @click=${()=>this.write(e.id,{rows:[...i,r.map(()=>"")]})}>
			${this.text("Messwert hinzuf\xFCgen","Add measurement")}</sl-button></div>`:y}renderSection(e){const i=this.draft[e.id]??iu;return b`<section class="note">
			<h3>${e.title}</h3>
			${e.prompt?b`<p class="prompt">${e.prompt}</p>`:y}
			${!this.ink||i.text?b`<sl-textarea size="small" rows="2" label=${e.title} .value=${rt(i.text)} ?readonly=${this.ink}
				@sl-input=${r=>this.write(e.id,{text:r.currentTarget.value})}></sl-textarea>`:y}
			${this.ink||i.strokes.length?b`<svg class=${this.ink?"ink active":"ink"}
				viewBox="0 0 900 240" preserveAspectRatio="none" role="img" aria-label=${this.text("Handschrift","Handwriting")}
				@pointerdown=${r=>this.startStroke(e.id,r)}
				@pointermove=${r=>this.extendStroke(e.id,r)}
				@pointerup=${r=>this.finishStroke(e.id,r)}
				@pointercancel=${r=>this.finishStroke(e.id,r)}
				@lostpointercapture=${r=>this.finishStroke(e.id,r)}>
				${i.strokes.map(r=>Zt`<polyline points=${r.points}></polyline>`)}
				<polyline class="preview"></polyline>
			</svg>`:y}
			${this.renderTable(e,i.rows)}
		</section>`}updateLayout(e,i){this.layoutDraft=this.layoutDraft.map(r=>r.id===e?{...r,...i}:r)}moveSection(e,i){const r=[...this.layoutDraft];[r[e],r[e+i]]=[r[e+i],r[e]],this.layoutDraft=r}renderTemplateEditor(){return b`
			${Qe(this.layoutDraft,e=>e.id,(e,i)=>b`<section class="note">
				<sl-input size="small" label=${this.text("\xDCberschrift","Heading")} .value=${rt(e.title)} @sl-input=${r=>this.updateLayout(e.id,{title:r.currentTarget.value})}></sl-input>
				<sl-input size="small" label=${this.text("Leitfrage","Prompt")} .value=${rt(e.prompt??"")} @sl-input=${r=>this.updateLayout(e.id,{prompt:r.currentTarget.value})}></sl-input>
				<sl-input size="small" label=${this.text("Tabellenspalten (mit | trennen)","Table columns (separate with |)")}
					.value=${(e.columns??[]).join(" | ")} @sl-change=${r=>this.updateLayout(e.id,{columns:r.currentTarget.value.split("|").map(s=>s.trim()).filter(Boolean)})}></sl-input>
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
			</div>`}render(){const e=(At[this.template]??At.free).name[this.locale==="de"?0:1],i=this.text("Notizen","Notes");return b`
			<sl-button class="launch" size="small" type="button" aria-label=${i} title=${i} aria-expanded=${this.open}
				@click=${()=>this.openDrawer()}>${kp}</sl-button>
			<div class="drawer-shell" popover="manual" contenteditable="false" data-ww-capture-selection="false">
				<sl-drawer contained no-header placement="end" .label=${e} .open=${this.open}
					@sl-initial-focus=${this.focusDrawer} @sl-after-hide=${this.finishClosing} @keydown=${r=>{r.key==="Escape"&&(r.stopPropagation(),this.closeDrawer())}}>
					<header class="toolbar">
						<h2 id="drawer-title" tabindex="-1">${e}</h2>
						${this.configuring?y:b`<sl-button-group label=${this.text("Eingabe","Input mode")}>
							<sl-button size="small" type="button" variant=${this.ink?"default":"primary"} aria-pressed=${!this.ink}
								@click=${()=>this.ink=!1}>${this.text("Tippen","Type")}</sl-button>
							<sl-button size="small" type="button" variant=${this.ink?"primary":"default"} aria-pressed=${this.ink}
								@click=${()=>this.ink=!0}>${this.text("Stift","Pen")}</sl-button>
							<sl-button size="small" type="button" ?disabled=${!this.lastDrawn}
								@click=${()=>this.undoStroke()}>${this.text("Strich zur\xFCck","Undo stroke")}</sl-button>
						</sl-button-group>`}
						${this.editable?b`<sl-button size="small" type="button" @click=${()=>{this.configuring=!this.configuring,this.configuring&&(this.layoutDraft=this.sections)}}>${this.configuring?this.text("Abbrechen","Cancel"):this.text("Vorlage bearbeiten","Edit template")}</sl-button>`:y}
						<sl-button size="small" type="button" title=${this.text("Schlie\xDFen","Close")} aria-label=${this.text("Schlie\xDFen","Close")}
							@click=${()=>this.closeDrawer()}>×</sl-button>
					</header>
					<div class="sections">
						${this.configuring?this.renderTemplateEditor():Qe(this.sections,r=>r.id,r=>this.renderSection(r))}
						${this.saveUnavailable&&Object.keys(this.draft).length?b`<p class="status" role="status">${this.text("Notizen bleiben nur w\xE4hrend dieser Sitzung erhalten.","Notes are kept for this session only.")}</p>`:y}
					</div>
				</sl-drawer>
			</div>`}};E=_u(zi),Ti=new WeakMap,ji=new WeakMap,Pi=new WeakMap,Ni=new WeakMap,Li=new WeakMap,Mi=new WeakMap,Ri=new WeakMap,Ii=new WeakMap,Ui=new WeakMap,Vi=new WeakMap,K(E,4,"templateLayout",hu,N,Ti),K(E,4,"open",cu,N,ji),K(E,4,"ink",du,N,Pi),K(E,4,"configuring",uu,N,Ni),K(E,4,"layoutDraft",lu,N,Li),K(E,4,"draft",ou,N,Mi),K(E,4,"saveUnavailable",au,N,Ri),K(E,4,"shell",nu,N,Ii),K(E,4,"drawer",su,N,Ui),K(E,4,"launcher",ru,N,Vi),N=K(E,0,"WebwriterAppletNotes",pu,N),kt(N,"scopedElements",{"sl-button":D,"sl-button-group":It,"sl-drawer":V,"sl-input":x,"sl-textarea":$}),kt(N,"styles",[xp,Cp,Ep]),kt(N,"storagePrefix","webwriter-applet-notes/v1/"),O(E,1,N);var Dp=N;export{Dp as WebwriterAppletNotes};/*! Bundled license information:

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
