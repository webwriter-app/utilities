var Zl=Object.create,Ht=Object.defineProperty,Xl=Object.getOwnPropertyDescriptor,Yl=Object.getOwnPropertyNames,Oi=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),ct=t=>{throw TypeError(t)},zi=(t,e,i)=>e in t?Ht(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,ji=(t,e)=>Ht(t,"name",{value:e,configurable:!0}),g=(t,e)=>function(){return t&&(e=(0,t[Yl(t)[0]])(t=0)),e},f=(t,e)=>{for(var i in e)Ht(t,i,{get:e[i],enumerable:!0})},Ql=t=>[,,,Zl(t?.[Oi("metadata")]??null)],Fi=["class","method","getter","setter","accessor","field","value","get","set"],At=t=>t!==void 0&&typeof t!="function"?ct("Function expected"):t,tu=(t,e,i,r,s)=>({kind:Fi[t],name:e,metadata:r,addInitializer:a=>i._?ct("Already initialized"):s.push(At(a||null))}),eu=(t,e)=>zi(e,Oi("metadata"),t[3]),L=(t,e,i,r)=>{for(var s=0,a=t[e>>1],n=a&&a.length;s<n;s++)e&1?a[s].call(i):r=a[s].call(i,r);return r},tt=(t,e,i,r,s,a)=>{var n,o,l,d,m,u=e&7,p=!!(e&8),h=!!(e&16),w=u>3?t.length+1:u?p?1:2:0,C=Fi[u+5],A=u>3&&(t[w-1]=[]),$=t[w]||(t[w]=[]),D=u&&(!h&&!p&&(s=s.prototype),u<5&&(u>3||!h)&&Xl(u<4?s:{get[i](){return Ti(this,a)},set[i](j){return Pi(this,a,j)}},i));u?h&&u<4&&ji(a,(u>2?"set ":u>1?"get ":"")+i):ji(s,i);for(var M=r.length-1;M>=0;M--)d=tu(u,i,l={},t[3],$),u&&(d.static=p,d.private=h,m=d.access={has:h?j=>iu(s,j):j=>i in j},u^3&&(m.get=h?j=>(u^1?Ti:ru)(j,s,u^4?a:D.get):j=>j[i]),u>2&&(m.set=h?(j,H)=>Pi(j,s,H,u^4?a:D.set):(j,H)=>j[i]=H)),o=(0,r[M])(u?u<4?h?a:D[C]:u>4?void 0:{get:D.get,set:D.set}:s,d),l._=1,u^4||o===void 0?At(o)&&(u>4?A.unshift(o):u?h?a=o:D[C]=o:s=o):typeof o!="object"||o===null?ct("Object expected"):(At(n=o.get)&&(D.get=n),At(n=o.set)&&(D.set=n),At(n=o.init)&&A.unshift(n));return u||eu(t,s),D&&Ht(s,i,D),h?u^4?a:D:s},kt=(t,e,i)=>zi(t,typeof e!="symbol"?e+"":e,i),$e=(t,e,i)=>e.has(t)||ct("Cannot "+i),iu=(t,e)=>Object(e)!==e?ct('Cannot use the "in" operator on this value'):t.has(e),Ti=(t,e,i)=>($e(t,e,"read from private field"),i?i.call(t):e.get(t)),ht=(t,e,i)=>e.has(t)?ct("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),Pi=(t,e,i,r)=>($e(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),ru=(t,e,i)=>($e(t,e,"access private method"),i),Ni={};f(Ni,{default:()=>Mi});var Mi,su=g({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Mi={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Li={};f(Li,{default:()=>Ri});var Ri,au=g({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){Ri={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Ii={};f(Ii,{default:()=>Ui});var Ui,nu=g({"node_modules/@webwriter/widget/messages/settings/am.js"(){Ui={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),Vi={};f(Vi,{default:()=>Wi});var Wi,ou=g({"node_modules/@webwriter/widget/messages/settings/ar.js"(){Wi={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),Hi={};f(Hi,{default:()=>qi});var qi,lu=g({"node_modules/@webwriter/widget/messages/settings/az.js"(){qi={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),Gi={};f(Gi,{default:()=>Ki});var Ki,uu=g({"node_modules/@webwriter/widget/messages/settings/be.js"(){Ki={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Ji={};f(Ji,{default:()=>Zi});var Zi,du=g({"node_modules/@webwriter/widget/messages/settings/bg.js"(){Zi={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Xi={};f(Xi,{default:()=>Yi});var Yi,cu=g({"node_modules/@webwriter/widget/messages/settings/bn.js"(){Yi={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),Qi={};f(Qi,{default:()=>tr});var tr,hu=g({"node_modules/@webwriter/widget/messages/settings/bs.js"(){tr={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),er={};f(er,{default:()=>ir});var ir,pu=g({"node_modules/@webwriter/widget/messages/settings/ca.js"(){ir={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),rr={};f(rr,{default:()=>sr});var sr,fu=g({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){sr={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),ar={};f(ar,{default:()=>nr});var nr,gu=g({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){nr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),or={};f(or,{default:()=>lr});var lr,vu=g({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){lr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),ur={};f(ur,{default:()=>dr});var dr,mu=g({"node_modules/@webwriter/widget/messages/settings/cs.js"(){dr={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),cr={};f(cr,{default:()=>hr});var hr,bu=g({"node_modules/@webwriter/widget/messages/settings/cy.js"(){hr={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),pr={};f(pr,{default:()=>fr});var fr,wu=g({"node_modules/@webwriter/widget/messages/settings/da.js"(){fr={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),gr={};f(gr,{default:()=>vr});var vr,yu=g({"node_modules/@webwriter/widget/messages/settings/de.js"(){vr={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),mr={};f(mr,{default:()=>br});var br,_u=g({"node_modules/@webwriter/widget/messages/settings/dv.js"(){br={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),wr={};f(wr,{default:()=>yr});var yr,xu=g({"node_modules/@webwriter/widget/messages/settings/el.js"(){yr={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),_r={};f(_r,{default:()=>xr});var xr,Cu=g({"node_modules/@webwriter/widget/messages/settings/es.js"(){xr={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),Cr={};f(Cr,{default:()=>$r});var $r,$u=g({"node_modules/@webwriter/widget/messages/settings/et.js"(){$r={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),Er={};f(Er,{default:()=>Ar});var Ar,Eu=g({"node_modules/@webwriter/widget/messages/settings/eu.js"(){Ar={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),kr={};f(kr,{default:()=>Dr});var Dr,Au=g({"node_modules/@webwriter/widget/messages/settings/fa.js"(){Dr={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),Br={};f(Br,{default:()=>Sr});var Sr,ku=g({"node_modules/@webwriter/widget/messages/settings/fi.js"(){Sr={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Or={};f(Or,{default:()=>zr});var zr,Du=g({"node_modules/@webwriter/widget/messages/settings/fil.js"(){zr={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),jr={};f(jr,{default:()=>Fr});var Fr,Bu=g({"node_modules/@webwriter/widget/messages/settings/fr.js"(){Fr={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),Tr={};f(Tr,{default:()=>Pr});var Pr,Su=g({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Pr={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Nr={};f(Nr,{default:()=>Mr});var Mr,Ou=g({"node_modules/@webwriter/widget/messages/settings/gl.js"(){Mr={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Lr={};f(Lr,{default:()=>Rr});var Rr,zu=g({"node_modules/@webwriter/widget/messages/settings/gu.js"(){Rr={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),Ir={};f(Ir,{default:()=>Ur});var Ur,ju=g({"node_modules/@webwriter/widget/messages/settings/ha.js"(){Ur={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),Vr={};f(Vr,{default:()=>Wr});var Wr,Fu=g({"node_modules/@webwriter/widget/messages/settings/he.js"(){Wr={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),Hr={};f(Hr,{default:()=>qr});var qr,Tu=g({"node_modules/@webwriter/widget/messages/settings/hi.js"(){qr={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),Gr={};f(Gr,{default:()=>Kr});var Kr,Pu=g({"node_modules/@webwriter/widget/messages/settings/hr.js"(){Kr={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Jr={};f(Jr,{default:()=>Zr});var Zr,Nu=g({"node_modules/@webwriter/widget/messages/settings/hu.js"(){Zr={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),Xr={};f(Xr,{default:()=>Yr});var Yr,Mu=g({"node_modules/@webwriter/widget/messages/settings/hy.js"(){Yr={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),Qr={};f(Qr,{default:()=>ts});var ts,Lu=g({"node_modules/@webwriter/widget/messages/settings/id.js"(){ts={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),es={};f(es,{default:()=>is});var is,Ru=g({"node_modules/@webwriter/widget/messages/settings/is.js"(){is={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),rs={};f(rs,{default:()=>ss});var ss,Iu=g({"node_modules/@webwriter/widget/messages/settings/it.js"(){ss={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),as={};f(as,{default:()=>ns});var ns,Uu=g({"node_modules/@webwriter/widget/messages/settings/ja.js"(){ns={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),os={};f(os,{default:()=>ls});var ls,Vu=g({"node_modules/@webwriter/widget/messages/settings/jv.js"(){ls={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),us={};f(us,{default:()=>ds});var ds,Wu=g({"node_modules/@webwriter/widget/messages/settings/ka.js"(){ds={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),cs={};f(cs,{default:()=>hs});var hs,Hu=g({"node_modules/@webwriter/widget/messages/settings/kk.js"(){hs={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),ps={};f(ps,{default:()=>fs});var fs,qu=g({"node_modules/@webwriter/widget/messages/settings/km.js"(){fs={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),gs={};f(gs,{default:()=>vs});var vs,Gu=g({"node_modules/@webwriter/widget/messages/settings/kn.js"(){vs={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),ms={};f(ms,{default:()=>bs});var bs,Ku=g({"node_modules/@webwriter/widget/messages/settings/ko.js"(){bs={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),ws={};f(ws,{default:()=>ys});var ys,Ju=g({"node_modules/@webwriter/widget/messages/settings/ku.js"(){ys={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),_s={};f(_s,{default:()=>xs});var xs,Zu=g({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){xs={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Cs={};f(Cs,{default:()=>$s});var $s,Xu=g({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){$s={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),Es={};f(Es,{default:()=>As});var As,Yu=g({"node_modules/@webwriter/widget/messages/settings/ky.js"(){As={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),ks={};f(ks,{default:()=>Ds});var Ds,Qu=g({"node_modules/@webwriter/widget/messages/settings/la.js"(){Ds={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),Bs={};f(Bs,{default:()=>Ss});var Ss,td=g({"node_modules/@webwriter/widget/messages/settings/lb.js"(){Ss={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),Os={};f(Os,{default:()=>zs});var zs,ed=g({"node_modules/@webwriter/widget/messages/settings/lo.js"(){zs={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),js={};f(js,{default:()=>Fs});var Fs,id=g({"node_modules/@webwriter/widget/messages/settings/lt.js"(){Fs={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),Ts={};f(Ts,{default:()=>Ps});var Ps,rd=g({"node_modules/@webwriter/widget/messages/settings/lv.js"(){Ps={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),Ns={};f(Ns,{default:()=>Ms});var Ms,sd=g({"node_modules/@webwriter/widget/messages/settings/mk.js"(){Ms={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ls={};f(Ls,{default:()=>Rs});var Rs,ad=g({"node_modules/@webwriter/widget/messages/settings/ml.js"(){Rs={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),Is={};f(Is,{default:()=>Us});var Us,nd=g({"node_modules/@webwriter/widget/messages/settings/mn.js"(){Us={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),Vs={};f(Vs,{default:()=>Ws});var Ws,od=g({"node_modules/@webwriter/widget/messages/settings/mr.js"(){Ws={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),Hs={};f(Hs,{default:()=>qs});var qs,ld=g({"node_modules/@webwriter/widget/messages/settings/ms.js"(){qs={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),Gs={};f(Gs,{default:()=>Ks});var Ks,ud=g({"node_modules/@webwriter/widget/messages/settings/mt.js"(){Ks={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),Js={};f(Js,{default:()=>Zs});var Zs,dd=g({"node_modules/@webwriter/widget/messages/settings/my.js"(){Zs={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),Xs={};f(Xs,{default:()=>Ys});var Ys,cd=g({"node_modules/@webwriter/widget/messages/settings/nb.js"(){Ys={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Qs={};f(Qs,{default:()=>ta});var ta,hd=g({"node_modules/@webwriter/widget/messages/settings/ne.js"(){ta={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),ea={};f(ea,{default:()=>ia});var ia,pd=g({"node_modules/@webwriter/widget/messages/settings/nl.js"(){ia={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),ra={};f(ra,{default:()=>sa});var sa,fd=g({"node_modules/@webwriter/widget/messages/settings/nn.js"(){sa={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),aa={};f(aa,{default:()=>na});var na,gd=g({"node_modules/@webwriter/widget/messages/settings/no.js"(){na={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),oa={};f(oa,{default:()=>la});var la,vd=g({"node_modules/@webwriter/widget/messages/settings/om.js"(){la={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),ua={};f(ua,{default:()=>da});var da,md=g({"node_modules/@webwriter/widget/messages/settings/or.js"(){da={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),ca={};f(ca,{default:()=>ha});var ha,bd=g({"node_modules/@webwriter/widget/messages/settings/pa.js"(){ha={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),pa={};f(pa,{default:()=>fa});var fa,wd=g({"node_modules/@webwriter/widget/messages/settings/pl.js"(){fa={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),ga={};f(ga,{default:()=>va});var va,yd=g({"node_modules/@webwriter/widget/messages/settings/ps.js"(){va={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),ma={};f(ma,{default:()=>ba});var ba,_d=g({"node_modules/@webwriter/widget/messages/settings/pt.js"(){ba={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),wa={};f(wa,{default:()=>ya});var ya,xd=g({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){ya={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),_a={};f(_a,{default:()=>xa});var xa,Cd=g({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){xa={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),Ca={};f(Ca,{default:()=>$a});var $a,$d=g({"node_modules/@webwriter/widget/messages/settings/ro.js"(){$a={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),Ea={};f(Ea,{default:()=>Aa});var Aa,Ed=g({"node_modules/@webwriter/widget/messages/settings/ru.js"(){Aa={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),ka={};f(ka,{default:()=>Da});var Da,Ad=g({"node_modules/@webwriter/widget/messages/settings/si.js"(){Da={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),Ba={};f(Ba,{default:()=>Sa});var Sa,kd=g({"node_modules/@webwriter/widget/messages/settings/sk.js"(){Sa={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),Oa={};f(Oa,{default:()=>za});var za,Dd=g({"node_modules/@webwriter/widget/messages/settings/sl.js"(){za={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),ja={};f(ja,{default:()=>Fa});var Fa,Bd=g({"node_modules/@webwriter/widget/messages/settings/so.js"(){Fa={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),Ta={};f(Ta,{default:()=>Pa});var Pa,Sd=g({"node_modules/@webwriter/widget/messages/settings/sq.js"(){Pa={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Na={};f(Na,{default:()=>Ma});var Ma,Od=g({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Ma={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),La={};f(La,{default:()=>Ra});var Ra,zd=g({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){Ra={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ia={};f(Ia,{default:()=>Ua});var Ua,jd=g({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){Ua={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),Va={};f(Va,{default:()=>Wa});var Wa,Fd=g({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){Wa={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Ha={};f(Ha,{default:()=>qa});var qa,Td=g({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){qa={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ga={};f(Ga,{default:()=>Ka});var Ka,Pd=g({"node_modules/@webwriter/widget/messages/settings/sv.js"(){Ka={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),Ja={};f(Ja,{default:()=>Za});var Za,Nd=g({"node_modules/@webwriter/widget/messages/settings/sw.js"(){Za={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),Xa={};f(Xa,{default:()=>Ya});var Ya,Md=g({"node_modules/@webwriter/widget/messages/settings/ta.js"(){Ya={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),Qa={};f(Qa,{default:()=>tn});var tn,Ld=g({"node_modules/@webwriter/widget/messages/settings/te.js"(){tn={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),en={};f(en,{default:()=>rn});var rn,Rd=g({"node_modules/@webwriter/widget/messages/settings/tg.js"(){rn={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),sn={};f(sn,{default:()=>an});var an,Id=g({"node_modules/@webwriter/widget/messages/settings/th.js"(){an={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),nn={};f(nn,{default:()=>on});var on,Ud=g({"node_modules/@webwriter/widget/messages/settings/ti.js"(){on={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),ln={};f(ln,{default:()=>un});var un,Vd=g({"node_modules/@webwriter/widget/messages/settings/tk.js"(){un={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),dn={};f(dn,{default:()=>cn});var cn,Wd=g({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){cn={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),hn={};f(hn,{default:()=>pn});var pn,Hd=g({"node_modules/@webwriter/widget/messages/settings/tr.js"(){pn={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),fn={};f(fn,{default:()=>gn});var gn,qd=g({"node_modules/@webwriter/widget/messages/settings/uk.js"(){gn={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),vn={};f(vn,{default:()=>mn});var mn,Gd=g({"node_modules/@webwriter/widget/messages/settings/ur.js"(){mn={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),bn={};f(bn,{default:()=>wn});var wn,Kd=g({"node_modules/@webwriter/widget/messages/settings/uz.js"(){wn={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),yn={};f(yn,{default:()=>_n});var _n,Jd=g({"node_modules/@webwriter/widget/messages/settings/vi.js"(){_n={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),xn={};f(xn,{default:()=>Cn});var Cn,Zd=g({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){Cn={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),$n={};f($n,{default:()=>En});var En,Xd=g({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){En={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),An={};f(An,{default:()=>kn});var kn,Yd=g({"node_modules/@webwriter/widget/messages/settings/zh.js"(){kn={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Dn={};f(Dn,{default:()=>Bn});var Bn,Qd=g({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){Bn={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Sn={};f(Sn,{default:()=>On});var On,tc=g({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){On={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),qt=globalThis,Ee=qt.ShadowRoot&&(qt.ShadyCSS===void 0||qt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ae=Symbol(),zn=new WeakMap,jn=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==Ae)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(Ee&&t===void 0){const i=e!==void 0&&e.length===1;i&&(t=zn.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&zn.set(e,t))}return t}toString(){return this.cssText}},ec=t=>new jn(typeof t=="string"?t:t+"",void 0,Ae),P=(t,...e)=>{const i=t.length===1?t[0]:e.reduce((r,s,a)=>r+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[a+1],t[0]);return new jn(i,t,Ae)},Fn=(t,e)=>{if(Ee)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of e){const r=document.createElement("style"),s=qt.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=i.cssText,t.appendChild(r)}},Tn=Ee?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(const r of e.cssRules)i+=r.cssText;return ec(i)})(t):t,{is:ic,defineProperty:rc,getOwnPropertyDescriptor:sc,getOwnPropertyNames:ac,getOwnPropertySymbols:nc,getPrototypeOf:oc}=Object,Gt=globalThis,Pn=Gt.trustedTypes,lc=Pn?Pn.emptyScript:"",uc=Gt.reactiveElementPolyfillSupport,Dt=(t,e)=>t,pt={toAttribute(t,e){switch(e){case Boolean:t=t?lc:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},ke=(t,e)=>!ic(t,e),Nn={attribute:!0,type:String,converter:pt,reflect:!1,useDefault:!1,hasChanged:ke};Symbol.metadata??=Symbol("metadata"),Gt.litPropertyMetadata??=new WeakMap;var ft=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Nn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(t,i,e);r!==void 0&&rc(this.prototype,t,r)}}static getPropertyDescriptor(t,e,i){const{get:r,set:s}=sc(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:r,set(a){const n=r?.call(this);s?.call(this,a),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Nn}static _$Ei(){if(this.hasOwnProperty(Dt("elementProperties")))return;const t=oc(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Dt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Dt("properties"))){const e=this.properties,i=[...ac(e),...nc(e)];for(const r of i)this.createProperty(r,e[r])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[i,r]of e)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[e,i]of this.elementProperties){const r=this._$Eu(e,i);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const r of i)e.unshift(Tn(r))}else t!==void 0&&e.push(Tn(t));return e}static _$Eu(t,e){const i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Fn(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,i);if(r!==void 0&&i.reflect===!0){const s=(i.converter?.toAttribute!==void 0?i.converter:pt).toAttribute(e,i.type);this._$Em=t,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,r=i._$Eh.get(t);if(r!==void 0&&this._$Em!==r){const s=i.getPropertyOptions(r),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:pt;this._$Em=r;const n=a.fromAttribute(e,s.type);this[r]=n??this._$Ej?.get(r)??n,this._$Em=null}}requestUpdate(t,e,i,r=!1,s){if(t!==void 0){const a=this.constructor;if(r===!1&&(s=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??ke)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:r,wrapped:s},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),s!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,s]of i){const{wrapped:a}=s,n=this[r];a!==!0||this._$AL.has(r)||n===void 0||this.C(r,void 0,s,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};ft.elementStyles=[],ft.shadowRootOptions={mode:"open"},ft[Dt("elementProperties")]=new Map,ft[Dt("finalized")]=new Map,uc?.({ReactiveElement:ft}),(Gt.reactiveElementVersions??=[]).push("2.1.2");var De=globalThis,Mn=t=>t,Kt=De.trustedTypes,Ln=Kt?Kt.createPolicy("lit-html",{createHTML:t=>t}):void 0,Be="$lit$",G=`lit$${Math.random().toFixed(9).slice(2)}$`,Se="?"+G,dc=`<${Se}>`,et=document,Bt=()=>et.createComment(""),St=t=>t===null||typeof t!="object"&&typeof t!="function",Oe=Array.isArray,Rn=t=>Oe(t)||typeof t?.[Symbol.iterator]=="function",ze=`[ 	
\f\r]`,Ot=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,In=/-->/g,Un=/>/g,it=RegExp(`>|${ze}(?:([^\\s"'>=/]+)(${ze}*=${ze}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Vn=/'/g,Wn=/"/g,Hn=/^(?:script|style|textarea|title)$/i,je=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),b=je(1),gt=je(2),cc=je(3),U=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),qn=new WeakMap,rt=et.createTreeWalker(et,129);function Gn(t,e){if(!Oe(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ln!==void 0?Ln.createHTML(e):e}var Kn=(t,e)=>{const i=t.length-1,r=[];let s,a=e===2?"<svg>":e===3?"<math>":"",n=Ot;for(let o=0;o<i;o++){const l=t[o];let d,m,u=-1,p=0;for(;p<l.length&&(n.lastIndex=p,m=n.exec(l),m!==null);)p=n.lastIndex,n===Ot?m[1]==="!--"?n=In:m[1]!==void 0?n=Un:m[2]!==void 0?(Hn.test(m[2])&&(s=RegExp("</"+m[2],"g")),n=it):m[3]!==void 0&&(n=it):n===it?m[0]===">"?(n=s??Ot,u=-1):m[1]===void 0?u=-2:(u=n.lastIndex-m[2].length,d=m[1],n=m[3]===void 0?it:m[3]==='"'?Wn:Vn):n===Wn||n===Vn?n=it:n===In||n===Un?n=Ot:(n=it,s=void 0);const h=n===it&&t[o+1].startsWith("/>")?" ":"";a+=n===Ot?l+dc:u>=0?(r.push(d),l.slice(0,u)+Be+l.slice(u)+G+h):l+G+(u===-2?o:h)}return[Gn(t,a+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},Fe=class ql{constructor({strings:e,_$litType$:i},r){let s;this.parts=[];let a=0,n=0;const o=e.length-1,l=this.parts,[d,m]=Kn(e,i);if(this.el=ql.createElement(d,r),rt.currentNode=this.el.content,i===2||i===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(s=rt.nextNode())!==null&&l.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(const u of s.getAttributeNames())if(u.endsWith(Be)){const p=m[n++],h=s.getAttribute(u).split(G),w=/([.?@])?(.*)/.exec(p);l.push({type:1,index:a,name:w[2],strings:h,ctor:w[1]==="."?Zn:w[1]==="?"?Xn:w[1]==="@"?Yn:zt}),s.removeAttribute(u)}else u.startsWith(G)&&(l.push({type:6,index:a}),s.removeAttribute(u));if(Hn.test(s.tagName)){const u=s.textContent.split(G),p=u.length-1;if(p>0){s.textContent=Kt?Kt.emptyScript:"";for(let h=0;h<p;h++)s.append(u[h],Bt()),rt.nextNode(),l.push({type:2,index:++a});s.append(u[p],Bt())}}}else if(s.nodeType===8)if(s.data===Se)l.push({type:2,index:a});else{let u=-1;for(;(u=s.data.indexOf(G,u+1))!==-1;)l.push({type:7,index:a}),u+=G.length-1}a++}}static createElement(e,i){const r=et.createElement("template");return r.innerHTML=e,r}};function st(t,e,i=t,r){if(e===U)return e;let s=r!==void 0?i._$Co?.[r]:i._$Cl;const a=St(e)?void 0:e._$litDirective$;return s?.constructor!==a&&(s?._$AO?.(!1),a===void 0?s=void 0:(s=new a(t),s._$AT(t,i,r)),r!==void 0?(i._$Co??=[])[r]=s:i._$Cl=s),s!==void 0&&(e=st(t,s._$AS(t,e.values),s,r)),e}var Jn=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,r=(t?.creationScope??et).importNode(e,!0);rt.currentNode=r;let s=rt.nextNode(),a=0,n=0,o=i[0];for(;o!==void 0;){if(a===o.index){let l;o.type===2?l=new Jt(s,s.nextSibling,this,t):o.type===1?l=new o.ctor(s,o.name,o.strings,this,t):o.type===6&&(l=new Qn(s,this,t)),this._$AV.push(l),o=i[++n]}a!==o?.index&&(s=rt.nextNode(),a++)}return rt.currentNode=et,r}p(t){let e=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},Jt=class Gl{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,i,r,s){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&e?.nodeType===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=st(this,e,i),St(e)?e===y||e==null||e===""?(this._$AH!==y&&this._$AR(),this._$AH=y):e!==this._$AH&&e!==U&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Rn(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==y&&St(this._$AH)?this._$AA.nextSibling.data=e:this.T(et.createTextNode(e)),this._$AH=e}$(e){const{values:i,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=Fe.createElement(Gn(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(i);else{const a=new Jn(s,this),n=a.u(this.options);a.p(i),this.T(n),this._$AH=a}}_$AC(e){let i=qn.get(e.strings);return i===void 0&&qn.set(e.strings,i=new Fe(e)),i}k(e){Oe(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let r,s=0;for(const a of e)s===i.length?i.push(r=new Gl(this.O(Bt()),this.O(Bt()),this,this.options)):r=i[s],r._$AI(a),s++;s<i.length&&(this._$AR(r&&r._$AB.nextSibling,s),i.length=s)}_$AR(e=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);e!==this._$AB;){const r=Mn(e).nextSibling;Mn(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},zt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,r,s){this.type=1,this._$AH=y,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=y}_$AI(t,e=this,i,r){const s=this.strings;let a=!1;if(s===void 0)t=st(this,t,e,0),a=!St(t)||t!==this._$AH&&t!==U,a&&(this._$AH=t);else{const n=t;let o,l;for(t=s[0],o=0;o<s.length-1;o++)l=st(this,n[i+o],e,o),l===U&&(l=this._$AH[o]),a||=!St(l)||l!==this._$AH[o],l===y?t=y:t!==y&&(t+=(l??"")+s[o+1]),this._$AH[o]=l}a&&!r&&this.j(t)}j(t){t===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Zn=class extends zt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===y?void 0:t}},Xn=class extends zt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==y)}},Yn=class extends zt{constructor(t,e,i,r,s){super(t,e,i,r,s),this.type=5}_$AI(t,e=this){if((t=st(this,t,e,0)??y)===U)return;const i=this._$AH,r=t===y&&i!==y||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==y&&(i===y||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Qn=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){st(this,t)}},hc={M:Be,P:G,A:Se,C:1,L:Kn,R:Jn,D:Rn,V:st,I:Jt,H:zt,N:Xn,U:Yn,B:Zn,F:Qn},pc=De.litHtmlPolyfillSupport;pc?.(Fe,Jt),(De.litHtmlVersions??=[]).push("3.3.3");var fc=(t,e,i)=>{const r=i?.renderBefore??e;let s=r._$litPart$;if(s===void 0){const a=i?.renderBefore??null;r._$litPart$=s=new Jt(e.insertBefore(Bt(),a),a,void 0,i??{})}return s._$AI(t),s},Te=globalThis,at=class extends ft{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=fc(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};at._$litElement$=!0,at.finalized=!0,Te.litElementHydrateSupport?.({LitElement:at});var gc=Te.litElementPolyfillSupport;gc?.({LitElement:at}),(Te.litElementVersions??=[]).push("4.2.2");function to(t,e){return Object.is(t,e)}var z=null,jt=!1,Zt=1,Xt=Symbol("SIGNAL");function vt(t){const e=z;return z=t,e}function vc(){return z}function mc(){return jt}var Pe={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Yt(t){if(jt)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(z===null)return;z.consumerOnSignalRead(t);const e=z.nextProducerIndex++;if(mt(z),e<z.producerNode.length&&z.producerNode[e]!==t&&Ne(z)){const i=z.producerNode[e];Qt(i,z.producerIndexOfThis[e])}z.producerNode[e]!==t&&(z.producerNode[e]=t,z.producerIndexOfThis[e]=Ne(z)?ro(t,z,e):0),z.producerLastReadVersion[e]=t.version}function bc(){Zt++}function eo(t){if(!(!t.dirty&&t.lastCleanEpoch===Zt)){if(!t.producerMustRecompute(t)&&!Cc(t)){t.dirty=!1,t.lastCleanEpoch=Zt;return}t.producerRecomputeValue(t),t.dirty=!1,t.lastCleanEpoch=Zt}}function io(t){if(t.liveConsumerNode===void 0)return;const e=jt;jt=!0;try{for(const i of t.liveConsumerNode)i.dirty||yc(i)}finally{jt=e}}function wc(){return z?.consumerAllowSignalWrites!==!1}function yc(t){t.dirty=!0,io(t),t.consumerMarkedDirty?.call(t.wrapper??t)}function _c(t){return t&&(t.nextProducerIndex=0),vt(t)}function xc(t,e){if(vt(e),!(!t||t.producerNode===void 0||t.producerIndexOfThis===void 0||t.producerLastReadVersion===void 0)){if(Ne(t))for(let i=t.nextProducerIndex;i<t.producerNode.length;i++)Qt(t.producerNode[i],t.producerIndexOfThis[i]);for(;t.producerNode.length>t.nextProducerIndex;)t.producerNode.pop(),t.producerLastReadVersion.pop(),t.producerIndexOfThis.pop()}}function Cc(t){mt(t);for(let e=0;e<t.producerNode.length;e++){const i=t.producerNode[e],r=t.producerLastReadVersion[e];if(r!==i.version||(eo(i),r!==i.version))return!0}return!1}function ro(t,e,i){if(Me(t),mt(t),t.liveConsumerNode.length===0){t.watched?.call(t.wrapper);for(let r=0;r<t.producerNode.length;r++)t.producerIndexOfThis[r]=ro(t.producerNode[r],t,r)}return t.liveConsumerIndexOfThis.push(i),t.liveConsumerNode.push(e)-1}function Qt(t,e){if(Me(t),mt(t),typeof ngDevMode<"u"&&ngDevMode&&e>=t.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${e} is out of bounds of ${t.liveConsumerNode.length} consumers)`);if(t.liveConsumerNode.length===1){t.unwatched?.call(t.wrapper);for(let r=0;r<t.producerNode.length;r++)Qt(t.producerNode[r],t.producerIndexOfThis[r])}const i=t.liveConsumerNode.length-1;if(t.liveConsumerNode[e]=t.liveConsumerNode[i],t.liveConsumerIndexOfThis[e]=t.liveConsumerIndexOfThis[i],t.liveConsumerNode.length--,t.liveConsumerIndexOfThis.length--,e<t.liveConsumerNode.length){const r=t.liveConsumerIndexOfThis[e],s=t.liveConsumerNode[e];mt(s),s.producerIndexOfThis[r]=e}}function Ne(t){return t.consumerIsAlwaysLive||(t?.liveConsumerNode?.length??0)>0}function mt(t){t.producerNode??=[],t.producerIndexOfThis??=[],t.producerLastReadVersion??=[]}function Me(t){t.liveConsumerNode??=[],t.liveConsumerIndexOfThis??=[]}function so(t){if(eo(t),Yt(t),t.value===Ie)throw t.error;return t.value}function $c(t){const e=Object.create(Ec);e.computation=t;const i=()=>so(e);return i[Xt]=e,i}var Le=Symbol("UNSET"),Re=Symbol("COMPUTING"),Ie=Symbol("ERRORED"),Ec={...Pe,value:Le,dirty:!0,error:null,equal:to,producerMustRecompute(t){return t.value===Le||t.value===Re},producerRecomputeValue(t){if(t.value===Re)throw new Error("Detected cycle in computations.");const e=t.value;t.value=Re;const i=_c(t);let r,s=!1;try{r=t.computation.call(t.wrapper),s=e!==Le&&e!==Ie&&t.equal.call(t.wrapper,e,r)}catch(a){r=Ie,t.error=a}finally{xc(t,i)}if(s){t.value=e;return}t.value=r,t.version++}};function Ac(){throw new Error}var kc=Ac;function Dc(){kc()}function Bc(t){const e=Object.create(zc);e.value=t;const i=()=>(Yt(e),e.value);return i[Xt]=e,i}function Sc(){return Yt(this),this.value}function Oc(t,e){wc()||Dc(),t.equal.call(t.wrapper,t.value,e)||(t.value=e,jc(t))}var zc={...Pe,equal:to,value:void 0};function jc(t){t.version++,bc(),io(t)}var F=Symbol("node"),O;(t=>{class e{[F];#t(){}static{t.isState=s=>typeof s=="object"&&#t in s}constructor(s,a={}){const o=Bc(s)[Xt];if(this[F]=o,o.wrapper=this,a){const l=a.equals;l&&(o.equal=l),o.watched=a[t.subtle.watched],o.unwatched=a[t.subtle.unwatched]}}get(){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return Sc.call(this[F])}set(s){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(mc())throw new Error("Writes to signals not permitted during Watcher callback");const a=this[F];Oc(a,s)}}t.State=e;class i{[F];#t(){}static{t.isComputed=s=>typeof s=="object"&&#t in s}constructor(s,a){const o=$c(s)[Xt];if(o.consumerAllowSignalWrites=!0,this[F]=o,o.wrapper=this,a){const l=a.equals;l&&(o.equal=l),o.watched=a[t.subtle.watched],o.unwatched=a[t.subtle.unwatched]}}get(){if(!(0,t.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return so(this[F])}}t.Computed=i,(r=>{function s(u){let p,h=null;try{h=vt(null),p=u()}finally{vt(h)}return p}r.untrack=s;function a(u){if(!(0,t.isComputed)(u)&&!(0,t.isWatcher)(u))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return u[F].producerNode?.map(p=>p.wrapper)??[]}r.introspectSources=a;function n(u){if(!(0,t.isComputed)(u)&&!(0,t.isState)(u))throw new TypeError("Called introspectSinks without a Signal argument");return u[F].liveConsumerNode?.map(p=>p.wrapper)??[]}r.introspectSinks=n;function o(u){if(!(0,t.isComputed)(u)&&!(0,t.isState)(u))throw new TypeError("Called hasSinks without a Signal argument");const p=u[F].liveConsumerNode;return p?p.length>0:!1}r.hasSinks=o;function l(u){if(!(0,t.isComputed)(u)&&!(0,t.isWatcher)(u))throw new TypeError("Called hasSources without a Computed or Watcher argument");const p=u[F].producerNode;return p?p.length>0:!1}r.hasSources=l;class d{[F];#t(){}static{t.isWatcher=p=>#t in p}constructor(p){let h=Object.create(Pe);h.wrapper=this,h.consumerMarkedDirty=p,h.consumerIsAlwaysLive=!0,h.consumerAllowSignalWrites=!1,h.producerNode=[],this[F]=h}#e(p){for(const h of p)if(!(0,t.isComputed)(h)&&!(0,t.isState)(h))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...p){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(p);const h=this[F];h.dirty=!1;const w=vt(h);for(const C of p)Yt(C[F]);vt(w)}unwatch(...p){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(p);const h=this[F];mt(h);for(let w=h.producerNode.length-1;w>=0;w--)if(p.includes(h.producerNode[w].wrapper)){Qt(h.producerNode[w],h.producerIndexOfThis[w]);const C=h.producerNode.length-1;if(h.producerNode[w]=h.producerNode[C],h.producerIndexOfThis[w]=h.producerIndexOfThis[C],h.producerNode.length--,h.producerIndexOfThis.length--,h.nextProducerIndex--,w<h.producerNode.length){const A=h.producerIndexOfThis[w],$=h.producerNode[w];Me($),$.liveConsumerIndexOfThis[A]=w}}}getPending(){if(!(0,t.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[F].producerNode.filter(h=>h.dirty).map(h=>h.wrapper)}}r.Watcher=d;function m(){return vc()?.wrapper}r.currentComputed=m,r.watched=Symbol("watched"),r.unwatched=Symbol("unwatched")})(t.subtle||(t.subtle={}))})(O||(O={}));var Ue=!1,ao=new O.subtle.Watcher(()=>{Ue||(Ue=!0,queueMicrotask(()=>{Ue=!1;for(const t of ao.getPending())t.get();ao.watch()}))}),Fc=Symbol("SignalWatcherBrand"),Tc=new FinalizationRegistry(t=>{t.unwatch(...O.subtle.introspectSources(t))}),no=new WeakMap;function Pc(t){return t[Fc]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),t):class extends t{constructor(){super(...arguments),this._$St=new Map,this._$So=new O.State(0),this._$Si=!1}_$Sl(){var e,i;const r=[],s=[];this._$St.forEach((n,o)=>{(n?.beforeUpdate?r:s).push(o)});const a=(e=this.h)===null||e===void 0?void 0:e.getPending().filter(n=>n!==this._$Su&&!this._$St.has(n));r.forEach(n=>n.get()),(i=this._$Su)===null||i===void 0||i.get(),a.forEach(n=>n.get()),s.forEach(n=>n.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new O.Computed(()=>{this._$So.get(),super.performUpdate()});const e=this.h=new O.subtle.Watcher(function(){const i=no.get(this);i!==void 0&&(i._$Si===!1&&(new Set(this.getPending()).has(i._$Su)?i.requestUpdate():i._$Sv()),this.watch())});no.set(e,this),Tc.register(this,e),e.watch(this._$Su),e.watch(...Array.from(this._$St).map(([i])=>i))}_$Sp(){if(this.h===void 0)return;let e=!1;this.h.unwatch(...O.subtle.introspectSources(this.h).filter(i=>{var r;const s=((r=this._$St.get(i))===null||r===void 0?void 0:r.manualDispose)!==!0;return s&&this._$St.delete(i),e||(e=!s),s})),e||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(e,i){var r;this._$S_();const s=new O.Computed(()=>{e()});return this.h.watch(s),this._$St.set(s,i),(r=i?.beforeUpdate)!==null&&r!==void 0&&r?O.subtle.untrack(()=>s.get()):this.updateComplete.then(()=>O.subtle.untrack(()=>s.get())),()=>{this._$St.delete(s),this.h.unwatch(s),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var K={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},te=t=>(...e)=>({_$litDirective$:t,values:e}),ee=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},{I:Nc}=hc,oo=t=>t,Mc=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e,lo=t=>t.strings===void 0,uo=()=>document.createComment(""),Ft=(t,e,i)=>{const r=t._$AA.parentNode,s=e===void 0?t._$AB:e._$AA;if(i===void 0){const a=r.insertBefore(uo(),s),n=r.insertBefore(uo(),s);i=new Nc(a,n,t,t.options)}else{const a=i._$AB.nextSibling,n=i._$AM,o=n!==t;if(o){let l;i._$AQ?.(t),i._$AM=t,i._$AP!==void 0&&(l=t._$AU)!==n._$AU&&i._$AP(l)}if(a!==s||o){let l=i._$AA;for(;l!==a;){const d=oo(l).nextSibling;oo(r).insertBefore(l,s),l=d}}}return i},nt=(t,e,i=t)=>(t._$AI(e,i),t),Lc={},co=(t,e=Lc)=>t._$AH=e,Rc=t=>t._$AH,Ve=t=>{t._$AR(),t._$AA.remove()},Tt=(t,e)=>{const i=t._$AN;if(i===void 0)return!1;for(const r of i)r._$AO?.(e,!1),Tt(r,e);return!0},ie=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while(i?.size===0)},ho=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),Vc(e)}};function Ic(t){this._$AN!==void 0?(ie(this),this._$AM=t,ho(this)):this._$AM=t}function Uc(t,e=!1,i=0){const r=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(e)if(Array.isArray(r))for(let a=i;a<r.length;a++)Tt(r[a],!1),ie(r[a]);else r!=null&&(Tt(r,!1),ie(r));else Tt(this,t)}var Vc=t=>{t.type==K.CHILD&&(t._$AP??=Uc,t._$AQ??=Ic)},Wc=class extends ee{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),ho(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Tt(this,t),ie(this))}setValue(t){if(lo(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}},We=!1,He=new O.subtle.Watcher(async()=>{We||(We=!0,queueMicrotask(()=>{We=!1;for(const t of He.getPending())t.get();He.watch()}))}),Hc=class extends Wc{_$S_(){var t,e;this._$Sm===void 0&&(this._$Sj=new O.Computed(()=>{var i;const r=(i=this._$SW)===null||i===void 0?void 0:i.get();return this.setValue(r),r}),this._$Sm=(e=(t=this._$Sk)===null||t===void 0?void 0:t.h)!==null&&e!==void 0?e:He,this._$Sm.watch(this._$Sj),O.subtle.untrack(()=>{var i;return(i=this._$Sj)===null||i===void 0?void 0:i.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(t){return O.subtle.untrack(()=>t.get())}update(t,[e]){var i,r;return(i=this._$Sk)!==null&&i!==void 0||(this._$Sk=(r=t.options)===null||r===void 0?void 0:r.host),e!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=e,this._$S_(),O.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},qc=te(Hc),po=t=>(e,...i)=>t(e,...i.map(r=>r instanceof O.State||r instanceof O.Computed?qc(r):r)),G0=po(b),K0=po(gt),J0=O.State,Z0=O.Computed;function fo(t,e){return new Promise(i=>{let r=!1;const s=n=>{r||(r=!0,i(n))},a=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:e?.media,accept:e?.accept,resolve:s}});t.dispatchEvent(a),a.defaultPrevented||s(null)})}var re=t=>typeof t=="number"&&Number.isFinite(t),se=t=>typeof t=="string",go=t=>typeof t=="boolean",vo=t=>Array.isArray(t)&&t.every(re),mo=t=>{if(!t||typeof t!="object")return!1;const{columns:e,rows:i}=t;return Array.isArray(e)&&e.every(se)&&Array.isArray(i)&&i.every(r=>Array.isArray(r)&&r.every(s=>s===null||se(s)||re(s)))},bo={number:re,string:se,boolean:go,series:vo,table:mo};function Gc(t,e){return Object.hasOwn(bo,t)&&bo[t](e)}function Kc(t,e){const{accepts:i}=t;return!Array.isArray(i)||!i.length?!0:typeof e=="string"&&i.includes(e)}var wo=["label","description","placeholder","confirm","disabledReason"],yo=["hidden","disabled","readOnly"],Jc={hidden:!1,disabled:!0,readOnly:!0},_o=["options","children"];function qe(t){if(!t||typeof t!="object")return!1;const e=t;return wo.some(i=>typeof e[i]=="function")||yo.some(i=>typeof e[i]=="function")||_o.some(i=>Array.isArray(e[i])&&e[i].some(qe))}function xo(t,e){if(!qe(e))return e;const i={...e};for(const r of wo)if(typeof i[r]=="function")try{i[r]=i[r](t)}catch{i[r]=void 0}for(const r of yo)if(typeof i[r]=="function"){let s;try{s=i[r](t)}catch{s=Jc[r]}i[r]=s===void 0?void 0:!!s}for(const r of _o)Array.isArray(i[r])&&(i[r]=i[r].map(s=>xo(t,s)));return i}function Co(t){return!!t&&typeof t=="object"&&Object.values(t).some(qe)}function ae(t,e){return Co(e)?Object.fromEntries(Object.entries(e).map(([i,r])=>[i,xo(t,r)])):e}var Zc=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Ge(t){const e=t.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(e)&&!Zc.has(e)}var ne=new WeakMap,$o=["datapending","datachange","dataerror","datarelease"],Eo=["contenteditable","lang","shared","id","standalone"];function Ke(t){for(let e=t;e;){const i=e.closest("[lang]");if(i)return i.getAttribute("lang")??"";const r=e.getRootNode();e=r instanceof ShadowRoot?r.host:null}return""}var Xc=class{constructor(t,e={}){this.host=t,this.callbacks=e}#t;#e;#i;#a=new Set;#o;get lang(){return this.callbacks.language?.()??Ke(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(t){t===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",t)}getSnapshot=()=>{const t=this.dataBlock,e=this.#o,i=Object.fromEntries((this.callbacks.attributes?.()??[]).map(a=>[a,this.host.getAttribute(a)])),r=e&&Object.keys(i).length===Object.keys(e.attributes).length&&Object.entries(i).every(([a,n])=>e.attributes[a]===n),s={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:r?e.attributes:Object.freeze(i),data:t?.textContent??null,dataType:this.#m(t),dataBlock:t,dataSlot:t?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#C(t),dataError:this.#p};return e&&Object.entries(s).every(([a,n])=>e[a]===n)?e:this.#o=Object.freeze(s)};subscribe=t=>(this.#a.add(t),()=>{this.#a.delete(t)});#r(t,e){this.callbacks.update?.(t,e),this.#a.forEach(i=>i())}attributeChanged(t,e,i){e!==i&&(t==="lang"||t==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(t)&&this.#r(t,e)):t==="shared"||t==="id"?(this.#d=null,this.host.isConnected?this.#v():this.callbacks.attributes?.().includes(t)&&this.#r(t,e)):this.#r(t,e))}contextChanged(){const t=this.lang,e=this.editable;if(t!==this.#e){const i=this.#e;this.#e=t,this.#r("lang",i)}if(e!==this.#i){const i=this.#i;this.#i=e,this.#r("editable",i)}}get dataBlock(){const t=Array.from(this.host.children).filter(e=>e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.localName==="script"&&Ge(e.type)&&!e.hasAttribute("src"));return t.find(e=>this.#s(e))??t[0]??null}#s(t){return!!t&&t.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(t.type)}#n(t){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),t?.type,t?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(e=>e.nodeType===7&&e.nodeName==="ww-grouping").map(e=>e.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#m(this.dataBlock)}#m(t){return t?.type??this.host.constructor.dataType}#l;#f;#d=null;#x;#c=!1;#g;#h="local";#u=!1;#b;#p=null;get dataReady(){return this.#C(this.dataBlock)}#C(t){if(!this.host.isConnected)return!1;if(!this.#s(t))return!0;const e=this.#n(t);return t===this.#l&&this.#f===e&&(!this.#c||t===this.#d&&this.#x===e)}#y(t=this.dataBlock){return{block:t,mode:this.#h}}#v(){if(!(!this.host.isConnected||this.#u)){this.#u=!0;try{const t=this.dataBlock,e=this.#n(t);if(t!==this.#l||e!==this.#f){if(this.#l=t,this.#f=e,this.#d=null,this.#p=null,this.#c=!1,this.#h="local",this.#s(t)){const i=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,r=new i("datarequest",{bubbles:!0,cancelable:!0});t.dispatchEvent(r)||(this.#c=!0)}this.#c||this.#w("local")}else!this.#c&&this.data!==this.#g&&this.#w("local");this.#r("data")}finally{this.#u=!1}}}#w(t){this.#h=t,this.#d=this.dataBlock,this.#x=this.#n(this.#d),this.#g=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#y()),this.#r("data")}#$=t=>{const e=this.dataBlock;if(!this.host.isConnected||!e||t.target!==e||!this.#s(e))return;if(t.type==="datarelease"){this.#l=void 0,this.#v();return}const i=t.detail;this.#c=!0,this.#l=e,this.#f=this.#n(e),i?.mode?this.#h=i.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),t.type==="datachange"?this.#w(this.#h):(t.type==="datapending"?(this.#d=null,this.#p=null,this.callbacks.dataPending?.(this.#y(e))):(this.#p=new Error(i?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#y(e))),this.#r("data"))};setData(t,e,i={}){if(!Ge(t))throw new TypeError(`'${t}' is not a data block type`);if(Object.keys(i).some(n=>n.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#v();const r=this.dataBlock;if(r&&this.#c&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const s=t==="application/json"?e.replace(/</g,"\\u003c"):e;if(/<\/script[\s/>]/i.test(s))throw new TypeError("Data blocks cannot contain a closing script tag");const a=r??this.host.ownerDocument.createElement("script");for(const[n,o]of Object.entries(i))a.setAttribute(n,o);a.type=t,a.textContent=s,r||this.host.append(a),this.#r("data")}connect(){const{host:t}=this;if(this.#t)return;const e=this.#t=t.ownerDocument,i=e.defaultView?.MutationObserver??MutationObserver;let r=ne.get(e);if(!r){const a=new Set,n=new i(()=>a.forEach(o=>o.contextChanged()));n.observe(e.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),r={runtimes:a,observer:n},ne.set(e,r)}r.runtimes.add(this),this.#e=void 0,this.contextChanged();const s=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const a of $o)s.addEventListener.call(t,a,this.#$);this.#b=new i(()=>this.#v()),this.#b.observe(t,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#l=void 0,this.#v()}disconnect(){const t=this.#t;if(!t)return;this.#t=void 0,this.#b?.disconnect(),this.#b=void 0;const e=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const r of $o)e.removeEventListener.call(this.host,r,this.#$);this.#d=null;const i=ne.get(t);i?.runtimes.delete(this),i&&!i.runtimes.size&&(i.observer.disconnect(),ne.delete(t))}},Y=te(class extends ee{constructor(t){if(super(t),t.type!==K.PROPERTY&&t.type!==K.ATTRIBUTE&&t.type!==K.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!lo(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===U||e===y)return e;const i=t.element,r=t.name;if(t.type===K.PROPERTY){if(e===i[r])return U}else if(t.type===K.BOOLEAN_ATTRIBUTE){if(!!e===i.hasAttribute(r))return U}else if(t.type===K.ATTRIBUTE&&i.getAttribute(r)===e+"")return U;return co(t),e}}),Ao=(t,e,i)=>{const r=new Map;for(let s=e;s<=i;s++)r.set(t[s],s);return r},Je=te(class extends ee{constructor(t){if(super(t),t.type!==K.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let r;i===void 0?i=e:e!==void 0&&(r=e);const s=[],a=[];let n=0;for(const o of t)s[n]=r?r(o,n):n,a[n]=i(o,n),n++;return{values:a,keys:s}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,r]){const s=Rc(t),{values:a,keys:n}=this.dt(e,i,r);if(!Array.isArray(s))return this.ut=n,a;const o=this.ut??=[],l=[];let d,m,u=0,p=s.length-1,h=0,w=a.length-1;for(;u<=p&&h<=w;)if(s[u]===null)u++;else if(s[p]===null)p--;else if(o[u]===n[h])l[h]=nt(s[u],a[h]),u++,h++;else if(o[p]===n[w])l[w]=nt(s[p],a[w]),p--,w--;else if(o[u]===n[w])l[w]=nt(s[u],a[w]),Ft(t,l[w+1],s[u]),u++,w--;else if(o[p]===n[h])l[h]=nt(s[p],a[h]),Ft(t,s[u],s[p]),p--,h++;else if(d===void 0&&(d=Ao(n,h,w),m=Ao(o,u,p)),d.has(o[u]))if(d.has(o[p])){const C=m.get(n[h]),A=C!==void 0?s[C]:null;if(A===null){const $=Ft(t,s[u]);nt($,a[h]),l[h]=$}else l[h]=nt(A,a[h]),Ft(t,s[u],A),s[C]=null;h++}else Ve(s[p]),p--;else Ve(s[u]),u++;for(;h<=w;){const C=Ft(t,l[w+1]);nt(C,a[h]),l[h++]=C}for(;u<=p;){const C=s[u++];C!==null&&Ve(C)}return this.ut=n,co(t,l),U}}),ko={};f(ko,{compatibleControl:()=>Fo,formatWidgetDuration:()=>Bo,isRecord:()=>N,isWidgetFileFormat:()=>eh,localizedText:()=>Po,matchesWidgetFileFormat:()=>ih,parseWidgetDuration:()=>So,readWidgetOption:()=>lh,validWidgetOptionValue:()=>uh,widgetActionRows:()=>ch,widgetActionState:()=>ah,widgetConversionMethod:()=>hh,widgetDeclarations:()=>oh,widgetOptionAttribute:()=>zo,widgetOptionAttributeValue:()=>nh,widgetOptionControls:()=>Yc,widgetOptionDeclaration:()=>No,widgetOptionGroupState:()=>rh,widgetOptionState:()=>To,widgetOptionType:()=>Oo,widgetOptionTypes:()=>Do,widgetOptionValue:()=>yt,widgetReferenceOption:()=>dh,widgetTreeLeaves:()=>oe});var Do=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],Yc=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],Qc=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,th=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function eh(t){return typeof t=="string"&&(Qc.test(t)||th.test(t))}function ih(t,e){const i=e.toLowerCase();return i.startsWith(".")?t.name.toLowerCase().endsWith(i):t.type.split(";",1)[0].trim().toLowerCase()===i}function Bo(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(9).split("."),r=Number(e),s=Math.floor(r/3600),a=Math.floor(r/60)%60,n=i.replace(/0+$/,"");return`${s?`${s}:${String(a).padStart(2,"0")}`:a}:${String(r%60).padStart(2,"0")}${n?`.${n}`:""}`}function So(t){const e=t.trim().split(":");if(e.length>3||!e.every((s,a)=>(a===e.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(s)))return;const i=e.map(Number);if(i.slice(1).some(s=>s>=60))return;const r=i.reduce((s,a)=>s*60+a,0);return Number.isFinite(r)?r:void 0}var N=t=>!!t&&typeof t=="object"&&!Array.isArray(t),bt=t=>typeof t=="number"&&Number.isFinite(t)?t:void 0,wt=t=>typeof t=="string"?t:void 0,T=(t,e)=>{if(typeof t=="string")return t;if(!N(t))return;const i=Object.entries(t).filter(r=>typeof r[1]=="string");return Po(Object.fromEntries(i),e)},Ze=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,e=>e.toUpperCase());function Oo(t){return t===Boolean?"boolean":t===Number?"number":t===Array?"array":t===Object?"object":t===String||t===void 0?"string":Do.includes(t)?t:"string"}function zo(t,e){return e.attribute===!1?null:typeof e.attribute=="string"?e.attribute:t.toLowerCase()}function yt(t,e=0){return t==null||e>8?null:typeof t=="string"||typeof t=="boolean"?t:typeof t=="number"?Number.isFinite(t)?t:null:Array.isArray(t)?t.slice(0,1e3).map(i=>yt(i,e+1)):N(t)&&Object.getPrototypeOf(t)===Object.prototype||N(t)&&Object.getPrototypeOf(t)===null?Object.fromEntries(Object.entries(t).slice(0,1e3).map(([i,r])=>[i,yt(r,e+1)])):null}var jo=(t,e)=>({...t.hidden===!0?{hidden:!0}:{},...t.disabled===!0?{disabled:!0}:{},...T(t.disabledReason,e)?{disabledReason:T(t.disabledReason,e)}:{}});function rh(t,e,i){const r=N(e)?e:{};return{name:t,label:T(r.label,i)??Ze(t),...T(r.description,i)?{description:T(r.description,i)}:{},...r.collapsible===!0?{collapsible:!0}:{},...r.collapsed===!0?{collapsed:!0}:{},...r.advanced===!0?{advanced:!0}:{}}}var Fo=(t,e,i)=>t==="boolean"?e==="checkbox"||e==="switch":t==="string"?e==="language":t==="number"?e==="input"||e==="range"||e==="duration":t==="select"?e==="select"||i===!0&&e==="tree"||!i&&(e==="radio"||e==="segmented"):!1;function sh(t,e){const i=new Set;let r=1e3;const s=(a,n=0)=>n>8?[]:a.slice(0,Math.max(0,r)).flatMap(o=>{if(r--<=0||!N(o))return[];const l=T(o.label,e)??wt(o.value)??"Group",d=T(o.description,e),m={label:l,...d?{description:d}:{}};if(Array.isArray(o.children)){const u=s(o.children,n+1);return u.length?[{...m,children:u}]:[]}return typeof o.value!="string"||i.has(o.value)?[]:(i.add(o.value),[{...m,value:o.value}])});return s(t)}function oe(t){return t.flatMap(e=>e.children?oe(e.children):typeof e.value=="string"?[{value:e.value,label:e.label,...e.description?{description:e.description}:{}}]:[])}function To(t,e,i,r){const s=N(e)?e:{},a=Oo(s.type),n=a==="select"&&s.multiple===!0&&s.control==="tree"?sh(Array.isArray(s.options)?s.options:[],r):void 0,o=n?oe(n):Array.isArray(s.options)?s.options.flatMap(d=>N(d)&&typeof d.value=="string"?[{value:d.value,label:T(d.label,r)??d.value,...T(d.description,r)?{description:T(d.description,r)}:{}}]:[]):void 0,l={...jo(s,r),name:t,type:a,label:T(s.label,r)??Ze(t),attribute:zo(t,s),value:yt(i),...a==="boolean"&&s.attribute!==!1&&s.inverted===!0?{inverted:!0}:{},description:T(s.description,r),placeholder:T(s.placeholder,r),multiline:s.multiline===!0||void 0,min:bt(s.min),max:bt(s.max),step:bt(s.step),pattern:wt(s.pattern),minlength:bt(s.minlength),maxlength:bt(s.maxlength),swatches:Array.isArray(s.swatches)?s.swatches.filter(d=>typeof d=="string"):void 0,media:a==="media"&&(s.media==="image"||s.media==="audio"||s.media==="video")?s.media:void 0,accept:a==="media"?wt(s.accept):void 0,multiple:s.multiple===!0||void 0,choices:o,tree:n,selector:a==="reference"?wt(s.selector):void 0,excludeSelf:a==="reference"&&typeof s.excludeSelf=="boolean"?s.excludeSelf:void 0,group:wt(s.group),control:Fo(a,s.control,s.multiple)?s.control:void 0,unit:wt(s.unit),steps:a==="number"&&Array.isArray(s.steps)?[...new Set(s.steps.filter(d=>bt(d)!==void 0))].sort((d,m)=>d-m):void 0,readOnly:s.readOnly===!0||void 0};return Object.fromEntries(Object.entries(l).filter(([,d])=>d!==void 0))}function ah(t,e,i){const r=N(e)?e:{},s=T(r.description,i);return{name:t,label:T(r.label,i)??Ze(t),...s?{description:s}:{},...jo(r,i),...typeof r.group=="string"?{group:r.group}:{},...typeof r.buttonGroup=="string"?{buttonGroup:r.buttonGroup}:{},...typeof r.icon=="string"?{icon:r.icon}:{},...r.intent==="default"||r.intent==="danger"?{intent:r.intent}:{},...T(r.confirm,i)?{confirm:T(r.confirm,i)}:{},...N(r.input)&&r.input.type==="file"?{input:{type:"file",...typeof r.input.accept=="string"?{accept:r.input.accept}:{},...r.input.multiple===!0?{multiple:!0}:{}}}:{}}}function nh(t,e,i=!1,r=!1){return t==="boolean"?e===!r?"":null:e===null||e===""?null:t==="object"||t==="array"||t==="select"&&i?JSON.stringify(e):String(e)}function Po(t,e){if(typeof t=="string")return t;if(!t)return;const i=e.toLowerCase(),r=Object.keys(t).find(n=>n.toLowerCase()===i),s=i.split("-")[0],a=Object.keys(t).find(n=>n.toLowerCase()===s);return r&&t[r]||a&&t[a]||t._}function oh(t,e){const i=r=>{try{const s=t[r],a=N(s)?s:t.constructor[r];return N(a)?r==="convertFrom"||r==="convertTo"?a:ae(t,a)??{}:{}}catch{return{}}};return e==="options"?{...i("dynamicOptions"),...i(e)}:i(e)}function No(t,e,i){if(!N(i)||typeof i.attribute=="string"||i.attribute===!1)return i;let r;try{r=t.constructor.elementProperties}catch{return i}const s=r instanceof Map?r.get(e):void 0;return N(s)?typeof s.attribute=="string"||s.attribute===!1?{...i,attribute:s.attribute}:s.state===!0?{...i,attribute:!1}:i:i}function lh(t,e,i,r){const s=No(t,e,i);let a=null;try{a=t[e]}catch{}const n=To(e,s,a,r);if(n.inverted&&n.attribute!==null)return{...n,value:!t.hasAttribute(n.attribute)};if(a!==void 0||n.attribute===null)return n;const o=t.getAttribute(n.attribute),l=n.type==="boolean"?o!==null:n.type==="number"&&o!==null?Number(o):o;return{...n,value:yt(l)}}function uh(t,e,i){if(e===null||e==="")return!0;if(t.type==="boolean")return typeof e=="boolean";if(t.type==="number")return typeof e=="number"&&Number.isFinite(e)&&(t.control!=="duration"||e>=0)&&(t.min===void 0||e>=t.min)&&(t.max===void 0||e<=t.max)&&(!t.steps?.length||t.steps.includes(e))&&(t.control!=="duration"||!t.step||t.step<=0||Math.abs((e-(t.min??0))/t.step-Math.round((e-(t.min??0))/t.step))<1e-7);if(t.type==="reference")return typeof e=="string"&&!!t.choices?.some(r=>r.value===e);if(t.type==="select"){let r=null;if(t.control==="tree")try{r=i[t.name]}catch{return!1}const s=a=>typeof a=="string"&&(t.control==="tree"?!!t.choices?.some(n=>n.value===a)||Array.isArray(r)&&r.includes(a):!t.choices?.length||t.choices.some(n=>n.value===a));return t.multiple?Array.isArray(e)&&e.every(s):s(e)}return!0}function dh(t,e,i,r,s=i){if(e.type!=="reference")return e;const a=new Map;s.querySelectorAll("[id]").forEach(n=>{n.id&&a.set(n.id,(a.get(n.id)??0)+1)});try{const n=Array.from(i.querySelectorAll(e.selector??"*")).flatMap(o=>{if(!r(o)||!o.id||a.get(o.id)!==1||e.excludeSelf!==!1&&o===t)return[];const l=o.getAttribute("aria-label")||o.getAttribute("title")||o.localName;return[{value:o.id,label:`${l} #${o.id}`}]});return{...e,choices:n,...typeof e.value=="string"&&e.value&&!n.some(o=>o.value===e.value)?{referenceMissing:!0}:{}}}catch{return{...e,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function ch(t){const e=[];for(const i of t){const r=e.at(-1);i.buttonGroup&&r?.[0].buttonGroup===i.buttonGroup?r.push(i):e.push([i])}return e}function hh(t,e){try{const i=typeof e=="string"?t[e]:e;return typeof i=="function"?i:void 0}catch{return}}var ph=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],fh=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),Mo=t=>t.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function Lo(t){try{return new Intl.Locale(t).language}catch{return""}}function gh(t){const e=new Intl.DisplayNames([t],{type:"language",fallback:"none"});return e.resolvedOptions().locale.split("-")[0]===t.split("-")[0]?e.of(t):void 0}var le=[...ph].sort((t,e)=>t.name.localeCompare(e.name,"en",{sensitivity:"base"})).map(({code:t,name:e})=>{const i=gh(t),r=i&&Mo(i)!==Mo(e)&&!t.startsWith("en-")?`${e} (${i})`:e;return{value:t,label:r,description:t}}),vh=new Map(le.map(t=>[t.value,Lo(t.value)]));function mh(t=globalThis.navigator?.languages??[]){const e=new Set(t.map(Lo)),i=[],r=[];for(const s of le)(e.has(vh.get(s.value))?i:r).push(s);return!i.length||!r.length?le:[...i,{...r[0],dividerBefore:!0},...r.slice(1)]}function bh(t){const e=le.find(i=>i.value.toLowerCase()===t.toLowerCase());if(e)return e.label;try{return fh.of(t)??t}catch{return t}}var wh=globalThis.HTMLElement??class{},yh=class Kl extends wh{static observedAttributes=["label","value","placeholder","disabled"];#t;#e;#i;#a=new Map;constructor(){super();const e=this.attachShadow({mode:"open",delegatesFocus:!0}),i=this.ownerDocument,r=i.createElement("style");r.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#t=i.createElement("select"),this.#t.setAttribute("part","control"),this.#e=i.createElement("option"),this.#e.value="",this.#i=i.createElement("option"),this.#t.append(this.#e);for(const{value:s,label:a}of mh(i.defaultView?.navigator.languages)){const n=i.createElement("option");n.value=s,n.textContent=a,this.#a.set(s.toLowerCase(),s),this.#t.append(n)}this.#t.addEventListener("change",s=>{s.stopPropagation(),!this.disabled&&(this.value=this.#t.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),e.append(r,this.#t)}get label(){return this.getAttribute("label")??"Language"}set label(e){this.setAttribute("label",e)}get value(){return this.getAttribute("value")??""}set value(e){e?this.setAttribute("value",e):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(e){e===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",e)}connectedCallback(){for(const e of Kl.observedAttributes){if(!Object.hasOwn(this,e))continue;const i=Reflect.get(this,e);Reflect.deleteProperty(this,e),Reflect.set(this,e,i)}this.#t.setAttribute("aria-label",this.label),this.#t.disabled=this.disabled,this.#e.textContent=this.placeholder,this.#o()}attributeChangedCallback(e,i,r){i!==r&&(e==="value"?this.#o():e==="label"?this.#t.setAttribute("aria-label",this.label):e==="disabled"?this.#t.disabled=this.disabled:e==="placeholder"&&(this.#e.textContent=this.placeholder))}#o(){const e=this.value,i=this.#a.get(e.toLowerCase());e&&!i?(this.#i.value=e,this.#i.textContent=bh(e),this.#e.after(this.#i)):this.#i.remove(),this.#t.value=i??e}};function _h(){const t=globalThis.customElements;t&&!t.get("ww-language-picker")&&t.define("ww-language-picker",yh)}var Ro=P`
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

`;function xh(t,e){if(t.type==="boolean")return e.checked;if(t.type==="select"&&t.multiple)return Array.from(e.selectedOptions,i=>i.value);if(t.type==="number"){if(!e.value.trim())return null;if(t.control!=="duration")return Number(e.value);const i=So(e.value),r=t.step&&t.step>0?(i-(t.min??0))/t.step:0;if(i===void 0||t.min!==void 0&&i<t.min||t.max!==void 0&&i>t.max||Math.abs(r-Math.round(r))>1e-7){e.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),e.reportValidity();return}return i}if(t.type==="object"||t.type==="array"){if(!e.value.trim())return null;try{return yt(JSON.parse(e.value))}catch{e.setCustomValidity("Enter valid JSON"),e.reportValidity();return}}return e.value}function Io(t,e,i="",r){if(t.hidden)return y;const s=!!(t.disabled||t.readOnly),a=p=>{s||e(t.name,p)},n=p=>{if(s)return;const h=p.currentTarget;if("setCustomValidity"in h&&h.setCustomValidity(""),"checkValidity"in h&&!h.checkValidity()){h.reportValidity();return}const w=xh(t,h);w!==void 0&&a(w)},o=b`${t.description?b`<span class="develop-field-help">${t.description}</span>`:y}
    ${t.disabledReason&&s?b`<span class="develop-field-help">${t.disabledReason}</span>`:y}`,l=t.unit?b`<span class="widget-option-unit">${t.unit}</span>`:y,d=r?.label??b`<span class="develop-field-label" id=${`widget-${i}${t.name}`}>${t.label}</span>`;if(t.type==="boolean")return b`
    <label class="develop-field widget-option-checkbox" title=${t.disabledReason??t.description??""}>
      <input type="checkbox" class=${t.control==="switch"?"editor-switch":y} role=${t.control==="switch"?"switch":y}
        .checked=${t.value===!0} ?disabled=${s} @change=${n} />
      <span class="develop-field-label">${t.label}</span>${l}
    </label>${o}
  `;const m=t.value===null?"":typeof t.value=="object"?JSON.stringify(t.value,void 0,2):String(t.value);if(t.type==="select"&&t.control==="tree"){const p=new Set(Array.isArray(t.value)?t.value.filter(A=>typeof A=="string"):[]),h=(A,$)=>{const D=new Set(p);for(const M of A)$?D.add(M):D.delete(M);a([...D])},w=(A,$,D)=>{const M=oe(A).map(H=>H.value),j=M.filter(H=>p.has(H)).length;return b`<label><input type="checkbox" data-tree-group=${D??y} ?data-tree-select-all=${D===void 0}
        .checked=${M.length>0&&j===M.length} .indeterminate=${j>0&&j<M.length}
        ?disabled=${s||!M.length} @click=${H=>H.stopPropagation()}
        @change=${H=>h(M,H.currentTarget.checked)} />${$}</label>`},C=A=>b`<ul>${A.map($=>b`<li>
      ${$.children?b`<details><summary>${w($.children,$.label,$.label)}</summary>
        ${C($.children)}</details>`:b`<label title=${$.description??""}>
        <input type="checkbox" data-value=${$.value} .checked=${p.has($.value)} ?disabled=${s}
          @change=${D=>h([$.value],D.currentTarget.checked)} />${$.label}</label>`}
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
            ?disabled=${s} @change=${()=>a(h.value)} />${h.label}</label>`:b`
          <button type="button" aria-pressed=${t.value===h.value} title=${h.description??h.label}
            ?disabled=${s} @click=${()=>a(h.value)}>${h.label}</button>`)}
      </div>${l}${o}
    </div>`}let u;if(t.type==="number"&&t.control==="duration")u=b`<input type="text" data-duration aria-label=${t.label} inputmode="decimal" .value=${typeof t.value=="number"?Bo(t.value):""}
      placeholder=${t.placeholder??"m:ss"} min=${t.min??0} max=${t.max??y} step=${t.step??y}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${n} />`;else if(t.type==="reference"||t.type==="select"){const p=t.choices??[],h=!!(m&&!p.some(w=>w.value===m));u=r?b`<style-combobox .label=${t.label} .editable=${!1} .disabled=${s}
      .multiple=${!!t.multiple} .values=${Array.isArray(t.value)?t.value.map(String):[]}
      .value=${m} .placeholder=${t.placeholder??"Default"}
      .options=${[...t.multiple?[]:[{value:"",label:"Default"}],...!t.multiple&&h?[{value:m,label:t.type==="reference"?`Missing reference: #${m}`:m,disabled:t.type==="reference"}]:[],...p]}
      @combobox-change=${w=>{if(w.stopPropagation(),t.type==="reference"&&w.detail.value&&!p.some(A=>A.value===w.detail.value))return;const C=w.detail.values??[];t.multiple?a(p.length?C.filter(A=>p.some($=>$.value===A)):C):a(w.detail.value||null)}}></style-combobox>`:b`<select aria-label=${t.label} ?multiple=${t.multiple} ?disabled=${s} @change=${n}>
      ${t.multiple?y:b`<option value="" .selected=${!m}>${t.placeholder??"Default"}</option>`}
      ${!t.multiple&&h?b`<option .value=${m} .selected=${!0} ?disabled=${t.type==="reference"}>${t.type==="reference"?`Missing reference: #${m}`:m}</option>`:y}
      ${p.map(w=>b`<option .value=${w.value}
        .selected=${Array.isArray(t.value)?t.value.includes(w.value):w.value===m}>${w.label}</option>`)}
    </select>`}else if(t.type==="number"&&t.control==="range"){const p=[...new Set(t.steps??[])].sort((C,A)=>C-A).filter(C=>(t.min===void 0||C>=t.min)&&(t.max===void 0||C<=t.max)),h=p.length>0,w=typeof t.value=="number"?t.value:t.min??p[0]??0;u=b`<input type="range" aria-label=${t.label} min=${h?0:t.min??0} max=${h?p.length-1:t.max??100}
      step=${h?1:t.step??1} .value=${String(h?Math.max(0,p.indexOf(w)):w)}
      aria-valuetext=${`${m}${t.unit?` ${t.unit}`:""}`} ?disabled=${s}
      @input=${C=>{const A=C.currentTarget;a(h?p[Number(A.value)]:Number(A.value))}} /><output>${m}</output>`}else if(r&&t.type==="number"&&t.control!=="input"){const p=t.steps?.length?t.steps:[t.min??0,(t.min??0)+(t.step??1),t.max??(t.min??0)+10*(t.step??1)],h=[...new Set(p)].filter(w=>(t.min===void 0||w>=t.min)&&(t.max===void 0||w<=t.max));u=b`<style-combobox .showValue=${!0} .label=${`${t.label}${t.unit?` (${t.unit})`:""}`} .value=${m}
      .unit=${t.unit??""} .disabled=${s} .placeholder=${t.placeholder??"Default"}
      .options=${h.map((w,C)=>({value:String(w),label:t.steps?.length?"Value":["Low","Medium","High"][C]}))}
      @combobox-change=${w=>{w.stopPropagation();const C=w.detail.value.trim(),A=Number(C),$=document.createElement("input");if($.type="number",$.required=!0,t.min!==void 0&&($.min=String(t.min)),t.max!==void 0&&($.max=String(t.max)),$.step=t.step===void 0?"any":String(t.step),$.value=C,!C||Number.isFinite(A)&&$.checkValidity()&&(!t.steps?.length||t.steps.includes(A)))a(C?A:null);else{const D=w.currentTarget;D.value=m,D.close(!0)}}}></style-combobox>`}else t.type==="color"?u=r?b`<ribbon-combobox variant="color" .name=${`widget-${i}${t.name}`} .label=${t.label}
      .value=${r.safeColor(m)} .swatches=${t.swatches??[]} .disabled=${s}
      @ribbon-combobox-change=${p=>{p.stopPropagation(),a(p.detail.value||null)}}></ribbon-combobox>`:b`<input type="color" aria-label=${t.label} .value=${m}
      ?disabled=${s} @change=${n} />
      ${t.swatches?.length?b`<select aria-label=${`${t.label} presets`} ?disabled=${s} @change=${n}>
        <option value="" .selected=${!t.swatches.includes(m)}>Custom</option>
        ${t.swatches.map(p=>b`<option .value=${p} .selected=${p===m}>${p}</option>`)}
      </select>`:y}`:t.type==="media"?u=b`<div class="widget-option-media">
      <input type="url" aria-label=${t.label} .value=${m} placeholder=${t.placeholder??"https://\u2026"}
        ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${n} />
      <button type="button" class="widget-option-media-pick" ?disabled=${s}
        @click=${async p=>{const h=p.currentTarget,w=r?.pickMedia?await r.pickMedia(t):await fo(h,{media:t.media,accept:t.accept});w!==null&&!s&&a(w)}}>Choose…</button>
      ${m&&!s?b`<button type="button" class="widget-option-media-clear" @click=${()=>a(null)}>Clear</button>`:y}
    </div>`:t.type==="object"||t.type==="array"?u=b`<textarea data-json aria-label=${t.label} spellcheck="false" .value=${m} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${n}></textarea>`:t.type==="string"&&t.control==="language"?(_h(),u=b`<ww-language-picker .label=${t.label} .value=${m} .placeholder=${t.placeholder} .disabled=${s}
      @change=${p=>a(p.currentTarget.value||null)}></ww-language-picker>`):t.type==="string"&&t.multiline?u=b`<textarea aria-label=${t.label} .value=${m} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      minlength=${t.minlength??y} maxlength=${t.maxlength??y} @change=${n}></textarea>`:u=b`<input type=${t.type==="string"?"text":t.type} aria-label=${t.label} .value=${m} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      min=${t.min??y} max=${t.max??y} step=${t.step??(!r&&t.type==="number"?"any":y)}
      pattern=${t.pattern??y} minlength=${t.minlength??y} maxlength=${t.maxlength??y}
      @change=${n} />`;return b`<div class="develop-field widget-option-field">${d}
    <span class="widget-option-value">${u}${r&&t.type==="number"&&!t.control?y:l}</span>${o}</div>`}function Uo(t,e,i,r,s){const a=t.filter(d=>!d.hidden),n=e.filter(d=>!d.hidden);if(!a.length&&!n.length)return y;const o=d=>b`
    ${a.filter(m=>(m.group||void 0)===d).map(r)}
    ${s(n.filter(m=>(m.group||void 0)===d))}`,l=[...i];for(const d of[...a,...n])d.group&&!l.some(m=>m.name===d.group)&&l.push({name:d.group,label:d.group});return b`<div class="widget-options">${o()}
    ${Je(l.filter(d=>[...a,...n].some(m=>m.group===d.name)),d=>d.name,d=>b`
      <section class="widget-option-group" data-group=${d.name}>
        ${d.collapsible||d.advanced?b`<details .open=${!d.collapsed&&!d.advanced}>
          <summary>${d.label}</summary>
          ${d.description?b`<p class="develop-field-help">${d.description}</p>`:y}
          <div class="widget-option-group-fields">${o(d.name)}</div>
        </details>`:b`<strong>${d.label}</strong>
          ${d.description?b`<p class="develop-field-help">${d.description}</p>`:y}
          <div class="widget-option-group-fields">${o(d.name)}</div>`}
      </section>`)}
  </div>`}var Vo=Object.defineProperty,Ch=Object.getOwnPropertyDescriptor,$h=Object.getOwnPropertyNames,Eh=Object.prototype.hasOwnProperty,Ah=(t,e)=>{for(var i in e)Vo(t,i,{get:e[i],enumerable:!0})},Wo=(t,e,i,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of $h(e))!Eh.call(t,s)&&s!==i&&Vo(t,s,{get:()=>e[s],enumerable:!(r=Ch(e,s))||r.enumerable});return t},Ho=(t,e,i)=>(Wo(t,e,"default"),i&&Wo(i,e,"default")),qo={};Ah(qo,{BrowserWidgetResultStorage:()=>Ko,HttpWidgetResultStorage:()=>Zo,LitElementWw:()=>il,WidgetDrawer:()=>Bh,WidgetResultConflict:()=>_t,effectAccepts:()=>Kc,hasShape:()=>Gc,isBoolean:()=>go,isDataBlockType:()=>Ge,isNumber:()=>re,isSeries:()=>vo,isString:()=>se,isTable:()=>mo,renderWidgetOptionField:()=>Io,renderWidgetOptions:()=>Uo,requestMedia:()=>fo,resolveDeclarations:()=>ae,widgetOptionControlStyles:()=>Ro,widgetResultEndpoint:()=>Xe});var B={};Ho(B,ko);var _t=class extends Error{constructor(){super("A newer result is already saved.")}};function ue(t){return t==="application/json"||t==="application/xml"}function Go(t){if(t.type==="application/json")t.text.trim()&&JSON.parse(t.text);else{if(/<\/script[\s/>]/i.test(t.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(t.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var Ko=class{constructor(t,e){this.storage=t,this.key=e}async load(t){t.throwIfAborted();const e=this.storage.getItem(this.key);if(e===null)return null;const i=JSON.parse(e);if(!ue(i?.type)||typeof i.text!="string")throw new Error("The browser result is invalid.");return{type:i.type,text:i.text,revision:e}}async save(t,e,i){if(i.throwIfAborted(),this.storage.getItem(this.key)!==e)throw new _t;const r=JSON.stringify(t);return this.storage.setItem(this.key,r),r}};function Xe(t,e){const i=new URL(t,e);if(!["http:","https:"].includes(i.protocol)||i.username||i.password||i.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return i}function Jo(t){const e=t.headers.get("ETag");return e&&/^"[!#-~\u0080-\u00ff]*"$/.test(e)?e:null}var Zo=class{constructor(t,e=globalThis.fetch.bind(globalThis)){this.request=e,this.endpoint=Xe(t.href,t.href)}endpoint;fetch(t,e){return this.request(this.endpoint.href,{...t,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([e,AbortSignal.timeout(15e3)])})}async load(t){const e=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},t);if(e.status===404)return null;if(e.status!==200)throw new Error(`Could not load the remote result (HTTP ${e.status}).`);const i=e.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!ue(i))throw new Error("The endpoint must return a JSON or XML result.");const r=Jo(e);if(!r)throw new Error("The endpoint must return a strong ETag.");return{type:i,text:await e.text(),revision:r}}async save(t,e,i){const r=await this.fetch({method:"PUT",headers:{"Content-Type":t.type,...e===null?{"If-None-Match":"*"}:{"If-Match":e}},body:t.text},i);if(r.status===412)throw new _t;if(![200,201,204].includes(r.status))throw new Error(`Could not save the remote result (HTTP ${r.status}).`);const s=Jo(r);if(s)return s;const a=await this.load(i);if(a?.type===t.type&&a.text===t.text)return a.revision;throw new _t}};function kh(t){const e=[];for(let a=t;a;){const n=a.getRootNode();if(a.id&&Array.from(n.querySelectorAll("[id]")).filter(o=>o.id===a.id).length===1)e.unshift(`#${a.id}`);else{const o=a.parentNode?.children;e.unshift(`${a.localName}:${o?Array.from(o).indexOf(a):0}`)}a.parentElement&&!e[0].startsWith("#")?a=a.parentElement:a="host"in n?n.host:null}const{origin:i,pathname:r,search:s}=new URL(t.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([i,r,s,e])}`}function Xo(t){return Array.from(t.children).find(e=>e.localName==="script"&&e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.getAttribute("slot")==="data"&&ue(e.getAttribute("type"))&&!e.hasAttribute("src"))}var Dh=class{constructor(t,e,i,r,s){this.block=t,this.type=e,this.defaults=i,this.storage=r,this.update=s,this.widget=t.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=t.textContent??"",t.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&Xo(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=t=>{t.target!==this.block||t.defaultPrevented||(t.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(t,e={}){this.block.dispatchEvent(new CustomEvent(t,{bubbles:!0,detail:{mode:"local",...e}}))}report(t,e){this.status={state:t,message:e},this.update(this.status),t==="loading"&&this.notify("datapending"),(t==="saving"||t==="saved"||t==="error"||t==="conflict")&&this.notify("datapersistence",{state:t==="saving"?"pending":t==="saved"?"saved":"error",message:e})}fail(t){if(this.controller.signal.aborted)return;const e=t instanceof Error?t.message:String(t);this.ready||this.notify("dataerror",{message:e}),this.report(t instanceof _t?"conflict":"error",e)}async load(){const t=this.controller.signal;this.report("loading");try{const e=await this.storage.load(t);if(t.aborted||!this.current)return;if(e&&e.type!==this.type)throw new Error("The saved result uses a different format.");e&&Go(e),this.revision=e?.revision??null;const i=e?.text??this.defaults;this.saved=this.type==="application/json"?i.replace(/</g,"\\u003c"):i;const r=this.block.textContent!==this.loadBase;!r&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),e&&r&&this.dirty?this.fail(new _t):(this.report(e?"saved":"ready"),this.flush())}catch(e){this.fail(e)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const t=this.block.textContent??"";t!==this.observed&&(this.observed=t,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const t=this.controller.signal;this.saving=!0;try{for(;!t.aborted&&this.current&&this.dirty;){const e={type:this.type,text:this.block.textContent??""};Go(e),this.report("saving");const i=await this.storage.save(e,this.revision,t);if(t.aborted||!this.current)return;this.revision=i,this.saved=e.text}!t.aborted&&this.status.state==="saving"&&this.report("saved")}catch(e){this.fail(e)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},Yo=new WeakMap,Qo={kind:"browser"},Bh=class extends at{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[Ro,P`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(t){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(e=>{const i=this.target;e.some(({target:r})=>r===i||r.parentNode===i||this.binding?.block.contains(r))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),t.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=t=>{t.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(t=this.target){return!!t&&t===this.target&&this.isConnected&&t.isConnected&&t.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const t=this.ownerDocument.defaultView?.localStorage;if(!t)throw new Error("Browser storage is unavailable.");return t}endpoint(t){if(!t.trim())throw new Error("Enter a storage endpoint.");return Xe(t.trim(),this.ownerDocument.baseURI).href}sync(){const t=this.target;if(!this.active(t)){this.setting!==void 0&&this.reset();return}const e=t.getAttribute("standalone").trim(),i=t.id;if(e!==this.setting||i!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=e,this.identity=i,this.key=kh(t);let a=null;try{a=this.browserStorage().getItem(this.preferenceKey)}catch{}const n=a??e;this.draftKind=n?"http":"browser",this.draftUrl=n||e;try{this.destination=n?{kind:"http",url:this.endpoint(n)}:Qo,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const r=Xo(t),s=r?.type;if(this.binding&&(this.binding.block!==r||this.binding.type!==s)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!r||!ue(s)){this.defaults=void 0;return}if(this.defaults?.block!==r||this.defaults.type!==s){const a=Yo.get(r),n=a?.type===s?a:{type:s,text:r.textContent??""};Yo.set(r,n),this.defaults={block:r,...n}}!this.binding&&this.destination&&!this.status&&this.bind(r,s),this.binding?.changed()}bind(t,e){if(!(!this.destination||!this.defaults||!this.key))try{const i=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new Ko(this.browserStorage(),this.key):new Zo(new URL(this.destination.url)));this.binding=new Dh(t,e,this.defaults.text,i,r=>{this.status=r,this.requestUpdate()})}catch(i){this.status={state:"error",message:this.message(i)},t.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=t=>{t.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(Qo)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=t=>{t.preventDefault();const e=t.currentTarget.querySelector("#storage-url");if(!e)return;let i;try{i=this.endpoint(e.value)}catch(r){e.setCustomValidity(this.message(r)),e.reportValidity();return}this.switchStorage({kind:"http",url:i})&&(this.draftUrl=i),this.requestUpdate()};switchStorage(t){if(this.status?.state==="saving")return!1;if(t.kind===this.destination?.kind&&(t.kind==="browser"||this.destination.kind==="http"&&this.destination.url===t.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=t;try{this.browserStorage().setItem(this.preferenceKey,t.kind==="http"?t.url:"")}catch{}return this.sync(),!0}message(t){const e=t instanceof Error?t.message:String(t??"");return e.trim()?e:"The action could not be completed."}confirm(t){return this.ownerDocument.defaultView?.confirm?.(t)===!0}locale(t){return t.closest("[lang]")?.getAttribute("lang")??t.ownerDocument.documentElement.lang??"en"}option(t,e,i){const r=(0,B.readWidgetOption)(t,e,i,this.locale(t));return(0,B.widgetReferenceOption)(t,r,t.getRootNode(),s=>s.namespaceURI==="http://www.w3.org/1999/xhtml"&&s.localName.includes("-")&&s.matches(":defined"))}setOption=(t,e)=>{const i=this.target;if(!this.active(i))return;const r=(0,B.widgetDeclarations)(i,"options");if(!Object.hasOwn(r,t))return;const s=this.option(i,t,r[t]);if(s.hidden||s.disabled||s.readOnly||!(0,B.validWidgetOptionValue)(s,e,i)){this.requestUpdate();return}try{if(s.attribute===null)i[t]=e;else{const a=s.attribute.toLowerCase();if(a.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(a))throw new TypeError(`The ${a} attribute cannot be set as an option.`);const n=(0,B.widgetOptionAttributeValue)(s.type,e,s.multiple,s.inverted);if(n===null)i.removeAttribute(s.attribute);else{const o=n.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(a)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(o))throw new TypeError("The option contains an unsafe URL.");i.setAttribute(s.attribute,n)}}this.actionError=void 0}catch(a){this.actionError={name:"",message:this.message(a)}}this.requestUpdate()};action(t,e){const i=(0,B.widgetDeclarations)(t,"actions"),r=Object.hasOwn(i,e)?(0,B.widgetConversionMethod)(t,e):void 0;return r?{method:r,state:(0,B.widgetActionState)(e,i[e],this.locale(t))}:void 0}async run(t,e){if(this.running)return;const i=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await e()}catch(r){this.running===i&&(this.actionError={name:t,message:this.message(r)})}finally{this.running===i&&(this.running=void 0,this.requestUpdate())}}invoke=t=>{const e=this.target;if(!this.active(e)||this.running||this.fileSelection)return;const i=this.action(e,t);if(!i||i.state.hidden||i.state.disabled||i.state.confirm&&!this.confirm(i.state.confirm))return;const r=async s=>{const a=this.action(e,t);!this.active(e)||a?.method!==i.method||a.state.hidden||a.state.disabled||a.state.confirm!==i.state.confirm||JSON.stringify(a.state.input)!==JSON.stringify(i.state.input)||s&&!a.state.input?.multiple&&s.length!==1||await this.run(t,async()=>{s?await i.method.call(e,s):await i.method.call(e)})};i.state.input?this.pick({accept:i.state.input.accept??"",multiple:i.state.input.multiple,select:r}):r()};pick(t){const e=this.renderRoot.querySelector("input[type=file]");e.accept=t.accept,e.multiple=t.multiple===!0,e.value="",this.fileSelection=t;try{e.click()}catch(i){this.fileSelection=void 0,this.actionError={name:"",message:this.message(i)}}this.requestUpdate()}filePicked=t=>{const e=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!e||t.type==="cancel")return;const i=Array.from(t.currentTarget.files??[]);i.length&&e.select(i)};formats(t,e){return Object.entries((0,B.widgetDeclarations)(t,e)).filter(([i,r])=>(0,B.isWidgetFileFormat)(i)&&(0,B.widgetConversionMethod)(t,r)).map(([i])=>i)}convert(t,e,i){if(!this.active(t)||this.running||this.fileSelection)return;const r=()=>{const n=(0,B.widgetDeclarations)(t,e);return Object.hasOwn(n,i)?(0,B.widgetConversionMethod)(t,n[i]):void 0},s=r();if(!s)return;const a=async n=>this.run(`${e}:${i}`,async()=>{if(!this.active(t)||r()!==s)return;const o=n?.[0];if(e==="convertFrom"&&(!o||!(0,B.matchesWidgetFileFormat)(o,i)))throw new TypeError(`Choose a ${i} file to import.`);const l=o?t.outerHTML:null,d=await(o?s.call(t,o):s.call(t));if(!(!this.active(t)||r()!==s)){if(d===null||d===!1){if(o)throw new Error("The file could not be imported into the selected widget.");return}if(l!==null&&l!==t.outerHTML)throw new Error("The widget changed before the file could be imported.");if(o){if(typeof d!="function")throw new TypeError("A file importer must return a function that applies the imported content.");d.call(t)}else{const m=t.ownerDocument.defaultView;if(!(d instanceof m.File)||!d.name||!(0,B.matchesWidgetFileFormat)(d,i))throw new TypeError(`The widget must return a ${i} file.`);const u=m.URL.createObjectURL(d),p=t.ownerDocument.createElement("a");p.href=u,p.download=d.name,p.click(),m.setTimeout(()=>m.URL.revokeObjectURL(u),1e3)}}});e==="convertFrom"?this.pick({accept:i,select:a}):a()}renderActions(t){const e=i=>b`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${i.intent??y}
        ?disabled=${i.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(i.name)}>${i.label}</button>
      ${i.description?b`<span class="develop-field-help">${i.description}</span>`:y}
      ${i.disabled&&i.disabledReason?b`<span class="develop-field-help">${i.disabledReason}</span>`:y}
      ${this.actionError?.name===i.name?b`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:y}
    </div>`;return b`<div class="widget-actions">${(0,B.widgetActionRows)(t).map(i=>i.length===1?e(i[0]):b`<div class="choice-group widget-action-group" role="group">${i.map(e)}</div>`)}</div>`}renderConversions(t){const e=this.formats(t,"convertFrom"),i=this.formats(t,"convertTo");if(!e.length&&!i.length)return y;const r=(s,a,n)=>s.map(o=>b`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(t,a,o)}>${n} ${o}</button>
    `);return b`<div class="conversion-group" role="group" aria-label="Import and export">
      ${r(e,"convertFrom","Import")}${r(i,"convertTo","Export")}
    </div>`}renderStorage(){const t=this.status?.state==="saving";return b`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${Y(this.draftKind)} ?disabled=${t} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?b`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${Y(this.draftUrl)} @input=${e=>{const i=e.currentTarget;i.setCustomValidity(""),this.draftUrl=i.value}}>
        <button type="submit" ?disabled=${t}>Apply</button>
      </div>`:y}
    </form>`}render(){const t=this.target;if(!this.active(t))return y;const e=Object.entries((0,B.widgetDeclarations)(t,"options")).map(([n,o])=>this.option(t,n,o)),i=Object.keys((0,B.widgetDeclarations)(t,"actions")).flatMap(n=>{const o=this.action(t,n);return o?[o.state]:[]}),r=Object.entries((0,B.widgetDeclarations)(t,"optionGroups")).map(([n,o])=>(0,B.widgetOptionGroupState)(n,o,this.locale(t))),s=Uo(e,i,r,n=>Io(n,this.setOption),n=>this.renderActions(n)),a=this.renderConversions(t);return s===y&&a===y&&!this.defaults?y:b`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${s}${a}
        ${this.running?b`<span role="status">Working…</span>`:y}
        ${this.actionError&&!i.some(n=>n.name===this.actionError?.name)?b`<p class="error" role="alert">${this.actionError.message}</p>`:y}
        ${this.defaults?this.renderStorage():y}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};Ho(qo,B);var tl=new WeakMap,el=new WeakMap;function Sh(t){const e=t.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(e?.hostname??""))return;const i=t.constructor;let r=el.get(i);r||el.set(i,r=new Set);const s=t,a=n=>{if(!n||typeof n!="object")return!1;const o=Object.getPrototypeOf(n);return o===Object.prototype||o===null};for(const n of["permissions","options","actions","data","localize"]){if(r.has(n))continue;let o;try{const l=s[n];o=n==="data"?!Object.hasOwn(t,n):l===void 0||(n==="localize"?typeof l?.getLocale=="function"&&typeof l?.setLocale=="function":a(l)&&Object.values(l).every(a))}catch{o=!1}o||(r.add(n),console.warn(`<${t.localName}> uses "${n}" for a value that conflicts with the WebWriter widget API.`))}}var il=class extends Pc(at){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const t=this.constructor;for(const e of["options","actions","permissions","optionGroups"])e in this||!Co(t[e])||Object.defineProperty(this,e,{configurable:!0,get:()=>ae(this,t[e]),set:i=>Object.defineProperty(this,e,{value:i,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const t=this.constructor;let e=tl.get(t);if(!e){e=new CustomElementRegistry;for(const[i,r]of Object.entries(t.scopedElements))e.define(i,r);tl.set(t,e)}return e}createRenderRoot(){const t=this.constructor,e=this.registry,i=this.shadowRoot??this.attachShadow({...t.shadowRootOptions,customElementRegistry:e});Fn(i,t.elementStyles),this.renderOptions.renderBefore??=i.firstChild;const r=i.customElementRegistry;return this.renderOptions.creationScope={importNode:(s,a)=>this.ownerDocument.importNode(s,{customElementRegistry:r,selfOnly:!a})},i}get editable(){return this.isContentEditable}get standalone(){return this.#t.standalone}set standalone(t){this.#t.standalone=t}get lang(){return Ke(this)}set lang(t){t==null?this.removeAttribute("lang"):this.setAttribute("lang",t)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...Eo])]}attributeChangedCallback(t,e,i){super.attributeChangedCallback(t,e,i),Eo.includes(t)&&this.#t.attributeChanged(t,e,i)}#t=new Xc(this,{language:()=>this.lang,editable:()=>this.editable,update:(t,e)=>{if(this.requestUpdate(t,e),t==="lang"&&this.isConnected&&this.localize){const i=r=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:r}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),i)}catch(r){i(r)}}},dataPending:t=>this.dataPending(t),dataChanged:(t,e)=>this.dataChanged(t,e),dataError:(t,e)=>this.dataError(t,e)});get widgetRuntime(){return this.#t}languageChanged(){this.#t.contextChanged()}get data(){return this.#t.data}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#t.dataType}get dataReady(){return this.#t.dataReady}dataPending(t){}dataChanged(t,e){}dataError(t,e){}setData(t,e,i={}){this.#t.setData(t,e,i)}#e=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),Sh(this),this.renderRoot.addEventListener("slotchange",this.#e),this.#t.connect()}disconnectedCallback(){this.#t.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#e),super.disconnectedCallback()}},Oh=["permissions","options","actions","data","localize"];function rl(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var sl=new WeakMap;function ot(t,e,i){if(!rl())return;const r=sl.get(t)??sl.set(t,new Set).get(t);r.has(e)||(r.add(e),console.warn(i))}function zh(t,e){if(rl())for(const i of Oh){let r;try{r=t[i]}catch{continue}r===e&&ot(t.constructor,`member:${i}`,`<${t.localName}>: the public member "${i}" holds a module controller. The editor reads "${i}" as a declaration, so store the controller in a private field (#${i}).`)}}function jh(t,e,i){const r=new AbortController,s=new AbortController,a=new MutationObserver(()=>o()),n=()=>{a.disconnect(),s.abort()},o=()=>s.signal.aborted?!r.signal.aborted:e()?!0:(n(),r.abort(),!1);if(i?.aborted)n();else{for(let l=t;l;){a.observe(l,{attributes:!0});const d=l.getRootNode();l=d instanceof ShadowRoot?d.host:null}i?.addEventListener("abort",n,{once:!0,signal:s.signal}),o()}return{signal:r.signal,check:o}}var al=class{constructor(t,e={}){this.host=t,this.#t=e.root??(()=>t.shadowRoot)}#t;#e=null;#i=new Set;#a=new Set;get root(){const t=this.#t();if(!t)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return t}get connected(){return this.#e!==null}connect(){this.#e||(this.#e=new AbortController,zh(this.host,this),this.onConnect())}disconnect(){const t=this.#e;t&&(this.#e=null,t.abort())}refresh(){if(this.#e){for(const t of[...this.#a])t.check();this.onRefresh()}}subscribe(t){return this.#i.add(t),()=>this.#i.delete(t)}onConnect(){}onRefresh(){}get signal(){if(!this.#e)throw new Error(`${this.constructor.name} is not connected`);return this.#e.signal}listen(t,e,i,r={}){t.addEventListener(e,i,{...r,signal:this.signal})}cleanup(t){this.signal.addEventListener("abort",t,{once:!0})}notify(){for(const t of[...this.#i])t()}whileAllowed(t,e){const i=e?AbortSignal.any([e,this.signal]):this.signal,r=jh(this.host,t,i);if(!i.aborted&&!r.signal.aborted){this.#a.add(r);const s=()=>this.#a.delete(r);i.addEventListener("abort",s,{once:!0}),r.signal.addEventListener("abort",s,{once:!0})}return r.signal}},Fh={no:"nb",nb:"no"},Th={cnr:"sr-ME"},Ye=t=>t.trim().replace(/_/g,"-").toLowerCase();function Qe(t,e,i){if(!t)return;const r=[];for(let n=t;n;n=n.includes("-")?n.slice(0,n.lastIndexOf("-")):"")r.push(n);const s=r[r.length-1];for(const n of r)if(n!==s||n===t){const o=e.get(n);if(o)return o}for(const n of r){const o=i?.get(n),l=o&&Qe(Ye(o),e,null);if(l)return l}const a=[s];try{const n=new Intl.Locale(t).maximize(),o=n.script==="Aran"?"Arab":n.script,l=e.get(`${n.language}-${o}`.toLowerCase())??e.get(`${n.language}-${n.region}`.toLowerCase());if(l)return l;n.language!==s&&a.push(n.language)}catch{}for(const n of a){const o=e.get(n);if(o)return o}for(const n of a)for(const[o,l]of e)if(o.startsWith(`${n}-`))return l}function Ph(t,e,i,r={}){const s=new Map([e,...i].map(u=>[u.toLowerCase(),u])),a=new Map(Object.entries({...Th,...r}).map(([u,p])=>[Ye(u),p])),n=Ye(t),o=Qe(n,s,a);if(o)return o;const[l,...d]=n.split("-"),m=Fh[l];return m&&Qe([m,...d].join("-"),s,a)||e}var ti="en";function Nh(t,e={}){const i={},r=new Map,s=new Map;for(const[a,n]of Object.entries(e))typeof n=="function"?r.set(a,n):i[a]=n;return{defaults:t,locales:Object.keys(e),catalogs:i,load(a){if(Object.hasOwn(i,a))return Promise.resolve(i[a]);const n=r.get(a);if(!n)return Promise.resolve(void 0);let o=s.get(a);return o||(o=new Promise(d=>d(n())).then(d=>i[a]=d.default).finally(()=>s.delete(a)),s.set(a,o)),o}}}function Mh(t){for(let e=t;e;){const i=e.widgetRuntime,r=i?i.lang:Ke(e);if(r||e.closest("[lang]"))return r;const s=e.getRootNode();e=s instanceof ShadowRoot?s.host:null}return""}function Lh(t,e){return Ph(e,ti,t.locales)}function Rh(t,e,i){return{...t.defaults,...t.catalogs[e],...typeof i=="function"?i():i}}var de=new WeakMap;function Ih(t,e){let i=de.get(t);if(!i){const a=new Set,n=new MutationObserver(()=>{for(const o of[...a])o()});n.observe(t,{attributes:!0,attributeFilter:["lang"],subtree:!0}),de.set(t,i={observer:n,listeners:a})}const{observer:r,listeners:s}=i;return s.add(e),()=>{s.delete(e),!(s.size>0||de.get(t)!==i)&&(r.disconnect(),de.delete(t))}}function nl(t,e){const i=[];for(let r=t;r;){const s=r.widgetRuntime,a=r.getRootNode();s&&i.push(s.subscribe(e)),(!s||a instanceof ShadowRoot)&&i.push(Ih(a,e)),r=a instanceof ShadowRoot?a.host:null}return()=>i.forEach(r=>r())}var Uh=class{#t;#e;#i;#a=null;#o=null;#r=new Set;#s;constructor(t,e,i){this.#t=t,this.#e=e,this.#i=i}get language(){return Mh(this.#t)}get locale(){const t=this.language;return this.#a?.language!==t&&(this.#a={language:t,locale:Lh(this.#e,t)}),this.#a.locale}get loaded(){const t=this.locale;return t===ti||Object.hasOwn(this.#e.catalogs,t)}get current(){const t=this.locale,e=this.#e.catalogs[t];if(e||this.#n(t),this.#o?.locale===t&&this.#o.catalog===e)return this.#o.table;const i=Rh(this.#e,t,this.#i);return typeof this.#i!="function"&&(this.#o={locale:t,catalog:e,table:i}),i}follow(t){const e=()=>`${this.locale} ${this.loaded}`;let i=e();const r=()=>{this.#n(this.locale);const o=e();o!==i&&(i=o,t())},s=nl(this.#t,r),a=()=>{this.#s=void 0,r()},n=this.#t.ownerDocument.defaultView;return n?.addEventListener("online",a),this.#r.add(r),this.#s=void 0,this.#n(this.locale),()=>{this.#r.delete(r),n?.removeEventListener("online",a),s()}}#n(t){t===this.#s||t===ti||Object.hasOwn(this.#e.catalogs,t)||(this.#s=t,this.#e.load(t).then(()=>[...this.#r].forEach(e=>e()),e=>{const i={locale:t,error:e};this.#t.dispatchEvent(new CustomEvent("localizationerror",{detail:i,bubbles:!0,composed:!0}))}))}},Vh={"af-NA":()=>Promise.resolve().then(()=>(su(),Ni)),"af-ZA":()=>Promise.resolve().then(()=>(au(),Li)),am:()=>Promise.resolve().then(()=>(nu(),Ii)),ar:()=>Promise.resolve().then(()=>(ou(),Vi)),az:()=>Promise.resolve().then(()=>(lu(),Hi)),be:()=>Promise.resolve().then(()=>(uu(),Gi)),bg:()=>Promise.resolve().then(()=>(du(),Ji)),bn:()=>Promise.resolve().then(()=>(cu(),Xi)),bs:()=>Promise.resolve().then(()=>(hu(),Qi)),ca:()=>Promise.resolve().then(()=>(pu(),er)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(fu(),rr)),ckb:()=>Promise.resolve().then(()=>(gu(),ar)),"ckb-Arab":()=>Promise.resolve().then(()=>(vu(),or)),cs:()=>Promise.resolve().then(()=>(mu(),ur)),cy:()=>Promise.resolve().then(()=>(bu(),cr)),da:()=>Promise.resolve().then(()=>(wu(),pr)),de:()=>Promise.resolve().then(()=>(yu(),gr)),dv:()=>Promise.resolve().then(()=>(_u(),mr)),el:()=>Promise.resolve().then(()=>(xu(),wr)),es:()=>Promise.resolve().then(()=>(Cu(),_r)),et:()=>Promise.resolve().then(()=>($u(),Cr)),eu:()=>Promise.resolve().then(()=>(Eu(),Er)),fa:()=>Promise.resolve().then(()=>(Au(),kr)),fi:()=>Promise.resolve().then(()=>(ku(),Br)),fil:()=>Promise.resolve().then(()=>(Du(),Or)),fr:()=>Promise.resolve().then(()=>(Bu(),jr)),ga:()=>Promise.resolve().then(()=>(Su(),Tr)),gl:()=>Promise.resolve().then(()=>(Ou(),Nr)),gu:()=>Promise.resolve().then(()=>(zu(),Lr)),ha:()=>Promise.resolve().then(()=>(ju(),Ir)),he:()=>Promise.resolve().then(()=>(Fu(),Vr)),hi:()=>Promise.resolve().then(()=>(Tu(),Hr)),hr:()=>Promise.resolve().then(()=>(Pu(),Gr)),hu:()=>Promise.resolve().then(()=>(Nu(),Jr)),hy:()=>Promise.resolve().then(()=>(Mu(),Xr)),id:()=>Promise.resolve().then(()=>(Lu(),Qr)),is:()=>Promise.resolve().then(()=>(Ru(),es)),it:()=>Promise.resolve().then(()=>(Iu(),rs)),ja:()=>Promise.resolve().then(()=>(Uu(),as)),jv:()=>Promise.resolve().then(()=>(Vu(),os)),ka:()=>Promise.resolve().then(()=>(Wu(),us)),kk:()=>Promise.resolve().then(()=>(Hu(),cs)),km:()=>Promise.resolve().then(()=>(qu(),ps)),kn:()=>Promise.resolve().then(()=>(Gu(),gs)),ko:()=>Promise.resolve().then(()=>(Ku(),ms)),ku:()=>Promise.resolve().then(()=>(Ju(),ws)),"ku-Arab":()=>Promise.resolve().then(()=>(Zu(),_s)),"ku-Latn":()=>Promise.resolve().then(()=>(Xu(),Cs)),ky:()=>Promise.resolve().then(()=>(Yu(),Es)),la:()=>Promise.resolve().then(()=>(Qu(),ks)),lb:()=>Promise.resolve().then(()=>(td(),Bs)),lo:()=>Promise.resolve().then(()=>(ed(),Os)),lt:()=>Promise.resolve().then(()=>(id(),js)),lv:()=>Promise.resolve().then(()=>(rd(),Ts)),mk:()=>Promise.resolve().then(()=>(sd(),Ns)),ml:()=>Promise.resolve().then(()=>(ad(),Ls)),mn:()=>Promise.resolve().then(()=>(nd(),Is)),mr:()=>Promise.resolve().then(()=>(od(),Vs)),ms:()=>Promise.resolve().then(()=>(ld(),Hs)),mt:()=>Promise.resolve().then(()=>(ud(),Gs)),my:()=>Promise.resolve().then(()=>(dd(),Js)),nb:()=>Promise.resolve().then(()=>(cd(),Xs)),ne:()=>Promise.resolve().then(()=>(hd(),Qs)),nl:()=>Promise.resolve().then(()=>(pd(),ea)),nn:()=>Promise.resolve().then(()=>(fd(),ra)),no:()=>Promise.resolve().then(()=>(gd(),aa)),om:()=>Promise.resolve().then(()=>(vd(),oa)),or:()=>Promise.resolve().then(()=>(md(),ua)),pa:()=>Promise.resolve().then(()=>(bd(),ca)),pl:()=>Promise.resolve().then(()=>(wd(),pa)),ps:()=>Promise.resolve().then(()=>(yd(),ga)),pt:()=>Promise.resolve().then(()=>(_d(),ma)),"pt-BR":()=>Promise.resolve().then(()=>(xd(),wa)),"pt-PT":()=>Promise.resolve().then(()=>(Cd(),_a)),ro:()=>Promise.resolve().then(()=>($d(),Ca)),ru:()=>Promise.resolve().then(()=>(Ed(),Ea)),si:()=>Promise.resolve().then(()=>(Ad(),ka)),sk:()=>Promise.resolve().then(()=>(kd(),Ba)),sl:()=>Promise.resolve().then(()=>(Dd(),Oa)),so:()=>Promise.resolve().then(()=>(Bd(),ja)),sq:()=>Promise.resolve().then(()=>(Sd(),Ta)),sr:()=>Promise.resolve().then(()=>(Od(),Na)),"sr-Cyrl":()=>Promise.resolve().then(()=>(zd(),La)),"sr-Latn":()=>Promise.resolve().then(()=>(jd(),Ia)),"sr-ME":()=>Promise.resolve().then(()=>(Fd(),Va)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(Td(),Ha)),sv:()=>Promise.resolve().then(()=>(Pd(),Ga)),sw:()=>Promise.resolve().then(()=>(Nd(),Ja)),ta:()=>Promise.resolve().then(()=>(Md(),Xa)),te:()=>Promise.resolve().then(()=>(Ld(),Qa)),tg:()=>Promise.resolve().then(()=>(Rd(),en)),th:()=>Promise.resolve().then(()=>(Id(),sn)),ti:()=>Promise.resolve().then(()=>(Ud(),nn)),tk:()=>Promise.resolve().then(()=>(Vd(),ln)),tpi:()=>Promise.resolve().then(()=>(Wd(),dn)),tr:()=>Promise.resolve().then(()=>(Hd(),hn)),uk:()=>Promise.resolve().then(()=>(qd(),fn)),ur:()=>Promise.resolve().then(()=>(Gd(),vn)),uz:()=>Promise.resolve().then(()=>(Kd(),bn)),vi:()=>Promise.resolve().then(()=>(Jd(),yn)),"yue-Hans":()=>Promise.resolve().then(()=>(Zd(),xn)),"yue-Hant":()=>Promise.resolve().then(()=>(Xd(),$n)),zh:()=>Promise.resolve().then(()=>(Yd(),An)),"zh-Hans":()=>Promise.resolve().then(()=>(Qd(),Dn)),"zh-Hant":()=>Promise.resolve().then(()=>(tc(),Sn))},Wh=Nh({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},Vh);function Hh(t,e){const i=new CSSStyleSheet;return i.replaceSync(e),t.adoptedStyleSheets=[i,...t.adoptedStyleSheets],Object.assign(()=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(s=>s!==i)},{sheet:i})}var ol="ww-permissionsrequest";function ce(t){if(!t||typeof t!="object")return!1;const e=Object.getPrototypeOf(t);return e===Object.prototype||e===null}function qh(t){let e=t;for(let i=e.getRootNode();i instanceof ShadowRoot;i=e.getRootNode())e=i.host;return e}function ei(t){let e;const i={provide:r=>e=r};return t.dispatchEvent(new CustomEvent(ol,{detail:i,bubbles:!0,composed:!0})),e}function Gh(t,e){return(ei(t)??new Kh(qh(t))).can(e)}var Kh=class extends al{#t;#e={editing:!1,granted:[]};#i;#a=null;#o="";constructor(t,e={}){super(t,e),this.#t=e}get names(){const t=Object.keys(this.#s);return t.includes("edit")?(ot(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),t.filter(e=>e!=="edit")):t}attributeOf(t){const e=this.#t.attribute?.(t);if(e)return e;const i=this.#s[t];if(ce(i)&&typeof i.attribute=="string")return i.attribute;const r=this.host.constructor.elementProperties,s=r instanceof Map?r.get(t):void 0,a=ce(s)?s.attribute:void 0;return typeof a=="string"?a:t.toLowerCase()}get editing(){return this.#t.editing?this.#t.editing():this.#i?this.#i.editing:this.#r?.editable??this.host.isContentEditable}can(t){return this.editing?!0:t==="edit"?!1:this.names.includes(t)?this.host.hasAttribute(this.attributeOf(t)):this.#i?.can(t)??!1}getSnapshot(){return this.#e}onConnect(){this.#i=this.#t.editing?void 0:ei(this.host),this.#i&&this.cleanup(this.#i.subscribe(()=>this.#n(!0))),this.listen(this.host,ol,e=>{e.target===this.host&&(e.stopPropagation(),e.detail.provide(this))}),this.cleanup(Hh(this.root,"[data-ww-can][hidden] { display: none !important; }"));const t=this.#r;t&&this.cleanup(t.subscribe(()=>this.#n())),this.#a=new MutationObserver(()=>this.#n()),this.cleanup(()=>{this.#a?.disconnect(),this.#a=null,this.#o="",this.#i=void 0}),this.#n()}onRefresh(){this.#n()}get#r(){return this.host.widgetRuntime}get#s(){const t=this.host,e=t.permissions;if(ce(e))return e;const i=t.constructor.permissions;return ce(i)?i:{}}#n(t=!1){const e=this.names,i=["contenteditable",...e.map(o=>this.attributeOf(o))];this.#a&&i.join()!==this.#o&&(this.#o=i.join(),this.#a.observe(this.host,{attributeFilter:i}));const r=this.editing,s=e.filter(o=>this.host.hasAttribute(this.attributeOf(o))),a=this.#e,n=t||r!==a.editing||s.join()!==a.granted.join();n&&(this.#e={editing:r,granted:s});for(const o of this.root.querySelectorAll("[data-ww-can]")){const l=this.can(o.dataset.wwCan);o.dataset.wwCanMode==="disable"?o.inert===l&&(o.inert=!l):!!o.hidden===l&&(o.hidden=!l)}n&&this.notify()}},he=new WeakMap;function ii(t,e,i){t.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:i}))}function Jh(t){const e=[];for(let i=t;i;)i=i instanceof ShadowRoot?i.host:i.parentNode,i&&e.push(i);return e}function ll(t,e){if(he.get(t)!==e)return;he.delete(t),e.watch?.disconnect();const i=t.isConnected?void 0:e.path.find(r=>r.isConnected);ii(t,"ww-transactionend"),i&&ii(i,"ww-transactionend",{host:t})}function Zh(t,e){if(!(e.watch||!t.isConnected)){e.watch=new MutationObserver(()=>{t.isConnected||ll(t,e)});for(const i of e.path)(i.nodeType===Node.DOCUMENT_NODE||i.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&e.watch.observe(i,{childList:!0,subtree:!0})}}function ul(t,e){let i=he.get(t);i?i.depth++:(i={depth:1,path:Jh(t)},he.set(t,i),ii(t,"ww-transactionstart"));const r=i,s=()=>{--r.depth===0&&ll(t,r)};let a;try{a=e()}catch(n){throw s(),n}return a instanceof Promise?(Zh(t,r),a.finally(s)):(s(),a)}var Xh=["label","description","placeholder"],ri=t=>typeof t.label=="function"||typeof t.description=="function"||!!t.children?.some(ri);function J(t){const{type:e}=t;return e===Boolean||e==="boolean"?"boolean":e===Number||e==="number"?"number":e==="select"&&t.multiple===!0?"list":"string"}var Yh=Object.freeze([]);function lt(t){const e=J(t);return t.default===void 0?e==="boolean"?!1:e==="list"?Yh:void 0:ai(t,t.default)?.value??t.default}var si=t=>J(t)==="boolean"&&t.default===!0;function pe(t,e){const i=t.replace(/[A-Z]/g,r=>`-${r.toLowerCase()}`);return e.attribute??(si(e)?`no-${i}`:i)}function fe(t){const e=i=>i.flatMap(r=>r.children?e(r.children):r.value===void 0?[]:[r]);return e(t.options??[])}function ge(t,e){return typeof t!="object"||typeof e!="object"?t===e:t.length===e.length&&t.every((i,r)=>i===e[r])}var dl=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,cl=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,hl={date:new RegExp(`^${dl}$`),time:new RegExp(`^${cl}$`),"datetime-local":new RegExp(`^${dl}T${cl}$`),color:/^#[0-9a-f]{6}$/};function Qh(t,e){const{type:i,pattern:r,minlength:s,maxlength:a}=t;if(typeof i=="string"&&hl[i]&&!hl[i].test(e)||s!==void 0&&e.length<s||a!==void 0&&e.length>a)return!1;if(i==="select"){const n=fe(t);if(n.length&&!n.some(o=>o.value===e))return!1}if(r===void 0)return!0;try{return new RegExp(`^(?:${r})$`,"v").test(e)}catch{return!0}}function t0(t,e){const{steps:i,control:r}=t,s=t.min??(r==="duration"?0:-1/0),a=Math.min(Math.max(e,s),t.max??1/0);return i?.length?i.reduce((n,o)=>Math.abs(o-a)<Math.abs(n-a)?o:n):a}function ai(t,e){switch(J(t)){case"boolean":return typeof e=="boolean"?{value:e}:null;case"number":{const i=typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN;return Number.isFinite(i)?{value:t0(t,i)}:null}case"list":{if(!Array.isArray(e)||!e.every(s=>typeof s=="string"))return null;const i=fe(t).map(s=>s.value);if(i.length&&!e.every(s=>i.includes(s)))return null;const r=i.length?i.filter(s=>e.includes(s)):[...new Set(e)];return{value:Object.freeze(r)}}default:{if(typeof e!="string"&&typeof e!="number")return null;const i=t.type==="color"?String(e).toLowerCase():String(e);return Qh(t,i)?{value:i}:null}}}var ni=t=>t==null||t==="";function ve(t,e,i=lt(t)){if(ni(e))return lt(t);const r=ai(t,e);return r?r.value:i}function pl(t,e){const i=J(t);if(i==="boolean")return e!==null!==si(t);if(i!=="list"||ni(e))return ve(t,e);let r;try{r=JSON.parse(e)}catch{return lt(t)}if(!Array.isArray(r))return lt(t);const s=fe(t).map(a=>a.value);return ve(t,r.filter(a=>typeof a=="string"&&(!s.length||s.includes(a))))}function fl(t,e){const i=ve(t,e);return i===void 0||ge(i,lt(t))?null:typeof i=="boolean"?"":typeof i=="object"?JSON.stringify(i):String(i)}function me(t,e){if(typeof t!="object")return t;const i=Object.keys(t),r=a=>i.find(n=>n.toLowerCase()===a),s=r(e.toLowerCase())??r(e.toLowerCase().split("-")[0])??"_";return t[s]??t._}function gl(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(3).split("."),r=Number(e),s=Math.floor(r/3600),a=Math.floor(r/60)%60,n=i.replace(/0+$/,"");return`${s?`${s}:${String(a).padStart(2,"0")}`:String(a)}:${String(r%60).padStart(2,"0")}${n?`.${n}`:""}`}function e0(t){const e=t.trim().split(":"),i=(s,a)=>(a===e.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(s);if(e.length>3||!e.every(i))return;const r=e.map(Number);if(!r.slice(1).some(s=>s>=60))return r.reduce((s,a)=>s*60+a,0)}var i0=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,vl=/^(text|search|url|tel|email|password|textarea)$/,oi=t=>t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement,li=(t,e)=>e.control==="duration"&&vl.test(t.type),ui=(t,e)=>t.type==="range"&&!!e.steps?.length,r0=(t,e)=>t.type==="radio"||t.type==="checkbox"&&e!=="boolean";function Pt(t,e,i){t.getAttribute(e)!==i&&t.setAttribute(e,i)}function s0(t,e,i,r){const s=J(e);if(t instanceof HTMLSelectElement&&s==="list")return{value:[...t.selectedOptions].map(n=>n.value)};if(t.type==="checkbox"){const n=t;if(s==="boolean")return{value:n.checked};if(s!=="list")return n.checked?{value:n.value}:{value:null};const o=(Array.isArray(i)?i:[]).filter(l=>l!==n.value);return{value:n.checked?[...o,n.value]:o}}if(t.type==="radio")return t.checked?{value:t.value}:void 0;if(s==="list")return;if(s!=="number")return{value:t.value};if(t.value.trim()==="")return r?{value:null}:void 0;if(ui(t,e))return{value:e.steps[Number(t.value)]};const a=li(t,e)?e0(t.value):Number(t.value);return a===void 0||Number.isNaN(a)?void 0:{value:a}}function ml(t,e,i){const r=J(e),s=Array.isArray(i)?i:[];if(t instanceof HTMLSelectElement&&r==="list")for(const a of t.options)a.selected=s.includes(a.value);else if(t.type==="checkbox"||t.type==="radio"){const a=t;a.checked=r==="boolean"?i===!0:r==="list"?s.includes(a.value):a.value===String(i??"")}else{let a=String(i??"");typeof i=="number"&&ui(t,e)?a=String(e.steps.indexOf(i)):typeof i=="number"&&li(t,e)&&(a=gl(i)),t.value!==a&&(t.value=a)}}function a0(t){if(t.hasAttribute("aria-labelledby"))return!0;for(const e of t.labels??[]){const i=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let r=i.nextNode();r;r=i.nextNode())if(!t.contains(r)&&r.nodeValue?.trim())return!0}return!1}var n0=new Set([Object,Array,"object","array"]),o0=class extends al{#t;#e;#i={values:{},disabled:{}};#a="";#o=new Map;#r=new WeakMap;#s=null;#n=new Map;#m=!1;constructor(t,e={}){super(t,e),this.#t=e,this.#e=new Uh(t,Wh,e.messages)}get declarations(){return this.#t.declarations??this.host.constructor.settings??{}}get language(){return this.#e.language}get(t){const e=this.declarations[t];if(!e)return;const i=this.host.getAttribute(pe(t,e)),r=this.#o.get(t);if(r&&r.text===i)return r.value;const s=pl(e,i);return this.#o.set(t,{text:i,value:s}),s}set(t,e){const i=this.declarations[t];if(!i)return!1;const r=ni(e)?{value:lt(i)}:ai(i,e);if(!r)return!1;if(ge(r.value,this.get(t)))return!0;const s=pe(t,i),a=fl(i,r.value),{rendered:n}=this.#t;return ul(this.host,()=>(a===null?this.host.removeAttribute(s):this.host.setAttribute(s,a),n?.())),!0}disabledOf(t){const e=this.declarations[t]?.disabled;return e?.(this.host)||!1}labelOf(t,e){const i=this.declarations[t];if(e===void 0)return me(this.#l(i?.label),this.language)??t;const r=i?fe(i).find(s=>s.value===e):void 0;return me(this.#l(r?.label),this.language)??e}#l(t){return typeof t=="function"?t(this.host):t}#f(t){return t.some(ri)?t.map(({label:e,description:i,children:r,...s})=>({...s,...e===void 0?{}:{label:this.#l(e)},...i===void 0?{}:{description:this.#l(i)},...r?{children:this.#f(r)}:{}})):t}#d(t){const e=Xh.filter(r=>typeof t[r]=="function").map(r=>[r,this.#l(t[r])]),i=t.options?.some(ri)?[["options",this.#f(t.options)]]:[];return Object.fromEntries([...e,...i])}editorOptions(){const t=this.#t.negativeBooleans==="property",e=Object.entries(this.declarations).map(([i,r])=>{const{default:s,disabled:a,...n}=r,o=this.disabledOf(i),l=pe(i,r),d=si(r)?t?{attribute:!1}:{attribute:l,inverted:!0}:{attribute:l},m=o?o===!0?{disabled:!0}:{disabled:!0,disabledReason:o}:{};return[i,{...n,...this.#d(r),...d,...m}]});return Object.fromEntries(e)}defineProperties(t=this.host){for(const e of Object.keys(this.declarations))Object.defineProperty(t,e,{get:()=>this.get(e),set:i=>void this.set(e,i),configurable:!0,enumerable:!0})}getSnapshot(){return this.#i}onConnect(){this.#x();const t=new MutationObserver(()=>this.#g());t.observe(this.host,{attributes:!0}),this.cleanup(()=>t.disconnect()),this.cleanup(nl(this.host,()=>this.#g())),this.cleanup(this.#e.follow(()=>this.#g())),this.listen(this.root,"input",e=>this.#w(e,!1)),this.listen(this.root,"change",e=>this.#w(e,!0)),this.listen(this.root,"focusout",e=>{this.#s&&e.target===this.#s.control&&this.#E(this.#s.control)}),this.cleanup(()=>{this.#_();for(const e of this.#n.values())e.remove();this.#n.clear(),this.#o.clear(),this.#m=!1}),this.#a=this.#c(),this.#g()}onRefresh(){this.#g()}#x(){const{host:t}=this,e=t.constructor,i=t.optionGroups??e.optionGroups??{};for(const[r,s]of Object.entries(this.declarations)){const a=Object.getOwnPropertyDescriptor(t,r);a&&"value"in a&&ot(e,`setting-shadowed:${r}`,`<${t.localName}>: a class field named "${r}" shadows the setting of that name. Remove the field; the setting provides the property.`),n0.has(s.type)&&ot(e,`setting-type:${r}`,`<${t.localName}>: the setting "${r}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),s.group!==void 0&&!Object.hasOwn(i,s.group)&&ot(e,`setting-group:${s.group}`,`<${t.localName}>: the setting "${r}" names the group "${s.group}", which is not declared in static optionGroups.`)}}#c(){const t=Object.entries(this.declarations);return JSON.stringify([this.language,t.map(([e])=>this.disabledOf(e)),t.map(([,e])=>this.#d(e))])}#g(){const t=Object.keys(this.declarations),e=Object.fromEntries(t.map(l=>[l,this.get(l)])),i=Object.fromEntries(t.map(l=>[l,this.disabledOf(l)]).filter(([,l])=>l)),r=this.#i,s=!t.every(l=>l in r.values&&ge(e[l],r.values[l]))||JSON.stringify(i)!==JSON.stringify(r.disabled);s&&(this.#i={values:e,disabled:i});const a=this.#c();a!==this.#a&&(this.#a=a,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:n}=this;for(const l of n.querySelectorAll("[data-ww-setting-label]"))this.#b(l);const o=[...n.querySelectorAll("[data-ww-setting]")].filter(oi);for(const l of o)this.#p(l,!1);this.#h(o),s&&this.notify()}#h(t){this.#m||!t.some(e=>e.closest("[data-ww-can]"))||(this.#m=!0,!ei(this.host)&&ot(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#u(t,e,i){const r=this.#r.get(t)?.get(e),s=t.getAttribute(e);if(s!==null&&s!==r)return;if(i===null){s!==null&&t.removeAttribute(e),this.#r.get(t)?.delete(e);return}Pt(t,e,i),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set(e,i)}#b(t){const[e,i]=t.dataset.wwSettingLabel.split("=",2);if(!this.declarations[e])return;const r=this.#r.get(t)?.get("text");if(t.childNodes.length&&t.textContent!==r)return;const s=this.labelOf(e,i);t.textContent!==s&&(t.textContent=s),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set("text",s)}#p(t,e){const i=t.dataset.wwSetting,r=this.declarations[i];if(!r){ot(this.host.constructor,`setting-unknown:${i}`,`<${this.host.localName}>: data-ww-setting="${i}" names no declared setting.`);return}const s=J(r);this.#C(t,r,s),t instanceof HTMLSelectElement&&this.#y(t,r),t.type==="color"&&this.#v(t,i,r),!e&&i0.test(t.type)&&this.root.activeElement===t||(ml(t,r,this.get(i)),t.setCustomValidity(""));const n=this.disabledOf(i);t.disabled!==!!n&&(t.disabled=!!n);const o=n&&n!==!0?me(n,this.language)??null:null;this.#u(t,"aria-description",o),this.#u(t,"title",o);const l=a0(t)?null:r0(t,s)?this.labelOf(i,t.value):this.labelOf(i);this.#u(t,"aria-label",l)}#C(t,e,i){if(i==="number"&&(t.type==="number"||t.type==="range")){const{steps:r}=e,s=ui(t,e),a=s?{min:0,max:r.length-1,step:1}:{min:e.min,max:e.max,step:e.step};for(const[l,d]of Object.entries(a))d!==void 0&&Pt(t,l,String(d));if(a.step===void 0&&this.#u(t,"step","any"),t.type!=="range")return;const n=this.get(t.dataset.wwSetting),o=typeof n!="number"?null:e.control==="duration"?gl(n):e.unit?`${n} ${e.unit}`:s?String(n):null;this.#u(t,"aria-valuetext",o)}else if(i==="string"&&vl.test(t.type)){const{pattern:r,minlength:s,maxlength:a}=e;r!==void 0&&t.localName==="input"&&Pt(t,"pattern",r),s!==void 0&&Pt(t,"minlength",String(s)),a!==void 0&&Pt(t,"maxlength",String(a))}}#y(t,e){if([...t.children].some(u=>!u.hasAttribute("data-ww-choice")))return;const{language:i}=this,r=u=>me(u.label,i)??u.value??"",s=e.unit?` ${e.unit}`:"",a=J(e)==="number"?(e.steps??[]).map(u=>({value:String(u),label:`${u}${s}`})):this.#f(e.options??[]),n=u=>u.children?u.children.flatMap(n):u.value===void 0?[]:[u],o=JSON.stringify([i,a]);if(this.#r.get(t)?.get("choices")===o&&t.options.length===a.flatMap(n).length)return;const l=t.ownerDocument,d=u=>{const p=l.createElement("option");return p.setAttribute("data-ww-choice",""),p.value=u.value,p.textContent=r(u),p};t.replaceChildren(...a.flatMap(u=>{if(!u.children)return u.value===void 0?[]:[d(u)];const p=l.createElement("optgroup");return p.setAttribute("data-ww-choice",""),p.label=r(u),p.append(...n(u).map(d)),[p]})),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set("choices",o)}#v(t,e,i){const r=i.swatches??[],s=`ww-swatches-${e}`,a=t.getAttribute("list");if(a!==null&&a!==this.#r.get(t)?.get("list"))return;let n=this.#n.get(e);if(!r.length){n?.remove(),this.#n.delete(e),this.#u(t,"list",null);return}n||(n=t.ownerDocument.createElement("datalist"),n.id=s,n.setAttribute("data-ww-swatches",""),this.#n.set(e,n)),[...n.options].map(o=>o.value).join()!==r.join()&&n.replaceChildren(...r.map(o=>{const l=t.ownerDocument.createElement("option");return l.value=o,l})),n.parentNode!==this.root&&this.root.append(n),this.#u(t,"list",s)}#w(t,e){const i=t.target.closest?.("[data-ww-setting]");if(!oi(i))return;const r=i.dataset.wwSetting,s=this.declarations[r];if(!s)return;const a=i.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(r)||a&&!Gh(this.host,a)){this.#s?.control===i&&this.#_(),ml(i,s,this.get(r));return}const n=s0(i,s,this.get(r),e);if(n){this.#$(i);const o=this.set(r,n.value);i.setCustomValidity(o?"":this.#e.current.invalid)}else J(s)==="number"&&i.value.trim()!==""&&li(i,s)&&i.setCustomValidity(this.#e.current.invalidDuration);e&&this.#E(i)}#$(t){if(this.#s&&this.#s.control!==t&&this.#_(),!this.#s){let e;ul(this.host,()=>new Promise(i=>e=i)),this.#s={control:t,close:e,timer:void 0}}clearTimeout(this.#s.timer),this.#s.timer=setTimeout(()=>this.#_(),this.#t.entryTimeout??5e3)}#E(t){this.#_();const e=t.dataset.wwSetting;for(const i of this.root.querySelectorAll("[data-ww-setting]"))oi(i)&&i.dataset.wwSetting===e&&this.#p(i,!0)}#_(){const t=this.#s;if(!t)return;this.#s=null,clearTimeout(t.timer);const e=this.connected?this.#t.rendered?.():void 0;e?e.then(t.close,t.close):t.close()}},di=new WeakMap,bl=new WeakSet;function l0(t,e,i){const r={attribute:pe(e,i),reflect:!0,noAccessor:!0,converter:{fromAttribute:s=>pl(i,s),toAttribute:s=>fl(i,s)}};t.createProperty(e,r),Object.defineProperty(t.prototype,e,{get(){const s=di.get(this);return s&&e in s?s[e]:lt(i)},set(s){const a=this[e],n=ve(i,s,a);if(ge(n,a))return;const o=di.get(this)??di.set(this,{}).get(this);o[e]=n,this.requestUpdate(e,a)},configurable:!0,enumerable:!0})}function u0(t,e,i={}){class r extends t{static settings=e;static finalize(){if(!bl.has(this)){bl.add(this);const a=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[n,o]of Object.entries(a??{}))l0(this,n,o)}t.finalize.call(this)}settingsCore=new o0(this,{...i,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...a){super(...a);const n=this.constructor;for(const l of Object.keys(n.settings??{}))this.requestUpdate(l,void 0,{...n.getPropertyOptions(l),reflect:!1});const o=this.settingsCore;this.addController({hostConnected:()=>o.connect(),hostDisconnected:()=>o.disconnect(),hostUpdated:()=>o.refresh()})}get options(){return{...ae(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return r}var d0=P`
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
`,ci=new Set,xt=new Map,Z,hi="ltr",pi="en",wl=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(wl){const t=new MutationObserver(_l);hi=document.documentElement.dir||"ltr",pi=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function yl(...t){t.map(e=>{const i=e.$code.toLowerCase();xt.has(i)?xt.set(i,Object.assign(Object.assign({},xt.get(i)),e)):xt.set(i,e),Z||(Z=e)}),_l()}function _l(){wl&&(hi=document.documentElement.dir||"ltr",pi=document.documentElement.lang||navigator.language),[...ci.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var c0=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){ci.add(this.host)}hostDisconnected(){ci.delete(this.host)}dir(){return`${this.host.dir||hi}`.toLowerCase()}lang(){const t=`${this.host.lang||pi}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return Z?Z.$code.toLowerCase():"en"}}getTranslationData(t){var e,i;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const s=r.language.toLowerCase(),a=(i=(e=r.region)===null||e===void 0?void 0:e.toLowerCase())!==null&&i!==void 0?i:"",n=xt.get(`${s}-${a}`),o=xt.get(s);return{locale:r,language:s,region:a,primary:n,secondary:o}}exists(t,e){var i;const{primary:r,secondary:s}=this.getTranslationData((i=e.lang)!==null&&i!==void 0?i:this.lang());return e=Object.assign({includeFallback:!1},e),!!(r&&r[t]||s&&s[t]||e.includeFallback&&Z&&Z[t])}term(t,...e){const{primary:i,secondary:r}=this.getTranslationData(this.lang());let s;if(i&&i[t])s=i[t];else if(r&&r[t])s=r[t];else if(Z&&Z[t])s=Z[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof s=="function"?s(...e):s}date(t,e){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),e).format(t)}number(t,e){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),e).format(t)}relativeTime(t,e,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(t,e)}},xl={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};yl(xl);var h0=xl,be=class extends c0{};yl(h0);var Q=P`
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
`,Cl=Object.defineProperty,p0=Object.defineProperties,f0=Object.getOwnPropertyDescriptor,g0=Object.getOwnPropertyDescriptors,$l=Object.getOwnPropertySymbols,v0=Object.prototype.hasOwnProperty,m0=Object.prototype.propertyIsEnumerable,El=t=>{throw TypeError(t)},Al=(t,e,i)=>e in t?Cl(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Nt=(t,e)=>{for(var i in e||(e={}))v0.call(e,i)&&Al(t,i,e[i]);if($l)for(var i of $l(e))m0.call(e,i)&&Al(t,i,e[i]);return t},kl=(t,e)=>p0(t,g0(e)),c=(t,e,i,r)=>{for(var s=r>1?void 0:r?f0(e,i):e,a=t.length-1,n;a>=0;a--)(n=t[a])&&(s=(r?n(e,i,s):n(s))||s);return r&&s&&Cl(e,i,s),s},Dl=(t,e,i)=>e.has(t)||El("Cannot "+i),b0=(t,e,i)=>(Dl(t,e,"read from private field"),i?i.call(t):e.get(t)),w0=(t,e,i)=>e.has(t)?El("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),y0=(t,e,i,r)=>(Dl(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),_0=t=>(e,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},x0={attribute:!0,type:String,converter:pt,reflect:!1,hasChanged:ke},C0=(t=x0,e,i)=>{const{kind:r,metadata:s}=i;let a=globalThis.litPropertyMetadata.get(s);if(a===void 0&&globalThis.litPropertyMetadata.set(s,a=new Map),r==="setter"&&((t=Object.create(t)).wrapped=!0),a.set(i.name,t),r==="accessor"){const{name:n}=i;return{set(o){const l=e.get.call(this);e.set.call(this,o),this.requestUpdate(n,l,t,!0,o)},init(o){return o!==void 0&&this.C(n,void 0,t,o),o}}}if(r==="setter"){const{name:n}=i;return function(o){const l=this[n];e.call(this,o),this.requestUpdate(n,l,t,!0,o)}}throw Error("Unsupported decorator location: "+r)};function v(t){return(e,i)=>typeof i=="object"?C0(t,e,i):((r,s,a)=>{const n=s.hasOwnProperty(a);return s.constructor.createProperty(a,r),n?Object.getOwnPropertyDescriptor(s,a):void 0})(t,e,i)}function V(t){return v({...t,state:!0,attribute:!1})}var Bl=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,i),i);function Ct(t,e){return(i,r,s)=>{const a=n=>n.renderRoot?.querySelector(t)??null;if(e){const{get:n,set:o}=typeof r=="object"?i:s??(()=>{const l=Symbol();return{get(){return this[l]},set(d){this[l]=d}}})();return Bl(i,r,{get(){let l=n.call(this);return l===void 0&&(l=a(this),(l!==null||this.hasUpdated)&&o.call(this,l)),l}})}return Bl(i,r,{get(){return a(this)}})}}var we,W=class extends at{constructor(){super(),w0(this,we,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){const i=new CustomEvent(t,Nt({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(i),i}static define(t,e=this,i={}){const r=customElements.get(t);if(!r){try{customElements.define(t,e,i)}catch{customElements.define(t,class extends e{},i)}return}let s=" (unknown version)",a=s;"version"in e&&e.version&&(s=" v"+e.version),"version"in r&&r.version&&(a=" v"+r.version),!(s&&a&&s===a)&&console.warn(`Attempted to register <${t}>${s}, but <${t}>${a} has already been registered.`)}attributeChangedCallback(t,e,i){b0(this,we)||(this.constructor.elementProperties.forEach((r,s)=>{r.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),y0(this,we,!0)),super.attributeChangedCallback(t,e,i)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,i)=>{t.has(i)&&this[i]==null&&(this[i]=e)})}};we=new WeakMap,W.version="2.20.1",W.dependencies={},c([v()],W.prototype,"dir",2),c([v()],W.prototype,"lang",2);var Sl=class extends W{constructor(){super(...arguments),this.localize=new be(this)}render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};Sl.styles=[Q,d0];var Mt=new WeakMap,Lt=new WeakMap,Rt=new WeakMap,fi=new WeakSet,ye=new WeakMap,gi=class{constructor(t,e){this.handleFormData=i=>{const r=this.options.disabled(this.host),s=this.options.name(this.host),a=this.options.value(this.host),n=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!r&&!n&&typeof s=="string"&&s.length>0&&typeof a<"u"&&(Array.isArray(a)?a.forEach(o=>{i.formData.append(s,o.toString())}):i.formData.append(s,a.toString()))},this.handleFormSubmit=i=>{var r;const s=this.options.disabled(this.host),a=this.options.reportValidity;this.form&&!this.form.noValidate&&((r=Mt.get(this.form))==null||r.forEach(n=>{this.setUserInteracted(n,!0)})),this.form&&!this.form.noValidate&&!s&&!a(this.host)&&(i.preventDefault(),i.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),ye.set(this.host,[])},this.handleInteraction=i=>{const r=ye.get(this.host);r.includes(i.type)||r.push(i.type),r.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const r of i)if(typeof r.checkValidity=="function"&&!r.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const r of i)if(typeof r.reportValidity=="function"&&!r.reportValidity())return!1}return!0},(this.host=t).addController(this),this.options=Nt({form:i=>{const r=i.form;if(r){const a=i.getRootNode().querySelector(`#${r}`);if(a)return a}return i.closest("form")},name:i=>i.name,value:i=>i.value,defaultValue:i=>i.defaultValue,disabled:i=>{var r;return(r=i.disabled)!=null?r:!1},reportValidity:i=>typeof i.reportValidity=="function"?i.reportValidity():!0,checkValidity:i=>typeof i.checkValidity=="function"?i.checkValidity():!0,setValue:(i,r)=>i.value=r,assumeInteractionOn:["sl-input"]},e)}hostConnected(){const t=this.options.form(this.host);t&&this.attachForm(t),ye.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),ye.delete(this.host),this.options.assumeInteractionOn.forEach(t=>{this.host.removeEventListener(t,this.handleInteraction)})}hostUpdated(){const t=this.options.form(this.host);t||this.detachForm(),t&&this.form!==t&&(this.detachForm(),this.attachForm(t)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(t){t?(this.form=t,Mt.has(this.form)?Mt.get(this.form).add(this.host):Mt.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),Lt.has(this.form)||(Lt.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Rt.has(this.form)||(Rt.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const t=Mt.get(this.form);t&&(t.delete(this.host),t.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),Lt.has(this.form)&&(this.form.reportValidity=Lt.get(this.form),Lt.delete(this.form)),Rt.has(this.form)&&(this.form.checkValidity=Rt.get(this.form),Rt.delete(this.form)),this.form=void 0))}setUserInteracted(t,e){e?fi.add(t):fi.delete(t),t.requestUpdate()}doAction(t,e){if(this.form){const i=document.createElement("button");i.type=t,i.style.position="absolute",i.style.width="0",i.style.height="0",i.style.clipPath="inset(50%)",i.style.overflow="hidden",i.style.whiteSpace="nowrap",e&&(i.name=e.name,i.value=e.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(r=>{e.hasAttribute(r)&&i.setAttribute(r,e.getAttribute(r))})),this.form.append(i),i.click(),i.remove()}}getForm(){var t;return(t=this.form)!=null?t:null}reset(t){this.doAction("reset",t)}submit(t){this.doAction("submit",t)}setValidity(t){const e=this.host,i=!!fi.has(e),r=!!e.required;e.toggleAttribute("data-required",r),e.toggleAttribute("data-optional",!r),e.toggleAttribute("data-invalid",!t),e.toggleAttribute("data-valid",t),e.toggleAttribute("data-user-invalid",!t&&i),e.toggleAttribute("data-user-valid",t&&i)}updateValidity(){const t=this.host;this.setValidity(t.validity.valid)}emitInvalidEvent(t){const e=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||e.preventDefault(),this.host.dispatchEvent(e)||t?.preventDefault()}},vi=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),X0=Object.freeze(kl(Nt({},vi),{valid:!1,valueMissing:!0})),Y0=Object.freeze(kl(Nt({},vi),{valid:!1,customError:!0})),$0=P`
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
`,mi=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=i=>{const r=i.target;(this.slotNames.includes("[default]")&&!r.name||r.name&&this.slotNames.includes(r.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},bi="";function Ol(t){bi=t}function E0(t=""){if(!bi){const e=[...document.getElementsByTagName("script")],i=e.find(r=>r.hasAttribute("data-shoelace"));if(i)Ol(i.getAttribute("data-shoelace"));else{const r=e.find(a=>/shoelace(\.min)?\.js($|\?)/.test(a.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(a.src));let s="";r&&(s=r.getAttribute("src")),Ol(s.split("/").slice(0,-1).join("/"))}}return bi.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var A0={name:"default",resolver:t=>E0(`assets/icons/${t}.svg`)},k0=A0,zl={caret:`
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
  `},D0={name:"system",resolver:t=>t in zl?`data:image/svg+xml,${encodeURIComponent(zl[t])}`:""},B0=D0,S0=[k0,B0],wi=[];function O0(t){wi.push(t)}function z0(t){wi=wi.filter(e=>e!==t)}function jl(t){return S0.find(e=>e.name===t)}var j0=P`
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
`;function X(t,e){const i=Nt({waitUntilFirstUpdate:!1},e);return(r,s)=>{const{update:a}=r,n=Array.isArray(t)?t:[t];r.update=function(o){n.forEach(l=>{const d=l;if(o.has(d)){const m=o.get(d),u=this[d];m!==u&&(!i.waitUntilFirstUpdate||this.hasUpdated)&&this[s](m,u)}}),a.call(this,o)}}}var It=Symbol(),_e=Symbol(),yi,_i=new Map,q=class extends W{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var i;let r;if(e?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(r=await fetch(t,{mode:"cors"}),!r.ok)return r.status===410?It:_e}catch{return _e}try{const s=document.createElement("div");s.innerHTML=await r.text();const a=s.firstElementChild;if(((i=a?.tagName)==null?void 0:i.toLowerCase())!=="svg")return It;yi||(yi=new DOMParser);const o=yi.parseFromString(a.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):It}catch{return It}}connectedCallback(){super.connectedCallback(),O0(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),z0(this)}getIconSource(){const t=jl(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;const{url:e,fromLibrary:i}=this.getIconSource(),r=i?jl(this.library):void 0;if(!e){this.svg=null;return}let s=_i.get(e);if(s||(s=this.resolveIcon(e,r),_i.set(e,s)),!this.initialRender)return;const a=await s;if(a===_e&&_i.delete(e),e===this.getIconSource().url){if(Mc(a)){if(this.svg=a,r){await this.updateComplete;const n=this.shadowRoot.querySelector("[part='svg']");typeof r.mutator=="function"&&n&&r.mutator(n)}return}switch(a){case _e:case It:this.svg=null,this.emit("sl-error");break;default:this.svg=a.cloneNode(!0),(t=r?.mutator)==null||t.call(r,this.svg),this.emit("sl-load")}}}render(){return this.svg}};q.styles=[Q,j0],c([V()],q.prototype,"svg",2),c([v({reflect:!0})],q.prototype,"name",2),c([v()],q.prototype,"src",2),c([v()],q.prototype,"label",2),c([v({reflect:!0})],q.prototype,"library",2),c([X("label")],q.prototype,"handleLabelChange",1),c([X(["name","src","library"])],q.prototype,"setIcon",1);var ut=te(class extends ee{constructor(t){if(super(t),t.type!==K.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}const i=t.element.classList;for(const r of this.st)r in e||(i.remove(r),this.st.delete(r));for(const r in e){const s=!!e[r];s===this.st.has(r)||this.nt?.has(r)||(s?(i.add(r),this.st.add(r)):(i.remove(r),this.st.delete(r)))}return U}}),Fl=Symbol.for(""),F0=t=>{if(t?.r===Fl)return t?._$litStatic$},xe=(t,...e)=>({_$litStatic$:e.reduce((i,r,s)=>i+(a=>{if(a._$litStatic$!==void 0)return a._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${a}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(r)+t[s+1],t[0]),r:Fl}),Tl=new Map,xi=t=>(e,...i)=>{const r=i.length;let s,a;const n=[],o=[];let l,d=0,m=!1;for(;d<r;){for(l=e[d];d<r&&(a=i[d],(s=F0(a))!==void 0);)l+=s+e[++d],m=!0;d!==r&&o.push(a),n.push(l),d++}if(d===r&&n.push(e[r]),m){const u=n.join("$$lit$$");(e=Tl.get(u))===void 0&&(n.raw=n,Tl.set(u,e=n)),i=o}return t(e,...i)},Ce=xi(b),Q0=xi(gt),tp=xi(cc),_=t=>t??y,k=class extends W{constructor(){super(...arguments),this.formControlController=new gi(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new mi(this,"[default]","prefix","suffix"),this.localize=new be(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:vi}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(t){this.isButton()&&(this.button.setCustomValidity(t),this.formControlController.updateValidity())}render(){const t=this.isLink(),e=t?xe`a`:xe`button`;return Ce`
      <${e}
        part="base"
        class=${ut({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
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
        ${this.caret?Ce` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?Ce`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${e}>
    `}};k.styles=[Q,$0],k.dependencies={"sl-icon":q,"sl-spinner":Sl},c([Ct(".button")],k.prototype,"button",2),c([V()],k.prototype,"hasFocus",2),c([V()],k.prototype,"invalid",2),c([v()],k.prototype,"title",2),c([v({reflect:!0})],k.prototype,"variant",2),c([v({reflect:!0})],k.prototype,"size",2),c([v({type:Boolean,reflect:!0})],k.prototype,"caret",2),c([v({type:Boolean,reflect:!0})],k.prototype,"disabled",2),c([v({type:Boolean,reflect:!0})],k.prototype,"loading",2),c([v({type:Boolean,reflect:!0})],k.prototype,"outline",2),c([v({type:Boolean,reflect:!0})],k.prototype,"pill",2),c([v({type:Boolean,reflect:!0})],k.prototype,"circle",2),c([v()],k.prototype,"type",2),c([v()],k.prototype,"name",2),c([v()],k.prototype,"value",2),c([v()],k.prototype,"href",2),c([v()],k.prototype,"target",2),c([v()],k.prototype,"rel",2),c([v()],k.prototype,"download",2),c([v()],k.prototype,"form",2),c([v({attribute:"formaction"})],k.prototype,"formAction",2),c([v({attribute:"formenctype"})],k.prototype,"formEnctype",2),c([v({attribute:"formmethod"})],k.prototype,"formMethod",2),c([v({attribute:"formnovalidate",type:Boolean})],k.prototype,"formNoValidate",2),c([v({attribute:"formtarget"})],k.prototype,"formTarget",2),c([X("disabled",{waitUntilFirstUpdate:!0})],k.prototype,"handleDisabledChange",1);var T0=P`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,Ut=class extends W{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(t){const e=Vt(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(t){const e=Vt(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(t){const e=Vt(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(t){const e=Vt(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const t=[...this.defaultSlot.assignedElements({flatten:!0})];t.forEach(e=>{const i=t.indexOf(e),r=Vt(e);r&&(r.toggleAttribute("data-sl-button-group__button",!0),r.toggleAttribute("data-sl-button-group__button--first",i===0),r.toggleAttribute("data-sl-button-group__button--inner",i>0&&i<t.length-1),r.toggleAttribute("data-sl-button-group__button--last",i===t.length-1),r.toggleAttribute("data-sl-button-group__button--radio",r.tagName.toLowerCase()==="sl-radio-button"))})}render(){return b`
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
    `}};Ut.styles=[Q,T0],c([Ct("slot")],Ut.prototype,"defaultSlot",2),c([V()],Ut.prototype,"disableRole",2),c([v()],Ut.prototype,"label",2);function Vt(t){var e;const i="sl-button, sl-radio-button";return(e=t.closest(i))!=null?e:t.querySelector(i)}var P0=P`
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
`,Pl=(t="value")=>(e,i)=>{const r=e.constructor,s=r.prototype.attributeChangedCallback;r.prototype.attributeChangedCallback=function(a,n,o){var l;const d=r.getPropertyOptions(t),m=typeof d.attribute=="string"?d.attribute:t;if(a===m){const u=d.converter||pt,h=(typeof u=="function"?u:(l=u?.fromAttribute)!=null?l:pt.fromAttribute)(o,d.type);this[t]!==h&&(this[i]=h)}s.call(this,a,n,o)}},Nl=P`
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
`,x=class extends W{constructor(){super(...arguments),this.formControlController=new gi(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new mi(this,"help-text","label"),this.localize=new be(this),this.hasFocus=!1,this.title="",this.__numberInput=Object.assign(document.createElement("input"),{type:"number"}),this.__dateInput=Object.assign(document.createElement("input"),{type:"date"}),this.type="text",this.name="",this.value="",this.defaultValue="",this.size="medium",this.filled=!1,this.pill=!1,this.label="",this.helpText="",this.clearable=!1,this.disabled=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form="",this.required=!1,this.spellcheck=!0}get valueAsDate(){var t;return this.__dateInput.type=this.type,this.__dateInput.value=this.value,((t=this.input)==null?void 0:t.valueAsDate)||this.__dateInput.valueAsDate}set valueAsDate(t){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=t,this.value=this.__dateInput.value}get valueAsNumber(){var t;return this.__numberInput.value=this.value,((t=this.input)==null?void 0:t.valueAsNumber)||this.__numberInput.valueAsNumber}set valueAsNumber(t){this.__numberInput.valueAsNumber=t,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.emit("sl-change")}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit("sl-input")}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}handleKeyDown(t){const e=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!e&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,i="none"){this.input.setSelectionRange(t,e,i)}setRangeText(t,e,i,r="preserve"){const s=e??this.input.selectionStart,a=i??this.input.selectionEnd;this.input.setRangeText(t,s,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){const t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,r=this.helpText?!0:!!e,a=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value=="number"||this.value.length>0);return b`
      <div
        part="form-control"
        class=${ut({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":r})}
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
            class=${ut({input:!0,"input--small":this.size==="small","input--medium":this.size==="medium","input--large":this.size==="large","input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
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
              .value=${Y(this.value)}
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

            ${a?b`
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
    `}};x.styles=[Q,Nl,P0],x.dependencies={"sl-icon":q},c([Ct(".input__control")],x.prototype,"input",2),c([V()],x.prototype,"hasFocus",2),c([v()],x.prototype,"title",2),c([v({reflect:!0})],x.prototype,"type",2),c([v()],x.prototype,"name",2),c([v()],x.prototype,"value",2),c([Pl()],x.prototype,"defaultValue",2),c([v({reflect:!0})],x.prototype,"size",2),c([v({type:Boolean,reflect:!0})],x.prototype,"filled",2),c([v({type:Boolean,reflect:!0})],x.prototype,"pill",2),c([v()],x.prototype,"label",2),c([v({attribute:"help-text"})],x.prototype,"helpText",2),c([v({type:Boolean})],x.prototype,"clearable",2),c([v({type:Boolean,reflect:!0})],x.prototype,"disabled",2),c([v()],x.prototype,"placeholder",2),c([v({type:Boolean,reflect:!0})],x.prototype,"readonly",2),c([v({attribute:"password-toggle",type:Boolean})],x.prototype,"passwordToggle",2),c([v({attribute:"password-visible",type:Boolean})],x.prototype,"passwordVisible",2),c([v({attribute:"no-spin-buttons",type:Boolean})],x.prototype,"noSpinButtons",2),c([v({reflect:!0})],x.prototype,"form",2),c([v({type:Boolean,reflect:!0})],x.prototype,"required",2),c([v()],x.prototype,"pattern",2),c([v({type:Number})],x.prototype,"minlength",2),c([v({type:Number})],x.prototype,"maxlength",2),c([v()],x.prototype,"min",2),c([v()],x.prototype,"max",2),c([v()],x.prototype,"step",2),c([v()],x.prototype,"autocapitalize",2),c([v()],x.prototype,"autocorrect",2),c([v()],x.prototype,"autocomplete",2),c([v({type:Boolean})],x.prototype,"autofocus",2),c([v()],x.prototype,"enterkeyhint",2),c([v({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],x.prototype,"spellcheck",2),c([v()],x.prototype,"inputmode",2),c([X("disabled",{waitUntilFirstUpdate:!0})],x.prototype,"handleDisabledChange",1),c([X("step",{waitUntilFirstUpdate:!0})],x.prototype,"handleStepChange",1),c([X("value",{waitUntilFirstUpdate:!0})],x.prototype,"handleValueChange",1);var N0=P`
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
`,M0=P`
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
`,R=class extends W{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(t){this.disabled&&(t.preventDefault(),t.stopPropagation())}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=!!this.href,e=t?xe`a`:xe`button`;return Ce`
      <${e}
        part="base"
        class=${ut({"icon-button":!0,"icon-button--disabled":!t&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};R.styles=[Q,M0],R.dependencies={"sl-icon":q},c([Ct(".icon-button")],R.prototype,"button",2),c([V()],R.prototype,"hasFocus",2),c([v()],R.prototype,"name",2),c([v()],R.prototype,"library",2),c([v()],R.prototype,"src",2),c([v()],R.prototype,"href",2),c([v()],R.prototype,"target",2),c([v()],R.prototype,"download",2),c([v()],R.prototype,"label",2),c([v({type:Boolean,reflect:!0})],R.prototype,"disabled",2);var dt=class extends W{constructor(){super(...arguments),this.localize=new be(this),this.variant="neutral",this.size="medium",this.pill=!1,this.removable=!1}handleRemoveClick(){this.emit("sl-remove")}render(){return b`
      <span
        part="base"
        class=${ut({tag:!0,"tag--primary":this.variant==="primary","tag--success":this.variant==="success","tag--neutral":this.variant==="neutral","tag--warning":this.variant==="warning","tag--danger":this.variant==="danger","tag--text":this.variant==="text","tag--small":this.size==="small","tag--medium":this.size==="medium","tag--large":this.size==="large","tag--pill":this.pill,"tag--removable":this.removable})}
      >
        <slot part="content" class="tag__content"></slot>

        ${this.removable?b`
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
    `}};dt.styles=[Q,N0],dt.dependencies={"sl-icon-button":R},c([v({reflect:!0})],dt.prototype,"variant",2),c([v({reflect:!0})],dt.prototype,"size",2),c([v({type:Boolean,reflect:!0})],dt.prototype,"pill",2),c([v({type:Boolean})],dt.prototype,"removable",2);var L0=P`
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
`,E=class extends W{constructor(){super(...arguments),this.formControlController=new gi(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new mi(this,"help-text","label"),this.hasFocus=!1,this.title="",this.name="",this.value="",this.size="medium",this.filled=!1,this.label="",this.helpText="",this.placeholder="",this.rows=4,this.resize="vertical",this.disabled=!1,this.readonly=!1,this.form="",this.required=!1,this.spellcheck=!0,this.defaultValue=""}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.setTextareaHeight()),this.updateComplete.then(()=>{this.setTextareaHeight(),this.resizeObserver.observe(this.input)})}firstUpdated(){this.formControlController.updateValidity()}disconnectedCallback(){var t;super.disconnectedCallback(),this.input&&((t=this.resizeObserver)==null||t.unobserve(this.input))}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.setTextareaHeight(),this.emit("sl-change")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.emit("sl-input")}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}setTextareaHeight(){this.resize==="auto"?(this.sizeAdjuster.style.height=`${this.input.clientHeight}px`,this.input.style.height="auto",this.input.style.height=`${this.input.scrollHeight}px`):this.input.style.height=""}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleRowsChange(){this.setTextareaHeight()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity(),this.setTextareaHeight()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(t){if(t){typeof t.top=="number"&&(this.input.scrollTop=t.top),typeof t.left=="number"&&(this.input.scrollLeft=t.left);return}return{top:this.input.scrollTop,left:this.input.scrollTop}}setSelectionRange(t,e,i="none"){this.input.setSelectionRange(t,e,i)}setRangeText(t,e,i,r="preserve"){const s=e??this.input.selectionStart,a=i??this.input.selectionEnd;this.input.setRangeText(t,s,a,r),this.value!==this.input.value&&(this.value=this.input.value,this.setTextareaHeight())}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){const t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,r=this.helpText?!0:!!e;return b`
      <div
        part="form-control"
        class=${ut({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":r})}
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
            class=${ut({textarea:!0,"textarea--small":this.size==="small","textarea--medium":this.size==="medium","textarea--large":this.size==="large","textarea--standard":!this.filled,"textarea--filled":this.filled,"textarea--disabled":this.disabled,"textarea--focused":this.hasFocus,"textarea--empty":!this.value,"textarea--resize-none":this.resize==="none","textarea--resize-vertical":this.resize==="vertical","textarea--resize-auto":this.resize==="auto"})}
          >
            <textarea
              part="textarea"
              id="input"
              class="textarea__control"
              title=${this.title}
              name=${_(this.name)}
              .value=${Y(this.value)}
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
    `}};E.styles=[Q,Nl,L0],c([Ct(".textarea__control")],E.prototype,"input",2),c([Ct(".textarea__size-adjuster")],E.prototype,"sizeAdjuster",2),c([V()],E.prototype,"hasFocus",2),c([v()],E.prototype,"title",2),c([v()],E.prototype,"name",2),c([v()],E.prototype,"value",2),c([v({reflect:!0})],E.prototype,"size",2),c([v({type:Boolean,reflect:!0})],E.prototype,"filled",2),c([v()],E.prototype,"label",2),c([v({attribute:"help-text"})],E.prototype,"helpText",2),c([v()],E.prototype,"placeholder",2),c([v({type:Number})],E.prototype,"rows",2),c([v()],E.prototype,"resize",2),c([v({type:Boolean,reflect:!0})],E.prototype,"disabled",2),c([v({type:Boolean,reflect:!0})],E.prototype,"readonly",2),c([v({reflect:!0})],E.prototype,"form",2),c([v({type:Boolean,reflect:!0})],E.prototype,"required",2),c([v({type:Number})],E.prototype,"minlength",2),c([v({type:Number})],E.prototype,"maxlength",2),c([v()],E.prototype,"autocapitalize",2),c([v()],E.prototype,"autocorrect",2),c([v()],E.prototype,"autocomplete",2),c([v({type:Boolean})],E.prototype,"autofocus",2),c([v()],E.prototype,"enterkeyhint",2),c([v({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],E.prototype,"spellcheck",2),c([v()],E.prototype,"inputmode",2),c([Pl()],E.prototype,"defaultValue",2),c([X("disabled",{waitUntilFirstUpdate:!0})],E.prototype,"handleDisabledChange",1),c([X("rows",{waitUntilFirstUpdate:!0})],E.prototype,"handleRowsChange",1),c([X("value",{waitUntilFirstUpdate:!0})],E.prototype,"handleValueChange",1);var R0=P`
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
`;function Ci(t){return b`<sl-tag slot="label" class="heading-tag" size="small" variant="neutral">${t}</sl-tag>`}var I0=P`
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
`,U0=P`
	:host {
		container-type: inline-size;
		inline-size: 22rem;
		/* Use content height even in worksheets with a previously saved height. */
		block-size: auto !important;
		resize: horizontal;
		min-inline-size: min(12rem, 100%);
		min-block-size: 7rem;
	}
	.notes {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-inline-size: 0;
		min-block-size: 0;
	}
	.toolbar, .sections { padding: 5px; }
	.toolbar {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		align-items: center;
		border-bottom: 1px solid var(--applet-border);
		background: white;
	}
	.toolbar h2 { min-inline-size: 0; max-inline-size: 100%; flex: 1 0 auto; font-size: .95rem; margin: 0; }
	.undo-stroke { --applet-button-padding: 0; }
	.undo-stroke::part(base) { inline-size: var(--sl-input-height-small); align-items: center; }
	.undo-stroke svg { display: block; }
	.sections {
		display: grid;
		align-content: start;
		gap: 5px;
	}
	.note {
		padding: 5px;
		display: grid;
		gap: 4px;
		border-radius: 5px;
		border: 1px solid var(--applet-border);
		background: white;
		min-inline-size: 0;
	}
	.note h3 { font-size: .9rem; margin: 0; }
	.note p { margin: 0; }
	.prompt { color: #526170; }
	sl-textarea[resize="none"]::part(textarea) {
		field-sizing: content;
		min-block-size: 4.25rem;
	}
	sl-textarea::part(form-control-label), .table-wrap sl-input::part(form-control-label) {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.ink-area { min-inline-size: 0; }
	.ink-headers {
		display: grid;
		border: 1px solid var(--applet-border);
		border-block-end: 0;
		border-radius: 4px 4px 0 0;
		background: #f4f7fa;
	}
	.ink-headers > span {
		min-inline-size: 0;
		padding: 3px;
		text-align: center;
		font-size: .8rem;
		overflow-wrap: anywhere;
	}
	.ink-headers > span + span { border-inline-start: 1px solid var(--applet-border); }
	.ink-headers + .ink { border-start-start-radius: 0; border-start-end-radius: 0; }
	.ink-grid line { stroke: var(--applet-border); stroke-width: 1; vector-effect: non-scaling-stroke; }
	.ink {
		display: block;
		inline-size: 100%;
		block-size: clamp(7rem, 35cqw, 14rem);
		color: #24384b;
		background: #fbfcfd;
		border: 1px solid var(--applet-border);
		border-radius: 4px;
		box-sizing: border-box;
		touch-action: none;
		cursor: crosshair;
	}
	polyline { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
	.row-actions { display: flex; gap: 4px; align-items: center; }
	.table-wrap { overflow-x: auto; }
	table { border-spacing: 4px; width: 100%; font-size: .8rem; }
	td { min-width: 4rem; }
	.status { min-height: 1.2em; color: #526170; }
`,$t={free:{name:["Freie Notizen","Free notes"],sections:[["Notizen","Notes"]]},experiment:{name:["Versuchsprotokoll","Experiment report"],sections:[["Fragestellung","Research question"],["Vermutung","Hypothesis"],["Aufbau und Durchf\xFChrung","Setup and procedure"],["Beobachtungen und Messwerte","Observations and measurements"],["Auswertung","Evaluation"]]},source:{name:["Quellenanalyse","Source analysis"],sections:[["Herkunft","Origin"],["Kernaussage","Main claim"],["Belege","Evidence"],["Einordnung","Context"]]},comparison:{name:["Vergleich","Comparison"],sections:[["Vergleichskriterien","Comparison criteria"],["Befunde zu A","Findings for A"],["Befunde zu B","Findings for B"],["Gemeinsamkeiten und Unterschiede","Similarities and differences"],["Fazit","Conclusion"]]},media:{name:["Text oder Medien erschlie\xDFen","Analyse text or media"],sections:[["Kernaussage","Main idea"],["Wichtige Stelle","Key passage"],["Eigene Erkl\xE4rung","My explanation"],["Offene Frage","Open question"]]},solution:{name:["L\xF6sungsweg dokumentieren","Document a solution"],sections:[["Gegeben und gesucht","Known and unknown"],["Ansatz","Method"],["Rechenweg oder Skizze","Calculation or sketch"],["Ergebnispr\xFCfung","Check the result"]]},reflection:{name:["Lernreflexion","Learning reflection"],sections:[["Das habe ich verstanden","What I understood"],["Hier bin ich unsicher","What I am unsure about"],["N\xE4chster Schritt","Next step"]]}},V0=Object.keys($t).map(t=>{const[e,i]=$t[t].name;return{value:t,label:{_:i,de:e,"de-DE":e}}});function W0(t,e,i){if(e)try{const{base:r,sections:s}=JSON.parse(e);if(r===t&&Array.isArray(s)&&s.length&&s.every(a=>a&&typeof a.id=="string"&&typeof a.title=="string"&&(a.prompt===void 0||typeof a.prompt=="string")&&(a.columns===void 0||Array.isArray(a.columns)&&a.columns.every(n=>typeof n=="string"))))return s}catch{}return($t[t]??$t.free).sections.map((r,s)=>({id:`${t}-${s}`,title:r[i==="de"?0:1]}))}var Ml={text:"",strokes:[],rows:[]},Wt=900,Et=240,H0=CSS.supports("field-sizing","content")?"none":"auto",Ll,Rl,Il,Ul,Vl,Wl,$i,Hl,S,Ei,Ai,ki,Di,Bi,Si;Hl=[_0("webwriter-applet-notes")];var I=class Jl extends($i=u0(il,{template:{type:"select",default:"free",label:{_:"Note template",de:"Notizvorlage"},options:V0}}),Wl=[v({attribute:"template-layout",reflect:!0})],Vl=[V()],Ul=[V()],Il=[V()],Rl=[V()],Ll=[V()],$i){constructor(){super(...arguments),ht(this,Ei,L(S,8,this,"")),L(S,11,this),ht(this,Ai,L(S,12,this,!1)),L(S,15,this),ht(this,ki,L(S,16,this,!1)),L(S,19,this),ht(this,Di,L(S,20,this,[])),L(S,23,this),ht(this,Bi,L(S,24,this,{})),L(S,27,this),ht(this,Si,L(S,28,this,!1)),L(S,31,this),kt(this,"drawings",new Map),kt(this,"memory",new Map)}get locale(){return this.lang.toLowerCase().startsWith("de")?"de":"en"}text(e,i){return this.locale==="de"?e:i}get sections(){return W0(this.template,this.templateLayout,this.locale)}get storageKey(){if(!this.id)return;const{origin:e,pathname:i,search:r}=this.ownerDocument.location??location;return Jl.storagePrefix+JSON.stringify([e,i,r,this.id,this.template])}willUpdate(e){if(super.willUpdate(e),this.configuring&&!this.editable&&(this.configuring=!1),!this.hasUpdated||e.has("template")){this.draft=this.memory.get(this.template)??{};const i=this.storageKey;if(this.saveUnavailable=!i,i)try{const r=this.ownerDocument.defaultView.localStorage.getItem(i);r&&(this.draft=JSON.parse(r))}catch{this.saveUnavailable=!0}this.drawings.clear(),this.configuring=!1}}write(e,i){const r={...this.draft,[e]:{...this.draft[e]??Ml,...i}};this.draft=r,this.memory.set(this.template,r);const s=this.storageKey;if(s)try{this.ownerDocument.defaultView.localStorage.setItem(s,JSON.stringify(r))}catch{this.saveUnavailable=!0}}startStroke(e,i){if(!this.ink||i.button!==0||this.drawings.has(e))return;i.currentTarget.setPointerCapture(i.pointerId),this.drawings.set(e,{pointer:i.pointerId,points:[]}),this.extendStroke(e,i)}extendStroke(e,i){const r=this.drawings.get(e);if(r?.pointer!==i.pointerId)return;const s=i.currentTarget,{left:a,top:n,width:o,height:l}=s.getBoundingClientRect();if(!o||!l)return;const d=i.getCoalescedEvents?.()??[];for(const m of d.length?d:[i]){const u=Math.max(0,Math.min(Wt,(m.clientX-a)/o*Wt)),p=Math.max(0,Math.min(Et,(m.clientY-n)/l*Et));r.points.push(`${u.toFixed(1)},${p.toFixed(1)}`)}s.querySelector(".preview")?.setAttribute("points",r.points.join(" "))}finishStroke(e,i){const r=this.drawings.get(e);if(r?.pointer!==i.pointerId||(i.type==="pointerup"&&this.extendStroke(e,i),this.drawings.delete(e),i.currentTarget.querySelector(".preview")?.removeAttribute("points"),i.type!=="pointerup"||!r.points.length))return;const a=r.points[0];if(r.points.every(n=>n===a)){const[n,o]=a.split(",").map(Number);r.points.push(`${n+.1},${o}`)}this.write(e,{strokes:[...this.draft[e]?.strokes??[],{points:r.points.join(" "),time:performance.timeOrigin+performance.now()}]})}get lastDrawn(){let e=-1/0,i;for(const r of this.sections){const s=this.draft[r.id]?.strokes.at(-1);s&&s.time>e&&(e=s.time,i=r.id)}return i}undoStroke(){const e=this.lastDrawn;e&&this.write(e,{strokes:this.draft[e].strokes.slice(0,-1)})}renderTable(e,i){const r=e.columns??[];return r.length?b`<div class="table-wrap"><table aria-label=${e.title}>
			<thead><tr>${r.map(s=>b`<th scope="col"><sl-tag class="heading-tag" size="small" variant="neutral">${s}</sl-tag></th>`)}</tr></thead>
			<tbody>${i.map((s,a)=>b`<tr>${r.map((n,o)=>b`<td>
				<sl-input size="small" label=${`${n}, ${a+1}`} .value=${Y(s[o]??"")}
					@sl-input=${l=>{const d=i.map(m=>[...m]);d[a][o]=l.currentTarget.value,this.write(e.id,{rows:d})}}></sl-input>
			</td>`)}</tr>`)}</tbody>
		</table><sl-button size="small" type="button" @click=${()=>this.write(e.id,{rows:[...i,r.map(()=>"")]})}>
			${this.text("Messwert hinzuf\xFCgen","Add measurement")}</sl-button></div>`:y}renderInk(e,i){const r=e.columns??[];return b`<div class="ink-area">
			${r.length?b`<div class="ink-headers"
				style=${`grid-template-columns: repeat(${r.length}, minmax(0, 1fr))`}>
				${r.map(s=>b`<span><sl-tag class="heading-tag" size="small" variant="neutral">${s}</sl-tag></span>`)}
			</div>`:y}
			<svg class="ink" viewBox=${`0 0 ${Wt} ${Et}`} preserveAspectRatio="none" role="img"
				aria-label=${`${this.text("Handschrift","Handwriting")}: ${e.title}`}
				@pointerdown=${s=>this.startStroke(e.id,s)}
				@pointermove=${s=>this.extendStroke(e.id,s)}
				@pointerup=${s=>this.finishStroke(e.id,s)}
				@pointercancel=${s=>this.finishStroke(e.id,s)}
				@lostpointercapture=${s=>this.finishStroke(e.id,s)}>
				${r.length?gt`<g class="ink-grid" aria-hidden="true">
					${r.slice(1).map((s,a)=>{const n=Wt*(a+1)/r.length;return gt`<line x1=${n} x2=${n} y1="0" y2=${Et}></line>`})}
					${[.25,.5,.75].map(s=>gt`<line x1="0" x2=${Wt}
						y1=${Et*s} y2=${Et*s}></line>`)}
				</g>`:y}
				${i.map(s=>gt`<polyline points=${s.points}></polyline>`)}
				<polyline class="preview"></polyline>
			</svg>
		</div>`}renderSection(e){const i=this.draft[e.id]??Ml;return b`<section class="note">
			<h3><sl-tag class="heading-tag" size="small" variant="neutral">${e.title}</sl-tag></h3>
			${e.prompt?b`<p class="prompt">${e.prompt}</p>`:y}
			${this.ink?this.renderInk(e,i.strokes):b`<sl-textarea size="medium" resize=${H0} rows="2" label=${e.title} .value=${Y(i.text)}
				@sl-input=${r=>this.write(e.id,{text:r.currentTarget.value})}></sl-textarea>
				${this.renderTable(e,i.rows)}`}
		</section>`}updateLayout(e,i){this.layoutDraft=this.layoutDraft.map(r=>r.id===e?{...r,...i}:r)}moveSection(e,i){const r=[...this.layoutDraft];[r[e],r[e+i]]=[r[e+i],r[e]],this.layoutDraft=r}renderTemplateEditor(){return b`
			${Je(this.layoutDraft,e=>e.id,(e,i)=>b`<section class="note">
				<sl-input size="small" .value=${Y(e.title)} @sl-input=${r=>this.updateLayout(e.id,{title:r.currentTarget.value})}>
					${Ci(this.text("\xDCberschrift","Heading"))}
				</sl-input>
				<sl-input size="small" .value=${Y(e.prompt??"")} @sl-input=${r=>this.updateLayout(e.id,{prompt:r.currentTarget.value})}>
					${Ci(this.text("Leitfrage","Prompt"))}
				</sl-input>
				<sl-input size="small"
					.value=${(e.columns??[]).join(" | ")} @sl-change=${r=>this.updateLayout(e.id,{columns:r.currentTarget.value.split("|").map(s=>s.trim()).filter(Boolean)})}>
					${Ci(this.text("Tabellenspalten (mit | trennen)","Table columns (separate with |)"))}
				</sl-input>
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
			</div>`}render(){const e=($t[this.template]??$t.free).name[this.locale==="de"?0:1];return b`<section class="notes" aria-labelledby="notes-title" contenteditable="false" data-ww-capture-selection="false">
			<header class="toolbar">
				<h2 id="notes-title"><sl-tag class="heading-tag" size="small" variant="primary">${e}</sl-tag></h2>
				${this.configuring?y:b`<sl-button-group label=${this.text("Eingabe","Input mode")}>
					<sl-button size="small" type="button" variant=${this.ink?"default":"primary"} aria-pressed=${!this.ink}
						@click=${()=>{this.drawings.clear(),this.ink=!1}}>${this.text("Tippen","Type")}</sl-button>
					<sl-button size="small" type="button" variant=${this.ink?"primary":"default"} aria-pressed=${this.ink}
						@click=${()=>this.ink=!0}>${this.text("Stift","Pen")}</sl-button>
					<sl-button class="undo-stroke" size="small" type="button" title=${this.text("Strich zur\xFCck","Undo stroke")}
						?disabled=${!this.ink||!this.lastDrawn} @click=${()=>this.undoStroke()}>
						<svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
							<path d="M2 6h8a3 3 0 0 1 0 6H8M2 6l3-3M2 6l3 3"/>
						</svg>
						<span class="sr-only">${this.text("Strich zur\xFCck","Undo stroke")}</span>
					</sl-button>
				</sl-button-group>`}
				${this.editable?b`<sl-button size="small" type="button" @click=${()=>{this.configuring=!this.configuring,this.configuring&&(this.drawings.clear(),this.layoutDraft=this.sections)}}>${this.configuring?this.text("Abbrechen","Cancel"):this.text("Vorlage bearbeiten","Edit template")}</sl-button>`:y}
			</header>
			<div class="sections">
				${this.configuring?this.renderTemplateEditor():Je(this.sections,i=>i.id,i=>this.renderSection(i))}
				${this.saveUnavailable&&Object.keys(this.draft).length?b`<p class="status" role="status">${this.text("Notizen bleiben nur w\xE4hrend dieser Sitzung erhalten.","Notes are kept for this session only.")}</p>`:y}
			</div>
		</section>`}};S=Ql($i),Ei=new WeakMap,Ai=new WeakMap,ki=new WeakMap,Di=new WeakMap,Bi=new WeakMap,Si=new WeakMap,tt(S,4,"templateLayout",Wl,I,Ei),tt(S,4,"ink",Vl,I,Ai),tt(S,4,"configuring",Ul,I,ki),tt(S,4,"layoutDraft",Il,I,Di),tt(S,4,"draft",Rl,I,Bi),tt(S,4,"saveUnavailable",Ll,I,Si),I=tt(S,0,"WebwriterAppletNotes",Hl,I),kt(I,"scopedElements",{"sl-button":k,"sl-button-group":Ut,"sl-input":x,"sl-tag":dt,"sl-textarea":E}),kt(I,"styles",[R0,I0,U0]),kt(I,"storagePrefix","webwriter-applet-notes/v1/"),L(S,1,I);var q0=I;export{q0 as WebwriterAppletNotes};/*! Bundled license information:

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
