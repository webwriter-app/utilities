var Ic=Object.create,$e=Object.defineProperty,Vc=Object.getOwnPropertyDescriptor,Uc=Object.getOwnPropertyNames,Is=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),Wt=t=>{throw TypeError(t)},Vs=(t,e,i)=>e in t?$e(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Us=(t,e)=>$e(t,"name",{value:e,configurable:!0}),b=(t,e)=>function(){return t&&(e=(0,t[Uc(t)[0]])(t=0)),e},v=(t,e)=>{for(var i in e)$e(t,i,{get:e[i],enumerable:!0})},Wc=t=>[,,,Ic(t?.[Is("metadata")]??null)],Ws=["class","method","getter","setter","accessor","field","value","get","set"],oe=t=>t!==void 0&&typeof t!="function"?Wt("Function expected"):t,Hc=(t,e,i,s,r)=>({kind:Ws[t],name:e,metadata:s,addInitializer:n=>i._?Wt("Already initialized"):r.push(oe(n||null))}),qc=(t,e)=>Vs(e,Is("metadata"),t[3]),R=(t,e,i,s)=>{for(var r=0,n=t[e>>1],o=n&&n.length;r<o;r++)e&1?n[r].call(i):s=n[r].call(i,s);return s},pt=(t,e,i,s,r,n)=>{var o,a,l,c,f,u=e&7,h=!!(e&8),d=!!(e&16),g=u>3?t.length+1:u?h?1:2:0,w=Ws[u+5],x=u>3&&(t[g-1]=[]),_=t[g]||(t[g]=[]),E=u&&(!d&&!h&&(r=r.prototype),u<5&&(u>3||!d)&&Vc(u<4?r:{get[i](){return qs(this,n)},set[i](A){return Gs(this,n,A)}},i));u?d&&u<4&&Us(n,(u>2?"set ":u>1?"get ":"")+i):Us(r,i);for(var $=s.length-1;$>=0;$--)c=Hc(u,i,l={},t[3],_),u&&(c.static=h,c.private=d,f=c.access={has:d?A=>Gc(r,A):A=>i in A},u^3&&(f.get=d?A=>(u^1?qs:Kc)(A,r,u^4?n:E.get):A=>A[i]),u>2&&(f.set=d?(A,P)=>Gs(A,r,P,u^4?n:E.set):(A,P)=>A[i]=P)),a=(0,s[$])(u?u<4?d?n:E[w]:u>4?void 0:{get:E.get,set:E.set}:r,c),l._=1,u^4||a===void 0?oe(a)&&(u>4?x.unshift(a):u?d?n=a:E[w]=a:r=a):typeof a!="object"||a===null?Wt("Object expected"):(oe(o=a.get)&&(E.get=o),oe(o=a.set)&&(E.set=o),oe(o=a.init)&&x.unshift(o));return u||qc(t,r),E&&$e(r,i,E),d?u^4?n:E:r},Hs=(t,e,i)=>Vs(t,typeof e!="symbol"?e+"":e,i),vi=(t,e,i)=>e.has(t)||Wt("Cannot "+i),Gc=(t,e)=>Object(e)!==e?Wt('Cannot use the "in" operator on this value'):t.has(e),qs=(t,e,i)=>(vi(t,e,"read from private field"),i?i.call(t):e.get(t)),xt=(t,e,i)=>e.has(t)?Wt("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),Gs=(t,e,i,s)=>(vi(t,e,"write to private field"),s?s.call(t,i):e.set(t,i),i),Kc=(t,e,i)=>(vi(t,e,"access private method"),i),Ks={};v(Ks,{default:()=>Xs});var Xs,Xc=b({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Xs={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Js={};v(Js,{default:()=>Zs});var Zs,Jc=b({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){Zs={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Ys={};v(Ys,{default:()=>Qs});var Qs,Zc=b({"node_modules/@webwriter/widget/messages/settings/am.js"(){Qs={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),tr={};v(tr,{default:()=>er});var er,Yc=b({"node_modules/@webwriter/widget/messages/settings/ar.js"(){er={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),ir={};v(ir,{default:()=>sr});var sr,Qc=b({"node_modules/@webwriter/widget/messages/settings/az.js"(){sr={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),rr={};v(rr,{default:()=>nr});var nr,td=b({"node_modules/@webwriter/widget/messages/settings/be.js"(){nr={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),or={};v(or,{default:()=>ar});var ar,ed=b({"node_modules/@webwriter/widget/messages/settings/bg.js"(){ar={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),lr={};v(lr,{default:()=>ur});var ur,id=b({"node_modules/@webwriter/widget/messages/settings/bn.js"(){ur={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),cr={};v(cr,{default:()=>dr});var dr,sd=b({"node_modules/@webwriter/widget/messages/settings/bs.js"(){dr={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),hr={};v(hr,{default:()=>pr});var pr,rd=b({"node_modules/@webwriter/widget/messages/settings/ca.js"(){pr={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),fr={};v(fr,{default:()=>gr});var gr,nd=b({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){gr={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),mr={};v(mr,{default:()=>vr});var vr,od=b({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){vr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),br={};v(br,{default:()=>yr});var yr,ad=b({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){yr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),wr={};v(wr,{default:()=>_r});var _r,ld=b({"node_modules/@webwriter/widget/messages/settings/cs.js"(){_r={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),xr={};v(xr,{default:()=>Cr});var Cr,ud=b({"node_modules/@webwriter/widget/messages/settings/cy.js"(){Cr={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),Er={};v(Er,{default:()=>Ar});var Ar,cd=b({"node_modules/@webwriter/widget/messages/settings/da.js"(){Ar={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),$r={};v($r,{default:()=>kr});var kr,dd=b({"node_modules/@webwriter/widget/messages/settings/de.js"(){kr={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),Dr={};v(Dr,{default:()=>Sr});var Sr,hd=b({"node_modules/@webwriter/widget/messages/settings/dv.js"(){Sr={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),Br={};v(Br,{default:()=>Or});var Or,pd=b({"node_modules/@webwriter/widget/messages/settings/el.js"(){Or={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),Pr={};v(Pr,{default:()=>zr});var zr,fd=b({"node_modules/@webwriter/widget/messages/settings/es.js"(){zr={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),Tr={};v(Tr,{default:()=>Fr});var Fr,gd=b({"node_modules/@webwriter/widget/messages/settings/et.js"(){Fr={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),jr={};v(jr,{default:()=>Lr});var Lr,md=b({"node_modules/@webwriter/widget/messages/settings/eu.js"(){Lr={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),Nr={};v(Nr,{default:()=>Rr});var Rr,vd=b({"node_modules/@webwriter/widget/messages/settings/fa.js"(){Rr={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),Mr={};v(Mr,{default:()=>Ir});var Ir,bd=b({"node_modules/@webwriter/widget/messages/settings/fi.js"(){Ir={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Vr={};v(Vr,{default:()=>Ur});var Ur,yd=b({"node_modules/@webwriter/widget/messages/settings/fil.js"(){Ur={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),Wr={};v(Wr,{default:()=>Hr});var Hr,wd=b({"node_modules/@webwriter/widget/messages/settings/fr.js"(){Hr={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),qr={};v(qr,{default:()=>Gr});var Gr,_d=b({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Gr={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Kr={};v(Kr,{default:()=>Xr});var Xr,xd=b({"node_modules/@webwriter/widget/messages/settings/gl.js"(){Xr={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Jr={};v(Jr,{default:()=>Zr});var Zr,Cd=b({"node_modules/@webwriter/widget/messages/settings/gu.js"(){Zr={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),Yr={};v(Yr,{default:()=>Qr});var Qr,Ed=b({"node_modules/@webwriter/widget/messages/settings/ha.js"(){Qr={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),tn={};v(tn,{default:()=>en});var en,Ad=b({"node_modules/@webwriter/widget/messages/settings/he.js"(){en={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),sn={};v(sn,{default:()=>rn});var rn,$d=b({"node_modules/@webwriter/widget/messages/settings/hi.js"(){rn={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),nn={};v(nn,{default:()=>on});var on,kd=b({"node_modules/@webwriter/widget/messages/settings/hr.js"(){on={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),an={};v(an,{default:()=>ln});var ln,Dd=b({"node_modules/@webwriter/widget/messages/settings/hu.js"(){ln={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),un={};v(un,{default:()=>cn});var cn,Sd=b({"node_modules/@webwriter/widget/messages/settings/hy.js"(){cn={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),dn={};v(dn,{default:()=>hn});var hn,Bd=b({"node_modules/@webwriter/widget/messages/settings/id.js"(){hn={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),pn={};v(pn,{default:()=>fn});var fn,Od=b({"node_modules/@webwriter/widget/messages/settings/is.js"(){fn={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),gn={};v(gn,{default:()=>mn});var mn,Pd=b({"node_modules/@webwriter/widget/messages/settings/it.js"(){mn={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),vn={};v(vn,{default:()=>bn});var bn,zd=b({"node_modules/@webwriter/widget/messages/settings/ja.js"(){bn={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),yn={};v(yn,{default:()=>wn});var wn,Td=b({"node_modules/@webwriter/widget/messages/settings/jv.js"(){wn={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),_n={};v(_n,{default:()=>xn});var xn,Fd=b({"node_modules/@webwriter/widget/messages/settings/ka.js"(){xn={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),Cn={};v(Cn,{default:()=>En});var En,jd=b({"node_modules/@webwriter/widget/messages/settings/kk.js"(){En={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),An={};v(An,{default:()=>$n});var $n,Ld=b({"node_modules/@webwriter/widget/messages/settings/km.js"(){$n={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),kn={};v(kn,{default:()=>Dn});var Dn,Nd=b({"node_modules/@webwriter/widget/messages/settings/kn.js"(){Dn={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),Sn={};v(Sn,{default:()=>Bn});var Bn,Rd=b({"node_modules/@webwriter/widget/messages/settings/ko.js"(){Bn={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),On={};v(On,{default:()=>Pn});var Pn,Md=b({"node_modules/@webwriter/widget/messages/settings/ku.js"(){Pn={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),zn={};v(zn,{default:()=>Tn});var Tn,Id=b({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){Tn={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Fn={};v(Fn,{default:()=>jn});var jn,Vd=b({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){jn={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),Ln={};v(Ln,{default:()=>Nn});var Nn,Ud=b({"node_modules/@webwriter/widget/messages/settings/ky.js"(){Nn={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),Rn={};v(Rn,{default:()=>Mn});var Mn,Wd=b({"node_modules/@webwriter/widget/messages/settings/la.js"(){Mn={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),In={};v(In,{default:()=>Vn});var Vn,Hd=b({"node_modules/@webwriter/widget/messages/settings/lb.js"(){Vn={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),Un={};v(Un,{default:()=>Wn});var Wn,qd=b({"node_modules/@webwriter/widget/messages/settings/lo.js"(){Wn={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),Hn={};v(Hn,{default:()=>qn});var qn,Gd=b({"node_modules/@webwriter/widget/messages/settings/lt.js"(){qn={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),Gn={};v(Gn,{default:()=>Kn});var Kn,Kd=b({"node_modules/@webwriter/widget/messages/settings/lv.js"(){Kn={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),Xn={};v(Xn,{default:()=>Jn});var Jn,Xd=b({"node_modules/@webwriter/widget/messages/settings/mk.js"(){Jn={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Zn={};v(Zn,{default:()=>Yn});var Yn,Jd=b({"node_modules/@webwriter/widget/messages/settings/ml.js"(){Yn={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),Qn={};v(Qn,{default:()=>to});var to,Zd=b({"node_modules/@webwriter/widget/messages/settings/mn.js"(){to={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),eo={};v(eo,{default:()=>io});var io,Yd=b({"node_modules/@webwriter/widget/messages/settings/mr.js"(){io={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),so={};v(so,{default:()=>ro});var ro,Qd=b({"node_modules/@webwriter/widget/messages/settings/ms.js"(){ro={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),no={};v(no,{default:()=>oo});var oo,th=b({"node_modules/@webwriter/widget/messages/settings/mt.js"(){oo={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),ao={};v(ao,{default:()=>lo});var lo,eh=b({"node_modules/@webwriter/widget/messages/settings/my.js"(){lo={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),uo={};v(uo,{default:()=>co});var co,ih=b({"node_modules/@webwriter/widget/messages/settings/nb.js"(){co={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),ho={};v(ho,{default:()=>po});var po,sh=b({"node_modules/@webwriter/widget/messages/settings/ne.js"(){po={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),fo={};v(fo,{default:()=>go});var go,rh=b({"node_modules/@webwriter/widget/messages/settings/nl.js"(){go={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),mo={};v(mo,{default:()=>vo});var vo,nh=b({"node_modules/@webwriter/widget/messages/settings/nn.js"(){vo={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),bo={};v(bo,{default:()=>yo});var yo,oh=b({"node_modules/@webwriter/widget/messages/settings/no.js"(){yo={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),wo={};v(wo,{default:()=>_o});var _o,ah=b({"node_modules/@webwriter/widget/messages/settings/om.js"(){_o={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),xo={};v(xo,{default:()=>Co});var Co,lh=b({"node_modules/@webwriter/widget/messages/settings/or.js"(){Co={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),Eo={};v(Eo,{default:()=>Ao});var Ao,uh=b({"node_modules/@webwriter/widget/messages/settings/pa.js"(){Ao={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),$o={};v($o,{default:()=>ko});var ko,ch=b({"node_modules/@webwriter/widget/messages/settings/pl.js"(){ko={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),Do={};v(Do,{default:()=>So});var So,dh=b({"node_modules/@webwriter/widget/messages/settings/ps.js"(){So={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),Bo={};v(Bo,{default:()=>Oo});var Oo,hh=b({"node_modules/@webwriter/widget/messages/settings/pt.js"(){Oo={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),Po={};v(Po,{default:()=>zo});var zo,ph=b({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){zo={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),To={};v(To,{default:()=>Fo});var Fo,fh=b({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){Fo={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),jo={};v(jo,{default:()=>Lo});var Lo,gh=b({"node_modules/@webwriter/widget/messages/settings/ro.js"(){Lo={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),No={};v(No,{default:()=>Ro});var Ro,mh=b({"node_modules/@webwriter/widget/messages/settings/ru.js"(){Ro={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Mo={};v(Mo,{default:()=>Io});var Io,vh=b({"node_modules/@webwriter/widget/messages/settings/si.js"(){Io={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),Vo={};v(Vo,{default:()=>Uo});var Uo,bh=b({"node_modules/@webwriter/widget/messages/settings/sk.js"(){Uo={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),Wo={};v(Wo,{default:()=>Ho});var Ho,yh=b({"node_modules/@webwriter/widget/messages/settings/sl.js"(){Ho={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),qo={};v(qo,{default:()=>Go});var Go,wh=b({"node_modules/@webwriter/widget/messages/settings/so.js"(){Go={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),Ko={};v(Ko,{default:()=>Xo});var Xo,_h=b({"node_modules/@webwriter/widget/messages/settings/sq.js"(){Xo={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Jo={};v(Jo,{default:()=>Zo});var Zo,xh=b({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Zo={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Yo={};v(Yo,{default:()=>Qo});var Qo,Ch=b({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){Qo={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),ta={};v(ta,{default:()=>ea});var ea,Eh=b({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){ea={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),ia={};v(ia,{default:()=>sa});var sa,Ah=b({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){sa={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),ra={};v(ra,{default:()=>na});var na,$h=b({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){na={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),oa={};v(oa,{default:()=>aa});var aa,kh=b({"node_modules/@webwriter/widget/messages/settings/sv.js"(){aa={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),la={};v(la,{default:()=>ua});var ua,Dh=b({"node_modules/@webwriter/widget/messages/settings/sw.js"(){ua={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),ca={};v(ca,{default:()=>da});var da,Sh=b({"node_modules/@webwriter/widget/messages/settings/ta.js"(){da={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),ha={};v(ha,{default:()=>pa});var pa,Bh=b({"node_modules/@webwriter/widget/messages/settings/te.js"(){pa={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),fa={};v(fa,{default:()=>ga});var ga,Oh=b({"node_modules/@webwriter/widget/messages/settings/tg.js"(){ga={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),ma={};v(ma,{default:()=>va});var va,Ph=b({"node_modules/@webwriter/widget/messages/settings/th.js"(){va={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),ba={};v(ba,{default:()=>ya});var ya,zh=b({"node_modules/@webwriter/widget/messages/settings/ti.js"(){ya={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),wa={};v(wa,{default:()=>_a});var _a,Th=b({"node_modules/@webwriter/widget/messages/settings/tk.js"(){_a={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),xa={};v(xa,{default:()=>Ca});var Ca,Fh=b({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){Ca={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),Ea={};v(Ea,{default:()=>Aa});var Aa,jh=b({"node_modules/@webwriter/widget/messages/settings/tr.js"(){Aa={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),$a={};v($a,{default:()=>ka});var ka,Lh=b({"node_modules/@webwriter/widget/messages/settings/uk.js"(){ka={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Da={};v(Da,{default:()=>Sa});var Sa,Nh=b({"node_modules/@webwriter/widget/messages/settings/ur.js"(){Sa={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),Ba={};v(Ba,{default:()=>Oa});var Oa,Rh=b({"node_modules/@webwriter/widget/messages/settings/uz.js"(){Oa={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),Pa={};v(Pa,{default:()=>za});var za,Mh=b({"node_modules/@webwriter/widget/messages/settings/vi.js"(){za={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),Ta={};v(Ta,{default:()=>Fa});var Fa,Ih=b({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){Fa={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),ja={};v(ja,{default:()=>La});var La,Vh=b({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){La={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),Na={};v(Na,{default:()=>Ra});var Ra,Uh=b({"node_modules/@webwriter/widget/messages/settings/zh.js"(){Ra={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Ma={};v(Ma,{default:()=>Ia});var Ia,Wh=b({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){Ia={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Va={};v(Va,{default:()=>Ua});var Ua,Hh=b({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){Ua={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),ke=globalThis,bi=ke.ShadowRoot&&(ke.ShadyCSS===void 0||ke.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,yi=Symbol(),Wa=new WeakMap,Ha=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==yi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(bi&&t===void 0){const i=e!==void 0&&e.length===1;i&&(t=Wa.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Wa.set(e,t))}return t}toString(){return this.cssText}},qh=t=>new Ha(typeof t=="string"?t:t+"",void 0,yi),M=(t,...e)=>{const i=t.length===1?t[0]:e.reduce((s,r,n)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[n+1],t[0]);return new Ha(i,t,yi)},qa=(t,e)=>{if(bi)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of e){const s=document.createElement("style"),r=ke.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=i.cssText,t.appendChild(s)}},Ga=bi?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(const s of e.cssRules)i+=s.cssText;return qh(i)})(t):t,{is:Gh,defineProperty:Kh,getOwnPropertyDescriptor:Xh,getOwnPropertyNames:Jh,getOwnPropertySymbols:Zh,getPrototypeOf:Yh}=Object,De=globalThis,Ka=De.trustedTypes,Qh=Ka?Ka.emptyScript:"",tp=De.reactiveElementPolyfillSupport,ae=(t,e)=>t,Ht={toAttribute(t,e){switch(e){case Boolean:t=t?Qh:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},wi=(t,e)=>!Gh(t,e),Xa={attribute:!0,type:String,converter:Ht,reflect:!1,useDefault:!1,hasChanged:wi};Symbol.metadata??=Symbol("metadata"),De.litPropertyMetadata??=new WeakMap;var qt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Xa){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);s!==void 0&&Kh(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:r}=Xh(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:s,set(n){const o=s?.call(this);r?.call(this,n),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Xa}static _$Ei(){if(this.hasOwnProperty(ae("elementProperties")))return;const t=Yh(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ae("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ae("properties"))){const e=this.properties,i=[...Jh(e),...Zh(e)];for(const s of i)this.createProperty(s,e[s])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[i,s]of e)this.elementProperties.set(i,s)}this._$Eh=new Map;for(const[e,i]of this.elementProperties){const s=this._$Eu(e,i);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const s of i)e.unshift(Ga(s))}else t!==void 0&&e.push(Ga(t));return e}static _$Eu(t,e){const i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return qa(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(s!==void 0&&i.reflect===!0){const r=(i.converter?.toAttribute!==void 0?i.converter:Ht).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(s!==void 0&&this._$Em!==s){const r=i.getPropertyOptions(s),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Ht;this._$Em=s;const o=n.fromAttribute(e,r.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(t!==void 0){const n=this.constructor;if(s===!1&&(r=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??wi)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),r!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[s,r]of i){const{wrapped:n}=r,o=this[s];n!==!0||this._$AL.has(s)||o===void 0||this.C(s,void 0,r,o)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};qt.elementStyles=[],qt.shadowRootOptions={mode:"open"},qt[ae("elementProperties")]=new Map,qt[ae("finalized")]=new Map,tp?.({ReactiveElement:qt}),(De.reactiveElementVersions??=[]).push("2.1.2");var _i=globalThis,Ja=t=>t,Se=_i.trustedTypes,Za=Se?Se.createPolicy("lit-html",{createHTML:t=>t}):void 0,xi="$lit$",ft=`lit$${Math.random().toFixed(9).slice(2)}$`,Ci="?"+ft,ep=`<${Ci}>`,Dt=document,le=()=>Dt.createComment(""),ue=t=>t===null||typeof t!="object"&&typeof t!="function",Ei=Array.isArray,Ya=t=>Ei(t)||typeof t?.[Symbol.iterator]=="function",Ai=`[ 	
\f\r]`,ce=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Qa=/-->/g,tl=/>/g,St=RegExp(`>|${Ai}(?:([^\\s"'>=/]+)(${Ai}*=${Ai}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),el=/'/g,il=/"/g,sl=/^(?:script|style|textarea|title)$/i,$i=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),y=$i(1),rl=$i(2),ip=$i(3),J=Symbol.for("lit-noChange"),C=Symbol.for("lit-nothing"),nl=new WeakMap,Bt=Dt.createTreeWalker(Dt,129);function ol(t,e){if(!Ei(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Za!==void 0?Za.createHTML(e):e}var al=(t,e)=>{const i=t.length-1,s=[];let r,n=e===2?"<svg>":e===3?"<math>":"",o=ce;for(let a=0;a<i;a++){const l=t[a];let c,f,u=-1,h=0;for(;h<l.length&&(o.lastIndex=h,f=o.exec(l),f!==null);)h=o.lastIndex,o===ce?f[1]==="!--"?o=Qa:f[1]!==void 0?o=tl:f[2]!==void 0?(sl.test(f[2])&&(r=RegExp("</"+f[2],"g")),o=St):f[3]!==void 0&&(o=St):o===St?f[0]===">"?(o=r??ce,u=-1):f[1]===void 0?u=-2:(u=o.lastIndex-f[2].length,c=f[1],o=f[3]===void 0?St:f[3]==='"'?il:el):o===il||o===el?o=St:o===Qa||o===tl?o=ce:(o=St,r=void 0);const d=o===St&&t[a+1].startsWith("/>")?" ":"";n+=o===ce?l+ep:u>=0?(s.push(c),l.slice(0,u)+xi+l.slice(u)+ft+d):l+ft+(u===-2?a:d)}return[ol(t,n+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},ki=class Lc{constructor({strings:e,_$litType$:i},s){let r;this.parts=[];let n=0,o=0;const a=e.length-1,l=this.parts,[c,f]=al(e,i);if(this.el=Lc.createElement(c,s),Bt.currentNode=this.el.content,i===2||i===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=Bt.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(const u of r.getAttributeNames())if(u.endsWith(xi)){const h=f[o++],d=r.getAttribute(u).split(ft),g=/([.?@])?(.*)/.exec(h);l.push({type:1,index:n,name:g[2],strings:d,ctor:g[1]==="."?ul:g[1]==="?"?cl:g[1]==="@"?dl:de}),r.removeAttribute(u)}else u.startsWith(ft)&&(l.push({type:6,index:n}),r.removeAttribute(u));if(sl.test(r.tagName)){const u=r.textContent.split(ft),h=u.length-1;if(h>0){r.textContent=Se?Se.emptyScript:"";for(let d=0;d<h;d++)r.append(u[d],le()),Bt.nextNode(),l.push({type:2,index:++n});r.append(u[h],le())}}}else if(r.nodeType===8)if(r.data===Ci)l.push({type:2,index:n});else{let u=-1;for(;(u=r.data.indexOf(ft,u+1))!==-1;)l.push({type:7,index:n}),u+=ft.length-1}n++}}static createElement(e,i){const s=Dt.createElement("template");return s.innerHTML=e,s}};function Ot(t,e,i=t,s){if(e===J)return e;let r=s!==void 0?i._$Co?.[s]:i._$Cl;const n=ue(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(t),r._$AT(t,i,s)),s!==void 0?(i._$Co??=[])[s]=r:i._$Cl=r),r!==void 0&&(e=Ot(t,r._$AS(t,e.values),r,s)),e}var ll=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??Dt).importNode(e,!0);Bt.currentNode=s;let r=Bt.nextNode(),n=0,o=0,a=i[0];for(;a!==void 0;){if(n===a.index){let l;a.type===2?l=new Be(r,r.nextSibling,this,t):a.type===1?l=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(l=new hl(r,this,t)),this._$AV.push(l),a=i[++o]}n!==a?.index&&(r=Bt.nextNode(),n++)}return Bt.currentNode=Dt,s}p(t){let e=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},Be=class Nc{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,i,s,r){this.type=2,this._$AH=C,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&e?.nodeType===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=Ot(this,e,i),ue(e)?e===C||e==null||e===""?(this._$AH!==C&&this._$AR(),this._$AH=C):e!==this._$AH&&e!==J&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ya(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==C&&ue(this._$AH)?this._$AA.nextSibling.data=e:this.T(Dt.createTextNode(e)),this._$AH=e}$(e){const{values:i,_$litType$:s}=e,r=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=ki.createElement(ol(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(i);else{const n=new ll(r,this),o=n.u(this.options);n.p(i),this.T(o),this._$AH=n}}_$AC(e){let i=nl.get(e.strings);return i===void 0&&nl.set(e.strings,i=new ki(e)),i}k(e){Ei(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,r=0;for(const n of e)r===i.length?i.push(s=new Nc(this.O(le()),this.O(le()),this,this.options)):s=i[r],s._$AI(n),r++;r<i.length&&(this._$AR(s&&s._$AB.nextSibling,r),i.length=r)}_$AR(e=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);e!==this._$AB;){const s=Ja(e).nextSibling;Ja(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},de=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=C,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=C}_$AI(t,e=this,i,s){const r=this.strings;let n=!1;if(r===void 0)t=Ot(this,t,e,0),n=!ue(t)||t!==this._$AH&&t!==J,n&&(this._$AH=t);else{const o=t;let a,l;for(t=r[0],a=0;a<r.length-1;a++)l=Ot(this,o[i+a],e,a),l===J&&(l=this._$AH[a]),n||=!ue(l)||l!==this._$AH[a],l===C?t=C:t!==C&&(t+=(l??"")+r[a+1]),this._$AH[a]=l}n&&!s&&this.j(t)}j(t){t===C?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ul=class extends de{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===C?void 0:t}},cl=class extends de{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==C)}},dl=class extends de{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=Ot(this,t,e,0)??C)===J)return;const i=this._$AH,s=t===C&&i!==C||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==C&&(i===C||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},hl=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Ot(this,t)}},sp={M:xi,P:ft,A:Ci,C:1,L:al,R:ll,D:Ya,V:Ot,I:Be,H:de,N:cl,U:dl,B:ul,F:hl},rp=_i.litHtmlPolyfillSupport;rp?.(ki,Be),(_i.litHtmlVersions??=[]).push("3.3.3");var np=(t,e,i)=>{const s=i?.renderBefore??e;let r=s._$litPart$;if(r===void 0){const n=i?.renderBefore??null;s._$litPart$=r=new Be(e.insertBefore(le(),n),n,void 0,i??{})}return r._$AI(t),r},Di=globalThis,Pt=class extends qt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=np(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return J}};Pt._$litElement$=!0,Pt.finalized=!0,Di.litElementHydrateSupport?.({LitElement:Pt});var op=Di.litElementPolyfillSupport;op?.({LitElement:Pt}),(Di.litElementVersions??=[]).push("4.2.2");function pl(t,e){return Object.is(t,e)}var N=null,he=!1,Oe=1,Pe=Symbol("SIGNAL");function Gt(t){const e=N;return N=t,e}function ap(){return N}function lp(){return he}var Si={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function ze(t){if(he)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(N===null)return;N.consumerOnSignalRead(t);const e=N.nextProducerIndex++;if(Kt(N),e<N.producerNode.length&&N.producerNode[e]!==t&&Bi(N)){const i=N.producerNode[e];Te(i,N.producerIndexOfThis[e])}N.producerNode[e]!==t&&(N.producerNode[e]=t,N.producerIndexOfThis[e]=Bi(N)?ml(t,N,e):0),N.producerLastReadVersion[e]=t.version}function up(){Oe++}function fl(t){if(!(!t.dirty&&t.lastCleanEpoch===Oe)){if(!t.producerMustRecompute(t)&&!fp(t)){t.dirty=!1,t.lastCleanEpoch=Oe;return}t.producerRecomputeValue(t),t.dirty=!1,t.lastCleanEpoch=Oe}}function gl(t){if(t.liveConsumerNode===void 0)return;const e=he;he=!0;try{for(const i of t.liveConsumerNode)i.dirty||dp(i)}finally{he=e}}function cp(){return N?.consumerAllowSignalWrites!==!1}function dp(t){t.dirty=!0,gl(t),t.consumerMarkedDirty?.call(t.wrapper??t)}function hp(t){return t&&(t.nextProducerIndex=0),Gt(t)}function pp(t,e){if(Gt(e),!(!t||t.producerNode===void 0||t.producerIndexOfThis===void 0||t.producerLastReadVersion===void 0)){if(Bi(t))for(let i=t.nextProducerIndex;i<t.producerNode.length;i++)Te(t.producerNode[i],t.producerIndexOfThis[i]);for(;t.producerNode.length>t.nextProducerIndex;)t.producerNode.pop(),t.producerLastReadVersion.pop(),t.producerIndexOfThis.pop()}}function fp(t){Kt(t);for(let e=0;e<t.producerNode.length;e++){const i=t.producerNode[e],s=t.producerLastReadVersion[e];if(s!==i.version||(fl(i),s!==i.version))return!0}return!1}function ml(t,e,i){if(Oi(t),Kt(t),t.liveConsumerNode.length===0){t.watched?.call(t.wrapper);for(let s=0;s<t.producerNode.length;s++)t.producerIndexOfThis[s]=ml(t.producerNode[s],t,s)}return t.liveConsumerIndexOfThis.push(i),t.liveConsumerNode.push(e)-1}function Te(t,e){if(Oi(t),Kt(t),typeof ngDevMode<"u"&&ngDevMode&&e>=t.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${e} is out of bounds of ${t.liveConsumerNode.length} consumers)`);if(t.liveConsumerNode.length===1){t.unwatched?.call(t.wrapper);for(let s=0;s<t.producerNode.length;s++)Te(t.producerNode[s],t.producerIndexOfThis[s])}const i=t.liveConsumerNode.length-1;if(t.liveConsumerNode[e]=t.liveConsumerNode[i],t.liveConsumerIndexOfThis[e]=t.liveConsumerIndexOfThis[i],t.liveConsumerNode.length--,t.liveConsumerIndexOfThis.length--,e<t.liveConsumerNode.length){const s=t.liveConsumerIndexOfThis[e],r=t.liveConsumerNode[e];Kt(r),r.producerIndexOfThis[s]=e}}function Bi(t){return t.consumerIsAlwaysLive||(t?.liveConsumerNode?.length??0)>0}function Kt(t){t.producerNode??=[],t.producerIndexOfThis??=[],t.producerLastReadVersion??=[]}function Oi(t){t.liveConsumerNode??=[],t.liveConsumerIndexOfThis??=[]}function vl(t){if(fl(t),ze(t),t.value===Ti)throw t.error;return t.value}function gp(t){const e=Object.create(mp);e.computation=t;const i=()=>vl(e);return i[Pe]=e,i}var Pi=Symbol("UNSET"),zi=Symbol("COMPUTING"),Ti=Symbol("ERRORED"),mp={...Si,value:Pi,dirty:!0,error:null,equal:pl,producerMustRecompute(t){return t.value===Pi||t.value===zi},producerRecomputeValue(t){if(t.value===zi)throw new Error("Detected cycle in computations.");const e=t.value;t.value=zi;const i=hp(t);let s,r=!1;try{s=t.computation.call(t.wrapper),r=e!==Pi&&e!==Ti&&t.equal.call(t.wrapper,e,s)}catch(n){s=Ti,t.error=n}finally{pp(t,i)}if(r){t.value=e;return}t.value=s,t.version++}};function vp(){throw new Error}var bp=vp;function yp(){bp()}function wp(t){const e=Object.create(Cp);e.value=t;const i=()=>(ze(e),e.value);return i[Pe]=e,i}function _p(){return ze(this),this.value}function xp(t,e){cp()||yp(),t.equal.call(t.wrapper,t.value,e)||(t.value=e,Ep(t))}var Cp={...Si,equal:pl,value:void 0};function Ep(t){t.version++,up(),gl(t)}var I=Symbol("node"),L;(t=>{class e{[I];#t(){}static{t.isState=r=>typeof r=="object"&&#t in r}constructor(r,n={}){const a=wp(r)[Pe];if(this[I]=a,a.wrapper=this,n){const l=n.equals;l&&(a.equal=l),a.watched=n[t.subtle.watched],a.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return _p.call(this[I])}set(r){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(lp())throw new Error("Writes to signals not permitted during Watcher callback");const n=this[I];xp(n,r)}}t.State=e;class i{[I];#t(){}static{t.isComputed=r=>typeof r=="object"&&#t in r}constructor(r,n){const a=gp(r)[Pe];if(a.consumerAllowSignalWrites=!0,this[I]=a,a.wrapper=this,n){const l=n.equals;l&&(a.equal=l),a.watched=n[t.subtle.watched],a.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return vl(this[I])}}t.Computed=i,(s=>{function r(u){let h,d=null;try{d=Gt(null),h=u()}finally{Gt(d)}return h}s.untrack=r;function n(u){if(!(0,t.isComputed)(u)&&!(0,t.isWatcher)(u))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return u[I].producerNode?.map(h=>h.wrapper)??[]}s.introspectSources=n;function o(u){if(!(0,t.isComputed)(u)&&!(0,t.isState)(u))throw new TypeError("Called introspectSinks without a Signal argument");return u[I].liveConsumerNode?.map(h=>h.wrapper)??[]}s.introspectSinks=o;function a(u){if(!(0,t.isComputed)(u)&&!(0,t.isState)(u))throw new TypeError("Called hasSinks without a Signal argument");const h=u[I].liveConsumerNode;return h?h.length>0:!1}s.hasSinks=a;function l(u){if(!(0,t.isComputed)(u)&&!(0,t.isWatcher)(u))throw new TypeError("Called hasSources without a Computed or Watcher argument");const h=u[I].producerNode;return h?h.length>0:!1}s.hasSources=l;class c{[I];#t(){}static{t.isWatcher=h=>#t in h}constructor(h){let d=Object.create(Si);d.wrapper=this,d.consumerMarkedDirty=h,d.consumerIsAlwaysLive=!0,d.consumerAllowSignalWrites=!1,d.producerNode=[],this[I]=d}#e(h){for(const d of h)if(!(0,t.isComputed)(d)&&!(0,t.isState)(d))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...h){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(h);const d=this[I];d.dirty=!1;const g=Gt(d);for(const w of h)ze(w[I]);Gt(g)}unwatch(...h){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(h);const d=this[I];Kt(d);for(let g=d.producerNode.length-1;g>=0;g--)if(h.includes(d.producerNode[g].wrapper)){Te(d.producerNode[g],d.producerIndexOfThis[g]);const w=d.producerNode.length-1;if(d.producerNode[g]=d.producerNode[w],d.producerIndexOfThis[g]=d.producerIndexOfThis[w],d.producerNode.length--,d.producerIndexOfThis.length--,d.nextProducerIndex--,g<d.producerNode.length){const x=d.producerIndexOfThis[g],_=d.producerNode[g];Oi(_),_.liveConsumerIndexOfThis[x]=g}}}getPending(){if(!(0,t.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[I].producerNode.filter(d=>d.dirty).map(d=>d.wrapper)}}s.Watcher=c;function f(){return ap()?.wrapper}s.currentComputed=f,s.watched=Symbol("watched"),s.unwatched=Symbol("unwatched")})(t.subtle||(t.subtle={}))})(L||(L={}));var Fi=!1,bl=new L.subtle.Watcher(()=>{Fi||(Fi=!0,queueMicrotask(()=>{Fi=!1;for(const t of bl.getPending())t.get();bl.watch()}))}),Ap=Symbol("SignalWatcherBrand"),$p=new FinalizationRegistry(t=>{t.unwatch(...L.subtle.introspectSources(t))}),yl=new WeakMap;function kp(t){return t[Ap]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),t):class extends t{constructor(){super(...arguments),this._$St=new Map,this._$So=new L.State(0),this._$Si=!1}_$Sl(){var e,i;const s=[],r=[];this._$St.forEach((o,a)=>{(o?.beforeUpdate?s:r).push(a)});const n=(e=this.h)===null||e===void 0?void 0:e.getPending().filter(o=>o!==this._$Su&&!this._$St.has(o));s.forEach(o=>o.get()),(i=this._$Su)===null||i===void 0||i.get(),n.forEach(o=>o.get()),r.forEach(o=>o.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new L.Computed(()=>{this._$So.get(),super.performUpdate()});const e=this.h=new L.subtle.Watcher(function(){const i=yl.get(this);i!==void 0&&(i._$Si===!1&&(new Set(this.getPending()).has(i._$Su)?i.requestUpdate():i._$Sv()),this.watch())});yl.set(e,this),$p.register(this,e),e.watch(this._$Su),e.watch(...Array.from(this._$St).map(([i])=>i))}_$Sp(){if(this.h===void 0)return;let e=!1;this.h.unwatch(...L.subtle.introspectSources(this.h).filter(i=>{var s;const r=((s=this._$St.get(i))===null||s===void 0?void 0:s.manualDispose)!==!0;return r&&this._$St.delete(i),e||(e=!r),r})),e||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(e,i){var s;this._$S_();const r=new L.Computed(()=>{e()});return this.h.watch(r),this._$St.set(r,i),(s=i?.beforeUpdate)!==null&&s!==void 0&&s?L.subtle.untrack(()=>r.get()):this.updateComplete.then(()=>L.subtle.untrack(()=>r.get())),()=>{this._$St.delete(r),this.h.unwatch(r),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var at={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},pe=t=>(...e)=>({_$litDirective$:t,values:e}),fe=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},{I:Dp}=sp,wl=t=>t,Sp=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e,_l=t=>t.strings===void 0,xl=()=>document.createComment(""),ge=(t,e,i)=>{const s=t._$AA.parentNode,r=e===void 0?t._$AB:e._$AA;if(i===void 0){const n=s.insertBefore(xl(),r),o=s.insertBefore(xl(),r);i=new Dp(n,o,t,t.options)}else{const n=i._$AB.nextSibling,o=i._$AM,a=o!==t;if(a){let l;i._$AQ?.(t),i._$AM=t,i._$AP!==void 0&&(l=t._$AU)!==o._$AU&&i._$AP(l)}if(n!==r||a){let l=i._$AA;for(;l!==n;){const c=wl(l).nextSibling;wl(s).insertBefore(l,r),l=c}}}return i},zt=(t,e,i=t)=>(t._$AI(e,i),t),Bp={},Cl=(t,e=Bp)=>t._$AH=e,Op=t=>t._$AH,ji=t=>{t._$AR(),t._$AA.remove()},me=(t,e)=>{const i=t._$AN;if(i===void 0)return!1;for(const s of i)s._$AO?.(e,!1),me(s,e);return!0},Fe=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while(i?.size===0)},El=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),Tp(e)}};function Pp(t){this._$AN!==void 0?(Fe(this),this._$AM=t,El(this)):this._$AM=t}function zp(t,e=!1,i=0){const s=this._$AH,r=this._$AN;if(r!==void 0&&r.size!==0)if(e)if(Array.isArray(s))for(let n=i;n<s.length;n++)me(s[n],!1),Fe(s[n]);else s!=null&&(me(s,!1),Fe(s));else me(this,t)}var Tp=t=>{t.type==at.CHILD&&(t._$AP??=zp,t._$AQ??=Pp)},Fp=class extends fe{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),El(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(me(this,t),Fe(this))}setValue(t){if(_l(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}},Li=!1,Ni=new L.subtle.Watcher(async()=>{Li||(Li=!0,queueMicrotask(()=>{Li=!1;for(const t of Ni.getPending())t.get();Ni.watch()}))}),jp=class extends Fp{_$S_(){var t,e;this._$Sm===void 0&&(this._$Sj=new L.Computed(()=>{var i;const s=(i=this._$SW)===null||i===void 0?void 0:i.get();return this.setValue(s),s}),this._$Sm=(e=(t=this._$Sk)===null||t===void 0?void 0:t.h)!==null&&e!==void 0?e:Ni,this._$Sm.watch(this._$Sj),L.subtle.untrack(()=>{var i;return(i=this._$Sj)===null||i===void 0?void 0:i.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(t){return L.subtle.untrack(()=>t.get())}update(t,[e]){var i,s;return(i=this._$Sk)!==null&&i!==void 0||(this._$Sk=(s=t.options)===null||s===void 0?void 0:s.host),e!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=e,this._$S_(),L.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},Lp=pe(jp),Al=t=>(e,...i)=>t(e,...i.map(s=>s instanceof L.State||s instanceof L.Computed?Lp(s):s)),Jg=Al(y),Zg=Al(rl),Yg=L.State,Qg=L.Computed;function $l(t,e){return new Promise(i=>{let s=!1;const r=o=>{s||(s=!0,i(o))},n=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:e?.media,accept:e?.accept,resolve:r}});t.dispatchEvent(n),n.defaultPrevented||r(null)})}var je=t=>typeof t=="number"&&Number.isFinite(t),Le=t=>typeof t=="string",kl=t=>typeof t=="boolean",Dl=t=>Array.isArray(t)&&t.every(je),Sl=t=>{if(!t||typeof t!="object")return!1;const{columns:e,rows:i}=t;return Array.isArray(e)&&e.every(Le)&&Array.isArray(i)&&i.every(s=>Array.isArray(s)&&s.every(r=>r===null||Le(r)||je(r)))},Bl={number:je,string:Le,boolean:kl,series:Dl,table:Sl};function Np(t,e){return Object.hasOwn(Bl,t)&&Bl[t](e)}function Rp(t,e){const{accepts:i}=t;return!Array.isArray(i)||!i.length?!0:typeof e=="string"&&i.includes(e)}var Ol=["label","description","placeholder","confirm","disabledReason"],Pl=["hidden","disabled","readOnly"],Mp={hidden:!1,disabled:!0,readOnly:!0},zl=["options","children"];function Ri(t){if(!t||typeof t!="object")return!1;const e=t;return Ol.some(i=>typeof e[i]=="function")||Pl.some(i=>typeof e[i]=="function")||zl.some(i=>Array.isArray(e[i])&&e[i].some(Ri))}function Tl(t,e){if(!Ri(e))return e;const i={...e};for(const s of Ol)if(typeof i[s]=="function")try{i[s]=i[s](t)}catch{i[s]=void 0}for(const s of Pl)if(typeof i[s]=="function"){let r;try{r=i[s](t)}catch{r=Mp[s]}i[s]=r===void 0?void 0:!!r}for(const s of zl)Array.isArray(i[s])&&(i[s]=i[s].map(r=>Tl(t,r)));return i}function Fl(t){return!!t&&typeof t=="object"&&Object.values(t).some(Ri)}function Ne(t,e){return Fl(e)?Object.fromEntries(Object.entries(e).map(([i,s])=>[i,Tl(t,s)])):e}var Ip=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Mi(t){const e=t.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(e)&&!Ip.has(e)}var Re=new WeakMap,jl=["datapending","datachange","dataerror","datarelease"],Ll=["contenteditable","lang","shared","id","standalone"];function Ii(t){for(let e=t;e;){const i=e.closest("[lang]");if(i)return i.getAttribute("lang")??"";const s=e.getRootNode();e=s instanceof ShadowRoot?s.host:null}return""}var Vp=class{constructor(t,e={}){this.host=t,this.callbacks=e}#t;#e;#i;#n=new Set;#a;get lang(){return this.callbacks.language?.()??Ii(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(t){t===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",t)}getSnapshot=()=>{const t=this.dataBlock,e=this.#a,i=Object.fromEntries((this.callbacks.attributes?.()??[]).map(n=>[n,this.host.getAttribute(n)])),s=e&&Object.keys(i).length===Object.keys(e.attributes).length&&Object.entries(i).every(([n,o])=>e.attributes[n]===o),r={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:s?e.attributes:Object.freeze(i),data:t?.textContent??null,dataType:this.#v(t),dataBlock:t,dataSlot:t?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#C(t),dataError:this.#p};return e&&Object.entries(r).every(([n,o])=>e[n]===o)?e:this.#a=Object.freeze(r)};subscribe=t=>(this.#n.add(t),()=>{this.#n.delete(t)});#s(t,e){this.callbacks.update?.(t,e),this.#n.forEach(i=>i())}attributeChanged(t,e,i){e!==i&&(t==="lang"||t==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(t)&&this.#s(t,e)):t==="shared"||t==="id"?(this.#c=null,this.host.isConnected?this.#m():this.callbacks.attributes?.().includes(t)&&this.#s(t,e)):this.#s(t,e))}contextChanged(){const t=this.lang,e=this.editable;if(t!==this.#e){const i=this.#e;this.#e=t,this.#s("lang",i)}if(e!==this.#i){const i=this.#i;this.#i=e,this.#s("editable",i)}}get dataBlock(){const t=Array.from(this.host.children).filter(e=>e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.localName==="script"&&Mi(e.type)&&!e.hasAttribute("src"));return t.find(e=>this.#r(e))??t[0]??null}#r(t){return!!t&&t.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(t.type)}#o(t){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),t?.type,t?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(e=>e.nodeType===7&&e.nodeName==="ww-grouping").map(e=>e.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#v(this.dataBlock)}#v(t){return t?.type??this.host.constructor.dataType}#l;#f;#c=null;#x;#d=!1;#g;#h="local";#u=!1;#b;#p=null;get dataReady(){return this.#C(this.dataBlock)}#C(t){if(!this.host.isConnected)return!1;if(!this.#r(t))return!0;const e=this.#o(t);return t===this.#l&&this.#f===e&&(!this.#d||t===this.#c&&this.#x===e)}#w(t=this.dataBlock){return{block:t,mode:this.#h}}#m(){if(!(!this.host.isConnected||this.#u)){this.#u=!0;try{const t=this.dataBlock,e=this.#o(t);if(t!==this.#l||e!==this.#f){if(this.#l=t,this.#f=e,this.#c=null,this.#p=null,this.#d=!1,this.#h="local",this.#r(t)){const i=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,s=new i("datarequest",{bubbles:!0,cancelable:!0});t.dispatchEvent(s)||(this.#d=!0)}this.#d||this.#y("local")}else!this.#d&&this.data!==this.#g&&this.#y("local");this.#s("data")}finally{this.#u=!1}}}#y(t){this.#h=t,this.#c=this.dataBlock,this.#x=this.#o(this.#c),this.#g=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#w()),this.#s("data")}#E=t=>{const e=this.dataBlock;if(!this.host.isConnected||!e||t.target!==e||!this.#r(e))return;if(t.type==="datarelease"){this.#l=void 0,this.#m();return}const i=t.detail;this.#d=!0,this.#l=e,this.#f=this.#o(e),i?.mode?this.#h=i.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),t.type==="datachange"?this.#y(this.#h):(t.type==="datapending"?(this.#c=null,this.#p=null,this.callbacks.dataPending?.(this.#w(e))):(this.#p=new Error(i?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#w(e))),this.#s("data"))};setData(t,e,i={}){if(!Mi(t))throw new TypeError(`'${t}' is not a data block type`);if(Object.keys(i).some(o=>o.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#m();const s=this.dataBlock;if(s&&this.#d&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const r=t==="application/json"?e.replace(/</g,"\\u003c"):e;if(/<\/script[\s/>]/i.test(r))throw new TypeError("Data blocks cannot contain a closing script tag");const n=s??this.host.ownerDocument.createElement("script");for(const[o,a]of Object.entries(i))n.setAttribute(o,a);n.type=t,n.textContent=r,s||this.host.append(n),this.#s("data")}connect(){const{host:t}=this;if(this.#t)return;const e=this.#t=t.ownerDocument,i=e.defaultView?.MutationObserver??MutationObserver;let s=Re.get(e);if(!s){const n=new Set,o=new i(()=>n.forEach(a=>a.contextChanged()));o.observe(e.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),s={runtimes:n,observer:o},Re.set(e,s)}s.runtimes.add(this),this.#e=void 0,this.contextChanged();const r=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const n of jl)r.addEventListener.call(t,n,this.#E);this.#b=new i(()=>this.#m()),this.#b.observe(t,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#l=void 0,this.#m()}disconnect(){const t=this.#t;if(!t)return;this.#t=void 0,this.#b?.disconnect(),this.#b=void 0;const e=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const s of jl)e.removeEventListener.call(this.host,s,this.#E);this.#c=null;const i=Re.get(t);i?.runtimes.delete(this),i&&!i.runtimes.size&&(i.observer.disconnect(),Re.delete(t))}},Vi=pe(class extends fe{constructor(t){if(super(t),t.type!==at.PROPERTY&&t.type!==at.ATTRIBUTE&&t.type!==at.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!_l(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===J||e===C)return e;const i=t.element,s=t.name;if(t.type===at.PROPERTY){if(e===i[s])return J}else if(t.type===at.BOOLEAN_ATTRIBUTE){if(!!e===i.hasAttribute(s))return J}else if(t.type===at.ATTRIBUTE&&i.getAttribute(s)===e+"")return J;return Cl(t),e}}),Nl=(t,e,i)=>{const s=new Map;for(let r=e;r<=i;r++)s.set(t[r],r);return s},Rl=pe(class extends fe{constructor(t){if(super(t),t.type!==at.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let s;i===void 0?i=e:e!==void 0&&(s=e);const r=[],n=[];let o=0;for(const a of t)r[o]=s?s(a,o):o,n[o]=i(a,o),o++;return{values:n,keys:r}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,s]){const r=Op(t),{values:n,keys:o}=this.dt(e,i,s);if(!Array.isArray(r))return this.ut=o,n;const a=this.ut??=[],l=[];let c,f,u=0,h=r.length-1,d=0,g=n.length-1;for(;u<=h&&d<=g;)if(r[u]===null)u++;else if(r[h]===null)h--;else if(a[u]===o[d])l[d]=zt(r[u],n[d]),u++,d++;else if(a[h]===o[g])l[g]=zt(r[h],n[g]),h--,g--;else if(a[u]===o[g])l[g]=zt(r[u],n[g]),ge(t,l[g+1],r[u]),u++,g--;else if(a[h]===o[d])l[d]=zt(r[h],n[d]),ge(t,r[u],r[h]),h--,d++;else if(c===void 0&&(c=Nl(o,d,g),f=Nl(a,u,h)),c.has(a[u]))if(c.has(a[h])){const w=f.get(o[d]),x=w!==void 0?r[w]:null;if(x===null){const _=ge(t,r[u]);zt(_,n[d]),l[d]=_}else l[d]=zt(x,n[d]),ge(t,r[u],x),r[w]=null;d++}else ji(r[h]),h--;else ji(r[u]),u++;for(;d<=g;){const w=ge(t,l[g+1]);zt(w,n[d]),l[d++]=w}for(;u<=h;){const w=r[u++];w!==null&&ji(w)}return this.ut=o,Cl(t,l),J}}),Ml={};v(Ml,{compatibleControl:()=>Gl,formatWidgetDuration:()=>Vl,isRecord:()=>H,isWidgetFileFormat:()=>qp,localizedText:()=>Xl,matchesWidgetFileFormat:()=>Gp,parseWidgetDuration:()=>Ul,readWidgetOption:()=>Qp,validWidgetOptionValue:()=>t0,widgetActionRows:()=>i0,widgetActionState:()=>Jp,widgetConversionMethod:()=>s0,widgetDeclarations:()=>Yp,widgetOptionAttribute:()=>Hl,widgetOptionAttributeValue:()=>Zp,widgetOptionControls:()=>Up,widgetOptionDeclaration:()=>Jl,widgetOptionGroupState:()=>Kp,widgetOptionState:()=>Kl,widgetOptionType:()=>Wl,widgetOptionTypes:()=>Il,widgetOptionValue:()=>Zt,widgetReferenceOption:()=>e0,widgetTreeLeaves:()=>Me});var Il=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],Up=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],Wp=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,Hp=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function qp(t){return typeof t=="string"&&(Wp.test(t)||Hp.test(t))}function Gp(t,e){const i=e.toLowerCase();return i.startsWith(".")?t.name.toLowerCase().endsWith(i):t.type.split(";",1)[0].trim().toLowerCase()===i}function Vl(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(9).split("."),s=Number(e),r=Math.floor(s/3600),n=Math.floor(s/60)%60,o=i.replace(/0+$/,"");return`${r?`${r}:${String(n).padStart(2,"0")}`:n}:${String(s%60).padStart(2,"0")}${o?`.${o}`:""}`}function Ul(t){const e=t.trim().split(":");if(e.length>3||!e.every((r,n)=>(n===e.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(r)))return;const i=e.map(Number);if(i.slice(1).some(r=>r>=60))return;const s=i.reduce((r,n)=>r*60+n,0);return Number.isFinite(s)?s:void 0}var H=t=>!!t&&typeof t=="object"&&!Array.isArray(t),Xt=t=>typeof t=="number"&&Number.isFinite(t)?t:void 0,Jt=t=>typeof t=="string"?t:void 0,V=(t,e)=>{if(typeof t=="string")return t;if(!H(t))return;const i=Object.entries(t).filter(s=>typeof s[1]=="string");return Xl(Object.fromEntries(i),e)},Ui=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,e=>e.toUpperCase());function Wl(t){return t===Boolean?"boolean":t===Number?"number":t===Array?"array":t===Object?"object":t===String||t===void 0?"string":Il.includes(t)?t:"string"}function Hl(t,e){return e.attribute===!1?null:typeof e.attribute=="string"?e.attribute:t.toLowerCase()}function Zt(t,e=0){return t==null||e>8?null:typeof t=="string"||typeof t=="boolean"?t:typeof t=="number"?Number.isFinite(t)?t:null:Array.isArray(t)?t.slice(0,1e3).map(i=>Zt(i,e+1)):H(t)&&Object.getPrototypeOf(t)===Object.prototype||H(t)&&Object.getPrototypeOf(t)===null?Object.fromEntries(Object.entries(t).slice(0,1e3).map(([i,s])=>[i,Zt(s,e+1)])):null}var ql=(t,e)=>({...t.hidden===!0?{hidden:!0}:{},...t.disabled===!0?{disabled:!0}:{},...V(t.disabledReason,e)?{disabledReason:V(t.disabledReason,e)}:{}});function Kp(t,e,i){const s=H(e)?e:{};return{name:t,label:V(s.label,i)??Ui(t),...V(s.description,i)?{description:V(s.description,i)}:{},...s.collapsible===!0?{collapsible:!0}:{},...s.collapsed===!0?{collapsed:!0}:{},...s.advanced===!0?{advanced:!0}:{}}}var Gl=(t,e,i)=>t==="boolean"?e==="checkbox"||e==="switch":t==="string"?e==="language":t==="number"?e==="input"||e==="range"||e==="duration":t==="select"?e==="select"||i===!0&&e==="tree"||!i&&(e==="radio"||e==="segmented"):!1;function Xp(t,e){const i=new Set;let s=1e3;const r=(n,o=0)=>o>8?[]:n.slice(0,Math.max(0,s)).flatMap(a=>{if(s--<=0||!H(a))return[];const l=V(a.label,e)??Jt(a.value)??"Group",c=V(a.description,e),f={label:l,...c?{description:c}:{}};if(Array.isArray(a.children)){const u=r(a.children,o+1);return u.length?[{...f,children:u}]:[]}return typeof a.value!="string"||i.has(a.value)?[]:(i.add(a.value),[{...f,value:a.value}])});return r(t)}function Me(t){return t.flatMap(e=>e.children?Me(e.children):typeof e.value=="string"?[{value:e.value,label:e.label,...e.description?{description:e.description}:{}}]:[])}function Kl(t,e,i,s){const r=H(e)?e:{},n=Wl(r.type),o=n==="select"&&r.multiple===!0&&r.control==="tree"?Xp(Array.isArray(r.options)?r.options:[],s):void 0,a=o?Me(o):Array.isArray(r.options)?r.options.flatMap(c=>H(c)&&typeof c.value=="string"?[{value:c.value,label:V(c.label,s)??c.value,...V(c.description,s)?{description:V(c.description,s)}:{}}]:[]):void 0,l={...ql(r,s),name:t,type:n,label:V(r.label,s)??Ui(t),attribute:Hl(t,r),value:Zt(i),...n==="boolean"&&r.attribute!==!1&&r.inverted===!0?{inverted:!0}:{},description:V(r.description,s),placeholder:V(r.placeholder,s),multiline:r.multiline===!0||void 0,min:Xt(r.min),max:Xt(r.max),step:Xt(r.step),pattern:Jt(r.pattern),minlength:Xt(r.minlength),maxlength:Xt(r.maxlength),swatches:Array.isArray(r.swatches)?r.swatches.filter(c=>typeof c=="string"):void 0,media:n==="media"&&(r.media==="image"||r.media==="audio"||r.media==="video")?r.media:void 0,accept:n==="media"?Jt(r.accept):void 0,multiple:r.multiple===!0||void 0,choices:a,tree:o,selector:n==="reference"?Jt(r.selector):void 0,excludeSelf:n==="reference"&&typeof r.excludeSelf=="boolean"?r.excludeSelf:void 0,group:Jt(r.group),control:Gl(n,r.control,r.multiple)?r.control:void 0,unit:Jt(r.unit),steps:n==="number"&&Array.isArray(r.steps)?[...new Set(r.steps.filter(c=>Xt(c)!==void 0))].sort((c,f)=>c-f):void 0,readOnly:r.readOnly===!0||void 0};return Object.fromEntries(Object.entries(l).filter(([,c])=>c!==void 0))}function Jp(t,e,i){const s=H(e)?e:{},r=V(s.description,i);return{name:t,label:V(s.label,i)??Ui(t),...r?{description:r}:{},...ql(s,i),...typeof s.group=="string"?{group:s.group}:{},...typeof s.buttonGroup=="string"?{buttonGroup:s.buttonGroup}:{},...typeof s.icon=="string"?{icon:s.icon}:{},...s.intent==="default"||s.intent==="danger"?{intent:s.intent}:{},...V(s.confirm,i)?{confirm:V(s.confirm,i)}:{},...H(s.input)&&s.input.type==="file"?{input:{type:"file",...typeof s.input.accept=="string"?{accept:s.input.accept}:{},...s.input.multiple===!0?{multiple:!0}:{}}}:{}}}function Zp(t,e,i=!1,s=!1){return t==="boolean"?e===!s?"":null:e===null||e===""?null:t==="object"||t==="array"||t==="select"&&i?JSON.stringify(e):String(e)}function Xl(t,e){if(typeof t=="string")return t;if(!t)return;const i=e.toLowerCase(),s=Object.keys(t).find(o=>o.toLowerCase()===i),r=i.split("-")[0],n=Object.keys(t).find(o=>o.toLowerCase()===r);return s&&t[s]||n&&t[n]||t._}function Yp(t,e){const i=s=>{try{const r=t[s],n=H(r)?r:t.constructor[s];return H(n)?s==="convertFrom"||s==="convertTo"?n:Ne(t,n)??{}:{}}catch{return{}}};return e==="options"?{...i("dynamicOptions"),...i(e)}:i(e)}function Jl(t,e,i){if(!H(i)||typeof i.attribute=="string"||i.attribute===!1)return i;let s;try{s=t.constructor.elementProperties}catch{return i}const r=s instanceof Map?s.get(e):void 0;return H(r)?typeof r.attribute=="string"||r.attribute===!1?{...i,attribute:r.attribute}:r.state===!0?{...i,attribute:!1}:i:i}function Qp(t,e,i,s){const r=Jl(t,e,i);let n=null;try{n=t[e]}catch{}const o=Kl(e,r,n,s);if(o.inverted&&o.attribute!==null)return{...o,value:!t.hasAttribute(o.attribute)};if(n!==void 0||o.attribute===null)return o;const a=t.getAttribute(o.attribute),l=o.type==="boolean"?a!==null:o.type==="number"&&a!==null?Number(a):a;return{...o,value:Zt(l)}}function t0(t,e,i){if(e===null||e==="")return!0;if(t.type==="boolean")return typeof e=="boolean";if(t.type==="number")return typeof e=="number"&&Number.isFinite(e)&&(t.control!=="duration"||e>=0)&&(t.min===void 0||e>=t.min)&&(t.max===void 0||e<=t.max)&&(!t.steps?.length||t.steps.includes(e))&&(t.control!=="duration"||!t.step||t.step<=0||Math.abs((e-(t.min??0))/t.step-Math.round((e-(t.min??0))/t.step))<1e-7);if(t.type==="reference")return typeof e=="string"&&!!t.choices?.some(s=>s.value===e);if(t.type==="select"){let s=null;if(t.control==="tree")try{s=i[t.name]}catch{return!1}const r=n=>typeof n=="string"&&(t.control==="tree"?!!t.choices?.some(o=>o.value===n)||Array.isArray(s)&&s.includes(n):!t.choices?.length||t.choices.some(o=>o.value===n));return t.multiple?Array.isArray(e)&&e.every(r):r(e)}return!0}function e0(t,e,i,s,r=i){if(e.type!=="reference")return e;const n=new Map;r.querySelectorAll("[id]").forEach(o=>{o.id&&n.set(o.id,(n.get(o.id)??0)+1)});try{const o=Array.from(i.querySelectorAll(e.selector??"*")).flatMap(a=>{if(!s(a)||!a.id||n.get(a.id)!==1||e.excludeSelf!==!1&&a===t)return[];const l=a.getAttribute("aria-label")||a.getAttribute("title")||a.localName;return[{value:a.id,label:`${l} #${a.id}`}]});return{...e,choices:o,...typeof e.value=="string"&&e.value&&!o.some(a=>a.value===e.value)?{referenceMissing:!0}:{}}}catch{return{...e,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function i0(t){const e=[];for(const i of t){const s=e.at(-1);i.buttonGroup&&s?.[0].buttonGroup===i.buttonGroup?s.push(i):e.push([i])}return e}function s0(t,e){try{const i=typeof e=="string"?t[e]:e;return typeof i=="function"?i:void 0}catch{return}}var r0=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],n0=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),Zl=t=>t.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function Yl(t){try{return new Intl.Locale(t).language}catch{return""}}function o0(t){const e=new Intl.DisplayNames([t],{type:"language",fallback:"none"});return e.resolvedOptions().locale.split("-")[0]===t.split("-")[0]?e.of(t):void 0}var Ie=[...r0].sort((t,e)=>t.name.localeCompare(e.name,"en",{sensitivity:"base"})).map(({code:t,name:e})=>{const i=o0(t),s=i&&Zl(i)!==Zl(e)&&!t.startsWith("en-")?`${e} (${i})`:e;return{value:t,label:s,description:t}}),a0=new Map(Ie.map(t=>[t.value,Yl(t.value)]));function l0(t=globalThis.navigator?.languages??[]){const e=new Set(t.map(Yl)),i=[],s=[];for(const r of Ie)(e.has(a0.get(r.value))?i:s).push(r);return!i.length||!s.length?Ie:[...i,{...s[0],dividerBefore:!0},...s.slice(1)]}function u0(t){const e=Ie.find(i=>i.value.toLowerCase()===t.toLowerCase());if(e)return e.label;try{return n0.of(t)??t}catch{return t}}var c0=globalThis.HTMLElement??class{},d0=class Rc extends c0{static observedAttributes=["label","value","placeholder","disabled"];#t;#e;#i;#n=new Map;constructor(){super();const e=this.attachShadow({mode:"open",delegatesFocus:!0}),i=this.ownerDocument,s=i.createElement("style");s.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#t=i.createElement("select"),this.#t.setAttribute("part","control"),this.#e=i.createElement("option"),this.#e.value="",this.#i=i.createElement("option"),this.#t.append(this.#e);for(const{value:r,label:n}of l0(i.defaultView?.navigator.languages)){const o=i.createElement("option");o.value=r,o.textContent=n,this.#n.set(r.toLowerCase(),r),this.#t.append(o)}this.#t.addEventListener("change",r=>{r.stopPropagation(),!this.disabled&&(this.value=this.#t.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),e.append(s,this.#t)}get label(){return this.getAttribute("label")??"Language"}set label(e){this.setAttribute("label",e)}get value(){return this.getAttribute("value")??""}set value(e){e?this.setAttribute("value",e):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(e){e===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",e)}connectedCallback(){for(const e of Rc.observedAttributes){if(!Object.hasOwn(this,e))continue;const i=Reflect.get(this,e);Reflect.deleteProperty(this,e),Reflect.set(this,e,i)}this.#t.setAttribute("aria-label",this.label),this.#t.disabled=this.disabled,this.#e.textContent=this.placeholder,this.#a()}attributeChangedCallback(e,i,s){i!==s&&(e==="value"?this.#a():e==="label"?this.#t.setAttribute("aria-label",this.label):e==="disabled"?this.#t.disabled=this.disabled:e==="placeholder"&&(this.#e.textContent=this.placeholder))}#a(){const e=this.value,i=this.#n.get(e.toLowerCase());e&&!i?(this.#i.value=e,this.#i.textContent=u0(e),this.#e.after(this.#i)):this.#i.remove(),this.#t.value=i??e}};function h0(){const t=globalThis.customElements;t&&!t.get("ww-language-picker")&&t.define("ww-language-picker",d0)}var Ql=M`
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

`;function p0(t,e){if(t.type==="boolean")return e.checked;if(t.type==="select"&&t.multiple)return Array.from(e.selectedOptions,i=>i.value);if(t.type==="number"){if(!e.value.trim())return null;if(t.control!=="duration")return Number(e.value);const i=Ul(e.value),s=t.step&&t.step>0?(i-(t.min??0))/t.step:0;if(i===void 0||t.min!==void 0&&i<t.min||t.max!==void 0&&i>t.max||Math.abs(s-Math.round(s))>1e-7){e.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),e.reportValidity();return}return i}if(t.type==="object"||t.type==="array"){if(!e.value.trim())return null;try{return Zt(JSON.parse(e.value))}catch{e.setCustomValidity("Enter valid JSON"),e.reportValidity();return}}return e.value}function tu(t,e,i="",s){if(t.hidden)return C;const r=!!(t.disabled||t.readOnly),n=h=>{r||e(t.name,h)},o=h=>{if(r)return;const d=h.currentTarget;if("setCustomValidity"in d&&d.setCustomValidity(""),"checkValidity"in d&&!d.checkValidity()){d.reportValidity();return}const g=p0(t,d);g!==void 0&&n(g)},a=y`${t.description?y`<span class="develop-field-help">${t.description}</span>`:C}
    ${t.disabledReason&&r?y`<span class="develop-field-help">${t.disabledReason}</span>`:C}`,l=t.unit?y`<span class="widget-option-unit">${t.unit}</span>`:C,c=s?.label??y`<span class="develop-field-label" id=${`widget-${i}${t.name}`}>${t.label}</span>`;if(t.type==="boolean")return y`
    <label class="develop-field widget-option-checkbox" title=${t.disabledReason??t.description??""}>
      <input type="checkbox" class=${t.control==="switch"?"editor-switch":C} role=${t.control==="switch"?"switch":C}
        .checked=${t.value===!0} ?disabled=${r} @change=${o} />
      <span class="develop-field-label">${t.label}</span>${l}
    </label>${a}
  `;const f=t.value===null?"":typeof t.value=="object"?JSON.stringify(t.value,void 0,2):String(t.value);if(t.type==="select"&&t.control==="tree"){const h=new Set(Array.isArray(t.value)?t.value.filter(x=>typeof x=="string"):[]),d=(x,_)=>{const E=new Set(h);for(const $ of x)_?E.add($):E.delete($);n([...E])},g=(x,_,E)=>{const $=Me(x).map(P=>P.value),A=$.filter(P=>h.has(P)).length;return y`<label><input type="checkbox" data-tree-group=${E??C} ?data-tree-select-all=${E===void 0}
        .checked=${$.length>0&&A===$.length} .indeterminate=${A>0&&A<$.length}
        ?disabled=${r||!$.length} @click=${P=>P.stopPropagation()}
        @change=${P=>d($,P.currentTarget.checked)} />${_}</label>`},w=x=>y`<ul>${x.map(_=>y`<li>
      ${_.children?y`<details><summary>${g(_.children,_.label,_.label)}</summary>
        ${w(_.children)}</details>`:y`<label title=${_.description??""}>
        <input type="checkbox" data-value=${_.value} .checked=${h.has(_.value)} ?disabled=${r}
          @change=${E=>d([_.value],E.currentTarget.checked)} />${_.label}</label>`}
    </li>`)}</ul>`;return y`<div class="develop-field widget-option-field">${c}
      <div class="widget-option-tree" role="group" aria-label=${t.label}>
        ${g(t.tree??[],"Select all")}${w(t.tree??[])}
      </div>${a}</div>`}if(t.type==="select"&&(t.control==="radio"||t.control==="segmented")){const h=`widget-${i}${t.name}`;return y`<div class="develop-field widget-option-field">
      ${c}
      <div class=${t.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${t.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,t.choices?.length??1))}`:C}
        role="group" aria-labelledby=${h}>
        ${(t.choices??[]).map(d=>t.control==="radio"?y`
          <label><input type="radio" name=${h} value=${d.value} .checked=${t.value===d.value}
            ?disabled=${r} @change=${()=>n(d.value)} />${d.label}</label>`:y`
          <button type="button" aria-pressed=${t.value===d.value} title=${d.description??d.label}
            ?disabled=${r} @click=${()=>n(d.value)}>${d.label}</button>`)}
      </div>${l}${a}
    </div>`}let u;if(t.type==="number"&&t.control==="duration")u=y`<input type="text" data-duration aria-label=${t.label} inputmode="decimal" .value=${typeof t.value=="number"?Vl(t.value):""}
      placeholder=${t.placeholder??"m:ss"} min=${t.min??0} max=${t.max??C} step=${t.step??C}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${o} />`;else if(t.type==="reference"||t.type==="select"){const h=t.choices??[],d=!!(f&&!h.some(g=>g.value===f));u=s?y`<style-combobox .label=${t.label} .editable=${!1} .disabled=${r}
      .multiple=${!!t.multiple} .values=${Array.isArray(t.value)?t.value.map(String):[]}
      .value=${f} .placeholder=${t.placeholder??"Default"}
      .options=${[...t.multiple?[]:[{value:"",label:"Default"}],...!t.multiple&&d?[{value:f,label:t.type==="reference"?`Missing reference: #${f}`:f,disabled:t.type==="reference"}]:[],...h]}
      @combobox-change=${g=>{if(g.stopPropagation(),t.type==="reference"&&g.detail.value&&!h.some(x=>x.value===g.detail.value))return;const w=g.detail.values??[];t.multiple?n(h.length?w.filter(x=>h.some(_=>_.value===x)):w):n(g.detail.value||null)}}></style-combobox>`:y`<select aria-label=${t.label} ?multiple=${t.multiple} ?disabled=${r} @change=${o}>
      ${t.multiple?C:y`<option value="" .selected=${!f}>${t.placeholder??"Default"}</option>`}
      ${!t.multiple&&d?y`<option .value=${f} .selected=${!0} ?disabled=${t.type==="reference"}>${t.type==="reference"?`Missing reference: #${f}`:f}</option>`:C}
      ${h.map(g=>y`<option .value=${g.value}
        .selected=${Array.isArray(t.value)?t.value.includes(g.value):g.value===f}>${g.label}</option>`)}
    </select>`}else if(t.type==="number"&&t.control==="range"){const h=[...new Set(t.steps??[])].sort((w,x)=>w-x).filter(w=>(t.min===void 0||w>=t.min)&&(t.max===void 0||w<=t.max)),d=h.length>0,g=typeof t.value=="number"?t.value:t.min??h[0]??0;u=y`<input type="range" aria-label=${t.label} min=${d?0:t.min??0} max=${d?h.length-1:t.max??100}
      step=${d?1:t.step??1} .value=${String(d?Math.max(0,h.indexOf(g)):g)}
      aria-valuetext=${`${f}${t.unit?` ${t.unit}`:""}`} ?disabled=${r}
      @input=${w=>{const x=w.currentTarget;n(d?h[Number(x.value)]:Number(x.value))}} /><output>${f}</output>`}else if(s&&t.type==="number"&&t.control!=="input"){const h=t.steps?.length?t.steps:[t.min??0,(t.min??0)+(t.step??1),t.max??(t.min??0)+10*(t.step??1)],d=[...new Set(h)].filter(g=>(t.min===void 0||g>=t.min)&&(t.max===void 0||g<=t.max));u=y`<style-combobox .showValue=${!0} .label=${`${t.label}${t.unit?` (${t.unit})`:""}`} .value=${f}
      .unit=${t.unit??""} .disabled=${r} .placeholder=${t.placeholder??"Default"}
      .options=${d.map((g,w)=>({value:String(g),label:t.steps?.length?"Value":["Low","Medium","High"][w]}))}
      @combobox-change=${g=>{g.stopPropagation();const w=g.detail.value.trim(),x=Number(w),_=document.createElement("input");if(_.type="number",_.required=!0,t.min!==void 0&&(_.min=String(t.min)),t.max!==void 0&&(_.max=String(t.max)),_.step=t.step===void 0?"any":String(t.step),_.value=w,!w||Number.isFinite(x)&&_.checkValidity()&&(!t.steps?.length||t.steps.includes(x)))n(w?x:null);else{const E=g.currentTarget;E.value=f,E.close(!0)}}}></style-combobox>`}else t.type==="color"?u=s?y`<ribbon-combobox variant="color" .name=${`widget-${i}${t.name}`} .label=${t.label}
      .value=${s.safeColor(f)} .swatches=${t.swatches??[]} .disabled=${r}
      @ribbon-combobox-change=${h=>{h.stopPropagation(),n(h.detail.value||null)}}></ribbon-combobox>`:y`<input type="color" aria-label=${t.label} .value=${f}
      ?disabled=${r} @change=${o} />
      ${t.swatches?.length?y`<select aria-label=${`${t.label} presets`} ?disabled=${r} @change=${o}>
        <option value="" .selected=${!t.swatches.includes(f)}>Custom</option>
        ${t.swatches.map(h=>y`<option .value=${h} .selected=${h===f}>${h}</option>`)}
      </select>`:C}`:t.type==="media"?u=y`<div class="widget-option-media">
      <input type="url" aria-label=${t.label} .value=${f} placeholder=${t.placeholder??"https://\u2026"}
        ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${o} />
      <button type="button" class="widget-option-media-pick" ?disabled=${r}
        @click=${async h=>{const d=h.currentTarget,g=s?.pickMedia?await s.pickMedia(t):await $l(d,{media:t.media,accept:t.accept});g!==null&&!r&&n(g)}}>Choose…</button>
      ${f&&!r?y`<button type="button" class="widget-option-media-clear" @click=${()=>n(null)}>Clear</button>`:C}
    </div>`:t.type==="object"||t.type==="array"?u=y`<textarea data-json aria-label=${t.label} spellcheck="false" .value=${f} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${o}></textarea>`:t.type==="string"&&t.control==="language"?(h0(),u=y`<ww-language-picker .label=${t.label} .value=${f} .placeholder=${t.placeholder} .disabled=${r}
      @change=${h=>n(h.currentTarget.value||null)}></ww-language-picker>`):t.type==="string"&&t.multiline?u=y`<textarea aria-label=${t.label} .value=${f} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      minlength=${t.minlength??C} maxlength=${t.maxlength??C} @change=${o}></textarea>`:u=y`<input type=${t.type==="string"?"text":t.type} aria-label=${t.label} .value=${f} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      min=${t.min??C} max=${t.max??C} step=${t.step??(!s&&t.type==="number"?"any":C)}
      pattern=${t.pattern??C} minlength=${t.minlength??C} maxlength=${t.maxlength??C}
      @change=${o} />`;return y`<div class="develop-field widget-option-field">${c}
    <span class="widget-option-value">${u}${s&&t.type==="number"&&!t.control?C:l}</span>${a}</div>`}function eu(t,e,i,s,r){const n=t.filter(c=>!c.hidden),o=e.filter(c=>!c.hidden);if(!n.length&&!o.length)return C;const a=c=>y`
    ${n.filter(f=>(f.group||void 0)===c).map(s)}
    ${r(o.filter(f=>(f.group||void 0)===c))}`,l=[...i];for(const c of[...n,...o])c.group&&!l.some(f=>f.name===c.group)&&l.push({name:c.group,label:c.group});return y`<div class="widget-options">${a()}
    ${Rl(l.filter(c=>[...n,...o].some(f=>f.group===c.name)),c=>c.name,c=>y`
      <section class="widget-option-group" data-group=${c.name}>
        ${c.collapsible||c.advanced?y`<details .open=${!c.collapsed&&!c.advanced}>
          <summary>${c.label}</summary>
          ${c.description?y`<p class="develop-field-help">${c.description}</p>`:C}
          <div class="widget-option-group-fields">${a(c.name)}</div>
        </details>`:y`<strong>${c.label}</strong>
          ${c.description?y`<p class="develop-field-help">${c.description}</p>`:C}
          <div class="widget-option-group-fields">${a(c.name)}</div>`}
      </section>`)}
  </div>`}var iu=Object.defineProperty,f0=Object.getOwnPropertyDescriptor,g0=Object.getOwnPropertyNames,m0=Object.prototype.hasOwnProperty,v0=(t,e)=>{for(var i in e)iu(t,i,{get:e[i],enumerable:!0})},su=(t,e,i,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of g0(e))!m0.call(t,r)&&r!==i&&iu(t,r,{get:()=>e[r],enumerable:!(s=f0(e,r))||s.enumerable});return t},ru=(t,e,i)=>(su(t,e,"default"),i&&su(i,e,"default")),nu={};v0(nu,{BrowserWidgetResultStorage:()=>au,HttpWidgetResultStorage:()=>uu,LitElementWw:()=>gu,WidgetDrawer:()=>w0,WidgetResultConflict:()=>Yt,effectAccepts:()=>Rp,hasShape:()=>Np,isBoolean:()=>kl,isDataBlockType:()=>Mi,isNumber:()=>je,isSeries:()=>Dl,isString:()=>Le,isTable:()=>Sl,renderWidgetOptionField:()=>tu,renderWidgetOptions:()=>eu,requestMedia:()=>$l,resolveDeclarations:()=>Ne,widgetOptionControlStyles:()=>Ql,widgetResultEndpoint:()=>Wi});var T={};ru(T,Ml);var Yt=class extends Error{constructor(){super("A newer result is already saved.")}};function Ve(t){return t==="application/json"||t==="application/xml"}function ou(t){if(t.type==="application/json")t.text.trim()&&JSON.parse(t.text);else{if(/<\/script[\s/>]/i.test(t.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(t.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var au=class{constructor(t,e){this.storage=t,this.key=e}async load(t){t.throwIfAborted();const e=this.storage.getItem(this.key);if(e===null)return null;const i=JSON.parse(e);if(!Ve(i?.type)||typeof i.text!="string")throw new Error("The browser result is invalid.");return{type:i.type,text:i.text,revision:e}}async save(t,e,i){if(i.throwIfAborted(),this.storage.getItem(this.key)!==e)throw new Yt;const s=JSON.stringify(t);return this.storage.setItem(this.key,s),s}};function Wi(t,e){const i=new URL(t,e);if(!["http:","https:"].includes(i.protocol)||i.username||i.password||i.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return i}function lu(t){const e=t.headers.get("ETag");return e&&/^"[!#-~\u0080-\u00ff]*"$/.test(e)?e:null}var uu=class{constructor(t,e=globalThis.fetch.bind(globalThis)){this.request=e,this.endpoint=Wi(t.href,t.href)}endpoint;fetch(t,e){return this.request(this.endpoint.href,{...t,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([e,AbortSignal.timeout(15e3)])})}async load(t){const e=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},t);if(e.status===404)return null;if(e.status!==200)throw new Error(`Could not load the remote result (HTTP ${e.status}).`);const i=e.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!Ve(i))throw new Error("The endpoint must return a JSON or XML result.");const s=lu(e);if(!s)throw new Error("The endpoint must return a strong ETag.");return{type:i,text:await e.text(),revision:s}}async save(t,e,i){const s=await this.fetch({method:"PUT",headers:{"Content-Type":t.type,...e===null?{"If-None-Match":"*"}:{"If-Match":e}},body:t.text},i);if(s.status===412)throw new Yt;if(![200,201,204].includes(s.status))throw new Error(`Could not save the remote result (HTTP ${s.status}).`);const r=lu(s);if(r)return r;const n=await this.load(i);if(n?.type===t.type&&n.text===t.text)return n.revision;throw new Yt}};function b0(t){const e=[];for(let n=t;n;){const o=n.getRootNode();if(n.id&&Array.from(o.querySelectorAll("[id]")).filter(a=>a.id===n.id).length===1)e.unshift(`#${n.id}`);else{const a=n.parentNode?.children;e.unshift(`${n.localName}:${a?Array.from(a).indexOf(n):0}`)}n.parentElement&&!e[0].startsWith("#")?n=n.parentElement:n="host"in o?o.host:null}const{origin:i,pathname:s,search:r}=new URL(t.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([i,s,r,e])}`}function cu(t){return Array.from(t.children).find(e=>e.localName==="script"&&e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.getAttribute("slot")==="data"&&Ve(e.getAttribute("type"))&&!e.hasAttribute("src"))}var y0=class{constructor(t,e,i,s,r){this.block=t,this.type=e,this.defaults=i,this.storage=s,this.update=r,this.widget=t.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=t.textContent??"",t.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&cu(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=t=>{t.target!==this.block||t.defaultPrevented||(t.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(t,e={}){this.block.dispatchEvent(new CustomEvent(t,{bubbles:!0,detail:{mode:"local",...e}}))}report(t,e){this.status={state:t,message:e},this.update(this.status),t==="loading"&&this.notify("datapending"),(t==="saving"||t==="saved"||t==="error"||t==="conflict")&&this.notify("datapersistence",{state:t==="saving"?"pending":t==="saved"?"saved":"error",message:e})}fail(t){if(this.controller.signal.aborted)return;const e=t instanceof Error?t.message:String(t);this.ready||this.notify("dataerror",{message:e}),this.report(t instanceof Yt?"conflict":"error",e)}async load(){const t=this.controller.signal;this.report("loading");try{const e=await this.storage.load(t);if(t.aborted||!this.current)return;if(e&&e.type!==this.type)throw new Error("The saved result uses a different format.");e&&ou(e),this.revision=e?.revision??null;const i=e?.text??this.defaults;this.saved=this.type==="application/json"?i.replace(/</g,"\\u003c"):i;const s=this.block.textContent!==this.loadBase;!s&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),e&&s&&this.dirty?this.fail(new Yt):(this.report(e?"saved":"ready"),this.flush())}catch(e){this.fail(e)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const t=this.block.textContent??"";t!==this.observed&&(this.observed=t,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const t=this.controller.signal;this.saving=!0;try{for(;!t.aborted&&this.current&&this.dirty;){const e={type:this.type,text:this.block.textContent??""};ou(e),this.report("saving");const i=await this.storage.save(e,this.revision,t);if(t.aborted||!this.current)return;this.revision=i,this.saved=e.text}!t.aborted&&this.status.state==="saving"&&this.report("saved")}catch(e){this.fail(e)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},du=new WeakMap,hu={kind:"browser"},w0=class extends Pt{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[Ql,M`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(t){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(e=>{const i=this.target;e.some(({target:s})=>s===i||s.parentNode===i||this.binding?.block.contains(s))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),t.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=t=>{t.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(t=this.target){return!!t&&t===this.target&&this.isConnected&&t.isConnected&&t.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const t=this.ownerDocument.defaultView?.localStorage;if(!t)throw new Error("Browser storage is unavailable.");return t}endpoint(t){if(!t.trim())throw new Error("Enter a storage endpoint.");return Wi(t.trim(),this.ownerDocument.baseURI).href}sync(){const t=this.target;if(!this.active(t)){this.setting!==void 0&&this.reset();return}const e=t.getAttribute("standalone").trim(),i=t.id;if(e!==this.setting||i!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=e,this.identity=i,this.key=b0(t);let n=null;try{n=this.browserStorage().getItem(this.preferenceKey)}catch{}const o=n??e;this.draftKind=o?"http":"browser",this.draftUrl=o||e;try{this.destination=o?{kind:"http",url:this.endpoint(o)}:hu,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const s=cu(t),r=s?.type;if(this.binding&&(this.binding.block!==s||this.binding.type!==r)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!s||!Ve(r)){this.defaults=void 0;return}if(this.defaults?.block!==s||this.defaults.type!==r){const n=du.get(s),o=n?.type===r?n:{type:r,text:s.textContent??""};du.set(s,o),this.defaults={block:s,...o}}!this.binding&&this.destination&&!this.status&&this.bind(s,r),this.binding?.changed()}bind(t,e){if(!(!this.destination||!this.defaults||!this.key))try{const i=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new au(this.browserStorage(),this.key):new uu(new URL(this.destination.url)));this.binding=new y0(t,e,this.defaults.text,i,s=>{this.status=s,this.requestUpdate()})}catch(i){this.status={state:"error",message:this.message(i)},t.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=t=>{t.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(hu)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=t=>{t.preventDefault();const e=t.currentTarget.querySelector("#storage-url");if(!e)return;let i;try{i=this.endpoint(e.value)}catch(s){e.setCustomValidity(this.message(s)),e.reportValidity();return}this.switchStorage({kind:"http",url:i})&&(this.draftUrl=i),this.requestUpdate()};switchStorage(t){if(this.status?.state==="saving")return!1;if(t.kind===this.destination?.kind&&(t.kind==="browser"||this.destination.kind==="http"&&this.destination.url===t.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=t;try{this.browserStorage().setItem(this.preferenceKey,t.kind==="http"?t.url:"")}catch{}return this.sync(),!0}message(t){const e=t instanceof Error?t.message:String(t??"");return e.trim()?e:"The action could not be completed."}confirm(t){return this.ownerDocument.defaultView?.confirm?.(t)===!0}locale(t){return t.closest("[lang]")?.getAttribute("lang")??t.ownerDocument.documentElement.lang??"en"}option(t,e,i){const s=(0,T.readWidgetOption)(t,e,i,this.locale(t));return(0,T.widgetReferenceOption)(t,s,t.getRootNode(),r=>r.namespaceURI==="http://www.w3.org/1999/xhtml"&&r.localName.includes("-")&&r.matches(":defined"))}setOption=(t,e)=>{const i=this.target;if(!this.active(i))return;const s=(0,T.widgetDeclarations)(i,"options");if(!Object.hasOwn(s,t))return;const r=this.option(i,t,s[t]);if(r.hidden||r.disabled||r.readOnly||!(0,T.validWidgetOptionValue)(r,e,i)){this.requestUpdate();return}try{if(r.attribute===null)i[t]=e;else{const n=r.attribute.toLowerCase();if(n.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(n))throw new TypeError(`The ${n} attribute cannot be set as an option.`);const o=(0,T.widgetOptionAttributeValue)(r.type,e,r.multiple,r.inverted);if(o===null)i.removeAttribute(r.attribute);else{const a=o.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(n)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(a))throw new TypeError("The option contains an unsafe URL.");i.setAttribute(r.attribute,o)}}this.actionError=void 0}catch(n){this.actionError={name:"",message:this.message(n)}}this.requestUpdate()};action(t,e){const i=(0,T.widgetDeclarations)(t,"actions"),s=Object.hasOwn(i,e)?(0,T.widgetConversionMethod)(t,e):void 0;return s?{method:s,state:(0,T.widgetActionState)(e,i[e],this.locale(t))}:void 0}async run(t,e){if(this.running)return;const i=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await e()}catch(s){this.running===i&&(this.actionError={name:t,message:this.message(s)})}finally{this.running===i&&(this.running=void 0,this.requestUpdate())}}invoke=t=>{const e=this.target;if(!this.active(e)||this.running||this.fileSelection)return;const i=this.action(e,t);if(!i||i.state.hidden||i.state.disabled||i.state.confirm&&!this.confirm(i.state.confirm))return;const s=async r=>{const n=this.action(e,t);!this.active(e)||n?.method!==i.method||n.state.hidden||n.state.disabled||n.state.confirm!==i.state.confirm||JSON.stringify(n.state.input)!==JSON.stringify(i.state.input)||r&&!n.state.input?.multiple&&r.length!==1||await this.run(t,async()=>{r?await i.method.call(e,r):await i.method.call(e)})};i.state.input?this.pick({accept:i.state.input.accept??"",multiple:i.state.input.multiple,select:s}):s()};pick(t){const e=this.renderRoot.querySelector("input[type=file]");e.accept=t.accept,e.multiple=t.multiple===!0,e.value="",this.fileSelection=t;try{e.click()}catch(i){this.fileSelection=void 0,this.actionError={name:"",message:this.message(i)}}this.requestUpdate()}filePicked=t=>{const e=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!e||t.type==="cancel")return;const i=Array.from(t.currentTarget.files??[]);i.length&&e.select(i)};formats(t,e){return Object.entries((0,T.widgetDeclarations)(t,e)).filter(([i,s])=>(0,T.isWidgetFileFormat)(i)&&(0,T.widgetConversionMethod)(t,s)).map(([i])=>i)}convert(t,e,i){if(!this.active(t)||this.running||this.fileSelection)return;const s=()=>{const o=(0,T.widgetDeclarations)(t,e);return Object.hasOwn(o,i)?(0,T.widgetConversionMethod)(t,o[i]):void 0},r=s();if(!r)return;const n=async o=>this.run(`${e}:${i}`,async()=>{if(!this.active(t)||s()!==r)return;const a=o?.[0];if(e==="convertFrom"&&(!a||!(0,T.matchesWidgetFileFormat)(a,i)))throw new TypeError(`Choose a ${i} file to import.`);const l=a?t.outerHTML:null,c=await(a?r.call(t,a):r.call(t));if(!(!this.active(t)||s()!==r)){if(c===null||c===!1){if(a)throw new Error("The file could not be imported into the selected widget.");return}if(l!==null&&l!==t.outerHTML)throw new Error("The widget changed before the file could be imported.");if(a){if(typeof c!="function")throw new TypeError("A file importer must return a function that applies the imported content.");c.call(t)}else{const f=t.ownerDocument.defaultView;if(!(c instanceof f.File)||!c.name||!(0,T.matchesWidgetFileFormat)(c,i))throw new TypeError(`The widget must return a ${i} file.`);const u=f.URL.createObjectURL(c),h=t.ownerDocument.createElement("a");h.href=u,h.download=c.name,h.click(),f.setTimeout(()=>f.URL.revokeObjectURL(u),1e3)}}});e==="convertFrom"?this.pick({accept:i,select:n}):n()}renderActions(t){const e=i=>y`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${i.intent??C}
        ?disabled=${i.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(i.name)}>${i.label}</button>
      ${i.description?y`<span class="develop-field-help">${i.description}</span>`:C}
      ${i.disabled&&i.disabledReason?y`<span class="develop-field-help">${i.disabledReason}</span>`:C}
      ${this.actionError?.name===i.name?y`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:C}
    </div>`;return y`<div class="widget-actions">${(0,T.widgetActionRows)(t).map(i=>i.length===1?e(i[0]):y`<div class="choice-group widget-action-group" role="group">${i.map(e)}</div>`)}</div>`}renderConversions(t){const e=this.formats(t,"convertFrom"),i=this.formats(t,"convertTo");if(!e.length&&!i.length)return C;const s=(r,n,o)=>r.map(a=>y`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(t,n,a)}>${o} ${a}</button>
    `);return y`<div class="conversion-group" role="group" aria-label="Import and export">
      ${s(e,"convertFrom","Import")}${s(i,"convertTo","Export")}
    </div>`}renderStorage(){const t=this.status?.state==="saving";return y`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${Vi(this.draftKind)} ?disabled=${t} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?y`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${Vi(this.draftUrl)} @input=${e=>{const i=e.currentTarget;i.setCustomValidity(""),this.draftUrl=i.value}}>
        <button type="submit" ?disabled=${t}>Apply</button>
      </div>`:C}
    </form>`}render(){const t=this.target;if(!this.active(t))return C;const e=Object.entries((0,T.widgetDeclarations)(t,"options")).map(([o,a])=>this.option(t,o,a)),i=Object.keys((0,T.widgetDeclarations)(t,"actions")).flatMap(o=>{const a=this.action(t,o);return a?[a.state]:[]}),s=Object.entries((0,T.widgetDeclarations)(t,"optionGroups")).map(([o,a])=>(0,T.widgetOptionGroupState)(o,a,this.locale(t))),r=eu(e,i,s,o=>tu(o,this.setOption),o=>this.renderActions(o)),n=this.renderConversions(t);return r===C&&n===C&&!this.defaults?C:y`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${r}${n}
        ${this.running?y`<span role="status">Working…</span>`:C}
        ${this.actionError&&!i.some(o=>o.name===this.actionError?.name)?y`<p class="error" role="alert">${this.actionError.message}</p>`:C}
        ${this.defaults?this.renderStorage():C}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};ru(nu,T);var pu=new WeakMap,fu=new WeakMap;function _0(t){const e=t.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(e?.hostname??""))return;const i=t.constructor;let s=fu.get(i);s||fu.set(i,s=new Set);const r=t,n=o=>{if(!o||typeof o!="object")return!1;const a=Object.getPrototypeOf(o);return a===Object.prototype||a===null};for(const o of["permissions","options","actions","data","localize"]){if(s.has(o))continue;let a;try{const l=r[o];a=o==="data"?!Object.hasOwn(t,o):l===void 0||(o==="localize"?typeof l?.getLocale=="function"&&typeof l?.setLocale=="function":n(l)&&Object.values(l).every(n))}catch{a=!1}a||(s.add(o),console.warn(`<${t.localName}> uses "${o}" for a value that conflicts with the WebWriter widget API.`))}}var gu=class extends kp(Pt){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const t=this.constructor;for(const e of["options","actions","permissions","optionGroups"])e in this||!Fl(t[e])||Object.defineProperty(this,e,{configurable:!0,get:()=>Ne(this,t[e]),set:i=>Object.defineProperty(this,e,{value:i,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const t=this.constructor;let e=pu.get(t);if(!e){e=new CustomElementRegistry;for(const[i,s]of Object.entries(t.scopedElements))e.define(i,s);pu.set(t,e)}return e}createRenderRoot(){const t=this.constructor,e=this.registry,i=this.shadowRoot??this.attachShadow({...t.shadowRootOptions,customElementRegistry:e});qa(i,t.elementStyles),this.renderOptions.renderBefore??=i.firstChild;const s=i.customElementRegistry;return this.renderOptions.creationScope={importNode:(r,n)=>this.ownerDocument.importNode(r,{customElementRegistry:s,selfOnly:!n})},i}get editable(){return this.isContentEditable}get standalone(){return this.#t.standalone}set standalone(t){this.#t.standalone=t}get lang(){return Ii(this)}set lang(t){t==null?this.removeAttribute("lang"):this.setAttribute("lang",t)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...Ll])]}attributeChangedCallback(t,e,i){super.attributeChangedCallback(t,e,i),Ll.includes(t)&&this.#t.attributeChanged(t,e,i)}#t=new Vp(this,{language:()=>this.lang,editable:()=>this.editable,update:(t,e)=>{if(this.requestUpdate(t,e),t==="lang"&&this.isConnected&&this.localize){const i=s=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:s}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),i)}catch(s){i(s)}}},dataPending:t=>this.dataPending(t),dataChanged:(t,e)=>this.dataChanged(t,e),dataError:(t,e)=>this.dataError(t,e)});get widgetRuntime(){return this.#t}languageChanged(){this.#t.contextChanged()}get data(){return this.#t.data}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#t.dataType}get dataReady(){return this.#t.dataReady}dataPending(t){}dataChanged(t,e){}dataError(t,e){}setData(t,e,i={}){this.#t.setData(t,e,i)}#e=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),_0(this),this.renderRoot.addEventListener("slotchange",this.#e),this.#t.connect()}disconnectedCallback(){this.#t.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#e),super.disconnectedCallback()}},x0=["permissions","options","actions","data","localize"];function mu(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var vu=new WeakMap;function Tt(t,e,i){if(!mu())return;const s=vu.get(t)??vu.set(t,new Set).get(t);s.has(e)||(s.add(e),console.warn(i))}function C0(t,e){if(mu())for(const i of x0){let s;try{s=t[i]}catch{continue}s===e&&Tt(t.constructor,`member:${i}`,`<${t.localName}>: the public member "${i}" holds a module controller. The editor reads "${i}" as a declaration, so store the controller in a private field (#${i}).`)}}function E0(t,e,i){const s=new AbortController,r=new AbortController,n=new MutationObserver(()=>a()),o=()=>{n.disconnect(),r.abort()},a=()=>r.signal.aborted?!s.signal.aborted:e()?!0:(o(),s.abort(),!1);if(i?.aborted)o();else{for(let l=t;l;){n.observe(l,{attributes:!0});const c=l.getRootNode();l=c instanceof ShadowRoot?c.host:null}i?.addEventListener("abort",o,{once:!0,signal:r.signal}),a()}return{signal:s.signal,check:a}}var bu=class{constructor(t,e={}){this.host=t,this.#t=e.root??(()=>t.shadowRoot)}#t;#e=null;#i=new Set;#n=new Set;get root(){const t=this.#t();if(!t)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return t}get connected(){return this.#e!==null}connect(){this.#e||(this.#e=new AbortController,C0(this.host,this),this.onConnect())}disconnect(){const t=this.#e;t&&(this.#e=null,t.abort())}refresh(){if(this.#e){for(const t of[...this.#n])t.check();this.onRefresh()}}subscribe(t){return this.#i.add(t),()=>this.#i.delete(t)}onConnect(){}onRefresh(){}get signal(){if(!this.#e)throw new Error(`${this.constructor.name} is not connected`);return this.#e.signal}listen(t,e,i,s={}){t.addEventListener(e,i,{...s,signal:this.signal})}cleanup(t){this.signal.addEventListener("abort",t,{once:!0})}notify(){for(const t of[...this.#i])t()}whileAllowed(t,e){const i=e?AbortSignal.any([e,this.signal]):this.signal,s=E0(this.host,t,i);if(!i.aborted&&!s.signal.aborted){this.#n.add(s);const r=()=>this.#n.delete(s);i.addEventListener("abort",r,{once:!0}),s.signal.addEventListener("abort",r,{once:!0})}return s.signal}},A0={no:"nb",nb:"no"},$0={cnr:"sr-ME"},Hi=t=>t.trim().replace(/_/g,"-").toLowerCase();function qi(t,e,i){if(!t)return;const s=[];for(let o=t;o;o=o.includes("-")?o.slice(0,o.lastIndexOf("-")):"")s.push(o);const r=s[s.length-1];for(const o of s)if(o!==r||o===t){const a=e.get(o);if(a)return a}for(const o of s){const a=i?.get(o),l=a&&qi(Hi(a),e,null);if(l)return l}const n=[r];try{const o=new Intl.Locale(t).maximize(),a=o.script==="Aran"?"Arab":o.script,l=e.get(`${o.language}-${a}`.toLowerCase())??e.get(`${o.language}-${o.region}`.toLowerCase());if(l)return l;o.language!==r&&n.push(o.language)}catch{}for(const o of n){const a=e.get(o);if(a)return a}for(const o of n)for(const[a,l]of e)if(a.startsWith(`${o}-`))return l}function k0(t,e,i,s={}){const r=new Map([e,...i].map(u=>[u.toLowerCase(),u])),n=new Map(Object.entries({...$0,...s}).map(([u,h])=>[Hi(u),h])),o=Hi(t),a=qi(o,r,n);if(a)return a;const[l,...c]=o.split("-"),f=A0[l];return f&&qi([f,...c].join("-"),r,n)||e}var Gi="en";function D0(t,e={}){const i={},s=new Map,r=new Map;for(const[n,o]of Object.entries(e))typeof o=="function"?s.set(n,o):i[n]=o;return{defaults:t,locales:Object.keys(e),catalogs:i,load(n){if(Object.hasOwn(i,n))return Promise.resolve(i[n]);const o=s.get(n);if(!o)return Promise.resolve(void 0);let a=r.get(n);return a||(a=new Promise(c=>c(o())).then(c=>i[n]=c.default).finally(()=>r.delete(n)),r.set(n,a)),a}}}function S0(t){for(let e=t;e;){const i=e.widgetRuntime,s=i?i.lang:Ii(e);if(s||e.closest("[lang]"))return s;const r=e.getRootNode();e=r instanceof ShadowRoot?r.host:null}return""}function B0(t,e){return k0(e,Gi,t.locales)}function O0(t,e,i){return{...t.defaults,...t.catalogs[e],...typeof i=="function"?i():i}}var Ue=new WeakMap;function P0(t,e){let i=Ue.get(t);if(!i){const n=new Set,o=new MutationObserver(()=>{for(const a of[...n])a()});o.observe(t,{attributes:!0,attributeFilter:["lang"],subtree:!0}),Ue.set(t,i={observer:o,listeners:n})}const{observer:s,listeners:r}=i;return r.add(e),()=>{r.delete(e),!(r.size>0||Ue.get(t)!==i)&&(s.disconnect(),Ue.delete(t))}}function yu(t,e){const i=[];for(let s=t;s;){const r=s.widgetRuntime,n=s.getRootNode();r&&i.push(r.subscribe(e)),(!r||n instanceof ShadowRoot)&&i.push(P0(n,e)),s=n instanceof ShadowRoot?n.host:null}return()=>i.forEach(s=>s())}var z0=class{#t;#e;#i;#n=null;#a=null;#s=new Set;#r;constructor(t,e,i){this.#t=t,this.#e=e,this.#i=i}get language(){return S0(this.#t)}get locale(){const t=this.language;return this.#n?.language!==t&&(this.#n={language:t,locale:B0(this.#e,t)}),this.#n.locale}get loaded(){const t=this.locale;return t===Gi||Object.hasOwn(this.#e.catalogs,t)}get current(){const t=this.locale,e=this.#e.catalogs[t];if(e||this.#o(t),this.#a?.locale===t&&this.#a.catalog===e)return this.#a.table;const i=O0(this.#e,t,this.#i);return typeof this.#i!="function"&&(this.#a={locale:t,catalog:e,table:i}),i}follow(t){const e=()=>`${this.locale} ${this.loaded}`;let i=e();const s=()=>{this.#o(this.locale);const a=e();a!==i&&(i=a,t())},r=yu(this.#t,s),n=()=>{this.#r=void 0,s()},o=this.#t.ownerDocument.defaultView;return o?.addEventListener("online",n),this.#s.add(s),this.#r=void 0,this.#o(this.locale),()=>{this.#s.delete(s),o?.removeEventListener("online",n),r()}}#o(t){t===this.#r||t===Gi||Object.hasOwn(this.#e.catalogs,t)||(this.#r=t,this.#e.load(t).then(()=>[...this.#s].forEach(e=>e()),e=>{const i={locale:t,error:e};this.#t.dispatchEvent(new CustomEvent("localizationerror",{detail:i,bubbles:!0,composed:!0}))}))}},T0={"af-NA":()=>Promise.resolve().then(()=>(Xc(),Ks)),"af-ZA":()=>Promise.resolve().then(()=>(Jc(),Js)),am:()=>Promise.resolve().then(()=>(Zc(),Ys)),ar:()=>Promise.resolve().then(()=>(Yc(),tr)),az:()=>Promise.resolve().then(()=>(Qc(),ir)),be:()=>Promise.resolve().then(()=>(td(),rr)),bg:()=>Promise.resolve().then(()=>(ed(),or)),bn:()=>Promise.resolve().then(()=>(id(),lr)),bs:()=>Promise.resolve().then(()=>(sd(),cr)),ca:()=>Promise.resolve().then(()=>(rd(),hr)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(nd(),fr)),ckb:()=>Promise.resolve().then(()=>(od(),mr)),"ckb-Arab":()=>Promise.resolve().then(()=>(ad(),br)),cs:()=>Promise.resolve().then(()=>(ld(),wr)),cy:()=>Promise.resolve().then(()=>(ud(),xr)),da:()=>Promise.resolve().then(()=>(cd(),Er)),de:()=>Promise.resolve().then(()=>(dd(),$r)),dv:()=>Promise.resolve().then(()=>(hd(),Dr)),el:()=>Promise.resolve().then(()=>(pd(),Br)),es:()=>Promise.resolve().then(()=>(fd(),Pr)),et:()=>Promise.resolve().then(()=>(gd(),Tr)),eu:()=>Promise.resolve().then(()=>(md(),jr)),fa:()=>Promise.resolve().then(()=>(vd(),Nr)),fi:()=>Promise.resolve().then(()=>(bd(),Mr)),fil:()=>Promise.resolve().then(()=>(yd(),Vr)),fr:()=>Promise.resolve().then(()=>(wd(),Wr)),ga:()=>Promise.resolve().then(()=>(_d(),qr)),gl:()=>Promise.resolve().then(()=>(xd(),Kr)),gu:()=>Promise.resolve().then(()=>(Cd(),Jr)),ha:()=>Promise.resolve().then(()=>(Ed(),Yr)),he:()=>Promise.resolve().then(()=>(Ad(),tn)),hi:()=>Promise.resolve().then(()=>($d(),sn)),hr:()=>Promise.resolve().then(()=>(kd(),nn)),hu:()=>Promise.resolve().then(()=>(Dd(),an)),hy:()=>Promise.resolve().then(()=>(Sd(),un)),id:()=>Promise.resolve().then(()=>(Bd(),dn)),is:()=>Promise.resolve().then(()=>(Od(),pn)),it:()=>Promise.resolve().then(()=>(Pd(),gn)),ja:()=>Promise.resolve().then(()=>(zd(),vn)),jv:()=>Promise.resolve().then(()=>(Td(),yn)),ka:()=>Promise.resolve().then(()=>(Fd(),_n)),kk:()=>Promise.resolve().then(()=>(jd(),Cn)),km:()=>Promise.resolve().then(()=>(Ld(),An)),kn:()=>Promise.resolve().then(()=>(Nd(),kn)),ko:()=>Promise.resolve().then(()=>(Rd(),Sn)),ku:()=>Promise.resolve().then(()=>(Md(),On)),"ku-Arab":()=>Promise.resolve().then(()=>(Id(),zn)),"ku-Latn":()=>Promise.resolve().then(()=>(Vd(),Fn)),ky:()=>Promise.resolve().then(()=>(Ud(),Ln)),la:()=>Promise.resolve().then(()=>(Wd(),Rn)),lb:()=>Promise.resolve().then(()=>(Hd(),In)),lo:()=>Promise.resolve().then(()=>(qd(),Un)),lt:()=>Promise.resolve().then(()=>(Gd(),Hn)),lv:()=>Promise.resolve().then(()=>(Kd(),Gn)),mk:()=>Promise.resolve().then(()=>(Xd(),Xn)),ml:()=>Promise.resolve().then(()=>(Jd(),Zn)),mn:()=>Promise.resolve().then(()=>(Zd(),Qn)),mr:()=>Promise.resolve().then(()=>(Yd(),eo)),ms:()=>Promise.resolve().then(()=>(Qd(),so)),mt:()=>Promise.resolve().then(()=>(th(),no)),my:()=>Promise.resolve().then(()=>(eh(),ao)),nb:()=>Promise.resolve().then(()=>(ih(),uo)),ne:()=>Promise.resolve().then(()=>(sh(),ho)),nl:()=>Promise.resolve().then(()=>(rh(),fo)),nn:()=>Promise.resolve().then(()=>(nh(),mo)),no:()=>Promise.resolve().then(()=>(oh(),bo)),om:()=>Promise.resolve().then(()=>(ah(),wo)),or:()=>Promise.resolve().then(()=>(lh(),xo)),pa:()=>Promise.resolve().then(()=>(uh(),Eo)),pl:()=>Promise.resolve().then(()=>(ch(),$o)),ps:()=>Promise.resolve().then(()=>(dh(),Do)),pt:()=>Promise.resolve().then(()=>(hh(),Bo)),"pt-BR":()=>Promise.resolve().then(()=>(ph(),Po)),"pt-PT":()=>Promise.resolve().then(()=>(fh(),To)),ro:()=>Promise.resolve().then(()=>(gh(),jo)),ru:()=>Promise.resolve().then(()=>(mh(),No)),si:()=>Promise.resolve().then(()=>(vh(),Mo)),sk:()=>Promise.resolve().then(()=>(bh(),Vo)),sl:()=>Promise.resolve().then(()=>(yh(),Wo)),so:()=>Promise.resolve().then(()=>(wh(),qo)),sq:()=>Promise.resolve().then(()=>(_h(),Ko)),sr:()=>Promise.resolve().then(()=>(xh(),Jo)),"sr-Cyrl":()=>Promise.resolve().then(()=>(Ch(),Yo)),"sr-Latn":()=>Promise.resolve().then(()=>(Eh(),ta)),"sr-ME":()=>Promise.resolve().then(()=>(Ah(),ia)),"sr-ijekavsk":()=>Promise.resolve().then(()=>($h(),ra)),sv:()=>Promise.resolve().then(()=>(kh(),oa)),sw:()=>Promise.resolve().then(()=>(Dh(),la)),ta:()=>Promise.resolve().then(()=>(Sh(),ca)),te:()=>Promise.resolve().then(()=>(Bh(),ha)),tg:()=>Promise.resolve().then(()=>(Oh(),fa)),th:()=>Promise.resolve().then(()=>(Ph(),ma)),ti:()=>Promise.resolve().then(()=>(zh(),ba)),tk:()=>Promise.resolve().then(()=>(Th(),wa)),tpi:()=>Promise.resolve().then(()=>(Fh(),xa)),tr:()=>Promise.resolve().then(()=>(jh(),Ea)),uk:()=>Promise.resolve().then(()=>(Lh(),$a)),ur:()=>Promise.resolve().then(()=>(Nh(),Da)),uz:()=>Promise.resolve().then(()=>(Rh(),Ba)),vi:()=>Promise.resolve().then(()=>(Mh(),Pa)),"yue-Hans":()=>Promise.resolve().then(()=>(Ih(),Ta)),"yue-Hant":()=>Promise.resolve().then(()=>(Vh(),ja)),zh:()=>Promise.resolve().then(()=>(Uh(),Na)),"zh-Hans":()=>Promise.resolve().then(()=>(Wh(),Ma)),"zh-Hant":()=>Promise.resolve().then(()=>(Hh(),Va))},F0=D0({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},T0);function j0(t,e){const i=new CSSStyleSheet;return i.replaceSync(e),t.adoptedStyleSheets=[i,...t.adoptedStyleSheets],Object.assign(()=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(r=>r!==i)},{sheet:i})}var wu="ww-permissionsrequest";function We(t){if(!t||typeof t!="object")return!1;const e=Object.getPrototypeOf(t);return e===Object.prototype||e===null}function L0(t){let e=t;for(let i=e.getRootNode();i instanceof ShadowRoot;i=e.getRootNode())e=i.host;return e}function Ki(t){let e;const i={provide:s=>e=s};return t.dispatchEvent(new CustomEvent(wu,{detail:i,bubbles:!0,composed:!0})),e}function N0(t,e){return(Ki(t)??new R0(L0(t))).can(e)}var R0=class extends bu{#t;#e={editing:!1,granted:[]};#i;#n=null;#a="";constructor(t,e={}){super(t,e),this.#t=e}get names(){const t=Object.keys(this.#r);return t.includes("edit")?(Tt(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),t.filter(e=>e!=="edit")):t}attributeOf(t){const e=this.#t.attribute?.(t);if(e)return e;const i=this.#r[t];if(We(i)&&typeof i.attribute=="string")return i.attribute;const s=this.host.constructor.elementProperties,r=s instanceof Map?s.get(t):void 0,n=We(r)?r.attribute:void 0;return typeof n=="string"?n:t.toLowerCase()}get editing(){return this.#t.editing?this.#t.editing():this.#i?this.#i.editing:this.#s?.editable??this.host.isContentEditable}can(t){return this.editing?!0:t==="edit"?!1:this.names.includes(t)?this.host.hasAttribute(this.attributeOf(t)):this.#i?.can(t)??!1}getSnapshot(){return this.#e}onConnect(){this.#i=this.#t.editing?void 0:Ki(this.host),this.#i&&this.cleanup(this.#i.subscribe(()=>this.#o(!0))),this.listen(this.host,wu,e=>{e.target===this.host&&(e.stopPropagation(),e.detail.provide(this))}),this.cleanup(j0(this.root,"[data-ww-can][hidden] { display: none !important; }"));const t=this.#s;t&&this.cleanup(t.subscribe(()=>this.#o())),this.#n=new MutationObserver(()=>this.#o()),this.cleanup(()=>{this.#n?.disconnect(),this.#n=null,this.#a="",this.#i=void 0}),this.#o()}onRefresh(){this.#o()}get#s(){return this.host.widgetRuntime}get#r(){const t=this.host,e=t.permissions;if(We(e))return e;const i=t.constructor.permissions;return We(i)?i:{}}#o(t=!1){const e=this.names,i=["contenteditable",...e.map(a=>this.attributeOf(a))];this.#n&&i.join()!==this.#a&&(this.#a=i.join(),this.#n.observe(this.host,{attributeFilter:i}));const s=this.editing,r=e.filter(a=>this.host.hasAttribute(this.attributeOf(a))),n=this.#e,o=t||s!==n.editing||r.join()!==n.granted.join();o&&(this.#e={editing:s,granted:r});for(const a of this.root.querySelectorAll("[data-ww-can]")){const l=this.can(a.dataset.wwCan);a.dataset.wwCanMode==="disable"?a.inert===l&&(a.inert=!l):!!a.hidden===l&&(a.hidden=!l)}o&&this.notify()}},He=new WeakMap;function Xi(t,e,i){t.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:i}))}function M0(t){const e=[];for(let i=t;i;)i=i instanceof ShadowRoot?i.host:i.parentNode,i&&e.push(i);return e}function _u(t,e){if(He.get(t)!==e)return;He.delete(t),e.watch?.disconnect();const i=t.isConnected?void 0:e.path.find(s=>s.isConnected);Xi(t,"ww-transactionend"),i&&Xi(i,"ww-transactionend",{host:t})}function I0(t,e){if(!(e.watch||!t.isConnected)){e.watch=new MutationObserver(()=>{t.isConnected||_u(t,e)});for(const i of e.path)(i.nodeType===Node.DOCUMENT_NODE||i.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&e.watch.observe(i,{childList:!0,subtree:!0})}}function xu(t,e){let i=He.get(t);i?i.depth++:(i={depth:1,path:M0(t)},He.set(t,i),Xi(t,"ww-transactionstart"));const s=i,r=()=>{--s.depth===0&&_u(t,s)};let n;try{n=e()}catch(o){throw r(),o}return n instanceof Promise?(I0(t,s),n.finally(r)):(r(),n)}var V0=["label","description","placeholder"],Ji=t=>typeof t.label=="function"||typeof t.description=="function"||!!t.children?.some(Ji);function gt(t){const{type:e}=t;return e===Boolean||e==="boolean"?"boolean":e===Number||e==="number"?"number":e==="select"&&t.multiple===!0?"list":"string"}var U0=Object.freeze([]);function Ft(t){const e=gt(t);return t.default===void 0?e==="boolean"?!1:e==="list"?U0:void 0:Yi(t,t.default)?.value??t.default}var Zi=t=>gt(t)==="boolean"&&t.default===!0;function qe(t,e){const i=t.replace(/[A-Z]/g,s=>`-${s.toLowerCase()}`);return e.attribute??(Zi(e)?`no-${i}`:i)}function Ge(t){const e=i=>i.flatMap(s=>s.children?e(s.children):s.value===void 0?[]:[s]);return e(t.options??[])}function Ke(t,e){return typeof t!="object"||typeof e!="object"?t===e:t.length===e.length&&t.every((i,s)=>i===e[s])}var Cu=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,Eu=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,Au={date:new RegExp(`^${Cu}$`),time:new RegExp(`^${Eu}$`),"datetime-local":new RegExp(`^${Cu}T${Eu}$`),color:/^#[0-9a-f]{6}$/};function W0(t,e){const{type:i,pattern:s,minlength:r,maxlength:n}=t;if(typeof i=="string"&&Au[i]&&!Au[i].test(e)||r!==void 0&&e.length<r||n!==void 0&&e.length>n)return!1;if(i==="select"){const o=Ge(t);if(o.length&&!o.some(a=>a.value===e))return!1}if(s===void 0)return!0;try{return new RegExp(`^(?:${s})$`,"v").test(e)}catch{return!0}}function H0(t,e){const{steps:i,control:s}=t,r=t.min??(s==="duration"?0:-1/0),n=Math.min(Math.max(e,r),t.max??1/0);return i?.length?i.reduce((o,a)=>Math.abs(a-n)<Math.abs(o-n)?a:o):n}function Yi(t,e){switch(gt(t)){case"boolean":return typeof e=="boolean"?{value:e}:null;case"number":{const i=typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN;return Number.isFinite(i)?{value:H0(t,i)}:null}case"list":{if(!Array.isArray(e)||!e.every(r=>typeof r=="string"))return null;const i=Ge(t).map(r=>r.value);if(i.length&&!e.every(r=>i.includes(r)))return null;const s=i.length?i.filter(r=>e.includes(r)):[...new Set(e)];return{value:Object.freeze(s)}}default:{if(typeof e!="string"&&typeof e!="number")return null;const i=t.type==="color"?String(e).toLowerCase():String(e);return W0(t,i)?{value:i}:null}}}var Qi=t=>t==null||t==="";function Xe(t,e,i=Ft(t)){if(Qi(e))return Ft(t);const s=Yi(t,e);return s?s.value:i}function $u(t,e){const i=gt(t);if(i==="boolean")return e!==null!==Zi(t);if(i!=="list"||Qi(e))return Xe(t,e);let s;try{s=JSON.parse(e)}catch{return Ft(t)}if(!Array.isArray(s))return Ft(t);const r=Ge(t).map(n=>n.value);return Xe(t,s.filter(n=>typeof n=="string"&&(!r.length||r.includes(n))))}function ku(t,e){const i=Xe(t,e);return i===void 0||Ke(i,Ft(t))?null:typeof i=="boolean"?"":typeof i=="object"?JSON.stringify(i):String(i)}function Je(t,e){if(typeof t!="object")return t;const i=Object.keys(t),s=n=>i.find(o=>o.toLowerCase()===n),r=s(e.toLowerCase())??s(e.toLowerCase().split("-")[0])??"_";return t[r]??t._}function Du(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(3).split("."),s=Number(e),r=Math.floor(s/3600),n=Math.floor(s/60)%60,o=i.replace(/0+$/,"");return`${r?`${r}:${String(n).padStart(2,"0")}`:String(n)}:${String(s%60).padStart(2,"0")}${o?`.${o}`:""}`}function q0(t){const e=t.trim().split(":"),i=(r,n)=>(n===e.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(r);if(e.length>3||!e.every(i))return;const s=e.map(Number);if(!s.slice(1).some(r=>r>=60))return s.reduce((r,n)=>r*60+n,0)}var G0=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,Su=/^(text|search|url|tel|email|password|textarea)$/,ts=t=>t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement,es=(t,e)=>e.control==="duration"&&Su.test(t.type),is=(t,e)=>t.type==="range"&&!!e.steps?.length,K0=(t,e)=>t.type==="radio"||t.type==="checkbox"&&e!=="boolean";function ve(t,e,i){t.getAttribute(e)!==i&&t.setAttribute(e,i)}function X0(t,e,i,s){const r=gt(e);if(t instanceof HTMLSelectElement&&r==="list")return{value:[...t.selectedOptions].map(o=>o.value)};if(t.type==="checkbox"){const o=t;if(r==="boolean")return{value:o.checked};if(r!=="list")return o.checked?{value:o.value}:{value:null};const a=(Array.isArray(i)?i:[]).filter(l=>l!==o.value);return{value:o.checked?[...a,o.value]:a}}if(t.type==="radio")return t.checked?{value:t.value}:void 0;if(r==="list")return;if(r!=="number")return{value:t.value};if(t.value.trim()==="")return s?{value:null}:void 0;if(is(t,e))return{value:e.steps[Number(t.value)]};const n=es(t,e)?q0(t.value):Number(t.value);return n===void 0||Number.isNaN(n)?void 0:{value:n}}function Bu(t,e,i){const s=gt(e),r=Array.isArray(i)?i:[];if(t instanceof HTMLSelectElement&&s==="list")for(const n of t.options)n.selected=r.includes(n.value);else if(t.type==="checkbox"||t.type==="radio"){const n=t;n.checked=s==="boolean"?i===!0:s==="list"?r.includes(n.value):n.value===String(i??"")}else{let n=String(i??"");typeof i=="number"&&is(t,e)?n=String(e.steps.indexOf(i)):typeof i=="number"&&es(t,e)&&(n=Du(i)),t.value!==n&&(t.value=n)}}function J0(t){if(t.hasAttribute("aria-labelledby"))return!0;for(const e of t.labels??[]){const i=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let s=i.nextNode();s;s=i.nextNode())if(!t.contains(s)&&s.nodeValue?.trim())return!0}return!1}var Z0=new Set([Object,Array,"object","array"]),Y0=class extends bu{#t;#e;#i={values:{},disabled:{}};#n="";#a=new Map;#s=new WeakMap;#r=null;#o=new Map;#v=!1;constructor(t,e={}){super(t,e),this.#t=e,this.#e=new z0(t,F0,e.messages)}get declarations(){return this.#t.declarations??this.host.constructor.settings??{}}get language(){return this.#e.language}get(t){const e=this.declarations[t];if(!e)return;const i=this.host.getAttribute(qe(t,e)),s=this.#a.get(t);if(s&&s.text===i)return s.value;const r=$u(e,i);return this.#a.set(t,{text:i,value:r}),r}set(t,e){const i=this.declarations[t];if(!i)return!1;const s=Qi(e)?{value:Ft(i)}:Yi(i,e);if(!s)return!1;if(Ke(s.value,this.get(t)))return!0;const r=qe(t,i),n=ku(i,s.value),{rendered:o}=this.#t;return xu(this.host,()=>(n===null?this.host.removeAttribute(r):this.host.setAttribute(r,n),o?.())),!0}disabledOf(t){const e=this.declarations[t]?.disabled;return e?.(this.host)||!1}labelOf(t,e){const i=this.declarations[t];if(e===void 0)return Je(this.#l(i?.label),this.language)??t;const s=i?Ge(i).find(r=>r.value===e):void 0;return Je(this.#l(s?.label),this.language)??e}#l(t){return typeof t=="function"?t(this.host):t}#f(t){return t.some(Ji)?t.map(({label:e,description:i,children:s,...r})=>({...r,...e===void 0?{}:{label:this.#l(e)},...i===void 0?{}:{description:this.#l(i)},...s?{children:this.#f(s)}:{}})):t}#c(t){const e=V0.filter(s=>typeof t[s]=="function").map(s=>[s,this.#l(t[s])]),i=t.options?.some(Ji)?[["options",this.#f(t.options)]]:[];return Object.fromEntries([...e,...i])}editorOptions(){const t=this.#t.negativeBooleans==="property",e=Object.entries(this.declarations).map(([i,s])=>{const{default:r,disabled:n,...o}=s,a=this.disabledOf(i),l=qe(i,s),c=Zi(s)?t?{attribute:!1}:{attribute:l,inverted:!0}:{attribute:l},f=a?a===!0?{disabled:!0}:{disabled:!0,disabledReason:a}:{};return[i,{...o,...this.#c(s),...c,...f}]});return Object.fromEntries(e)}defineProperties(t=this.host){for(const e of Object.keys(this.declarations))Object.defineProperty(t,e,{get:()=>this.get(e),set:i=>void this.set(e,i),configurable:!0,enumerable:!0})}getSnapshot(){return this.#i}onConnect(){this.#x();const t=new MutationObserver(()=>this.#g());t.observe(this.host,{attributes:!0}),this.cleanup(()=>t.disconnect()),this.cleanup(yu(this.host,()=>this.#g())),this.cleanup(this.#e.follow(()=>this.#g())),this.listen(this.root,"input",e=>this.#y(e,!1)),this.listen(this.root,"change",e=>this.#y(e,!0)),this.listen(this.root,"focusout",e=>{this.#r&&e.target===this.#r.control&&this.#A(this.#r.control)}),this.cleanup(()=>{this.#_();for(const e of this.#o.values())e.remove();this.#o.clear(),this.#a.clear(),this.#v=!1}),this.#n=this.#d(),this.#g()}onRefresh(){this.#g()}#x(){const{host:t}=this,e=t.constructor,i=t.optionGroups??e.optionGroups??{};for(const[s,r]of Object.entries(this.declarations)){const n=Object.getOwnPropertyDescriptor(t,s);n&&"value"in n&&Tt(e,`setting-shadowed:${s}`,`<${t.localName}>: a class field named "${s}" shadows the setting of that name. Remove the field; the setting provides the property.`),Z0.has(r.type)&&Tt(e,`setting-type:${s}`,`<${t.localName}>: the setting "${s}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),r.group!==void 0&&!Object.hasOwn(i,r.group)&&Tt(e,`setting-group:${r.group}`,`<${t.localName}>: the setting "${s}" names the group "${r.group}", which is not declared in static optionGroups.`)}}#d(){const t=Object.entries(this.declarations);return JSON.stringify([this.language,t.map(([e])=>this.disabledOf(e)),t.map(([,e])=>this.#c(e))])}#g(){const t=Object.keys(this.declarations),e=Object.fromEntries(t.map(l=>[l,this.get(l)])),i=Object.fromEntries(t.map(l=>[l,this.disabledOf(l)]).filter(([,l])=>l)),s=this.#i,r=!t.every(l=>l in s.values&&Ke(e[l],s.values[l]))||JSON.stringify(i)!==JSON.stringify(s.disabled);r&&(this.#i={values:e,disabled:i});const n=this.#d();n!==this.#n&&(this.#n=n,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:o}=this;for(const l of o.querySelectorAll("[data-ww-setting-label]"))this.#b(l);const a=[...o.querySelectorAll("[data-ww-setting]")].filter(ts);for(const l of a)this.#p(l,!1);this.#h(a),r&&this.notify()}#h(t){this.#v||!t.some(e=>e.closest("[data-ww-can]"))||(this.#v=!0,!Ki(this.host)&&Tt(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#u(t,e,i){const s=this.#s.get(t)?.get(e),r=t.getAttribute(e);if(r!==null&&r!==s)return;if(i===null){r!==null&&t.removeAttribute(e),this.#s.get(t)?.delete(e);return}ve(t,e,i),(this.#s.get(t)??this.#s.set(t,new Map).get(t)).set(e,i)}#b(t){const[e,i]=t.dataset.wwSettingLabel.split("=",2);if(!this.declarations[e])return;const s=this.#s.get(t)?.get("text");if(t.childNodes.length&&t.textContent!==s)return;const r=this.labelOf(e,i);t.textContent!==r&&(t.textContent=r),(this.#s.get(t)??this.#s.set(t,new Map).get(t)).set("text",r)}#p(t,e){const i=t.dataset.wwSetting,s=this.declarations[i];if(!s){Tt(this.host.constructor,`setting-unknown:${i}`,`<${this.host.localName}>: data-ww-setting="${i}" names no declared setting.`);return}const r=gt(s);this.#C(t,s,r),t instanceof HTMLSelectElement&&this.#w(t,s),t.type==="color"&&this.#m(t,i,s),!e&&G0.test(t.type)&&this.root.activeElement===t||(Bu(t,s,this.get(i)),t.setCustomValidity(""));const o=this.disabledOf(i);t.disabled!==!!o&&(t.disabled=!!o);const a=o&&o!==!0?Je(o,this.language)??null:null;this.#u(t,"aria-description",a),this.#u(t,"title",a);const l=J0(t)?null:K0(t,r)?this.labelOf(i,t.value):this.labelOf(i);this.#u(t,"aria-label",l)}#C(t,e,i){if(i==="number"&&(t.type==="number"||t.type==="range")){const{steps:s}=e,r=is(t,e),n=r?{min:0,max:s.length-1,step:1}:{min:e.min,max:e.max,step:e.step};for(const[l,c]of Object.entries(n))c!==void 0&&ve(t,l,String(c));if(n.step===void 0&&this.#u(t,"step","any"),t.type!=="range")return;const o=this.get(t.dataset.wwSetting),a=typeof o!="number"?null:e.control==="duration"?Du(o):e.unit?`${o} ${e.unit}`:r?String(o):null;this.#u(t,"aria-valuetext",a)}else if(i==="string"&&Su.test(t.type)){const{pattern:s,minlength:r,maxlength:n}=e;s!==void 0&&t.localName==="input"&&ve(t,"pattern",s),r!==void 0&&ve(t,"minlength",String(r)),n!==void 0&&ve(t,"maxlength",String(n))}}#w(t,e){if([...t.children].some(u=>!u.hasAttribute("data-ww-choice")))return;const{language:i}=this,s=u=>Je(u.label,i)??u.value??"",r=e.unit?` ${e.unit}`:"",n=gt(e)==="number"?(e.steps??[]).map(u=>({value:String(u),label:`${u}${r}`})):this.#f(e.options??[]),o=u=>u.children?u.children.flatMap(o):u.value===void 0?[]:[u],a=JSON.stringify([i,n]);if(this.#s.get(t)?.get("choices")===a&&t.options.length===n.flatMap(o).length)return;const l=t.ownerDocument,c=u=>{const h=l.createElement("option");return h.setAttribute("data-ww-choice",""),h.value=u.value,h.textContent=s(u),h};t.replaceChildren(...n.flatMap(u=>{if(!u.children)return u.value===void 0?[]:[c(u)];const h=l.createElement("optgroup");return h.setAttribute("data-ww-choice",""),h.label=s(u),h.append(...o(u).map(c)),[h]})),(this.#s.get(t)??this.#s.set(t,new Map).get(t)).set("choices",a)}#m(t,e,i){const s=i.swatches??[],r=`ww-swatches-${e}`,n=t.getAttribute("list");if(n!==null&&n!==this.#s.get(t)?.get("list"))return;let o=this.#o.get(e);if(!s.length){o?.remove(),this.#o.delete(e),this.#u(t,"list",null);return}o||(o=t.ownerDocument.createElement("datalist"),o.id=r,o.setAttribute("data-ww-swatches",""),this.#o.set(e,o)),[...o.options].map(a=>a.value).join()!==s.join()&&o.replaceChildren(...s.map(a=>{const l=t.ownerDocument.createElement("option");return l.value=a,l})),o.parentNode!==this.root&&this.root.append(o),this.#u(t,"list",r)}#y(t,e){const i=t.target.closest?.("[data-ww-setting]");if(!ts(i))return;const s=i.dataset.wwSetting,r=this.declarations[s];if(!r)return;const n=i.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(s)||n&&!N0(this.host,n)){this.#r?.control===i&&this.#_(),Bu(i,r,this.get(s));return}const o=X0(i,r,this.get(s),e);if(o){this.#E(i);const a=this.set(s,o.value);i.setCustomValidity(a?"":this.#e.current.invalid)}else gt(r)==="number"&&i.value.trim()!==""&&es(i,r)&&i.setCustomValidity(this.#e.current.invalidDuration);e&&this.#A(i)}#E(t){if(this.#r&&this.#r.control!==t&&this.#_(),!this.#r){let e;xu(this.host,()=>new Promise(i=>e=i)),this.#r={control:t,close:e,timer:void 0}}clearTimeout(this.#r.timer),this.#r.timer=setTimeout(()=>this.#_(),this.#t.entryTimeout??5e3)}#A(t){this.#_();const e=t.dataset.wwSetting;for(const i of this.root.querySelectorAll("[data-ww-setting]"))ts(i)&&i.dataset.wwSetting===e&&this.#p(i,!0)}#_(){const t=this.#r;if(!t)return;this.#r=null,clearTimeout(t.timer);const e=this.connected?this.#t.rendered?.():void 0;e?e.then(t.close,t.close):t.close()}},ss=new WeakMap,Ou=new WeakSet;function Q0(t,e,i){const s={attribute:qe(e,i),reflect:!0,noAccessor:!0,converter:{fromAttribute:r=>$u(i,r),toAttribute:r=>ku(i,r)}};t.createProperty(e,s),Object.defineProperty(t.prototype,e,{get(){const r=ss.get(this);return r&&e in r?r[e]:Ft(i)},set(r){const n=this[e],o=Xe(i,r,n);if(Ke(o,n))return;const a=ss.get(this)??ss.set(this,{}).get(this);a[e]=o,this.requestUpdate(e,n)},configurable:!0,enumerable:!0})}function tf(t,e,i={}){class s extends t{static settings=e;static finalize(){if(!Ou.has(this)){Ou.add(this);const n=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[o,a]of Object.entries(n??{}))Q0(this,o,a)}t.finalize.call(this)}settingsCore=new Y0(this,{...i,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...n){super(...n);const o=this.constructor;for(const l of Object.keys(o.settings??{}))this.requestUpdate(l,void 0,{...o.getPropertyOptions(l),reflect:!1});const a=this.settingsCore;this.addController({hostConnected:()=>a.connect(),hostDisconnected:()=>a.disconnect(),hostUpdated:()=>a.refresh()})}get options(){return{...Ne(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return s}var ef=M`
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
`,rs=new Set,Qt=new Map,mt,ns="ltr",os="en",Pu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Pu){const t=new MutationObserver(Tu);ns=document.documentElement.dir||"ltr",os=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function zu(...t){t.map(e=>{const i=e.$code.toLowerCase();Qt.has(i)?Qt.set(i,Object.assign(Object.assign({},Qt.get(i)),e)):Qt.set(i,e),mt||(mt=e)}),Tu()}function Tu(){Pu&&(ns=document.documentElement.dir||"ltr",os=document.documentElement.lang||navigator.language),[...rs.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var sf=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){rs.add(this.host)}hostDisconnected(){rs.delete(this.host)}dir(){return`${this.host.dir||ns}`.toLowerCase()}lang(){const t=`${this.host.lang||os}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return mt?mt.$code.toLowerCase():"en"}}getTranslationData(t){var e,i;let s;try{s=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const r=s.language.toLowerCase(),n=(i=(e=s.region)===null||e===void 0?void 0:e.toLowerCase())!==null&&i!==void 0?i:"",o=Qt.get(`${r}-${n}`),a=Qt.get(r);return{locale:s,language:r,region:n,primary:o,secondary:a}}exists(t,e){var i;const{primary:s,secondary:r}=this.getTranslationData((i=e.lang)!==null&&i!==void 0?i:this.lang());return e=Object.assign({includeFallback:!1},e),!!(s&&s[t]||r&&r[t]||e.includeFallback&&mt&&mt[t])}term(t,...e){const{primary:i,secondary:s}=this.getTranslationData(this.lang());let r;if(i&&i[t])r=i[t];else if(s&&s[t])r=s[t];else if(mt&&mt[t])r=mt[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...e):r}date(t,e){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),e).format(t)}number(t,e){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),e).format(t)}relativeTime(t,e,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(t,e)}},Fu={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};zu(Fu);var rf=Fu,jt=class extends sf{};zu(rf);var lt=M`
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
`,ju=Object.defineProperty,nf=Object.defineProperties,of=Object.getOwnPropertyDescriptor,af=Object.getOwnPropertyDescriptors,Lu=Object.getOwnPropertySymbols,lf=Object.prototype.hasOwnProperty,uf=Object.prototype.propertyIsEnumerable,Nu=t=>{throw TypeError(t)},Ru=(t,e,i)=>e in t?ju(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Lt=(t,e)=>{for(var i in e||(e={}))lf.call(e,i)&&Ru(t,i,e[i]);if(Lu)for(var i of Lu(e))uf.call(e,i)&&Ru(t,i,e[i]);return t},Ze=(t,e)=>nf(t,af(e)),p=(t,e,i,s)=>{for(var r=s>1?void 0:s?of(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(s?o(e,i,r):o(r))||r);return s&&r&&ju(e,i,r),r},Mu=(t,e,i)=>e.has(t)||Nu("Cannot "+i),cf=(t,e,i)=>(Mu(t,e,"read from private field"),i?i.call(t):e.get(t)),df=(t,e,i)=>e.has(t)?Nu("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),hf=(t,e,i,s)=>(Mu(t,e,"write to private field"),s?s.call(t,i):e.set(t,i),i),pf=t=>(e,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ff={attribute:!0,type:String,converter:Ht,reflect:!1,hasChanged:wi},gf=(t=ff,e,i)=>{const{kind:s,metadata:r}=i;let n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),s==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),s==="accessor"){const{name:o}=i;return{set(a){const l=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,l,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(s==="setter"){const{name:o}=i;return function(a){const l=this[o];e.call(this,a),this.requestUpdate(o,l,t,!0,a)}}throw Error("Unsupported decorator location: "+s)};function m(t){return(e,i)=>typeof i=="object"?gf(t,e,i):((s,r,n)=>{const o=r.hasOwnProperty(n);return r.constructor.createProperty(n,s),o?Object.getOwnPropertyDescriptor(r,n):void 0})(t,e,i)}function F(t){return m({...t,state:!0,attribute:!1})}var Iu=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,i),i);function Z(t,e){return(i,s,r)=>{const n=o=>o.renderRoot?.querySelector(t)??null;if(e){const{get:o,set:a}=typeof s=="object"?i:r??(()=>{const l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return Iu(i,s,{get(){let l=o.call(this);return l===void 0&&(l=n(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Iu(i,s,{get(){return n(this)}})}}var Ye,q=class extends Pt{constructor(){super(),df(this,Ye,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){const i=new CustomEvent(t,Lt({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(i),i}static define(t,e=this,i={}){const s=customElements.get(t);if(!s){try{customElements.define(t,e,i)}catch{customElements.define(t,class extends e{},i)}return}let r=" (unknown version)",n=r;"version"in e&&e.version&&(r=" v"+e.version),"version"in s&&s.version&&(n=" v"+s.version),!(r&&n&&r===n)&&console.warn(`Attempted to register <${t}>${r}, but <${t}>${n} has already been registered.`)}attributeChangedCallback(t,e,i){cf(this,Ye)||(this.constructor.elementProperties.forEach((s,r)=>{s.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),hf(this,Ye,!0)),super.attributeChangedCallback(t,e,i)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,i)=>{t.has(i)&&this[i]==null&&(this[i]=e)})}};Ye=new WeakMap,q.version="2.20.1",q.dependencies={},p([m()],q.prototype,"dir",2),p([m()],q.prototype,"lang",2);var as=class extends q{constructor(){super(...arguments),this.localize=new jt(this)}render(){return y`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};as.styles=[lt,ef];var be=new WeakMap,ye=new WeakMap,we=new WeakMap,ls=new WeakSet,Qe=new WeakMap,us=class{constructor(t,e){this.handleFormData=i=>{const s=this.options.disabled(this.host),r=this.options.name(this.host),n=this.options.value(this.host),o=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!s&&!o&&typeof r=="string"&&r.length>0&&typeof n<"u"&&(Array.isArray(n)?n.forEach(a=>{i.formData.append(r,a.toString())}):i.formData.append(r,n.toString()))},this.handleFormSubmit=i=>{var s;const r=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&((s=be.get(this.form))==null||s.forEach(o=>{this.setUserInteracted(o,!0)})),this.form&&!this.form.noValidate&&!r&&!n(this.host)&&(i.preventDefault(),i.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Qe.set(this.host,[])},this.handleInteraction=i=>{const s=Qe.get(this.host);s.includes(i.type)||s.push(i.type),s.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const s of i)if(typeof s.checkValidity=="function"&&!s.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const s of i)if(typeof s.reportValidity=="function"&&!s.reportValidity())return!1}return!0},(this.host=t).addController(this),this.options=Lt({form:i=>{const s=i.form;if(s){const n=i.getRootNode().querySelector(`#${s}`);if(n)return n}return i.closest("form")},name:i=>i.name,value:i=>i.value,defaultValue:i=>i.defaultValue,disabled:i=>{var s;return(s=i.disabled)!=null?s:!1},reportValidity:i=>typeof i.reportValidity=="function"?i.reportValidity():!0,checkValidity:i=>typeof i.checkValidity=="function"?i.checkValidity():!0,setValue:(i,s)=>i.value=s,assumeInteractionOn:["sl-input"]},e)}hostConnected(){const t=this.options.form(this.host);t&&this.attachForm(t),Qe.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Qe.delete(this.host),this.options.assumeInteractionOn.forEach(t=>{this.host.removeEventListener(t,this.handleInteraction)})}hostUpdated(){const t=this.options.form(this.host);t||this.detachForm(),t&&this.form!==t&&(this.detachForm(),this.attachForm(t)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(t){t?(this.form=t,be.has(this.form)?be.get(this.form).add(this.host):be.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),ye.has(this.form)||(ye.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),we.has(this.form)||(we.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const t=be.get(this.form);t&&(t.delete(this.host),t.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),ye.has(this.form)&&(this.form.reportValidity=ye.get(this.form),ye.delete(this.form)),we.has(this.form)&&(this.form.checkValidity=we.get(this.form),we.delete(this.form)),this.form=void 0))}setUserInteracted(t,e){e?ls.add(t):ls.delete(t),t.requestUpdate()}doAction(t,e){if(this.form){const i=document.createElement("button");i.type=t,i.style.position="absolute",i.style.width="0",i.style.height="0",i.style.clipPath="inset(50%)",i.style.overflow="hidden",i.style.whiteSpace="nowrap",e&&(i.name=e.name,i.value=e.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(s=>{e.hasAttribute(s)&&i.setAttribute(s,e.getAttribute(s))})),this.form.append(i),i.click(),i.remove()}}getForm(){var t;return(t=this.form)!=null?t:null}reset(t){this.doAction("reset",t)}submit(t){this.doAction("submit",t)}setValidity(t){const e=this.host,i=!!ls.has(e),s=!!e.required;e.toggleAttribute("data-required",s),e.toggleAttribute("data-optional",!s),e.toggleAttribute("data-invalid",!t),e.toggleAttribute("data-valid",t),e.toggleAttribute("data-user-invalid",!t&&i),e.toggleAttribute("data-user-valid",t&&i)}updateValidity(){const t=this.host;this.setValidity(t.validity.valid)}emitInvalidEvent(t){const e=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||e.preventDefault(),this.host.dispatchEvent(e)||t?.preventDefault()}},cs=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),tm=Object.freeze(Ze(Lt({},cs),{valid:!1,valueMissing:!0})),em=Object.freeze(Ze(Lt({},cs),{valid:!1,customError:!0})),mf=M`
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
`,ds=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=i=>{const s=i.target;(this.slotNames.includes("[default]")&&!s.name||s.name&&this.slotNames.includes(s.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},hs="";function Vu(t){hs=t}function vf(t=""){if(!hs){const e=[...document.getElementsByTagName("script")],i=e.find(s=>s.hasAttribute("data-shoelace"));if(i)Vu(i.getAttribute("data-shoelace"));else{const s=e.find(n=>/shoelace(\.min)?\.js($|\?)/.test(n.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(n.src));let r="";s&&(r=s.getAttribute("src")),Vu(r.split("/").slice(0,-1).join("/"))}}return hs.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var bf={name:"default",resolver:t=>vf(`assets/icons/${t}.svg`)},yf=bf,Uu={caret:`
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
  `},wf={name:"system",resolver:t=>t in Uu?`data:image/svg+xml,${encodeURIComponent(Uu[t])}`:""},_f=wf,xf=[yf,_f],ps=[];function Cf(t){ps.push(t)}function Ef(t){ps=ps.filter(e=>e!==t)}function Wu(t){return xf.find(e=>e.name===t)}var Af=M`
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
`;function Q(t,e){const i=Lt({waitUntilFirstUpdate:!1},e);return(s,r)=>{const{update:n}=s,o=Array.isArray(t)?t:[t];s.update=function(a){o.forEach(l=>{const c=l;if(a.has(c)){const f=a.get(c),u=this[c];f!==u&&(!i.waitUntilFirstUpdate||this.hasUpdated)&&this[r](f,u)}}),n.call(this,a)}}}var _e=Symbol(),ti=Symbol(),fs,gs=new Map,G=class extends q{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var i;let s;if(e?.spriteSheet)return this.svg=y`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(s=await fetch(t,{mode:"cors"}),!s.ok)return s.status===410?_e:ti}catch{return ti}try{const r=document.createElement("div");r.innerHTML=await s.text();const n=r.firstElementChild;if(((i=n?.tagName)==null?void 0:i.toLowerCase())!=="svg")return _e;fs||(fs=new DOMParser);const a=fs.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return a?(a.part.add("svg"),document.adoptNode(a)):_e}catch{return _e}}connectedCallback(){super.connectedCallback(),Cf(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Ef(this)}getIconSource(){const t=Wu(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;const{url:e,fromLibrary:i}=this.getIconSource(),s=i?Wu(this.library):void 0;if(!e){this.svg=null;return}let r=gs.get(e);if(r||(r=this.resolveIcon(e,s),gs.set(e,r)),!this.initialRender)return;const n=await r;if(n===ti&&gs.delete(e),e===this.getIconSource().url){if(Sp(n)){if(this.svg=n,s){await this.updateComplete;const o=this.shadowRoot.querySelector("[part='svg']");typeof s.mutator=="function"&&o&&s.mutator(o)}return}switch(n){case ti:case _e:this.svg=null,this.emit("sl-error");break;default:this.svg=n.cloneNode(!0),(t=s?.mutator)==null||t.call(s,this.svg),this.emit("sl-load")}}}render(){return this.svg}};G.styles=[lt,Af],p([F()],G.prototype,"svg",2),p([m({reflect:!0})],G.prototype,"name",2),p([m()],G.prototype,"src",2),p([m()],G.prototype,"label",2),p([m({reflect:!0})],G.prototype,"library",2),p([Q("label")],G.prototype,"handleLabelChange",1),p([Q(["name","src","library"])],G.prototype,"setIcon",1);var ut=pe(class extends fe{constructor(t){if(super(t),t.type!==at.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in e)e[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(e)}const i=t.element.classList;for(const s of this.st)s in e||(i.remove(s),this.st.delete(s));for(const s in e){const r=!!e[s];r===this.st.has(s)||this.nt?.has(s)||(r?(i.add(s),this.st.add(s)):(i.remove(s),this.st.delete(s)))}return J}}),Hu=Symbol.for(""),$f=t=>{if(t?.r===Hu)return t?._$litStatic$},ei=(t,...e)=>({_$litStatic$:e.reduce((i,s,r)=>i+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(s)+t[r+1],t[0]),r:Hu}),qu=new Map,ms=t=>(e,...i)=>{const s=i.length;let r,n;const o=[],a=[];let l,c=0,f=!1;for(;c<s;){for(l=e[c];c<s&&(n=i[c],(r=$f(n))!==void 0);)l+=r+e[++c],f=!0;c!==s&&a.push(n),o.push(l),c++}if(c===s&&o.push(e[s]),f){const u=o.join("$$lit$$");(e=qu.get(u))===void 0&&(o.raw=o,qu.set(u,e=o)),i=a}return t(e,...i)},ii=ms(y),im=ms(rl),sm=ms(ip),S=t=>t??C,B=class extends q{constructor(){super(...arguments),this.formControlController=new us(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new ds(this,"[default]","prefix","suffix"),this.localize=new jt(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:cs}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(t){this.isButton()&&(this.button.setCustomValidity(t),this.formControlController.updateValidity())}render(){const t=this.isLink(),e=t?ei`a`:ei`button`;return ii`
      <${e}
        part="base"
        class=${ut({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${S(t?void 0:this.disabled)}
        type=${S(t?void 0:this.type)}
        title=${this.title}
        name=${S(t?void 0:this.name)}
        value=${S(t?void 0:this.value)}
        href=${S(t&&!this.disabled?this.href:void 0)}
        target=${S(t?this.target:void 0)}
        download=${S(t?this.download:void 0)}
        rel=${S(t?this.rel:void 0)}
        role=${S(t?void 0:"button")}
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
        ${this.caret?ii` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?ii`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${e}>
    `}};B.styles=[lt,mf],B.dependencies={"sl-icon":G,"sl-spinner":as},p([Z(".button")],B.prototype,"button",2),p([F()],B.prototype,"hasFocus",2),p([F()],B.prototype,"invalid",2),p([m()],B.prototype,"title",2),p([m({reflect:!0})],B.prototype,"variant",2),p([m({reflect:!0})],B.prototype,"size",2),p([m({type:Boolean,reflect:!0})],B.prototype,"caret",2),p([m({type:Boolean,reflect:!0})],B.prototype,"disabled",2),p([m({type:Boolean,reflect:!0})],B.prototype,"loading",2),p([m({type:Boolean,reflect:!0})],B.prototype,"outline",2),p([m({type:Boolean,reflect:!0})],B.prototype,"pill",2),p([m({type:Boolean,reflect:!0})],B.prototype,"circle",2),p([m()],B.prototype,"type",2),p([m()],B.prototype,"name",2),p([m()],B.prototype,"value",2),p([m()],B.prototype,"href",2),p([m()],B.prototype,"target",2),p([m()],B.prototype,"rel",2),p([m()],B.prototype,"download",2),p([m()],B.prototype,"form",2),p([m({attribute:"formaction"})],B.prototype,"formAction",2),p([m({attribute:"formenctype"})],B.prototype,"formEnctype",2),p([m({attribute:"formmethod"})],B.prototype,"formMethod",2),p([m({attribute:"formnovalidate",type:Boolean})],B.prototype,"formNoValidate",2),p([m({attribute:"formtarget"})],B.prototype,"formTarget",2),p([Q("disabled",{waitUntilFirstUpdate:!0})],B.prototype,"handleDisabledChange",1);var kf=M`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,xe=class extends q{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(t){const e=Ce(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(t){const e=Ce(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(t){const e=Ce(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(t){const e=Ce(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const t=[...this.defaultSlot.assignedElements({flatten:!0})];t.forEach(e=>{const i=t.indexOf(e),s=Ce(e);s&&(s.toggleAttribute("data-sl-button-group__button",!0),s.toggleAttribute("data-sl-button-group__button--first",i===0),s.toggleAttribute("data-sl-button-group__button--inner",i>0&&i<t.length-1),s.toggleAttribute("data-sl-button-group__button--last",i===t.length-1),s.toggleAttribute("data-sl-button-group__button--radio",s.tagName.toLowerCase()==="sl-radio-button"))})}render(){return y`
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
    `}};xe.styles=[lt,kf],p([Z("slot")],xe.prototype,"defaultSlot",2),p([F()],xe.prototype,"disableRole",2),p([m()],xe.prototype,"label",2);function Ce(t){var e;const i="sl-button, sl-radio-button";return(e=t.closest(i))!=null?e:t.querySelector(i)}var Df=M`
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
`,Sf=(t="value")=>(e,i)=>{const s=e.constructor,r=s.prototype.attributeChangedCallback;s.prototype.attributeChangedCallback=function(n,o,a){var l;const c=s.getPropertyOptions(t),f=typeof c.attribute=="string"?c.attribute:t;if(n===f){const u=c.converter||Ht,d=(typeof u=="function"?u:(l=u?.fromAttribute)!=null?l:Ht.fromAttribute)(a,c.type);this[t]!==d&&(this[i]=d)}r.call(this,n,o,a)}},Gu=M`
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
`,k=class extends q{constructor(){super(...arguments),this.formControlController=new us(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new ds(this,"help-text","label"),this.localize=new jt(this),this.hasFocus=!1,this.title="",this.__numberInput=Object.assign(document.createElement("input"),{type:"number"}),this.__dateInput=Object.assign(document.createElement("input"),{type:"date"}),this.type="text",this.name="",this.value="",this.defaultValue="",this.size="medium",this.filled=!1,this.pill=!1,this.label="",this.helpText="",this.clearable=!1,this.disabled=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form="",this.required=!1,this.spellcheck=!0}get valueAsDate(){var t;return this.__dateInput.type=this.type,this.__dateInput.value=this.value,((t=this.input)==null?void 0:t.valueAsDate)||this.__dateInput.valueAsDate}set valueAsDate(t){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=t,this.value=this.__dateInput.value}get valueAsNumber(){var t;return this.__numberInput.value=this.value,((t=this.input)==null?void 0:t.valueAsNumber)||this.__numberInput.valueAsNumber}set valueAsNumber(t){this.__numberInput.valueAsNumber=t,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.emit("sl-change")}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit("sl-input")}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}handleKeyDown(t){const e=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!e&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,i="none"){this.input.setSelectionRange(t,e,i)}setRangeText(t,e,i,s="preserve"){const r=e??this.input.selectionStart,n=i??this.input.selectionEnd;this.input.setRangeText(t,r,n,s),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){const t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,s=this.helpText?!0:!!e,n=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value=="number"||this.value.length>0);return y`
      <div
        part="form-control"
        class=${ut({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":s})}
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
              name=${S(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${S(this.placeholder)}
              minlength=${S(this.minlength)}
              maxlength=${S(this.maxlength)}
              min=${S(this.min)}
              max=${S(this.max)}
              step=${S(this.step)}
              .value=${Vi(this.value)}
              autocapitalize=${S(this.autocapitalize)}
              autocomplete=${S(this.autocomplete)}
              autocorrect=${S(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${S(this.pattern)}
              enterkeyhint=${S(this.enterkeyhint)}
              inputmode=${S(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @invalid=${this.handleInvalid}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${n?y`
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
            ${this.passwordToggle&&!this.disabled?y`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?"hidePassword":"showPassword")}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?y`
                          <slot name="show-password-icon">
                            <sl-icon name="eye-slash" library="system"></sl-icon>
                          </slot>
                        `:y`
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
          aria-hidden=${s?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};k.styles=[lt,Gu,Df],k.dependencies={"sl-icon":G},p([Z(".input__control")],k.prototype,"input",2),p([F()],k.prototype,"hasFocus",2),p([m()],k.prototype,"title",2),p([m({reflect:!0})],k.prototype,"type",2),p([m()],k.prototype,"name",2),p([m()],k.prototype,"value",2),p([Sf()],k.prototype,"defaultValue",2),p([m({reflect:!0})],k.prototype,"size",2),p([m({type:Boolean,reflect:!0})],k.prototype,"filled",2),p([m({type:Boolean,reflect:!0})],k.prototype,"pill",2),p([m()],k.prototype,"label",2),p([m({attribute:"help-text"})],k.prototype,"helpText",2),p([m({type:Boolean})],k.prototype,"clearable",2),p([m({type:Boolean,reflect:!0})],k.prototype,"disabled",2),p([m()],k.prototype,"placeholder",2),p([m({type:Boolean,reflect:!0})],k.prototype,"readonly",2),p([m({attribute:"password-toggle",type:Boolean})],k.prototype,"passwordToggle",2),p([m({attribute:"password-visible",type:Boolean})],k.prototype,"passwordVisible",2),p([m({attribute:"no-spin-buttons",type:Boolean})],k.prototype,"noSpinButtons",2),p([m({reflect:!0})],k.prototype,"form",2),p([m({type:Boolean,reflect:!0})],k.prototype,"required",2),p([m()],k.prototype,"pattern",2),p([m({type:Number})],k.prototype,"minlength",2),p([m({type:Number})],k.prototype,"maxlength",2),p([m()],k.prototype,"min",2),p([m()],k.prototype,"max",2),p([m()],k.prototype,"step",2),p([m()],k.prototype,"autocapitalize",2),p([m()],k.prototype,"autocorrect",2),p([m()],k.prototype,"autocomplete",2),p([m({type:Boolean})],k.prototype,"autofocus",2),p([m()],k.prototype,"enterkeyhint",2),p([m({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],k.prototype,"spellcheck",2),p([m()],k.prototype,"inputmode",2),p([Q("disabled",{waitUntilFirstUpdate:!0})],k.prototype,"handleDisabledChange",1),p([Q("step",{waitUntilFirstUpdate:!0})],k.prototype,"handleStepChange",1),p([Q("value",{waitUntilFirstUpdate:!0})],k.prototype,"handleValueChange",1);var Bf=M`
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
`,Of=M`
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
`,Y=class extends q{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(t){this.disabled&&(t.preventDefault(),t.stopPropagation())}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=!!this.href,e=t?ei`a`:ei`button`;return ii`
      <${e}
        part="base"
        class=${ut({"icon-button":!0,"icon-button--disabled":!t&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${S(t?void 0:this.disabled)}
        type=${S(t?void 0:"button")}
        href=${S(t?this.href:void 0)}
        target=${S(t?this.target:void 0)}
        download=${S(t?this.download:void 0)}
        rel=${S(t&&this.target?"noreferrer noopener":void 0)}
        role=${S(t?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        aria-label="${this.label}"
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <sl-icon
          class="icon-button__icon"
          name=${S(this.name)}
          library=${S(this.library)}
          src=${S(this.src)}
          aria-hidden="true"
        ></sl-icon>
      </${e}>
    `}};Y.styles=[lt,Of],Y.dependencies={"sl-icon":G},p([Z(".icon-button")],Y.prototype,"button",2),p([F()],Y.prototype,"hasFocus",2),p([m()],Y.prototype,"name",2),p([m()],Y.prototype,"library",2),p([m()],Y.prototype,"src",2),p([m()],Y.prototype,"href",2),p([m()],Y.prototype,"target",2),p([m()],Y.prototype,"download",2),p([m()],Y.prototype,"label",2),p([m({type:Boolean,reflect:!0})],Y.prototype,"disabled",2);var Ct=class extends q{constructor(){super(...arguments),this.localize=new jt(this),this.variant="neutral",this.size="medium",this.pill=!1,this.removable=!1}handleRemoveClick(){this.emit("sl-remove")}render(){return y`
      <span
        part="base"
        class=${ut({tag:!0,"tag--primary":this.variant==="primary","tag--success":this.variant==="success","tag--neutral":this.variant==="neutral","tag--warning":this.variant==="warning","tag--danger":this.variant==="danger","tag--text":this.variant==="text","tag--small":this.size==="small","tag--medium":this.size==="medium","tag--large":this.size==="large","tag--pill":this.pill,"tag--removable":this.removable})}
      >
        <slot part="content" class="tag__content"></slot>

        ${this.removable?y`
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
    `}};Ct.styles=[lt,Bf],Ct.dependencies={"sl-icon-button":Y},p([m({reflect:!0})],Ct.prototype,"variant",2),p([m({reflect:!0})],Ct.prototype,"size",2),p([m({type:Boolean,reflect:!0})],Ct.prototype,"pill",2),p([m({type:Boolean})],Ct.prototype,"removable",2);var Pf=M`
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
`;function zf(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function Tf(t,e,i="vertical",s="smooth"){const r=zf(t,e),n=r.top+e.scrollTop,o=r.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,f=e.scrollTop+e.offsetHeight;(i==="horizontal"||i==="both")&&(o<a?e.scrollTo({left:o,behavior:s}):o+t.clientWidth>l&&e.scrollTo({left:o-e.offsetWidth+t.clientWidth,behavior:s})),(i==="vertical"||i==="both")&&(n<c?e.scrollTo({top:n,behavior:s}):n+t.clientHeight>f&&e.scrollTo({top:n-e.offsetHeight+t.clientHeight,behavior:s}))}var Ff=M`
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
`,Et=Math.min,vt=Math.max,si=Math.round,ri=Math.floor,bt=t=>({x:t,y:t}),jf={left:"right",right:"left",bottom:"top",top:"bottom"};function Ku(t,e,i){return vt(t,Et(e,i))}function te(t,e){return typeof t=="function"?t(e):t}function Nt(t){return t.split("-")[0]}function ee(t){return t.split("-")[1]}function Xu(t){return t==="x"?"y":"x"}function vs(t){return t==="y"?"height":"width"}function yt(t){const e=t[0];return e==="t"||e==="b"?"y":"x"}function bs(t){return Xu(yt(t))}function Lf(t,e,i){i===void 0&&(i=!1);const s=ee(t),r=bs(t),n=vs(r);let o=r==="x"?s===(i?"end":"start")?"right":"left":s==="start"?"bottom":"top";return e.reference[n]>e.floating[n]&&(o=ni(o)),[o,ni(o)]}function Nf(t){const e=ni(t);return[ys(t),e,ys(e)]}function ys(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var Ju=["left","right"],Zu=["right","left"],Rf=["top","bottom"],Mf=["bottom","top"];function If(t,e,i){switch(t){case"top":case"bottom":return i?e?Zu:Ju:e?Ju:Zu;case"left":case"right":return e?Rf:Mf;default:return[]}}function Vf(t,e,i,s){const r=ee(t);let n=If(Nt(t),i==="start",s);return r&&(n=n.map(o=>o+"-"+r),e&&(n=n.concat(n.map(ys)))),n}function ni(t){const e=Nt(t);return jf[e]+t.slice(e.length)}function Uf(t){var e,i,s,r;return{top:(e=t.top)!=null?e:0,right:(i=t.right)!=null?i:0,bottom:(s=t.bottom)!=null?s:0,left:(r=t.left)!=null?r:0}}function Yu(t){return typeof t!="number"?Uf(t):{top:t,right:t,bottom:t,left:t}}function oi(t){const{x:e,y:i,width:s,height:r}=t;return{width:s,height:r,top:i,left:e,right:e+s,bottom:i+r,x:e,y:i}}function Qu(t,e,i){let{reference:s,floating:r}=t;const n=yt(e),o=bs(e),a=vs(o),l=Nt(e),c=n==="y",f=s.x+s.width/2-r.width/2,u=s.y+s.height/2-r.height/2,h=s[a]/2-r[a]/2;let d;switch(l){case"top":d={x:f,y:s.y-r.height};break;case"bottom":d={x:f,y:s.y+s.height};break;case"right":d={x:s.x+s.width,y:u};break;case"left":d={x:s.x-r.width,y:u};break;default:d={x:s.x,y:s.y}}const g=ee(e);return g&&(d[o]+=h*(g==="end"?1:-1)*(i&&c?-1:1)),d}async function Wf(t,e){var i;e===void 0&&(e={});const{x:s,y:r,platform:n,rects:o,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:h=!1,padding:d=0}=te(e,t),g=Yu(d),x=a[h?u==="floating"?"reference":"floating":u],_=oi(await n.getClippingRect({element:(i=await(n.isElement==null?void 0:n.isElement(x)))==null||i?x:x.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(a.floating)),boundary:c,rootBoundary:f,strategy:l})),E=u==="floating"?{x:s,y:r,width:o.floating.width,height:o.floating.height}:o.reference,$=await(n.getOffsetParent==null?void 0:n.getOffsetParent(a.floating)),A=await(n.isElement==null?void 0:n.isElement($))&&await(n.getScale==null?void 0:n.getScale($))||{x:1,y:1},P=oi(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:E,offsetParent:$,strategy:l}):E);return{top:(_.top-P.top+g.top)/A.y,bottom:(P.bottom-_.bottom+g.bottom)/A.y,left:(_.left-P.left+g.left)/A.x,right:(P.right-_.right+g.right)/A.x}}var Hf=50,qf=async(t,e,i)=>{const{placement:s="bottom",strategy:r="absolute",middleware:n=[],platform:o}=i,a=o.detectOverflow?o:{...o,detectOverflow:Wf},l=await(o.isRTL==null?void 0:o.isRTL(e));let c=await o.getElementRects({reference:t,floating:e,strategy:r}),{x:f,y:u}=Qu(c,s,l),h=s,d=0;const g={};for(let w=0;w<n.length;w++){const x=n[w];if(!x)continue;const{name:_,fn:E}=x,{x:$,y:A,data:P,reset:j}=await E({x:f,y:u,initialPlacement:s,placement:h,strategy:r,middlewareData:g,rects:c,platform:a,elements:{reference:t,floating:e}});f=$??f,u=A??u,g[_]={...g[_],...P},j&&d<Hf&&(d++,typeof j=="object"&&(j.placement&&(h=j.placement),j.rects&&(c=j.rects===!0?await o.getElementRects({reference:t,floating:e,strategy:r}):j.rects),{x:f,y:u}=Qu(c,h,l)),w=-1)}return{x:f,y:u,placement:h,strategy:r,middlewareData:g}},Gf=t=>({name:"arrow",options:t,async fn(e){const{x:i,y:s,placement:r,rects:n,platform:o,elements:a,middlewareData:l}=e,{element:c,padding:f=0}=te(t,e)||{};if(c==null)return{};const u=Yu(f),h={x:i,y:s},d=bs(r),g=vs(d),w=await o.getDimensions(c),x=d==="y",_=x?"top":"left",E=x?"bottom":"right",$=x?"clientHeight":"clientWidth",A=n.reference[g]+n.reference[d]-h[d]-n.floating[g],P=h[d]-n.reference[d],j=await(o.getOffsetParent==null?void 0:o.getOffsetParent(c));let W=j?j[$]:0;(!W||!await(o.isElement==null?void 0:o.isElement(j)))&&(W=a.floating[$]||n.floating[g]);const et=A/2-P/2,nt=W/2-w[g]/2-1,U=Et(u[_],nt),re=Et(u[E],nt),ne=W-w[g]-re,ot=W/2-w[g]/2+et,it=Ku(U,ot,ne),$t=!l.arrow&&ee(r)!=null&&ot!==it&&n.reference[g]/2-(ot<U?U:re)-w[g]/2<0,ht=$t?ot<U?ot-U:ot-ne:0;return{[d]:h[d]+ht,data:{[d]:it,centerOffset:ot-it-ht,...$t&&{alignmentOffset:ht}},reset:$t}}}),Kf=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var i,s;const{placement:r,middlewareData:n,rects:o,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:h,fallbackStrategy:d="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:w=!0,...x}=te(t,e);if((i=n.arrow)!=null&&i.alignmentOffset)return{};const _=Nt(r),E=yt(a),$=Nt(a)===a,A=await(l.isRTL==null?void 0:l.isRTL(c.floating)),P=h||($||!w?[ni(a)]:Nf(a)),j=g!=="none";!h&&j&&P.push(...Vf(a,w,g,A));const W=[a,...P],et=await l.detectOverflow(e,x),nt=[];let U=((s=n.flip)==null?void 0:s.overflows)||[];if(f&&nt.push(et[_]),u){const it=Lf(r,o,A);nt.push(et[it[0]],et[it[1]])}if(U=[...U,{placement:r,overflows:nt}],!nt.every(it=>it<=0)){var re,ne;const it=(((re=n.flip)==null?void 0:re.index)||0)+1,$t=W[it];if($t&&(!(u==="alignment"?E!==yt($t):!1)||U.every(st=>yt(st.placement)===E?st.overflows[0]>0:!0)))return{data:{index:it,overflows:U},reset:{placement:$t}};let ht=(ne=U.filter(kt=>kt.overflows[0]<=0).sort((kt,st)=>kt.overflows[1]-st.overflows[1])[0])==null?void 0:ne.placement;if(!ht)switch(d){case"bestFit":{var ot;const kt=(ot=U.filter(st=>{if(j){const _t=yt(st.placement);return _t===E||_t==="y"}return!0}).map(st=>[st.placement,st.overflows.filter(_t=>_t>0).reduce((_t,Mc)=>_t+Mc,0)]).sort((st,_t)=>st[1]-_t[1])[0])==null?void 0:ot[0];kt&&(ht=kt);break}case"initialPlacement":ht=a;break}if(r!==ht)return{reset:{placement:ht}}}return{}}}},Xf=new Set(["left","top"]);async function Jf(t,e){const{placement:i,platform:s,elements:r}=t,n=await(s.isRTL==null?void 0:s.isRTL(r.floating)),o=Nt(i),a=ee(i),l=yt(i)==="y",c=Xf.has(o)?-1:1,f=n&&l?-1:1,u=te(e,t);let{mainAxis:h,crossAxis:d,alignmentAxis:g}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof g=="number"&&(d=a==="end"?g*-1:g),l?{x:d*f,y:h*c}:{x:h*c,y:d*f}}var Zf=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var i,s;const{x:r,y:n,placement:o,middlewareData:a}=e,l=await Jf(e,t);return o===((i=a.offset)==null?void 0:i.placement)&&(s=a.arrow)!=null&&s.alignmentOffset?{}:{x:r+l.x,y:n+l.y,data:{...l,placement:o}}}}},Yf=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){const{x:i,y:s,placement:r,platform:n}=e,{mainAxis:o=!0,crossAxis:a=!1,limiter:l={fn:E=>{let{x:$,y:A}=E;return{x:$,y:A}}},...c}=te(t,e),f={x:i,y:s},u=await n.detectOverflow(e,c),h=yt(r),d=Xu(h);let g=f[d],w=f[h];const x=(E,$)=>Ku($+u[E==="y"?"top":"left"],$,$-u[E==="y"?"bottom":"right"]);o&&(g=x(d,g)),a&&(w=x(h,w));const _=l.fn({...e,[d]:g,[h]:w});return{..._,data:{x:_.x-i,y:_.y-s,enabled:{[d]:o,[h]:a}}}}}},Qf=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){const{placement:i,rects:s,platform:r,elements:n}=e,{apply:o=()=>{},...a}=te(t,e),l=await r.detectOverflow(e,a),c=Nt(i),f=ee(i),u=yt(i)==="y",{width:h,height:d}=s.floating;let g,w;c==="top"||c==="bottom"?(g=c,w=f===(await(r.isRTL==null?void 0:r.isRTL(n.floating))?"start":"end")?"left":"right"):(w=c,g=f==="end"?"top":"bottom");const x=d-l.top-l.bottom,_=h-l.left-l.right,E=Et(d-l[g],x),$=Et(h-l[w],_),A=e.middlewareData.shift,P=!A;let j=E,W=$;A!=null&&A.enabled.x&&(W=_),A!=null&&A.enabled.y&&(j=x),P&&!f&&(u?W=h-2*vt(l.left,l.right):j=d-2*vt(l.top,l.bottom)),await o({...e,availableWidth:W,availableHeight:j});const et=await r.getDimensions(n.floating);return h!==et.width||d!==et.height?{reset:{rects:!0}}:{}}}};function ai(){return typeof window<"u"}function ie(t){return tc(t)?(t.nodeName||"").toLowerCase():"#document"}function K(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function wt(t){var e;return(e=(tc(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function tc(t){return ai()?t instanceof Node||t instanceof K(t).Node:!1}function ct(t){return ai()?t instanceof Element||t instanceof K(t).Element:!1}function At(t){return ai()?t instanceof HTMLElement||t instanceof K(t).HTMLElement:!1}function ec(t){return!ai()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof K(t).ShadowRoot}function li(t){const{overflow:e,overflowX:i,overflowY:s,display:r}=dt(t);return/auto|scroll|overlay|hidden|clip/.test(e+s+i)&&r!=="inline"&&r!=="contents"}function tg(t){return/^(table|td|th)$/.test(ie(t))}function ui(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var eg=/transform|translate|scale|rotate|perspective|filter/,ig=/paint|layout|strict|content/,Rt=t=>!!t&&t!=="none",ws;function ci(t){const e=ct(t)?dt(t):t;return Rt(e.transform)||Rt(e.translate)||Rt(e.scale)||Rt(e.rotate)||Rt(e.perspective)||!_s()&&(Rt(e.backdropFilter)||Rt(e.filter))||eg.test(e.willChange||"")||ig.test(e.contain||"")}function sg(t){let e=Mt(t);for(;At(e)&&!Ee(e);){if(ci(e))return e;if(ui(e))return null;e=Mt(e)}return null}function _s(){return ws==null&&(ws=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ws}function Ee(t){return/^(html|body|#document)$/.test(ie(t))}function dt(t){return K(t).getComputedStyle(t)}function di(t){return ct(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function Mt(t){if(ie(t)==="html")return t;const e=t.assignedSlot||t.parentNode||ec(t)&&t.host||wt(t);return ec(e)?e.host:e}function ic(t){const e=Mt(t);return Ee(e)?(t.ownerDocument||t).body:At(e)&&li(e)?e:ic(e)}function Ae(t,e,i){var s;e===void 0&&(e=[]),i===void 0&&(i=!0);const r=ic(t),n=r===((s=t.ownerDocument)==null?void 0:s.body),o=K(r);if(n){const a=xs(o);return e.concat(o,o.visualViewport||[],li(r)?r:[],a&&i?Ae(a):[])}else return e.concat(r,Ae(r,[],i))}function xs(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function sc(t){const e=dt(t);let i=parseFloat(e.width)||0,s=parseFloat(e.height)||0;const r=At(t),n=r?t.offsetWidth:i,o=r?t.offsetHeight:s,a=si(i)!==n||si(s)!==o;return a&&(i=n,s=o),{width:i,height:s,$:a}}function Cs(t){return ct(t)?t:t.contextElement}function se(t){const e=Cs(t);if(!At(e))return bt(1);const i=e.getBoundingClientRect(),{width:s,height:r,$:n}=sc(e);let o=(n?si(i.width):i.width)/s,a=(n?si(i.height):i.height)/r;return(!o||!Number.isFinite(o))&&(o=1),(!a||!Number.isFinite(a))&&(a=1),{x:o,y:a}}var rg=bt(0);function rc(t){const e=K(t);return!_s()||!e.visualViewport?rg:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function ng(t,e,i){return e===void 0&&(e=!1),!!i&&e&&i===K(t)}function It(t,e,i,s){e===void 0&&(e=!1),i===void 0&&(i=!1);const r=t.getBoundingClientRect(),n=Cs(t);let o=bt(1);e&&(s?ct(s)&&(o=se(s)):o=se(t));const a=ng(n,i,s)?rc(n):bt(0);let l=(r.left+a.x)/o.x,c=(r.top+a.y)/o.y,f=r.width/o.x,u=r.height/o.y;if(n&&s){const h=K(n),d=ct(s)?K(s):s;let g=h,w=xs(g);for(;w&&d!==g;){const x=se(w),_=w.getBoundingClientRect(),E=dt(w),$=_.left+(w.clientLeft+parseFloat(E.paddingLeft))*x.x,A=_.top+(w.clientTop+parseFloat(E.paddingTop))*x.y;l*=x.x,c*=x.y,f*=x.x,u*=x.y,l+=$,c+=A,g=K(w),w=xs(g)}}return oi({width:f,height:u,x:l,y:c})}function hi(t,e){const i=di(t).scrollLeft;return e?e.left+i:It(wt(t)).left+i}function nc(t,e){const i=t.getBoundingClientRect(),s=i.left+e.scrollLeft-hi(t,i),r=i.top+e.scrollTop;return{x:s,y:r}}function og(t){let{elements:e,rect:i,offsetParent:s,strategy:r}=t;const n=r==="fixed",o=wt(s),a=e?ui(e.floating):!1;if(s===o||a&&n)return i;let l={scrollLeft:0,scrollTop:0},c=bt(1);const f=bt(0),u=At(s);if((u||!n)&&((ie(s)!=="body"||li(o))&&(l=di(s)),u)){const d=It(s);c=se(s),f.x=d.x+s.clientLeft,f.y=d.y+s.clientTop}const h=o&&!u&&!n?nc(o,l):bt(0);return{width:i.width*c.x,height:i.height*c.y,x:i.x*c.x-l.scrollLeft*c.x+f.x+h.x,y:i.y*c.y-l.scrollTop*c.y+f.y+h.y}}function ag(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function lg(t){const e=di(t),i=t.ownerDocument.body,s=vt(t.scrollWidth,t.clientWidth,i.scrollWidth,i.clientWidth),r=vt(t.scrollHeight,t.clientHeight,i.scrollHeight,i.clientHeight);let n=-e.scrollLeft+hi(t);const o=-e.scrollTop;return dt(i).direction==="rtl"&&(n+=vt(t.clientWidth,i.clientWidth)-s),{width:s,height:r,x:n,y:o}}var ug=25;function cg(t,e,i){i===void 0&&(i="viewport");const s=i==="layoutViewport",r=K(t),n=wt(t),o=r.visualViewport;let a=n.clientWidth,l=n.clientHeight,c=0,f=0;if(o){const h=!_s()||e==="fixed";s?h||(c=-o.offsetLeft,f=-o.offsetTop):(a=o.width,l=o.height,h&&(c=o.offsetLeft,f=o.offsetTop))}if(hi(n)<=0){const h=n.ownerDocument,d=h.body,g=getComputedStyle(d),w=h.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,x=Math.abs(n.clientWidth-d.clientWidth-w),_=getComputedStyle(n).scrollbarGutter==="stable both-edges"?x/2:x;_<=ug&&(a-=_)}return{width:a,height:l,x:c,y:f}}function dg(t,e){const i=It(t,!0,e==="fixed"),s=i.top+t.clientTop,r=i.left+t.clientLeft,n=se(t),o=t.clientWidth*n.x,a=t.clientHeight*n.y,l=r*n.x,c=s*n.y;return{width:o,height:a,x:l,y:c}}function oc(t,e,i){let s;if(e==="viewport"||e==="layoutViewport")s=cg(t,i,e);else if(e==="document")s=lg(wt(t));else if(ct(e))s=dg(e,i);else{const r=rc(t);s={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return oi(s)}function hg(t,e){const i=e.get(t);if(i)return i;let s=Ae(t,[],!1).filter(a=>ct(a)&&ie(a)!=="body"),r=null;const n=dt(t).position==="fixed";let o=n?Mt(t):t;for(;ct(o)&&!Ee(o);){const a=dt(o),l=ci(o),c=r?r.position:n?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?s=s.filter(u=>u!==o):r=a,o=Mt(o)}return e.set(t,s),s}function pg(t){let{element:e,boundary:i,rootBoundary:s,strategy:r}=t;const o=[...i==="clippingAncestors"?ui(e)?[]:hg(e,this._c):[].concat(i),s],a=oc(e,o[0],r);let l=a.top,c=a.right,f=a.bottom,u=a.left;for(let h=1;h<o.length;h++){const d=oc(e,o[h],r);l=vt(d.top,l),c=Et(d.right,c),f=Et(d.bottom,f),u=vt(d.left,u)}return{width:c-u,height:f-l,x:u,y:l}}function fg(t){const{width:e,height:i}=sc(t);return{width:e,height:i}}function gg(t,e,i){const s=At(e),r=wt(e),n=i==="fixed",o=It(t,!0,n,e);let a={scrollLeft:0,scrollTop:0};const l=bt(0);if((s||!n)&&((ie(e)!=="body"||li(r))&&(a=di(e)),s)){const h=It(e,!0,n,e);l.x=h.x+e.clientLeft,l.y=h.y+e.clientTop}!s&&r&&(l.x=hi(r));const c=r&&!s&&!n?nc(r,a):bt(0),f=o.left+a.scrollLeft-l.x-c.x,u=o.top+a.scrollTop-l.y-c.y;return{x:f,y:u,width:o.width,height:o.height}}function Es(t){return dt(t).position==="static"}function ac(t,e){if(!At(t)||dt(t).position==="fixed")return null;if(e)return e(t);let i=t.offsetParent;return wt(t)===i&&(i=i.ownerDocument.body),i}function lc(t,e){const i=K(t);if(ui(t))return i;if(!At(t)){let r=Mt(t);for(;r&&!Ee(r);){if(ct(r)&&!Es(r))return r;r=Mt(r)}return i}let s=ac(t,e);for(;s&&tg(s)&&Es(s);)s=ac(s,e);return s&&Ee(s)&&Es(s)&&!ci(s)?i:s||sg(t)||i}var mg=async function(t){const e=this.getOffsetParent||lc,i=this.getDimensions,s=await i(t.floating);return{reference:gg(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:s.width,height:s.height}}};function vg(t){return dt(t).direction==="rtl"}var pi={convertOffsetParentRelativeRectToViewportRelativeRect:og,getDocumentElement:wt,getClippingRect:pg,getOffsetParent:lc,getElementRects:mg,getClientRects:ag,getDimensions:fg,getScale:se,isElement:ct,isRTL:vg};function uc(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function bg(t,e,i){let s=null,r;const n=wt(t);function o(){var f;clearTimeout(r),(f=s)==null||f.disconnect(),s=null}function a(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),o();const h=t.getBoundingClientRect(),{left:d,top:g,width:w,height:x}=h;if(f||e(),!w||!x)return;const _=ri(g),E=ri(n.clientWidth-(d+w)),$=ri(n.clientHeight-(g+x)),A=ri(d),j={rootMargin:-_+"px "+-E+"px "+-$+"px "+-A+"px",threshold:vt(0,Et(1,u))||1};let W=!0;function et(nt){const U=nt[0].intersectionRatio;if(!uc(h,t.getBoundingClientRect()))return a();if(U!==u){if(!W)return a();U?a(!1,U):r=setTimeout(()=>{a(!1,1e-7)},1e3)}W=!1}try{s=new IntersectionObserver(et,{...j,root:n.ownerDocument})}catch{s=new IntersectionObserver(et,j)}s.observe(t)}const l=K(t),c=()=>a(i);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),o()}}function yg(t,e,i,s){s===void 0&&(s={});const{ancestorScroll:r=!0,ancestorResize:n=!0,elementResize:o=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=s,c=Cs(t),f=r||n?[...c?Ae(c):[],...e?Ae(e):[]]:[];f.forEach(_=>{r&&_.addEventListener("scroll",i),n&&_.addEventListener("resize",i)});const u=c&&a?bg(c,i,n):null;let h=-1,d=null;o&&(d=new ResizeObserver(_=>{let[E]=_;E&&E.target===c&&d&&e&&(d.unobserve(e),cancelAnimationFrame(h),h=requestAnimationFrame(()=>{var $;($=d)==null||$.observe(e)})),i()}),c&&!l&&d.observe(c),e&&d.observe(e));let g,w=l?It(t):null;l&&x();function x(){const _=It(t);w&&!uc(w,_)&&i(),w=_,g=requestAnimationFrame(x)}return i(),()=>{var _;f.forEach(E=>{r&&E.removeEventListener("scroll",i),n&&E.removeEventListener("resize",i)}),u?.(),(_=d)==null||_.disconnect(),d=null,l&&cancelAnimationFrame(g)}}var wg=Zf,_g=Yf,xg=Kf,cc=Qf,Cg=Gf,Eg=(t,e,i)=>{const s=new Map,r=i??{},n={...pi,...r.platform,_c:s};return qf(t,e,{...r,platform:n})};function Ag(t){return $g(t)}function As(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function $g(t){for(let e=t;e;e=As(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=As(t);e;e=As(e)){if(!(e instanceof Element))continue;const i=getComputedStyle(e);if(i.display!=="contents"&&(i.position!=="static"||ci(i)||e.tagName==="BODY"))return e}return null}function kg(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t.contextElement instanceof Element:!0)}var z=class extends q{constructor(){super(...arguments),this.localize=new jt(this),this.active=!1,this.placement="top",this.strategy="absolute",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl){const t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),i=this.placement.includes("top")||this.placement.includes("bottom");let s=0,r=0,n=0,o=0,a=0,l=0,c=0,f=0;i?t.top<e.top?(s=t.left,r=t.bottom,n=t.right,o=t.bottom,a=e.left,l=e.top,c=e.right,f=e.top):(s=e.left,r=e.bottom,n=e.right,o=e.bottom,a=t.left,l=t.top,c=t.right,f=t.top):t.left<e.left?(s=t.right,r=t.top,n=e.left,o=e.top,a=t.right,l=t.bottom,c=e.left,f=e.bottom):(s=e.right,r=e.top,n=t.left,o=t.top,a=e.right,l=e.bottom,c=t.left,f=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${s}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${f}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||kg(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){!this.anchorEl||!this.active||(this.cleanup=yg(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(t=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl)return;const t=[wg({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(cc({apply:({rects:i})=>{const s=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${i.reference.width}px`:"",this.popup.style.height=r?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height=""),this.flip&&t.push(xg({boundary:this.flipBoundary,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(_g({boundary:this.shiftBoundary,padding:this.shiftPadding})),this.autoSize?t.push(cc({boundary:this.autoSizeBoundary,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(Cg({element:this.arrowEl,padding:this.arrowPadding}));const e=this.strategy==="absolute"?i=>pi.getOffsetParent(i,Ag):pi.getOffsetParent;Eg(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.strategy,platform:Ze(Lt({},pi),{getOffsetParent:e})}).then(({x:i,y:s,middlewareData:r,placement:n})=>{const o=this.localize.dir()==="rtl",a={top:"bottom",right:"left",bottom:"top",left:"right"}[n.split("-")[0]];if(this.setAttribute("data-current-placement",n),Object.assign(this.popup.style,{left:`${i}px`,top:`${s}px`}),this.arrow){const l=r.arrow.x,c=r.arrow.y;let f="",u="",h="",d="";if(this.arrowPlacement==="start"){const g=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=o?g:"",d=o?"":g}else if(this.arrowPlacement==="end"){const g=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=o?"":g,d=o?g:"",h=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(d=typeof l=="number"?"calc(50% - var(--arrow-size-diagonal))":"",f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(d=typeof l=="number"?`${l}px`:"",f=typeof c=="number"?`${c}px`:"");Object.assign(this.arrowEl.style,{top:f,right:u,bottom:h,left:d,[a]:"calc(var(--arrow-size-diagonal) * -1)"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.emit("sl-reposition")}render(){return y`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${ut({"popup-hover-bridge":!0,"popup-hover-bridge--visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        part="popup"
        class=${ut({popup:!0,"popup--active":this.active,"popup--fixed":this.strategy==="fixed","popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?y`<div part="arrow" class="popup__arrow" role="presentation"></div>`:""}
      </div>
    `}};z.styles=[lt,Ff],p([Z(".popup")],z.prototype,"popup",2),p([Z(".popup__arrow")],z.prototype,"arrowEl",2),p([m()],z.prototype,"anchor",2),p([m({type:Boolean,reflect:!0})],z.prototype,"active",2),p([m({reflect:!0})],z.prototype,"placement",2),p([m({reflect:!0})],z.prototype,"strategy",2),p([m({type:Number})],z.prototype,"distance",2),p([m({type:Number})],z.prototype,"skidding",2),p([m({type:Boolean})],z.prototype,"arrow",2),p([m({attribute:"arrow-placement"})],z.prototype,"arrowPlacement",2),p([m({attribute:"arrow-padding",type:Number})],z.prototype,"arrowPadding",2),p([m({type:Boolean})],z.prototype,"flip",2),p([m({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],z.prototype,"flipFallbackPlacements",2),p([m({attribute:"flip-fallback-strategy"})],z.prototype,"flipFallbackStrategy",2),p([m({type:Object})],z.prototype,"flipBoundary",2),p([m({attribute:"flip-padding",type:Number})],z.prototype,"flipPadding",2),p([m({type:Boolean})],z.prototype,"shift",2),p([m({type:Object})],z.prototype,"shiftBoundary",2),p([m({attribute:"shift-padding",type:Number})],z.prototype,"shiftPadding",2),p([m({attribute:"auto-size"})],z.prototype,"autoSize",2),p([m()],z.prototype,"sync",2),p([m({type:Object})],z.prototype,"autoSizeBoundary",2),p([m({attribute:"auto-size-padding",type:Number})],z.prototype,"autoSizePadding",2),p([m({attribute:"hover-bridge",type:Boolean})],z.prototype,"hoverBridge",2);var dc=new Map,Dg=new WeakMap;function Sg(t){return t??{keyframes:[],options:{duration:0}}}function hc(t,e){return e.toLowerCase()==="rtl"?{keyframes:t.rtlKeyframes||t.keyframes,options:t.options}:t}function pc(t,e){dc.set(t,Sg(e))}function fc(t,e,i){const s=Dg.get(t);if(s?.[e])return hc(s[e],i.dir);const r=dc.get(e);return r?hc(r,i.dir):{keyframes:[],options:{duration:0}}}function gc(t,e){return new Promise(i=>{function s(r){r.target===t&&(t.removeEventListener(e,s),i())}t.addEventListener(e,s)})}function mc(t,e,i){return new Promise(s=>{if(i?.duration===1/0)throw new Error("Promise-based animations must be finite.");const r=t.animate(e,Ze(Lt({},i),{duration:Bg()?0:i.duration}));r.addEventListener("cancel",s,{once:!0}),r.addEventListener("finish",s,{once:!0})})}function Bg(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function vc(t){return Promise.all(t.getAnimations().map(e=>new Promise(i=>{e.cancel(),requestAnimationFrame(i)})))}var $s=class extends fe{constructor(t){if(super(t),this.it=C,t.type!==at.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===C||t==null)return this._t=void 0,this.it=t;if(t===J)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};$s.directiveName="unsafeHTML",$s.resultType=1;var Og=pe($s),D=class extends q{constructor(){super(...arguments),this.formControlController=new us(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new ds(this,"help-text","label"),this.localize=new jt(this),this.typeToSelectString="",this.hasFocus=!1,this.displayLabel="",this.selectedOptions=[],this.valueHasChanged=!1,this.name="",this._value="",this.defaultValue="",this.size="medium",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.clearable=!1,this.open=!1,this.hoist=!1,this.filled=!1,this.pill=!1,this.label="",this.placement="bottom",this.helpText="",this.form="",this.required=!1,this.getTag=t=>y`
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
        @sl-remove=${e=>this.handleTagRemove(e,t)}
      >
        ${t.getTextLabel()}
      </sl-tag>
    `,this.handleDocumentFocusIn=t=>{const e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{const e=t.target,i=e.closest(".select__clear")!==null,s=e.closest("sl-icon-button")!==null;if(!(i||s)){if(t.key==="Escape"&&this.open&&!this.closeWatcher&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){const r=this.getAllOptions(),n=r.indexOf(this.currentOption);let o=Math.max(0,n);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(o=n+1,o>r.length-1&&(o=0)):t.key==="ArrowUp"?(o=n-1,o<0&&(o=r.length-1)):t.key==="Home"?o=0:t.key==="End"&&(o=r.length-1),this.setCurrentOption(r[o])}if(t.key&&t.key.length===1||t.key==="Backspace"){const r=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(const n of r)if(n.getTextLabel().toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(n);break}}}},this.handleDocumentMouseDown=t=>{const e=t.composedPath();this&&!e.includes(this)&&this.hide()}}get value(){return this._value}set value(t){this.multiple?t=Array.isArray(t)?t:t.split(" "):t=Array.isArray(t)?t.join(" "):t,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get validity(){return this.valueInput.validity}get validationMessage(){return this.valueInput.validationMessage}connectedCallback(){super.connectedCallback(),setTimeout(()=>{this.handleDefaultSlotChange()}),this.open=!1}addOpenListeners(){var t;document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn),"CloseWatcher"in window&&((t=this.closeWatcher)==null||t.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.displayInput.focus({preventScroll:!0}))})}removeOpenListeners(){var t;document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn),(t=this.closeWatcher)==null||t.destroy()}handleFocus(){this.hasFocus=!0,this.displayInput.setSelectionRange(0,0),this.emit("sl-focus")}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleLabelClick(){this.displayInput.focus()}handleComboboxMouseDown(t){const i=t.composedPath().some(s=>s instanceof Element&&s.tagName.toLowerCase()==="sl-icon-button");this.disabled||i||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.key!=="Tab"&&(t.stopPropagation(),this.handleDocumentKeyDown(t))}handleClearClick(t){t.stopPropagation(),this.valueHasChanged=!0,this.value!==""&&(this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){const i=t.target.closest("sl-option"),s=this.value;i&&!i.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(i):this.setSelectedOptions(i),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.value!==s&&this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){customElements.get("sl-option")||customElements.whenDefined("sl-option").then(()=>this.handleDefaultSlotChange());const t=this.getAllOptions(),e=this.valueHasChanged?this.value:this.defaultValue,i=Array.isArray(e)?e:[e],s=[];t.forEach(r=>s.push(r.value)),this.setSelectedOptions(t.filter(r=>i.includes(r.value)))}handleTagRemove(t,e){t.stopPropagation(),this.valueHasChanged=!0,this.disabled||(this.toggleOptionSelection(e,!1),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}))}getAllOptions(){return[...this.querySelectorAll("sl-option")]}getFirstOption(){return this.querySelector("sl-option")}setCurrentOption(t){this.getAllOptions().forEach(i=>{i.current=!1,i.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus())}setSelectedOptions(t){const e=this.getAllOptions(),i=Array.isArray(t)?t:[t];e.forEach(s=>s.selected=!1),i.length&&i.forEach(s=>s.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){var t,e,i;const s=this.getAllOptions();this.selectedOptions=s.filter(n=>n.selected);const r=this.valueHasChanged;if(this.multiple)this.value=this.selectedOptions.map(n=>n.value),this.placeholder&&this.value.length===0?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{const n=this.selectedOptions[0];this.value=(t=n?.value)!=null?t:"",this.displayLabel=(i=(e=n?.getTextLabel)==null?void 0:e.call(n))!=null?i:""}this.valueHasChanged=r,this.updateComplete.then(()=>{this.formControlController.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){const i=this.getTag(t,e);return y`<div @sl-remove=${s=>this.handleTagRemove(s,t)}>
          ${typeof i=="string"?Og(i):i}
        </div>`}else if(e===this.maxOptionsVisible)return y`<sl-tag size=${this.size}>+${this.selectedOptions.length-e}</sl-tag>`;return y``})}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}handleDisabledChange(){this.disabled&&(this.open=!1,this.handleOpenChange())}attributeChangedCallback(t,e,i){if(super.attributeChangedCallback(t,e,i),t==="value"){const s=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=s}}handleValueChange(){if(!this.valueHasChanged){const i=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=i}const t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value];this.setSelectedOptions(t.filter(i=>e.includes(i.value)))}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption()),this.emit("sl-show"),this.addOpenListeners(),await vc(this),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)});const{keyframes:t,options:e}=fc(this,"select.show",{dir:this.localize.dir()});await mc(this.popup.popup,t,e),this.currentOption&&Tf(this.currentOption,this.listbox,"vertical","auto"),this.emit("sl-after-show")}else{this.emit("sl-hide"),this.removeOpenListeners(),await vc(this);const{keyframes:t,options:e}=fc(this,"select.hide",{dir:this.localize.dir()});await mc(this.popup.popup,t,e),this.listbox.hidden=!0,this.popup.active=!1,this.emit("sl-after-hide")}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,gc(this,"sl-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,gc(this,"sl-after-hide")}checkValidity(){return this.valueInput.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.valueInput.reportValidity()}setCustomValidity(t){this.valueInput.setCustomValidity(t),this.formControlController.updateValidity()}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}render(){const t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,s=this.helpText?!0:!!e,r=this.clearable&&!this.disabled&&this.value.length>0,n=this.placeholder&&this.value&&this.value.length<=0;return y`
      <div
        part="form-control"
        class=${ut({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":s})}
      >
        <label
          id="label"
          part="form-control-label"
          class="form-control__label"
          aria-hidden=${i?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <sl-popup
            class=${ut({select:!0,"select--standard":!0,"select--filled":this.filled,"select--pill":this.pill,"select--open":this.open,"select--disabled":this.disabled,"select--multiple":this.multiple,"select--focused":this.hasFocus,"select--placeholder-visible":n,"select--top":this.placement==="top","select--bottom":this.placement==="bottom","select--small":this.size==="small","select--medium":this.size==="medium","select--large":this.size==="large"})}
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

              ${this.multiple?y`<div part="tags" class="select__tags">${this.tags}</div>`:""}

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

              ${r?y`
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
          aria-hidden=${s?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};D.styles=[lt,Gu,Pf],D.dependencies={"sl-icon":G,"sl-popup":z,"sl-tag":Ct},p([Z(".select")],D.prototype,"popup",2),p([Z(".select__combobox")],D.prototype,"combobox",2),p([Z(".select__display-input")],D.prototype,"displayInput",2),p([Z(".select__value-input")],D.prototype,"valueInput",2),p([Z(".select__listbox")],D.prototype,"listbox",2),p([F()],D.prototype,"hasFocus",2),p([F()],D.prototype,"displayLabel",2),p([F()],D.prototype,"currentOption",2),p([F()],D.prototype,"selectedOptions",2),p([F()],D.prototype,"valueHasChanged",2),p([m()],D.prototype,"name",2),p([F()],D.prototype,"value",1),p([m({attribute:"value"})],D.prototype,"defaultValue",2),p([m({reflect:!0})],D.prototype,"size",2),p([m()],D.prototype,"placeholder",2),p([m({type:Boolean,reflect:!0})],D.prototype,"multiple",2),p([m({attribute:"max-options-visible",type:Number})],D.prototype,"maxOptionsVisible",2),p([m({type:Boolean,reflect:!0})],D.prototype,"disabled",2),p([m({type:Boolean})],D.prototype,"clearable",2),p([m({type:Boolean,reflect:!0})],D.prototype,"open",2),p([m({type:Boolean})],D.prototype,"hoist",2),p([m({type:Boolean,reflect:!0})],D.prototype,"filled",2),p([m({type:Boolean,reflect:!0})],D.prototype,"pill",2),p([m()],D.prototype,"label",2),p([m({reflect:!0})],D.prototype,"placement",2),p([m({attribute:"help-text"})],D.prototype,"helpText",2),p([m({reflect:!0})],D.prototype,"form",2),p([m({type:Boolean,reflect:!0})],D.prototype,"required",2),p([m()],D.prototype,"getTag",2),p([Q("disabled",{waitUntilFirstUpdate:!0})],D.prototype,"handleDisabledChange",1),p([Q(["defaultValue","value"],{waitUntilFirstUpdate:!0})],D.prototype,"handleValueChange",1),p([Q("open",{waitUntilFirstUpdate:!0})],D.prototype,"handleOpenChange",1),pc("select.show",{keyframes:[{opacity:0,scale:.9},{opacity:1,scale:1}],options:{duration:100,easing:"ease"}}),pc("select.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.9}],options:{duration:100,easing:"ease"}});var Pg=M`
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
`,tt=class extends q{constructor(){super(...arguments),this.localize=new jt(this),this.isInitialized=!1,this.current=!1,this.selected=!1,this.hasHover=!1,this.value="",this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false")}handleDefaultSlotChange(){this.isInitialized?customElements.whenDefined("sl-select").then(()=>{const t=this.closest("sl-select");t&&t.handleDefaultSlotChange()}):this.isInitialized=!0}handleMouseEnter(){this.hasHover=!0}handleMouseLeave(){this.hasHover=!1}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false")}handleSelectedChange(){this.setAttribute("aria-selected",this.selected?"true":"false")}handleValueChange(){typeof this.value!="string"&&(this.value=String(this.value)),this.value.includes(" ")&&(console.error("Option values cannot include a space. All spaces have been replaced with underscores.",this),this.value=this.value.replace(/ /g,"_"))}getTextLabel(){const t=this.childNodes;let e="";return[...t].forEach(i=>{i.nodeType===Node.ELEMENT_NODE&&(i.hasAttribute("slot")||(e+=i.textContent)),i.nodeType===Node.TEXT_NODE&&(e+=i.textContent)}),e.trim()}render(){return y`
      <div
        part="base"
        class=${ut({option:!0,"option--current":this.current,"option--disabled":this.disabled,"option--selected":this.selected,"option--hover":this.hasHover})}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <sl-icon part="checked-icon" class="option__check" name="check" library="system" aria-hidden="true"></sl-icon>
        <slot part="prefix" name="prefix" class="option__prefix"></slot>
        <slot part="label" class="option__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot part="suffix" name="suffix" class="option__suffix"></slot>
      </div>
    `}};tt.styles=[lt,Pg],tt.dependencies={"sl-icon":G},p([Z(".option__label")],tt.prototype,"defaultSlot",2),p([F()],tt.prototype,"current",2),p([F()],tt.prototype,"selected",2),p([F()],tt.prototype,"hasHover",2),p([m({reflect:!0})],tt.prototype,"value",2),p([m({type:Boolean,reflect:!0})],tt.prototype,"disabled",2),p([Q("disabled")],tt.prototype,"handleDisabledChange",1),p([Q("selected")],tt.prototype,"handleSelectedChange",1),p([Q("value")],tt.prototype,"handleValueChange",1);var rt=class extends Error{constructor(t){super(t),this.code=t}},ks=/\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[a-z][a-z0-9]*|[+*/^%()-])/iy,bc={sqrt:Math.sqrt,abs:Math.abs,inv:t=>wc(1,t),sin:(t,e)=>Ss(Math.sin,t,e),cos:(t,e)=>Ss(Math.cos,t,e),tan:(t,e)=>{const i=yc(t,e);if(Math.abs(Math.cos(i))<1e-15)throw new rt("domain");return Ss(Math.tan,t,e)},log:Math.log10,ln:Math.log,exp:Math.exp,pow10:t=>10**t},Ds=256;function yc(t,e){return e==="deg"?t%360*(Math.PI/180):t}function Ss(t,e,i){const s=t(yc(e,i));return i==="deg"&&e%90===0?Math.round(s):s}function Vt(t){if(Number.isNaN(t))throw new rt("domain");if(!Number.isFinite(t))throw new rt("range");return t}function wc(t,e){if(e===0)throw new rt("division");return t/e}function zg(t){if(t.length>Ds)throw new rt("range");const e=[],i=t.trim();for(ks.lastIndex=0;ks.lastIndex<i.length;){const s=ks.exec(i);if(!s)throw new rt("syntax");e.push(s[1].toLowerCase())}return e}var Tg=class{constructor(t,e){this.tokens=t,this.unit=e}index=0;parse(){const t=this.sum();if(this.index!==this.tokens.length)throw new rt("syntax");return t}consume(t){return this.tokens[this.index]!==t?!1:(this.index+=1,!0)}sum(){let t=this.product();for(;;)if(this.consume("+"))t=Vt(t+this.product());else if(this.consume("-"))t=Vt(t-this.product());else return t}product(){let t=this.unary();for(;;)if(this.consume("*"))t=Vt(t*this.unary());else if(this.consume("/"))t=Vt(wc(t,this.unary()));else return t}unary(){if(this.consume("+"))return this.unary();if(this.consume("-"))return-this.unary();const t=this.percent();return this.consume("^")?Vt(t**this.unary()):t}percent(){let t=this.atom();for(;this.consume("%");)t/=100;return t}group(){const t=this.sum();if(!this.consume(")"))throw new rt("syntax");return t}atom(){if(this.consume("("))return this.group();const t=this.tokens[this.index++];if(t==="pi")return Math.PI;if(t==="e")return Math.E;if(t&&/^[.\d]/.test(t))return Vt(Number(t));if(t&&Object.hasOwn(bc,t)&&this.consume("(")){const e=bc[t],i=this.group();if((t==="ln"||t==="log")&&i<=0)throw new rt("domain");return Vt(e(i,this.unit))}throw new rt("syntax")}};function Fg(t,e="deg"){return new Tg(zg(t),e).parse()}function _c(t){const e=Number(t.toPrecision(10)),i=Math.abs(e);if(i>=1e10||i>0&&i<1e-4){const[s,r]=t.toExponential(8).split("e");return`${Number(s)}e${r}`}return e.toString()}var fi={expression:""},Ut=/(?:[\d.%)]|pi|e)$/,xc=/(?:[)%]|pi|e)$/,Cc=/^[+*/^-]$/,jg=/(?:\d+(?:\.\d*)?|\.\d+)$/;function Ec(t){return(t.match(/\(/g)?.length??0)-(t.match(/\)/g)?.length??0)}function Bs(t){return t+")".repeat(Math.max(0,Ec(t)))}function Os(t,e){if(!t)return fi;const i=Bs(t);try{return{expression:i,result:Fg(i,e)}}catch(s){if(s instanceof rt)return{expression:t,error:s.code};throw s}}function Lg(t,e){if(Ut.test(t)||e==="-"&&t!=="-"&&!/[+*/^-]-$/.test(t))return t+e;const i=t.replace(/[+*/^-]+$/,"");return Ut.test(i)?i+e:t}function Ng(t,e){if(e===")")return Ec(t)>0&&Ut.test(t)?t+e:t;if(e==="."){if(xc.test(t))return t+"*0.";const r=t.match(jg)?.[0];return r?.includes(".")?t:t+(r?".":"0.")}const s=(e==="pi"||e==="e"||e==="("?Ut:xc).test(t)?"*":"";return t+s+e}function Ac(t,e,i){const{expression:s}=t,r=t.result?.toString();if(e==="clear")return fi;if(e==="backspace")return{expression:s.replace(/(?:[a-z][a-z0-9]*\(|pi|.)$/,"")};if(e==="=")return r===void 0?Os(s,i):t;if(e==="square"){const c=r??s;return Ut.test(c)?Os(`(${Bs(c)})^2`,i):t}if(e.endsWith("(")&&e!=="("){const c=e.slice(0,-1);return r!==void 0||Ut.test(s)?Os(`${c}(${Bs(r??s)})`,i):s.length+e.length<=Ds?{expression:s+e}:t}const n=Cc.test(e)||e==="%",o=r===void 0?s:n?r:"",a=e==="^"&&r?.startsWith("-")?`(${o})`:o,l=Cc.test(e)?Lg(a,e):e==="%"?Ut.test(a)?a+e:a:Ng(a,e);return l.length<=Ds?{expression:l}:t}function gi(t){return y`<sl-tag slot="label" class="heading-tag" size="small" variant="neutral">${t}</sl-tag>`}var Rg=M`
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
`,mi={length:[["mm",.001],["cm",.01],["m",1],["km",1e3],["in",.0254],["ft",.3048],["mi",1609.344],["pm",1e-12],["\xC5",1e-10]],area:[["mm\xB2",1e-6],["cm\xB2",1e-4],["m\xB2",1],["ha",1e4],["km\xB2",1e6]],volume:[["\xB5L",1e-6],["mL",.001],["L",1],["cm\xB3",.001],["m\xB3",1e3]],mass:[["mg",1e-6],["g",.001],["kg",1],["t",1e3],["lb",.45359237]],time:[["ms",.001],["s",1],["min",60],["h",3600],["d",86400]],temperature:[["\xB0C",1,-273.15],["K",1],["\xB0F",5/9,-459.67]]},Mg=Object.keys(mi);function $c(t){return mi[t].map(([e])=>e)}function Ig(t,e,i,s){const r=t.trim().replace(",",".");if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(r))return;const n=mi[e].find(([d])=>d===i),o=mi[e].find(([d])=>d===s);if(!n||!o)return;const a=Number(r),[,l,c=0]=n,[,f,u=0]=o,h=i===s?a:(a-c)*l/f+u;return Number.isFinite(h)?h:void 0}var Vg=M`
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
`,Ug=[{value:"basic",label:{_:"Basic",de:"Grundrechenarten","de-DE":"Grundrechenarten"}},{value:"extended",label:{_:"Extended",de:"Erweitert","de-DE":"Erweitert"}},{value:"scientific",label:{_:"Scientific",de:"Wissenschaftlich","de-DE":"Wissenschaftlich"}}],kc={de:{calculator:"Taschenrechner",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Geteilt",multiply:"Mal",minus:"Minus",plus:"Plus",decimal:"Dezimalkomma",open:"Klammer auf",close:"Klammer zu",square:"Quadrieren",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Betrag",ten:"Zehnerpotenz",degrees:"Grad. Zum Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Eingabe pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des Wertebereichs"},en:{calculator:"Calculator",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal point",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range"}},Wg="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 3h7.3A1.5 1.5 0 0 1 15 4.5v7a1.5 1.5 0 0 1-1.5 1.5H6.2L1 8z"/><path d="m7.5 6 4 4m0-4-4 4"/></svg>'),Hg=[{key:"clear",face:"AC",label:"clear",tone:"utility"},{key:"backspace",icon:Wg,label:"backspace",tone:"utility"},{key:"%",label:"percent",tone:"utility"},{key:"/",face:"\xF7",label:"divide",tone:"operator"},{key:"7"},{key:"8"},{key:"9"},{key:"*",face:"\xD7",label:"multiply",tone:"operator"},{key:"4"},{key:"5"},{key:"6"},{key:"-",face:"\u2212",label:"minus",tone:"operator"},{key:"1"},{key:"2"},{key:"3"},{key:"+",label:"plus",tone:"operator"},{key:"0"},{key:".",label:"decimal"},{key:"=",label:"equals",tone:"equals"}],qg=[{key:"(",label:"open"},{key:")",label:"close"},{key:"square",face:"x\xB2",label:"square"},{key:"sqrt(",face:"\u221A",label:"root"},{key:"pi",face:"\u03C0"},{key:"^",face:"x\u02B8",label:"power"},{key:"inv(",face:"1/x",label:"reciprocal"},{key:"abs(",face:"|x|",label:"absolute"}],Gg=[{key:"sin(",face:"sin"},{key:"cos(",face:"cos"},{key:"tan(",face:"tan"},{key:"e"},{key:"log(",face:"log"},{key:"ln(",face:"ln"},{key:"exp(",face:"e\u02E3"},{key:"pow10(",face:"10\u02E3",label:"ten"}],Kg={Enter:"=",Escape:"clear",Delete:"clear",Backspace:"backspace",",":".","\u2212":"-","\xD7":"*","\xF7":"/",\u03C0:"pi"},Xg={pi:"\u03C0",sqrt:"\u221A",pow10:"10^",inv:"1\xF7","*":"\xD7","/":"\xF7","-":"\u2212"},Dc,Sc,Bc,Oc,Pc,zc,Tc,Fc,Ps,jc,O,zs,Ts,Fs,js,Ls,Ns,Rs,Ms;jc=[pf("webwriter-applet-calculator")];var X=class extends(Ps=tf(gu,{level:{type:"select",default:"basic",label:{_:"Calculator level",de:"Schwierigkeitsstufe","de-DE":"Schwierigkeitsstufe"},options:[...Ug]}}),Fc=[F()],Tc=[F()],zc=[F()],Pc=[F()],Oc=[F()],Bc=[F()],Sc=[F()],Dc=[Z(".calculator")],Ps){constructor(){super(...arguments),xt(this,zs,R(O,8,this,fi)),R(O,11,this),xt(this,Ts,R(O,12,this,"deg")),R(O,15,this),xt(this,Fs,R(O,16,this,"calculate")),R(O,19,this),xt(this,js,R(O,20,this,"length")),R(O,23,this),xt(this,Ls,R(O,24,this,"cm")),R(O,27,this),xt(this,Ns,R(O,28,this,"m")),R(O,31,this),xt(this,Rs,R(O,32,this,"")),R(O,35,this),xt(this,Ms,R(O,36,this,null)),R(O,39,this)}get german(){return this.lang.toLowerCase().startsWith("de")}get labels(){return this.german?kc.de:kc.en}get keys(){const t=this.level;return[...t==="basic"?[]:qg,...t==="scientific"?Gg:[],...Hg]}willUpdate(t){super.willUpdate(t),t.has("level")&&(this.calculation=fi,this.angle="deg")}updated(t){super.updated(t);for(const e of this.renderRoot.querySelectorAll(".line"))e.scrollLeft=e.scrollWidth}pretty(t){const e=t.replace(/pi|sqrt|pow10|inv|[*\/-]/g,i=>Xg[i]);return this.german?e.replace(/\./g,","):e}renderNumber(t){const[e,i]=t.split("e");return i===void 0?this.pretty(e):y`<span class="scientific-number">${this.pretty(e)} × 10<sup>${this.pretty(String(Number(i)))}</sup></span>`}press(t,e){this.calculation=Ac(this.calculation,t,this.angle),e&&e.detail>0&&this.surface?.focus({preventScroll:!0})}keyDown(t){if(t.ctrlKey||t.metaKey||t.altKey||t.isComposing||t.key==="Enter"&&t.target!==this.surface)return;const e=Kg[t.key]??t.key;this.keys.some(i=>i.key===e)&&(t.preventDefault(),t.stopPropagation(),this.press(e))}changeAngle(t){this.angle=this.angle==="deg"?"rad":"deg",this.calculation.result!==void 0&&(this.calculation=Ac({expression:this.calculation.expression},"=",this.angle)),t.detail>0&&this.surface?.focus({preventScroll:!0})}renderKey(t){const e=t.face??(t.key==="."&&this.german?",":t.key),i=t.label?this.labels[t.label]:e,s=t.icon?y`<sl-icon .src=${t.icon}></sl-icon>`:e;return y`<sl-button class="key ${t.tone??(t.key.length>1?"function":"")}" data-key=${t.key}
			type="button" size="small" variant=${t.tone==="equals"?"primary":"default"} title=${i}
			@click=${r=>this.press(t.key,r)}>
			${t.label?y`<span aria-hidden="true">${s}</span><span class="sr-only">${i}</span>`:s}
		</sl-button>`}renderConverter(){const t=this.german,e=t?["L\xE4nge","Fl\xE4che","Volumen","Masse","Zeit","Temperatur"]:["Length","Area","Volume","Mass","Time","Temperature"],i=$c(this.quantity),s=Ig(this.amount,this.quantity,this.from,this.to),r=Rl(i,n=>n,n=>y`<sl-option value=${n}>${n}</sl-option>`);return y`<section class="converter" aria-label=${t?"Einheitenumrechner":"Unit converter"}>
			<sl-select size="small" hoist .value=${this.quantity} @sl-change=${n=>{this.quantity=n.currentTarget.value,[this.from,this.to]=$c(this.quantity)}}>
				${gi(t?"Gr\xF6\xDFe":"Quantity")}
				${Mg.map((n,o)=>y`<sl-option value=${n}>${e[o]}</sl-option>`)}</sl-select>
			<sl-input size="small" inputmode="decimal" .value=${this.amount} @sl-input=${n=>{this.amount=n.currentTarget.value}}>
				${gi(t?"Wert":"Value")}
			</sl-input>
			<div class="unit-pair">
				<sl-select size="small" hoist .value=${this.from}
					@sl-change=${n=>this.from=n.currentTarget.value}>
					${gi(t?"Von":"From")}${r}</sl-select>
				<sl-button type="button" size="small" aria-label=${t?"Einheiten tauschen":"Swap units"}
					@click=${()=>{[this.from,this.to]=[this.to,this.from]}}>⇄</sl-button>
				<sl-select size="small" hoist .value=${this.to}
					@sl-change=${n=>this.to=n.currentTarget.value}>
					${gi(t?"Nach":"To")}${r}</sl-select>
			</div>
			<output class="conversion-result" aria-live="polite">${s===void 0?"\u2014":y`${this.renderNumber(_c(s))} ${this.to}`}</output>
			${s===void 0?C:y`<sl-button type="button" size="small" @click=${()=>{this.calculation={expression:"",result:s},this.mode="calculate",this.updateComplete.then(()=>this.surface?.focus({preventScroll:!0}))}}>${t?"Im Rechner verwenden":"Use in calculator"}</sl-button>`}
		</section>`}render(){const t=(e,i)=>y`
			<sl-button type="button" size="small" variant=${this.mode===e?"primary":"default"}
				aria-pressed=${this.mode===e} @click=${()=>{this.mode=e}}>${i}</sl-button>`;return y`<div class="applet" contenteditable="false" data-ww-capture-selection="false">
			<sl-button-group class="mode" label=${this.german?"Modus":"Mode"}>
				${t("calculate",this.german?"Rechnen":"Calculate")}
				${t("convert",this.german?"Umrechnen":"Convert")}
			</sl-button-group>
			${this.mode==="calculate"?this.renderCalculator():this.renderConverter()}
		</div>`}renderCalculator(){const{expression:t,result:e,error:i}=this.calculation,s=i?this.pretty(t):e===void 0||!t?"":`${this.pretty(t)} =`,r=e===void 0?void 0:_c(e),n=i?this.labels[i]:this.pretty(r??(t||"0")),o=this.angle==="deg"?this.labels.degrees:this.labels.radians;return y`
			<section class="calculator" tabindex="0" aria-label=${this.labels.calculator} lang=${this.german?"de":"en"}
				data-ww-capture-selection="false" @keydown=${this.keyDown}>
				<div class="display" dir="ltr">
					<div class="display-top">
						${this.level==="scientific"?y`<sl-button class="angle" type="button" size="small" pill title=${o} @click=${this.changeAngle}>
							<span aria-hidden="true">${this.angle.toUpperCase()}</span><span class="sr-only">${o}</span>
						</sl-button>`:C}
						<span class="line tape" title=${s}>${s}</span>
					</div>
					<output class="line answer ${i?"error":""}" aria-live="polite" title=${n}>
						${r===void 0?n:this.renderNumber(r)}</output>
				</div>
				<div class="keys" dir="ltr">${this.keys.map(a=>this.renderKey(a))}</div>
			</section>
		`}};O=Wc(Ps),zs=new WeakMap,Ts=new WeakMap,Fs=new WeakMap,js=new WeakMap,Ls=new WeakMap,Ns=new WeakMap,Rs=new WeakMap,Ms=new WeakMap,pt(O,4,"calculation",Fc,X,zs),pt(O,4,"angle",Tc,X,Ts),pt(O,4,"mode",zc,X,Fs),pt(O,4,"quantity",Pc,X,js),pt(O,4,"from",Oc,X,Ls),pt(O,4,"to",Bc,X,Ns),pt(O,4,"amount",Sc,X,Rs),pt(O,4,"surface",Dc,X,Ms),X=pt(O,0,"WebwriterAppletCalculator",jc,X),Hs(X,"scopedElements",{"sl-button":B,"sl-button-group":xe,"sl-icon":G,"sl-spinner":as,"sl-input":k,"sl-select":D,"sl-option":tt,"sl-tag":Ct}),Hs(X,"styles",[Vg,Rg,M`
		:host {
			inline-size: 13rem;
			block-size: 21.5rem;
			resize: none;
			min-inline-size: min(10rem, 100%);
			min-block-size: 10rem;
		}

		.applet { flex: 1; min-inline-size: 0; display: flex; flex-direction: column; }
		.mode { align-self: start; margin: 4px 5px 0; }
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
	`]),R(O,1,X);export{X as WebwriterAppletCalculator};/*! Bundled license information:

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
