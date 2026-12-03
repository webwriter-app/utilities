var K0=Object.create,_t=Object.defineProperty,G0=Object.getOwnPropertyDescriptor,Z0=Object.getOwnPropertyNames,Ui=(e,t)=>(t=Symbol[e])?t:Symbol.for("Symbol."+e),Ue=e=>{throw TypeError(e)},Hi=(e,t,u)=>t in e?_t(e,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):e[t]=u,Wi=(e,t)=>_t(e,"name",{value:t,configurable:!0}),b=(e,t)=>function(){return e&&(t=(0,e[Z0(e)[0]])(e=0)),t},g=(e,t)=>{for(var u in t)_t(e,u,{get:t[u],enumerable:!0})},X0=e=>[,,,K0(e?.[Ui("metadata")]??null)],Ki=["class","method","getter","setter","accessor","field","value","get","set"],at=e=>e!==void 0&&typeof e!="function"?Ue("Function expected"):e,Q0=(e,t,u,i,r)=>({kind:Ki[e],name:t,metadata:i,addInitializer:s=>u._?Ue("Already initialized"):r.push(at(s||null))}),J0=(e,t)=>Hi(t,Ui("metadata"),e[3]),N=(e,t,u,i)=>{for(var r=0,s=e[t>>1],a=s&&s.length;r<a;r++)t&1?s[r].call(u):i=s[r].call(u,i);return i},pe=(e,t,u,i,r,s)=>{var a,n,o,c,p,l=t&7,h=!!(t&8),d=!!(t&16),f=l>3?e.length+1:l?h?1:2:0,y=Ki[l+5],E=l>3&&(e[f-1]=[]),w=e[f]||(e[f]=[]),D=l&&(!d&&!h&&(r=r.prototype),l<5&&(l>3||!d)&&G0(l<4?r:{get[u](){return Zi(this,s)},set[u](A){return Xi(this,s,A)}},u));l?d&&l<4&&Wi(s,(l>2?"set ":l>1?"get ":"")+u):Wi(r,u);for(var B=i.length-1;B>=0;B--)c=Q0(l,u,o={},e[3],w),l&&(c.static=h,c.private=d,p=c.access={has:d?A=>Y0(r,A):A=>u in A},l^3&&(p.get=d?A=>(l^1?Zi:ec)(A,r,l^4?s:D.get):A=>A[u]),l>2&&(p.set=d?(A,P)=>Xi(A,r,P,l^4?s:D.set):(A,P)=>A[u]=P)),n=(0,i[B])(l?l<4?d?s:D[y]:l>4?void 0:{get:D.get,set:D.set}:r,c),o._=1,l^4||n===void 0?at(n)&&(l>4?E.unshift(n):l?d?s=n:D[y]=n:r=n):typeof n!="object"||n===null?Ue("Object expected"):(at(a=n.get)&&(D.get=a),at(a=n.set)&&(D.set=a),at(a=n.init)&&E.unshift(a));return l||J0(e,r),D&&_t(r,u,D),d?l^4?s:D:r},Gi=(e,t,u)=>Hi(e,typeof t!="symbol"?t+"":t,u),bu=(e,t,u)=>t.has(e)||Ue("Cannot "+u),Y0=(e,t)=>Object(t)!==t?Ue('Cannot use the "in" operator on this value'):e.has(t),Zi=(e,t,u)=>(bu(e,t,"read from private field"),u?u.call(e):t.get(e)),Ee=(e,t,u)=>t.has(e)?Ue("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,u),Xi=(e,t,u,i)=>(bu(e,t,"write to private field"),i?i.call(e,u):t.set(e,u),u),ec=(e,t,u)=>(bu(e,t,"access private method"),u),Qi={};g(Qi,{default:()=>Ji});var Ji,tc=b({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Ji={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Yi={};g(Yi,{default:()=>er});var er,uc=b({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){er={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),tr={};g(tr,{default:()=>ur});var ur,ic=b({"node_modules/@webwriter/widget/messages/settings/am.js"(){ur={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),ir={};g(ir,{default:()=>rr});var rr,rc=b({"node_modules/@webwriter/widget/messages/settings/ar.js"(){rr={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),sr={};g(sr,{default:()=>ar});var ar,sc=b({"node_modules/@webwriter/widget/messages/settings/az.js"(){ar={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),nr={};g(nr,{default:()=>or});var or,ac=b({"node_modules/@webwriter/widget/messages/settings/be.js"(){or={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),lr={};g(lr,{default:()=>cr});var cr,nc=b({"node_modules/@webwriter/widget/messages/settings/bg.js"(){cr={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),dr={};g(dr,{default:()=>hr});var hr,oc=b({"node_modules/@webwriter/widget/messages/settings/bn.js"(){hr={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),pr={};g(pr,{default:()=>mr});var mr,lc=b({"node_modules/@webwriter/widget/messages/settings/bs.js"(){mr={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),fr={};g(fr,{default:()=>vr});var vr,cc=b({"node_modules/@webwriter/widget/messages/settings/ca.js"(){vr={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),gr={};g(gr,{default:()=>br});var br,dc=b({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){br={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),Cr={};g(Cr,{default:()=>yr});var yr,hc=b({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){yr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),wr={};g(wr,{default:()=>Er});var Er,pc=b({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){Er={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),xr={};g(xr,{default:()=>Dr});var Dr,mc=b({"node_modules/@webwriter/widget/messages/settings/cs.js"(){Dr={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),Ar={};g(Ar,{default:()=>Br});var Br,fc=b({"node_modules/@webwriter/widget/messages/settings/cy.js"(){Br={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),_r={};g(_r,{default:()=>kr});var kr,vc=b({"node_modules/@webwriter/widget/messages/settings/da.js"(){kr={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),Fr={};g(Fr,{default:()=>$r});var $r,gc=b({"node_modules/@webwriter/widget/messages/settings/de.js"(){$r={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),Sr={};g(Sr,{default:()=>Pr});var Pr,bc=b({"node_modules/@webwriter/widget/messages/settings/dv.js"(){Pr={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),zr={};g(zr,{default:()=>Or});var Or,Cc=b({"node_modules/@webwriter/widget/messages/settings/el.js"(){Or={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),Tr={};g(Tr,{default:()=>jr});var jr,yc=b({"node_modules/@webwriter/widget/messages/settings/es.js"(){jr={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),Rr={};g(Rr,{default:()=>Mr});var Mr,wc=b({"node_modules/@webwriter/widget/messages/settings/et.js"(){Mr={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),Nr={};g(Nr,{default:()=>Lr});var Lr,Ec=b({"node_modules/@webwriter/widget/messages/settings/eu.js"(){Lr={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),qr={};g(qr,{default:()=>Vr});var Vr,xc=b({"node_modules/@webwriter/widget/messages/settings/fa.js"(){Vr={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),Ir={};g(Ir,{default:()=>Ur});var Ur,Dc=b({"node_modules/@webwriter/widget/messages/settings/fi.js"(){Ur={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Hr={};g(Hr,{default:()=>Wr});var Wr,Ac=b({"node_modules/@webwriter/widget/messages/settings/fil.js"(){Wr={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),Kr={};g(Kr,{default:()=>Gr});var Gr,Bc=b({"node_modules/@webwriter/widget/messages/settings/fr.js"(){Gr={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),Zr={};g(Zr,{default:()=>Xr});var Xr,_c=b({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Xr={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Qr={};g(Qr,{default:()=>Jr});var Jr,kc=b({"node_modules/@webwriter/widget/messages/settings/gl.js"(){Jr={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Yr={};g(Yr,{default:()=>es});var es,Fc=b({"node_modules/@webwriter/widget/messages/settings/gu.js"(){es={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),ts={};g(ts,{default:()=>us});var us,$c=b({"node_modules/@webwriter/widget/messages/settings/ha.js"(){us={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),is={};g(is,{default:()=>rs});var rs,Sc=b({"node_modules/@webwriter/widget/messages/settings/he.js"(){rs={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),ss={};g(ss,{default:()=>as});var as,Pc=b({"node_modules/@webwriter/widget/messages/settings/hi.js"(){as={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),ns={};g(ns,{default:()=>os});var os,zc=b({"node_modules/@webwriter/widget/messages/settings/hr.js"(){os={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),ls={};g(ls,{default:()=>cs});var cs,Oc=b({"node_modules/@webwriter/widget/messages/settings/hu.js"(){cs={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),ds={};g(ds,{default:()=>hs});var hs,Tc=b({"node_modules/@webwriter/widget/messages/settings/hy.js"(){hs={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),ps={};g(ps,{default:()=>ms});var ms,jc=b({"node_modules/@webwriter/widget/messages/settings/id.js"(){ms={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),fs={};g(fs,{default:()=>vs});var vs,Rc=b({"node_modules/@webwriter/widget/messages/settings/is.js"(){vs={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),gs={};g(gs,{default:()=>bs});var bs,Mc=b({"node_modules/@webwriter/widget/messages/settings/it.js"(){bs={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),Cs={};g(Cs,{default:()=>ys});var ys,Nc=b({"node_modules/@webwriter/widget/messages/settings/ja.js"(){ys={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),ws={};g(ws,{default:()=>Es});var Es,Lc=b({"node_modules/@webwriter/widget/messages/settings/jv.js"(){Es={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),xs={};g(xs,{default:()=>Ds});var Ds,qc=b({"node_modules/@webwriter/widget/messages/settings/ka.js"(){Ds={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),As={};g(As,{default:()=>Bs});var Bs,Vc=b({"node_modules/@webwriter/widget/messages/settings/kk.js"(){Bs={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),_s={};g(_s,{default:()=>ks});var ks,Ic=b({"node_modules/@webwriter/widget/messages/settings/km.js"(){ks={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),Fs={};g(Fs,{default:()=>$s});var $s,Uc=b({"node_modules/@webwriter/widget/messages/settings/kn.js"(){$s={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),Ss={};g(Ss,{default:()=>Ps});var Ps,Hc=b({"node_modules/@webwriter/widget/messages/settings/ko.js"(){Ps={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),zs={};g(zs,{default:()=>Os});var Os,Wc=b({"node_modules/@webwriter/widget/messages/settings/ku.js"(){Os={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),Ts={};g(Ts,{default:()=>js});var js,Kc=b({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){js={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Rs={};g(Rs,{default:()=>Ms});var Ms,Gc=b({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){Ms={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),Ns={};g(Ns,{default:()=>Ls});var Ls,Zc=b({"node_modules/@webwriter/widget/messages/settings/ky.js"(){Ls={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),qs={};g(qs,{default:()=>Vs});var Vs,Xc=b({"node_modules/@webwriter/widget/messages/settings/la.js"(){Vs={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),Is={};g(Is,{default:()=>Us});var Us,Qc=b({"node_modules/@webwriter/widget/messages/settings/lb.js"(){Us={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),Hs={};g(Hs,{default:()=>Ws});var Ws,Jc=b({"node_modules/@webwriter/widget/messages/settings/lo.js"(){Ws={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),Ks={};g(Ks,{default:()=>Gs});var Gs,Yc=b({"node_modules/@webwriter/widget/messages/settings/lt.js"(){Gs={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),Zs={};g(Zs,{default:()=>Xs});var Xs,ed=b({"node_modules/@webwriter/widget/messages/settings/lv.js"(){Xs={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),Qs={};g(Qs,{default:()=>Js});var Js,td=b({"node_modules/@webwriter/widget/messages/settings/mk.js"(){Js={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ys={};g(Ys,{default:()=>ea});var ea,ud=b({"node_modules/@webwriter/widget/messages/settings/ml.js"(){ea={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),ta={};g(ta,{default:()=>ua});var ua,id=b({"node_modules/@webwriter/widget/messages/settings/mn.js"(){ua={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),ia={};g(ia,{default:()=>ra});var ra,rd=b({"node_modules/@webwriter/widget/messages/settings/mr.js"(){ra={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),sa={};g(sa,{default:()=>aa});var aa,sd=b({"node_modules/@webwriter/widget/messages/settings/ms.js"(){aa={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),na={};g(na,{default:()=>oa});var oa,ad=b({"node_modules/@webwriter/widget/messages/settings/mt.js"(){oa={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),la={};g(la,{default:()=>ca});var ca,nd=b({"node_modules/@webwriter/widget/messages/settings/my.js"(){ca={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),da={};g(da,{default:()=>ha});var ha,od=b({"node_modules/@webwriter/widget/messages/settings/nb.js"(){ha={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),pa={};g(pa,{default:()=>ma});var ma,ld=b({"node_modules/@webwriter/widget/messages/settings/ne.js"(){ma={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),fa={};g(fa,{default:()=>va});var va,cd=b({"node_modules/@webwriter/widget/messages/settings/nl.js"(){va={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),ga={};g(ga,{default:()=>ba});var ba,dd=b({"node_modules/@webwriter/widget/messages/settings/nn.js"(){ba={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),Ca={};g(Ca,{default:()=>ya});var ya,hd=b({"node_modules/@webwriter/widget/messages/settings/no.js"(){ya={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),wa={};g(wa,{default:()=>Ea});var Ea,pd=b({"node_modules/@webwriter/widget/messages/settings/om.js"(){Ea={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),xa={};g(xa,{default:()=>Da});var Da,md=b({"node_modules/@webwriter/widget/messages/settings/or.js"(){Da={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),Aa={};g(Aa,{default:()=>Ba});var Ba,fd=b({"node_modules/@webwriter/widget/messages/settings/pa.js"(){Ba={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),_a={};g(_a,{default:()=>ka});var ka,vd=b({"node_modules/@webwriter/widget/messages/settings/pl.js"(){ka={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),Fa={};g(Fa,{default:()=>$a});var $a,gd=b({"node_modules/@webwriter/widget/messages/settings/ps.js"(){$a={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),Sa={};g(Sa,{default:()=>Pa});var Pa,bd=b({"node_modules/@webwriter/widget/messages/settings/pt.js"(){Pa={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),za={};g(za,{default:()=>Oa});var Oa,Cd=b({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){Oa={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),Ta={};g(Ta,{default:()=>ja});var ja,yd=b({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){ja={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),Ra={};g(Ra,{default:()=>Ma});var Ma,wd=b({"node_modules/@webwriter/widget/messages/settings/ro.js"(){Ma={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),Na={};g(Na,{default:()=>La});var La,Ed=b({"node_modules/@webwriter/widget/messages/settings/ru.js"(){La={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),qa={};g(qa,{default:()=>Va});var Va,xd=b({"node_modules/@webwriter/widget/messages/settings/si.js"(){Va={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),Ia={};g(Ia,{default:()=>Ua});var Ua,Dd=b({"node_modules/@webwriter/widget/messages/settings/sk.js"(){Ua={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),Ha={};g(Ha,{default:()=>Wa});var Wa,Ad=b({"node_modules/@webwriter/widget/messages/settings/sl.js"(){Wa={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),Ka={};g(Ka,{default:()=>Ga});var Ga,Bd=b({"node_modules/@webwriter/widget/messages/settings/so.js"(){Ga={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),Za={};g(Za,{default:()=>Xa});var Xa,_d=b({"node_modules/@webwriter/widget/messages/settings/sq.js"(){Xa={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Qa={};g(Qa,{default:()=>Ja});var Ja,kd=b({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Ja={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ya={};g(Ya,{default:()=>en});var en,Fd=b({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){en={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),tn={};g(tn,{default:()=>un});var un,$d=b({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){un={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),rn={};g(rn,{default:()=>sn});var sn,Sd=b({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){sn={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),an={};g(an,{default:()=>nn});var nn,Pd=b({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){nn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),on={};g(on,{default:()=>ln});var ln,zd=b({"node_modules/@webwriter/widget/messages/settings/sv.js"(){ln={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),cn={};g(cn,{default:()=>dn});var dn,Od=b({"node_modules/@webwriter/widget/messages/settings/sw.js"(){dn={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),hn={};g(hn,{default:()=>pn});var pn,Td=b({"node_modules/@webwriter/widget/messages/settings/ta.js"(){pn={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),mn={};g(mn,{default:()=>fn});var fn,jd=b({"node_modules/@webwriter/widget/messages/settings/te.js"(){fn={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),vn={};g(vn,{default:()=>gn});var gn,Rd=b({"node_modules/@webwriter/widget/messages/settings/tg.js"(){gn={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),bn={};g(bn,{default:()=>Cn});var Cn,Md=b({"node_modules/@webwriter/widget/messages/settings/th.js"(){Cn={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),yn={};g(yn,{default:()=>wn});var wn,Nd=b({"node_modules/@webwriter/widget/messages/settings/ti.js"(){wn={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),En={};g(En,{default:()=>xn});var xn,Ld=b({"node_modules/@webwriter/widget/messages/settings/tk.js"(){xn={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),Dn={};g(Dn,{default:()=>An});var An,qd=b({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){An={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),Bn={};g(Bn,{default:()=>_n});var _n,Vd=b({"node_modules/@webwriter/widget/messages/settings/tr.js"(){_n={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),kn={};g(kn,{default:()=>Fn});var Fn,Id=b({"node_modules/@webwriter/widget/messages/settings/uk.js"(){Fn={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),$n={};g($n,{default:()=>Sn});var Sn,Ud=b({"node_modules/@webwriter/widget/messages/settings/ur.js"(){Sn={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),Pn={};g(Pn,{default:()=>zn});var zn,Hd=b({"node_modules/@webwriter/widget/messages/settings/uz.js"(){zn={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),On={};g(On,{default:()=>Tn});var Tn,Wd=b({"node_modules/@webwriter/widget/messages/settings/vi.js"(){Tn={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),jn={};g(jn,{default:()=>Rn});var Rn,Kd=b({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){Rn={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),Mn={};g(Mn,{default:()=>Nn});var Nn,Gd=b({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){Nn={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),Ln={};g(Ln,{default:()=>qn});var qn,Zd=b({"node_modules/@webwriter/widget/messages/settings/zh.js"(){qn={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Vn={};g(Vn,{default:()=>In});var In,Xd=b({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){In={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Un={};g(Un,{default:()=>Hn});var Hn,Qd=b({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){Hn={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),kt=globalThis,Cu=kt.ShadowRoot&&(kt.ShadyCSS===void 0||kt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,yu=Symbol(),Wn=new WeakMap,Kn=class{constructor(e,t,u){if(this._$cssResult$=!0,u!==yu)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(Cu&&e===void 0){const u=t!==void 0&&t.length===1;u&&(e=Wn.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),u&&Wn.set(t,e))}return e}toString(){return this.cssText}},Jd=e=>new Kn(typeof e=="string"?e:e+"",void 0,yu),L=(e,...t)=>{const u=e.length===1?e[0]:t.reduce((i,r,s)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[s+1],e[0]);return new Kn(u,e,yu)},Gn=(e,t)=>{if(Cu)e.adoptedStyleSheets=t.map(u=>u instanceof CSSStyleSheet?u:u.styleSheet);else for(const u of t){const i=document.createElement("style"),r=kt.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=u.cssText,e.appendChild(i)}},Zn=Cu?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let u="";for(const i of t.cssRules)u+=i.cssText;return Jd(u)})(e):e,{is:Yd,defineProperty:e4,getOwnPropertyDescriptor:t4,getOwnPropertyNames:u4,getOwnPropertySymbols:i4,getPrototypeOf:r4}=Object,Ft=globalThis,Xn=Ft.trustedTypes,s4=Xn?Xn.emptyScript:"",a4=Ft.reactiveElementPolyfillSupport,nt=(e,t)=>e,He={toAttribute(e,t){switch(t){case Boolean:e=e?s4:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let u=e;switch(t){case Boolean:u=e!==null;break;case Number:u=e===null?null:Number(e);break;case Object:case Array:try{u=JSON.parse(e)}catch{u=null}}return u}},wu=(e,t)=>!Yd(e,t),Qn={attribute:!0,type:String,converter:He,reflect:!1,useDefault:!1,hasChanged:wu};Symbol.metadata??=Symbol("metadata"),Ft.litPropertyMetadata??=new WeakMap;var We=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Qn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const u=Symbol(),i=this.getPropertyDescriptor(e,u,t);i!==void 0&&e4(this.prototype,e,i)}}static getPropertyDescriptor(e,t,u){const{get:i,set:r}=t4(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:i,set(s){const a=i?.call(this);r?.call(this,s),this.requestUpdate(e,a,u)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Qn}static _$Ei(){if(this.hasOwnProperty(nt("elementProperties")))return;const e=r4(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(nt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(nt("properties"))){const t=this.properties,u=[...u4(t),...i4(t)];for(const i of u)this.createProperty(i,t[i])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[u,i]of t)this.elementProperties.set(u,i)}this._$Eh=new Map;for(const[t,u]of this.elementProperties){const i=this._$Eu(t,u);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const u=new Set(e.flat(1/0).reverse());for(const i of u)t.unshift(Zn(i))}else e!==void 0&&t.push(Zn(e));return t}static _$Eu(e,t){const u=t.attribute;return u===!1?void 0:typeof u=="string"?u:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const u of t.keys())this.hasOwnProperty(u)&&(e.set(u,this[u]),delete this[u]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Gn(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,u){this._$AK(e,u)}_$ET(e,t){const u=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,u);if(i!==void 0&&u.reflect===!0){const r=(u.converter?.toAttribute!==void 0?u.converter:He).toAttribute(t,u.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){const u=this.constructor,i=u._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const r=u.getPropertyOptions(i),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:He;this._$Em=i;const a=s.fromAttribute(t,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,t,u,i=!1,r){if(e!==void 0){const s=this.constructor;if(i===!1&&(r=this[e]),u??=s.getPropertyOptions(e),!((u.hasChanged??wu)(r,t)||u.useDefault&&u.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,u))))return;this.C(e,t,u)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:u,reflect:i,wrapped:r},s){u&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||u||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}const u=this.constructor.elementProperties;if(u.size>0)for(const[i,r]of u){const{wrapped:s}=r,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(u=>u.hostUpdate?.()),this.update(t)):this._$EM()}catch(u){throw e=!1,this._$EM(),u}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};We.elementStyles=[],We.shadowRootOptions={mode:"open"},We[nt("elementProperties")]=new Map,We[nt("finalized")]=new Map,a4?.({ReactiveElement:We}),(Ft.reactiveElementVersions??=[]).push("2.1.2");var Eu=globalThis,Jn=e=>e,$t=Eu.trustedTypes,Yn=$t?$t.createPolicy("lit-html",{createHTML:e=>e}):void 0,xu="$lit$",me=`lit$${Math.random().toFixed(9).slice(2)}$`,Du="?"+me,n4=`<${Du}>`,ke=document,ot=()=>ke.createComment(""),lt=e=>e===null||typeof e!="object"&&typeof e!="function",Au=Array.isArray,eo=e=>Au(e)||typeof e?.[Symbol.iterator]=="function",Bu=`[ 	
\f\r]`,ct=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,to=/-->/g,uo=/>/g,Fe=RegExp(`>|${Bu}(?:([^\\s"'>=/]+)(${Bu}*=${Bu}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),io=/'/g,ro=/"/g,so=/^(?:script|style|textarea|title)$/i,_u=e=>(t,...u)=>({_$litType$:e,strings:t,values:u}),C=_u(1),ao=_u(2),o4=_u(3),X=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),no=new WeakMap,$e=ke.createTreeWalker(ke,129);function oo(e,t){if(!Au(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Yn!==void 0?Yn.createHTML(t):t}var lo=(e,t)=>{const u=e.length-1,i=[];let r,s=t===2?"<svg>":t===3?"<math>":"",a=ct;for(let n=0;n<u;n++){const o=e[n];let c,p,l=-1,h=0;for(;h<o.length&&(a.lastIndex=h,p=a.exec(o),p!==null);)h=a.lastIndex,a===ct?p[1]==="!--"?a=to:p[1]!==void 0?a=uo:p[2]!==void 0?(so.test(p[2])&&(r=RegExp("</"+p[2],"g")),a=Fe):p[3]!==void 0&&(a=Fe):a===Fe?p[0]===">"?(a=r??ct,l=-1):p[1]===void 0?l=-2:(l=a.lastIndex-p[2].length,c=p[1],a=p[3]===void 0?Fe:p[3]==='"'?ro:io):a===ro||a===io?a=Fe:a===to||a===uo?a=ct:(a=Fe,r=void 0);const d=a===Fe&&e[n+1].startsWith("/>")?" ":"";s+=a===ct?o+n4:l>=0?(i.push(c),o.slice(0,l)+xu+o.slice(l)+me+d):o+me+(l===-2?n:d)}return[oo(e,s+(e[u]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},ku=class I0{constructor({strings:t,_$litType$:u},i){let r;this.parts=[];let s=0,a=0;const n=t.length-1,o=this.parts,[c,p]=lo(t,u);if(this.el=I0.createElement(c,i),$e.currentNode=this.el.content,u===2||u===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(r=$e.nextNode())!==null&&o.length<n;){if(r.nodeType===1){if(r.hasAttributes())for(const l of r.getAttributeNames())if(l.endsWith(xu)){const h=p[a++],d=r.getAttribute(l).split(me),f=/([.?@])?(.*)/.exec(h);o.push({type:1,index:s,name:f[2],strings:d,ctor:f[1]==="."?ho:f[1]==="?"?po:f[1]==="@"?mo:dt}),r.removeAttribute(l)}else l.startsWith(me)&&(o.push({type:6,index:s}),r.removeAttribute(l));if(so.test(r.tagName)){const l=r.textContent.split(me),h=l.length-1;if(h>0){r.textContent=$t?$t.emptyScript:"";for(let d=0;d<h;d++)r.append(l[d],ot()),$e.nextNode(),o.push({type:2,index:++s});r.append(l[h],ot())}}}else if(r.nodeType===8)if(r.data===Du)o.push({type:2,index:s});else{let l=-1;for(;(l=r.data.indexOf(me,l+1))!==-1;)o.push({type:7,index:s}),l+=me.length-1}s++}}static createElement(t,u){const i=ke.createElement("template");return i.innerHTML=t,i}};function Se(e,t,u=e,i){if(t===X)return t;let r=i!==void 0?u._$Co?.[i]:u._$Cl;const s=lt(t)?void 0:t._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(e),r._$AT(e,u,i)),i!==void 0?(u._$Co??=[])[i]=r:u._$Cl=r),r!==void 0&&(t=Se(e,r._$AS(e,t.values),r,i)),t}var co=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:u}=this._$AD,i=(e?.creationScope??ke).importNode(t,!0);$e.currentNode=i;let r=$e.nextNode(),s=0,a=0,n=u[0];for(;n!==void 0;){if(s===n.index){let o;n.type===2?o=new St(r,r.nextSibling,this,e):n.type===1?o=new n.ctor(r,n.name,n.strings,this,e):n.type===6&&(o=new fo(r,this,e)),this._$AV.push(o),n=u[++a]}s!==n?.index&&(r=$e.nextNode(),s++)}return $e.currentNode=ke,i}p(e){let t=0;for(const u of this._$AV)u!==void 0&&(u.strings!==void 0?(u._$AI(e,u,t),t+=u.strings.length-2):u._$AI(e[t])),t++}},St=class U0{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,u,i,r){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=t,this._$AB=u,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const u=this._$AM;return u!==void 0&&t?.nodeType===11&&(t=u.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,u=this){t=Se(this,t,u),lt(t)?t===x||t==null||t===""?(this._$AH!==x&&this._$AR(),this._$AH=x):t!==this._$AH&&t!==X&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):eo(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==x&&lt(this._$AH)?this._$AA.nextSibling.data=t:this.T(ke.createTextNode(t)),this._$AH=t}$(t){const{values:u,_$litType$:i}=t,r=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=ku.createElement(oo(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(u);else{const s=new co(r,this),a=s.u(this.options);s.p(u),this.T(a),this._$AH=s}}_$AC(t){let u=no.get(t.strings);return u===void 0&&no.set(t.strings,u=new ku(t)),u}k(t){Au(this._$AH)||(this._$AH=[],this._$AR());const u=this._$AH;let i,r=0;for(const s of t)r===u.length?u.push(i=new U0(this.O(ot()),this.O(ot()),this,this.options)):i=u[r],i._$AI(s),r++;r<u.length&&(this._$AR(i&&i._$AB.nextSibling,r),u.length=r)}_$AR(t=this._$AA.nextSibling,u){for(this._$AP?.(!1,!0,u);t!==this._$AB;){const i=Jn(t).nextSibling;Jn(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},dt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,u,i,r){this.type=1,this._$AH=x,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,u.length>2||u[0]!==""||u[1]!==""?(this._$AH=Array(u.length-1).fill(new String),this.strings=u):this._$AH=x}_$AI(e,t=this,u,i){const r=this.strings;let s=!1;if(r===void 0)e=Se(this,e,t,0),s=!lt(e)||e!==this._$AH&&e!==X,s&&(this._$AH=e);else{const a=e;let n,o;for(e=r[0],n=0;n<r.length-1;n++)o=Se(this,a[u+n],t,n),o===X&&(o=this._$AH[n]),s||=!lt(o)||o!==this._$AH[n],o===x?e=x:e!==x&&(e+=(o??"")+r[n+1]),this._$AH[n]=o}s&&!i&&this.j(e)}j(e){e===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ho=class extends dt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===x?void 0:e}},po=class extends dt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==x)}},mo=class extends dt{constructor(e,t,u,i,r){super(e,t,u,i,r),this.type=5}_$AI(e,t=this){if((e=Se(this,e,t,0)??x)===X)return;const u=this._$AH,i=e===x&&u!==x||e.capture!==u.capture||e.once!==u.once||e.passive!==u.passive,r=e!==x&&(u===x||i);i&&this.element.removeEventListener(this.name,this,u),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},fo=class{constructor(e,t,u){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=u}get _$AU(){return this._$AM._$AU}_$AI(e){Se(this,e)}},l4={M:xu,P:me,A:Du,C:1,L:lo,R:co,D:eo,V:Se,I:St,H:dt,N:po,U:mo,B:ho,F:fo},c4=Eu.litHtmlPolyfillSupport;c4?.(ku,St),(Eu.litHtmlVersions??=[]).push("3.3.3");var d4=(e,t,u)=>{const i=u?.renderBefore??t;let r=i._$litPart$;if(r===void 0){const s=u?.renderBefore??null;i._$litPart$=r=new St(t.insertBefore(ot(),s),s,void 0,u??{})}return r._$AI(e),r},Fu=globalThis,Pe=class extends We{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=d4(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return X}};Pe._$litElement$=!0,Pe.finalized=!0,Fu.litElementHydrateSupport?.({LitElement:Pe});var h4=Fu.litElementPolyfillSupport;h4?.({LitElement:Pe}),(Fu.litElementVersions??=[]).push("4.2.2");function vo(e,t){return Object.is(e,t)}var M=null,ht=!1,Pt=1,zt=Symbol("SIGNAL");function Ke(e){const t=M;return M=e,t}function p4(){return M}function m4(){return ht}var $u={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Ot(e){if(ht)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(M===null)return;M.consumerOnSignalRead(e);const t=M.nextProducerIndex++;if(Ge(M),t<M.producerNode.length&&M.producerNode[t]!==e&&Su(M)){const u=M.producerNode[t];Tt(u,M.producerIndexOfThis[t])}M.producerNode[t]!==e&&(M.producerNode[t]=e,M.producerIndexOfThis[t]=Su(M)?Co(e,M,t):0),M.producerLastReadVersion[t]=e.version}function f4(){Pt++}function go(e){if(!(!e.dirty&&e.lastCleanEpoch===Pt)){if(!e.producerMustRecompute(e)&&!y4(e)){e.dirty=!1,e.lastCleanEpoch=Pt;return}e.producerRecomputeValue(e),e.dirty=!1,e.lastCleanEpoch=Pt}}function bo(e){if(e.liveConsumerNode===void 0)return;const t=ht;ht=!0;try{for(const u of e.liveConsumerNode)u.dirty||g4(u)}finally{ht=t}}function v4(){return M?.consumerAllowSignalWrites!==!1}function g4(e){e.dirty=!0,bo(e),e.consumerMarkedDirty?.call(e.wrapper??e)}function b4(e){return e&&(e.nextProducerIndex=0),Ke(e)}function C4(e,t){if(Ke(t),!(!e||e.producerNode===void 0||e.producerIndexOfThis===void 0||e.producerLastReadVersion===void 0)){if(Su(e))for(let u=e.nextProducerIndex;u<e.producerNode.length;u++)Tt(e.producerNode[u],e.producerIndexOfThis[u]);for(;e.producerNode.length>e.nextProducerIndex;)e.producerNode.pop(),e.producerLastReadVersion.pop(),e.producerIndexOfThis.pop()}}function y4(e){Ge(e);for(let t=0;t<e.producerNode.length;t++){const u=e.producerNode[t],i=e.producerLastReadVersion[t];if(i!==u.version||(go(u),i!==u.version))return!0}return!1}function Co(e,t,u){if(Pu(e),Ge(e),e.liveConsumerNode.length===0){e.watched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)e.producerIndexOfThis[i]=Co(e.producerNode[i],e,i)}return e.liveConsumerIndexOfThis.push(u),e.liveConsumerNode.push(t)-1}function Tt(e,t){if(Pu(e),Ge(e),typeof ngDevMode<"u"&&ngDevMode&&t>=e.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${t} is out of bounds of ${e.liveConsumerNode.length} consumers)`);if(e.liveConsumerNode.length===1){e.unwatched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)Tt(e.producerNode[i],e.producerIndexOfThis[i])}const u=e.liveConsumerNode.length-1;if(e.liveConsumerNode[t]=e.liveConsumerNode[u],e.liveConsumerIndexOfThis[t]=e.liveConsumerIndexOfThis[u],e.liveConsumerNode.length--,e.liveConsumerIndexOfThis.length--,t<e.liveConsumerNode.length){const i=e.liveConsumerIndexOfThis[t],r=e.liveConsumerNode[t];Ge(r),r.producerIndexOfThis[i]=t}}function Su(e){return e.consumerIsAlwaysLive||(e?.liveConsumerNode?.length??0)>0}function Ge(e){e.producerNode??=[],e.producerIndexOfThis??=[],e.producerLastReadVersion??=[]}function Pu(e){e.liveConsumerNode??=[],e.liveConsumerIndexOfThis??=[]}function yo(e){if(go(e),Ot(e),e.value===Tu)throw e.error;return e.value}function w4(e){const t=Object.create(E4);t.computation=e;const u=()=>yo(t);return u[zt]=t,u}var zu=Symbol("UNSET"),Ou=Symbol("COMPUTING"),Tu=Symbol("ERRORED"),E4={...$u,value:zu,dirty:!0,error:null,equal:vo,producerMustRecompute(e){return e.value===zu||e.value===Ou},producerRecomputeValue(e){if(e.value===Ou)throw new Error("Detected cycle in computations.");const t=e.value;e.value=Ou;const u=b4(e);let i,r=!1;try{i=e.computation.call(e.wrapper),r=t!==zu&&t!==Tu&&e.equal.call(e.wrapper,t,i)}catch(s){i=Tu,e.error=s}finally{C4(e,u)}if(r){e.value=t;return}e.value=i,e.version++}};function x4(){throw new Error}var D4=x4;function A4(){D4()}function B4(e){const t=Object.create(F4);t.value=e;const u=()=>(Ot(t),t.value);return u[zt]=t,u}function _4(){return Ot(this),this.value}function k4(e,t){v4()||A4(),e.equal.call(e.wrapper,e.value,t)||(e.value=t,$4(e))}var F4={...$u,equal:vo,value:void 0};function $4(e){e.version++,f4(),bo(e)}var q=Symbol("node"),R;(e=>{class t{[q];#e(){}static{e.isState=r=>typeof r=="object"&&#e in r}constructor(r,s={}){const n=B4(r)[zt];if(this[q]=n,n.wrapper=this,s){const o=s.equals;o&&(n.equal=o),n.watched=s[e.subtle.watched],n.unwatched=s[e.subtle.unwatched]}}get(){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return _4.call(this[q])}set(r){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(m4())throw new Error("Writes to signals not permitted during Watcher callback");const s=this[q];k4(s,r)}}e.State=t;class u{[q];#e(){}static{e.isComputed=r=>typeof r=="object"&&#e in r}constructor(r,s){const n=w4(r)[zt];if(n.consumerAllowSignalWrites=!0,this[q]=n,n.wrapper=this,s){const o=s.equals;o&&(n.equal=o),n.watched=s[e.subtle.watched],n.unwatched=s[e.subtle.unwatched]}}get(){if(!(0,e.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return yo(this[q])}}e.Computed=u,(i=>{function r(l){let h,d=null;try{d=Ke(null),h=l()}finally{Ke(d)}return h}i.untrack=r;function s(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return l[q].producerNode?.map(h=>h.wrapper)??[]}i.introspectSources=s;function a(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called introspectSinks without a Signal argument");return l[q].liveConsumerNode?.map(h=>h.wrapper)??[]}i.introspectSinks=a;function n(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called hasSinks without a Signal argument");const h=l[q].liveConsumerNode;return h?h.length>0:!1}i.hasSinks=n;function o(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called hasSources without a Computed or Watcher argument");const h=l[q].producerNode;return h?h.length>0:!1}i.hasSources=o;class c{[q];#e(){}static{e.isWatcher=h=>#e in h}constructor(h){let d=Object.create($u);d.wrapper=this,d.consumerMarkedDirty=h,d.consumerIsAlwaysLive=!0,d.consumerAllowSignalWrites=!1,d.producerNode=[],this[q]=d}#t(h){for(const d of h)if(!(0,e.isComputed)(d)&&!(0,e.isState)(d))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...h){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(h);const d=this[q];d.dirty=!1;const f=Ke(d);for(const y of h)Ot(y[q]);Ke(f)}unwatch(...h){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(h);const d=this[q];Ge(d);for(let f=d.producerNode.length-1;f>=0;f--)if(h.includes(d.producerNode[f].wrapper)){Tt(d.producerNode[f],d.producerIndexOfThis[f]);const y=d.producerNode.length-1;if(d.producerNode[f]=d.producerNode[y],d.producerIndexOfThis[f]=d.producerIndexOfThis[y],d.producerNode.length--,d.producerIndexOfThis.length--,d.nextProducerIndex--,f<d.producerNode.length){const E=d.producerIndexOfThis[f],w=d.producerNode[f];Pu(w),w.liveConsumerIndexOfThis[E]=f}}}getPending(){if(!(0,e.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[q].producerNode.filter(d=>d.dirty).map(d=>d.wrapper)}}i.Watcher=c;function p(){return p4()?.wrapper}i.currentComputed=p,i.watched=Symbol("watched"),i.unwatched=Symbol("unwatched")})(e.subtle||(e.subtle={}))})(R||(R={}));var ju=!1,wo=new R.subtle.Watcher(()=>{ju||(ju=!0,queueMicrotask(()=>{ju=!1;for(const e of wo.getPending())e.get();wo.watch()}))}),S4=Symbol("SignalWatcherBrand"),P4=new FinalizationRegistry(e=>{e.unwatch(...R.subtle.introspectSources(e))}),Eo=new WeakMap;function z4(e){return e[S4]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),e):class extends e{constructor(){super(...arguments),this._$St=new Map,this._$So=new R.State(0),this._$Si=!1}_$Sl(){var t,u;const i=[],r=[];this._$St.forEach((a,n)=>{(a?.beforeUpdate?i:r).push(n)});const s=(t=this.h)===null||t===void 0?void 0:t.getPending().filter(a=>a!==this._$Su&&!this._$St.has(a));i.forEach(a=>a.get()),(u=this._$Su)===null||u===void 0||u.get(),s.forEach(a=>a.get()),r.forEach(a=>a.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new R.Computed(()=>{this._$So.get(),super.performUpdate()});const t=this.h=new R.subtle.Watcher(function(){const u=Eo.get(this);u!==void 0&&(u._$Si===!1&&(new Set(this.getPending()).has(u._$Su)?u.requestUpdate():u._$Sv()),this.watch())});Eo.set(t,this),P4.register(this,t),t.watch(this._$Su),t.watch(...Array.from(this._$St).map(([u])=>u))}_$Sp(){if(this.h===void 0)return;let t=!1;this.h.unwatch(...R.subtle.introspectSources(this.h).filter(u=>{var i;const r=((i=this._$St.get(u))===null||i===void 0?void 0:i.manualDispose)!==!0;return r&&this._$St.delete(u),t||(t=!r),r})),t||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(t,u){var i;this._$S_();const r=new R.Computed(()=>{t()});return this.h.watch(r),this._$St.set(r,u),(i=u?.beforeUpdate)!==null&&i!==void 0&&i?R.subtle.untrack(()=>r.get()):this.updateComplete.then(()=>R.subtle.untrack(()=>r.get())),()=>{this._$St.delete(r),this.h.unwatch(r),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var ne={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},pt=e=>(...t)=>({_$litDirective$:e,values:t}),mt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,u){this._$Ct=e,this._$AM=t,this._$Ci=u}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:O4}=l4,xo=e=>e,T4=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Do=e=>e.strings===void 0,Ao=()=>document.createComment(""),ft=(e,t,u)=>{const i=e._$AA.parentNode,r=t===void 0?e._$AB:t._$AA;if(u===void 0){const s=i.insertBefore(Ao(),r),a=i.insertBefore(Ao(),r);u=new O4(s,a,e,e.options)}else{const s=u._$AB.nextSibling,a=u._$AM,n=a!==e;if(n){let o;u._$AQ?.(e),u._$AM=e,u._$AP!==void 0&&(o=e._$AU)!==a._$AU&&u._$AP(o)}if(s!==r||n){let o=u._$AA;for(;o!==s;){const c=xo(o).nextSibling;xo(i).insertBefore(o,r),o=c}}}return u},ze=(e,t,u=e)=>(e._$AI(t,u),e),j4={},Bo=(e,t=j4)=>e._$AH=t,R4=e=>e._$AH,Ru=e=>{e._$AR(),e._$AA.remove()},vt=(e,t)=>{const u=e._$AN;if(u===void 0)return!1;for(const i of u)i._$AO?.(t,!1),vt(i,t);return!0},jt=e=>{let t,u;do{if((t=e._$AM)===void 0)break;u=t._$AN,u.delete(e),e=t}while(u?.size===0)},_o=e=>{for(let t;t=e._$AM;e=t){let u=t._$AN;if(u===void 0)t._$AN=u=new Set;else if(u.has(e))break;u.add(e),L4(t)}};function M4(e){this._$AN!==void 0?(jt(this),this._$AM=e,_o(this)):this._$AM=e}function N4(e,t=!1,u=0){const i=this._$AH,r=this._$AN;if(r!==void 0&&r.size!==0)if(t)if(Array.isArray(i))for(let s=u;s<i.length;s++)vt(i[s],!1),jt(i[s]);else i!=null&&(vt(i,!1),jt(i));else vt(this,e)}var L4=e=>{e.type==ne.CHILD&&(e._$AP??=N4,e._$AQ??=M4)},q4=class extends mt{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,u){super._$AT(e,t,u),_o(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(vt(this,e),jt(this))}setValue(e){if(Do(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},Mu=!1,Nu=new R.subtle.Watcher(async()=>{Mu||(Mu=!0,queueMicrotask(()=>{Mu=!1;for(const e of Nu.getPending())e.get();Nu.watch()}))}),V4=class extends q4{_$S_(){var e,t;this._$Sm===void 0&&(this._$Sj=new R.Computed(()=>{var u;const i=(u=this._$SW)===null||u===void 0?void 0:u.get();return this.setValue(i),i}),this._$Sm=(t=(e=this._$Sk)===null||e===void 0?void 0:e.h)!==null&&t!==void 0?t:Nu,this._$Sm.watch(this._$Sj),R.subtle.untrack(()=>{var u;return(u=this._$Sj)===null||u===void 0?void 0:u.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(e){return R.subtle.untrack(()=>e.get())}update(e,[t]){var u,i;return(u=this._$Sk)!==null&&u!==void 0||(this._$Sk=(i=e.options)===null||i===void 0?void 0:i.host),t!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=t,this._$S_(),R.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},I4=pt(V4),ko=e=>(t,...u)=>e(t,...u.map(i=>i instanceof R.State||i instanceof R.Computed?I4(i):i)),am=ko(C),nm=ko(ao),om=R.State,lm=R.Computed;function Fo(e,t){return new Promise(u=>{let i=!1;const r=a=>{i||(i=!0,u(a))},s=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:t?.media,accept:t?.accept,resolve:r}});e.dispatchEvent(s),s.defaultPrevented||r(null)})}var Rt=e=>typeof e=="number"&&Number.isFinite(e),Mt=e=>typeof e=="string",$o=e=>typeof e=="boolean",So=e=>Array.isArray(e)&&e.every(Rt),Po=e=>{if(!e||typeof e!="object")return!1;const{columns:t,rows:u}=e;return Array.isArray(t)&&t.every(Mt)&&Array.isArray(u)&&u.every(i=>Array.isArray(i)&&i.every(r=>r===null||Mt(r)||Rt(r)))},zo={number:Rt,string:Mt,boolean:$o,series:So,table:Po};function U4(e,t){return Object.hasOwn(zo,e)&&zo[e](t)}function H4(e,t){const{accepts:u}=e;return!Array.isArray(u)||!u.length?!0:typeof t=="string"&&u.includes(t)}var Oo=["label","description","placeholder","confirm","disabledReason"],To=["hidden","disabled","readOnly"],W4={hidden:!1,disabled:!0,readOnly:!0},jo=["options","children"];function Lu(e){if(!e||typeof e!="object")return!1;const t=e;return Oo.some(u=>typeof t[u]=="function")||To.some(u=>typeof t[u]=="function")||jo.some(u=>Array.isArray(t[u])&&t[u].some(Lu))}function Ro(e,t){if(!Lu(t))return t;const u={...t};for(const i of Oo)if(typeof u[i]=="function")try{u[i]=u[i](e)}catch{u[i]=void 0}for(const i of To)if(typeof u[i]=="function"){let r;try{r=u[i](e)}catch{r=W4[i]}u[i]=r===void 0?void 0:!!r}for(const i of jo)Array.isArray(u[i])&&(u[i]=u[i].map(r=>Ro(e,r)));return u}function Mo(e){return!!e&&typeof e=="object"&&Object.values(e).some(Lu)}function Nt(e,t){return Mo(t)?Object.fromEntries(Object.entries(t).map(([u,i])=>[u,Ro(e,i)])):t}var K4=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function qu(e){const t=e.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(t)&&!K4.has(t)}var Lt=new WeakMap,No=["datapending","datachange","dataerror","datarelease"],Lo=["contenteditable","lang","shared","id","standalone"];function Vu(e){for(let t=e;t;){const u=t.closest("[lang]");if(u)return u.getAttribute("lang")??"";const i=t.getRootNode();t=i instanceof ShadowRoot?i.host:null}return""}var G4=class{constructor(e,t={}){this.host=e,this.callbacks=t}#e;#t;#u;#s=new Set;#n;get lang(){return this.callbacks.language?.()??Vu(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(e){e===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",e)}getSnapshot=()=>{const e=this.dataBlock,t=this.#n,u=Object.fromEntries((this.callbacks.attributes?.()??[]).map(s=>[s,this.host.getAttribute(s)])),i=t&&Object.keys(u).length===Object.keys(t.attributes).length&&Object.entries(u).every(([s,a])=>t.attributes[s]===a),r={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:i?t.attributes:Object.freeze(u),data:e?.textContent??null,dataType:this.#g(e),dataBlock:e,dataSlot:e?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#x(e),dataError:this.#p};return t&&Object.entries(r).every(([s,a])=>t[s]===a)?t:this.#n=Object.freeze(r)};subscribe=e=>(this.#s.add(e),()=>{this.#s.delete(e)});#i(e,t){this.callbacks.update?.(e,t),this.#s.forEach(u=>u())}attributeChanged(e,t,u){t!==u&&(e==="lang"||e==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(e)&&this.#i(e,t)):e==="shared"||e==="id"?(this.#c=null,this.host.isConnected?this.#v():this.callbacks.attributes?.().includes(e)&&this.#i(e,t)):this.#i(e,t))}contextChanged(){const e=this.lang,t=this.editable;if(e!==this.#t){const u=this.#t;this.#t=e,this.#i("lang",u)}if(t!==this.#u){const u=this.#u;this.#u=t,this.#i("editable",u)}}get dataBlock(){const e=Array.from(this.host.children).filter(t=>t.namespaceURI==="http://www.w3.org/1999/xhtml"&&t.localName==="script"&&qu(t.type)&&!t.hasAttribute("src"));return e.find(t=>this.#r(t))??e[0]??null}#r(e){return!!e&&e.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(e.type)}#a(e){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),e?.type,e?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(t=>t.nodeType===7&&t.nodeName==="ww-grouping").map(t=>t.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#g(this.dataBlock)}#g(e){return e?.type??this.host.constructor.dataType}#o;#m;#c=null;#E;#d=!1;#f;#h="local";#l=!1;#b;#p=null;get dataReady(){return this.#x(this.dataBlock)}#x(e){if(!this.host.isConnected)return!1;if(!this.#r(e))return!0;const t=this.#a(e);return e===this.#o&&this.#m===t&&(!this.#d||e===this.#c&&this.#E===t)}#y(e=this.dataBlock){return{block:e,mode:this.#h}}#v(){if(!(!this.host.isConnected||this.#l)){this.#l=!0;try{const e=this.dataBlock,t=this.#a(e);if(e!==this.#o||t!==this.#m){if(this.#o=e,this.#m=t,this.#c=null,this.#p=null,this.#d=!1,this.#h="local",this.#r(e)){const u=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,i=new u("datarequest",{bubbles:!0,cancelable:!0});e.dispatchEvent(i)||(this.#d=!0)}this.#d||this.#C("local")}else!this.#d&&this.data!==this.#f&&this.#C("local");this.#i("data")}finally{this.#l=!1}}}#C(e){this.#h=e,this.#c=this.dataBlock,this.#E=this.#a(this.#c),this.#f=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#y()),this.#i("data")}#D=e=>{const t=this.dataBlock;if(!this.host.isConnected||!t||e.target!==t||!this.#r(t))return;if(e.type==="datarelease"){this.#o=void 0,this.#v();return}const u=e.detail;this.#d=!0,this.#o=t,this.#m=this.#a(t),u?.mode?this.#h=u.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),e.type==="datachange"?this.#C(this.#h):(e.type==="datapending"?(this.#c=null,this.#p=null,this.callbacks.dataPending?.(this.#y(t))):(this.#p=new Error(u?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#y(t))),this.#i("data"))};setData(e,t,u={}){if(!qu(e))throw new TypeError(`'${e}' is not a data block type`);if(Object.keys(u).some(a=>a.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#v();const i=this.dataBlock;if(i&&this.#d&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const r=e==="application/json"?t.replace(/</g,"\\u003c"):t;if(/<\/script[\s/>]/i.test(r))throw new TypeError("Data blocks cannot contain a closing script tag");const s=i??this.host.ownerDocument.createElement("script");for(const[a,n]of Object.entries(u))s.setAttribute(a,n);s.type=e,s.textContent=r,i||this.host.append(s),this.#i("data")}connect(){const{host:e}=this;if(this.#e)return;const t=this.#e=e.ownerDocument,u=t.defaultView?.MutationObserver??MutationObserver;let i=Lt.get(t);if(!i){const s=new Set,a=new u(()=>s.forEach(n=>n.contextChanged()));a.observe(t.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),i={runtimes:s,observer:a},Lt.set(t,i)}i.runtimes.add(this),this.#t=void 0,this.contextChanged();const r=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const s of No)r.addEventListener.call(e,s,this.#D);this.#b=new u(()=>this.#v()),this.#b.observe(e,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#o=void 0,this.#v()}disconnect(){const e=this.#e;if(!e)return;this.#e=void 0,this.#b?.disconnect(),this.#b=void 0;const t=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const i of No)t.removeEventListener.call(this.host,i,this.#D);this.#c=null;const u=Lt.get(e);u?.runtimes.delete(this),u&&!u.runtimes.size&&(u.observer.disconnect(),Lt.delete(e))}},Iu=pt(class extends mt{constructor(e){if(super(e),e.type!==ne.PROPERTY&&e.type!==ne.ATTRIBUTE&&e.type!==ne.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Do(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===X||t===x)return t;const u=e.element,i=e.name;if(e.type===ne.PROPERTY){if(t===u[i])return X}else if(e.type===ne.BOOLEAN_ATTRIBUTE){if(!!t===u.hasAttribute(i))return X}else if(e.type===ne.ATTRIBUTE&&u.getAttribute(i)===t+"")return X;return Bo(e),t}}),qo=(e,t,u)=>{const i=new Map;for(let r=t;r<=u;r++)i.set(e[r],r);return i},Uu=pt(class extends mt{constructor(e){if(super(e),e.type!==ne.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,u){let i;u===void 0?u=t:t!==void 0&&(i=t);const r=[],s=[];let a=0;for(const n of e)r[a]=i?i(n,a):a,s[a]=u(n,a),a++;return{values:s,keys:r}}render(e,t,u){return this.dt(e,t,u).values}update(e,[t,u,i]){const r=R4(e),{values:s,keys:a}=this.dt(t,u,i);if(!Array.isArray(r))return this.ut=a,s;const n=this.ut??=[],o=[];let c,p,l=0,h=r.length-1,d=0,f=s.length-1;for(;l<=h&&d<=f;)if(r[l]===null)l++;else if(r[h]===null)h--;else if(n[l]===a[d])o[d]=ze(r[l],s[d]),l++,d++;else if(n[h]===a[f])o[f]=ze(r[h],s[f]),h--,f--;else if(n[l]===a[f])o[f]=ze(r[l],s[f]),ft(e,o[f+1],r[l]),l++,f--;else if(n[h]===a[d])o[d]=ze(r[h],s[d]),ft(e,r[l],r[h]),h--,d++;else if(c===void 0&&(c=qo(a,d,f),p=qo(n,l,h)),c.has(n[l]))if(c.has(n[h])){const y=p.get(a[d]),E=y!==void 0?r[y]:null;if(E===null){const w=ft(e,r[l]);ze(w,s[d]),o[d]=w}else o[d]=ze(E,s[d]),ft(e,r[l],E),r[y]=null;d++}else Ru(r[h]),h--;else Ru(r[l]),l++;for(;d<=f;){const y=ft(e,o[f+1]);ze(y,s[d]),o[d++]=y}for(;l<=h;){const y=r[l++];y!==null&&Ru(y)}return this.ut=a,Bo(e,o),X}}),Vo={};g(Vo,{compatibleControl:()=>Zo,formatWidgetDuration:()=>Uo,isRecord:()=>H,isWidgetFileFormat:()=>J4,localizedText:()=>Qo,matchesWidgetFileFormat:()=>Y4,parseWidgetDuration:()=>Ho,readWidgetOption:()=>sh,validWidgetOptionValue:()=>ah,widgetActionRows:()=>oh,widgetActionState:()=>uh,widgetConversionMethod:()=>lh,widgetDeclarations:()=>rh,widgetOptionAttribute:()=>Ko,widgetOptionAttributeValue:()=>ih,widgetOptionControls:()=>Z4,widgetOptionDeclaration:()=>Jo,widgetOptionGroupState:()=>eh,widgetOptionState:()=>Xo,widgetOptionType:()=>Wo,widgetOptionTypes:()=>Io,widgetOptionValue:()=>Qe,widgetReferenceOption:()=>nh,widgetTreeLeaves:()=>qt});var Io=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],Z4=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],X4=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,Q4=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function J4(e){return typeof e=="string"&&(X4.test(e)||Q4.test(e))}function Y4(e,t){const u=t.toLowerCase();return u.startsWith(".")?e.name.toLowerCase().endsWith(u):e.type.split(";",1)[0].trim().toLowerCase()===u}function Uo(e){if(!Number.isFinite(e)||e<0)return"";const[t,u=""]=e.toFixed(9).split("."),i=Number(t),r=Math.floor(i/3600),s=Math.floor(i/60)%60,a=u.replace(/0+$/,"");return`${r?`${r}:${String(s).padStart(2,"0")}`:s}:${String(i%60).padStart(2,"0")}${a?`.${a}`:""}`}function Ho(e){const t=e.trim().split(":");if(t.length>3||!t.every((r,s)=>(s===t.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(r)))return;const u=t.map(Number);if(u.slice(1).some(r=>r>=60))return;const i=u.reduce((r,s)=>r*60+s,0);return Number.isFinite(i)?i:void 0}var H=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Ze=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,Xe=e=>typeof e=="string"?e:void 0,V=(e,t)=>{if(typeof e=="string")return e;if(!H(e))return;const u=Object.entries(e).filter(i=>typeof i[1]=="string");return Qo(Object.fromEntries(u),t)},Hu=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,t=>t.toUpperCase());function Wo(e){return e===Boolean?"boolean":e===Number?"number":e===Array?"array":e===Object?"object":e===String||e===void 0?"string":Io.includes(e)?e:"string"}function Ko(e,t){return t.attribute===!1?null:typeof t.attribute=="string"?t.attribute:e.toLowerCase()}function Qe(e,t=0){return e==null||t>8?null:typeof e=="string"||typeof e=="boolean"?e:typeof e=="number"?Number.isFinite(e)?e:null:Array.isArray(e)?e.slice(0,1e3).map(u=>Qe(u,t+1)):H(e)&&Object.getPrototypeOf(e)===Object.prototype||H(e)&&Object.getPrototypeOf(e)===null?Object.fromEntries(Object.entries(e).slice(0,1e3).map(([u,i])=>[u,Qe(i,t+1)])):null}var Go=(e,t)=>({...e.hidden===!0?{hidden:!0}:{},...e.disabled===!0?{disabled:!0}:{},...V(e.disabledReason,t)?{disabledReason:V(e.disabledReason,t)}:{}});function eh(e,t,u){const i=H(t)?t:{};return{name:e,label:V(i.label,u)??Hu(e),...V(i.description,u)?{description:V(i.description,u)}:{},...i.collapsible===!0?{collapsible:!0}:{},...i.collapsed===!0?{collapsed:!0}:{},...i.advanced===!0?{advanced:!0}:{}}}var Zo=(e,t,u)=>e==="boolean"?t==="checkbox"||t==="switch":e==="string"?t==="language":e==="number"?t==="input"||t==="range"||t==="duration":e==="select"?t==="select"||u===!0&&t==="tree"||!u&&(t==="radio"||t==="segmented"):!1;function th(e,t){const u=new Set;let i=1e3;const r=(s,a=0)=>a>8?[]:s.slice(0,Math.max(0,i)).flatMap(n=>{if(i--<=0||!H(n))return[];const o=V(n.label,t)??Xe(n.value)??"Group",c=V(n.description,t),p={label:o,...c?{description:c}:{}};if(Array.isArray(n.children)){const l=r(n.children,a+1);return l.length?[{...p,children:l}]:[]}return typeof n.value!="string"||u.has(n.value)?[]:(u.add(n.value),[{...p,value:n.value}])});return r(e)}function qt(e){return e.flatMap(t=>t.children?qt(t.children):typeof t.value=="string"?[{value:t.value,label:t.label,...t.description?{description:t.description}:{}}]:[])}function Xo(e,t,u,i){const r=H(t)?t:{},s=Wo(r.type),a=s==="select"&&r.multiple===!0&&r.control==="tree"?th(Array.isArray(r.options)?r.options:[],i):void 0,n=a?qt(a):Array.isArray(r.options)?r.options.flatMap(c=>H(c)&&typeof c.value=="string"?[{value:c.value,label:V(c.label,i)??c.value,...V(c.description,i)?{description:V(c.description,i)}:{}}]:[]):void 0,o={...Go(r,i),name:e,type:s,label:V(r.label,i)??Hu(e),attribute:Ko(e,r),value:Qe(u),...s==="boolean"&&r.attribute!==!1&&r.inverted===!0?{inverted:!0}:{},description:V(r.description,i),placeholder:V(r.placeholder,i),multiline:r.multiline===!0||void 0,min:Ze(r.min),max:Ze(r.max),step:Ze(r.step),pattern:Xe(r.pattern),minlength:Ze(r.minlength),maxlength:Ze(r.maxlength),swatches:Array.isArray(r.swatches)?r.swatches.filter(c=>typeof c=="string"):void 0,media:s==="media"&&(r.media==="image"||r.media==="audio"||r.media==="video")?r.media:void 0,accept:s==="media"?Xe(r.accept):void 0,multiple:r.multiple===!0||void 0,choices:n,tree:a,selector:s==="reference"?Xe(r.selector):void 0,excludeSelf:s==="reference"&&typeof r.excludeSelf=="boolean"?r.excludeSelf:void 0,group:Xe(r.group),control:Zo(s,r.control,r.multiple)?r.control:void 0,unit:Xe(r.unit),steps:s==="number"&&Array.isArray(r.steps)?[...new Set(r.steps.filter(c=>Ze(c)!==void 0))].sort((c,p)=>c-p):void 0,readOnly:r.readOnly===!0||void 0};return Object.fromEntries(Object.entries(o).filter(([,c])=>c!==void 0))}function uh(e,t,u){const i=H(t)?t:{},r=V(i.description,u);return{name:e,label:V(i.label,u)??Hu(e),...r?{description:r}:{},...Go(i,u),...typeof i.group=="string"?{group:i.group}:{},...typeof i.buttonGroup=="string"?{buttonGroup:i.buttonGroup}:{},...typeof i.icon=="string"?{icon:i.icon}:{},...i.intent==="default"||i.intent==="danger"?{intent:i.intent}:{},...V(i.confirm,u)?{confirm:V(i.confirm,u)}:{},...H(i.input)&&i.input.type==="file"?{input:{type:"file",...typeof i.input.accept=="string"?{accept:i.input.accept}:{},...i.input.multiple===!0?{multiple:!0}:{}}}:{}}}function ih(e,t,u=!1,i=!1){return e==="boolean"?t===!i?"":null:t===null||t===""?null:e==="object"||e==="array"||e==="select"&&u?JSON.stringify(t):String(t)}function Qo(e,t){if(typeof e=="string")return e;if(!e)return;const u=t.toLowerCase(),i=Object.keys(e).find(a=>a.toLowerCase()===u),r=u.split("-")[0],s=Object.keys(e).find(a=>a.toLowerCase()===r);return i&&e[i]||s&&e[s]||e._}function rh(e,t){const u=i=>{try{const r=e[i],s=H(r)?r:e.constructor[i];return H(s)?i==="convertFrom"||i==="convertTo"?s:Nt(e,s)??{}:{}}catch{return{}}};return t==="options"?{...u("dynamicOptions"),...u(t)}:u(t)}function Jo(e,t,u){if(!H(u)||typeof u.attribute=="string"||u.attribute===!1)return u;let i;try{i=e.constructor.elementProperties}catch{return u}const r=i instanceof Map?i.get(t):void 0;return H(r)?typeof r.attribute=="string"||r.attribute===!1?{...u,attribute:r.attribute}:r.state===!0?{...u,attribute:!1}:u:u}function sh(e,t,u,i){const r=Jo(e,t,u);let s=null;try{s=e[t]}catch{}const a=Xo(t,r,s,i);if(a.inverted&&a.attribute!==null)return{...a,value:!e.hasAttribute(a.attribute)};if(s!==void 0||a.attribute===null)return a;const n=e.getAttribute(a.attribute),o=a.type==="boolean"?n!==null:a.type==="number"&&n!==null?Number(n):n;return{...a,value:Qe(o)}}function ah(e,t,u){if(t===null||t==="")return!0;if(e.type==="boolean")return typeof t=="boolean";if(e.type==="number")return typeof t=="number"&&Number.isFinite(t)&&(e.control!=="duration"||t>=0)&&(e.min===void 0||t>=e.min)&&(e.max===void 0||t<=e.max)&&(!e.steps?.length||e.steps.includes(t))&&(e.control!=="duration"||!e.step||e.step<=0||Math.abs((t-(e.min??0))/e.step-Math.round((t-(e.min??0))/e.step))<1e-7);if(e.type==="reference")return typeof t=="string"&&!!e.choices?.some(i=>i.value===t);if(e.type==="select"){let i=null;if(e.control==="tree")try{i=u[e.name]}catch{return!1}const r=s=>typeof s=="string"&&(e.control==="tree"?!!e.choices?.some(a=>a.value===s)||Array.isArray(i)&&i.includes(s):!e.choices?.length||e.choices.some(a=>a.value===s));return e.multiple?Array.isArray(t)&&t.every(r):r(t)}return!0}function nh(e,t,u,i,r=u){if(t.type!=="reference")return t;const s=new Map;r.querySelectorAll("[id]").forEach(a=>{a.id&&s.set(a.id,(s.get(a.id)??0)+1)});try{const a=Array.from(u.querySelectorAll(t.selector??"*")).flatMap(n=>{if(!i(n)||!n.id||s.get(n.id)!==1||t.excludeSelf!==!1&&n===e)return[];const o=n.getAttribute("aria-label")||n.getAttribute("title")||n.localName;return[{value:n.id,label:`${o} #${n.id}`}]});return{...t,choices:a,...typeof t.value=="string"&&t.value&&!a.some(n=>n.value===t.value)?{referenceMissing:!0}:{}}}catch{return{...t,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function oh(e){const t=[];for(const u of e){const i=t.at(-1);u.buttonGroup&&i?.[0].buttonGroup===u.buttonGroup?i.push(u):t.push([u])}return t}function lh(e,t){try{const u=typeof t=="string"?e[t]:t;return typeof u=="function"?u:void 0}catch{return}}var ch=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],dh=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),Yo=e=>e.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function el(e){try{return new Intl.Locale(e).language}catch{return""}}function hh(e){const t=new Intl.DisplayNames([e],{type:"language",fallback:"none"});return t.resolvedOptions().locale.split("-")[0]===e.split("-")[0]?t.of(e):void 0}var Vt=[...ch].sort((e,t)=>e.name.localeCompare(t.name,"en",{sensitivity:"base"})).map(({code:e,name:t})=>{const u=hh(e),i=u&&Yo(u)!==Yo(t)&&!e.startsWith("en-")?`${t} (${u})`:t;return{value:e,label:i,description:e}}),ph=new Map(Vt.map(e=>[e.value,el(e.value)]));function mh(e=globalThis.navigator?.languages??[]){const t=new Set(e.map(el)),u=[],i=[];for(const r of Vt)(t.has(ph.get(r.value))?u:i).push(r);return!u.length||!i.length?Vt:[...u,{...i[0],dividerBefore:!0},...i.slice(1)]}function fh(e){const t=Vt.find(u=>u.value.toLowerCase()===e.toLowerCase());if(t)return t.label;try{return dh.of(e)??e}catch{return e}}var vh=globalThis.HTMLElement??class{},gh=class H0 extends vh{static observedAttributes=["label","value","placeholder","disabled"];#e;#t;#u;#s=new Map;constructor(){super();const t=this.attachShadow({mode:"open",delegatesFocus:!0}),u=this.ownerDocument,i=u.createElement("style");i.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#e=u.createElement("select"),this.#e.setAttribute("part","control"),this.#t=u.createElement("option"),this.#t.value="",this.#u=u.createElement("option"),this.#e.append(this.#t);for(const{value:r,label:s}of mh(u.defaultView?.navigator.languages)){const a=u.createElement("option");a.value=r,a.textContent=s,this.#s.set(r.toLowerCase(),r),this.#e.append(a)}this.#e.addEventListener("change",r=>{r.stopPropagation(),!this.disabled&&(this.value=this.#e.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),t.append(i,this.#e)}get label(){return this.getAttribute("label")??"Language"}set label(t){this.setAttribute("label",t)}get value(){return this.getAttribute("value")??""}set value(t){t?this.setAttribute("value",t):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(t){t===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",t)}get disabled(){return this.hasAttribute("disabled")}set disabled(t){this.toggleAttribute("disabled",t)}connectedCallback(){for(const t of H0.observedAttributes){if(!Object.hasOwn(this,t))continue;const u=Reflect.get(this,t);Reflect.deleteProperty(this,t),Reflect.set(this,t,u)}this.#e.setAttribute("aria-label",this.label),this.#e.disabled=this.disabled,this.#t.textContent=this.placeholder,this.#n()}attributeChangedCallback(t,u,i){u!==i&&(t==="value"?this.#n():t==="label"?this.#e.setAttribute("aria-label",this.label):t==="disabled"?this.#e.disabled=this.disabled:t==="placeholder"&&(this.#t.textContent=this.placeholder))}#n(){const t=this.value,u=this.#s.get(t.toLowerCase());t&&!u?(this.#u.value=t,this.#u.textContent=fh(t),this.#t.after(this.#u)):this.#u.remove(),this.#e.value=u??t}};function bh(){const e=globalThis.customElements;e&&!e.get("ww-language-picker")&&e.define("ww-language-picker",gh)}var tl=L`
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

`;function Ch(e,t){if(e.type==="boolean")return t.checked;if(e.type==="select"&&e.multiple)return Array.from(t.selectedOptions,u=>u.value);if(e.type==="number"){if(!t.value.trim())return null;if(e.control!=="duration")return Number(t.value);const u=Ho(t.value),i=e.step&&e.step>0?(u-(e.min??0))/e.step:0;if(u===void 0||e.min!==void 0&&u<e.min||e.max!==void 0&&u>e.max||Math.abs(i-Math.round(i))>1e-7){t.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),t.reportValidity();return}return u}if(e.type==="object"||e.type==="array"){if(!t.value.trim())return null;try{return Qe(JSON.parse(t.value))}catch{t.setCustomValidity("Enter valid JSON"),t.reportValidity();return}}return t.value}function ul(e,t,u="",i){if(e.hidden)return x;const r=!!(e.disabled||e.readOnly),s=h=>{r||t(e.name,h)},a=h=>{if(r)return;const d=h.currentTarget;if("setCustomValidity"in d&&d.setCustomValidity(""),"checkValidity"in d&&!d.checkValidity()){d.reportValidity();return}const f=Ch(e,d);f!==void 0&&s(f)},n=C`${e.description?C`<span class="develop-field-help">${e.description}</span>`:x}
    ${e.disabledReason&&r?C`<span class="develop-field-help">${e.disabledReason}</span>`:x}`,o=e.unit?C`<span class="widget-option-unit">${e.unit}</span>`:x,c=i?.label??C`<span class="develop-field-label" id=${`widget-${u}${e.name}`}>${e.label}</span>`;if(e.type==="boolean")return C`
    <label class="develop-field widget-option-checkbox" title=${e.disabledReason??e.description??""}>
      <input type="checkbox" class=${e.control==="switch"?"editor-switch":x} role=${e.control==="switch"?"switch":x}
        .checked=${e.value===!0} ?disabled=${r} @change=${a} />
      <span class="develop-field-label">${e.label}</span>${o}
    </label>${n}
  `;const p=e.value===null?"":typeof e.value=="object"?JSON.stringify(e.value,void 0,2):String(e.value);if(e.type==="select"&&e.control==="tree"){const h=new Set(Array.isArray(e.value)?e.value.filter(E=>typeof E=="string"):[]),d=(E,w)=>{const D=new Set(h);for(const B of E)w?D.add(B):D.delete(B);s([...D])},f=(E,w,D)=>{const B=qt(E).map(P=>P.value),A=B.filter(P=>h.has(P)).length;return C`<label><input type="checkbox" data-tree-group=${D??x} ?data-tree-select-all=${D===void 0}
        .checked=${B.length>0&&A===B.length} .indeterminate=${A>0&&A<B.length}
        ?disabled=${r||!B.length} @click=${P=>P.stopPropagation()}
        @change=${P=>d(B,P.currentTarget.checked)} />${w}</label>`},y=E=>C`<ul>${E.map(w=>C`<li>
      ${w.children?C`<details><summary>${f(w.children,w.label,w.label)}</summary>
        ${y(w.children)}</details>`:C`<label title=${w.description??""}>
        <input type="checkbox" data-value=${w.value} .checked=${h.has(w.value)} ?disabled=${r}
          @change=${D=>d([w.value],D.currentTarget.checked)} />${w.label}</label>`}
    </li>`)}</ul>`;return C`<div class="develop-field widget-option-field">${c}
      <div class="widget-option-tree" role="group" aria-label=${e.label}>
        ${f(e.tree??[],"Select all")}${y(e.tree??[])}
      </div>${n}</div>`}if(e.type==="select"&&(e.control==="radio"||e.control==="segmented")){const h=`widget-${u}${e.name}`;return C`<div class="develop-field widget-option-field">
      ${c}
      <div class=${e.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${e.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,e.choices?.length??1))}`:x}
        role="group" aria-labelledby=${h}>
        ${(e.choices??[]).map(d=>e.control==="radio"?C`
          <label><input type="radio" name=${h} value=${d.value} .checked=${e.value===d.value}
            ?disabled=${r} @change=${()=>s(d.value)} />${d.label}</label>`:C`
          <button type="button" aria-pressed=${e.value===d.value} title=${d.description??d.label}
            ?disabled=${r} @click=${()=>s(d.value)}>${d.label}</button>`)}
      </div>${o}${n}
    </div>`}let l;if(e.type==="number"&&e.control==="duration")l=C`<input type="text" data-duration aria-label=${e.label} inputmode="decimal" .value=${typeof e.value=="number"?Uo(e.value):""}
      placeholder=${e.placeholder??"m:ss"} min=${e.min??0} max=${e.max??x} step=${e.step??x}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${a} />`;else if(e.type==="reference"||e.type==="select"){const h=e.choices??[],d=!!(p&&!h.some(f=>f.value===p));l=i?C`<style-combobox .label=${e.label} .editable=${!1} .disabled=${r}
      .multiple=${!!e.multiple} .values=${Array.isArray(e.value)?e.value.map(String):[]}
      .value=${p} .placeholder=${e.placeholder??"Default"}
      .options=${[...e.multiple?[]:[{value:"",label:"Default"}],...!e.multiple&&d?[{value:p,label:e.type==="reference"?`Missing reference: #${p}`:p,disabled:e.type==="reference"}]:[],...h]}
      @combobox-change=${f=>{if(f.stopPropagation(),e.type==="reference"&&f.detail.value&&!h.some(E=>E.value===f.detail.value))return;const y=f.detail.values??[];e.multiple?s(h.length?y.filter(E=>h.some(w=>w.value===E)):y):s(f.detail.value||null)}}></style-combobox>`:C`<select aria-label=${e.label} ?multiple=${e.multiple} ?disabled=${r} @change=${a}>
      ${e.multiple?x:C`<option value="" .selected=${!p}>${e.placeholder??"Default"}</option>`}
      ${!e.multiple&&d?C`<option .value=${p} .selected=${!0} ?disabled=${e.type==="reference"}>${e.type==="reference"?`Missing reference: #${p}`:p}</option>`:x}
      ${h.map(f=>C`<option .value=${f.value}
        .selected=${Array.isArray(e.value)?e.value.includes(f.value):f.value===p}>${f.label}</option>`)}
    </select>`}else if(e.type==="number"&&e.control==="range"){const h=[...new Set(e.steps??[])].sort((y,E)=>y-E).filter(y=>(e.min===void 0||y>=e.min)&&(e.max===void 0||y<=e.max)),d=h.length>0,f=typeof e.value=="number"?e.value:e.min??h[0]??0;l=C`<input type="range" aria-label=${e.label} min=${d?0:e.min??0} max=${d?h.length-1:e.max??100}
      step=${d?1:e.step??1} .value=${String(d?Math.max(0,h.indexOf(f)):f)}
      aria-valuetext=${`${p}${e.unit?` ${e.unit}`:""}`} ?disabled=${r}
      @input=${y=>{const E=y.currentTarget;s(d?h[Number(E.value)]:Number(E.value))}} /><output>${p}</output>`}else if(i&&e.type==="number"&&e.control!=="input"){const h=e.steps?.length?e.steps:[e.min??0,(e.min??0)+(e.step??1),e.max??(e.min??0)+10*(e.step??1)],d=[...new Set(h)].filter(f=>(e.min===void 0||f>=e.min)&&(e.max===void 0||f<=e.max));l=C`<style-combobox .showValue=${!0} .label=${`${e.label}${e.unit?` (${e.unit})`:""}`} .value=${p}
      .unit=${e.unit??""} .disabled=${r} .placeholder=${e.placeholder??"Default"}
      .options=${d.map((f,y)=>({value:String(f),label:e.steps?.length?"Value":["Low","Medium","High"][y]}))}
      @combobox-change=${f=>{f.stopPropagation();const y=f.detail.value.trim(),E=Number(y),w=document.createElement("input");if(w.type="number",w.required=!0,e.min!==void 0&&(w.min=String(e.min)),e.max!==void 0&&(w.max=String(e.max)),w.step=e.step===void 0?"any":String(e.step),w.value=y,!y||Number.isFinite(E)&&w.checkValidity()&&(!e.steps?.length||e.steps.includes(E)))s(y?E:null);else{const D=f.currentTarget;D.value=p,D.close(!0)}}}></style-combobox>`}else e.type==="color"?l=i?C`<ribbon-combobox variant="color" .name=${`widget-${u}${e.name}`} .label=${e.label}
      .value=${i.safeColor(p)} .swatches=${e.swatches??[]} .disabled=${r}
      @ribbon-combobox-change=${h=>{h.stopPropagation(),s(h.detail.value||null)}}></ribbon-combobox>`:C`<input type="color" aria-label=${e.label} .value=${p}
      ?disabled=${r} @change=${a} />
      ${e.swatches?.length?C`<select aria-label=${`${e.label} presets`} ?disabled=${r} @change=${a}>
        <option value="" .selected=${!e.swatches.includes(p)}>Custom</option>
        ${e.swatches.map(h=>C`<option .value=${h} .selected=${h===p}>${h}</option>`)}
      </select>`:x}`:e.type==="media"?l=C`<div class="widget-option-media">
      <input type="url" aria-label=${e.label} .value=${p} placeholder=${e.placeholder??"https://\u2026"}
        ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${a} />
      <button type="button" class="widget-option-media-pick" ?disabled=${r}
        @click=${async h=>{const d=h.currentTarget,f=i?.pickMedia?await i.pickMedia(e):await Fo(d,{media:e.media,accept:e.accept});f!==null&&!r&&s(f)}}>Choose…</button>
      ${p&&!r?C`<button type="button" class="widget-option-media-clear" @click=${()=>s(null)}>Clear</button>`:x}
    </div>`:e.type==="object"||e.type==="array"?l=C`<textarea data-json aria-label=${e.label} spellcheck="false" .value=${p} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${a}></textarea>`:e.type==="string"&&e.control==="language"?(bh(),l=C`<ww-language-picker .label=${e.label} .value=${p} .placeholder=${e.placeholder} .disabled=${r}
      @change=${h=>s(h.currentTarget.value||null)}></ww-language-picker>`):e.type==="string"&&e.multiline?l=C`<textarea aria-label=${e.label} .value=${p} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      minlength=${e.minlength??x} maxlength=${e.maxlength??x} @change=${a}></textarea>`:l=C`<input type=${e.type==="string"?"text":e.type} aria-label=${e.label} .value=${p} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      min=${e.min??x} max=${e.max??x} step=${e.step??(!i&&e.type==="number"?"any":x)}
      pattern=${e.pattern??x} minlength=${e.minlength??x} maxlength=${e.maxlength??x}
      @change=${a} />`;return C`<div class="develop-field widget-option-field">${c}
    <span class="widget-option-value">${l}${i&&e.type==="number"&&!e.control?x:o}</span>${n}</div>`}function il(e,t,u,i,r){const s=e.filter(c=>!c.hidden),a=t.filter(c=>!c.hidden);if(!s.length&&!a.length)return x;const n=c=>C`
    ${s.filter(p=>(p.group||void 0)===c).map(i)}
    ${r(a.filter(p=>(p.group||void 0)===c))}`,o=[...u];for(const c of[...s,...a])c.group&&!o.some(p=>p.name===c.group)&&o.push({name:c.group,label:c.group});return C`<div class="widget-options">${n()}
    ${Uu(o.filter(c=>[...s,...a].some(p=>p.group===c.name)),c=>c.name,c=>C`
      <section class="widget-option-group" data-group=${c.name}>
        ${c.collapsible||c.advanced?C`<details .open=${!c.collapsed&&!c.advanced}>
          <summary>${c.label}</summary>
          ${c.description?C`<p class="develop-field-help">${c.description}</p>`:x}
          <div class="widget-option-group-fields">${n(c.name)}</div>
        </details>`:C`<strong>${c.label}</strong>
          ${c.description?C`<p class="develop-field-help">${c.description}</p>`:x}
          <div class="widget-option-group-fields">${n(c.name)}</div>`}
      </section>`)}
  </div>`}var rl=Object.defineProperty,yh=Object.getOwnPropertyDescriptor,wh=Object.getOwnPropertyNames,Eh=Object.prototype.hasOwnProperty,xh=(e,t)=>{for(var u in t)rl(e,u,{get:t[u],enumerable:!0})},sl=(e,t,u,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of wh(t))!Eh.call(e,r)&&r!==u&&rl(e,r,{get:()=>t[r],enumerable:!(i=yh(t,r))||i.enumerable});return e},al=(e,t,u)=>(sl(e,t,"default"),u&&sl(u,t,"default")),nl={};xh(nl,{BrowserWidgetResultStorage:()=>ll,HttpWidgetResultStorage:()=>dl,LitElementWw:()=>gl,WidgetDrawer:()=>Bh,WidgetResultConflict:()=>Je,effectAccepts:()=>H4,hasShape:()=>U4,isBoolean:()=>$o,isDataBlockType:()=>qu,isNumber:()=>Rt,isSeries:()=>So,isString:()=>Mt,isTable:()=>Po,renderWidgetOptionField:()=>ul,renderWidgetOptions:()=>il,requestMedia:()=>Fo,resolveDeclarations:()=>Nt,widgetOptionControlStyles:()=>tl,widgetResultEndpoint:()=>Wu});var O={};al(O,Vo);var Je=class extends Error{constructor(){super("A newer result is already saved.")}};function It(e){return e==="application/json"||e==="application/xml"}function ol(e){if(e.type==="application/json")e.text.trim()&&JSON.parse(e.text);else{if(/<\/script[\s/>]/i.test(e.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(e.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var ll=class{constructor(e,t){this.storage=e,this.key=t}async load(e){e.throwIfAborted();const t=this.storage.getItem(this.key);if(t===null)return null;const u=JSON.parse(t);if(!It(u?.type)||typeof u.text!="string")throw new Error("The browser result is invalid.");return{type:u.type,text:u.text,revision:t}}async save(e,t,u){if(u.throwIfAborted(),this.storage.getItem(this.key)!==t)throw new Je;const i=JSON.stringify(e);return this.storage.setItem(this.key,i),i}};function Wu(e,t){const u=new URL(e,t);if(!["http:","https:"].includes(u.protocol)||u.username||u.password||u.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return u}function cl(e){const t=e.headers.get("ETag");return t&&/^"[!#-~\u0080-\u00ff]*"$/.test(t)?t:null}var dl=class{constructor(e,t=globalThis.fetch.bind(globalThis)){this.request=t,this.endpoint=Wu(e.href,e.href)}endpoint;fetch(e,t){return this.request(this.endpoint.href,{...e,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([t,AbortSignal.timeout(15e3)])})}async load(e){const t=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},e);if(t.status===404)return null;if(t.status!==200)throw new Error(`Could not load the remote result (HTTP ${t.status}).`);const u=t.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!It(u))throw new Error("The endpoint must return a JSON or XML result.");const i=cl(t);if(!i)throw new Error("The endpoint must return a strong ETag.");return{type:u,text:await t.text(),revision:i}}async save(e,t,u){const i=await this.fetch({method:"PUT",headers:{"Content-Type":e.type,...t===null?{"If-None-Match":"*"}:{"If-Match":t}},body:e.text},u);if(i.status===412)throw new Je;if(![200,201,204].includes(i.status))throw new Error(`Could not save the remote result (HTTP ${i.status}).`);const r=cl(i);if(r)return r;const s=await this.load(u);if(s?.type===e.type&&s.text===e.text)return s.revision;throw new Je}};function Dh(e){const t=[];for(let s=e;s;){const a=s.getRootNode();if(s.id&&Array.from(a.querySelectorAll("[id]")).filter(n=>n.id===s.id).length===1)t.unshift(`#${s.id}`);else{const n=s.parentNode?.children;t.unshift(`${s.localName}:${n?Array.from(n).indexOf(s):0}`)}s.parentElement&&!t[0].startsWith("#")?s=s.parentElement:s="host"in a?a.host:null}const{origin:u,pathname:i,search:r}=new URL(e.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([u,i,r,t])}`}function hl(e){return Array.from(e.children).find(t=>t.localName==="script"&&t.namespaceURI==="http://www.w3.org/1999/xhtml"&&t.getAttribute("slot")==="data"&&It(t.getAttribute("type"))&&!t.hasAttribute("src"))}var Ah=class{constructor(e,t,u,i,r){this.block=e,this.type=t,this.defaults=u,this.storage=i,this.update=r,this.widget=e.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=e.textContent??"",e.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&hl(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=e=>{e.target!==this.block||e.defaultPrevented||(e.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(e,t={}){this.block.dispatchEvent(new CustomEvent(e,{bubbles:!0,detail:{mode:"local",...t}}))}report(e,t){this.status={state:e,message:t},this.update(this.status),e==="loading"&&this.notify("datapending"),(e==="saving"||e==="saved"||e==="error"||e==="conflict")&&this.notify("datapersistence",{state:e==="saving"?"pending":e==="saved"?"saved":"error",message:t})}fail(e){if(this.controller.signal.aborted)return;const t=e instanceof Error?e.message:String(e);this.ready||this.notify("dataerror",{message:t}),this.report(e instanceof Je?"conflict":"error",t)}async load(){const e=this.controller.signal;this.report("loading");try{const t=await this.storage.load(e);if(e.aborted||!this.current)return;if(t&&t.type!==this.type)throw new Error("The saved result uses a different format.");t&&ol(t),this.revision=t?.revision??null;const u=t?.text??this.defaults;this.saved=this.type==="application/json"?u.replace(/</g,"\\u003c"):u;const i=this.block.textContent!==this.loadBase;!i&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),t&&i&&this.dirty?this.fail(new Je):(this.report(t?"saved":"ready"),this.flush())}catch(t){this.fail(t)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const e=this.block.textContent??"";e!==this.observed&&(this.observed=e,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const e=this.controller.signal;this.saving=!0;try{for(;!e.aborted&&this.current&&this.dirty;){const t={type:this.type,text:this.block.textContent??""};ol(t),this.report("saving");const u=await this.storage.save(t,this.revision,e);if(e.aborted||!this.current)return;this.revision=u,this.saved=t.text}!e.aborted&&this.status.state==="saving"&&this.report("saved")}catch(t){this.fail(t)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},pl=new WeakMap,ml={kind:"browser"},Bh=class extends Pe{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[tl,L`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(e){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(t=>{const u=this.target;t.some(({target:i})=>i===u||i.parentNode===u||this.binding?.block.contains(i))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),e.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=e=>{e.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(e=this.target){return!!e&&e===this.target&&this.isConnected&&e.isConnected&&e.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const e=this.ownerDocument.defaultView?.localStorage;if(!e)throw new Error("Browser storage is unavailable.");return e}endpoint(e){if(!e.trim())throw new Error("Enter a storage endpoint.");return Wu(e.trim(),this.ownerDocument.baseURI).href}sync(){const e=this.target;if(!this.active(e)){this.setting!==void 0&&this.reset();return}const t=e.getAttribute("standalone").trim(),u=e.id;if(t!==this.setting||u!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=t,this.identity=u,this.key=Dh(e);let s=null;try{s=this.browserStorage().getItem(this.preferenceKey)}catch{}const a=s??t;this.draftKind=a?"http":"browser",this.draftUrl=a||t;try{this.destination=a?{kind:"http",url:this.endpoint(a)}:ml,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const i=hl(e),r=i?.type;if(this.binding&&(this.binding.block!==i||this.binding.type!==r)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!i||!It(r)){this.defaults=void 0;return}if(this.defaults?.block!==i||this.defaults.type!==r){const s=pl.get(i),a=s?.type===r?s:{type:r,text:i.textContent??""};pl.set(i,a),this.defaults={block:i,...a}}!this.binding&&this.destination&&!this.status&&this.bind(i,r),this.binding?.changed()}bind(e,t){if(!(!this.destination||!this.defaults||!this.key))try{const u=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new ll(this.browserStorage(),this.key):new dl(new URL(this.destination.url)));this.binding=new Ah(e,t,this.defaults.text,u,i=>{this.status=i,this.requestUpdate()})}catch(u){this.status={state:"error",message:this.message(u)},e.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=e=>{e.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(ml)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=e=>{e.preventDefault();const t=e.currentTarget.querySelector("#storage-url");if(!t)return;let u;try{u=this.endpoint(t.value)}catch(i){t.setCustomValidity(this.message(i)),t.reportValidity();return}this.switchStorage({kind:"http",url:u})&&(this.draftUrl=u),this.requestUpdate()};switchStorage(e){if(this.status?.state==="saving")return!1;if(e.kind===this.destination?.kind&&(e.kind==="browser"||this.destination.kind==="http"&&this.destination.url===e.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=e;try{this.browserStorage().setItem(this.preferenceKey,e.kind==="http"?e.url:"")}catch{}return this.sync(),!0}message(e){const t=e instanceof Error?e.message:String(e??"");return t.trim()?t:"The action could not be completed."}confirm(e){return this.ownerDocument.defaultView?.confirm?.(e)===!0}locale(e){return e.closest("[lang]")?.getAttribute("lang")??e.ownerDocument.documentElement.lang??"en"}option(e,t,u){const i=(0,O.readWidgetOption)(e,t,u,this.locale(e));return(0,O.widgetReferenceOption)(e,i,e.getRootNode(),r=>r.namespaceURI==="http://www.w3.org/1999/xhtml"&&r.localName.includes("-")&&r.matches(":defined"))}setOption=(e,t)=>{const u=this.target;if(!this.active(u))return;const i=(0,O.widgetDeclarations)(u,"options");if(!Object.hasOwn(i,e))return;const r=this.option(u,e,i[e]);if(r.hidden||r.disabled||r.readOnly||!(0,O.validWidgetOptionValue)(r,t,u)){this.requestUpdate();return}try{if(r.attribute===null)u[e]=t;else{const s=r.attribute.toLowerCase();if(s.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(s))throw new TypeError(`The ${s} attribute cannot be set as an option.`);const a=(0,O.widgetOptionAttributeValue)(r.type,t,r.multiple,r.inverted);if(a===null)u.removeAttribute(r.attribute);else{const n=a.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(s)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(n))throw new TypeError("The option contains an unsafe URL.");u.setAttribute(r.attribute,a)}}this.actionError=void 0}catch(s){this.actionError={name:"",message:this.message(s)}}this.requestUpdate()};action(e,t){const u=(0,O.widgetDeclarations)(e,"actions"),i=Object.hasOwn(u,t)?(0,O.widgetConversionMethod)(e,t):void 0;return i?{method:i,state:(0,O.widgetActionState)(t,u[t],this.locale(e))}:void 0}async run(e,t){if(this.running)return;const u=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await t()}catch(i){this.running===u&&(this.actionError={name:e,message:this.message(i)})}finally{this.running===u&&(this.running=void 0,this.requestUpdate())}}invoke=e=>{const t=this.target;if(!this.active(t)||this.running||this.fileSelection)return;const u=this.action(t,e);if(!u||u.state.hidden||u.state.disabled||u.state.confirm&&!this.confirm(u.state.confirm))return;const i=async r=>{const s=this.action(t,e);!this.active(t)||s?.method!==u.method||s.state.hidden||s.state.disabled||s.state.confirm!==u.state.confirm||JSON.stringify(s.state.input)!==JSON.stringify(u.state.input)||r&&!s.state.input?.multiple&&r.length!==1||await this.run(e,async()=>{r?await u.method.call(t,r):await u.method.call(t)})};u.state.input?this.pick({accept:u.state.input.accept??"",multiple:u.state.input.multiple,select:i}):i()};pick(e){const t=this.renderRoot.querySelector("input[type=file]");t.accept=e.accept,t.multiple=e.multiple===!0,t.value="",this.fileSelection=e;try{t.click()}catch(u){this.fileSelection=void 0,this.actionError={name:"",message:this.message(u)}}this.requestUpdate()}filePicked=e=>{const t=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!t||e.type==="cancel")return;const u=Array.from(e.currentTarget.files??[]);u.length&&t.select(u)};formats(e,t){return Object.entries((0,O.widgetDeclarations)(e,t)).filter(([u,i])=>(0,O.isWidgetFileFormat)(u)&&(0,O.widgetConversionMethod)(e,i)).map(([u])=>u)}convert(e,t,u){if(!this.active(e)||this.running||this.fileSelection)return;const i=()=>{const a=(0,O.widgetDeclarations)(e,t);return Object.hasOwn(a,u)?(0,O.widgetConversionMethod)(e,a[u]):void 0},r=i();if(!r)return;const s=async a=>this.run(`${t}:${u}`,async()=>{if(!this.active(e)||i()!==r)return;const n=a?.[0];if(t==="convertFrom"&&(!n||!(0,O.matchesWidgetFileFormat)(n,u)))throw new TypeError(`Choose a ${u} file to import.`);const o=n?e.outerHTML:null,c=await(n?r.call(e,n):r.call(e));if(!(!this.active(e)||i()!==r)){if(c===null||c===!1){if(n)throw new Error("The file could not be imported into the selected widget.");return}if(o!==null&&o!==e.outerHTML)throw new Error("The widget changed before the file could be imported.");if(n){if(typeof c!="function")throw new TypeError("A file importer must return a function that applies the imported content.");c.call(e)}else{const p=e.ownerDocument.defaultView;if(!(c instanceof p.File)||!c.name||!(0,O.matchesWidgetFileFormat)(c,u))throw new TypeError(`The widget must return a ${u} file.`);const l=p.URL.createObjectURL(c),h=e.ownerDocument.createElement("a");h.href=l,h.download=c.name,h.click(),p.setTimeout(()=>p.URL.revokeObjectURL(l),1e3)}}});t==="convertFrom"?this.pick({accept:u,select:s}):s()}renderActions(e){const t=u=>C`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${u.intent??x}
        ?disabled=${u.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(u.name)}>${u.label}</button>
      ${u.description?C`<span class="develop-field-help">${u.description}</span>`:x}
      ${u.disabled&&u.disabledReason?C`<span class="develop-field-help">${u.disabledReason}</span>`:x}
      ${this.actionError?.name===u.name?C`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:x}
    </div>`;return C`<div class="widget-actions">${(0,O.widgetActionRows)(e).map(u=>u.length===1?t(u[0]):C`<div class="choice-group widget-action-group" role="group">${u.map(t)}</div>`)}</div>`}renderConversions(e){const t=this.formats(e,"convertFrom"),u=this.formats(e,"convertTo");if(!t.length&&!u.length)return x;const i=(r,s,a)=>r.map(n=>C`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(e,s,n)}>${a} ${n}</button>
    `);return C`<div class="conversion-group" role="group" aria-label="Import and export">
      ${i(t,"convertFrom","Import")}${i(u,"convertTo","Export")}
    </div>`}renderStorage(){const e=this.status?.state==="saving";return C`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${Iu(this.draftKind)} ?disabled=${e} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?C`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${Iu(this.draftUrl)} @input=${t=>{const u=t.currentTarget;u.setCustomValidity(""),this.draftUrl=u.value}}>
        <button type="submit" ?disabled=${e}>Apply</button>
      </div>`:x}
    </form>`}render(){const e=this.target;if(!this.active(e))return x;const t=Object.entries((0,O.widgetDeclarations)(e,"options")).map(([a,n])=>this.option(e,a,n)),u=Object.keys((0,O.widgetDeclarations)(e,"actions")).flatMap(a=>{const n=this.action(e,a);return n?[n.state]:[]}),i=Object.entries((0,O.widgetDeclarations)(e,"optionGroups")).map(([a,n])=>(0,O.widgetOptionGroupState)(a,n,this.locale(e))),r=il(t,u,i,a=>ul(a,this.setOption),a=>this.renderActions(a)),s=this.renderConversions(e);return r===x&&s===x&&!this.defaults?x:C`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${r}${s}
        ${this.running?C`<span role="status">Working…</span>`:x}
        ${this.actionError&&!u.some(a=>a.name===this.actionError?.name)?C`<p class="error" role="alert">${this.actionError.message}</p>`:x}
        ${this.defaults?this.renderStorage():x}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};al(nl,O);var fl=new WeakMap,vl=new WeakMap;function _h(e){const t=e.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(t?.hostname??""))return;const u=e.constructor;let i=vl.get(u);i||vl.set(u,i=new Set);const r=e,s=a=>{if(!a||typeof a!="object")return!1;const n=Object.getPrototypeOf(a);return n===Object.prototype||n===null};for(const a of["permissions","options","actions","data","localize"]){if(i.has(a))continue;let n;try{const o=r[a];n=a==="data"?!Object.hasOwn(e,a):o===void 0||(a==="localize"?typeof o?.getLocale=="function"&&typeof o?.setLocale=="function":s(o)&&Object.values(o).every(s))}catch{n=!1}n||(i.add(a),console.warn(`<${e.localName}> uses "${a}" for a value that conflicts with the WebWriter widget API.`))}}var gl=class extends z4(Pe){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const e=this.constructor;for(const t of["options","actions","permissions","optionGroups"])t in this||!Mo(e[t])||Object.defineProperty(this,t,{configurable:!0,get:()=>Nt(this,e[t]),set:u=>Object.defineProperty(this,t,{value:u,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const e=this.constructor;let t=fl.get(e);if(!t){t=new CustomElementRegistry;for(const[u,i]of Object.entries(e.scopedElements))t.define(u,i);fl.set(e,t)}return t}createRenderRoot(){const e=this.constructor,t=this.registry,u=this.shadowRoot??this.attachShadow({...e.shadowRootOptions,customElementRegistry:t});Gn(u,e.elementStyles),this.renderOptions.renderBefore??=u.firstChild;const i=u.customElementRegistry;return this.renderOptions.creationScope={importNode:(r,s)=>this.ownerDocument.importNode(r,{customElementRegistry:i,selfOnly:!s})},u}get editable(){return this.isContentEditable}get standalone(){return this.#e.standalone}set standalone(e){this.#e.standalone=e}get lang(){return Vu(this)}set lang(e){e==null?this.removeAttribute("lang"):this.setAttribute("lang",e)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...Lo])]}attributeChangedCallback(e,t,u){super.attributeChangedCallback(e,t,u),Lo.includes(e)&&this.#e.attributeChanged(e,t,u)}#e=new G4(this,{language:()=>this.lang,editable:()=>this.editable,update:(e,t)=>{if(this.requestUpdate(e,t),e==="lang"&&this.isConnected&&this.localize){const u=i=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:i}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),u)}catch(i){u(i)}}},dataPending:e=>this.dataPending(e),dataChanged:(e,t)=>this.dataChanged(e,t),dataError:(e,t)=>this.dataError(e,t)});get widgetRuntime(){return this.#e}languageChanged(){this.#e.contextChanged()}get data(){return this.#e.data}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#e.dataType}get dataReady(){return this.#e.dataReady}dataPending(e){}dataChanged(e,t){}dataError(e,t){}setData(e,t,u={}){this.#e.setData(e,t,u)}#t=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),_h(this),this.renderRoot.addEventListener("slotchange",this.#t),this.#e.connect()}disconnectedCallback(){this.#e.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#t),super.disconnectedCallback()}},kh=["permissions","options","actions","data","localize"];function bl(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var Cl=new WeakMap;function Oe(e,t,u){if(!bl())return;const i=Cl.get(e)??Cl.set(e,new Set).get(e);i.has(t)||(i.add(t),console.warn(u))}function Fh(e,t){if(bl())for(const u of kh){let i;try{i=e[u]}catch{continue}i===t&&Oe(e.constructor,`member:${u}`,`<${e.localName}>: the public member "${u}" holds a module controller. The editor reads "${u}" as a declaration, so store the controller in a private field (#${u}).`)}}function $h(e,t,u){const i=new AbortController,r=new AbortController,s=new MutationObserver(()=>n()),a=()=>{s.disconnect(),r.abort()},n=()=>r.signal.aborted?!i.signal.aborted:t()?!0:(a(),i.abort(),!1);if(u?.aborted)a();else{for(let o=e;o;){s.observe(o,{attributes:!0});const c=o.getRootNode();o=c instanceof ShadowRoot?c.host:null}u?.addEventListener("abort",a,{once:!0,signal:r.signal}),n()}return{signal:i.signal,check:n}}var yl=class{constructor(e,t={}){this.host=e,this.#e=t.root??(()=>e.shadowRoot)}#e;#t=null;#u=new Set;#s=new Set;get root(){const e=this.#e();if(!e)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return e}get connected(){return this.#t!==null}connect(){this.#t||(this.#t=new AbortController,Fh(this.host,this),this.onConnect())}disconnect(){const e=this.#t;e&&(this.#t=null,e.abort())}refresh(){if(this.#t){for(const e of[...this.#s])e.check();this.onRefresh()}}subscribe(e){return this.#u.add(e),()=>this.#u.delete(e)}onConnect(){}onRefresh(){}get signal(){if(!this.#t)throw new Error(`${this.constructor.name} is not connected`);return this.#t.signal}listen(e,t,u,i={}){e.addEventListener(t,u,{...i,signal:this.signal})}cleanup(e){this.signal.addEventListener("abort",e,{once:!0})}notify(){for(const e of[...this.#u])e()}whileAllowed(e,t){const u=t?AbortSignal.any([t,this.signal]):this.signal,i=$h(this.host,e,u);if(!u.aborted&&!i.signal.aborted){this.#s.add(i);const r=()=>this.#s.delete(i);u.addEventListener("abort",r,{once:!0}),i.signal.addEventListener("abort",r,{once:!0})}return i.signal}},Sh={no:"nb",nb:"no"},Ph={cnr:"sr-ME"},Ku=e=>e.trim().replace(/_/g,"-").toLowerCase();function Gu(e,t,u){if(!e)return;const i=[];for(let a=e;a;a=a.includes("-")?a.slice(0,a.lastIndexOf("-")):"")i.push(a);const r=i[i.length-1];for(const a of i)if(a!==r||a===e){const n=t.get(a);if(n)return n}for(const a of i){const n=u?.get(a),o=n&&Gu(Ku(n),t,null);if(o)return o}const s=[r];try{const a=new Intl.Locale(e).maximize(),n=a.script==="Aran"?"Arab":a.script,o=t.get(`${a.language}-${n}`.toLowerCase())??t.get(`${a.language}-${a.region}`.toLowerCase());if(o)return o;a.language!==r&&s.push(a.language)}catch{}for(const a of s){const n=t.get(a);if(n)return n}for(const a of s)for(const[n,o]of t)if(n.startsWith(`${a}-`))return o}function wl(e,t,u,i={}){const r=new Map([t,...u].map(l=>[l.toLowerCase(),l])),s=new Map(Object.entries({...Ph,...i}).map(([l,h])=>[Ku(l),h])),a=Ku(e),n=Gu(a,r,s);if(n)return n;const[o,...c]=a.split("-"),p=Sh[o];return p&&Gu([p,...c].join("-"),r,s)||t}var Zu="en";function zh(e,t={}){const u={},i=new Map,r=new Map;for(const[s,a]of Object.entries(t))typeof a=="function"?i.set(s,a):u[s]=a;return{defaults:e,locales:Object.keys(t),catalogs:u,load(s){if(Object.hasOwn(u,s))return Promise.resolve(u[s]);const a=i.get(s);if(!a)return Promise.resolve(void 0);let n=r.get(s);return n||(n=new Promise(c=>c(a())).then(c=>u[s]=c.default).finally(()=>r.delete(s)),r.set(s,n)),n}}}function Oh(e){for(let t=e;t;){const u=t.widgetRuntime,i=u?u.lang:Vu(t);if(i||t.closest("[lang]"))return i;const r=t.getRootNode();t=r instanceof ShadowRoot?r.host:null}return""}function Th(e,t){return wl(t,Zu,e.locales)}function jh(e,t,u){return{...e.defaults,...e.catalogs[t],...typeof u=="function"?u():u}}var Ut=new WeakMap;function Rh(e,t){let u=Ut.get(e);if(!u){const s=new Set,a=new MutationObserver(()=>{for(const n of[...s])n()});a.observe(e,{attributes:!0,attributeFilter:["lang"],subtree:!0}),Ut.set(e,u={observer:a,listeners:s})}const{observer:i,listeners:r}=u;return r.add(t),()=>{r.delete(t),!(r.size>0||Ut.get(e)!==u)&&(i.disconnect(),Ut.delete(e))}}function El(e,t){const u=[];for(let i=e;i;){const r=i.widgetRuntime,s=i.getRootNode();r&&u.push(r.subscribe(t)),(!r||s instanceof ShadowRoot)&&u.push(Rh(s,t)),i=s instanceof ShadowRoot?s.host:null}return()=>u.forEach(i=>i())}var Mh=class{#e;#t;#u;#s=null;#n=null;#i=new Set;#r;constructor(e,t,u){this.#e=e,this.#t=t,this.#u=u}get language(){return Oh(this.#e)}get locale(){const e=this.language;return this.#s?.language!==e&&(this.#s={language:e,locale:Th(this.#t,e)}),this.#s.locale}get loaded(){const e=this.locale;return e===Zu||Object.hasOwn(this.#t.catalogs,e)}get current(){const e=this.locale,t=this.#t.catalogs[e];if(t||this.#a(e),this.#n?.locale===e&&this.#n.catalog===t)return this.#n.table;const u=jh(this.#t,e,this.#u);return typeof this.#u!="function"&&(this.#n={locale:e,catalog:t,table:u}),u}follow(e){const t=()=>`${this.locale} ${this.loaded}`;let u=t();const i=()=>{this.#a(this.locale);const n=t();n!==u&&(u=n,e())},r=El(this.#e,i),s=()=>{this.#r=void 0,i()},a=this.#e.ownerDocument.defaultView;return a?.addEventListener("online",s),this.#i.add(i),this.#r=void 0,this.#a(this.locale),()=>{this.#i.delete(i),a?.removeEventListener("online",s),r()}}#a(e){e===this.#r||e===Zu||Object.hasOwn(this.#t.catalogs,e)||(this.#r=e,this.#t.load(e).then(()=>[...this.#i].forEach(t=>t()),t=>{const u={locale:e,error:t};this.#e.dispatchEvent(new CustomEvent("localizationerror",{detail:u,bubbles:!0,composed:!0}))}))}},Nh={"af-NA":()=>Promise.resolve().then(()=>(tc(),Qi)),"af-ZA":()=>Promise.resolve().then(()=>(uc(),Yi)),am:()=>Promise.resolve().then(()=>(ic(),tr)),ar:()=>Promise.resolve().then(()=>(rc(),ir)),az:()=>Promise.resolve().then(()=>(sc(),sr)),be:()=>Promise.resolve().then(()=>(ac(),nr)),bg:()=>Promise.resolve().then(()=>(nc(),lr)),bn:()=>Promise.resolve().then(()=>(oc(),dr)),bs:()=>Promise.resolve().then(()=>(lc(),pr)),ca:()=>Promise.resolve().then(()=>(cc(),fr)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(dc(),gr)),ckb:()=>Promise.resolve().then(()=>(hc(),Cr)),"ckb-Arab":()=>Promise.resolve().then(()=>(pc(),wr)),cs:()=>Promise.resolve().then(()=>(mc(),xr)),cy:()=>Promise.resolve().then(()=>(fc(),Ar)),da:()=>Promise.resolve().then(()=>(vc(),_r)),de:()=>Promise.resolve().then(()=>(gc(),Fr)),dv:()=>Promise.resolve().then(()=>(bc(),Sr)),el:()=>Promise.resolve().then(()=>(Cc(),zr)),es:()=>Promise.resolve().then(()=>(yc(),Tr)),et:()=>Promise.resolve().then(()=>(wc(),Rr)),eu:()=>Promise.resolve().then(()=>(Ec(),Nr)),fa:()=>Promise.resolve().then(()=>(xc(),qr)),fi:()=>Promise.resolve().then(()=>(Dc(),Ir)),fil:()=>Promise.resolve().then(()=>(Ac(),Hr)),fr:()=>Promise.resolve().then(()=>(Bc(),Kr)),ga:()=>Promise.resolve().then(()=>(_c(),Zr)),gl:()=>Promise.resolve().then(()=>(kc(),Qr)),gu:()=>Promise.resolve().then(()=>(Fc(),Yr)),ha:()=>Promise.resolve().then(()=>($c(),ts)),he:()=>Promise.resolve().then(()=>(Sc(),is)),hi:()=>Promise.resolve().then(()=>(Pc(),ss)),hr:()=>Promise.resolve().then(()=>(zc(),ns)),hu:()=>Promise.resolve().then(()=>(Oc(),ls)),hy:()=>Promise.resolve().then(()=>(Tc(),ds)),id:()=>Promise.resolve().then(()=>(jc(),ps)),is:()=>Promise.resolve().then(()=>(Rc(),fs)),it:()=>Promise.resolve().then(()=>(Mc(),gs)),ja:()=>Promise.resolve().then(()=>(Nc(),Cs)),jv:()=>Promise.resolve().then(()=>(Lc(),ws)),ka:()=>Promise.resolve().then(()=>(qc(),xs)),kk:()=>Promise.resolve().then(()=>(Vc(),As)),km:()=>Promise.resolve().then(()=>(Ic(),_s)),kn:()=>Promise.resolve().then(()=>(Uc(),Fs)),ko:()=>Promise.resolve().then(()=>(Hc(),Ss)),ku:()=>Promise.resolve().then(()=>(Wc(),zs)),"ku-Arab":()=>Promise.resolve().then(()=>(Kc(),Ts)),"ku-Latn":()=>Promise.resolve().then(()=>(Gc(),Rs)),ky:()=>Promise.resolve().then(()=>(Zc(),Ns)),la:()=>Promise.resolve().then(()=>(Xc(),qs)),lb:()=>Promise.resolve().then(()=>(Qc(),Is)),lo:()=>Promise.resolve().then(()=>(Jc(),Hs)),lt:()=>Promise.resolve().then(()=>(Yc(),Ks)),lv:()=>Promise.resolve().then(()=>(ed(),Zs)),mk:()=>Promise.resolve().then(()=>(td(),Qs)),ml:()=>Promise.resolve().then(()=>(ud(),Ys)),mn:()=>Promise.resolve().then(()=>(id(),ta)),mr:()=>Promise.resolve().then(()=>(rd(),ia)),ms:()=>Promise.resolve().then(()=>(sd(),sa)),mt:()=>Promise.resolve().then(()=>(ad(),na)),my:()=>Promise.resolve().then(()=>(nd(),la)),nb:()=>Promise.resolve().then(()=>(od(),da)),ne:()=>Promise.resolve().then(()=>(ld(),pa)),nl:()=>Promise.resolve().then(()=>(cd(),fa)),nn:()=>Promise.resolve().then(()=>(dd(),ga)),no:()=>Promise.resolve().then(()=>(hd(),Ca)),om:()=>Promise.resolve().then(()=>(pd(),wa)),or:()=>Promise.resolve().then(()=>(md(),xa)),pa:()=>Promise.resolve().then(()=>(fd(),Aa)),pl:()=>Promise.resolve().then(()=>(vd(),_a)),ps:()=>Promise.resolve().then(()=>(gd(),Fa)),pt:()=>Promise.resolve().then(()=>(bd(),Sa)),"pt-BR":()=>Promise.resolve().then(()=>(Cd(),za)),"pt-PT":()=>Promise.resolve().then(()=>(yd(),Ta)),ro:()=>Promise.resolve().then(()=>(wd(),Ra)),ru:()=>Promise.resolve().then(()=>(Ed(),Na)),si:()=>Promise.resolve().then(()=>(xd(),qa)),sk:()=>Promise.resolve().then(()=>(Dd(),Ia)),sl:()=>Promise.resolve().then(()=>(Ad(),Ha)),so:()=>Promise.resolve().then(()=>(Bd(),Ka)),sq:()=>Promise.resolve().then(()=>(_d(),Za)),sr:()=>Promise.resolve().then(()=>(kd(),Qa)),"sr-Cyrl":()=>Promise.resolve().then(()=>(Fd(),Ya)),"sr-Latn":()=>Promise.resolve().then(()=>($d(),tn)),"sr-ME":()=>Promise.resolve().then(()=>(Sd(),rn)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(Pd(),an)),sv:()=>Promise.resolve().then(()=>(zd(),on)),sw:()=>Promise.resolve().then(()=>(Od(),cn)),ta:()=>Promise.resolve().then(()=>(Td(),hn)),te:()=>Promise.resolve().then(()=>(jd(),mn)),tg:()=>Promise.resolve().then(()=>(Rd(),vn)),th:()=>Promise.resolve().then(()=>(Md(),bn)),ti:()=>Promise.resolve().then(()=>(Nd(),yn)),tk:()=>Promise.resolve().then(()=>(Ld(),En)),tpi:()=>Promise.resolve().then(()=>(qd(),Dn)),tr:()=>Promise.resolve().then(()=>(Vd(),Bn)),uk:()=>Promise.resolve().then(()=>(Id(),kn)),ur:()=>Promise.resolve().then(()=>(Ud(),$n)),uz:()=>Promise.resolve().then(()=>(Hd(),Pn)),vi:()=>Promise.resolve().then(()=>(Wd(),On)),"yue-Hans":()=>Promise.resolve().then(()=>(Kd(),jn)),"yue-Hant":()=>Promise.resolve().then(()=>(Gd(),Mn)),zh:()=>Promise.resolve().then(()=>(Zd(),Ln)),"zh-Hans":()=>Promise.resolve().then(()=>(Xd(),Vn)),"zh-Hant":()=>Promise.resolve().then(()=>(Qd(),Un))},Lh=zh({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},Nh);function qh(e,t){const u=new CSSStyleSheet;return u.replaceSync(t),e.adoptedStyleSheets=[u,...e.adoptedStyleSheets],Object.assign(()=>{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(r=>r!==u)},{sheet:u})}var xl="ww-permissionsrequest";function Ht(e){if(!e||typeof e!="object")return!1;const t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}function Vh(e){let t=e;for(let u=t.getRootNode();u instanceof ShadowRoot;u=t.getRootNode())t=u.host;return t}function Xu(e){let t;const u={provide:i=>t=i};return e.dispatchEvent(new CustomEvent(xl,{detail:u,bubbles:!0,composed:!0})),t}function Ih(e,t){return(Xu(e)??new Uh(Vh(e))).can(t)}var Uh=class extends yl{#e;#t={editing:!1,granted:[]};#u;#s=null;#n="";constructor(e,t={}){super(e,t),this.#e=t}get names(){const e=Object.keys(this.#r);return e.includes("edit")?(Oe(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),e.filter(t=>t!=="edit")):e}attributeOf(e){const t=this.#e.attribute?.(e);if(t)return t;const u=this.#r[e];if(Ht(u)&&typeof u.attribute=="string")return u.attribute;const i=this.host.constructor.elementProperties,r=i instanceof Map?i.get(e):void 0,s=Ht(r)?r.attribute:void 0;return typeof s=="string"?s:e.toLowerCase()}get editing(){return this.#e.editing?this.#e.editing():this.#u?this.#u.editing:this.#i?.editable??this.host.isContentEditable}can(e){return this.editing?!0:e==="edit"?!1:this.names.includes(e)?this.host.hasAttribute(this.attributeOf(e)):this.#u?.can(e)??!1}getSnapshot(){return this.#t}onConnect(){this.#u=this.#e.editing?void 0:Xu(this.host),this.#u&&this.cleanup(this.#u.subscribe(()=>this.#a(!0))),this.listen(this.host,xl,t=>{t.target===this.host&&(t.stopPropagation(),t.detail.provide(this))}),this.cleanup(qh(this.root,"[data-ww-can][hidden] { display: none !important; }"));const e=this.#i;e&&this.cleanup(e.subscribe(()=>this.#a())),this.#s=new MutationObserver(()=>this.#a()),this.cleanup(()=>{this.#s?.disconnect(),this.#s=null,this.#n="",this.#u=void 0}),this.#a()}onRefresh(){this.#a()}get#i(){return this.host.widgetRuntime}get#r(){const e=this.host,t=e.permissions;if(Ht(t))return t;const u=e.constructor.permissions;return Ht(u)?u:{}}#a(e=!1){const t=this.names,u=["contenteditable",...t.map(n=>this.attributeOf(n))];this.#s&&u.join()!==this.#n&&(this.#n=u.join(),this.#s.observe(this.host,{attributeFilter:u}));const i=this.editing,r=t.filter(n=>this.host.hasAttribute(this.attributeOf(n))),s=this.#t,a=e||i!==s.editing||r.join()!==s.granted.join();a&&(this.#t={editing:i,granted:r});for(const n of this.root.querySelectorAll("[data-ww-can]")){const o=this.can(n.dataset.wwCan);n.dataset.wwCanMode==="disable"?n.inert===o&&(n.inert=!o):!!n.hidden===o&&(n.hidden=!o)}a&&this.notify()}},Wt=new WeakMap;function Qu(e,t,u){e.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0,detail:u}))}function Hh(e){const t=[];for(let u=e;u;)u=u instanceof ShadowRoot?u.host:u.parentNode,u&&t.push(u);return t}function Dl(e,t){if(Wt.get(e)!==t)return;Wt.delete(e),t.watch?.disconnect();const u=e.isConnected?void 0:t.path.find(i=>i.isConnected);Qu(e,"ww-transactionend"),u&&Qu(u,"ww-transactionend",{host:e})}function Wh(e,t){if(!(t.watch||!e.isConnected)){t.watch=new MutationObserver(()=>{e.isConnected||Dl(e,t)});for(const u of t.path)(u.nodeType===Node.DOCUMENT_NODE||u.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&t.watch.observe(u,{childList:!0,subtree:!0})}}function Al(e,t){let u=Wt.get(e);u?u.depth++:(u={depth:1,path:Hh(e)},Wt.set(e,u),Qu(e,"ww-transactionstart"));const i=u,r=()=>{--i.depth===0&&Dl(e,i)};let s;try{s=t()}catch(a){throw r(),a}return s instanceof Promise?(Wh(e,i),s.finally(r)):(r(),s)}var Kh=["label","description","placeholder"],Ju=e=>typeof e.label=="function"||typeof e.description=="function"||!!e.children?.some(Ju);function fe(e){const{type:t}=e;return t===Boolean||t==="boolean"?"boolean":t===Number||t==="number"?"number":t==="select"&&e.multiple===!0?"list":"string"}var Gh=Object.freeze([]);function Te(e){const t=fe(e);return e.default===void 0?t==="boolean"?!1:t==="list"?Gh:void 0:ei(e,e.default)?.value??e.default}var Yu=e=>fe(e)==="boolean"&&e.default===!0;function Kt(e,t){const u=e.replace(/[A-Z]/g,i=>`-${i.toLowerCase()}`);return t.attribute??(Yu(t)?`no-${u}`:u)}function Gt(e){const t=u=>u.flatMap(i=>i.children?t(i.children):i.value===void 0?[]:[i]);return t(e.options??[])}function Zt(e,t){return typeof e!="object"||typeof t!="object"?e===t:e.length===t.length&&e.every((u,i)=>u===t[i])}var Bl=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,_l=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,kl={date:new RegExp(`^${Bl}$`),time:new RegExp(`^${_l}$`),"datetime-local":new RegExp(`^${Bl}T${_l}$`),color:/^#[0-9a-f]{6}$/};function Zh(e,t){const{type:u,pattern:i,minlength:r,maxlength:s}=e;if(typeof u=="string"&&kl[u]&&!kl[u].test(t)||r!==void 0&&t.length<r||s!==void 0&&t.length>s)return!1;if(u==="select"){const a=Gt(e);if(a.length&&!a.some(n=>n.value===t))return!1}if(i===void 0)return!0;try{return new RegExp(`^(?:${i})$`,"v").test(t)}catch{return!0}}function Xh(e,t){const{steps:u,control:i}=e,r=e.min??(i==="duration"?0:-1/0),s=Math.min(Math.max(t,r),e.max??1/0);return u?.length?u.reduce((a,n)=>Math.abs(n-s)<Math.abs(a-s)?n:a):s}function ei(e,t){switch(fe(e)){case"boolean":return typeof t=="boolean"?{value:t}:null;case"number":{const u=typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):NaN;return Number.isFinite(u)?{value:Xh(e,u)}:null}case"list":{if(!Array.isArray(t)||!t.every(r=>typeof r=="string"))return null;const u=Gt(e).map(r=>r.value);if(u.length&&!t.every(r=>u.includes(r)))return null;const i=u.length?u.filter(r=>t.includes(r)):[...new Set(t)];return{value:Object.freeze(i)}}default:{if(typeof t!="string"&&typeof t!="number")return null;const u=e.type==="color"?String(t).toLowerCase():String(t);return Zh(e,u)?{value:u}:null}}}var ti=e=>e==null||e==="";function Xt(e,t,u=Te(e)){if(ti(t))return Te(e);const i=ei(e,t);return i?i.value:u}function Fl(e,t){const u=fe(e);if(u==="boolean")return t!==null!==Yu(e);if(u!=="list"||ti(t))return Xt(e,t);let i;try{i=JSON.parse(t)}catch{return Te(e)}if(!Array.isArray(i))return Te(e);const r=Gt(e).map(s=>s.value);return Xt(e,i.filter(s=>typeof s=="string"&&(!r.length||r.includes(s))))}function $l(e,t){const u=Xt(e,t);return u===void 0||Zt(u,Te(e))?null:typeof u=="boolean"?"":typeof u=="object"?JSON.stringify(u):String(u)}function Qt(e,t){if(typeof e!="object")return e;const u=Object.keys(e),i=s=>u.find(a=>a.toLowerCase()===s),r=i(t.toLowerCase())??i(t.toLowerCase().split("-")[0])??"_";return e[r]??e._}function Sl(e){if(!Number.isFinite(e)||e<0)return"";const[t,u=""]=e.toFixed(3).split("."),i=Number(t),r=Math.floor(i/3600),s=Math.floor(i/60)%60,a=u.replace(/0+$/,"");return`${r?`${r}:${String(s).padStart(2,"0")}`:String(s)}:${String(i%60).padStart(2,"0")}${a?`.${a}`:""}`}function Qh(e){const t=e.trim().split(":"),u=(r,s)=>(s===t.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(r);if(t.length>3||!t.every(u))return;const i=t.map(Number);if(!i.slice(1).some(r=>r>=60))return i.reduce((r,s)=>r*60+s,0)}var Jh=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,Pl=/^(text|search|url|tel|email|password|textarea)$/,ui=e=>e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement,ii=(e,t)=>t.control==="duration"&&Pl.test(e.type),ri=(e,t)=>e.type==="range"&&!!t.steps?.length,Yh=(e,t)=>e.type==="radio"||e.type==="checkbox"&&t!=="boolean";function gt(e,t,u){e.getAttribute(t)!==u&&e.setAttribute(t,u)}function ep(e,t,u,i){const r=fe(t);if(e instanceof HTMLSelectElement&&r==="list")return{value:[...e.selectedOptions].map(a=>a.value)};if(e.type==="checkbox"){const a=e;if(r==="boolean")return{value:a.checked};if(r!=="list")return a.checked?{value:a.value}:{value:null};const n=(Array.isArray(u)?u:[]).filter(o=>o!==a.value);return{value:a.checked?[...n,a.value]:n}}if(e.type==="radio")return e.checked?{value:e.value}:void 0;if(r==="list")return;if(r!=="number")return{value:e.value};if(e.value.trim()==="")return i?{value:null}:void 0;if(ri(e,t))return{value:t.steps[Number(e.value)]};const s=ii(e,t)?Qh(e.value):Number(e.value);return s===void 0||Number.isNaN(s)?void 0:{value:s}}function zl(e,t,u){const i=fe(t),r=Array.isArray(u)?u:[];if(e instanceof HTMLSelectElement&&i==="list")for(const s of e.options)s.selected=r.includes(s.value);else if(e.type==="checkbox"||e.type==="radio"){const s=e;s.checked=i==="boolean"?u===!0:i==="list"?r.includes(s.value):s.value===String(u??"")}else{let s=String(u??"");typeof u=="number"&&ri(e,t)?s=String(t.steps.indexOf(u)):typeof u=="number"&&ii(e,t)&&(s=Sl(u)),e.value!==s&&(e.value=s)}}function tp(e){if(e.hasAttribute("aria-labelledby"))return!0;for(const t of e.labels??[]){const u=t.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let i=u.nextNode();i;i=u.nextNode())if(!e.contains(i)&&i.nodeValue?.trim())return!0}return!1}var up=new Set([Object,Array,"object","array"]),ip=class extends yl{#e;#t;#u={values:{},disabled:{}};#s="";#n=new Map;#i=new WeakMap;#r=null;#a=new Map;#g=!1;constructor(e,t={}){super(e,t),this.#e=t,this.#t=new Mh(e,Lh,t.messages)}get declarations(){return this.#e.declarations??this.host.constructor.settings??{}}get language(){return this.#t.language}get(e){const t=this.declarations[e];if(!t)return;const u=this.host.getAttribute(Kt(e,t)),i=this.#n.get(e);if(i&&i.text===u)return i.value;const r=Fl(t,u);return this.#n.set(e,{text:u,value:r}),r}set(e,t){const u=this.declarations[e];if(!u)return!1;const i=ti(t)?{value:Te(u)}:ei(u,t);if(!i)return!1;if(Zt(i.value,this.get(e)))return!0;const r=Kt(e,u),s=$l(u,i.value),{rendered:a}=this.#e;return Al(this.host,()=>(s===null?this.host.removeAttribute(r):this.host.setAttribute(r,s),a?.())),!0}disabledOf(e){const t=this.declarations[e]?.disabled;return t?.(this.host)||!1}labelOf(e,t){const u=this.declarations[e];if(t===void 0)return Qt(this.#o(u?.label),this.language)??e;const i=u?Gt(u).find(r=>r.value===t):void 0;return Qt(this.#o(i?.label),this.language)??t}#o(e){return typeof e=="function"?e(this.host):e}#m(e){return e.some(Ju)?e.map(({label:t,description:u,children:i,...r})=>({...r,...t===void 0?{}:{label:this.#o(t)},...u===void 0?{}:{description:this.#o(u)},...i?{children:this.#m(i)}:{}})):e}#c(e){const t=Kh.filter(i=>typeof e[i]=="function").map(i=>[i,this.#o(e[i])]),u=e.options?.some(Ju)?[["options",this.#m(e.options)]]:[];return Object.fromEntries([...t,...u])}editorOptions(){const e=this.#e.negativeBooleans==="property",t=Object.entries(this.declarations).map(([u,i])=>{const{default:r,disabled:s,...a}=i,n=this.disabledOf(u),o=Kt(u,i),c=Yu(i)?e?{attribute:!1}:{attribute:o,inverted:!0}:{attribute:o},p=n?n===!0?{disabled:!0}:{disabled:!0,disabledReason:n}:{};return[u,{...a,...this.#c(i),...c,...p}]});return Object.fromEntries(t)}defineProperties(e=this.host){for(const t of Object.keys(this.declarations))Object.defineProperty(e,t,{get:()=>this.get(t),set:u=>{this.set(t,u)},configurable:!0,enumerable:!0})}getSnapshot(){return this.#u}onConnect(){this.#E();const e=new MutationObserver(()=>this.#f());e.observe(this.host,{attributes:!0}),this.cleanup(()=>e.disconnect()),this.cleanup(El(this.host,()=>this.#f())),this.cleanup(this.#t.follow(()=>this.#f())),this.listen(this.root,"input",t=>this.#C(t,!1)),this.listen(this.root,"change",t=>this.#C(t,!0)),this.listen(this.root,"focusout",t=>{this.#r&&t.target===this.#r.control&&this.#A(this.#r.control)}),this.cleanup(()=>{this.#w();for(const t of this.#a.values())t.remove();this.#a.clear(),this.#n.clear(),this.#g=!1}),this.#s=this.#d(),this.#f()}onRefresh(){this.#f()}#E(){const{host:e}=this,t=e.constructor,u=e.optionGroups??t.optionGroups??{};for(const[i,r]of Object.entries(this.declarations)){const s=Object.getOwnPropertyDescriptor(e,i);s&&"value"in s&&Oe(t,`setting-shadowed:${i}`,`<${e.localName}>: a class field named "${i}" shadows the setting of that name. Remove the field; the setting provides the property.`),up.has(r.type)&&Oe(t,`setting-type:${i}`,`<${e.localName}>: the setting "${i}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),r.group!==void 0&&!Object.hasOwn(u,r.group)&&Oe(t,`setting-group:${r.group}`,`<${e.localName}>: the setting "${i}" names the group "${r.group}", which is not declared in static optionGroups.`)}}#d(){const e=Object.entries(this.declarations);return JSON.stringify([this.language,e.map(([t])=>this.disabledOf(t)),e.map(([,t])=>this.#c(t))])}#f(){const e=Object.keys(this.declarations),t=Object.fromEntries(e.map(o=>[o,this.get(o)])),u=Object.fromEntries(e.map(o=>[o,this.disabledOf(o)]).filter(([,o])=>o)),i=this.#u,r=!e.every(o=>o in i.values&&Zt(t[o],i.values[o]))||JSON.stringify(u)!==JSON.stringify(i.disabled);r&&(this.#u={values:t,disabled:u});const s=this.#d();s!==this.#s&&(this.#s=s,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:a}=this;for(const o of a.querySelectorAll("[data-ww-setting-label]"))this.#b(o);const n=[...a.querySelectorAll("[data-ww-setting]")].filter(ui);for(const o of n)this.#p(o,!1);this.#h(n),r&&this.notify()}#h(e){this.#g||!e.some(t=>t.closest("[data-ww-can]"))||(this.#g=!0,!Xu(this.host)&&Oe(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#l(e,t,u){const i=this.#i.get(e)?.get(t),r=e.getAttribute(t);if(r!==null&&r!==i)return;if(u===null){r!==null&&e.removeAttribute(t),this.#i.get(e)?.delete(t);return}gt(e,t,u),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set(t,u)}#b(e){const[t,u]=e.dataset.wwSettingLabel.split("=",2);if(!this.declarations[t])return;const i=this.#i.get(e)?.get("text");if(e.childNodes.length&&e.textContent!==i)return;const r=this.labelOf(t,u);e.textContent!==r&&(e.textContent=r),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("text",r)}#p(e,t){const u=e.dataset.wwSetting,i=this.declarations[u];if(!i){Oe(this.host.constructor,`setting-unknown:${u}`,`<${this.host.localName}>: data-ww-setting="${u}" names no declared setting.`);return}const r=fe(i);this.#x(e,i,r),e instanceof HTMLSelectElement&&this.#y(e,i),e.type==="color"&&this.#v(e,u,i),!t&&Jh.test(e.type)&&this.root.activeElement===e||(zl(e,i,this.get(u)),e.setCustomValidity(""));const a=this.disabledOf(u);e.disabled!==!!a&&(e.disabled=!!a);const n=a&&a!==!0?Qt(a,this.language)??null:null;this.#l(e,"aria-description",n),this.#l(e,"title",n);const o=tp(e)?null:Yh(e,r)?this.labelOf(u,e.value):this.labelOf(u);this.#l(e,"aria-label",o)}#x(e,t,u){if(u==="number"&&(e.type==="number"||e.type==="range")){const{steps:i}=t,r=ri(e,t),s=r?{min:0,max:i.length-1,step:1}:{min:t.min,max:t.max,step:t.step};for(const[o,c]of Object.entries(s))c!==void 0&&gt(e,o,String(c));if(s.step===void 0&&this.#l(e,"step","any"),e.type!=="range")return;const a=this.get(e.dataset.wwSetting),n=typeof a!="number"?null:t.control==="duration"?Sl(a):t.unit?`${a} ${t.unit}`:r?String(a):null;this.#l(e,"aria-valuetext",n)}else if(u==="string"&&Pl.test(e.type)){const{pattern:i,minlength:r,maxlength:s}=t;i!==void 0&&e.localName==="input"&&gt(e,"pattern",i),r!==void 0&&gt(e,"minlength",String(r)),s!==void 0&&gt(e,"maxlength",String(s))}}#y(e,t){if([...e.children].some(l=>!l.hasAttribute("data-ww-choice")))return;const{language:u}=this,i=l=>Qt(l.label,u)??l.value??"",r=t.unit?` ${t.unit}`:"",s=fe(t)==="number"?(t.steps??[]).map(l=>({value:String(l),label:`${l}${r}`})):this.#m(t.options??[]),a=l=>l.children?l.children.flatMap(a):l.value===void 0?[]:[l],n=JSON.stringify([u,s]);if(this.#i.get(e)?.get("choices")===n&&e.options.length===s.flatMap(a).length)return;const o=e.ownerDocument,c=l=>{const h=o.createElement("option");return h.setAttribute("data-ww-choice",""),h.value=l.value,h.textContent=i(l),h};e.replaceChildren(...s.flatMap(l=>{if(!l.children)return l.value===void 0?[]:[c(l)];const h=o.createElement("optgroup");return h.setAttribute("data-ww-choice",""),h.label=i(l),h.append(...a(l).map(c)),[h]})),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("choices",n)}#v(e,t,u){const i=u.swatches??[],r=`ww-swatches-${t}`,s=e.getAttribute("list");if(s!==null&&s!==this.#i.get(e)?.get("list"))return;let a=this.#a.get(t);if(!i.length){a?.remove(),this.#a.delete(t),this.#l(e,"list",null);return}a||(a=e.ownerDocument.createElement("datalist"),a.id=r,a.setAttribute("data-ww-swatches",""),this.#a.set(t,a)),[...a.options].map(n=>n.value).join()!==i.join()&&a.replaceChildren(...i.map(n=>{const o=e.ownerDocument.createElement("option");return o.value=n,o})),a.parentNode!==this.root&&this.root.append(a),this.#l(e,"list",r)}#C(e,t){const u=e.target.closest?.("[data-ww-setting]");if(!ui(u))return;const i=u.dataset.wwSetting,r=this.declarations[i];if(!r)return;const s=u.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(i)||s&&!Ih(this.host,s)){this.#r?.control===u&&this.#w(),zl(u,r,this.get(i));return}const a=ep(u,r,this.get(i),t);if(a){this.#D(u);const n=this.set(i,a.value);u.setCustomValidity(n?"":this.#t.current.invalid)}else fe(r)==="number"&&u.value.trim()!==""&&ii(u,r)&&u.setCustomValidity(this.#t.current.invalidDuration);t&&this.#A(u)}#D(e){if(this.#r&&this.#r.control!==e&&this.#w(),!this.#r){let t;Al(this.host,()=>new Promise(u=>t=u)),this.#r={control:e,close:t,timer:void 0}}clearTimeout(this.#r.timer),this.#r.timer=setTimeout(()=>this.#w(),this.#e.entryTimeout??5e3)}#A(e){this.#w();const t=e.dataset.wwSetting;for(const u of this.root.querySelectorAll("[data-ww-setting]"))ui(u)&&u.dataset.wwSetting===t&&this.#p(u,!0)}#w(){const e=this.#r;if(!e)return;this.#r=null,clearTimeout(e.timer);const t=this.connected?this.#e.rendered?.():void 0;t?t.then(e.close,e.close):e.close()}},si=new WeakMap,Ol=new WeakSet;function rp(e,t,u){const i={attribute:Kt(t,u),reflect:!0,noAccessor:!0,converter:{fromAttribute:r=>Fl(u,r),toAttribute:r=>$l(u,r)}};e.createProperty(t,i),Object.defineProperty(e.prototype,t,{get(){const r=si.get(this);return r&&t in r?r[t]:Te(u)},set(r){const s=this[t],a=Xt(u,r,s);if(Zt(a,s))return;const n=si.get(this)??si.set(this,{}).get(this);n[t]=a,this.requestUpdate(t,s)},configurable:!0,enumerable:!0})}function sp(e,t,u={}){class i extends e{static settings=t;static finalize(){if(!Ol.has(this)){Ol.add(this);const s=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[a,n]of Object.entries(s??{}))rp(this,a,n)}e.finalize.call(this)}settingsCore=new ip(this,{...u,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...s){super(...s);const a=this.constructor;for(const o of Object.keys(a.settings??{}))this.requestUpdate(o,void 0,{...a.getPropertyOptions(o),reflect:!1});const n=this.settingsCore;this.addController({hostConnected:()=>n.connect(),hostDisconnected:()=>n.disconnect(),hostUpdated:()=>n.refresh()})}get options(){return{...Nt(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return i}var ap=L`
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
`,ai=new Set,Ye=new Map,ve,ni="ltr",oi="en",Tl=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Tl){const e=new MutationObserver(Rl);ni=document.documentElement.dir||"ltr",oi=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function jl(...e){e.map(t=>{const u=t.$code.toLowerCase();Ye.has(u)?Ye.set(u,Object.assign(Object.assign({},Ye.get(u)),t)):Ye.set(u,t),ve||(ve=t)}),Rl()}function Rl(){Tl&&(ni=document.documentElement.dir||"ltr",oi=document.documentElement.lang||navigator.language),[...ai.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var np=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){ai.add(this.host)}hostDisconnected(){ai.delete(this.host)}dir(){return`${this.host.dir||ni}`.toLowerCase()}lang(){const e=`${this.host.lang||oi}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return ve?ve.$code.toLowerCase():"en"}}getTranslationData(e){var t,u;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const r=i.language.toLowerCase(),s=(u=(t=i.region)===null||t===void 0?void 0:t.toLowerCase())!==null&&u!==void 0?u:"",a=Ye.get(`${r}-${s}`),n=Ye.get(r);return{locale:i,language:r,region:s,primary:a,secondary:n}}exists(e,t){var u;const{primary:i,secondary:r}=this.getTranslationData((u=t.lang)!==null&&u!==void 0?u:this.lang());return t=Object.assign({includeFallback:!1},t),!!(i&&i[e]||r&&r[e]||t.includeFallback&&ve&&ve[e])}term(e,...t){const{primary:u,secondary:i}=this.getTranslationData(this.lang());let r;if(u&&u[e])r=u[e];else if(i&&i[e])r=i[e];else if(ve&&ve[e])r=ve[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof r=="function"?r(...t):r}date(e,t){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),t).format(e)}number(e,t){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),t).format(e)}relativeTime(e,t,u){return new Intl.RelativeTimeFormat(this.lang(),u).format(e,t)}},Ml={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:e=>`Slide ${e}`,toggleColorFormat:"Toggle color format"};jl(Ml);var op=Ml,je=class extends np{};jl(op);var oe=L`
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
`,Nl=Object.defineProperty,lp=Object.defineProperties,cp=Object.getOwnPropertyDescriptor,dp=Object.getOwnPropertyDescriptors,Ll=Object.getOwnPropertySymbols,hp=Object.prototype.hasOwnProperty,pp=Object.prototype.propertyIsEnumerable,ql=e=>{throw TypeError(e)},Vl=(e,t,u)=>t in e?Nl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):e[t]=u,Re=(e,t)=>{for(var u in t||(t={}))hp.call(t,u)&&Vl(e,u,t[u]);if(Ll)for(var u of Ll(t))pp.call(t,u)&&Vl(e,u,t[u]);return e},Jt=(e,t)=>lp(e,dp(t)),m=(e,t,u,i)=>{for(var r=i>1?void 0:i?cp(t,u):t,s=e.length-1,a;s>=0;s--)(a=e[s])&&(r=(i?a(t,u,r):a(r))||r);return i&&r&&Nl(t,u,r),r},Il=(e,t,u)=>t.has(e)||ql("Cannot "+u),mp=(e,t,u)=>(Il(e,t,"read from private field"),u?u.call(e):t.get(e)),fp=(e,t,u)=>t.has(e)?ql("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,u),vp=(e,t,u,i)=>(Il(e,t,"write to private field"),i?i.call(e,u):t.set(e,u),u),gp=e=>(t,u)=>{u!==void 0?u.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},bp={attribute:!0,type:String,converter:He,reflect:!1,hasChanged:wu},Cp=(e=bp,t,u)=>{const{kind:i,metadata:r}=u;let s=globalThis.litPropertyMetadata.get(r);if(s===void 0&&globalThis.litPropertyMetadata.set(r,s=new Map),i==="setter"&&((e=Object.create(e)).wrapped=!0),s.set(u.name,e),i==="accessor"){const{name:a}=u;return{set(n){const o=t.get.call(this);t.set.call(this,n),this.requestUpdate(a,o,e,!0,n)},init(n){return n!==void 0&&this.C(a,void 0,e,n),n}}}if(i==="setter"){const{name:a}=u;return function(n){const o=this[a];t.call(this,n),this.requestUpdate(a,o,e,!0,n)}}throw Error("Unsupported decorator location: "+i)};function v(e){return(t,u)=>typeof u=="object"?Cp(e,t,u):((i,r,s)=>{const a=r.hasOwnProperty(s);return r.constructor.createProperty(s,i),a?Object.getOwnPropertyDescriptor(r,s):void 0})(e,t,u)}function T(e){return v({...e,state:!0,attribute:!1})}var Ul=(e,t,u)=>(u.configurable=!0,u.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,u),u);function Q(e,t){return(u,i,r)=>{const s=a=>a.renderRoot?.querySelector(e)??null;if(t){const{get:a,set:n}=typeof i=="object"?u:r??(()=>{const o=Symbol();return{get(){return this[o]},set(c){this[o]=c}}})();return Ul(u,i,{get(){let o=a.call(this);return o===void 0&&(o=s(this),(o!==null||this.hasUpdated)&&n.call(this,o)),o}})}return Ul(u,i,{get(){return s(this)}})}}var Yt,W=class extends Pe{constructor(){super(),fp(this,Yt,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){const u=new CustomEvent(e,Re({bubbles:!0,cancelable:!1,composed:!0,detail:{}},t));return this.dispatchEvent(u),u}static define(e,t=this,u={}){const i=customElements.get(e);if(!i){try{customElements.define(e,t,u)}catch{customElements.define(e,class extends t{},u)}return}let r=" (unknown version)",s=r;"version"in t&&t.version&&(r=" v"+t.version),"version"in i&&i.version&&(s=" v"+i.version),!(r&&s&&r===s)&&console.warn(`Attempted to register <${e}>${r}, but <${e}>${s} has already been registered.`)}attributeChangedCallback(e,t,u){mp(this,Yt)||(this.constructor.elementProperties.forEach((i,r)=>{i.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),vp(this,Yt,!0)),super.attributeChangedCallback(e,t,u)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,u)=>{e.has(u)&&this[u]==null&&(this[u]=t)})}};Yt=new WeakMap,W.version="2.20.1",W.dependencies={},m([v()],W.prototype,"dir",2),m([v()],W.prototype,"lang",2);var li=class extends W{constructor(){super(...arguments),this.localize=new je(this)}render(){return C`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};li.styles=[oe,ap];var bt=new WeakMap,Ct=new WeakMap,yt=new WeakMap,ci=new WeakSet,eu=new WeakMap,di=class{constructor(e,t){this.handleFormData=u=>{const i=this.options.disabled(this.host),r=this.options.name(this.host),s=this.options.value(this.host),a=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!i&&!a&&typeof r=="string"&&r.length>0&&typeof s<"u"&&(Array.isArray(s)?s.forEach(n=>{u.formData.append(r,n.toString())}):u.formData.append(r,s.toString()))},this.handleFormSubmit=u=>{var i;const r=this.options.disabled(this.host),s=this.options.reportValidity;this.form&&!this.form.noValidate&&((i=bt.get(this.form))==null||i.forEach(a=>{this.setUserInteracted(a,!0)})),this.form&&!this.form.noValidate&&!r&&!s(this.host)&&(u.preventDefault(),u.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),eu.set(this.host,[])},this.handleInteraction=u=>{const i=eu.get(this.host);i.includes(u.type)||i.push(u.type),i.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const u=this.form.querySelectorAll("*");for(const i of u)if(typeof i.checkValidity=="function"&&!i.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const u=this.form.querySelectorAll("*");for(const i of u)if(typeof i.reportValidity=="function"&&!i.reportValidity())return!1}return!0},(this.host=e).addController(this),this.options=Re({form:u=>{const i=u.form;if(i){const s=u.getRootNode().querySelector(`#${i}`);if(s)return s}return u.closest("form")},name:u=>u.name,value:u=>u.value,defaultValue:u=>u.defaultValue,disabled:u=>{var i;return(i=u.disabled)!=null?i:!1},reportValidity:u=>typeof u.reportValidity=="function"?u.reportValidity():!0,checkValidity:u=>typeof u.checkValidity=="function"?u.checkValidity():!0,setValue:(u,i)=>u.value=i,assumeInteractionOn:["sl-input"]},t)}hostConnected(){const e=this.options.form(this.host);e&&this.attachForm(e),eu.set(this.host,[]),this.options.assumeInteractionOn.forEach(t=>{this.host.addEventListener(t,this.handleInteraction)})}hostDisconnected(){this.detachForm(),eu.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){const e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,bt.has(this.form)?bt.get(this.form).add(this.host):bt.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),Ct.has(this.form)||(Ct.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),yt.has(this.form)||(yt.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const e=bt.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),Ct.has(this.form)&&(this.form.reportValidity=Ct.get(this.form),Ct.delete(this.form)),yt.has(this.form)&&(this.form.checkValidity=yt.get(this.form),yt.delete(this.form)),this.form=void 0))}setUserInteracted(e,t){t?ci.add(e):ci.delete(e),e.requestUpdate()}doAction(e,t){if(this.form){const u=document.createElement("button");u.type=e,u.style.position="absolute",u.style.width="0",u.style.height="0",u.style.clipPath="inset(50%)",u.style.overflow="hidden",u.style.whiteSpace="nowrap",t&&(u.name=t.name,u.value=t.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(i=>{t.hasAttribute(i)&&u.setAttribute(i,t.getAttribute(i))})),this.form.append(u),u.click(),u.remove()}}getForm(){var e;return(e=this.form)!=null?e:null}reset(e){this.doAction("reset",e)}submit(e){this.doAction("submit",e)}setValidity(e){const t=this.host,u=!!ci.has(t),i=!!t.required;t.toggleAttribute("data-required",i),t.toggleAttribute("data-optional",!i),t.toggleAttribute("data-invalid",!e),t.toggleAttribute("data-valid",e),t.toggleAttribute("data-user-invalid",!e&&u),t.toggleAttribute("data-user-valid",e&&u)}updateValidity(){const e=this.host;this.setValidity(e.validity.valid)}emitInvalidEvent(e){const t=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});e||t.preventDefault(),this.host.dispatchEvent(t)||e?.preventDefault()}},hi=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),cm=Object.freeze(Jt(Re({},hi),{valid:!1,valueMissing:!0})),dm=Object.freeze(Jt(Re({},hi),{valid:!1,customError:!0})),yp=L`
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
`,pi=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=u=>{const i=u.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===e.ELEMENT_NODE){const t=e;if(t.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},mi="";function Hl(e){mi=e}function wp(e=""){if(!mi){const t=[...document.getElementsByTagName("script")],u=t.find(i=>i.hasAttribute("data-shoelace"));if(u)Hl(u.getAttribute("data-shoelace"));else{const i=t.find(s=>/shoelace(\.min)?\.js($|\?)/.test(s.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(s.src));let r="";i&&(r=i.getAttribute("src")),Hl(r.split("/").slice(0,-1).join("/"))}}return mi.replace(/\/$/,"")+(e?`/${e.replace(/^\//,"")}`:"")}var Ep={name:"default",resolver:e=>wp(`assets/icons/${e}.svg`)},xp=Ep,Wl={caret:`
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
  `},Dp={name:"system",resolver:e=>e in Wl?`data:image/svg+xml,${encodeURIComponent(Wl[e])}`:""},Ap=Dp,Bp=[xp,Ap],fi=[];function _p(e){fi.push(e)}function kp(e){fi=fi.filter(t=>t!==e)}function Kl(e){return Bp.find(t=>t.name===e)}var Fp=L`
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
`;function Y(e,t){const u=Re({waitUntilFirstUpdate:!1},t);return(i,r)=>{const{update:s}=i,a=Array.isArray(e)?e:[e];i.update=function(n){a.forEach(o=>{const c=o;if(n.has(c)){const p=n.get(c),l=this[c];p!==l&&(!u.waitUntilFirstUpdate||this.hasUpdated)&&this[r](p,l)}}),s.call(this,n)}}}var wt=Symbol(),tu=Symbol(),vi,gi=new Map,K=class extends W{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(e,t){var u;let i;if(t?.spriteSheet)return this.svg=C`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(i=await fetch(e,{mode:"cors"}),!i.ok)return i.status===410?wt:tu}catch{return tu}try{const r=document.createElement("div");r.innerHTML=await i.text();const s=r.firstElementChild;if(((u=s?.tagName)==null?void 0:u.toLowerCase())!=="svg")return wt;vi||(vi=new DOMParser);const n=vi.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return n?(n.part.add("svg"),document.adoptNode(n)):wt}catch{return wt}}connectedCallback(){super.connectedCallback(),_p(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),kp(this)}getIconSource(){const e=Kl(this.library);return this.name&&e?{url:e.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var e;const{url:t,fromLibrary:u}=this.getIconSource(),i=u?Kl(this.library):void 0;if(!t){this.svg=null;return}let r=gi.get(t);if(r||(r=this.resolveIcon(t,i),gi.set(t,r)),!this.initialRender)return;const s=await r;if(s===tu&&gi.delete(t),t===this.getIconSource().url){if(T4(s)){if(this.svg=s,i){await this.updateComplete;const a=this.shadowRoot.querySelector("[part='svg']");typeof i.mutator=="function"&&a&&i.mutator(a)}return}switch(s){case tu:case wt:this.svg=null,this.emit("sl-error");break;default:this.svg=s.cloneNode(!0),(e=i?.mutator)==null||e.call(i,this.svg),this.emit("sl-load")}}}render(){return this.svg}};K.styles=[oe,Fp],m([T()],K.prototype,"svg",2),m([v({reflect:!0})],K.prototype,"name",2),m([v()],K.prototype,"src",2),m([v()],K.prototype,"label",2),m([v({reflect:!0})],K.prototype,"library",2),m([Y("label")],K.prototype,"handleLabelChange",1),m([Y(["name","src","library"])],K.prototype,"setIcon",1);var le=pt(class extends mt{constructor(e){if(super(e),e.type!==ne.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in t)t[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(t)}const u=e.element.classList;for(const i of this.st)i in t||(u.remove(i),this.st.delete(i));for(const i in t){const r=!!t[i];r===this.st.has(i)||this.nt?.has(i)||(r?(u.add(i),this.st.add(i)):(u.remove(i),this.st.delete(i)))}return X}}),Gl=Symbol.for(""),$p=e=>{if(e?.r===Gl)return e?._$litStatic$},uu=(e,...t)=>({_$litStatic$:t.reduce((u,i,r)=>u+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+e[r+1],e[0]),r:Gl}),Zl=new Map,bi=e=>(t,...u)=>{const i=u.length;let r,s;const a=[],n=[];let o,c=0,p=!1;for(;c<i;){for(o=t[c];c<i&&(s=u[c],(r=$p(s))!==void 0);)o+=r+t[++c],p=!0;c!==i&&n.push(s),a.push(o),c++}if(c===i&&a.push(t[i]),p){const l=a.join("$$lit$$");(t=Zl.get(l))===void 0&&(a.raw=a,Zl.set(l,t=a)),u=n}return e(t,...u)},iu=bi(C),hm=bi(ao),pm=bi(o4),F=e=>e??x,$=class extends W{constructor(){super(...arguments),this.formControlController=new di(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new pi(this,"[default]","prefix","suffix"),this.localize=new je(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:hi}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){const e=this.isLink(),t=e?uu`a`:uu`button`;return iu`
      <${t}
        part="base"
        class=${le({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${F(e?void 0:this.disabled)}
        type=${F(e?void 0:this.type)}
        title=${this.title}
        name=${F(e?void 0:this.name)}
        value=${F(e?void 0:this.value)}
        href=${F(e&&!this.disabled?this.href:void 0)}
        target=${F(e?this.target:void 0)}
        download=${F(e?this.download:void 0)}
        rel=${F(e?this.rel:void 0)}
        role=${F(e?void 0:"button")}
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
        ${this.caret?iu` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?iu`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${t}>
    `}};$.styles=[oe,yp],$.dependencies={"sl-icon":K,"sl-spinner":li},m([Q(".button")],$.prototype,"button",2),m([T()],$.prototype,"hasFocus",2),m([T()],$.prototype,"invalid",2),m([v()],$.prototype,"title",2),m([v({reflect:!0})],$.prototype,"variant",2),m([v({reflect:!0})],$.prototype,"size",2),m([v({type:Boolean,reflect:!0})],$.prototype,"caret",2),m([v({type:Boolean,reflect:!0})],$.prototype,"disabled",2),m([v({type:Boolean,reflect:!0})],$.prototype,"loading",2),m([v({type:Boolean,reflect:!0})],$.prototype,"outline",2),m([v({type:Boolean,reflect:!0})],$.prototype,"pill",2),m([v({type:Boolean,reflect:!0})],$.prototype,"circle",2),m([v()],$.prototype,"type",2),m([v()],$.prototype,"name",2),m([v()],$.prototype,"value",2),m([v()],$.prototype,"href",2),m([v()],$.prototype,"target",2),m([v()],$.prototype,"rel",2),m([v()],$.prototype,"download",2),m([v()],$.prototype,"form",2),m([v({attribute:"formaction"})],$.prototype,"formAction",2),m([v({attribute:"formenctype"})],$.prototype,"formEnctype",2),m([v({attribute:"formmethod"})],$.prototype,"formMethod",2),m([v({attribute:"formnovalidate",type:Boolean})],$.prototype,"formNoValidate",2),m([v({attribute:"formtarget"})],$.prototype,"formTarget",2),m([Y("disabled",{waitUntilFirstUpdate:!0})],$.prototype,"handleDisabledChange",1);var Sp=L`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,Et=class extends W{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(e){const t=xt(e.target);t?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(e){const t=xt(e.target);t?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(e){const t=xt(e.target);t?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(e){const t=xt(e.target);t?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const e=[...this.defaultSlot.assignedElements({flatten:!0})];e.forEach(t=>{const u=e.indexOf(t),i=xt(t);i&&(i.toggleAttribute("data-sl-button-group__button",!0),i.toggleAttribute("data-sl-button-group__button--first",u===0),i.toggleAttribute("data-sl-button-group__button--inner",u>0&&u<e.length-1),i.toggleAttribute("data-sl-button-group__button--last",u===e.length-1),i.toggleAttribute("data-sl-button-group__button--radio",i.tagName.toLowerCase()==="sl-radio-button"))})}render(){return C`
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
    `}};Et.styles=[oe,Sp],m([Q("slot")],Et.prototype,"defaultSlot",2),m([T()],Et.prototype,"disableRole",2),m([v()],Et.prototype,"label",2);function xt(e){var t;const u="sl-button, sl-radio-button";return(t=e.closest(u))!=null?t:e.querySelector(u)}var Pp=L`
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
`,zp=(e="value")=>(t,u)=>{const i=t.constructor,r=i.prototype.attributeChangedCallback;i.prototype.attributeChangedCallback=function(s,a,n){var o;const c=i.getPropertyOptions(e),p=typeof c.attribute=="string"?c.attribute:e;if(s===p){const l=c.converter||He,d=(typeof l=="function"?l:(o=l?.fromAttribute)!=null?o:He.fromAttribute)(n,c.type);this[e]!==d&&(this[u]=d)}r.call(this,s,a,n)}},Xl=L`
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
`,_=class extends W{constructor(){super(...arguments),this.formControlController=new di(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new pi(this,"help-text","label"),this.localize=new je(this),this.hasFocus=!1,this.title="",this.__numberInput=Object.assign(document.createElement("input"),{type:"number"}),this.__dateInput=Object.assign(document.createElement("input"),{type:"date"}),this.type="text",this.name="",this.value="",this.defaultValue="",this.size="medium",this.filled=!1,this.pill=!1,this.label="",this.helpText="",this.clearable=!1,this.disabled=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form="",this.required=!1,this.spellcheck=!0}get valueAsDate(){var e;return this.__dateInput.type=this.type,this.__dateInput.value=this.value,((e=this.input)==null?void 0:e.valueAsDate)||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){var e;return this.__numberInput.value=this.value,((e=this.input)==null?void 0:e.valueAsNumber)||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.emit("sl-change")}handleClearClick(e){e.preventDefault(),this.value!==""&&(this.value="",this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit("sl-input")}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleKeyDown(e){const t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!t&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,u="none"){this.input.setSelectionRange(e,t,u)}setRangeText(e,t,u,i="preserve"){const r=t??this.input.selectionStart,s=u??this.input.selectionEnd;this.input.setRangeText(e,r,s,i),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(e){this.input.setCustomValidity(e),this.formControlController.updateValidity()}render(){const e=this.hasSlotController.test("label"),t=this.hasSlotController.test("help-text"),u=this.label?!0:!!e,i=this.helpText?!0:!!t,s=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value=="number"||this.value.length>0);return C`
      <div
        part="form-control"
        class=${le({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":u,"form-control--has-help-text":i})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${u?"false":"true"}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${le({input:!0,"input--small":this.size==="small","input--medium":this.size==="medium","input--large":this.size==="large","input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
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
              name=${F(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${F(this.placeholder)}
              minlength=${F(this.minlength)}
              maxlength=${F(this.maxlength)}
              min=${F(this.min)}
              max=${F(this.max)}
              step=${F(this.step)}
              .value=${Iu(this.value)}
              autocapitalize=${F(this.autocapitalize)}
              autocomplete=${F(this.autocomplete)}
              autocorrect=${F(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${F(this.pattern)}
              enterkeyhint=${F(this.enterkeyhint)}
              inputmode=${F(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @invalid=${this.handleInvalid}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${s?C`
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
            ${this.passwordToggle&&!this.disabled?C`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?"hidePassword":"showPassword")}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?C`
                          <slot name="show-password-icon">
                            <sl-icon name="eye-slash" library="system"></sl-icon>
                          </slot>
                        `:C`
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
          aria-hidden=${i?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};_.styles=[oe,Xl,Pp],_.dependencies={"sl-icon":K},m([Q(".input__control")],_.prototype,"input",2),m([T()],_.prototype,"hasFocus",2),m([v()],_.prototype,"title",2),m([v({reflect:!0})],_.prototype,"type",2),m([v()],_.prototype,"name",2),m([v()],_.prototype,"value",2),m([zp()],_.prototype,"defaultValue",2),m([v({reflect:!0})],_.prototype,"size",2),m([v({type:Boolean,reflect:!0})],_.prototype,"filled",2),m([v({type:Boolean,reflect:!0})],_.prototype,"pill",2),m([v()],_.prototype,"label",2),m([v({attribute:"help-text"})],_.prototype,"helpText",2),m([v({type:Boolean})],_.prototype,"clearable",2),m([v({type:Boolean,reflect:!0})],_.prototype,"disabled",2),m([v()],_.prototype,"placeholder",2),m([v({type:Boolean,reflect:!0})],_.prototype,"readonly",2),m([v({attribute:"password-toggle",type:Boolean})],_.prototype,"passwordToggle",2),m([v({attribute:"password-visible",type:Boolean})],_.prototype,"passwordVisible",2),m([v({attribute:"no-spin-buttons",type:Boolean})],_.prototype,"noSpinButtons",2),m([v({reflect:!0})],_.prototype,"form",2),m([v({type:Boolean,reflect:!0})],_.prototype,"required",2),m([v()],_.prototype,"pattern",2),m([v({type:Number})],_.prototype,"minlength",2),m([v({type:Number})],_.prototype,"maxlength",2),m([v()],_.prototype,"min",2),m([v()],_.prototype,"max",2),m([v()],_.prototype,"step",2),m([v()],_.prototype,"autocapitalize",2),m([v()],_.prototype,"autocorrect",2),m([v()],_.prototype,"autocomplete",2),m([v({type:Boolean})],_.prototype,"autofocus",2),m([v()],_.prototype,"enterkeyhint",2),m([v({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],_.prototype,"spellcheck",2),m([v()],_.prototype,"inputmode",2),m([Y("disabled",{waitUntilFirstUpdate:!0})],_.prototype,"handleDisabledChange",1),m([Y("step",{waitUntilFirstUpdate:!0})],_.prototype,"handleStepChange",1),m([Y("value",{waitUntilFirstUpdate:!0})],_.prototype,"handleValueChange",1);var Op=L`
  :host {
    display: inline-block;
  }

  .tag {
    display: flex;
    align-items: center;
    border: solid 1px;
    line-height: 1;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
  }

  .tag__remove::part(base) {
    color: inherit;
    padding: 0;
  }

  /*
   * Variant modifiers
   */

  .tag--primary {
    background-color: var(--sl-color-primary-50);
    border-color: var(--sl-color-primary-200);
    color: var(--sl-color-primary-800);
  }

  .tag--primary:active > sl-icon-button {
    color: var(--sl-color-primary-600);
  }

  .tag--success {
    background-color: var(--sl-color-success-50);
    border-color: var(--sl-color-success-200);
    color: var(--sl-color-success-800);
  }

  .tag--success:active > sl-icon-button {
    color: var(--sl-color-success-600);
  }

  .tag--neutral {
    background-color: var(--sl-color-neutral-50);
    border-color: var(--sl-color-neutral-200);
    color: var(--sl-color-neutral-800);
  }

  .tag--neutral:active > sl-icon-button {
    color: var(--sl-color-neutral-600);
  }

  .tag--warning {
    background-color: var(--sl-color-warning-50);
    border-color: var(--sl-color-warning-200);
    color: var(--sl-color-warning-800);
  }

  .tag--warning:active > sl-icon-button {
    color: var(--sl-color-warning-600);
  }

  .tag--danger {
    background-color: var(--sl-color-danger-50);
    border-color: var(--sl-color-danger-200);
    color: var(--sl-color-danger-800);
  }

  .tag--danger:active > sl-icon-button {
    color: var(--sl-color-danger-600);
  }

  /*
   * Size modifiers
   */

  .tag--small {
    font-size: var(--sl-button-font-size-small);
    height: calc(var(--sl-input-height-small) * 0.8);
    line-height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-small);
    padding: 0 var(--sl-spacing-x-small);
  }

  .tag--medium {
    font-size: var(--sl-button-font-size-medium);
    height: calc(var(--sl-input-height-medium) * 0.8);
    line-height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-medium);
    padding: 0 var(--sl-spacing-small);
  }

  .tag--large {
    font-size: var(--sl-button-font-size-large);
    height: calc(var(--sl-input-height-large) * 0.8);
    line-height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-large);
    padding: 0 var(--sl-spacing-medium);
  }

  .tag__remove {
    margin-inline-start: var(--sl-spacing-x-small);
  }

  /*
   * Pill modifier
   */

  .tag--pill {
    border-radius: var(--sl-border-radius-pill);
  }
`,Tp=L`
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
`,J=class extends W{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){const e=!!this.href,t=e?uu`a`:uu`button`;return iu`
      <${t}
        part="base"
        class=${le({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${F(e?void 0:this.disabled)}
        type=${F(e?void 0:"button")}
        href=${F(e?this.href:void 0)}
        target=${F(e?this.target:void 0)}
        download=${F(e?this.download:void 0)}
        rel=${F(e&&this.target?"noreferrer noopener":void 0)}
        role=${F(e?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        aria-label="${this.label}"
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <sl-icon
          class="icon-button__icon"
          name=${F(this.name)}
          library=${F(this.library)}
          src=${F(this.src)}
          aria-hidden="true"
        ></sl-icon>
      </${t}>
    `}};J.styles=[oe,Tp],J.dependencies={"sl-icon":K},m([Q(".icon-button")],J.prototype,"button",2),m([T()],J.prototype,"hasFocus",2),m([v()],J.prototype,"name",2),m([v()],J.prototype,"library",2),m([v()],J.prototype,"src",2),m([v()],J.prototype,"href",2),m([v()],J.prototype,"target",2),m([v()],J.prototype,"download",2),m([v()],J.prototype,"label",2),m([v({type:Boolean,reflect:!0})],J.prototype,"disabled",2);var xe=class extends W{constructor(){super(...arguments),this.localize=new je(this),this.variant="neutral",this.size="medium",this.pill=!1,this.removable=!1}handleRemoveClick(){this.emit("sl-remove")}render(){return C`
      <span
        part="base"
        class=${le({tag:!0,"tag--primary":this.variant==="primary","tag--success":this.variant==="success","tag--neutral":this.variant==="neutral","tag--warning":this.variant==="warning","tag--danger":this.variant==="danger","tag--text":this.variant==="text","tag--small":this.size==="small","tag--medium":this.size==="medium","tag--large":this.size==="large","tag--pill":this.pill,"tag--removable":this.removable})}
      >
        <slot part="content" class="tag__content"></slot>

        ${this.removable?C`
              <sl-icon-button
                part="remove-button"
                exportparts="base:remove-button__base"
                name="x-lg"
                library="system"
                label=${this.localize.term("remove")}
                class="tag__remove"
                @click=${this.handleRemoveClick}
                tabindex="-1"
              ></sl-icon-button>
            `:""}
      </span>
    `}};xe.styles=[oe,Op],xe.dependencies={"sl-icon-button":J},m([v({reflect:!0})],xe.prototype,"variant",2),m([v({reflect:!0})],xe.prototype,"size",2),m([v({type:Boolean,reflect:!0})],xe.prototype,"pill",2),m([v({type:Boolean})],xe.prototype,"removable",2);var jp=L`
  :host {
    display: block;
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;
  }

  .select::part(popup) {
    z-index: var(--sl-z-index-dropdown);
  }

  .select[data-current-placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .select[data-current-placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  /* Combobox */
  .select__combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    position: relative;
    align-items: center;
    justify-content: start;
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-input-font-weight);
    letter-spacing: var(--sl-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: pointer;
    transition:
      var(--sl-transition-fast) color,
      var(--sl-transition-fast) border,
      var(--sl-transition-fast) box-shadow,
      var(--sl-transition-fast) background-color;
  }

  .select__display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    color: var(--sl-input-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;
  }

  .select__display-input::placeholder {
    color: var(--sl-input-placeholder-color);
  }

  .select:not(.select--disabled):hover .select__display-input {
    color: var(--sl-input-color-hover);
  }

  .select__display-input:focus {
    outline: none;
  }

  /* Visually hide the display input when multiple is enabled */
  .select--multiple:not(.select--placeholder-visible) .select__display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .select__value-input {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    opacity: 0;
    z-index: -1;
  }

  .select__tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    margin-inline-start: var(--sl-spacing-2x-small);
  }

  .select__tags::slotted(sl-tag) {
    cursor: pointer !important;
  }

  .select--disabled .select__tags,
  .select--disabled .select__tags::slotted(sl-tag) {
    cursor: not-allowed !important;
  }

  /* Standard selects */
  .select--standard .select__combobox {
    background-color: var(--sl-input-background-color);
    border: solid var(--sl-input-border-width) var(--sl-input-border-color);
  }

  .select--standard.select--disabled .select__combobox {
    background-color: var(--sl-input-background-color-disabled);
    border-color: var(--sl-input-border-color-disabled);
    color: var(--sl-input-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  .select--standard:not(.select--disabled).select--open .select__combobox,
  .select--standard:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--sl-input-background-color-focus);
    border-color: var(--sl-input-border-color-focus);
    box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-input-focus-ring-color);
  }

  /* Filled selects */
  .select--filled .select__combobox {
    border: none;
    background-color: var(--sl-input-filled-background-color);
    color: var(--sl-input-color);
  }

  .select--filled:hover:not(.select--disabled) .select__combobox {
    background-color: var(--sl-input-filled-background-color-hover);
  }

  .select--filled.select--disabled .select__combobox {
    background-color: var(--sl-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .select--filled:not(.select--disabled).select--open .select__combobox,
  .select--filled:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--sl-input-filled-background-color-focus);
    outline: var(--sl-focus-ring);
  }

  /* Sizes */
  .select--small .select__combobox {
    border-radius: var(--sl-input-border-radius-small);
    font-size: var(--sl-input-font-size-small);
    min-height: var(--sl-input-height-small);
    padding-block: 0;
    padding-inline: var(--sl-input-spacing-small);
  }

  .select--small .select__clear {
    margin-inline-start: var(--sl-input-spacing-small);
  }

  .select--small .select__prefix::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-block: 2px;
    padding-inline-start: 0;
  }

  .select--small .select__tags {
    gap: 2px;
  }

  .select--medium .select__combobox {
    border-radius: var(--sl-input-border-radius-medium);
    font-size: var(--sl-input-font-size-medium);
    min-height: var(--sl-input-height-medium);
    padding-block: 0;
    padding-inline: var(--sl-input-spacing-medium);
  }

  .select--medium .select__clear {
    margin-inline-start: var(--sl-input-spacing-medium);
  }

  .select--medium .select__prefix::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 3px;
  }

  .select--medium .select__tags {
    gap: 3px;
  }

  .select--large .select__combobox {
    border-radius: var(--sl-input-border-radius-large);
    font-size: var(--sl-input-font-size-large);
    min-height: var(--sl-input-height-large);
    padding-block: 0;
    padding-inline: var(--sl-input-spacing-large);
  }

  .select--large .select__clear {
    margin-inline-start: var(--sl-input-spacing-large);
  }

  .select--large .select__prefix::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 4px;
  }

  .select--large .select__tags {
    gap: 4px;
  }

  /* Pills */
  .select--pill.select--small .select__combobox {
    border-radius: var(--sl-input-height-small);
  }

  .select--pill.select--medium .select__combobox {
    border-radius: var(--sl-input-height-medium);
  }

  .select--pill.select--large .select__combobox {
    border-radius: var(--sl-input-height-large);
  }

  /* Prefix and Suffix */
  .select__prefix,
  .select__suffix {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--sl-input-placeholder-color);
  }

  .select__suffix::slotted(*) {
    margin-inline-start: var(--sl-spacing-small);
  }

  /* Clear button */
  .select__clear {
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

  .select__clear:hover {
    color: var(--sl-input-icon-color-hover);
  }

  .select__clear:focus {
    outline: none;
  }

  /* Expand icon */
  .select__expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    transition: var(--sl-transition-medium) rotate ease;
    rotate: 0;
    margin-inline-start: var(--sl-spacing-small);
  }

  .select--open .select__expand-icon {
    rotate: -180deg;
  }

  /* Listbox */
  .select__listbox {
    display: block;
    position: relative;
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-medium);
    font-weight: var(--sl-font-weight-normal);
    box-shadow: var(--sl-shadow-large);
    background: var(--sl-panel-background-color);
    border: solid var(--sl-panel-border-width) var(--sl-panel-border-color);
    border-radius: var(--sl-border-radius-medium);
    padding-block: var(--sl-spacing-x-small);
    padding-inline: 0;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);
  }

  .select__listbox ::slotted(sl-divider) {
    --spacing: var(--sl-spacing-x-small);
  }

  .select__listbox ::slotted(small) {
    display: block;
    font-size: var(--sl-font-size-small);
    font-weight: var(--sl-font-weight-semibold);
    color: var(--sl-color-neutral-500);
    padding-block: var(--sl-spacing-2x-small);
    padding-inline: var(--sl-spacing-x-large);
  }
`;function Rp(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Mp(e,t,u="vertical",i="smooth"){const r=Rp(e,t),s=r.top+t.scrollTop,a=r.left+t.scrollLeft,n=t.scrollLeft,o=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(u==="horizontal"||u==="both")&&(a<n?t.scrollTo({left:a,behavior:i}):a+e.clientWidth>o&&t.scrollTo({left:a-t.offsetWidth+e.clientWidth,behavior:i})),(u==="vertical"||u==="both")&&(s<c?t.scrollTo({top:s,behavior:i}):s+e.clientHeight>p&&t.scrollTo({top:s-t.offsetHeight+e.clientHeight,behavior:i}))}var Np=L`
  :host {
    --arrow-color: var(--sl-color-neutral-1000);
    --arrow-size: 6px;

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45), which is the diagonal size of the arrow's container after rotating.
     */
    --arrow-size-diagonal: calc(var(--arrow-size) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);
  }

  .popup--fixed {
    position: fixed;
  }

  .popup:not(.popup--active) {
    display: none;
  }

  .popup__arrow {
    position: absolute;
    width: calc(var(--arrow-size-diagonal) * 2);
    height: calc(var(--arrow-size-diagonal) * 2);
    rotate: 45deg;
    background: var(--arrow-color);
    z-index: -1;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge--visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: calc(var(--sl-z-index-dropdown) - 1);
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }
`,De=Math.min,ge=Math.max,ru=Math.round,su=Math.floor,be=e=>({x:e,y:e}),Lp={left:"right",right:"left",bottom:"top",top:"bottom"};function Ql(e,t,u){return ge(e,De(t,u))}function et(e,t){return typeof e=="function"?e(t):e}function Me(e){return e.split("-")[0]}function tt(e){return e.split("-")[1]}function Jl(e){return e==="x"?"y":"x"}function Ci(e){return e==="y"?"height":"width"}function Ce(e){const t=e[0];return t==="t"||t==="b"?"y":"x"}function yi(e){return Jl(Ce(e))}function qp(e,t,u){u===void 0&&(u=!1);const i=tt(e),r=yi(e),s=Ci(r);let a=r==="x"?i===(u?"end":"start")?"right":"left":i==="start"?"bottom":"top";return t.reference[s]>t.floating[s]&&(a=au(a)),[a,au(a)]}function Vp(e){const t=au(e);return[wi(e),t,wi(t)]}function wi(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Yl=["left","right"],e0=["right","left"],Ip=["top","bottom"],Up=["bottom","top"];function Hp(e,t,u){switch(e){case"top":case"bottom":return u?t?e0:Yl:t?Yl:e0;case"left":case"right":return t?Ip:Up;default:return[]}}function Wp(e,t,u,i){const r=tt(e);let s=Hp(Me(e),u==="start",i);return r&&(s=s.map(a=>a+"-"+r),t&&(s=s.concat(s.map(wi)))),s}function au(e){const t=Me(e);return Lp[t]+e.slice(t.length)}function Kp(e){var t,u,i,r;return{top:(t=e.top)!=null?t:0,right:(u=e.right)!=null?u:0,bottom:(i=e.bottom)!=null?i:0,left:(r=e.left)!=null?r:0}}function t0(e){return typeof e!="number"?Kp(e):{top:e,right:e,bottom:e,left:e}}function nu(e){const{x:t,y:u,width:i,height:r}=e;return{width:i,height:r,top:u,left:t,right:t+i,bottom:u+r,x:t,y:u}}function u0(e,t,u){let{reference:i,floating:r}=e;const s=Ce(t),a=yi(t),n=Ci(a),o=Me(t),c=s==="y",p=i.x+i.width/2-r.width/2,l=i.y+i.height/2-r.height/2,h=i[n]/2-r[n]/2;let d;switch(o){case"top":d={x:p,y:i.y-r.height};break;case"bottom":d={x:p,y:i.y+i.height};break;case"right":d={x:i.x+i.width,y:l};break;case"left":d={x:i.x-r.width,y:l};break;default:d={x:i.x,y:i.y}}const f=tt(t);return f&&(d[a]+=h*(f==="end"?1:-1)*(u&&c?-1:1)),d}async function Gp(e,t){var u;t===void 0&&(t={});const{x:i,y:r,platform:s,rects:a,elements:n,strategy:o}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:l="floating",altBoundary:h=!1,padding:d=0}=et(t,e),f=t0(d),E=n[h?l==="floating"?"reference":"floating":l],w=nu(await s.getClippingRect({element:(u=await(s.isElement==null?void 0:s.isElement(E)))==null||u?E:E.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(n.floating)),boundary:c,rootBoundary:p,strategy:o})),D=l==="floating"?{x:i,y:r,width:a.floating.width,height:a.floating.height}:a.reference,B=await(s.getOffsetParent==null?void 0:s.getOffsetParent(n.floating)),A=await(s.isElement==null?void 0:s.isElement(B))&&await(s.getScale==null?void 0:s.getScale(B))||{x:1,y:1},P=nu(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:n,rect:D,offsetParent:B,strategy:o}):D);return{top:(w.top-P.top+f.top)/A.y,bottom:(P.bottom-w.bottom+f.bottom)/A.y,left:(w.left-P.left+f.left)/A.x,right:(P.right-w.right+f.right)/A.x}}var Zp=50,Xp=async(e,t,u)=>{const{placement:i="bottom",strategy:r="absolute",middleware:s=[],platform:a}=u,n=a.detectOverflow?a:{...a,detectOverflow:Gp},o=await(a.isRTL==null?void 0:a.isRTL(t));let c=await a.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:l}=u0(c,i,o),h=i,d=0;const f={};for(let y=0;y<s.length;y++){const E=s[y];if(!E)continue;const{name:w,fn:D}=E,{x:B,y:A,data:P,reset:j}=await D({x:p,y:l,initialPlacement:i,placement:h,strategy:r,middlewareData:f,rects:c,platform:n,elements:{reference:e,floating:t}});p=B??p,l=A??l,f[w]={...f[w],...P},j&&d<Zp&&(d++,typeof j=="object"&&(j.placement&&(h=j.placement),j.rects&&(c=j.rects===!0?await a.getElementRects({reference:e,floating:t,strategy:r}):j.rects),{x:p,y:l}=u0(c,h,o)),y=-1)}return{x:p,y:l,placement:h,strategy:r,middlewareData:f}},Qp=e=>({name:"arrow",options:e,async fn(t){const{x:u,y:i,placement:r,rects:s,platform:a,elements:n,middlewareData:o}=t,{element:c,padding:p=0}=et(e,t)||{};if(c==null)return{};const l=t0(p),h={x:u,y:i},d=yi(r),f=Ci(d),y=await a.getDimensions(c),E=d==="y",w=E?"top":"left",D=E?"bottom":"right",B=E?"clientHeight":"clientWidth",A=s.reference[f]+s.reference[d]-h[d]-s.floating[f],P=h[d]-s.reference[d],j=await(a.getOffsetParent==null?void 0:a.getOffsetParent(c));let U=j?j[B]:0;(!U||!await(a.isElement==null?void 0:a.isElement(j)))&&(U=n.floating[B]||s.floating[f]);const te=A/2-P/2,se=U/2-y[f]/2-1,I=De(l[w],se),rt=De(l[D],se),st=U-y[f]-rt,ae=U/2-y[f]/2+te,ue=Ql(I,ae,st),Be=!o.arrow&&tt(r)!=null&&ae!==ue&&s.reference[f]/2-(ae<I?I:rt)-y[f]/2<0,he=Be?ae<I?ae-I:ae-st:0;return{[d]:h[d]+he,data:{[d]:ue,centerOffset:ae-ue-he,...Be&&{alignmentOffset:he}},reset:Be}}}),Jp=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var u,i;const{placement:r,middlewareData:s,rects:a,initialPlacement:n,platform:o,elements:c}=t,{mainAxis:p=!0,crossAxis:l=!0,fallbackPlacements:h,fallbackStrategy:d="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:y=!0,...E}=et(e,t);if((u=s.arrow)!=null&&u.alignmentOffset)return{};const w=Me(r),D=Ce(n),B=Me(n)===n,A=await(o.isRTL==null?void 0:o.isRTL(c.floating)),P=h||(B||!y?[au(n)]:Vp(n)),j=f!=="none";!h&&j&&P.push(...Wp(n,y,f,A));const U=[n,...P],te=await o.detectOverflow(t,E),se=[];let I=((i=s.flip)==null?void 0:i.overflows)||[];if(p&&se.push(te[w]),l){const ue=qp(r,a,A);se.push(te[ue[0]],te[ue[1]])}if(I=[...I,{placement:r,overflows:se}],!se.every(ue=>ue<=0)){var rt,st;const ue=(((rt=s.flip)==null?void 0:rt.index)||0)+1,Be=U[ue];if(Be&&(!(l==="alignment"?D!==Ce(Be):!1)||I.every(ie=>Ce(ie.placement)===D?ie.overflows[0]>0:!0)))return{data:{index:ue,overflows:I},reset:{placement:Be}};let he=(st=I.filter(_e=>_e.overflows[0]<=0).sort((_e,ie)=>_e.overflows[1]-ie.overflows[1])[0])==null?void 0:st.placement;if(!he)switch(d){case"bestFit":{var ae;const _e=(ae=I.filter(ie=>{if(j){const we=Ce(ie.placement);return we===D||we==="y"}return!0}).map(ie=>[ie.placement,ie.overflows.filter(we=>we>0).reduce((we,W0)=>we+W0,0)]).sort((ie,we)=>ie[1]-we[1])[0])==null?void 0:ae[0];_e&&(he=_e);break}case"initialPlacement":he=n;break}if(r!==he)return{reset:{placement:he}}}return{}}}},Yp=new Set(["left","top"]);async function e3(e,t){const{placement:u,platform:i,elements:r}=e,s=await(i.isRTL==null?void 0:i.isRTL(r.floating)),a=Me(u),n=tt(u),o=Ce(u)==="y",c=Yp.has(a)?-1:1,p=s&&o?-1:1,l=et(t,e);let{mainAxis:h,crossAxis:d,alignmentAxis:f}=typeof l=="number"?{mainAxis:l,crossAxis:0,alignmentAxis:null}:{mainAxis:l.mainAxis||0,crossAxis:l.crossAxis||0,alignmentAxis:l.alignmentAxis};return n&&typeof f=="number"&&(d=n==="end"?f*-1:f),o?{x:d*p,y:h*c}:{x:h*c,y:d*p}}var t3=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var u,i;const{x:r,y:s,placement:a,middlewareData:n}=t,o=await e3(t,e);return a===((u=n.offset)==null?void 0:u.placement)&&(i=n.arrow)!=null&&i.alignmentOffset?{}:{x:r+o.x,y:s+o.y,data:{...o,placement:a}}}}},u3=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){const{x:u,y:i,placement:r,platform:s}=t,{mainAxis:a=!0,crossAxis:n=!1,limiter:o={fn:D=>{let{x:B,y:A}=D;return{x:B,y:A}}},...c}=et(e,t),p={x:u,y:i},l=await s.detectOverflow(t,c),h=Ce(r),d=Jl(h);let f=p[d],y=p[h];const E=(D,B)=>Ql(B+l[D==="y"?"top":"left"],B,B-l[D==="y"?"bottom":"right"]);a&&(f=E(d,f)),n&&(y=E(h,y));const w=o.fn({...t,[d]:f,[h]:y});return{...w,data:{x:w.x-u,y:w.y-i,enabled:{[d]:a,[h]:n}}}}}},i3=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){const{placement:u,rects:i,platform:r,elements:s}=t,{apply:a=()=>{},...n}=et(e,t),o=await r.detectOverflow(t,n),c=Me(u),p=tt(u),l=Ce(u)==="y",{width:h,height:d}=i.floating;let f,y;c==="top"||c==="bottom"?(f=c,y=p===(await(r.isRTL==null?void 0:r.isRTL(s.floating))?"start":"end")?"left":"right"):(y=c,f=p==="end"?"top":"bottom");const E=d-o.top-o.bottom,w=h-o.left-o.right,D=De(d-o[f],E),B=De(h-o[y],w),A=t.middlewareData.shift,P=!A;let j=D,U=B;A!=null&&A.enabled.x&&(U=w),A!=null&&A.enabled.y&&(j=E),P&&!p&&(l?U=h-2*ge(o.left,o.right):j=d-2*ge(o.top,o.bottom)),await a({...t,availableWidth:U,availableHeight:j});const te=await r.getDimensions(s.floating);return h!==te.width||d!==te.height?{reset:{rects:!0}}:{}}}};function ou(){return typeof window<"u"}function ut(e){return i0(e)?(e.nodeName||"").toLowerCase():"#document"}function G(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function ye(e){var t;return(t=(i0(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function i0(e){return ou()?e instanceof Node||e instanceof G(e).Node:!1}function ce(e){return ou()?e instanceof Element||e instanceof G(e).Element:!1}function Ae(e){return ou()?e instanceof HTMLElement||e instanceof G(e).HTMLElement:!1}function r0(e){return!ou()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof G(e).ShadowRoot}function lu(e){const{overflow:t,overflowX:u,overflowY:i,display:r}=de(e);return/auto|scroll|overlay|hidden|clip/.test(t+i+u)&&r!=="inline"&&r!=="contents"}function r3(e){return/^(table|td|th)$/.test(ut(e))}function cu(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var s3=/transform|translate|scale|rotate|perspective|filter/,a3=/paint|layout|strict|content/,Ne=e=>!!e&&e!=="none",Ei;function du(e){const t=ce(e)?de(e):e;return Ne(t.transform)||Ne(t.translate)||Ne(t.scale)||Ne(t.rotate)||Ne(t.perspective)||!xi()&&(Ne(t.backdropFilter)||Ne(t.filter))||s3.test(t.willChange||"")||a3.test(t.contain||"")}function n3(e){let t=Le(e);for(;Ae(t)&&!Dt(t);){if(du(t))return t;if(cu(t))return null;t=Le(t)}return null}function xi(){return Ei==null&&(Ei=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Ei}function Dt(e){return/^(html|body|#document)$/.test(ut(e))}function de(e){return G(e).getComputedStyle(e)}function hu(e){return ce(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Le(e){if(ut(e)==="html")return e;const t=e.assignedSlot||e.parentNode||r0(e)&&e.host||ye(e);return r0(t)?t.host:t}function s0(e){const t=Le(e);return Dt(t)?(e.ownerDocument||e).body:Ae(t)&&lu(t)?t:s0(t)}function At(e,t,u){var i;t===void 0&&(t=[]),u===void 0&&(u=!0);const r=s0(e),s=r===((i=e.ownerDocument)==null?void 0:i.body),a=G(r);if(s){const n=Di(a);return t.concat(a,a.visualViewport||[],lu(r)?r:[],n&&u?At(n):[])}else return t.concat(r,At(r,[],u))}function Di(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function a0(e){const t=de(e);let u=parseFloat(t.width)||0,i=parseFloat(t.height)||0;const r=Ae(e),s=r?e.offsetWidth:u,a=r?e.offsetHeight:i,n=ru(u)!==s||ru(i)!==a;return n&&(u=s,i=a),{width:u,height:i,$:n}}function Ai(e){return ce(e)?e:e.contextElement}function it(e){const t=Ai(e);if(!Ae(t))return be(1);const u=t.getBoundingClientRect(),{width:i,height:r,$:s}=a0(t);let a=(s?ru(u.width):u.width)/i,n=(s?ru(u.height):u.height)/r;return(!a||!Number.isFinite(a))&&(a=1),(!n||!Number.isFinite(n))&&(n=1),{x:a,y:n}}var o3=be(0);function n0(e){const t=G(e);return!xi()||!t.visualViewport?o3:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function l3(e,t,u){return t===void 0&&(t=!1),!!u&&t&&u===G(e)}function qe(e,t,u,i){t===void 0&&(t=!1),u===void 0&&(u=!1);const r=e.getBoundingClientRect(),s=Ai(e);let a=be(1);t&&(i?ce(i)&&(a=it(i)):a=it(e));const n=l3(s,u,i)?n0(s):be(0);let o=(r.left+n.x)/a.x,c=(r.top+n.y)/a.y,p=r.width/a.x,l=r.height/a.y;if(s&&i){const h=G(s),d=ce(i)?G(i):i;let f=h,y=Di(f);for(;y&&d!==f;){const E=it(y),w=y.getBoundingClientRect(),D=de(y),B=w.left+(y.clientLeft+parseFloat(D.paddingLeft))*E.x,A=w.top+(y.clientTop+parseFloat(D.paddingTop))*E.y;o*=E.x,c*=E.y,p*=E.x,l*=E.y,o+=B,c+=A,f=G(y),y=Di(f)}}return nu({width:p,height:l,x:o,y:c})}function pu(e,t){const u=hu(e).scrollLeft;return t?t.left+u:qe(ye(e)).left+u}function o0(e,t){const u=e.getBoundingClientRect(),i=u.left+t.scrollLeft-pu(e,u),r=u.top+t.scrollTop;return{x:i,y:r}}function c3(e){let{elements:t,rect:u,offsetParent:i,strategy:r}=e;const s=r==="fixed",a=ye(i),n=t?cu(t.floating):!1;if(i===a||n&&s)return u;let o={scrollLeft:0,scrollTop:0},c=be(1);const p=be(0),l=Ae(i);if((l||!s)&&((ut(i)!=="body"||lu(a))&&(o=hu(i)),l)){const d=qe(i);c=it(i),p.x=d.x+i.clientLeft,p.y=d.y+i.clientTop}const h=a&&!l&&!s?o0(a,o):be(0);return{width:u.width*c.x,height:u.height*c.y,x:u.x*c.x-o.scrollLeft*c.x+p.x+h.x,y:u.y*c.y-o.scrollTop*c.y+p.y+h.y}}function d3(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function h3(e){const t=hu(e),u=e.ownerDocument.body,i=ge(e.scrollWidth,e.clientWidth,u.scrollWidth,u.clientWidth),r=ge(e.scrollHeight,e.clientHeight,u.scrollHeight,u.clientHeight);let s=-t.scrollLeft+pu(e);const a=-t.scrollTop;return de(u).direction==="rtl"&&(s+=ge(e.clientWidth,u.clientWidth)-i),{width:i,height:r,x:s,y:a}}var p3=25;function m3(e,t,u){u===void 0&&(u="viewport");const i=u==="layoutViewport",r=G(e),s=ye(e),a=r.visualViewport;let n=s.clientWidth,o=s.clientHeight,c=0,p=0;if(a){const h=!xi()||t==="fixed";i?h||(c=-a.offsetLeft,p=-a.offsetTop):(n=a.width,o=a.height,h&&(c=a.offsetLeft,p=a.offsetTop))}if(pu(s)<=0){const h=s.ownerDocument,d=h.body,f=getComputedStyle(d),y=h.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,E=Math.abs(s.clientWidth-d.clientWidth-y),w=getComputedStyle(s).scrollbarGutter==="stable both-edges"?E/2:E;w<=p3&&(n-=w)}return{width:n,height:o,x:c,y:p}}function f3(e,t){const u=qe(e,!0,t==="fixed"),i=u.top+e.clientTop,r=u.left+e.clientLeft,s=it(e),a=e.clientWidth*s.x,n=e.clientHeight*s.y,o=r*s.x,c=i*s.y;return{width:a,height:n,x:o,y:c}}function l0(e,t,u){let i;if(t==="viewport"||t==="layoutViewport")i=m3(e,u,t);else if(t==="document")i=h3(ye(e));else if(ce(t))i=f3(t,u);else{const r=n0(e);i={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return nu(i)}function v3(e,t){const u=t.get(e);if(u)return u;let i=At(e,[],!1).filter(n=>ce(n)&&ut(n)!=="body"),r=null;const s=de(e).position==="fixed";let a=s?Le(e):e;for(;ce(a)&&!Dt(a);){const n=de(a),o=du(a),c=r?r.position:s?"fixed":"";!o&&(c==="fixed"||c==="absolute"&&n.position==="static")?i=i.filter(l=>l!==a):r=n,a=Le(a)}return t.set(e,i),i}function g3(e){let{element:t,boundary:u,rootBoundary:i,strategy:r}=e;const a=[...u==="clippingAncestors"?cu(t)?[]:v3(t,this._c):[].concat(u),i],n=l0(t,a[0],r);let o=n.top,c=n.right,p=n.bottom,l=n.left;for(let h=1;h<a.length;h++){const d=l0(t,a[h],r);o=ge(d.top,o),c=De(d.right,c),p=De(d.bottom,p),l=ge(d.left,l)}return{width:c-l,height:p-o,x:l,y:o}}function b3(e){const{width:t,height:u}=a0(e);return{width:t,height:u}}function C3(e,t,u){const i=Ae(t),r=ye(t),s=u==="fixed",a=qe(e,!0,s,t);let n={scrollLeft:0,scrollTop:0};const o=be(0);if((i||!s)&&((ut(t)!=="body"||lu(r))&&(n=hu(t)),i)){const h=qe(t,!0,s,t);o.x=h.x+t.clientLeft,o.y=h.y+t.clientTop}!i&&r&&(o.x=pu(r));const c=r&&!i&&!s?o0(r,n):be(0),p=a.left+n.scrollLeft-o.x-c.x,l=a.top+n.scrollTop-o.y-c.y;return{x:p,y:l,width:a.width,height:a.height}}function Bi(e){return de(e).position==="static"}function c0(e,t){if(!Ae(e)||de(e).position==="fixed")return null;if(t)return t(e);let u=e.offsetParent;return ye(e)===u&&(u=u.ownerDocument.body),u}function d0(e,t){const u=G(e);if(cu(e))return u;if(!Ae(e)){let r=Le(e);for(;r&&!Dt(r);){if(ce(r)&&!Bi(r))return r;r=Le(r)}return u}let i=c0(e,t);for(;i&&r3(i)&&Bi(i);)i=c0(i,t);return i&&Dt(i)&&Bi(i)&&!du(i)?u:i||n3(e)||u}var y3=async function(e){const t=this.getOffsetParent||d0,u=this.getDimensions,i=await u(e.floating);return{reference:C3(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function w3(e){return de(e).direction==="rtl"}var mu={convertOffsetParentRelativeRectToViewportRelativeRect:c3,getDocumentElement:ye,getClippingRect:g3,getOffsetParent:d0,getElementRects:y3,getClientRects:d3,getDimensions:b3,getScale:it,isElement:ce,isRTL:w3};function h0(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function E3(e,t,u){let i=null,r;const s=ye(e);function a(){var p;clearTimeout(r),(p=i)==null||p.disconnect(),i=null}function n(p,l){p===void 0&&(p=!1),l===void 0&&(l=1),a();const h=e.getBoundingClientRect(),{left:d,top:f,width:y,height:E}=h;if(p||t(),!y||!E)return;const w=su(f),D=su(s.clientWidth-(d+y)),B=su(s.clientHeight-(f+E)),A=su(d),j={rootMargin:-w+"px "+-D+"px "+-B+"px "+-A+"px",threshold:ge(0,De(1,l))||1};let U=!0;function te(se){const I=se[0].intersectionRatio;if(!h0(h,e.getBoundingClientRect()))return n();if(I!==l){if(!U)return n();I?n(!1,I):r=setTimeout(()=>{n(!1,1e-7)},1e3)}U=!1}try{i=new IntersectionObserver(te,{...j,root:s.ownerDocument})}catch{i=new IntersectionObserver(te,j)}i.observe(e)}const o=G(e),c=()=>n(u);return o.addEventListener("resize",c),n(!0),()=>{o.removeEventListener("resize",c),a()}}function x3(e,t,u,i){i===void 0&&(i={});const{ancestorScroll:r=!0,ancestorResize:s=!0,elementResize:a=typeof ResizeObserver=="function",layoutShift:n=typeof IntersectionObserver=="function",animationFrame:o=!1}=i,c=Ai(e),p=r||s?[...c?At(c):[],...t?At(t):[]]:[];p.forEach(w=>{r&&w.addEventListener("scroll",u),s&&w.addEventListener("resize",u)});const l=c&&n?E3(c,u,s):null;let h=-1,d=null;a&&(d=new ResizeObserver(w=>{let[D]=w;D&&D.target===c&&d&&t&&(d.unobserve(t),cancelAnimationFrame(h),h=requestAnimationFrame(()=>{var B;(B=d)==null||B.observe(t)})),u()}),c&&!o&&d.observe(c),t&&d.observe(t));let f,y=o?qe(e):null;o&&E();function E(){const w=qe(e);y&&!h0(y,w)&&u(),y=w,f=requestAnimationFrame(E)}return u(),()=>{var w;p.forEach(D=>{r&&D.removeEventListener("scroll",u),s&&D.removeEventListener("resize",u)}),l?.(),(w=d)==null||w.disconnect(),d=null,o&&cancelAnimationFrame(f)}}var D3=t3,A3=u3,B3=Jp,p0=i3,_3=Qp,k3=(e,t,u)=>{const i=new Map,r=u??{},s={...mu,...r.platform,_c:i};return Xp(e,t,{...r,platform:s})};function F3(e){return $3(e)}function _i(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function $3(e){for(let t=e;t;t=_i(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=_i(e);t;t=_i(t)){if(!(t instanceof Element))continue;const u=getComputedStyle(t);if(u.display!=="contents"&&(u.position!=="static"||du(u)||t.tagName==="BODY"))return t}return null}function S3(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e.contextElement instanceof Element:!0)}var z=class extends W{constructor(){super(...arguments),this.localize=new je(this),this.active=!1,this.placement="top",this.strategy="absolute",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl){const e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),u=this.placement.includes("top")||this.placement.includes("bottom");let i=0,r=0,s=0,a=0,n=0,o=0,c=0,p=0;u?e.top<t.top?(i=e.left,r=e.bottom,s=e.right,a=e.bottom,n=t.left,o=t.top,c=t.right,p=t.top):(i=t.left,r=t.bottom,s=t.right,a=t.bottom,n=e.left,o=e.top,c=e.right,p=e.top):e.left<t.left?(i=e.right,r=e.top,s=t.left,a=t.top,n=e.right,o=e.bottom,c=t.left,p=t.bottom):(i=t.right,r=t.top,s=e.left,a=e.top,n=t.right,o=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${s}px`),this.style.setProperty("--hover-bridge-top-right-y",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${n}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||S3(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){!this.anchorEl||!this.active||(this.cleanup=x3(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl)return;const e=[D3({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(p0({apply:({rects:u})=>{const i=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=i?`${u.reference.width}px`:"",this.popup.style.height=r?`${u.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height=""),this.flip&&e.push(B3({boundary:this.flipBoundary,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(A3({boundary:this.shiftBoundary,padding:this.shiftPadding})),this.autoSize?e.push(p0({boundary:this.autoSizeBoundary,padding:this.autoSizePadding,apply:({availableWidth:u,availableHeight:i})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${i}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${u}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(_3({element:this.arrowEl,padding:this.arrowPadding}));const t=this.strategy==="absolute"?u=>mu.getOffsetParent(u,F3):mu.getOffsetParent;k3(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.strategy,platform:Jt(Re({},mu),{getOffsetParent:t})}).then(({x:u,y:i,middlewareData:r,placement:s})=>{const a=this.localize.dir()==="rtl",n={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${u}px`,top:`${i}px`}),this.arrow){const o=r.arrow.x,c=r.arrow.y;let p="",l="",h="",d="";if(this.arrowPlacement==="start"){const f=typeof o=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",l=a?f:"",d=a?"":f}else if(this.arrowPlacement==="end"){const f=typeof o=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";l=a?"":f,d=a?f:"",h=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(d=typeof o=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(d=typeof o=="number"?`${o}px`:"",p=typeof c=="number"?`${c}px`:"");Object.assign(this.arrowEl.style,{top:p,right:l,bottom:h,left:d,[n]:"calc(var(--arrow-size-diagonal) * -1)"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.emit("sl-reposition")}render(){return C`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${le({"popup-hover-bridge":!0,"popup-hover-bridge--visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        part="popup"
        class=${le({popup:!0,"popup--active":this.active,"popup--fixed":this.strategy==="fixed","popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?C`<div part="arrow" class="popup__arrow" role="presentation"></div>`:""}
      </div>
    `}};z.styles=[oe,Np],m([Q(".popup")],z.prototype,"popup",2),m([Q(".popup__arrow")],z.prototype,"arrowEl",2),m([v()],z.prototype,"anchor",2),m([v({type:Boolean,reflect:!0})],z.prototype,"active",2),m([v({reflect:!0})],z.prototype,"placement",2),m([v({reflect:!0})],z.prototype,"strategy",2),m([v({type:Number})],z.prototype,"distance",2),m([v({type:Number})],z.prototype,"skidding",2),m([v({type:Boolean})],z.prototype,"arrow",2),m([v({attribute:"arrow-placement"})],z.prototype,"arrowPlacement",2),m([v({attribute:"arrow-padding",type:Number})],z.prototype,"arrowPadding",2),m([v({type:Boolean})],z.prototype,"flip",2),m([v({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],z.prototype,"flipFallbackPlacements",2),m([v({attribute:"flip-fallback-strategy"})],z.prototype,"flipFallbackStrategy",2),m([v({type:Object})],z.prototype,"flipBoundary",2),m([v({attribute:"flip-padding",type:Number})],z.prototype,"flipPadding",2),m([v({type:Boolean})],z.prototype,"shift",2),m([v({type:Object})],z.prototype,"shiftBoundary",2),m([v({attribute:"shift-padding",type:Number})],z.prototype,"shiftPadding",2),m([v({attribute:"auto-size"})],z.prototype,"autoSize",2),m([v()],z.prototype,"sync",2),m([v({type:Object})],z.prototype,"autoSizeBoundary",2),m([v({attribute:"auto-size-padding",type:Number})],z.prototype,"autoSizePadding",2),m([v({attribute:"hover-bridge",type:Boolean})],z.prototype,"hoverBridge",2);var m0=new Map,P3=new WeakMap;function z3(e){return e??{keyframes:[],options:{duration:0}}}function f0(e,t){return t.toLowerCase()==="rtl"?{keyframes:e.rtlKeyframes||e.keyframes,options:e.options}:e}function v0(e,t){m0.set(e,z3(t))}function g0(e,t,u){const i=P3.get(e);if(i?.[t])return f0(i[t],u.dir);const r=m0.get(t);return r?f0(r,u.dir):{keyframes:[],options:{duration:0}}}function b0(e,t){return new Promise(u=>{function i(r){r.target===e&&(e.removeEventListener(t,i),u())}e.addEventListener(t,i)})}function C0(e,t,u){return new Promise(i=>{if(u?.duration===1/0)throw new Error("Promise-based animations must be finite.");const r=e.animate(t,Jt(Re({},u),{duration:O3()?0:u.duration}));r.addEventListener("cancel",i,{once:!0}),r.addEventListener("finish",i,{once:!0})})}function O3(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function y0(e){return Promise.all(e.getAnimations().map(t=>new Promise(u=>{t.cancel(),requestAnimationFrame(u)})))}var ki=class extends mt{constructor(e){if(super(e),this.it=x,e.type!==ne.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===x||e==null)return this._t=void 0,this.it=e;if(e===X)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;const t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};ki.directiveName="unsafeHTML",ki.resultType=1;var T3=pt(ki),k=class extends W{constructor(){super(...arguments),this.formControlController=new di(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new pi(this,"help-text","label"),this.localize=new je(this),this.typeToSelectString="",this.hasFocus=!1,this.displayLabel="",this.selectedOptions=[],this.valueHasChanged=!1,this.name="",this._value="",this.defaultValue="",this.size="medium",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.clearable=!1,this.open=!1,this.hoist=!1,this.filled=!1,this.pill=!1,this.label="",this.placement="bottom",this.helpText="",this.form="",this.required=!1,this.getTag=e=>C`
      <sl-tag
        part="tag"
        exportparts="
              base:tag__base,
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base
            "
        ?pill=${this.pill}
        size=${this.size}
        removable
        @sl-remove=${t=>this.handleTagRemove(t,e)}
      >
        ${e.getTextLabel()}
      </sl-tag>
    `,this.handleDocumentFocusIn=e=>{const t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{const t=e.target,u=t.closest(".select__clear")!==null,i=t.closest("sl-icon-button")!==null;if(!(u||i)){if(e.key==="Escape"&&this.open&&!this.closeWatcher&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){const r=this.getAllOptions(),s=r.indexOf(this.currentOption);let a=Math.max(0,s);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(a=s+1,a>r.length-1&&(a=0)):e.key==="ArrowUp"?(a=s-1,a<0&&(a=r.length-1)):e.key==="Home"?a=0:e.key==="End"&&(a=r.length-1),this.setCurrentOption(r[a])}if(e.key&&e.key.length===1||e.key==="Backspace"){const r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(const s of r)if(s.getTextLabel().toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(s);break}}}},this.handleDocumentMouseDown=e=>{const t=e.composedPath();this&&!t.includes(this)&&this.hide()}}get value(){return this._value}set value(e){this.multiple?e=Array.isArray(e)?e:e.split(" "):e=Array.isArray(e)?e.join(" "):e,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get validity(){return this.valueInput.validity}get validationMessage(){return this.valueInput.validationMessage}connectedCallback(){super.connectedCallback(),setTimeout(()=>{this.handleDefaultSlotChange()}),this.open=!1}addOpenListeners(){var e;document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn),"CloseWatcher"in window&&((e=this.closeWatcher)==null||e.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.displayInput.focus({preventScroll:!0}))})}removeOpenListeners(){var e;document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn),(e=this.closeWatcher)==null||e.destroy()}handleFocus(){this.hasFocus=!0,this.displayInput.setSelectionRange(0,0),this.emit("sl-focus")}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleLabelClick(){this.displayInput.focus()}handleComboboxMouseDown(e){const u=e.composedPath().some(i=>i instanceof Element&&i.tagName.toLowerCase()==="sl-icon-button");this.disabled||u||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.key!=="Tab"&&(e.stopPropagation(),this.handleDocumentKeyDown(e))}handleClearClick(e){e.stopPropagation(),this.valueHasChanged=!0,this.value!==""&&(this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){const u=e.target.closest("sl-option"),i=this.value;u&&!u.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(u):this.setSelectedOptions(u),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.value!==i&&this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){customElements.get("sl-option")||customElements.whenDefined("sl-option").then(()=>this.handleDefaultSlotChange());const e=this.getAllOptions(),t=this.valueHasChanged?this.value:this.defaultValue,u=Array.isArray(t)?t:[t],i=[];e.forEach(r=>i.push(r.value)),this.setSelectedOptions(e.filter(r=>u.includes(r.value)))}handleTagRemove(e,t){e.stopPropagation(),this.valueHasChanged=!0,this.disabled||(this.toggleOptionSelection(t,!1),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}))}getAllOptions(){return[...this.querySelectorAll("sl-option")]}getFirstOption(){return this.querySelector("sl-option")}setCurrentOption(e){this.getAllOptions().forEach(u=>{u.current=!1,u.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus())}setSelectedOptions(e){const t=this.getAllOptions(),u=Array.isArray(e)?e:[e];t.forEach(i=>i.selected=!1),u.length&&u.forEach(i=>i.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){var e,t,u;const i=this.getAllOptions();this.selectedOptions=i.filter(s=>s.selected);const r=this.valueHasChanged;if(this.multiple)this.value=this.selectedOptions.map(s=>s.value),this.placeholder&&this.value.length===0?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{const s=this.selectedOptions[0];this.value=(e=s?.value)!=null?e:"",this.displayLabel=(u=(t=s?.getTextLabel)==null?void 0:t.call(s))!=null?u:""}this.valueHasChanged=r,this.updateComplete.then(()=>{this.formControlController.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){const u=this.getTag(e,t);return C`<div @sl-remove=${i=>this.handleTagRemove(i,e)}>
          ${typeof u=="string"?T3(u):u}
        </div>`}else if(t===this.maxOptionsVisible)return C`<sl-tag size=${this.size}>+${this.selectedOptions.length-t}</sl-tag>`;return C``})}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleDisabledChange(){this.disabled&&(this.open=!1,this.handleOpenChange())}attributeChangedCallback(e,t,u){if(super.attributeChangedCallback(e,t,u),e==="value"){const i=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=i}}handleValueChange(){if(!this.valueHasChanged){const u=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=u}const e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value];this.setSelectedOptions(e.filter(u=>t.includes(u.value)))}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption()),this.emit("sl-show"),this.addOpenListeners(),await y0(this),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)});const{keyframes:e,options:t}=g0(this,"select.show",{dir:this.localize.dir()});await C0(this.popup.popup,e,t),this.currentOption&&Mp(this.currentOption,this.listbox,"vertical","auto"),this.emit("sl-after-show")}else{this.emit("sl-hide"),this.removeOpenListeners(),await y0(this);const{keyframes:e,options:t}=g0(this,"select.hide",{dir:this.localize.dir()});await C0(this.popup.popup,e,t),this.listbox.hidden=!0,this.popup.active=!1,this.emit("sl-after-hide")}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,b0(this,"sl-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,b0(this,"sl-after-hide")}checkValidity(){return this.valueInput.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.valueInput.reportValidity()}setCustomValidity(e){this.valueInput.setCustomValidity(e),this.formControlController.updateValidity()}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}render(){const e=this.hasSlotController.test("label"),t=this.hasSlotController.test("help-text"),u=this.label?!0:!!e,i=this.helpText?!0:!!t,r=this.clearable&&!this.disabled&&this.value.length>0,s=this.placeholder&&this.value&&this.value.length<=0;return C`
      <div
        part="form-control"
        class=${le({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":u,"form-control--has-help-text":i})}
      >
        <label
          id="label"
          part="form-control-label"
          class="form-control__label"
          aria-hidden=${u?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <sl-popup
            class=${le({select:!0,"select--standard":!0,"select--filled":this.filled,"select--pill":this.pill,"select--open":this.open,"select--disabled":this.disabled,"select--multiple":this.multiple,"select--focused":this.hasFocus,"select--placeholder-visible":s,"select--top":this.placement==="top","select--bottom":this.placement==="bottom","select--small":this.size==="small","select--medium":this.size==="medium","select--large":this.size==="large"})}
            placement=${this.placement}
            strategy=${this.hoist?"fixed":"absolute"}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="select__combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
            >
              <slot part="prefix" name="prefix" class="select__prefix"></slot>

              <input
                part="display-input"
                class="select__display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-controls="listbox"
                aria-expanded=${this.open?"true":"false"}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?"true":"false"}
                aria-describedby="help-text"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
                @blur=${this.handleBlur}
              />

              ${this.multiple?C`<div part="tags" class="select__tags">${this.tags}</div>`:""}

              <input
                class="select__value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(", "):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
                @invalid=${this.handleInvalid}
              />

              ${r?C`
                    <button
                      part="clear-button"
                      class="select__clear"
                      type="button"
                      aria-label=${this.localize.term("clearEntry")}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <sl-icon name="x-circle-fill" library="system"></sl-icon>
                      </slot>
                    </button>
                  `:""}

              <slot name="suffix" part="suffix" class="select__suffix"></slot>

              <slot name="expand-icon" part="expand-icon" class="select__expand-icon">
                <sl-icon library="system" name="chevron-down"></sl-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?"true":"false"}
              aria-multiselectable=${this.multiple?"true":"false"}
              aria-labelledby="label"
              part="listbox"
              class="select__listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
              @slotchange=${this.handleDefaultSlotChange}
            >
              <slot></slot>
            </div>
          </sl-popup>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${i?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};k.styles=[oe,Xl,jp],k.dependencies={"sl-icon":K,"sl-popup":z,"sl-tag":xe},m([Q(".select")],k.prototype,"popup",2),m([Q(".select__combobox")],k.prototype,"combobox",2),m([Q(".select__display-input")],k.prototype,"displayInput",2),m([Q(".select__value-input")],k.prototype,"valueInput",2),m([Q(".select__listbox")],k.prototype,"listbox",2),m([T()],k.prototype,"hasFocus",2),m([T()],k.prototype,"displayLabel",2),m([T()],k.prototype,"currentOption",2),m([T()],k.prototype,"selectedOptions",2),m([T()],k.prototype,"valueHasChanged",2),m([v()],k.prototype,"name",2),m([T()],k.prototype,"value",1),m([v({attribute:"value"})],k.prototype,"defaultValue",2),m([v({reflect:!0})],k.prototype,"size",2),m([v()],k.prototype,"placeholder",2),m([v({type:Boolean,reflect:!0})],k.prototype,"multiple",2),m([v({attribute:"max-options-visible",type:Number})],k.prototype,"maxOptionsVisible",2),m([v({type:Boolean,reflect:!0})],k.prototype,"disabled",2),m([v({type:Boolean})],k.prototype,"clearable",2),m([v({type:Boolean,reflect:!0})],k.prototype,"open",2),m([v({type:Boolean})],k.prototype,"hoist",2),m([v({type:Boolean,reflect:!0})],k.prototype,"filled",2),m([v({type:Boolean,reflect:!0})],k.prototype,"pill",2),m([v()],k.prototype,"label",2),m([v({reflect:!0})],k.prototype,"placement",2),m([v({attribute:"help-text"})],k.prototype,"helpText",2),m([v({reflect:!0})],k.prototype,"form",2),m([v({type:Boolean,reflect:!0})],k.prototype,"required",2),m([v()],k.prototype,"getTag",2),m([Y("disabled",{waitUntilFirstUpdate:!0})],k.prototype,"handleDisabledChange",1),m([Y(["defaultValue","value"],{waitUntilFirstUpdate:!0})],k.prototype,"handleValueChange",1),m([Y("open",{waitUntilFirstUpdate:!0})],k.prototype,"handleOpenChange",1),v0("select.show",{keyframes:[{opacity:0,scale:.9},{opacity:1,scale:1}],options:{duration:100,easing:"ease"}}),v0("select.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.9}],options:{duration:100,easing:"ease"}});var j3=L`
  :host {
    display: block;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  .option {
    position: relative;
    display: flex;
    align-items: center;
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-medium);
    font-weight: var(--sl-font-weight-normal);
    line-height: var(--sl-line-height-normal);
    letter-spacing: var(--sl-letter-spacing-normal);
    color: var(--sl-color-neutral-700);
    padding: var(--sl-spacing-x-small) var(--sl-spacing-medium) var(--sl-spacing-x-small) var(--sl-spacing-x-small);
    transition: var(--sl-transition-fast) fill;
    cursor: pointer;
  }

  .option--hover:not(.option--current):not(.option--disabled) {
    background-color: var(--sl-color-neutral-100);
    color: var(--sl-color-neutral-1000);
  }

  .option--current,
  .option--current.option--disabled {
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
    opacity: 1;
  }

  .option--disabled {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .option__label {
    flex: 1 1 auto;
    display: inline-block;
    line-height: var(--sl-line-height-dense);
  }

  .option .option__check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    visibility: hidden;
    padding-inline-end: var(--sl-spacing-2x-small);
  }

  .option--selected .option__check {
    visibility: visible;
  }

  .option__prefix,
  .option__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .option__prefix::slotted(*) {
    margin-inline-end: var(--sl-spacing-x-small);
  }

  .option__suffix::slotted(*) {
    margin-inline-start: var(--sl-spacing-x-small);
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) .option {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`,ee=class extends W{constructor(){super(...arguments),this.localize=new je(this),this.isInitialized=!1,this.current=!1,this.selected=!1,this.hasHover=!1,this.value="",this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false")}handleDefaultSlotChange(){this.isInitialized?customElements.whenDefined("sl-select").then(()=>{const e=this.closest("sl-select");e&&e.handleDefaultSlotChange()}):this.isInitialized=!0}handleMouseEnter(){this.hasHover=!0}handleMouseLeave(){this.hasHover=!1}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false")}handleSelectedChange(){this.setAttribute("aria-selected",this.selected?"true":"false")}handleValueChange(){typeof this.value!="string"&&(this.value=String(this.value)),this.value.includes(" ")&&(console.error("Option values cannot include a space. All spaces have been replaced with underscores.",this),this.value=this.value.replace(/ /g,"_"))}getTextLabel(){const e=this.childNodes;let t="";return[...e].forEach(u=>{u.nodeType===Node.ELEMENT_NODE&&(u.hasAttribute("slot")||(t+=u.textContent)),u.nodeType===Node.TEXT_NODE&&(t+=u.textContent)}),t.trim()}render(){return C`
      <div
        part="base"
        class=${le({option:!0,"option--current":this.current,"option--disabled":this.disabled,"option--selected":this.selected,"option--hover":this.hasHover})}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <sl-icon part="checked-icon" class="option__check" name="check" library="system" aria-hidden="true"></sl-icon>
        <slot part="prefix" name="prefix" class="option__prefix"></slot>
        <slot part="label" class="option__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot part="suffix" name="suffix" class="option__suffix"></slot>
      </div>
    `}};ee.styles=[oe,j3],ee.dependencies={"sl-icon":K},m([Q(".option__label")],ee.prototype,"defaultSlot",2),m([T()],ee.prototype,"current",2),m([T()],ee.prototype,"selected",2),m([T()],ee.prototype,"hasHover",2),m([v({reflect:!0})],ee.prototype,"value",2),m([v({type:Boolean,reflect:!0})],ee.prototype,"disabled",2),m([Y("disabled")],ee.prototype,"handleDisabledChange",1),m([Y("selected")],ee.prototype,"handleSelectedChange",1),m([Y("value")],ee.prototype,"handleValueChange",1);var re=class extends Error{constructor(e){super(e),this.code=e}},Fi=/\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[a-z][a-z0-9]*|[+*/^%()-])/iy,w0={sqrt:Math.sqrt,abs:Math.abs,inv:e=>x0(1,e),sin:(e,t)=>Si(Math.sin,e,t),cos:(e,t)=>Si(Math.cos,e,t),tan:(e,t)=>{const u=E0(e,t);if(Math.abs(Math.cos(u))<1e-15)throw new re("domain");return Si(Math.tan,e,t)},log:Math.log10,ln:Math.log,exp:Math.exp,pow10:e=>10**e},$i=256;function E0(e,t){return t==="deg"?e%360*(Math.PI/180):e}function Si(e,t,u){const i=e(E0(t,u));return u==="deg"&&t%90===0?Math.round(i):i}function Ve(e){if(Number.isNaN(e))throw new re("domain");if(!Number.isFinite(e))throw new re("range");return e}function x0(e,t){if(t===0)throw new re("division");return e/t}function R3(e){if(e.length>$i)throw new re("range");const t=[],u=e.trim();for(Fi.lastIndex=0;Fi.lastIndex<u.length;){const i=Fi.exec(u);if(!i)throw new re("syntax");t.push(i[1].toLowerCase())}return t}var M3=class{constructor(e,t){this.tokens=e,this.unit=t}index=0;parse(){const e=this.sum();if(this.index!==this.tokens.length)throw new re("syntax");return e}consume(e){return this.tokens[this.index]!==e?!1:(this.index+=1,!0)}sum(){let e=this.product();for(;;)if(this.consume("+"))e=Ve(e+this.product());else if(this.consume("-"))e=Ve(e-this.product());else return e}product(){let e=this.unary();for(;;)if(this.consume("*"))e=Ve(e*this.unary());else if(this.consume("/"))e=Ve(x0(e,this.unary()));else return e}unary(){if(this.consume("+"))return this.unary();if(this.consume("-"))return-this.unary();const e=this.percent();return this.consume("^")?Ve(e**this.unary()):e}percent(){let e=this.atom();for(;this.consume("%");)e/=100;return e}group(){const e=this.sum();if(!this.consume(")"))throw new re("syntax");return e}atom(){if(this.consume("("))return this.group();const e=this.tokens[this.index++];if(e==="pi")return Math.PI;if(e==="e")return Math.E;if(e&&/^[.\d]/.test(e))return Ve(Number(e));if(e&&Object.hasOwn(w0,e)&&this.consume("(")){const t=w0[e],u=this.group();if((e==="ln"||e==="log")&&u<=0)throw new re("domain");return Ve(t(u,this.unit))}throw new re("syntax")}};function N3(e,t="deg"){return new M3(R3(e),t).parse()}function D0(e){const t=Number(e.toPrecision(10)),u=Math.abs(t);if(u>=1e10||u>0&&u<1e-4){const[i,r]=e.toExponential(8).split("e");return`${Number(i)}e${r}`}return t.toString()}var fu={expression:""},Ie=/(?:[\d.%)]|pi|e)$/,A0=/(?:[)%]|pi|e)$/,B0=/^[+*/^-]$/,L3=/(?:\d+(?:\.\d*)?|\.\d+)$/;function _0(e){return(e.match(/\(/g)?.length??0)-(e.match(/\)/g)?.length??0)}function Pi(e){return e+")".repeat(Math.max(0,_0(e)))}function zi(e,t){if(!e)return fu;const u=Pi(e);try{return{expression:u,result:N3(u,t)}}catch(i){if(i instanceof re)return{expression:e,error:i.code};throw i}}function q3(e,t){if(Ie.test(e)||t==="-"&&e!=="-"&&!/[+*/^-]-$/.test(e))return e+t;const u=e.replace(/[+*/^-]+$/,"");return Ie.test(u)?u+t:e}function V3(e,t){if(t===")")return _0(e)>0&&Ie.test(e)?e+t:e;if(t==="."){if(A0.test(e))return e+"*0.";const r=e.match(L3)?.[0];return r?.includes(".")?e:e+(r?".":"0.")}const i=(t==="pi"||t==="e"||t==="("?Ie:A0).test(e)?"*":"";return e+i+t}function k0(e,t,u){const{expression:i}=e,r=e.result?.toString();if(t==="clear")return fu;if(t==="backspace")return{expression:i.replace(/(?:[a-z][a-z0-9]*\(|pi|.)$/,"")};if(t==="=")return r===void 0?zi(i,u):e;if(t==="square"){const c=r??i;return Ie.test(c)?zi(`(${Pi(c)})^2`,u):e}if(t.endsWith("(")&&t!=="("){const c=t.slice(0,-1);return r!==void 0||Ie.test(i)?zi(`${c}(${Pi(r??i)})`,u):i.length+t.length<=$i?{expression:i+t}:e}const s=B0.test(t)||t==="%",a=r===void 0?i:s?r:"",n=t==="^"&&r?.startsWith("-")?`(${a})`:a,o=B0.test(t)?q3(n,t):t==="%"?Ie.test(n)?n+t:n:V3(n,t);return o.length<=$i?{expression:o}:e}function vu(e){return C`<sl-tag slot="label" class="heading-tag" size="small" variant="neutral">${e}</sl-tag>`}var I3=L`
	:host {
		--sl-input-height-small: 1.5rem;
		--sl-input-font-size-small: .75rem;
		--sl-button-font-size-small: .75rem;
		--sl-input-border-color: var(--applet-border);
		--sl-input-label-color: var(--sl-color-neutral-700, #405163);
		--sl-input-label-font-size-small: .75rem;
	}
	:is(sl-input, sl-select, sl-textarea) {
		min-inline-size: 0;
		inline-size: 100%;
		--sl-input-spacing-small: var(--sl-spacing-x-small);
	}
	@media (pointer: coarse) {
		:host { --sl-input-height-small: 1.875rem; }
	}
	sl-button[size="small"]::part(label) { padding-inline: var(--applet-button-padding, .45rem); }
	sl-icon-button[size="small"] { font-size: .75rem; }
	sl-icon-button[size="small"]::part(base) { padding: 2px; }
	sl-select::part(display-input) { text-overflow: ellipsis; }
	.heading-tag { max-inline-size: 100%; }
	.heading-tag::part(base) {
		block-size: auto;
		min-block-size: 1.1rem;
		padding: 1px 4px;
		font-size: .7rem;
		line-height: 1.15;
		white-space: normal;
		overflow-wrap: anywhere;
	}
	sl-badge[size="small"]::part(base) {
		padding: .1em .45em;
		font-size: .65rem;
		line-height: 1.1;
	}
`,gu={length:[["mm",.001],["cm",.01],["m",1],["km",1e3],["in",.0254],["ft",.3048],["mi",1609.344],["pm",1e-12],["\xC5",1e-10]],area:[["mm\xB2",1e-6],["cm\xB2",1e-4],["m\xB2",1],["ha",1e4],["km\xB2",1e6]],volume:[["\xB5L",1e-6],["mL",.001],["L",1],["cm\xB3",.001],["m\xB3",1e3]],mass:[["mg",1e-6],["g",.001],["kg",1],["t",1e3],["lb",.45359237]],time:[["ms",.001],["s",1],["min",60],["h",3600],["d",86400]],temperature:[["\xB0C",1,-273.15],["K",1],["\xB0F",5/9,-459.67]]},U3=Object.keys(gu);function F0(e){return gu[e].map(([t])=>t)}function H3(e,t,u,i){const r=e.trim().replace(",",".");if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(r))return;const s=gu[t].find(([d])=>d===u),a=gu[t].find(([d])=>d===i);if(!s||!a)return;const n=Number(r),[,o,c=0]=s,[,p,l=0]=a,h=u===i?n:(n-c)*o/p+l;return Number.isFinite(h)?h:void 0}var W3=L`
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
`,Oi={"en-US":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},"en-GB":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},"en-CA":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},"en-AU":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},"en-IN":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},fr:{calculator:"Calculatrice",level:"Niveau de la calculatrice",basic:"Basique",extended:"\xC9tendu",scientific:"Scientifique",clear:"Tout effacer",backspace:"Supprimer le dernier caract\xE8re",equals:"Calculer",percent:"Pourcentage",divide:"Diviser",multiply:"Multiplier",minus:"Moins",plus:"Plus",decimal:"S\xE9parateur d\xE9cimal",open:"Parenth\xE8se ouvrante",close:"Parenth\xE8se fermante",square:"Carr\xE9",root:"Racine carr\xE9e",power:"Puissance",reciprocal:"Inverse",absolute:"Valeur absolue",ten:"Puissance de dix",degrees:"Degr\xE9s. Passer aux radians",radians:"Radians. Passer aux degr\xE9s",syntax:"V\xE9rifier l\u2019expression",division:"Division par z\xE9ro",domain:"Non d\xE9fini",range:"Nombre hors de la plage prise en charge",converter:"Convertisseur d\u2019unit\xE9s",quantity:"Grandeur",length:"Longueur",area:"Aire",volume:"Volume",mass:"Masse",time:"Temps",temperature:"Temp\xE9rature",value:"Valeur",from:"De",to:"Vers",swap:"Inverser les unit\xE9s",useResult:"Utiliser dans la calculatrice",mode:"Mode",convert:"Convertir"},es:{calculator:"Calculadora",level:"Nivel de calculadora",basic:"B\xE1sico",extended:"Ampliado",scientific:"Cient\xEDfico",clear:"Borrar todo",backspace:"Borrar el \xFAltimo car\xE1cter",equals:"Calcular",percent:"Porcentaje",divide:"Dividir",multiply:"Multiplicar",minus:"Menos",plus:"M\xE1s",decimal:"Separador decimal",open:"Par\xE9ntesis de apertura",close:"Par\xE9ntesis de cierre",square:"Cuadrado",root:"Ra\xEDz cuadrada",power:"Potencia",reciprocal:"Rec\xEDproco",absolute:"Valor absoluto",ten:"Potencia de diez",degrees:"Grados. Cambiar a radianes",radians:"Radianes. Cambiar a grados",syntax:"Comprobar la expresi\xF3n",division:"Divisi\xF3n por cero",domain:"No definido",range:"N\xFAmero fuera del intervalo admitido",converter:"Conversor de unidades",quantity:"Magnitud",length:"Longitud",area:"\xC1rea",volume:"Volumen",mass:"Masa",time:"Tiempo",temperature:"Temperatura",value:"Valor",from:"De",to:"A",swap:"Intercambiar unidades",useResult:"Usar en la calculadora",mode:"Modo",convert:"Convertir"},"de-DE":{calculator:"Taschenrechner",level:"Rechnerstufe",basic:"Einfach",extended:"Erweitert",scientific:"Wissenschaftlich",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Dividieren",multiply:"Multiplizieren",minus:"Minus",plus:"Plus",decimal:"Dezimaltrennzeichen",open:"Klammer \xF6ffnen",close:"Klammer schlie\xDFen",square:"Quadrat",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Absolutwert",ten:"Zehnerpotenz",degrees:"Grad. Zu Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Ausdruck pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des unterst\xFCtzten Bereichs",converter:"Einheitenumrechner",quantity:"Gr\xF6\xDFe",length:"L\xE4nge",area:"Fl\xE4che",volume:"Volumen",mass:"Masse",time:"Zeit",temperature:"Temperatur",value:"Wert",from:"Von",to:"Nach",swap:"Einheiten tauschen",useResult:"Im Taschenrechner verwenden",mode:"Modus",convert:"Umrechnen"},"de-AT":{calculator:"Taschenrechner",level:"Rechnerstufe",basic:"Einfach",extended:"Erweitert",scientific:"Wissenschaftlich",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Dividieren",multiply:"Multiplizieren",minus:"Minus",plus:"Plus",decimal:"Dezimaltrennzeichen",open:"Klammer \xF6ffnen",close:"Klammer schlie\xDFen",square:"Quadrat",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Absolutwert",ten:"Zehnerpotenz",degrees:"Grad. Zu Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Ausdruck pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des unterst\xFCtzten Bereichs",converter:"Einheitenumrechner",quantity:"Gr\xF6\xDFe",length:"L\xE4nge",area:"Fl\xE4che",volume:"Volumen",mass:"Masse",time:"Zeit",temperature:"Temperatur",value:"Wert",from:"Von",to:"Nach",swap:"Einheiten tauschen",useResult:"Im Taschenrechner verwenden",mode:"Modus",convert:"Umrechnen"},"de-CH":{calculator:"Rechner",level:"Rechnerstufe",basic:"Einfach",extended:"Erweitert",scientific:"Wissenschaftlich",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Dividieren",multiply:"Multiplizieren",minus:"Minus",plus:"Plus",decimal:"Dezimaltrennzeichen",open:"Klammer \xF6ffnen",close:"Klammer schlie\xDFen",square:"Quadrat",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Absolutwert",ten:"Zehnerpotenz",degrees:"Grad. Zu Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Ausdruck pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des unterst\xFCtzten Bereichs",converter:"Einheitenumrechner",quantity:"Gr\xF6\xDFe",length:"L\xE4nge",area:"Fl\xE4che",volume:"Volumen",mass:"Masse",time:"Zeit",temperature:"Temperatur",value:"Wert",from:"Von",to:"Nach",swap:"Einheiten tauschen",useResult:"Im Taschenrechner verwenden",mode:"Modus",convert:"Umrechnen"},"pt-PT":{calculator:"Calculadora",level:"N\xEDvel da calculadora",basic:"B\xE1sico",extended:"Expandido",scientific:"Cient\xEDfico",clear:"Limpar tudo",backspace:"Apagar o \xFAltimo car\xE1cter",equals:"Calcular",percent:"Percentagem",divide:"Dividir",multiply:"Multiplicar",minus:"Menos",plus:"Mais",decimal:"Separador decimal",open:"Par\xEAntese de abertura",close:"Par\xEAntese de fecho",square:"Quadrado",root:"Raiz quadrada",power:"Pot\xEAncia",reciprocal:"Rec\xEDproco",absolute:"Valor absoluto",ten:"Pot\xEAncia de dez",degrees:"Graus. Mudar para radianos",radians:"Radianos. Mudar para graus",syntax:"Verificar a express\xE3o",division:"Divis\xE3o por zero",domain:"Indefinido",range:"N\xFAmero fora do intervalo suportado",converter:"Conversor de unidades",quantity:"Grandeza",length:"Comprimento",area:"\xC1rea",volume:"Volume",mass:"Massa",time:"Tempo",temperature:"Temperatura",value:"Valor",from:"De",to:"Para",swap:"Trocar unidades",useResult:"Usar na calculadora",mode:"Modo",convert:"Converter"},"pt-BR":{calculator:"Calculadora",level:"N\xEDvel da calculadora",basic:"B\xE1sico",extended:"Expandido",scientific:"Cient\xEDfico",clear:"Limpar tudo",backspace:"Apagar o \xFAltimo caractere",equals:"Calcular",percent:"Porcentagem",divide:"Dividir",multiply:"Multiplicar",minus:"Menos",plus:"Mais",decimal:"Separador decimal",open:"Par\xEAntese de abertura",close:"Par\xEAntese de fechamento",square:"Quadrado",root:"Raiz quadrada",power:"Pot\xEAncia",reciprocal:"Inverso",absolute:"Valor absoluto",ten:"Pot\xEAncia de dez",degrees:"Graus. Mudar para radianos",radians:"Radianos. Mudar para graus",syntax:"Verificar a express\xE3o",division:"Divis\xE3o por zero",domain:"Indefinido",range:"N\xFAmero fora do intervalo aceito",converter:"Conversor de unidades",quantity:"Grandeza",length:"Comprimento",area:"\xC1rea",volume:"Volume",mass:"Massa",time:"Tempo",temperature:"Temperatura",value:"Valor",from:"De",to:"Para",swap:"Trocar unidades",useResult:"Usar na calculadora",mode:"Modo",convert:"Converter"},ru:{calculator:"\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440",level:"\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0430",basic:"\u0411\u0430\u0437\u043E\u0432\u044B\u0439",extended:"\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u043D\u044B\u0439",scientific:"\u041D\u0430\u0443\u0447\u043D\u044B\u0439",clear:"\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0441\u0451",backspace:"\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0441\u0438\u043C\u0432\u043E\u043B",equals:"\u0412\u044B\u0447\u0438\u0441\u043B\u0438\u0442\u044C",percent:"\u041F\u0440\u043E\u0446\u0435\u043D\u0442",divide:"\u0414\u0435\u043B\u0435\u043D\u0438\u0435",multiply:"\u0423\u043C\u043D\u043E\u0436\u0435\u043D\u0438\u0435",minus:"\u041C\u0438\u043D\u0443\u0441",plus:"\u041F\u043B\u044E\u0441",decimal:"\u0414\u0435\u0441\u044F\u0442\u0438\u0447\u043D\u044B\u0439 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u044C",open:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043A\u043E\u0431\u043A\u0443",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0441\u043A\u043E\u0431\u043A\u0443",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u044B\u0439 \u043A\u043E\u0440\u0435\u043D\u044C",power:"\u0421\u0442\u0435\u043F\u0435\u043D\u044C",reciprocal:"\u041E\u0431\u0440\u0430\u0442\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E",absolute:"\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",ten:"\u0421\u0442\u0435\u043F\u0435\u043D\u044C \u0434\u0435\u0441\u044F\u0442\u0438",degrees:"\u0413\u0440\u0430\u0434\u0443\u0441\u044B. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043D\u0430 \u0440\u0430\u0434\u0438\u0430\u043D\u044B",radians:"\u0420\u0430\u0434\u0438\u0430\u043D\u044B. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043D\u0430 \u0433\u0440\u0430\u0434\u0443\u0441\u044B",syntax:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435",division:"\u0414\u0435\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 \u043D\u043E\u043B\u044C",domain:"\u041D\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043E",range:"\u0427\u0438\u0441\u043B\u043E \u0432\u043D\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0433\u043E \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430",converter:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442\u0435\u0440 \u0435\u0434\u0438\u043D\u0438\u0446",quantity:"\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u043B\u0438\u043D\u0430",area:"\u041F\u043B\u043E\u0449\u0430\u0434\u044C",volume:"\u041E\u0431\u044A\u0451\u043C",mass:"\u041C\u0430\u0441\u0441\u0430",time:"\u0412\u0440\u0435\u043C\u044F",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435",from:"\u0418\u0437",to:"\u0412",swap:"\u041F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0435\u0434\u0438\u043D\u0438\u0446\u044B",useResult:"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0432 \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0435",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u044C"},it:{calculator:"Calcolatrice",level:"Livello calcolatrice",basic:"Base",extended:"Estesa",scientific:"Scientifica",clear:"Cancella tutto",backspace:"Elimina ultimo carattere",equals:"Calcola",percent:"Percentuale",divide:"Dividi",multiply:"Moltiplica",minus:"Meno",plus:"Pi\xF9",decimal:"Separatore decimale",open:"Parentesi aperta",close:"Parentesi chiusa",square:"Quadrato",root:"Radice quadrata",power:"Potenza",reciprocal:"Reciproco",absolute:"Valore assoluto",ten:"Potenza di dieci",degrees:"Gradi. Passa ai radianti",radians:"Radianti. Passa ai gradi",syntax:"Controlla l\u2019espressione",division:"Divisione per zero",domain:"Non definito",range:"Numero fuori dall\u2019intervallo supportato",converter:"Convertitore di unit\xE0",quantity:"Grandezza",length:"Lunghezza",area:"Area",volume:"Volume",mass:"Massa",time:"Tempo",temperature:"Temperatura",value:"Valore",from:"Da",to:"A",swap:"Scambia unit\xE0",useResult:"Usa nella calcolatrice",mode:"Modalit\xE0",convert:"Converti"},pl:{calculator:"Kalkulator",level:"Poziom kalkulatora",basic:"Podstawowy",extended:"Rozszerzony",scientific:"Naukowy",clear:"Wyczy\u015B\u0107 wszystko",backspace:"Usu\u0144 ostatni znak",equals:"Oblicz",percent:"Procent",divide:"Dzielenie",multiply:"Mno\u017Cenie",minus:"Minus",plus:"Plus",decimal:"Separator dziesi\u0119tny",open:"Otw\xF3rz nawias",close:"Zamknij nawias",square:"Kwadrat",root:"Pierwiastek kwadratowy",power:"Pot\u0119ga",reciprocal:"Odwrotno\u015B\u0107",absolute:"Warto\u015B\u0107 bezwzgl\u0119dna",ten:"Pot\u0119ga dziesi\u0119ciu",degrees:"Stopnie. Prze\u0142\u0105cz na radiany",radians:"Radiany. Prze\u0142\u0105cz na stopnie",syntax:"Sprawd\u017A wyra\u017Cenie",division:"Dzielenie przez zero",domain:"Nieokre\u015Blone",range:"Liczba poza obs\u0142ugiwanym zakresem",converter:"Przelicznik jednostek",quantity:"Wielko\u015B\u0107",length:"D\u0142ugo\u015B\u0107",area:"Pole",volume:"Obj\u0119to\u015B\u0107",mass:"Masa",time:"Czas",temperature:"Temperatura",value:"Warto\u015B\u0107",from:"Z",to:"Na",swap:"Zamie\u0144 jednostki",useResult:"U\u017Cyj w kalkulatorze",mode:"Tryb",convert:"Przelicz"},"zh-Hans":{calculator:"\u8BA1\u7B97\u5668",level:"\u8BA1\u7B97\u5668\u7EA7\u522B",basic:"\u57FA\u7840",extended:"\u6269\u5C55",scientific:"\u79D1\u5B66",clear:"\u5168\u90E8\u6E05\u9664",backspace:"\u5220\u9664\u6700\u540E\u4E00\u4E2A\u5B57\u7B26",equals:"\u8BA1\u7B97",percent:"\u767E\u5206\u6BD4",divide:"\u9664",multiply:"\u4E58",minus:"\u51CF",plus:"\u52A0",decimal:"\u5C0F\u6570\u5206\u9694\u7B26",open:"\u5DE6\u62EC\u53F7",close:"\u53F3\u62EC\u53F7",square:"\u5E73\u65B9",root:"\u5E73\u65B9\u6839",power:"\u4E58\u65B9",reciprocal:"\u5012\u6570",absolute:"\u7EDD\u5BF9\u503C",ten:"\u5341\u7684\u5E42",degrees:"\u89D2\u5EA6\u3002\u5207\u6362\u4E3A\u5F27\u5EA6",radians:"\u5F27\u5EA6\u3002\u5207\u6362\u4E3A\u89D2\u5EA6",syntax:"\u68C0\u67E5\u8868\u8FBE\u5F0F",division:"\u9664\u4EE5\u96F6",domain:"\u672A\u5B9A\u4E49",range:"\u6570\u5B57\u8D85\u51FA\u652F\u6301\u8303\u56F4",converter:"\u5355\u4F4D\u6362\u7B97\u5668",quantity:"\u91CF",length:"\u957F\u5EA6",area:"\u9762\u79EF",volume:"\u4F53\u79EF",mass:"\u8D28\u91CF",time:"\u65F6\u95F4",temperature:"\u6E29\u5EA6",value:"\u6570\u503C",from:"\u4ECE",to:"\u5230",swap:"\u4EA4\u6362\u5355\u4F4D",useResult:"\u7528\u4E8E\u8BA1\u7B97\u5668",mode:"\u6A21\u5F0F",convert:"\u6362\u7B97"},"zh-Hant":{calculator:"\u8A08\u7B97\u6A5F",level:"\u8A08\u7B97\u6A5F\u7D1A\u5225",basic:"\u57FA\u790E",extended:"\u64F4\u5145",scientific:"\u79D1\u5B78",clear:"\u5168\u90E8\u6E05\u9664",backspace:"\u522A\u9664\u6700\u5F8C\u4E00\u500B\u5B57\u5143",equals:"\u8A08\u7B97",percent:"\u767E\u5206\u6BD4",divide:"\u9664",multiply:"\u4E58",minus:"\u6E1B",plus:"\u52A0",decimal:"\u5C0F\u6578\u5206\u9694\u7B26",open:"\u5DE6\u62EC\u865F",close:"\u53F3\u62EC\u865F",square:"\u5E73\u65B9",root:"\u5E73\u65B9\u6839",power:"\u4E58\u65B9",reciprocal:"\u5012\u6578",absolute:"\u7D55\u5C0D\u503C",ten:"\u5341\u7684\u6B21\u65B9",degrees:"\u89D2\u5EA6\u3002\u5207\u63DB\u70BA\u5F27\u5EA6",radians:"\u5F27\u5EA6\u3002\u5207\u63DB\u70BA\u89D2\u5EA6",syntax:"\u6AA2\u67E5\u7B97\u5F0F",division:"\u9664\u4EE5\u96F6",domain:"\u672A\u5B9A\u7FA9",range:"\u6578\u5B57\u8D85\u51FA\u652F\u63F4\u7BC4\u570D",converter:"\u55AE\u4F4D\u63DB\u7B97\u5668",quantity:"\u91CF",length:"\u9577\u5EA6",area:"\u9762\u7A4D",volume:"\u9AD4\u7A4D",mass:"\u8CEA\u91CF",time:"\u6642\u9593",temperature:"\u6EAB\u5EA6",value:"\u6578\u503C",from:"\u5F9E",to:"\u5230",swap:"\u4EA4\u63DB\u55AE\u4F4D",useResult:"\u7528\u65BC\u8A08\u7B97\u6A5F",mode:"\u6A21\u5F0F",convert:"\u63DB\u7B97"},hi:{calculator:"\u0915\u0948\u0932\u0915\u0941\u0932\u0947\u091F\u0930",level:"\u0915\u0948\u0932\u0915\u0941\u0932\u0947\u091F\u0930 \u0938\u094D\u0924\u0930",basic:"\u092C\u0941\u0928\u093F\u092F\u093E\u0926\u0940",extended:"\u0935\u093F\u0938\u094D\u0924\u093E\u0930\u093F\u0924",scientific:"\u0935\u0948\u091C\u094D\u091E\u093E\u0928\u093F\u0915",clear:"\u0938\u092C \u0938\u093E\u092B\u093C \u0915\u0930\u0947\u0902",backspace:"\u0906\u0916\u093C\u093F\u0930\u0940 \u0905\u0915\u094D\u0937\u0930 \u092E\u093F\u091F\u093E\u090F\u0901",equals:"\u0917\u0923\u0928\u093E \u0915\u0930\u0947\u0902",percent:"\u092A\u094D\u0930\u0924\u093F\u0936\u0924",divide:"\u092D\u093E\u0917",multiply:"\u0917\u0941\u0923\u093E",minus:"\u0918\u091F\u093E\u0935",plus:"\u091C\u094B\u0921\u093C",decimal:"\u0926\u0936\u092E\u0932\u0935 \u0935\u093F\u092D\u093E\u091C\u0915",open:"\u0916\u0941\u0932\u093E \u0915\u094B\u0937\u094D\u0920\u0915",close:"\u092C\u0902\u0926 \u0915\u094B\u0937\u094D\u0920\u0915",square:"\u0935\u0930\u094D\u0917",root:"\u0935\u0930\u094D\u0917\u092E\u0942\u0932",power:"\u0918\u093E\u0924",reciprocal:"\u0935\u094D\u092F\u0941\u0924\u094D\u0915\u094D\u0930\u092E",absolute:"\u0928\u093F\u0930\u092A\u0947\u0915\u094D\u0937 \u092E\u093E\u0928",ten:"10 \u0915\u0940 \u0918\u093E\u0924",degrees:"\u0921\u093F\u0917\u094D\u0930\u0940\u0964 \u0930\u0947\u0921\u093F\u092F\u0928 \u092A\u0930 \u0938\u094D\u0935\u093F\u091A \u0915\u0930\u0947\u0902",radians:"\u0930\u0947\u0921\u093F\u092F\u0928\u0964 \u0921\u093F\u0917\u094D\u0930\u0940 \u092A\u0930 \u0938\u094D\u0935\u093F\u091A \u0915\u0930\u0947\u0902",syntax:"\u0935\u094D\u092F\u0902\u091C\u0915 \u091C\u093E\u0901\u091A\u0947\u0902",division:"\u0936\u0942\u0928\u094D\u092F \u0938\u0947 \u092D\u093E\u0917",domain:"\u0905\u092A\u0930\u093F\u092D\u093E\u0937\u093F\u0924",range:"\u0938\u0902\u0916\u094D\u092F\u093E \u0938\u092E\u0930\u094D\u0925\u093F\u0924 \u0938\u0940\u092E\u093E \u0938\u0947 \u092C\u093E\u0939\u0930 \u0939\u0948",converter:"\u0907\u0915\u093E\u0908 \u092A\u0930\u093F\u0935\u0930\u094D\u0924\u0915",quantity:"\u0930\u093E\u0936\u093F",length:"\u0932\u0902\u092C\u093E\u0908",area:"\u0915\u094D\u0937\u0947\u0924\u094D\u0930\u092B\u0932",volume:"\u0906\u092F\u0924\u0928",mass:"\u0926\u094D\u0930\u0935\u094D\u092F\u092E\u093E\u0928",time:"\u0938\u092E\u092F",temperature:"\u0924\u093E\u092A\u092E\u093E\u0928",value:"\u092E\u093E\u0928",from:"\u0938\u0947",to:"\u0924\u0915",swap:"\u0907\u0915\u093E\u0907\u092F\u093E\u0901 \u092C\u0926\u0932\u0947\u0902",useResult:"\u0915\u0948\u0932\u0915\u0941\u0932\u0947\u091F\u0930 \u092E\u0947\u0902 \u0909\u092A\u092F\u094B\u0917 \u0915\u0930\u0947\u0902",mode:"\u092E\u094B\u0921",convert:"\u0930\u0942\u092A\u093E\u0902\u0924\u0930\u093F\u0924 \u0915\u0930\u0947\u0902"},ar:{calculator:"\u0627\u0644\u0622\u0644\u0629 \u0627\u0644\u062D\u0627\u0633\u0628\u0629",level:"\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0622\u0644\u0629 \u0627\u0644\u062D\u0627\u0633\u0628\u0629",basic:"\u0623\u0633\u0627\u0633\u064A",extended:"\u0645\u0648\u0633\u0639",scientific:"\u0639\u0644\u0645\u064A",clear:"\u0645\u0633\u062D \u0627\u0644\u0643\u0644",backspace:"\u062D\u0630\u0641 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0623\u062E\u064A\u0631",equals:"\u0627\u062D\u0633\u0628",percent:"\u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0626\u0648\u064A\u0629",divide:"\u0642\u0633\u0645\u0629",multiply:"\u0636\u0631\u0628",minus:"\u0637\u0631\u062D",plus:"\u062C\u0645\u0639",decimal:"\u0627\u0644\u0641\u0627\u0635\u0644 \u0627\u0644\u0639\u0634\u0631\u064A",open:"\u0642\u0648\u0633 \u0641\u062A\u062D",close:"\u0642\u0648\u0633 \u0625\u063A\u0644\u0627\u0642",square:"\u062A\u0631\u0628\u064A\u0639",root:"\u0627\u0644\u062C\u0630\u0631 \u0627\u0644\u062A\u0631\u0628\u064A\u0639\u064A",power:"\u0623\u0633",reciprocal:"\u0645\u0642\u0644\u0648\u0628",absolute:"\u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u0637\u0644\u0642\u0629",ten:"\u0642\u0648\u0629 \u0627\u0644\u0639\u062F\u062F \u0639\u0634\u0631\u0629",degrees:"\u062F\u0631\u062C\u0627\u062A. \u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0631\u0627\u062F\u064A\u0627\u0646",radians:"\u0631\u0627\u062F\u064A\u0627\u0646. \u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u062F\u0631\u062C\u0627\u062A",syntax:"\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u0639\u0628\u064A\u0631",division:"\u0627\u0644\u0642\u0633\u0645\u0629 \u0639\u0644\u0649 \u0635\u0641\u0631",domain:"\u063A\u064A\u0631 \u0645\u0639\u0631\u0651\u0641",range:"\u0627\u0644\u0639\u062F\u062F \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u062F\u0639\u0648\u0645",converter:"\u0645\u062D\u0648\u0644 \u0627\u0644\u0648\u062D\u062F\u0627\u062A",quantity:"\u0627\u0644\u0643\u0645\u064A\u0629",length:"\u0627\u0644\u0637\u0648\u0644",area:"\u0627\u0644\u0645\u0633\u0627\u062D\u0629",volume:"\u0627\u0644\u062D\u062C\u0645",mass:"\u0627\u0644\u0643\u062A\u0644\u0629",time:"\u0627\u0644\u0648\u0642\u062A",temperature:"\u062F\u0631\u062C\u0629 \u0627\u0644\u062D\u0631\u0627\u0631\u0629",value:"\u0627\u0644\u0642\u064A\u0645\u0629",from:"\u0645\u0646",to:"\u0625\u0644\u0649",swap:"\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0648\u062D\u062F\u0627\u062A",useResult:"\u0627\u0633\u062A\u062E\u062F\u0645 \u0641\u064A \u0627\u0644\u0622\u0644\u0629 \u0627\u0644\u062D\u0627\u0633\u0628\u0629",mode:"\u0627\u0644\u0648\u0636\u0639",convert:"\u062A\u062D\u0648\u064A\u0644"},bn:{calculator:"\u0995\u09CD\u09AF\u09BE\u09B2\u0995\u09C1\u09B2\u09C7\u099F\u09B0",level:"\u0995\u09CD\u09AF\u09BE\u09B2\u0995\u09C1\u09B2\u09C7\u099F\u09B0\u09C7\u09B0 \u09B8\u09CD\u09A4\u09B0",basic:"\u09AA\u09CD\u09B0\u09BE\u09A5\u09AE\u09BF\u0995",extended:"\u09AC\u09B0\u09CD\u09A7\u09BF\u09A4",scientific:"\u09AC\u09C8\u099C\u09CD\u099E\u09BE\u09A8\u09BF\u0995",clear:"\u09B8\u09AC \u09AE\u09C1\u099B\u09C1\u09A8",backspace:"\u09B6\u09C7\u09B7 \u0985\u0995\u09CD\u09B7\u09B0 \u09AE\u09C1\u099B\u09C1\u09A8",equals:"\u09B9\u09BF\u09B8\u09BE\u09AC \u0995\u09B0\u09C1\u09A8",percent:"\u09B6\u09A4\u0995\u09B0\u09BE",divide:"\u09AD\u09BE\u0997",multiply:"\u0997\u09C1\u09A3",minus:"\u09AC\u09BF\u09AF\u09BC\u09CB\u0997",plus:"\u09AF\u09CB\u0997",decimal:"\u09A6\u09B6\u09AE\u09BF\u0995 \u09AC\u09BF\u09AD\u09BE\u099C\u0995",open:"\u0996\u09CB\u09B2\u09BE \u09AC\u09A8\u09CD\u09A7\u09A8\u09C0",close:"\u09AC\u09A8\u09CD\u09A7 \u09AC\u09A8\u09CD\u09A7\u09A8\u09C0",square:"\u09AC\u09B0\u09CD\u0997",root:"\u09AC\u09B0\u09CD\u0997\u09AE\u09C2\u09B2",power:"\u0998\u09BE\u09A4",reciprocal:"\u09AC\u09CD\u09AF\u09B8\u09CD\u09A4\u0995",absolute:"\u09AA\u09B0\u09AE \u09AE\u09BE\u09A8",ten:"\u09A6\u09B6\u09C7\u09B0 \u0998\u09BE\u09A4",degrees:"\u09A1\u09BF\u0997\u09CD\u09B0\u09BF\u0964 \u09B0\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09A8\u09C7 \u09AC\u09A6\u09B2\u09BE\u09A8",radians:"\u09B0\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09A8\u0964 \u09A1\u09BF\u0997\u09CD\u09B0\u09BF\u09A4\u09C7 \u09AC\u09A6\u09B2\u09BE\u09A8",syntax:"\u09B0\u09BE\u09B6\u09BF\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09C1\u09A8",division:"\u09B6\u09C2\u09A8\u09CD\u09AF \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AD\u09BE\u0997",domain:"\u09B8\u0982\u099C\u09CD\u099E\u09BE\u09AF\u09BC\u09BF\u09A4 \u09A8\u09AF\u09BC",range:"\u09B8\u0982\u0996\u09CD\u09AF\u09BE\u099F\u09BF \u09B8\u09AE\u09B0\u09CD\u09A5\u09BF\u09A4 \u09B8\u09C0\u09AE\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7",converter:"\u098F\u0995\u0995 \u09B0\u09C2\u09AA\u09BE\u09A8\u09CD\u09A4\u09B0\u0995",quantity:"\u09B0\u09BE\u09B6\u09BF",length:"\u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF",area:"\u0995\u09CD\u09B7\u09C7\u09A4\u09CD\u09B0\u09AB\u09B2",volume:"\u0986\u09AF\u09BC\u09A4\u09A8",mass:"\u09AD\u09B0",time:"\u09B8\u09AE\u09AF\u09BC",temperature:"\u09A4\u09BE\u09AA\u09AE\u09BE\u09A4\u09CD\u09B0\u09BE",value:"\u09AE\u09BE\u09A8",from:"\u09A5\u09C7\u0995\u09C7",to:"\u09AA\u09CD\u09B0\u09A4\u09BF",swap:"\u098F\u0995\u0995 \u0985\u09A6\u09B2\u09AC\u09A6\u09B2",useResult:"\u0995\u09CD\u09AF\u09BE\u09B2\u0995\u09C1\u09B2\u09C7\u099F\u09B0\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0",mode:"\u09AE\u09CB\u09A1",convert:"\u09B0\u09C2\u09AA\u09BE\u09A8\u09CD\u09A4\u09B0"},ur:{calculator:"\u06A9\u06CC\u0644\u06A9\u0648\u0644\u06CC\u0679\u0631",level:"\u06A9\u06CC\u0644\u06A9\u0648\u0644\u06CC\u0679\u0631 \u06A9\u06CC \u0633\u0637\u062D",basic:"\u0628\u0646\u06CC\u0627\u062F\u06CC",extended:"\u062A\u0648\u0633\u06CC\u0639\u06CC",scientific:"\u0633\u0627\u0626\u0646\u0633\u06CC",clear:"\u0633\u0628 \u0635\u0627\u0641 \u06A9\u0631\u06CC\u06BA",backspace:"\u0622\u062E\u0631\u06CC \u062D\u0631\u0641 \u062D\u0630\u0641 \u06A9\u0631\u06CC\u06BA",equals:"\u062D\u0633\u0627\u0628 \u06A9\u0631\u06CC\u06BA",percent:"\u0641\u06CC\u0635\u062F",divide:"\u062A\u0642\u0633\u06CC\u0645",multiply:"\u0636\u0631\u0628",minus:"\u062A\u0641\u0631\u06CC\u0642",plus:"\u062C\u0645\u0639",decimal:"\u0627\u0639\u0634\u0627\u0631\u06CC \u062C\u062F\u0627\u06A9\u0627\u0631",open:"\u0642\u0648\u0633 \u06A9\u06BE\u0648\u0644\u06CC\u06BA",close:"\u0642\u0648\u0633 \u0628\u0646\u062F \u06A9\u0631\u06CC\u06BA",square:"\u0645\u0631\u0628\u0639",root:"\u0645\u0631\u0628\u0639 \u062C\u0630\u0631",power:"\u0642\u0648\u062A",reciprocal:"\u0645\u0639\u06A9\u0648\u0633",absolute:"\u0645\u0637\u0644\u0642 \u0642\u062F\u0631",ten:"\u062F\u0633 \u06A9\u06CC \u0642\u0648\u062A",degrees:"\u062F\u0631\u062C\u06D2\u06D4 \u0631\u06CC\u0688\u06CC\u0626\u0646 \u0645\u06CC\u06BA \u062A\u0628\u062F\u06CC\u0644 \u06A9\u0631\u06CC\u06BA",radians:"\u0631\u06CC\u0688\u06CC\u0626\u0646\u06D4 \u062F\u0631\u062C\u0648\u06BA \u0645\u06CC\u06BA \u062A\u0628\u062F\u06CC\u0644 \u06A9\u0631\u06CC\u06BA",syntax:"\u0627\u0638\u06C1\u0627\u0631 \u0686\u06CC\u06A9 \u06A9\u0631\u06CC\u06BA",division:"\u0635\u0641\u0631 \u0633\u06D2 \u062A\u0642\u0633\u06CC\u0645",domain:"\u063A\u06CC\u0631 \u0645\u062A\u0639\u06CC\u0646",range:"\u0639\u062F\u062F \u0645\u0639\u0627\u0648\u0646 \u062D\u062F \u0633\u06D2 \u0628\u0627\u06C1\u0631 \u06C1\u06D2",converter:"\u0627\u06A9\u0627\u0626\u06CC\u0648\u06BA \u06A9\u0627 \u0645\u0628\u062F\u0644",quantity:"\u0645\u0642\u062F\u0627\u0631",length:"\u0644\u0645\u0628\u0627\u0626\u06CC",area:"\u0631\u0642\u0628\u06C1",volume:"\u062D\u062C\u0645",mass:"\u06A9\u0645\u06CC\u062A",time:"\u0648\u0642\u062A",temperature:"\u062F\u0631\u062C\u06C1 \u062D\u0631\u0627\u0631\u062A",value:"\u0642\u062F\u0631",from:"\u0633\u06D2",to:"\u062A\u06A9",swap:"\u0627\u06A9\u0627\u0626\u06CC\u0627\u06BA \u0628\u062F\u0644\u06CC\u06BA",useResult:"\u06A9\u06CC\u0644\u06A9\u0648\u0644\u06CC\u0679\u0631 \u0645\u06CC\u06BA \u0627\u0633\u062A\u0639\u0645\u0627\u0644 \u06A9\u0631\u06CC\u06BA",mode:"\u0645\u0648\u0688",convert:"\u062A\u0628\u062F\u06CC\u0644 \u06A9\u0631\u06CC\u06BA"},id:{calculator:"Kalkulator",level:"Tingkat kalkulator",basic:"Dasar",extended:"Lanjutan",scientific:"Ilmiah",clear:"Hapus semua",backspace:"Hapus karakter terakhir",equals:"Hitung",percent:"Persen",divide:"Bagi",multiply:"Kali",minus:"Minus",plus:"Tambah",decimal:"Pemisah desimal",open:"Kurung buka",close:"Kurung tutup",square:"Kuadrat",root:"Akar kuadrat",power:"Pangkat",reciprocal:"Kebalikan",absolute:"Nilai mutlak",ten:"Pangkat sepuluh",degrees:"Derajat. Beralih ke radian",radians:"Radian. Beralih ke derajat",syntax:"Periksa ekspresi",division:"Pembagian dengan nol",domain:"Tidak terdefinisi",range:"Angka di luar rentang yang didukung",converter:"Konversi satuan",quantity:"Besaran",length:"Panjang",area:"Luas",volume:"Volume",mass:"Massa",time:"Waktu",temperature:"Suhu",value:"Nilai",from:"Dari",to:"Ke",swap:"Tukar satuan",useResult:"Gunakan di kalkulator",mode:"Mode",convert:"Konversi"},fa:{calculator:"\u0645\u0627\u0634\u06CC\u0646\u200C\u062D\u0633\u0627\u0628",level:"\u0633\u0637\u062D \u0645\u0627\u0634\u06CC\u0646\u200C\u062D\u0633\u0627\u0628",basic:"\u067E\u0627\u06CC\u0647",extended:"\u06AF\u0633\u062A\u0631\u0634\u200C\u06CC\u0627\u0641\u062A\u0647",scientific:"\u0639\u0644\u0645\u06CC",clear:"\u067E\u0627\u06A9\u200C\u06A9\u0631\u062F\u0646 \u0647\u0645\u0647",backspace:"\u062D\u0630\u0641 \u0646\u0648\u06CC\u0633\u0647\u0654 \u0622\u062E\u0631",equals:"\u0645\u062D\u0627\u0633\u0628\u0647",percent:"\u062F\u0631\u0635\u062F",divide:"\u062A\u0642\u0633\u06CC\u0645",multiply:"\u0636\u0631\u0628",minus:"\u062A\u0641\u0631\u06CC\u0642",plus:"\u062C\u0645\u0639",decimal:"\u062C\u062F\u0627\u06A9\u0646\u0646\u062F\u0647\u0654 \u0627\u0639\u0634\u0627\u0631",open:"\u067E\u0631\u0627\u0646\u062A\u0632 \u0628\u0627\u0632",close:"\u067E\u0631\u0627\u0646\u062A\u0632 \u0628\u0633\u062A\u0647",square:"\u0645\u0631\u0628\u0639",root:"\u0631\u06CC\u0634\u0647\u0654 \u062F\u0648\u0645",power:"\u062A\u0648\u0627\u0646",reciprocal:"\u0645\u0639\u06A9\u0648\u0633",absolute:"\u0642\u062F\u0631 \u0645\u0637\u0644\u0642",ten:"\u062A\u0648\u0627\u0646\u0650 \u062F\u0647",degrees:"\u062F\u0631\u062C\u0647. \u062A\u063A\u06CC\u06CC\u0631 \u0628\u0647 \u0631\u0627\u062F\u06CC\u0627\u0646",radians:"\u0631\u0627\u062F\u06CC\u0627\u0646. \u062A\u063A\u06CC\u06CC\u0631 \u0628\u0647 \u062F\u0631\u062C\u0647",syntax:"\u0639\u0628\u0627\u0631\u062A \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F",division:"\u062A\u0642\u0633\u06CC\u0645 \u0628\u0631 \u0635\u0641\u0631",domain:"\u062A\u0639\u0631\u06CC\u0641\u200C\u0646\u0634\u062F\u0647",range:"\u0639\u062F\u062F \u062E\u0627\u0631\u062C \u0627\u0632 \u0645\u062D\u062F\u0648\u062F\u0647\u0654 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC\u200C\u0634\u062F\u0647 \u0627\u0633\u062A",converter:"\u0645\u0628\u062F\u0644 \u0648\u0627\u062D\u062F",quantity:"\u06A9\u0645\u06CC\u062A",length:"\u0637\u0648\u0644",area:"\u0645\u0633\u0627\u062D\u062A",volume:"\u062D\u062C\u0645",mass:"\u062C\u0631\u0645",time:"\u0632\u0645\u0627\u0646",temperature:"\u062F\u0645\u0627",value:"\u0645\u0642\u062F\u0627\u0631",from:"\u0627\u0632",to:"\u0628\u0647",swap:"\u062C\u0627\u0628\u0647\u200C\u062C\u0627\u06CC\u06CC \u0648\u0627\u062D\u062F\u0647\u0627",useResult:"\u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u062F\u0631 \u0645\u0627\u0634\u06CC\u0646\u200C\u062D\u0633\u0627\u0628",mode:"\u062D\u0627\u0644\u062A",convert:"\u062A\u0628\u062F\u06CC\u0644"},ja:{calculator:"\u96FB\u5353",level:"\u96FB\u5353\u30EC\u30D9\u30EB",basic:"\u57FA\u672C",extended:"\u62E1\u5F35",scientific:"\u79D1\u5B66",clear:"\u3059\u3079\u3066\u30AF\u30EA\u30A2",backspace:"\u6700\u5F8C\u306E\u6587\u5B57\u3092\u524A\u9664",equals:"\u8A08\u7B97",percent:"\u30D1\u30FC\u30BB\u30F3\u30C8",divide:"\u5272\u308A\u7B97",multiply:"\u639B\u3051\u7B97",minus:"\u5F15\u304D\u7B97",plus:"\u8DB3\u3057\u7B97",decimal:"\u5C0F\u6570\u70B9",open:"\u5DE6\u62EC\u5F27",close:"\u53F3\u62EC\u5F27",square:"\u4E8C\u4E57",root:"\u5E73\u65B9\u6839",power:"\u7D2F\u4E57",reciprocal:"\u9006\u6570",absolute:"\u7D76\u5BFE\u5024",ten:"10\u306E\u7D2F\u4E57",degrees:"\u5EA6\u6570\u6CD5\u3002\u30E9\u30B8\u30A2\u30F3\u306B\u5207\u308A\u66FF\u3048",radians:"\u30E9\u30B8\u30A2\u30F3\u3002\u5EA6\u6570\u6CD5\u306B\u5207\u308A\u66FF\u3048",syntax:"\u5F0F\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044",division:"\u30BC\u30ED\u9664\u7B97",domain:"\u672A\u5B9A\u7FA9",range:"\u6570\u5024\u304C\u5BFE\u5FDC\u7BC4\u56F2\u5916\u3067\u3059",converter:"\u5358\u4F4D\u63DB\u7B97",quantity:"\u91CF",length:"\u9577\u3055",area:"\u9762\u7A4D",volume:"\u4F53\u7A4D",mass:"\u8CEA\u91CF",time:"\u6642\u9593",temperature:"\u6E29\u5EA6",value:"\u5024",from:"\u5909\u63DB\u5143",to:"\u5909\u63DB\u5148",swap:"\u5358\u4F4D\u3092\u5165\u308C\u66FF\u3048",useResult:"\u96FB\u5353\u3067\u4F7F\u7528",mode:"\u30E2\u30FC\u30C9",convert:"\u5909\u63DB"},te:{calculator:"\u0C15\u0C3E\u0C32\u0C3F\u0C15\u0C4D\u0C2F\u0C41\u0C32\u0C47\u0C1F\u0C30\u0C4D",level:"\u0C15\u0C3E\u0C32\u0C3F\u0C15\u0C4D\u0C2F\u0C41\u0C32\u0C47\u0C1F\u0C30\u0C4D \u0C38\u0C4D\u0C25\u0C3E\u0C2F\u0C3F",basic:"\u0C2A\u0C4D\u0C30\u0C3E\u0C25\u0C2E\u0C3F\u0C15\u0C02",extended:"\u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C30\u0C3F\u0C24\u0C02",scientific:"\u0C36\u0C3E\u0C38\u0C4D\u0C24\u0C4D\u0C30\u0C40\u0C2F\u0C02",clear:"\u0C05\u0C28\u0C4D\u0C28\u0C40 \u0C1A\u0C46\u0C30\u0C3F\u0C2A\u0C47\u0C2F\u0C02\u0C21\u0C3F",backspace:"\u0C1A\u0C3F\u0C35\u0C30\u0C3F \u0C05\u0C15\u0C4D\u0C37\u0C30\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C24\u0C4A\u0C32\u0C17\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",equals:"\u0C32\u0C46\u0C15\u0C4D\u0C15\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",percent:"\u0C36\u0C3E\u0C24\u0C02",divide:"\u0C2D\u0C3E\u0C17\u0C39\u0C3E\u0C30\u0C02",multiply:"\u0C17\u0C41\u0C23\u0C15\u0C3E\u0C30\u0C02",minus:"\u0C24\u0C40\u0C38\u0C3F\u0C35\u0C47\u0C24",plus:"\u0C15\u0C42\u0C21\u0C3F\u0C15",decimal:"\u0C26\u0C36\u0C3E\u0C02\u0C36 \u0C35\u0C3F\u0C2D\u0C3E\u0C1C\u0C15\u0C02",open:"\u0C24\u0C46\u0C30\u0C3F\u0C1A\u0C47 \u0C15\u0C41\u0C02\u0C21\u0C32\u0C40\u0C15\u0C30\u0C23\u0C02",close:"\u0C2E\u0C42\u0C38\u0C47 \u0C15\u0C41\u0C02\u0C21\u0C32\u0C40\u0C15\u0C30\u0C23\u0C02",square:"\u0C35\u0C30\u0C4D\u0C17\u0C02",root:"\u0C35\u0C30\u0C4D\u0C17\u0C2E\u0C42\u0C32\u0C02",power:"\u0C18\u0C3E\u0C24\u0C02",reciprocal:"\u0C35\u0C4D\u0C2F\u0C41\u0C24\u0C4D\u0C15\u0C4D\u0C30\u0C2E\u0C02",absolute:"\u0C38\u0C02\u0C2A\u0C42\u0C30\u0C4D\u0C23 \u0C35\u0C3F\u0C32\u0C41\u0C35",ten:"\u0C2A\u0C26\u0C3F \u0C18\u0C3E\u0C24\u0C02",degrees:"\u0C21\u0C3F\u0C17\u0C4D\u0C30\u0C40\u0C32\u0C41. \u0C30\u0C47\u0C21\u0C3F\u0C2F\u0C28\u0C4D\u0C32\u0C15\u0C41 \u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C02\u0C21\u0C3F",radians:"\u0C30\u0C47\u0C21\u0C3F\u0C2F\u0C28\u0C4D\u0C32\u0C41. \u0C21\u0C3F\u0C17\u0C4D\u0C30\u0C40\u0C32\u0C15\u0C41 \u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C02\u0C21\u0C3F",syntax:"\u0C35\u0C4D\u0C2F\u0C15\u0C4D\u0C24\u0C40\u0C15\u0C30\u0C23\u0C28\u0C41 \u0C24\u0C28\u0C3F\u0C16\u0C40 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",division:"\u0C38\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C24\u0C4B \u0C2D\u0C3E\u0C17\u0C39\u0C3E\u0C30\u0C02",domain:"\u0C28\u0C3F\u0C30\u0C4D\u0C35\u0C1A\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C32\u0C47\u0C26\u0C41",range:"\u0C38\u0C02\u0C16\u0C4D\u0C2F \u0C2E\u0C26\u0C4D\u0C26\u0C24\u0C41 \u0C2A\u0C30\u0C3F\u0C27\u0C3F\u0C15\u0C3F \u0C35\u0C46\u0C32\u0C41\u0C2A\u0C32 \u0C09\u0C02\u0C26\u0C3F",converter:"\u0C2F\u0C42\u0C28\u0C3F\u0C1F\u0C4D \u0C15\u0C28\u0C4D\u0C35\u0C30\u0C4D\u0C1F\u0C30\u0C4D",quantity:"\u0C2A\u0C30\u0C3F\u0C2E\u0C3E\u0C23\u0C02",length:"\u0C2A\u0C4A\u0C21\u0C35\u0C41",area:"\u0C35\u0C48\u0C36\u0C3E\u0C32\u0C4D\u0C2F\u0C02",volume:"\u0C18\u0C28\u0C2A\u0C30\u0C3F\u0C2E\u0C3E\u0C23\u0C02",mass:"\u0C26\u0C4D\u0C30\u0C35\u0C4D\u0C2F\u0C30\u0C3E\u0C36\u0C3F",time:"\u0C38\u0C2E\u0C2F\u0C02",temperature:"\u0C09\u0C37\u0C4D\u0C23\u0C4B\u0C17\u0C4D\u0C30\u0C24",value:"\u0C35\u0C3F\u0C32\u0C41\u0C35",from:"\u0C28\u0C41\u0C02\u0C21\u0C3F",to:"\u0C15\u0C41",swap:"\u0C2F\u0C42\u0C28\u0C3F\u0C1F\u0C4D\u0C32\u0C28\u0C41 \u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C02\u0C21\u0C3F",useResult:"\u0C15\u0C3E\u0C32\u0C3F\u0C15\u0C4D\u0C2F\u0C41\u0C32\u0C47\u0C1F\u0C30\u0C4D\u200C\u0C32\u0C4B \u0C09\u0C2A\u0C2F\u0C4B\u0C17\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",mode:"\u0C2E\u0C4B\u0C21\u0C4D",convert:"\u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C02\u0C21\u0C3F"},tr:{calculator:"Hesap makinesi",level:"Hesap makinesi d\xFCzeyi",basic:"Temel",extended:"Geli\u015Fmi\u015F",scientific:"Bilimsel",clear:"T\xFCm\xFCn\xFC temizle",backspace:"Son karakteri sil",equals:"Hesapla",percent:"Y\xFCzde",divide:"B\xF6l",multiply:"\xC7arp",minus:"Eksi",plus:"Art\u0131",decimal:"Ondal\u0131k ay\u0131r\u0131c\u0131",open:"Parantez a\xE7",close:"Parantez kapa",square:"Kare",root:"Karek\xF6k",power:"\xDCs",reciprocal:"\xC7arpmaya g\xF6re ters",absolute:"Mutlak de\u011Fer",ten:"Onun kuvveti",degrees:"Derece. Radyana ge\xE7",radians:"Radyan. Dereceye ge\xE7",syntax:"\u0130fadeyi kontrol edin",division:"S\u0131f\u0131ra b\xF6lme",domain:"Tan\u0131ms\u0131z",range:"Say\u0131 desteklenen aral\u0131\u011F\u0131n d\u0131\u015F\u0131nda",converter:"Birim d\xF6n\xFC\u015Ft\xFCr\xFCc\xFC",quantity:"B\xFCy\xFCkl\xFCk",length:"Uzunluk",area:"Alan",volume:"Hacim",mass:"K\xFCtle",time:"Zaman",temperature:"S\u0131cakl\u0131k",value:"De\u011Fer",from:"Kaynak",to:"Hedef",swap:"Birimleri de\u011Fi\u015Ftir",useResult:"Hesap makinesinde kullan",mode:"Mod",convert:"D\xF6n\xFC\u015Ft\xFCr"},vi:{calculator:"M\xE1y t\xEDnh",level:"M\u1EE9c \u0111\u1ED9 m\xE1y t\xEDnh",basic:"C\u01A1 b\u1EA3n",extended:"M\u1EDF r\u1ED9ng",scientific:"Khoa h\u1ECDc",clear:"X\xF3a t\u1EA5t c\u1EA3",backspace:"X\xF3a k\xFD t\u1EF1 cu\u1ED1i",equals:"T\xEDnh",percent:"Ph\u1EA7n tr\u0103m",divide:"Chia",multiply:"Nh\xE2n",minus:"Tr\u1EEB",plus:"C\u1ED9ng",decimal:"D\u1EA5u th\u1EADp ph\xE2n",open:"M\u1EDF ngo\u1EB7c",close:"\u0110\xF3ng ngo\u1EB7c",square:"B\xECnh ph\u01B0\u01A1ng",root:"C\u0103n b\u1EADc hai",power:"L\u0169y th\u1EEBa",reciprocal:"Ngh\u1ECBch \u0111\u1EA3o",absolute:"Gi\xE1 tr\u1ECB tuy\u1EC7t \u0111\u1ED1i",ten:"L\u0169y th\u1EEBa c\u1EE7a m\u01B0\u1EDDi",degrees:"\u0110\u1ED9. Chuy\u1EC3n sang radian",radians:"Radian. Chuy\u1EC3n sang \u0111\u1ED9",syntax:"Ki\u1EC3m tra bi\u1EC3u th\u1EE9c",division:"Chia cho kh\xF4ng",domain:"Kh\xF4ng x\xE1c \u0111\u1ECBnh",range:"S\u1ED1 n\u1EB1m ngo\xE0i ph\u1EA1m vi h\u1ED7 tr\u1EE3",converter:"\u0110\u1ED5i \u0111\u01A1n v\u1ECB",quantity:"\u0110\u1EA1i l\u01B0\u1EE3ng",length:"\u0110\u1ED9 d\xE0i",area:"Di\u1EC7n t\xEDch",volume:"Th\u1EC3 t\xEDch",mass:"Kh\u1ED1i l\u01B0\u1EE3ng",time:"Th\u1EDDi gian",temperature:"Nhi\u1EC7t \u0111\u1ED9",value:"Gi\xE1 tr\u1ECB",from:"T\u1EEB",to:"Sang",swap:"Ho\xE1n \u0111\u1ED5i \u0111\u01A1n v\u1ECB",useResult:"D\xF9ng trong m\xE1y t\xEDnh",mode:"Ch\u1EBF \u0111\u1ED9",convert:"Chuy\u1EC3n \u0111\u1ED5i"},ko:{calculator:"\uACC4\uC0B0\uAE30",level:"\uACC4\uC0B0\uAE30 \uC218\uC900",basic:"\uAE30\uBCF8",extended:"\uD655\uC7A5",scientific:"\uACF5\uD559\uC6A9",clear:"\uBAA8\uB450 \uC9C0\uC6B0\uAE30",backspace:"\uB9C8\uC9C0\uB9C9 \uBB38\uC790 \uC0AD\uC81C",equals:"\uACC4\uC0B0",percent:"\uD37C\uC13C\uD2B8",divide:"\uB098\uB204\uAE30",multiply:"\uACF1\uD558\uAE30",minus:"\uBE7C\uAE30",plus:"\uB354\uD558\uAE30",decimal:"\uC18C\uC218 \uAD6C\uBD84 \uAE30\uD638",open:"\uC5EC\uB294 \uAD04\uD638",close:"\uB2EB\uB294 \uAD04\uD638",square:"\uC81C\uACF1",root:"\uC81C\uACF1\uADFC",power:"\uAC70\uB4ED\uC81C\uACF1",reciprocal:"\uC5ED\uC218",absolute:"\uC808\uB313\uAC12",ten:"10\uC758 \uAC70\uB4ED\uC81C\uACF1",degrees:"\uB3C4 \uB2E8\uC704. \uB77C\uB514\uC548\uC73C\uB85C \uC804\uD658",radians:"\uB77C\uB514\uC548. \uB3C4 \uB2E8\uC704\uB85C \uC804\uD658",syntax:"\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694",division:"0\uC73C\uB85C \uB098\uB204\uAE30",domain:"\uC815\uC758\uB418\uC9C0 \uC54A\uC74C",range:"\uC9C0\uC6D0 \uBC94\uC704\uB97C \uBC97\uC5B4\uB09C \uC22B\uC790",converter:"\uB2E8\uC704 \uBCC0\uD658\uAE30",quantity:"\uC218\uB7C9",length:"\uAE38\uC774",area:"\uB113\uC774",volume:"\uBD80\uD53C",mass:"\uC9C8\uB7C9",time:"\uC2DC\uAC04",temperature:"\uC628\uB3C4",value:"\uAC12",from:"\uBCC0\uD658 \uC804",to:"\uBCC0\uD658 \uD6C4",swap:"\uB2E8\uC704 \uBC14\uAFB8\uAE30",useResult:"\uACC4\uC0B0\uAE30\uC5D0\uC11C \uC0AC\uC6A9",mode:"\uBAA8\uB4DC",convert:"\uBCC0\uD658"},bg:{calculator:"\u041A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",level:"\u041D\u0438\u0432\u043E \u043D\u0430 \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440\u0430",basic:"\u041E\u0441\u043D\u043E\u0432\u0435\u043D",extended:"\u0420\u0430\u0437\u0448\u0438\u0440\u0435\u043D",scientific:"\u041D\u0430\u0443\u0447\u0435\u043D",clear:"\u0418\u0437\u0447\u0438\u0441\u0442\u0438 \u0432\u0441\u0438\u0447\u043A\u043E",backspace:"\u0418\u0437\u0442\u0440\u0438\u0439 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u044F \u0437\u043D\u0430\u043A",equals:"\u0418\u0437\u0447\u0438\u0441\u043B\u0438",percent:"\u041F\u0440\u043E\u0446\u0435\u043D\u0442",divide:"\u0414\u0435\u043B\u0435\u043D\u0438\u0435",multiply:"\u0423\u043C\u043D\u043E\u0436\u0435\u043D\u0438\u0435",minus:"\u041C\u0438\u043D\u0443\u0441",plus:"\u041F\u043B\u044E\u0441",decimal:"\u0414\u0435\u0441\u0435\u0442\u0438\u0447\u0435\u043D \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B",open:"\u041E\u0442\u0432\u0430\u0440\u044F\u0449\u0430 \u0441\u043A\u043E\u0431\u0430",close:"\u0417\u0430\u0442\u0432\u0430\u0440\u044F\u0449\u0430 \u0441\u043A\u043E\u0431\u0430",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u0435\u043D \u043A\u043E\u0440\u0435\u043D",power:"\u0421\u0442\u0435\u043F\u0435\u043D",reciprocal:"\u0420\u0435\u0446\u0438\u043F\u0440\u043E\u0447\u043D\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442",absolute:"\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442",ten:"\u0421\u0442\u0435\u043F\u0435\u043D \u043D\u0430 \u0434\u0435\u0441\u0435\u0442",degrees:"\u0413\u0440\u0430\u0434\u0443\u0441\u0438. \u041F\u0440\u0435\u0432\u043A\u043B\u044E\u0447\u0438 \u043A\u044A\u043C \u0440\u0430\u0434\u0438\u0430\u043D\u0438",radians:"\u0420\u0430\u0434\u0438\u0430\u043D\u0438. \u041F\u0440\u0435\u0432\u043A\u043B\u044E\u0447\u0438 \u043A\u044A\u043C \u0433\u0440\u0430\u0434\u0443\u0441\u0438",syntax:"\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u0442\u0435 \u0438\u0437\u0440\u0430\u0437\u0430",division:"\u0414\u0435\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 \u043D\u0443\u043B\u0430",domain:"\u041D\u0435\u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043E",range:"\u0427\u0438\u0441\u043B\u043E \u0438\u0437\u0432\u044A\u043D \u043F\u043E\u0434\u0434\u044A\u0440\u0436\u0430\u043D\u0438\u044F \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",converter:"\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0432\u0430\u0442\u0435\u043B \u043D\u0430 \u0435\u0434\u0438\u043D\u0438\u0446\u0438",quantity:"\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u044A\u043B\u0436\u0438\u043D\u0430",area:"\u041F\u043B\u043E\u0449",volume:"\u041E\u0431\u0435\u043C",mass:"\u041C\u0430\u0441\u0430",time:"\u0412\u0440\u0435\u043C\u0435",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0421\u0442\u043E\u0439\u043D\u043E\u0441\u0442",from:"\u041E\u0442",to:"\u041A\u044A\u043C",swap:"\u0420\u0430\u0437\u043C\u0435\u043D\u0438 \u0435\u0434\u0438\u043D\u0438\u0446\u0438\u0442\u0435",useResult:"\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u0432 \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440\u0430",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0432\u0430\u0439"},hr:{calculator:"Kalkulator",level:"Razina kalkulatora",basic:"Osnovno",extended:"Pro\u0161ireno",scientific:"Znanstveno",clear:"Obri\u0161i sve",backspace:"Izbri\u0161i posljednji znak",equals:"Izra\u010Dunaj",percent:"Postotak",divide:"Dijeljenje",multiply:"Mno\u017Eenje",minus:"Minus",plus:"Plus",decimal:"Decimalni razdjelnik",open:"Otvori zagradu",close:"Zatvori zagradu",square:"Kvadrat",root:"Kvadratni korijen",power:"Potencija",reciprocal:"Recipro\u010Dna vrijednost",absolute:"Apsolutna vrijednost",ten:"Potencija broja deset",degrees:"Stupnjevi. Prebaci na radijane",radians:"Radijani. Prebaci na stupnjeve",syntax:"Provjeri izraz",division:"Dijeljenje nulom",domain:"Nedefinirano",range:"Broj izvan podr\u017Eanog raspona",converter:"Pretvara\u010D jedinica",quantity:"Veli\u010Dina",length:"Duljina",area:"Povr\u0161ina",volume:"Volumen",mass:"Masa",time:"Vrijeme",temperature:"Temperatura",value:"Vrijednost",from:"Od",to:"U",swap:"Zamijeni jedinice",useResult:"Upotrijebi u kalkulatoru",mode:"Na\u010Din rada",convert:"Pretvori"},cs:{calculator:"Kalkula\u010Dka",level:"\xDArove\u0148 kalkula\u010Dky",basic:"Z\xE1kladn\xED",extended:"Roz\u0161\xED\u0159en\xE1",scientific:"V\u011Bdeck\xE1",clear:"Vymazat v\u0161e",backspace:"Smazat posledn\xED znak",equals:"Vypo\u010D\xEDtat",percent:"Procento",divide:"D\u011Blen\xED",multiply:"N\xE1soben\xED",minus:"M\xEDnus",plus:"Plus",decimal:"Desetinn\xFD odd\u011Blova\u010D",open:"Otev\u0159\xEDt z\xE1vorku",close:"Zav\u0159\xEDt z\xE1vorku",square:"Druh\xE1 mocnina",root:"Druh\xE1 odmocnina",power:"Mocnina",reciprocal:"P\u0159evr\xE1cen\xE1 hodnota",absolute:"Absolutn\xED hodnota",ten:"Mocnina deseti",degrees:"Stupn\u011B. P\u0159epnout na radi\xE1ny",radians:"Radi\xE1ny. P\u0159epnout na stupn\u011B",syntax:"Zkontrolujte v\xFDraz",division:"D\u011Blen\xED nulou",domain:"Nedefinov\xE1no",range:"\u010C\xEDslo mimo podporovan\xFD rozsah",converter:"P\u0159evodn\xEDk jednotek",quantity:"Veli\u010Dina",length:"D\xE9lka",area:"Plocha",volume:"Objem",mass:"Hmotnost",time:"\u010Cas",temperature:"Teplota",value:"Hodnota",from:"Z",to:"Na",swap:"Prohodit jednotky",useResult:"Pou\u017E\xEDt v kalkula\u010Dce",mode:"Re\u017Eim",convert:"P\u0159ev\xE9st"},da:{calculator:"Lommeregner",level:"Lommeregnerniveau",basic:"Grundl\xE6ggende",extended:"Udvidet",scientific:"Videnskabelig",clear:"Ryd alt",backspace:"Slet sidste tegn",equals:"Beregn",percent:"Procent",divide:"Divider",multiply:"Multiplicer",minus:"Minus",plus:"Plus",decimal:"Decimalseparator",open:"\xC5bn parentes",close:"Luk parentes",square:"Kvadrat",root:"Kvadratrod",power:"Potens",reciprocal:"Reciprok v\xE6rdi",absolute:"Absolut v\xE6rdi",ten:"Tierpotens",degrees:"Grader. Skift til radianer",radians:"Radianer. Skift til grader",syntax:"Kontroll\xE9r udtrykket",division:"Division med nul",domain:"Udefineret",range:"Tal uden for det underst\xF8ttede interval",converter:"Enhedsomregner",quantity:"St\xF8rrelse",length:"L\xE6ngde",area:"Areal",volume:"Rumfang",mass:"Masse",time:"Tid",temperature:"Temperatur",value:"V\xE6rdi",from:"Fra",to:"Til",swap:"Byt enheder",useResult:"Brug i lommeregner",mode:"Tilstand",convert:"Omregn"},nl:{calculator:"Rekenmachine",level:"Niveau rekenmachine",basic:"Basis",extended:"Uitgebreid",scientific:"Wetenschappelijk",clear:"Alles wissen",backspace:"Laatste teken verwijderen",equals:"Berekenen",percent:"Procent",divide:"Delen",multiply:"Vermenigvuldigen",minus:"Min",plus:"Plus",decimal:"Decimaalteken",open:"Haakje openen",close:"Haakje sluiten",square:"Kwadraat",root:"Vierkantswortel",power:"Macht",reciprocal:"Omgekeerde",absolute:"Absolute waarde",ten:"Macht van tien",degrees:"Graden. Schakel naar radialen",radians:"Radialen. Schakel naar graden",syntax:"Controleer de uitdrukking",division:"Delen door nul",domain:"Ongedefinieerd",range:"Getal buiten het ondersteunde bereik",converter:"Eenheden omrekenen",quantity:"Grootheid",length:"Lengte",area:"Oppervlakte",volume:"Inhoud",mass:"Massa",time:"Tijd",temperature:"Temperatuur",value:"Waarde",from:"Van",to:"Naar",swap:"Eenheden wisselen",useResult:"Gebruiken in rekenmachine",mode:"Modus",convert:"Omrekenen"},et:{calculator:"Kalkulaator",level:"Kalkulaatori tase",basic:"P\xF5hiline",extended:"Laiendatud",scientific:"Teaduslik",clear:"T\xFChjenda k\xF5ik",backspace:"Kustuta viimane m\xE4rk",equals:"Arvuta",percent:"Protsent",divide:"Jaga",multiply:"Korruta",minus:"Miinus",plus:"Pluss",decimal:"K\xFCmnendm\xE4rk",open:"Ava sulg",close:"Sulge sulg",square:"Ruut",root:"Ruutjuur",power:"Aste",reciprocal:"P\xF6\xF6rdv\xE4\xE4rtus",absolute:"Absoluutv\xE4\xE4rtus",ten:"K\xFCmne aste",degrees:"Kraadid. L\xFClita radiaanidele",radians:"Radiaanid. L\xFClita kraadidele",syntax:"Kontrolli avaldist",division:"Nulliga jagamine",domain:"M\xE4\xE4ramata",range:"Arv v\xE4ljaspool toetatud vahemikku",converter:"\xDChikute teisendaja",quantity:"Suurus",length:"Pikkus",area:"Pindala",volume:"Ruumala",mass:"Mass",time:"Aeg",temperature:"Temperatuur",value:"V\xE4\xE4rtus",from:"L\xE4hte\xFChik",to:"Siht\xFChik",swap:"Vaheta \xFChikud",useResult:"Kasuta kalkulaatoris",mode:"Re\u017Eiim",convert:"Teisenda"},fi:{calculator:"Laskin",level:"Laskimen taso",basic:"Perus",extended:"Laajennettu",scientific:"Tieteellinen",clear:"Tyhjenn\xE4 kaikki",backspace:"Poista viimeinen merkki",equals:"Laske",percent:"Prosentti",divide:"Jaa",multiply:"Kerro",minus:"Miinus",plus:"Plus",decimal:"Desimaalierotin",open:"Avaa sulku",close:"Sulje sulku",square:"Neli\xF6",root:"Neli\xF6juuri",power:"Potenssi",reciprocal:"K\xE4\xE4nteisluku",absolute:"Itseisarvo",ten:"Kymmenen potenssi",degrees:"Asteet. Vaihda radiaaneihin",radians:"Radiaanit. Vaihda asteisiin",syntax:"Tarkista lauseke",division:"Nollalla jakaminen",domain:"M\xE4\xE4rittelem\xE4t\xF6n",range:"Luku tuetun alueen ulkopuolella",converter:"Yksikk\xF6muunnin",quantity:"Suure",length:"Pituus",area:"Pinta-ala",volume:"Tilavuus",mass:"Massa",time:"Aika",temperature:"L\xE4mp\xF6tila",value:"Arvo",from:"Mist\xE4",to:"Mihin",swap:"Vaihda yksik\xF6t",useResult:"K\xE4yt\xE4 laskimessa",mode:"Tila",convert:"Muunna"},el:{calculator:"\u0391\u03C1\u03B9\u03B8\u03BC\u03BF\u03BC\u03B7\u03C7\u03B1\u03BD\u03AE",level:"\u0395\u03C0\u03AF\u03C0\u03B5\u03B4\u03BF \u03B1\u03C1\u03B9\u03B8\u03BC\u03BF\u03BC\u03B7\u03C7\u03B1\u03BD\u03AE\u03C2",basic:"\u0392\u03B1\u03C3\u03B9\u03BA\u03CC",extended:"\u0395\u03BA\u03C4\u03B5\u03C4\u03B1\u03BC\u03AD\u03BD\u03BF",scientific:"\u0395\u03C0\u03B9\u03C3\u03C4\u03B7\u03BC\u03BF\u03BD\u03B9\u03BA\u03CC",clear:"\u0395\u03BA\u03BA\u03B1\u03B8\u03AC\u03C1\u03B9\u03C3\u03B7 \u03CC\u03BB\u03C9\u03BD",backspace:"\u0394\u03B9\u03B1\u03B3\u03C1\u03B1\u03C6\u03AE \u03C4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03BF\u03C5 \u03C7\u03B1\u03C1\u03B1\u03BA\u03C4\u03AE\u03C1\u03B1",equals:"\u03A5\u03C0\u03BF\u03BB\u03BF\u03B3\u03B9\u03C3\u03BC\u03CC\u03C2",percent:"\u03A0\u03BF\u03C3\u03BF\u03C3\u03C4\u03CC",divide:"\u0394\u03B9\u03B1\u03AF\u03C1\u03B5\u03C3\u03B7",multiply:"\u03A0\u03BF\u03BB\u03BB\u03B1\u03C0\u03BB\u03B1\u03C3\u03B9\u03B1\u03C3\u03BC\u03CC\u03C2",minus:"\u039C\u03B5\u03AF\u03BF\u03BD",plus:"\u03A3\u03C5\u03BD",decimal:"\u0394\u03B5\u03BA\u03B1\u03B4\u03B9\u03BA\u03CC\u03C2 \u03B4\u03B9\u03B1\u03C7\u03C9\u03C1\u03B9\u03C3\u03C4\u03AE\u03C2",open:"\u0386\u03BD\u03BF\u03B9\u03B3\u03BC\u03B1 \u03C0\u03B1\u03C1\u03AD\u03BD\u03B8\u03B5\u03C3\u03B7\u03C2",close:"\u039A\u03BB\u03B5\u03AF\u03C3\u03B9\u03BC\u03BF \u03C0\u03B1\u03C1\u03AD\u03BD\u03B8\u03B5\u03C3\u03B7\u03C2",square:"\u03A4\u03B5\u03C4\u03C1\u03AC\u03B3\u03C9\u03BD\u03BF",root:"\u03A4\u03B5\u03C4\u03C1\u03B1\u03B3\u03C9\u03BD\u03B9\u03BA\u03AE \u03C1\u03AF\u03B6\u03B1",power:"\u0394\u03CD\u03BD\u03B1\u03BC\u03B7",reciprocal:"\u0391\u03BD\u03C4\u03AF\u03C3\u03C4\u03C1\u03BF\u03C6\u03BF\u03C2",absolute:"\u0391\u03C0\u03CC\u03BB\u03C5\u03C4\u03B7 \u03C4\u03B9\u03BC\u03AE",ten:"\u0394\u03CD\u03BD\u03B1\u03BC\u03B7 \u03C4\u03BF\u03C5 \u03B4\u03AD\u03BA\u03B1",degrees:"\u039C\u03BF\u03AF\u03C1\u03B5\u03C2. \u0395\u03BD\u03B1\u03BB\u03BB\u03B1\u03B3\u03AE \u03C3\u03B5 \u03B1\u03BA\u03C4\u03AF\u03BD\u03B9\u03B1",radians:"\u0391\u03BA\u03C4\u03AF\u03BD\u03B9\u03B1. \u0395\u03BD\u03B1\u03BB\u03BB\u03B1\u03B3\u03AE \u03C3\u03B5 \u03BC\u03BF\u03AF\u03C1\u03B5\u03C2",syntax:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03AD\u03BA\u03C6\u03C1\u03B1\u03C3\u03B7\u03C2",division:"\u0394\u03B9\u03B1\u03AF\u03C1\u03B5\u03C3\u03B7 \u03BC\u03B5 \u03C4\u03BF \u03BC\u03B7\u03B4\u03AD\u03BD",domain:"\u039C\u03B7 \u03BF\u03C1\u03B9\u03C3\u03BC\u03AD\u03BD\u03BF",range:"\u0391\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2 \u03B5\u03BA\u03C4\u03CC\u03C2 \u03C5\u03C0\u03BF\u03C3\u03C4\u03B7\u03C1\u03B9\u03B6\u03CC\u03BC\u03B5\u03BD\u03BF\u03C5 \u03B5\u03CD\u03C1\u03BF\u03C5\u03C2",converter:"\u039C\u03B5\u03C4\u03B1\u03C4\u03C1\u03BF\u03C0\u03AD\u03B1\u03C2 \u03BC\u03BF\u03BD\u03AC\u03B4\u03C9\u03BD",quantity:"\u039C\u03AD\u03B3\u03B5\u03B8\u03BF\u03C2",length:"\u039C\u03AE\u03BA\u03BF\u03C2",area:"\u0395\u03BC\u03B2\u03B1\u03B4\u03CC\u03BD",volume:"\u038C\u03B3\u03BA\u03BF\u03C2",mass:"\u039C\u03AC\u03B6\u03B1",time:"\u03A7\u03C1\u03CC\u03BD\u03BF\u03C2",temperature:"\u0398\u03B5\u03C1\u03BC\u03BF\u03BA\u03C1\u03B1\u03C3\u03AF\u03B1",value:"\u03A4\u03B9\u03BC\u03AE",from:"\u0391\u03C0\u03CC",to:"\u03A3\u03B5",swap:"\u0395\u03BD\u03B1\u03BB\u03BB\u03B1\u03B3\u03AE \u03BC\u03BF\u03BD\u03AC\u03B4\u03C9\u03BD",useResult:"\u03A7\u03C1\u03AE\u03C3\u03B7 \u03C3\u03C4\u03B7\u03BD \u03B1\u03C1\u03B9\u03B8\u03BC\u03BF\u03BC\u03B7\u03C7\u03B1\u03BD\u03AE",mode:"\u039B\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1",convert:"\u039C\u03B5\u03C4\u03B1\u03C4\u03C1\u03BF\u03C0\u03AE"},hu:{calculator:"Sz\xE1mol\xF3g\xE9p",level:"Sz\xE1mol\xF3g\xE9p szintje",basic:"Alap",extended:"B\u0151v\xEDtett",scientific:"Tudom\xE1nyos",clear:"\xD6sszes t\xF6rl\xE9se",backspace:"Utols\xF3 karakter t\xF6rl\xE9se",equals:"Sz\xE1m\xEDt\xE1s",percent:"Sz\xE1zal\xE9k",divide:"Oszt\xE1s",multiply:"Szorz\xE1s",minus:"M\xEDnusz",plus:"Plusz",decimal:"Tizedeselv\xE1laszt\xF3",open:"Nyit\xF3 z\xE1r\xF3jel",close:"Z\xE1r\xF3 z\xE1r\xF3jel",square:"N\xE9gyzet",root:"N\xE9gyzetgy\xF6k",power:"Hatv\xE1ny",reciprocal:"Reciprok",absolute:"Abszol\xFAt \xE9rt\xE9k",ten:"T\xEDzhatv\xE1ny",degrees:"Fok. V\xE1lt\xE1s radi\xE1nra",radians:"Radi\xE1n. V\xE1lt\xE1s fokra",syntax:"Ellen\u0151rizze a kifejez\xE9st",division:"Null\xE1val oszt\xE1s",domain:"Nincs \xE9rtelmezve",range:"A sz\xE1m a t\xE1mogatott tartom\xE1nyon k\xEDv\xFCl esik",converter:"M\xE9rt\xE9kegys\xE9g-\xE1tv\xE1lt\xF3",quantity:"Mennyis\xE9g",length:"Hossz",area:"Ter\xFClet",volume:"T\xE9rfogat",mass:"T\xF6meg",time:"Id\u0151",temperature:"H\u0151m\xE9rs\xE9klet",value:"\xC9rt\xE9k",from:"Ebb\u0151l",to:"Ebbe",swap:"M\xE9rt\xE9kegys\xE9gek felcser\xE9l\xE9se",useResult:"Haszn\xE1lat a sz\xE1mol\xF3g\xE9pben",mode:"M\xF3d",convert:"\xC1tv\xE1lt\xE1s"},ga:{calculator:"\xC1ireamh\xE1n",level:"Leibh\xE9al an \xE1ireamh\xE1in",basic:"Bun\xFAsach",extended:"Breisithe",scientific:"Eola\xEDoch",clear:"Glan uile",backspace:"Scrios an carachtar deireanach",equals:"R\xEDomh",percent:"C\xE9atad\xE1n",divide:"Roinn",multiply:"Iolraigh",minus:"L\xFAide",plus:"M\xF3ide",decimal:"Deighilteoir deach\xFAlach",open:"L\xFAib\xEDn oscailte",close:"L\xFAib\xEDn d\xFAnta",square:"Cearn\xF3g",root:"Fr\xE9amh chearnach",power:"Cumhacht",reciprocal:"C\xF3mhalartach",absolute:"Luach absal\xF3ideach",ten:"Cumhacht deich",degrees:"C\xE9imeanna. Athraigh go raidian",radians:"Raidiain. Athraigh go c\xE9imeanna",syntax:"Seice\xE1il an slonn",division:"Roinnt ar nialas",domain:"Neamhshainithe",range:"Uimhir lasmuigh den raon tacaithe",converter:"Tiontaire aonad",quantity:"Cainn\xEDocht",length:"Fad",area:"Achar",volume:"Toirt",mass:"Mais",time:"Am",temperature:"Teocht",value:"Luach",from:"\xD3",to:"Go",swap:"Malartaigh aonaid",useResult:"\xDAs\xE1id san \xE1ireamh\xE1n",mode:"M\xF3d",convert:"Tiontaigh"},lv:{calculator:"Kalkulators",level:"Kalkulatora l\u012Bmenis",basic:"Pamata",extended:"Papla\u0161in\u0101ts",scientific:"Zin\u0101tniskais",clear:"Not\u012Br\u012Bt visu",backspace:"Dz\u0113st p\u0113d\u0113jo rakstz\u012Bmi",equals:"Apr\u0113\u0137in\u0101t",percent:"Procenti",divide:"Dal\u012Bt",multiply:"Reizin\u0101t",minus:"M\u012Bnus",plus:"Plus",decimal:"Decim\u0101latdal\u012Bt\u0101js",open:"Atvero\u0161\u0101 iekava",close:"Aizvero\u0161\u0101 iekava",square:"Kvadr\u0101ts",root:"Kvadr\u0101tsakne",power:"Pak\u0101pe",reciprocal:"Apgrieztais skaitlis",absolute:"Absol\u016Bt\u0101 v\u0113rt\u012Bba",ten:"Desmitnieka pak\u0101pe",degrees:"Gr\u0101di. P\u0101rsl\u0113gt uz radi\u0101niem",radians:"Radi\u0101ni. P\u0101rsl\u0113gt uz gr\u0101diem",syntax:"P\u0101rbaud\u012Bt izteiksmi",division:"Dal\u012B\u0161ana ar nulli",domain:"Nedefin\u0113ts",range:"Skaitlis \u0101rpus atbalst\u012Bt\u0101 diapazona",converter:"M\u0113rvien\u012Bbu p\u0101rveidot\u0101js",quantity:"Lielums",length:"Garums",area:"Laukums",volume:"Tilpums",mass:"Masa",time:"Laiks",temperature:"Temperat\u016Bra",value:"V\u0113rt\u012Bba",from:"No",to:"Uz",swap:"Main\u012Bt m\u0113rvien\u012Bbas",useResult:"Izmantot kalkulator\u0101",mode:"Re\u017E\u012Bms",convert:"P\u0101rveidot"},lt:{calculator:"Skai\u010Diuotuvas",level:"Skai\u010Diuotuvo lygis",basic:"Pagrindinis",extended:"I\u0161pl\u0117stinis",scientific:"Mokslinis",clear:"I\u0161valyti visk\u0105",backspace:"I\u0161trinti paskutin\u012F simbol\u012F",equals:"Skai\u010Diuoti",percent:"Procentai",divide:"Dalyti",multiply:"Dauginti",minus:"Minusas",plus:"Pliusas",decimal:"De\u0161imtainis skirtukas",open:"Atidaryti skliaust\u0105",close:"U\u017Edaryti skliaust\u0105",square:"Kvadratas",root:"Kvadratin\u0117 \u0161aknis",power:"Laipsnis",reciprocal:"Atvirk\u0161tinis skai\u010Dius",absolute:"Absoliu\u010Dioji vert\u0117",ten:"De\u0161imties laipsnis",degrees:"Laipsniai. Perjungti \u012F radianus",radians:"Radianai. Perjungti \u012F laipsnius",syntax:"Patikrinti rei\u0161kin\u012F",division:"Dalyba i\u0161 nulio",domain:"Neapibr\u0117\u017Eta",range:"Skai\u010Dius u\u017E palaikomo intervalo rib\u0173",converter:"Vienet\u0173 keitiklis",quantity:"Dydis",length:"Ilgis",area:"Plotas",volume:"T\u016Bris",mass:"Mas\u0117",time:"Laikas",temperature:"Temperat\u016Bra",value:"Reik\u0161m\u0117",from:"Nuo",to:"Iki",swap:"Sukeisti vienetus",useResult:"Naudoti skai\u010Diuotuve",mode:"Re\u017Eimas",convert:"Konvertuoti"},mt:{calculator:"Kalkulatur",level:"Livell tal-kalkulatur",basic:"Ba\u017Ciku",extended:"Esti\u017C",scientific:"Xjentifiku",clear:"\u0126assar kollox",backspace:"\u0126assar l-a\u0127\u0127ar karattru",equals:"Ikkalkula",percent:"Per\u010Bentwal",divide:"Aqsam",multiply:"Immoltiplika",minus:"Naqqas",plus:"\u017Bid",decimal:"Separatur de\u010Bimali",open:"Paren\xADte\u017Ci miftu\u0127a",close:"Paren\xADte\u017Ci mag\u0127luqa",square:"Kwadru",root:"G\u0127erq kwadrat",power:"Qawwa",reciprocal:"Re\u010Biproku",absolute:"Valur assolut",ten:"Qawwa ta\u2019 g\u0127axra",degrees:"Gradi. Aqleb g\u0127al radjani",radians:"Radjani. Aqleb g\u0127al gradi",syntax:"I\u010B\u010Bekkja l-espressjoni",division:"Divi\u017Cjoni b\u2019\u017Cero",domain:"Mhux definit",range:"Numru barra l-medda appo\u0121\u0121ata",converter:"Konvertitur tal-unitajiet",quantity:"Kwantit\xE0",length:"Tul",area:"Erja",volume:"Volum",mass:"Massa",time:"\u0126in",temperature:"Temperatura",value:"Valur",from:"Minn",to:"G\u0127al",swap:"Skambja l-unitajiet",useResult:"U\u017Ca fil-kalkulatur",mode:"Modalit\xE0",convert:"Ikkonverti"},ro:{calculator:"Calculator",level:"Nivelul calculatorului",basic:"De baz\u0103",extended:"Extins",scientific:"\u0218tiin\u021Bific",clear:"\u0218terge tot",backspace:"\u0218terge ultimul caracter",equals:"Calculeaz\u0103",percent:"Procent",divide:"\xCEmparte",multiply:"\xCEnmul\u021Be\u0219te",minus:"Minus",plus:"Plus",decimal:"Separator zecimal",open:"Parantez\u0103 deschis\u0103",close:"Parantez\u0103 \xEEnchis\u0103",square:"P\u0103trat",root:"R\u0103d\u0103cin\u0103 p\u0103trat\u0103",power:"Putere",reciprocal:"Reciproc",absolute:"Valoare absolut\u0103",ten:"Puterea lui zece",degrees:"Grade. Comut\u0103 la radiani",radians:"Radiani. Comut\u0103 la grade",syntax:"Verific\u0103 expresia",division:"\xCEmp\u0103r\u021Bire la zero",domain:"Nedefinit",range:"Num\u0103r \xEEn afara intervalului acceptat",converter:"Convertor de unit\u0103\u021Bi",quantity:"Cantitate",length:"Lungime",area:"Arie",volume:"Volum",mass:"Mas\u0103",time:"Timp",temperature:"Temperatur\u0103",value:"Valoare",from:"De la",to:"La",swap:"Schimb\u0103 unit\u0103\u021Bile",useResult:"Folose\u0219te \xEEn calculator",mode:"Mod",convert:"Converte\u0219te"},sk:{calculator:"Kalkula\u010Dka",level:"\xDArove\u0148 kalkula\u010Dky",basic:"Z\xE1kladn\xE1",extended:"Roz\u0161\xEDren\xE1",scientific:"Vedeck\xE1",clear:"Vymaza\u0165 v\u0161etko",backspace:"Odstr\xE1ni\u0165 posledn\xFD znak",equals:"Vypo\u010D\xEDta\u0165",percent:"Percento",divide:"Deli\u0165",multiply:"N\xE1sobi\u0165",minus:"M\xEDnus",plus:"Plus",decimal:"Desatinn\xFD odde\u013Eova\u010D",open:"Otvori\u0165 z\xE1tvorku",close:"Zatvori\u0165 z\xE1tvorku",square:"Druh\xE1 mocnina",root:"Druh\xE1 odmocnina",power:"Mocnina",reciprocal:"Prevr\xE1ten\xE1 hodnota",absolute:"Absol\xFAtna hodnota",ten:"Mocnina desiatich",degrees:"Stupne. Prepn\xFA\u0165 na radi\xE1ny",radians:"Radi\xE1ny. Prepn\xFA\u0165 na stupne",syntax:"Skontrolova\u0165 v\xFDraz",division:"Delenie nulou",domain:"Nedefinovan\xE9",range:"\u010C\xEDslo mimo podporovan\xE9ho rozsahu",converter:"Prevodn\xEDk jednotiek",quantity:"Veli\u010Dina",length:"D\u013A\u017Eka",area:"Plocha",volume:"Objem",mass:"Hmotnos\u0165",time:"\u010Cas",temperature:"Teplota",value:"Hodnota",from:"Z",to:"Do",swap:"Vymeni\u0165 jednotky",useResult:"Pou\u017Ei\u0165 v kalkula\u010Dke",mode:"Re\u017Eim",convert:"Previes\u0165"},sl:{calculator:"Kalkulator",level:"Raven kalkulatorja",basic:"Osnovni",extended:"Raz\u0161irjeni",scientific:"Znanstveni",clear:"Po\u010Disti vse",backspace:"Izbri\u0161i zadnji znak",equals:"Izra\u010Dunaj",percent:"Odstotek",divide:"Deli",multiply:"Mno\u017Ei",minus:"Minus",plus:"Plus",decimal:"Decimalno lo\u010Dilo",open:"Odpri oklepaj",close:"Zapri oklepaj",square:"Kvadrat",root:"Kvadratni koren",power:"Potenca",reciprocal:"Recipro\u010Dna vrednost",absolute:"Absolutna vrednost",ten:"Potenca \u0161tevila deset",degrees:"Stopinje. Preklopi na radiane",radians:"Radiani. Preklopi na stopinje",syntax:"Preveri izraz",division:"Deljenje z ni\u010D",domain:"Nedolo\u010Deno",range:"\u0160tevilo zunaj podprtega obsega",converter:"Pretvornik enot",quantity:"Koli\u010Dina",length:"Dol\u017Eina",area:"Povr\u0161ina",volume:"Prostornina",mass:"Masa",time:"\u010Cas",temperature:"Temperatura",value:"Vrednost",from:"Od",to:"Do",swap:"Zamenjaj enote",useResult:"Uporabi v kalkulatorju",mode:"Na\u010Din",convert:"Pretvori"},sv:{calculator:"Kalkylator",level:"Kalkylatorniv\xE5",basic:"Grundl\xE4ggande",extended:"Ut\xF6kad",scientific:"Vetenskaplig",clear:"Rensa allt",backspace:"Ta bort sista tecknet",equals:"Ber\xE4kna",percent:"Procent",divide:"Dividera",multiply:"Multiplicera",minus:"Minus",plus:"Plus",decimal:"Decimaltecken",open:"\xD6ppna parentes",close:"St\xE4ng parentes",square:"Kvadrat",root:"Kvadratrot",power:"Potens",reciprocal:"Reciprok",absolute:"Absolutbelopp",ten:"Tiopotens",degrees:"Grader. Byt till radianer",radians:"Radianer. Byt till grader",syntax:"Kontrollera uttrycket",division:"Division med noll",domain:"Odefinierat",range:"Talet ligger utanf\xF6r intervallet som st\xF6ds",converter:"Enhetsomvandlare",quantity:"Storhet",length:"L\xE4ngd",area:"Area",volume:"Volym",mass:"Massa",time:"Tid",temperature:"Temperatur",value:"V\xE4rde",from:"Fr\xE5n",to:"Till",swap:"Byt enheter",useResult:"Anv\xE4nd i kalkylatorn",mode:"L\xE4ge",convert:"Omvandla"},nb:{calculator:"Kalkulator",level:"Kalkulatorniv\xE5",basic:"Grunnleggende",extended:"Utvidet",scientific:"Vitenskapelig",clear:"T\xF8m alt",backspace:"Slett siste tegn",equals:"Regn ut",percent:"Prosent",divide:"Del",multiply:"Multipliser",minus:"Minus",plus:"Pluss",decimal:"Desimalskilletegn",open:"\xC5pne parentes",close:"Lukk parentes",square:"Kvadrat",root:"Kvadratrot",power:"Potens",reciprocal:"Resiprok",absolute:"Absoluttverdi",ten:"Tierpotens",degrees:"Grader. Bytt til radianer",radians:"Radianer. Bytt til grader",syntax:"Kontroller uttrykket",division:"Divisjon med null",domain:"Udefinert",range:"Tall utenfor omr\xE5det som st\xF8ttes",converter:"Enhetskonverterer",quantity:"St\xF8rrelse",length:"Lengde",area:"Areal",volume:"Volum",mass:"Masse",time:"Tid",temperature:"Temperatur",value:"Verdi",from:"Fra",to:"Til",swap:"Bytt enheter",useResult:"Bruk i kalkulator",mode:"Modus",convert:"Konverter"},nn:{calculator:"Kalkulator",level:"Kalkulatorniv\xE5",basic:"Grunnleggjande",extended:"Utvida",scientific:"Vitskapleg",clear:"T\xF8m alt",backspace:"Slett siste teikn",equals:"Rekn ut",percent:"Prosent",divide:"Del",multiply:"Multipliser",minus:"Minus",plus:"Pluss",decimal:"Desimalskiljeteikn",open:"Opne parentes",close:"Lukk parentes",square:"Kvadrat",root:"Kvadratrot",power:"Potens",reciprocal:"Resiprok",absolute:"Absoluttverdi",ten:"Tierpotens",degrees:"Gradar. Byt til radianar",radians:"Radianar. Byt til gradar",syntax:"Kontroller uttrykket",division:"Divisjon med null",domain:"Udefinert",range:"Tal utanfor omr\xE5det som er st\xF8tta",converter:"Einingstilomformar",quantity:"Storleik",length:"Lengd",area:"Areal",volume:"Volum",mass:"Masse",time:"Tid",temperature:"Temperatur",value:"Verdi",from:"Fr\xE5",to:"Til",swap:"Byt einingar",useResult:"Bruk i kalkulator",mode:"Modus",convert:"Konverter"},is:{calculator:"Reikniv\xE9l",level:"Stig reikniv\xE9lar",basic:"Einf\xF6ld",extended:"\xCDtarleg",scientific:"V\xEDsindaleg",clear:"Hreinsa allt",backspace:"Ey\xF0a s\xED\xF0asta staf",equals:"Reikna",percent:"Pr\xF3senta",divide:"Deila",multiply:"Margfalda",minus:"M\xEDnus",plus:"Pl\xFAs",decimal:"Komma",open:"Opna sviga",close:"Loka sviga",square:"Ferningur",root:"Kva\xF0ratr\xF3t",power:"Veldi",reciprocal:"Andhverfa",absolute:"Algildi",ten:"T\xEDundarveldi",degrees:"Gr\xE1\xF0ur. Skipta yfir \xED rad\xEDana",radians:"Rad\xEDanar. Skipta yfir \xED gr\xE1\xF0ur",syntax:"Athuga seg\xF0ina",division:"Deiling me\xF0 n\xFAlli",domain:"\xD3skilgreint",range:"Tala utan studds svi\xF0s",converter:"Einingabreytir",quantity:"Magn",length:"Lengd",area:"Flatarm\xE1l",volume:"R\xFAmm\xE1l",mass:"Massi",time:"T\xEDmi",temperature:"Hitastig",value:"Gildi",from:"Fr\xE1",to:"Til",swap:"V\xEDxla einingum",useResult:"Nota \xED reikniv\xE9l",mode:"Hamur",convert:"Umbreyta"},uk:{calculator:"\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440",level:"\u0420\u0456\u0432\u0435\u043D\u044C \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0430",basic:"\u0411\u0430\u0437\u043E\u0432\u0438\u0439",extended:"\u0420\u043E\u0437\u0448\u0438\u0440\u0435\u043D\u0438\u0439",scientific:"\u041D\u0430\u0443\u043A\u043E\u0432\u0438\u0439",clear:"\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438 \u0432\u0441\u0435",backspace:"\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u043E\u0441\u0442\u0430\u043D\u043D\u0456\u0439 \u0441\u0438\u043C\u0432\u043E\u043B",equals:"\u041E\u0431\u0447\u0438\u0441\u043B\u0438\u0442\u0438",percent:"\u0412\u0456\u0434\u0441\u043E\u0442\u043E\u043A",divide:"\u0414\u0456\u043B\u0435\u043D\u043D\u044F",multiply:"\u041C\u043D\u043E\u0436\u0435\u043D\u043D\u044F",minus:"\u0412\u0456\u0434\u043D\u0456\u043C\u0430\u043D\u043D\u044F",plus:"\u0414\u043E\u0434\u0430\u0432\u0430\u043D\u043D\u044F",decimal:"\u0414\u0435\u0441\u044F\u0442\u043A\u043E\u0432\u0438\u0439 \u0440\u043E\u0437\u0434\u0456\u043B\u044C\u043D\u0438\u043A",open:"\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0434\u0443\u0436\u043A\u0443",close:"\u0417\u0430\u043A\u0440\u0438\u0442\u0438 \u0434\u0443\u0436\u043A\u0443",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0439 \u043A\u043E\u0440\u0456\u043D\u044C",power:"\u0421\u0442\u0435\u043F\u0456\u043D\u044C",reciprocal:"\u041E\u0431\u0435\u0440\u043D\u0435\u043D\u0435 \u0447\u0438\u0441\u043B\u043E",absolute:"\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F",ten:"\u0421\u0442\u0435\u043F\u0456\u043D\u044C \u0434\u0435\u0441\u044F\u0442\u0438",degrees:"\u0413\u0440\u0430\u0434\u0443\u0441\u0438. \u041F\u0435\u0440\u0435\u043C\u043A\u043D\u0443\u0442\u0438 \u043D\u0430 \u0440\u0430\u0434\u0456\u0430\u043D\u0438",radians:"\u0420\u0430\u0434\u0456\u0430\u043D\u0438. \u041F\u0435\u0440\u0435\u043C\u043A\u043D\u0443\u0442\u0438 \u043D\u0430 \u0433\u0440\u0430\u0434\u0443\u0441\u0438",syntax:"\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0432\u0438\u0440\u0430\u0437",division:"\u0414\u0456\u043B\u0435\u043D\u043D\u044F \u043D\u0430 \u043D\u0443\u043B\u044C",domain:"\u041D\u0435 \u0432\u0438\u0437\u043D\u0430\u0447\u0435\u043D\u043E",range:"\u0427\u0438\u0441\u043B\u043E \u043F\u043E\u0437\u0430 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0432\u0430\u043D\u0438\u043C \u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D\u043E\u043C",converter:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442\u0435\u0440 \u043E\u0434\u0438\u043D\u0438\u0446\u044C",quantity:"\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u043E\u0432\u0436\u0438\u043D\u0430",area:"\u041F\u043B\u043E\u0449\u0430",volume:"\u041E\u0431\u2019\u0454\u043C",mass:"\u041C\u0430\u0441\u0430",time:"\u0427\u0430\u0441",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0417\u043D\u0430\u0447\u0435\u043D\u043D\u044F",from:"\u0417",to:"\u0414\u043E",swap:"\u041F\u043E\u043C\u0456\u043D\u044F\u0442\u0438 \u043E\u0434\u0438\u043D\u0438\u0446\u0456",useResult:"\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0442\u0438 \u0432 \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0456",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0435\u0440\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0438"},sr:{calculator:"\u041A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",level:"\u041D\u0438\u0432\u043E \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440\u0430",basic:"\u041E\u0441\u043D\u043E\u0432\u043D\u0438",extended:"\u041F\u0440\u043E\u0448\u0438\u0440\u0435\u043D\u0438",scientific:"\u041D\u0430\u0443\u0447\u043D\u0438",clear:"\u041E\u0431\u0440\u0438\u0448\u0438 \u0441\u0432\u0435",backspace:"\u041E\u0431\u0440\u0438\u0448\u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u045A\u0438 \u0437\u043D\u0430\u043A",equals:"\u0418\u0437\u0440\u0430\u0447\u0443\u043D\u0430\u0458",percent:"\u041F\u0440\u043E\u0446\u0435\u043D\u0430\u0442",divide:"\u0414\u0435\u0459\u0435\u045A\u0435",multiply:"\u041C\u043D\u043E\u0436\u0435\u045A\u0435",minus:"\u041E\u0434\u0443\u0437\u0438\u043C\u0430\u045A\u0435",plus:"\u0421\u0430\u0431\u0438\u0440\u0430\u045A\u0435",decimal:"\u0414\u0435\u0446\u0438\u043C\u0430\u043B\u043D\u0438 \u0440\u0430\u0437\u0434\u0435\u043B\u043D\u0438\u043A",open:"\u041E\u0442\u0432\u043E\u0440\u0435\u043D\u0430 \u0437\u0430\u0433\u0440\u0430\u0434\u0430",close:"\u0417\u0430\u0442\u0432\u043E\u0440\u0435\u043D\u0430 \u0437\u0430\u0433\u0440\u0430\u0434\u0430",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438 \u043A\u043E\u0440\u0435\u043D",power:"\u0421\u0442\u0435\u043F\u0435\u043D",reciprocal:"\u0420\u0435\u0446\u0438\u043F\u0440\u043E\u0447\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442",absolute:"\u0410\u043F\u0441\u043E\u043B\u0443\u0442\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442",ten:"\u0421\u0442\u0435\u043F\u0435\u043D \u0431\u0440\u043E\u0458\u0430 \u0434\u0435\u0441\u0435\u0442",degrees:"\u0421\u0442\u0435\u043F\u0435\u043D\u0438. \u041F\u0440\u0435\u0431\u0430\u0446\u0438 \u043D\u0430 \u0440\u0430\u0434\u0438\u0458\u0430\u043D\u0435",radians:"\u0420\u0430\u0434\u0438\u0458\u0430\u043D\u0438. \u041F\u0440\u0435\u0431\u0430\u0446\u0438 \u043D\u0430 \u0441\u0442\u0435\u043F\u0435\u043D\u0435",syntax:"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u0435 \u0438\u0437\u0440\u0430\u0437",division:"\u0414\u0435\u0459\u0435\u045A\u0435 \u043D\u0443\u043B\u043E\u043C",domain:"\u041D\u0435\u0434\u0435\u0444\u0438\u043D\u0438\u0441\u0430\u043D\u043E",range:"\u0411\u0440\u043E\u0458 \u0458\u0435 \u0432\u0430\u043D \u043F\u043E\u0434\u0440\u0436\u0430\u043D\u043E\u0433 \u043E\u043F\u0441\u0435\u0433\u0430",converter:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442\u043E\u0440 \u0458\u0435\u0434\u0438\u043D\u0438\u0446\u0430",quantity:"\u041A\u043E\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u0443\u0436\u0438\u043D\u0430",area:"\u041F\u043E\u0432\u0440\u0448\u0438\u043D\u0430",volume:"\u0417\u0430\u043F\u0440\u0435\u043C\u0438\u043D\u0430",mass:"\u041C\u0430\u0441\u0430",time:"\u0412\u0440\u0435\u043C\u0435",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0412\u0440\u0435\u0434\u043D\u043E\u0441\u0442",from:"\u041E\u0434",to:"\u0414\u043E",swap:"\u0417\u0430\u043C\u0435\u043D\u0438 \u0458\u0435\u0434\u0438\u043D\u0438\u0446\u0435",useResult:"\u041A\u043E\u0440\u0438\u0441\u0442\u0438 \u0443 \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440\u0443",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0440\u0435\u0442\u0432\u043E\u0440\u0438"},sq:{calculator:"Kalkulator",level:"Niveli i kalkulatorit",basic:"Baz\xEB",extended:"I zgjeruar",scientific:"Shkencor",clear:"Pastro t\xEB gjitha",backspace:"Fshi karakterin e fundit",equals:"Llogarit",percent:"P\xEBrqindje",divide:"Pjes\xEBto",multiply:"Shum\xEBzo",minus:"Minus",plus:"Plus",decimal:"Ndar\xEBsi dhjetor",open:"Hap kllap\xEBn",close:"Mbyll kllap\xEBn",square:"Katror",root:"Rr\xEBnja katrore",power:"Fuqi",reciprocal:"Reciprok",absolute:"Vlera absolute",ten:"Fuqia e dhjet\xEBs",degrees:"Grad\xEB. Kalo n\xEB radian\xEB",radians:"Radian\xEB. Kalo n\xEB grad\xEB",syntax:"Kontrollo shprehjen",division:"Pjes\xEBtim me zero",domain:"E pap\xEBrcaktuar",range:"Num\xEBr jasht\xEB intervalit t\xEB mb\xEBshtetur",converter:"Konvertues nj\xEBsish",quantity:"Sasi",length:"Gjat\xEBsi",area:"Sip\xEBrfaqe",volume:"V\xEBllim",mass:"Mas\xEB",time:"Koh\xEB",temperature:"Temperatur\xEB",value:"Vler\xEB",from:"Nga",to:"N\xEB",swap:"Nd\xEBrro nj\xEBsit\xEB",useResult:"P\xEBrdor n\xEB kalkulator",mode:"Modaliteti",convert:"Konverto"},mk:{calculator:"\u041A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",level:"\u041D\u0438\u0432\u043E \u043D\u0430 \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",basic:"\u041E\u0441\u043D\u043E\u0432\u0435\u043D",extended:"\u041F\u0440\u043E\u0448\u0438\u0440\u0435\u043D",scientific:"\u041D\u0430\u0443\u0447\u0435\u043D",clear:"\u0418\u0437\u0431\u0440\u0438\u0448\u0438 \u0441\xE8",backspace:"\u0418\u0437\u0431\u0440\u0438\u0448\u0438 \u0433\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u043E\u0442 \u0437\u043D\u0430\u043A",equals:"\u041F\u0440\u0435\u0441\u043C\u0435\u0442\u0430\u0458",percent:"\u041F\u0440\u043E\u0446\u0435\u043D\u0442",divide:"\u0414\u0435\u043B\u0435\u045A\u0435",multiply:"\u041C\u043D\u043E\u0436\u0435\u045A\u0435",minus:"\u041E\u0434\u0437\u0435\u043C\u0430\u045A\u0435",plus:"\u0421\u043E\u0431\u0438\u0440\u0430\u045A\u0435",decimal:"\u0414\u0435\u0446\u0438\u043C\u0430\u043B\u0435\u043D \u0440\u0430\u0437\u0434\u0435\u043B\u0443\u0432\u0430\u0447",open:"\u041E\u0442\u0432\u043E\u0440\u0435\u043D\u0430 \u0437\u0430\u0433\u0440\u0430\u0434\u0430",close:"\u0417\u0430\u0442\u0432\u043E\u0440\u0435\u043D\u0430 \u0437\u0430\u0433\u0440\u0430\u0434\u0430",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u0435\u043D \u043A\u043E\u0440\u0435\u043D",power:"\u0421\u0442\u0435\u043F\u0435\u043D",reciprocal:"\u0420\u0435\u0446\u0438\u043F\u0440\u043E\u0447\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442",absolute:"\u0410\u043F\u0441\u043E\u043B\u0443\u0442\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442",ten:"\u0421\u0442\u0435\u043F\u0435\u043D \u043D\u0430 \u0434\u0435\u0441\u0435\u0442",degrees:"\u0421\u0442\u0435\u043F\u0435\u043D\u0438. \u041F\u0440\u0435\u0444\u0440\u043B\u0438 \u043D\u0430 \u0440\u0430\u0434\u0438\u0458\u0430\u043D\u0438",radians:"\u0420\u0430\u0434\u0438\u0458\u0430\u043D\u0438. \u041F\u0440\u0435\u0444\u0440\u043B\u0438 \u043D\u0430 \u0441\u0442\u0435\u043F\u0435\u043D\u0438",syntax:"\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u0442\u0435 \u0433\u043E \u0438\u0437\u0440\u0430\u0437\u043E\u0442",division:"\u0414\u0435\u043B\u0435\u045A\u0435 \u0441\u043E \u043D\u0443\u043B\u0430",domain:"\u041D\u0435\u0434\u0435\u0444\u0438\u043D\u0438\u0440\u0430\u043D\u043E",range:"\u0411\u0440\u043E\u0458\u043E\u0442 \u0435 \u043D\u0430\u0434\u0432\u043E\u0440 \u043E\u0434 \u043F\u043E\u0434\u0434\u0440\u0436\u0430\u043D\u0438\u043E\u0442 \u043E\u043F\u0441\u0435\u0433",converter:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442\u043E\u0440 \u043D\u0430 \u0435\u0434\u0438\u043D\u0438\u0446\u0438",quantity:"\u041A\u043E\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u043E\u043B\u0436\u0438\u043D\u0430",area:"\u041F\u043E\u0432\u0440\u0448\u0438\u043D\u0430",volume:"\u0412\u043E\u043B\u0443\u043C\u0435\u043D",mass:"\u041C\u0430\u0441\u0430",time:"\u0412\u0440\u0435\u043C\u0435",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0412\u0440\u0435\u0434\u043D\u043E\u0441\u0442",from:"\u041E\u0434",to:"\u0414\u043E",swap:"\u0417\u0430\u043C\u0435\u043D\u0438 \u0435\u0434\u0438\u043D\u0438\u0446\u0438",useResult:"\u041A\u043E\u0440\u0438\u0441\u0442\u0438 \u0432\u043E \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0440\u0435\u0442\u0432\u043E\u0440\u0438"},bs:{calculator:"Kalkulator",level:"Nivo kalkulatora",basic:"Osnovni",extended:"Pro\u0161ireni",scientific:"Nau\u010Dni",clear:"Obri\u0161i sve",backspace:"Obri\u0161i posljednji znak",equals:"Izra\u010Dunaj",percent:"Procenat",divide:"Podijeli",multiply:"Pomno\u017Ei",minus:"Minus",plus:"Plus",decimal:"Decimalni separator",open:"Otvori zagradu",close:"Zatvori zagradu",square:"Kvadrat",root:"Kvadratni korijen",power:"Stepen",reciprocal:"Recipro\u010Dna vrijednost",absolute:"Apsolutna vrijednost",ten:"Stepen broja deset",degrees:"Stepeni. Prebaci na radijane",radians:"Radijani. Prebaci na stepene",syntax:"Provjeri izraz",division:"Dijeljenje nulom",domain:"Nedefinisano",range:"Broj izvan podr\u017Eanog raspona",converter:"Pretvara\u010D jedinica",quantity:"Veli\u010Dina",length:"Du\u017Eina",area:"Povr\u0161ina",volume:"Zapremina",mass:"Masa",time:"Vrijeme",temperature:"Temperatura",value:"Vrijednost",from:"Od",to:"Do",swap:"Zamijeni jedinice",useResult:"Koristi u kalkulatoru",mode:"Re\u017Eim",convert:"Pretvori"},cnr:{calculator:"Kalkulator",level:"Nivo kalkulatora",basic:"Osnovni",extended:"Pro\u0161ireni",scientific:"Nau\u010Dni",clear:"Obri\u0161i sve",backspace:"Obri\u0161i posljednji znak",equals:"Izra\u010Dunaj",percent:"Procenat",divide:"Podijeli",multiply:"Pomno\u017Ei",minus:"Minus",plus:"Plus",decimal:"Decimalni separator",open:"Otvori zagradu",close:"Zatvori zagradu",square:"Kvadrat",root:"Kvadratni korijen",power:"Stepen",reciprocal:"Recipro\u010Dna vrijednost",absolute:"Apsolutna vrijednost",ten:"Stepen broja deset",degrees:"Stepeni. Prebaci na radijane",radians:"Radijani. Prebaci na stepene",syntax:"Provjeri izraz",division:"Dijeljenje nulom",domain:"Nedefinisano",range:"Broj izvan podr\u017Eanog raspona",converter:"Pretvara\u010D jedinica",quantity:"Veli\u010Dina",length:"Du\u017Eina",area:"Povr\u0161ina",volume:"Zapremina",mass:"Masa",time:"Vrijeme",temperature:"Temperatura",value:"Vrijednost",from:"Od",to:"Do",swap:"Zamijeni jedinice",useResult:"Koristi u kalkulatoru",mode:"Re\u017Eim",convert:"Pretvori"},lb:{calculator:"Rechner",level:"Recherniveau",basic:"Basis",extended:"Erweidert",scientific:"W\xEBssenschaftlech",clear:"Alles l\xE4schen",backspace:"Leschte Charakter l\xE4schen",equals:"Rechnen",percent:"Prozent",divide:"Deelen",multiply:"Multipliz\xE9ieren",minus:"Minus",plus:"Plus",decimal:"Dezimalseparator",open:"Klammer op",close:"Klammer zou",square:"Quadrat",root:"Quadratwuerzel",power:"Potenz",reciprocal:"Kehrw\xE4ert",absolute:"Absolutw\xE4ert",ten:"Z\xE9ngerpotez",degrees:"Grad. Op Radiant wiesselen",radians:"Radiant. Op Grad wiesselen",syntax:"Ausdrock iwwerpr\xE9iwen",division:"Divisioun duerch Null",domain:"Net defin\xE9iert",range:"Zuel ausserhalb vum \xEBnnerst\xEBtzte Ber\xE4ich",converter:"Eenheets\xEBmrechner",quantity:"Quantit\xE9it",length:"L\xE4ngt",area:"Fl\xE4ch",volume:"Volume",mass:"Mass",time:"Z\xE4it",temperature:"Temperatur",value:"W\xE4ert",from:"Vun",to:"Op",swap:"Eenheeten tauschen",useResult:"Am Rechner benotzen",mode:"Modus",convert:"\xCBmrechnen"},be:{calculator:"\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u0430\u0440",level:"\u0423\u0437\u0440\u043E\u0432\u0435\u043D\u044C \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u0430\u0440\u0430",basic:"\u0411\u0430\u0437\u0430\u0432\u044B",extended:"\u041F\u0430\u0448\u044B\u0440\u0430\u043D\u044B",scientific:"\u041D\u0430\u0432\u0443\u043A\u043E\u0432\u044B",clear:"\u0410\u0447\u044B\u0441\u0446\u0456\u0446\u044C \u0443\u0441\u0451",backspace:"\u0412\u044B\u0434\u0430\u043B\u0456\u0446\u044C \u0430\u043F\u043E\u0448\u043D\u0456 \u0441\u0456\u043C\u0432\u0430\u043B",equals:"\u0412\u044B\u043B\u0456\u0447\u044B\u0446\u044C",percent:"\u041F\u0440\u0430\u0446\u044D\u043D\u0442",divide:"\u0414\u0437\u044F\u043B\u0435\u043D\u043D\u0435",multiply:"\u041C\u043D\u043E\u0436\u0430\u043D\u043D\u0435",minus:"\u0410\u0434\u043D\u0456\u043C\u0430\u043D\u043D\u0435",plus:"\u0421\u043A\u043B\u0430\u0434\u0430\u043D\u043D\u0435",decimal:"\u0414\u0437\u0435\u0441\u044F\u0442\u043A\u043E\u0432\u044B \u0440\u0430\u0437\u0434\u0437\u044F\u043B\u044F\u043B\u044C\u043D\u0456\u043A",open:"\u0410\u0434\u043A\u0440\u044B\u0446\u044C \u0434\u0443\u0436\u043A\u0443",close:"\u0417\u0430\u043A\u0440\u044B\u0446\u044C \u0434\u0443\u0436\u043A\u0443",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u044B \u043A\u043E\u0440\u0430\u043D\u044C",power:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C",reciprocal:"\u0417\u0432\u0430\u0440\u043E\u0442\u043D\u0430\u044F \u0432\u0435\u043B\u0456\u0447\u044B\u043D\u044F",absolute:"\u0410\u0431\u0441\u0430\u043B\u044E\u0442\u043D\u0430\u0435 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435",ten:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C \u0434\u0437\u0435\u0441\u044F\u0446\u0456",degrees:"\u0413\u0440\u0430\u0434\u0443\u0441\u044B. \u041F\u0435\u0440\u0430\u043A\u043B\u044E\u0447\u044B\u0446\u044C \u043D\u0430 \u0440\u0430\u0434\u044B\u044F\u043D\u044B",radians:"\u0420\u0430\u0434\u044B\u044F\u043D\u044B. \u041F\u0435\u0440\u0430\u043A\u043B\u044E\u0447\u044B\u0446\u044C \u043D\u0430 \u0433\u0440\u0430\u0434\u0443\u0441\u044B",syntax:"\u041F\u0440\u0430\u0432\u0435\u0440\u0446\u0435 \u0432\u044B\u0440\u0430\u0437",division:"\u0414\u0437\u044F\u043B\u0435\u043D\u043D\u0435 \u043D\u0430 \u043D\u0443\u043B\u044C",domain:"\u041D\u0435 \u0432\u044B\u0437\u043D\u0430\u0447\u0430\u043D\u0430",range:"\u041B\u0456\u043A \u043F\u0430-\u0437\u0430 \u043F\u0430\u0434\u0442\u0440\u044B\u043C\u043B\u0456\u0432\u0430\u0435\u043C\u044B\u043C \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D\u0430\u043C",converter:"\u041A\u0430\u043D\u0432\u0435\u0440\u0442\u0430\u0440 \u0430\u0434\u0437\u0456\u043D\u0430\u043A",quantity:"\u0412\u0435\u043B\u0456\u0447\u044B\u043D\u044F",length:"\u0414\u0430\u045E\u0436\u044B\u043D\u044F",area:"\u041F\u043B\u043E\u0448\u0447\u0430",volume:"\u0410\u0431\u2019\u0451\u043C",mass:"\u041C\u0430\u0441\u0430",time:"\u0427\u0430\u0441",temperature:"\u0422\u044D\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0417\u043D\u0430\u0447\u044D\u043D\u043D\u0435",from:"\u0417",to:"\u0414\u0430",swap:"\u041F\u0430\u043C\u044F\u043D\u044F\u0446\u044C \u0430\u0434\u0437\u0456\u043D\u043A\u0456",useResult:"\u0412\u044B\u043A\u0430\u0440\u044B\u0441\u0442\u0430\u0446\u044C \u0443 \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u0430\u0440\u044B",mode:"\u0420\u044D\u0436\u044B\u043C",convert:"\u041F\u0435\u0440\u0430\u045E\u0442\u0432\u0430\u0440\u044B\u0446\u044C"},ca:{calculator:"Calculadora",level:"Nivell de la calculadora",basic:"B\xE0sic",extended:"Ampliat",scientific:"Cient\xEDfic",clear:"Esborra-ho tot",backspace:"Suprimeix l'\xFAltim car\xE0cter",equals:"Calcula",percent:"Percentatge",divide:"Divideix",multiply:"Multiplica",minus:"Menys",plus:"M\xE9s",decimal:"Separador decimal",open:"Obre par\xE8ntesi",close:"Tanca par\xE8ntesi",square:"Quadrat",root:"Arrel quadrada",power:"Pot\xE8ncia",reciprocal:"Rec\xEDproc",absolute:"Valor absolut",ten:"Pot\xE8ncia de deu",degrees:"Graus. Canvia a radians",radians:"Radians. Canvia a graus",syntax:"Comprova l'expressi\xF3",division:"Divisi\xF3 per zero",domain:"Indefinit",range:"Nombre fora de l'interval adm\xE8s",converter:"Convertidor d'unitats",quantity:"Quantitat",length:"Longitud",area:"\xC0rea",volume:"Volum",mass:"Massa",time:"Temps",temperature:"Temperatura",value:"Valor",from:"De",to:"A",swap:"Canvia les unitats",useResult:"Utilitza a la calculadora",mode:"Mode",convert:"Converteix"},gl:{calculator:"Calculadora",level:"Nivel da calculadora",basic:"B\xE1sico",extended:"Ampliado",scientific:"Cient\xEDfico",clear:"Limpar todo",backspace:"Eliminar o \xFAltimo car\xE1cter",equals:"Calcular",percent:"Porcentaxe",divide:"Dividir",multiply:"Multiplicar",minus:"Menos",plus:"M\xE1is",decimal:"Separador decimal",open:"Abrir par\xE9ntese",close:"Pechar par\xE9ntese",square:"Cadrado",root:"Ra\xEDz cadrada",power:"Potencia",reciprocal:"Rec\xEDproco",absolute:"Valor absoluto",ten:"Potencia de dez",degrees:"Graos. Cambiar a radianes",radians:"Radianes. Cambiar a graos",syntax:"Comprobar a expresi\xF3n",division:"Divisi\xF3n por cero",domain:"Indefinido",range:"N\xFAmero f\xF3ra do intervalo admitido",converter:"Conversor de unidades",quantity:"Cantidade",length:"Lonxitude",area:"\xC1rea",volume:"Volume",mass:"Masa",time:"Tempo",temperature:"Temperatura",value:"Valor",from:"De",to:"A",swap:"Cambiar unidades",useResult:"Usar na calculadora",mode:"Modo",convert:"Converter"},ms:{calculator:"Kalkulator",level:"Aras kalkulator",basic:"Asas",extended:"Lanjutan",scientific:"Saintifik",clear:"Kosongkan semua",backspace:"Padam aksara terakhir",equals:"Kira",percent:"Peratus",divide:"Bahagi",multiply:"Darab",minus:"Tolak",plus:"Tambah",decimal:"Pemisah perpuluhan",open:"Buka kurungan",close:"Tutup kurungan",square:"Kuasa dua",root:"Punca kuasa dua",power:"Kuasa",reciprocal:"Salingan",absolute:"Nilai mutlak",ten:"Kuasa sepuluh",degrees:"Darjah. Tukar kepada radian",radians:"Radian. Tukar kepada darjah",syntax:"Semak ungkapan",division:"Pembahagian dengan sifar",domain:"Tidak tertakrif",range:"Nombor di luar julat yang disokong",converter:"Penukar unit",quantity:"Kuantiti",length:"Panjang",area:"Luas",volume:"Isi padu",mass:"Jisim",time:"Masa",temperature:"Suhu",value:"Nilai",from:"Daripada",to:"Kepada",swap:"Tukar kedudukan unit",useResult:"Guna dalam kalkulator",mode:"Mod",convert:"Tukar unit"},he:{calculator:"\u05DE\u05D7\u05E9\u05D1\u05D5\u05DF",level:"\u05E8\u05DE\u05EA \u05D4\u05DE\u05D7\u05E9\u05D1\u05D5\u05DF",basic:"\u05D1\u05E1\u05D9\u05E1\u05D9",extended:"\u05DE\u05D5\u05E8\u05D7\u05D1",scientific:"\u05DE\u05D3\u05E2\u05D9",clear:"\u05E0\u05E7\u05D4 \u05D4\u05DB\u05D5\u05DC",backspace:"\u05DE\u05D7\u05E7 \u05D0\u05EA \u05D4\u05EA\u05D5 \u05D4\u05D0\u05D7\u05E8\u05D5\u05DF",equals:"\u05D7\u05E9\u05D1",percent:"\u05D0\u05D7\u05D5\u05D6",divide:"\u05D7\u05DC\u05E7",multiply:"\u05DB\u05E4\u05D5\u05DC",minus:"\u05DE\u05D9\u05E0\u05D5\u05E1",plus:"\u05E4\u05DC\u05D5\u05E1",decimal:"\u05DE\u05E4\u05E8\u05D9\u05D3 \u05E2\u05E9\u05E8\u05D5\u05E0\u05D9",open:"\u05E4\u05EA\u05D7 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD",close:"\u05E1\u05D2\u05D5\u05E8 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD",square:"\u05D4\u05E2\u05DC\u05D4 \u05D1\u05E8\u05D9\u05D1\u05D5\u05E2",root:"\u05E9\u05D5\u05E8\u05E9 \u05E8\u05D9\u05D1\u05D5\u05E2\u05D9",power:"\u05D7\u05D6\u05E7\u05D4",reciprocal:"\u05D4\u05D5\u05E4\u05DB\u05D9",absolute:"\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8",ten:"\u05D7\u05D6\u05E7\u05D4 \u05E9\u05DC \u05E2\u05E9\u05E8",degrees:"\u05DE\u05E2\u05DC\u05D5\u05EA. \u05E2\u05D1\u05D5\u05E8 \u05DC\u05E8\u05D3\u05D9\u05D0\u05E0\u05D9\u05DD",radians:"\u05E8\u05D3\u05D9\u05D0\u05E0\u05D9\u05DD. \u05E2\u05D1\u05D5\u05E8 \u05DC\u05DE\u05E2\u05DC\u05D5\u05EA",syntax:"\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D1\u05D9\u05D8\u05D5\u05D9",division:"\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05D0\u05E4\u05E1",domain:"\u05DC\u05D0 \u05DE\u05D5\u05D2\u05D3\u05E8",range:"\u05D4\u05DE\u05E1\u05E4\u05E8 \u05DE\u05D7\u05D5\u05E5 \u05DC\u05D8\u05D5\u05D5\u05D7 \u05D4\u05E0\u05EA\u05DE\u05DA",converter:"\u05DE\u05DE\u05D9\u05E8 \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA",quantity:"\u05D2\u05D5\u05D3\u05DC",length:"\u05D0\u05D5\u05E8\u05DA",area:"\u05E9\u05D8\u05D7",volume:"\u05E0\u05E4\u05D7",mass:"\u05DE\u05E1\u05D4",time:"\u05D6\u05DE\u05DF",temperature:"\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4",value:"\u05E2\u05E8\u05DA",from:"\u05DE\u05BE",to:"\u05DC\u05BE",swap:"\u05D4\u05D7\u05DC\u05E3 \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA",useResult:"\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05DE\u05D7\u05E9\u05D1\u05D5\u05DF",mode:"\u05DE\u05E6\u05D1",convert:"\u05D4\u05DE\u05E8"}},K3=["en-US","en-GB","en-CA","en-AU","en-IN","fr","es","de-DE","de-AT","de-CH","pt-PT","pt-BR","ru","it","pl","zh-Hans","zh-Hant","hi","ar","bn","ur","id","fa","ja","te","tr","vi","ko","bg","hr","cs","da","nl","et","fi","el","hu","ga","lv","lt","mt","ro","sk","sl","sv","nb","nn","is","uk","sr","sq","mk","bs","cnr","lb","be","ca","gl","ms","he"],Bt="en-US",G3=K3.filter(e=>e!==Bt),Z3={en:Bt,de:"de-DE",pt:"pt-BR",zh:"zh-Hans"},X3=new Set(["ar","fa","he","ur"]);function Q3(e){return wl(e,Bt,G3)}function $0(e){return X3.has(e)?"rtl":"ltr"}function S0(e,t){return e[t]??e[Bt]}function P0(e,t){const u={_:e[Bt][t]};for(const[i,r]of Object.entries(e))u[i]=r[t];for(const[i,r]of Object.entries(Z3))u[i]=S0(e,r)[t];return u}var z0=new Map;function J3(e,t=e){const u=`${e}/${t}`,i=z0.get(u);if(i)return i;let r=[e];try{r=[...Intl.getCanonicalLocales(t.replaceAll("_","-")),e]}catch{}const s=new Intl.NumberFormat(r,{useGrouping:!1}),a=s.formatToParts(1.1).find(p=>p.type==="decimal")?.value??".",n=Array.from({length:10},(p,l)=>s.format(l)),o=new Map([[a,"."],["\u066B","."]]);for(const p of[n,Array.from("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"),Array.from("\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9")])p.forEach((l,h)=>o.set(l,String(h)));const c={decimal:a,digits:n,normalize:p=>Array.from(p,l=>o.get(l)??l).join("")};return z0.set(u,c),c}var Y3=["basic","extended","scientific"].map(e=>({value:e,label:P0(Oi,e)})),em="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 3h7.3A1.5 1.5 0 0 1 15 4.5v7a1.5 1.5 0 0 1-1.5 1.5H6.2L1 8z"/><path d="m7.5 6 4 4m0-4-4 4"/></svg>'),tm=[{key:"clear",face:"AC",label:"clear",tone:"utility"},{key:"backspace",icon:em,label:"backspace",tone:"utility"},{key:"%",label:"percent",tone:"utility"},{key:"/",face:"\xF7",label:"divide",tone:"operator"},{key:"7"},{key:"8"},{key:"9"},{key:"*",face:"\xD7",label:"multiply",tone:"operator"},{key:"4"},{key:"5"},{key:"6"},{key:"-",face:"\u2212",label:"minus",tone:"operator"},{key:"1"},{key:"2"},{key:"3"},{key:"+",label:"plus",tone:"operator"},{key:"0"},{key:".",label:"decimal"},{key:"=",label:"equals",tone:"equals"}],um=[{key:"(",label:"open"},{key:")",label:"close"},{key:"square",face:"x\xB2",label:"square"},{key:"sqrt(",face:"\u221A",label:"root"},{key:"pi",face:"\u03C0"},{key:"^",face:"x\u02B8",label:"power"},{key:"inv(",face:"1/x",label:"reciprocal"},{key:"abs(",face:"|x|",label:"absolute"}],im=[{key:"sin(",face:"sin"},{key:"cos(",face:"cos"},{key:"tan(",face:"tan"},{key:"e"},{key:"log(",face:"log"},{key:"ln(",face:"ln"},{key:"exp(",face:"e\u02E3"},{key:"pow10(",face:"10\u02E3",label:"ten"}],rm={Enter:"=",Escape:"clear",Delete:"clear",Backspace:"backspace",",":".","\u2212":"-","\xD7":"*","\xF7":"/",\u03C0:"pi"},sm={pi:"\u03C0",sqrt:"\u221A",pow10:"10^",inv:"1\xF7","*":"\xD7","/":"\xF7","-":"\u2212"},O0,T0,j0,R0,M0,N0,L0,q0,Ti,V0,S,ji,Ri,Mi,Ni,Li,qi,Vi,Ii;V0=[gp("webwriter-applet-calculator")];var Z=class extends(Ti=sp(gl,{level:{type:"select",default:"basic",label:P0(Oi,"level"),options:[...Y3]}}),q0=[T()],L0=[T()],N0=[T()],M0=[T()],R0=[T()],j0=[T()],T0=[T()],O0=[Q(".calculator")],Ti){constructor(){super(...arguments),Ee(this,ji,N(S,8,this,fu)),N(S,11,this),Ee(this,Ri,N(S,12,this,"deg")),N(S,15,this),Ee(this,Mi,N(S,16,this,"calculate")),N(S,19,this),Ee(this,Ni,N(S,20,this,"length")),N(S,23,this),Ee(this,Li,N(S,24,this,"cm")),N(S,27,this),Ee(this,qi,N(S,28,this,"m")),N(S,31,this),Ee(this,Vi,N(S,32,this,"")),N(S,35,this),Ee(this,Ii,N(S,36,this,null)),N(S,39,this)}get locale(){return Q3(this.lang)}get labels(){return S0(Oi,this.locale)}get numbers(){return J3(this.locale,this.lang)}get keys(){const e=this.level;return[...e==="basic"?[]:um,...e==="scientific"?im:[],...tm]}willUpdate(e){super.willUpdate(e),e.has("level")&&(this.calculation=fu,this.angle="deg")}updated(e){super.updated(e);for(const t of this.renderRoot.querySelectorAll(".line"))t.scrollLeft=t.scrollWidth}pretty(e){const t=e.replace(/pi|sqrt|pow10|inv|[*\/-]/g,r=>sm[r]),{decimal:u,digits:i}=this.numbers;return t.replace(/[0-9.]/g,r=>r==="."?u:i[Number(r)])}renderNumber(e){const[t,u]=e.split("e");return u===void 0?this.pretty(t):C`<span class="scientific-number">${this.pretty(t)} × 10<sup>${this.pretty(String(Number(u)))}</sup></span>`}press(e,t){this.calculation=k0(this.calculation,e,this.angle),t&&t.detail>0&&this.surface?.focus({preventScroll:!0})}keyDown(e){if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.key==="Enter"&&e.target!==this.surface)return;const t=this.numbers.normalize(e.key),u=rm[t]??t;this.keys.some(i=>i.key===u)&&(e.preventDefault(),e.stopPropagation(),this.press(u))}changeAngle(e){this.angle=this.angle==="deg"?"rad":"deg",this.calculation.result!==void 0&&(this.calculation=k0({expression:this.calculation.expression},"=",this.angle)),e.detail>0&&this.surface?.focus({preventScroll:!0})}renderKey(e){const t=e.face??this.pretty(e.key),u=e.label?this.labels[e.label]:t,i=e.icon?C`<sl-icon .src=${e.icon}></sl-icon>`:t;return C`<sl-button class="key ${e.tone??(e.key.length>1?"function":"")}" data-key=${e.key}
			type="button" size="small" variant=${e.tone==="equals"?"primary":"default"} title=${u}
			@click=${r=>this.press(e.key,r)}>
			${e.label?C`<span aria-hidden="true">${i}</span><span class="sr-only">${u}</span>`:i}
		</sl-button>`}renderConverter(){const e=this.locale,t=this.labels,u=F0(this.quantity),i=H3(this.numbers.normalize(this.amount),this.quantity,this.from,this.to),r=Uu(u,s=>s,s=>C`<sl-option value=${s}>${s}</sl-option>`);return C`<section class="converter" aria-label=${t.converter}>
			<sl-select size="small" hoist .value=${this.quantity} @sl-change=${s=>{this.quantity=s.currentTarget.value,[this.from,this.to]=F0(this.quantity)}}>
				${vu(t.quantity)}
				${Uu(U3,s=>`${e}:${s}`,s=>C`<sl-option value=${s}>${t[s]}</sl-option>`)}</sl-select>
			<sl-input size="small" inputmode="decimal" .value=${this.amount} @sl-input=${s=>{this.amount=s.currentTarget.value}}>
				${vu(t.value)}
			</sl-input>
			<div class="unit-pair">
				<sl-select size="small" hoist .value=${this.from}
					@sl-change=${s=>this.from=s.currentTarget.value}>
					${vu(t.from)}${r}</sl-select>
				<sl-button type="button" size="small" aria-label=${t.swap}
					@click=${()=>{[this.from,this.to]=[this.to,this.from]}}>⇄</sl-button>
				<sl-select size="small" hoist .value=${this.to}
					@sl-change=${s=>this.to=s.currentTarget.value}>
					${vu(t.to)}${r}</sl-select>
			</div>
			<output class="conversion-result" dir="ltr" aria-live="polite">${i===void 0?"\u2014":C`${this.renderNumber(D0(i))} ${this.to}`}</output>
			${i===void 0?x:C`<sl-button type="button" size="small" @click=${()=>{this.calculation={expression:"",result:i},this.mode="calculate",this.updateComplete.then(()=>this.surface?.focus({preventScroll:!0}))}}>${t.useResult}</sl-button>`}
		</section>`}render(){const e=(t,u)=>C`
			<sl-button type="button" size="small" variant=${this.mode===t?"primary":"default"}
				aria-pressed=${this.mode===t} @click=${()=>{this.mode=t}}>${u}</sl-button>`;return C`<div class="applet" lang=${this.locale} dir=${$0(this.locale)} contenteditable="false" data-ww-capture-selection="false">
			<sl-button-group class="mode" label=${this.labels.mode}>
				${e("calculate",this.labels.equals)}
				${e("convert",this.labels.convert)}
			</sl-button-group>
			${this.mode==="calculate"?this.renderCalculator():this.renderConverter()}
		</div>`}renderCalculator(){const{expression:e,result:t,error:u}=this.calculation,i=u?this.pretty(e):t===void 0||!e?"":`${this.pretty(e)} =`,r=t===void 0?void 0:D0(t),s=u?this.labels[u]:this.pretty(r??(e||"0")),a=this.angle==="deg"?this.labels.degrees:this.labels.radians;return C`
			<section class="calculator" tabindex="0" aria-label=${this.labels.calculator}
				data-ww-capture-selection="false" @keydown=${this.keyDown}>
				<div class="display" dir="ltr">
					<div class="display-top">
						${this.level==="scientific"?C`<sl-button class="angle" type="button" size="small" pill title=${a} @click=${this.changeAngle}>
							<span aria-hidden="true">${this.angle.toUpperCase()}</span><span class="sr-only">${a}</span>
						</sl-button>`:x}
						<span class="line tape" title=${i}>${i}</span>
					</div>
					<output class="line answer ${u?"error":""}" dir=${u?$0(this.locale):"ltr"} aria-live="polite" title=${s}>
						${r===void 0?s:this.renderNumber(r)}</output>
				</div>
				<div class="keys" dir="ltr">${this.keys.map(n=>this.renderKey(n))}</div>
			</section>
		`}};S=X0(Ti),ji=new WeakMap,Ri=new WeakMap,Mi=new WeakMap,Ni=new WeakMap,Li=new WeakMap,qi=new WeakMap,Vi=new WeakMap,Ii=new WeakMap,pe(S,4,"calculation",q0,Z,ji),pe(S,4,"angle",L0,Z,Ri),pe(S,4,"mode",N0,Z,Mi),pe(S,4,"quantity",M0,Z,Ni),pe(S,4,"from",R0,Z,Li),pe(S,4,"to",j0,Z,qi),pe(S,4,"amount",T0,Z,Vi),pe(S,4,"surface",O0,Z,Ii),Z=pe(S,0,"WebwriterAppletCalculator",V0,Z),Gi(Z,"scopedElements",{"sl-button":$,"sl-button-group":Et,"sl-icon":K,"sl-spinner":li,"sl-input":_,"sl-select":k,"sl-option":ee,"sl-tag":xe}),Gi(Z,"styles",[W3,I3,L`
		:host {
			inline-size: 13rem;
			block-size: 21.5rem;
			resize: none;
			min-inline-size: min(10rem, 100%);
			min-block-size: 10rem;
		}

		.applet { flex: 1; min-inline-size: 0; display: flex; flex-direction: column; }
		.mode { align-self: start; max-inline-size: calc(100% - 10px); margin: 4px 5px 0; }
		.mode sl-button { min-inline-size: 0; }
		.mode sl-button::part(label), .converter > sl-button::part(label) {
			white-space: normal; overflow-wrap: anywhere; line-height: 1.15;
		}
		.mode sl-button::part(base), .converter > sl-button::part(base) { block-size: auto; }
		.converter { padding: 5px; display: grid; align-content: start; gap: 4px; }
		.unit-pair { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: 4px; align-items: end; }
		.conversion-result {
			box-sizing: border-box; min-width: 0; padding: 3px 5px; border-radius: 4px;
			background: #fff; border: 1px solid var(--applet-border);
			font: .825rem/1.3 ui-monospace, monospace; overflow-wrap: anywhere;
		}

		.calculator {
			box-sizing: border-box;
			min-inline-size: 0;
			flex: 1;
			display: grid;
			grid-template-rows: auto 1fr;
			gap: 4px;
			padding: 5px 5px 7px;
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
			min-block-size: 44px;
			padding: 3px 5px;
			border: 1px solid var(--applet-border);
			border-radius: 5px;
			background: #fff;
			box-shadow: inset 0 1px 2px #202e3d0d;
			font: .875rem/1.25 ui-monospace, monospace;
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
		.scientific-number { white-space: nowrap; }
		.answer .scientific-number { font-size: .9em; }
		.scientific-number sup { font-size: .7em; line-height: 0; }
		.error { color: #aa2727; font: 600 .75rem/1.25 system-ui, sans-serif; white-space: normal; }

		.angle::part(base) {
			min-block-size: 19px;
			font: 600 .65rem/1 system-ui, sans-serif;
			color: #075881;
			border-color: #b2d9ef;
			background: #eef8fd;
		}
		.angle { --applet-button-padding: 5px; }

		.keys {
			min-inline-size: 0;
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr));
			grid-auto-rows: minmax(var(--sl-input-height-small), 1fr);
			gap: 3px;
		}

		.key { --applet-button-padding: 2px; min-inline-size: 0; min-block-size: 0; }
		.key::part(base) {
			inline-size: 100%;
			block-size: 100%;
			min-block-size: 0;
			align-items: center;
			justify-content: center;
			border-radius: 5px;
			box-shadow: 0 1px 2px #202e3d19;
			font-size: .8125rem;
			line-height: 1;
			font-weight: 600;
		}
		.key sl-icon { display: block; font-size: 1rem; }
		.key[data-key="0"] { grid-column: span 2; }
		.operator::part(base), .utility::part(base), .function::part(base) {
			background: #f4f8fa;
			color: #24445a;
		}
		.operator::part(base) { font-size: .9375rem; color: #08618f; }
		.function::part(base) { font-size: .75rem; }
		.key:not(.equals):hover::part(base) { background: #eaf4f9; border-color: #9bc8de; }
		.key:active::part(base) { box-shadow: inset 0 1px 2px #202e3d24; }
	`]),N(S,1,Z);export{Z as WebwriterAppletCalculator};/*! Bundled license information:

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
lit-html/directives/unsafe-html.js:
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
