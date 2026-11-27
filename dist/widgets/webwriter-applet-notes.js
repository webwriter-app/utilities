var Hu=Object.create,Rt=Object.defineProperty,qu=Object.getOwnPropertyDescriptor,Gu=Object.getOwnPropertyNames,Ai=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),ot=t=>{throw TypeError(t)},$i=(t,e,i)=>e in t?Rt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Di=(t,e)=>Rt(t,"name",{value:e,configurable:!0}),f=(t,e)=>function(){return t&&(e=(0,t[Gu(t)[0]])(t=0)),e},p=(t,e)=>{for(var i in e)Rt(t,i,{get:e[i],enumerable:!0})},Ku=t=>[,,,Hu(t?.[Ai("metadata")]??null)],ki=["class","method","getter","setter","accessor","field","value","get","set"],yt=t=>t!==void 0&&typeof t!="function"?ot("Function expected"):t,Ju=(t,e,i,r,s)=>({kind:ki[t],name:e,metadata:r,addInitializer:n=>i._?ot("Already initialized"):s.push(yt(n||null))}),Zu=(t,e)=>$i(e,Ai("metadata"),t[3]),M=(t,e,i,r)=>{for(var s=0,n=t[e>>1],a=n&&n.length;s<a;s++)e&1?n[s].call(i):r=n[s].call(i,r);return r},Y=(t,e,i,r,s,n)=>{var a,o,u,d,v,l=e&7,h=!!(e&8),c=!!(e&16),w=l>3?t.length+1:l?h?1:2:0,C=ki[l+5],$=l>3&&(t[w-1]=[]),x=t[w]||(t[w]=[]),k=l&&(!c&&!h&&(s=s.prototype),l<5&&(l>3||!c)&&qu(l<4?s:{get[i](){return Bi(this,n)},set[i](F){return Si(this,n,F)}},i));l?c&&l<4&&Di(n,(l>2?"set ":l>1?"get ":"")+i):Di(s,i);for(var N=r.length-1;N>=0;N--)d=Ju(l,i,u={},t[3],x),l&&(d.static=h,d.private=c,v=d.access={has:c?F=>Xu(s,F):F=>i in F},l^3&&(v.get=c?F=>(l^1?Bi:Yu)(F,s,l^4?n:k.get):F=>F[i]),l>2&&(v.set=c?(F,U)=>Si(F,s,U,l^4?n:k.set):(F,U)=>F[i]=U)),o=(0,r[N])(l?l<4?c?n:k[C]:l>4?void 0:{get:k.get,set:k.set}:s,d),u._=1,l^4||o===void 0?yt(o)&&(l>4?$.unshift(o):l?c?n=o:k[C]=o:s=o):typeof o!="object"||o===null?ot("Object expected"):(yt(a=o.get)&&(k.get=a),yt(a=o.set)&&(k.set=a),yt(a=o.init)&&$.unshift(a));return l||Zu(t,s),k&&Rt(s,i,k),c?l^4?n:k:s},_t=(t,e,i)=>$i(t,typeof e!="symbol"?e+"":e,i),ve=(t,e,i)=>e.has(t)||ot("Cannot "+i),Xu=(t,e)=>Object(e)!==e?ot('Cannot use the "in" operator on this value'):t.has(e),Bi=(t,e,i)=>(ve(t,e,"read from private field"),i?i.call(t):e.get(t)),ut=(t,e,i)=>e.has(t)?ot("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),Si=(t,e,i,r)=>(ve(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),Yu=(t,e,i)=>(ve(t,e,"access private method"),i),Oi={};p(Oi,{default:()=>ji});var ji,Qu=f({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){ji={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Fi={};p(Fi,{default:()=>zi});var zi,tl=f({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){zi={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Ti={};p(Ti,{default:()=>Pi});var Pi,el=f({"node_modules/@webwriter/widget/messages/settings/am.js"(){Pi={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),Ni={};p(Ni,{default:()=>Mi});var Mi,il=f({"node_modules/@webwriter/widget/messages/settings/ar.js"(){Mi={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),Li={};p(Li,{default:()=>Ri});var Ri,rl=f({"node_modules/@webwriter/widget/messages/settings/az.js"(){Ri={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),Ii={};p(Ii,{default:()=>Ui});var Ui,sl=f({"node_modules/@webwriter/widget/messages/settings/be.js"(){Ui={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Vi={};p(Vi,{default:()=>Wi});var Wi,nl=f({"node_modules/@webwriter/widget/messages/settings/bg.js"(){Wi={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Hi={};p(Hi,{default:()=>qi});var qi,al=f({"node_modules/@webwriter/widget/messages/settings/bn.js"(){qi={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),Gi={};p(Gi,{default:()=>Ki});var Ki,ol=f({"node_modules/@webwriter/widget/messages/settings/bs.js"(){Ki={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Ji={};p(Ji,{default:()=>Zi});var Zi,ul=f({"node_modules/@webwriter/widget/messages/settings/ca.js"(){Zi={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),Xi={};p(Xi,{default:()=>Yi});var Yi,ll=f({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){Yi={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),Qi={};p(Qi,{default:()=>tr});var tr,dl=f({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){tr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),er={};p(er,{default:()=>ir});var ir,cl=f({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){ir={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),rr={};p(rr,{default:()=>sr});var sr,hl=f({"node_modules/@webwriter/widget/messages/settings/cs.js"(){sr={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),nr={};p(nr,{default:()=>ar});var ar,pl=f({"node_modules/@webwriter/widget/messages/settings/cy.js"(){ar={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),or={};p(or,{default:()=>ur});var ur,fl=f({"node_modules/@webwriter/widget/messages/settings/da.js"(){ur={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),lr={};p(lr,{default:()=>dr});var dr,gl=f({"node_modules/@webwriter/widget/messages/settings/de.js"(){dr={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),cr={};p(cr,{default:()=>hr});var hr,vl=f({"node_modules/@webwriter/widget/messages/settings/dv.js"(){hr={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),pr={};p(pr,{default:()=>fr});var fr,ml=f({"node_modules/@webwriter/widget/messages/settings/el.js"(){fr={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),gr={};p(gr,{default:()=>vr});var vr,bl=f({"node_modules/@webwriter/widget/messages/settings/es.js"(){vr={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),mr={};p(mr,{default:()=>br});var br,wl=f({"node_modules/@webwriter/widget/messages/settings/et.js"(){br={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),wr={};p(wr,{default:()=>yr});var yr,yl=f({"node_modules/@webwriter/widget/messages/settings/eu.js"(){yr={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),_r={};p(_r,{default:()=>Cr});var Cr,_l=f({"node_modules/@webwriter/widget/messages/settings/fa.js"(){Cr={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),xr={};p(xr,{default:()=>Er});var Er,Cl=f({"node_modules/@webwriter/widget/messages/settings/fi.js"(){Er={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Ar={};p(Ar,{default:()=>$r});var $r,xl=f({"node_modules/@webwriter/widget/messages/settings/fil.js"(){$r={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),Dr={};p(Dr,{default:()=>kr});var kr,El=f({"node_modules/@webwriter/widget/messages/settings/fr.js"(){kr={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),Br={};p(Br,{default:()=>Sr});var Sr,Al=f({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Sr={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Or={};p(Or,{default:()=>jr});var jr,$l=f({"node_modules/@webwriter/widget/messages/settings/gl.js"(){jr={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Fr={};p(Fr,{default:()=>zr});var zr,Dl=f({"node_modules/@webwriter/widget/messages/settings/gu.js"(){zr={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),Tr={};p(Tr,{default:()=>Pr});var Pr,kl=f({"node_modules/@webwriter/widget/messages/settings/ha.js"(){Pr={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),Nr={};p(Nr,{default:()=>Mr});var Mr,Bl=f({"node_modules/@webwriter/widget/messages/settings/he.js"(){Mr={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),Lr={};p(Lr,{default:()=>Rr});var Rr,Sl=f({"node_modules/@webwriter/widget/messages/settings/hi.js"(){Rr={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),Ir={};p(Ir,{default:()=>Ur});var Ur,Ol=f({"node_modules/@webwriter/widget/messages/settings/hr.js"(){Ur={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Vr={};p(Vr,{default:()=>Wr});var Wr,jl=f({"node_modules/@webwriter/widget/messages/settings/hu.js"(){Wr={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),Hr={};p(Hr,{default:()=>qr});var qr,Fl=f({"node_modules/@webwriter/widget/messages/settings/hy.js"(){qr={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),Gr={};p(Gr,{default:()=>Kr});var Kr,zl=f({"node_modules/@webwriter/widget/messages/settings/id.js"(){Kr={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),Jr={};p(Jr,{default:()=>Zr});var Zr,Tl=f({"node_modules/@webwriter/widget/messages/settings/is.js"(){Zr={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),Xr={};p(Xr,{default:()=>Yr});var Yr,Pl=f({"node_modules/@webwriter/widget/messages/settings/it.js"(){Yr={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),Qr={};p(Qr,{default:()=>ts});var ts,Nl=f({"node_modules/@webwriter/widget/messages/settings/ja.js"(){ts={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),es={};p(es,{default:()=>is});var is,Ml=f({"node_modules/@webwriter/widget/messages/settings/jv.js"(){is={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),rs={};p(rs,{default:()=>ss});var ss,Ll=f({"node_modules/@webwriter/widget/messages/settings/ka.js"(){ss={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),ns={};p(ns,{default:()=>as});var as,Rl=f({"node_modules/@webwriter/widget/messages/settings/kk.js"(){as={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),os={};p(os,{default:()=>us});var us,Il=f({"node_modules/@webwriter/widget/messages/settings/km.js"(){us={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),ls={};p(ls,{default:()=>ds});var ds,Ul=f({"node_modules/@webwriter/widget/messages/settings/kn.js"(){ds={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),cs={};p(cs,{default:()=>hs});var hs,Vl=f({"node_modules/@webwriter/widget/messages/settings/ko.js"(){hs={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),ps={};p(ps,{default:()=>fs});var fs,Wl=f({"node_modules/@webwriter/widget/messages/settings/ku.js"(){fs={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),gs={};p(gs,{default:()=>vs});var vs,Hl=f({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){vs={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),ms={};p(ms,{default:()=>bs});var bs,ql=f({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){bs={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),ws={};p(ws,{default:()=>ys});var ys,Gl=f({"node_modules/@webwriter/widget/messages/settings/ky.js"(){ys={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),_s={};p(_s,{default:()=>Cs});var Cs,Kl=f({"node_modules/@webwriter/widget/messages/settings/la.js"(){Cs={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),xs={};p(xs,{default:()=>Es});var Es,Jl=f({"node_modules/@webwriter/widget/messages/settings/lb.js"(){Es={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),As={};p(As,{default:()=>$s});var $s,Zl=f({"node_modules/@webwriter/widget/messages/settings/lo.js"(){$s={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),Ds={};p(Ds,{default:()=>ks});var ks,Xl=f({"node_modules/@webwriter/widget/messages/settings/lt.js"(){ks={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),Bs={};p(Bs,{default:()=>Ss});var Ss,Yl=f({"node_modules/@webwriter/widget/messages/settings/lv.js"(){Ss={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),Os={};p(Os,{default:()=>js});var js,Ql=f({"node_modules/@webwriter/widget/messages/settings/mk.js"(){js={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Fs={};p(Fs,{default:()=>zs});var zs,td=f({"node_modules/@webwriter/widget/messages/settings/ml.js"(){zs={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),Ts={};p(Ts,{default:()=>Ps});var Ps,ed=f({"node_modules/@webwriter/widget/messages/settings/mn.js"(){Ps={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),Ns={};p(Ns,{default:()=>Ms});var Ms,id=f({"node_modules/@webwriter/widget/messages/settings/mr.js"(){Ms={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),Ls={};p(Ls,{default:()=>Rs});var Rs,rd=f({"node_modules/@webwriter/widget/messages/settings/ms.js"(){Rs={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),Is={};p(Is,{default:()=>Us});var Us,sd=f({"node_modules/@webwriter/widget/messages/settings/mt.js"(){Us={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),Vs={};p(Vs,{default:()=>Ws});var Ws,nd=f({"node_modules/@webwriter/widget/messages/settings/my.js"(){Ws={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),Hs={};p(Hs,{default:()=>qs});var qs,ad=f({"node_modules/@webwriter/widget/messages/settings/nb.js"(){qs={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Gs={};p(Gs,{default:()=>Ks});var Ks,od=f({"node_modules/@webwriter/widget/messages/settings/ne.js"(){Ks={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),Js={};p(Js,{default:()=>Zs});var Zs,ud=f({"node_modules/@webwriter/widget/messages/settings/nl.js"(){Zs={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),Xs={};p(Xs,{default:()=>Ys});var Ys,ld=f({"node_modules/@webwriter/widget/messages/settings/nn.js"(){Ys={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),Qs={};p(Qs,{default:()=>tn});var tn,dd=f({"node_modules/@webwriter/widget/messages/settings/no.js"(){tn={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),en={};p(en,{default:()=>rn});var rn,cd=f({"node_modules/@webwriter/widget/messages/settings/om.js"(){rn={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),sn={};p(sn,{default:()=>nn});var nn,hd=f({"node_modules/@webwriter/widget/messages/settings/or.js"(){nn={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),an={};p(an,{default:()=>on});var on,pd=f({"node_modules/@webwriter/widget/messages/settings/pa.js"(){on={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),un={};p(un,{default:()=>ln});var ln,fd=f({"node_modules/@webwriter/widget/messages/settings/pl.js"(){ln={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),dn={};p(dn,{default:()=>cn});var cn,gd=f({"node_modules/@webwriter/widget/messages/settings/ps.js"(){cn={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),hn={};p(hn,{default:()=>pn});var pn,vd=f({"node_modules/@webwriter/widget/messages/settings/pt.js"(){pn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),fn={};p(fn,{default:()=>gn});var gn,md=f({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){gn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),vn={};p(vn,{default:()=>mn});var mn,bd=f({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){mn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),bn={};p(bn,{default:()=>wn});var wn,wd=f({"node_modules/@webwriter/widget/messages/settings/ro.js"(){wn={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),yn={};p(yn,{default:()=>_n});var _n,yd=f({"node_modules/@webwriter/widget/messages/settings/ru.js"(){_n={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Cn={};p(Cn,{default:()=>xn});var xn,_d=f({"node_modules/@webwriter/widget/messages/settings/si.js"(){xn={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),En={};p(En,{default:()=>An});var An,Cd=f({"node_modules/@webwriter/widget/messages/settings/sk.js"(){An={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),$n={};p($n,{default:()=>Dn});var Dn,xd=f({"node_modules/@webwriter/widget/messages/settings/sl.js"(){Dn={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),kn={};p(kn,{default:()=>Bn});var Bn,Ed=f({"node_modules/@webwriter/widget/messages/settings/so.js"(){Bn={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),Sn={};p(Sn,{default:()=>On});var On,Ad=f({"node_modules/@webwriter/widget/messages/settings/sq.js"(){On={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),jn={};p(jn,{default:()=>Fn});var Fn,$d=f({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Fn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),zn={};p(zn,{default:()=>Tn});var Tn,Dd=f({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){Tn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Pn={};p(Pn,{default:()=>Nn});var Nn,kd=f({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){Nn={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),Mn={};p(Mn,{default:()=>Ln});var Ln,Bd=f({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){Ln={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Rn={};p(Rn,{default:()=>In});var In,Sd=f({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){In={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Un={};p(Un,{default:()=>Vn});var Vn,Od=f({"node_modules/@webwriter/widget/messages/settings/sv.js"(){Vn={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),Wn={};p(Wn,{default:()=>Hn});var Hn,jd=f({"node_modules/@webwriter/widget/messages/settings/sw.js"(){Hn={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),qn={};p(qn,{default:()=>Gn});var Gn,Fd=f({"node_modules/@webwriter/widget/messages/settings/ta.js"(){Gn={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),Kn={};p(Kn,{default:()=>Jn});var Jn,zd=f({"node_modules/@webwriter/widget/messages/settings/te.js"(){Jn={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),Zn={};p(Zn,{default:()=>Xn});var Xn,Td=f({"node_modules/@webwriter/widget/messages/settings/tg.js"(){Xn={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),Yn={};p(Yn,{default:()=>Qn});var Qn,Pd=f({"node_modules/@webwriter/widget/messages/settings/th.js"(){Qn={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),ta={};p(ta,{default:()=>ea});var ea,Nd=f({"node_modules/@webwriter/widget/messages/settings/ti.js"(){ea={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),ia={};p(ia,{default:()=>ra});var ra,Md=f({"node_modules/@webwriter/widget/messages/settings/tk.js"(){ra={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),sa={};p(sa,{default:()=>na});var na,Ld=f({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){na={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),aa={};p(aa,{default:()=>oa});var oa,Rd=f({"node_modules/@webwriter/widget/messages/settings/tr.js"(){oa={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),ua={};p(ua,{default:()=>la});var la,Id=f({"node_modules/@webwriter/widget/messages/settings/uk.js"(){la={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),da={};p(da,{default:()=>ca});var ca,Ud=f({"node_modules/@webwriter/widget/messages/settings/ur.js"(){ca={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),ha={};p(ha,{default:()=>pa});var pa,Vd=f({"node_modules/@webwriter/widget/messages/settings/uz.js"(){pa={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),fa={};p(fa,{default:()=>ga});var ga,Wd=f({"node_modules/@webwriter/widget/messages/settings/vi.js"(){ga={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),va={};p(va,{default:()=>ma});var ma,Hd=f({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){ma={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),ba={};p(ba,{default:()=>wa});var wa,qd=f({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){wa={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),ya={};p(ya,{default:()=>_a});var _a,Gd=f({"node_modules/@webwriter/widget/messages/settings/zh.js"(){_a={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Ca={};p(Ca,{default:()=>xa});var xa,Kd=f({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){xa={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Ea={};p(Ea,{default:()=>Aa});var Aa,Jd=f({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){Aa={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),It=globalThis,me=It.ShadowRoot&&(It.ShadyCSS===void 0||It.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,be=Symbol(),$a=new WeakMap,Da=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==be)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(me&&t===void 0){const i=e!==void 0&&e.length===1;i&&(t=$a.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&$a.set(e,t))}return t}toString(){return this.cssText}},Zd=t=>new Da(typeof t=="string"?t:t+"",void 0,be),L=(t,...e)=>{const i=t.length===1?t[0]:e.reduce((r,s,n)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[n+1],t[0]);return new Da(i,t,be)},ka=(t,e)=>{if(me)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of e){const r=document.createElement("style"),s=It.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=i.cssText,t.appendChild(r)}},Ba=me?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(const r of e.cssRules)i+=r.cssText;return Zd(i)})(t):t,{is:Xd,defineProperty:Yd,getOwnPropertyDescriptor:Qd,getOwnPropertyNames:tc,getOwnPropertySymbols:ec,getPrototypeOf:ic}=Object,Ut=globalThis,Sa=Ut.trustedTypes,rc=Sa?Sa.emptyScript:"",sc=Ut.reactiveElementPolyfillSupport,Ct=(t,e)=>t,lt={toAttribute(t,e){switch(e){case Boolean:t=t?rc:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},we=(t,e)=>!Xd(t,e),Oa={attribute:!0,type:String,converter:lt,reflect:!1,useDefault:!1,hasChanged:we};Symbol.metadata??=Symbol("metadata"),Ut.litPropertyMetadata??=new WeakMap;var dt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Oa){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(t,i,e);r!==void 0&&Yd(this.prototype,t,r)}}static getPropertyDescriptor(t,e,i){const{get:r,set:s}=Qd(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:r,set(n){const a=r?.call(this);s?.call(this,n),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Oa}static _$Ei(){if(this.hasOwnProperty(Ct("elementProperties")))return;const t=ic(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ct("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ct("properties"))){const e=this.properties,i=[...tc(e),...ec(e)];for(const r of i)this.createProperty(r,e[r])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[i,r]of e)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[e,i]of this.elementProperties){const r=this._$Eu(e,i);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const r of i)e.unshift(Ba(r))}else t!==void 0&&e.push(Ba(t));return e}static _$Eu(t,e){const i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ka(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,i);if(r!==void 0&&i.reflect===!0){const s=(i.converter?.toAttribute!==void 0?i.converter:lt).toAttribute(e,i.type);this._$Em=t,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,r=i._$Eh.get(t);if(r!==void 0&&this._$Em!==r){const s=i.getPropertyOptions(r),n=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:lt;this._$Em=r;const a=n.fromAttribute(e,s.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,e,i,r=!1,s){if(t!==void 0){const n=this.constructor;if(r===!1&&(s=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??we)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:r,wrapped:s},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),s!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,s]of i){const{wrapped:n}=s,a=this[r];n!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,s,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};dt.elementStyles=[],dt.shadowRootOptions={mode:"open"},dt[Ct("elementProperties")]=new Map,dt[Ct("finalized")]=new Map,sc?.({ReactiveElement:dt}),(Ut.reactiveElementVersions??=[]).push("2.1.2");var ye=globalThis,ja=t=>t,Vt=ye.trustedTypes,Fa=Vt?Vt.createPolicy("lit-html",{createHTML:t=>t}):void 0,_e="$lit$",q=`lit$${Math.random().toFixed(9).slice(2)}$`,Ce="?"+q,nc=`<${Ce}>`,Q=document,xt=()=>Q.createComment(""),Et=t=>t===null||typeof t!="object"&&typeof t!="function",xe=Array.isArray,za=t=>xe(t)||typeof t?.[Symbol.iterator]=="function",Ee=`[ 	
\f\r]`,At=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ta=/-->/g,Pa=/>/g,tt=RegExp(`>|${Ee}(?:([^\\s"'>=/]+)(${Ee}*=${Ee}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Na=/'/g,Ma=/"/g,La=/^(?:script|style|textarea|title)$/i,Ae=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),b=Ae(1),$e=Ae(2),ac=Ae(3),I=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),Ra=new WeakMap,et=Q.createTreeWalker(Q,129);function Ia(t,e){if(!xe(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Fa!==void 0?Fa.createHTML(e):e}var Ua=(t,e)=>{const i=t.length-1,r=[];let s,n=e===2?"<svg>":e===3?"<math>":"",a=At;for(let o=0;o<i;o++){const u=t[o];let d,v,l=-1,h=0;for(;h<u.length&&(a.lastIndex=h,v=a.exec(u),v!==null);)h=a.lastIndex,a===At?v[1]==="!--"?a=Ta:v[1]!==void 0?a=Pa:v[2]!==void 0?(La.test(v[2])&&(s=RegExp("</"+v[2],"g")),a=tt):v[3]!==void 0&&(a=tt):a===tt?v[0]===">"?(a=s??At,l=-1):v[1]===void 0?l=-2:(l=a.lastIndex-v[2].length,d=v[1],a=v[3]===void 0?tt:v[3]==='"'?Ma:Na):a===Ma||a===Na?a=tt:a===Ta||a===Pa?a=At:(a=tt,s=void 0);const c=a===tt&&t[o+1].startsWith("/>")?" ":"";n+=a===At?u+nc:l>=0?(r.push(d),u.slice(0,l)+_e+u.slice(l)+q+c):u+q+(l===-2?o:c)}return[Ia(t,n+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},De=class Iu{constructor({strings:e,_$litType$:i},r){let s;this.parts=[];let n=0,a=0;const o=e.length-1,u=this.parts,[d,v]=Ua(e,i);if(this.el=Iu.createElement(d,r),et.currentNode=this.el.content,i===2||i===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(s=et.nextNode())!==null&&u.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(const l of s.getAttributeNames())if(l.endsWith(_e)){const h=v[a++],c=s.getAttribute(l).split(q),w=/([.?@])?(.*)/.exec(h);u.push({type:1,index:n,name:w[2],strings:c,ctor:w[1]==="."?Wa:w[1]==="?"?Ha:w[1]==="@"?qa:$t}),s.removeAttribute(l)}else l.startsWith(q)&&(u.push({type:6,index:n}),s.removeAttribute(l));if(La.test(s.tagName)){const l=s.textContent.split(q),h=l.length-1;if(h>0){s.textContent=Vt?Vt.emptyScript:"";for(let c=0;c<h;c++)s.append(l[c],xt()),et.nextNode(),u.push({type:2,index:++n});s.append(l[h],xt())}}}else if(s.nodeType===8)if(s.data===Ce)u.push({type:2,index:n});else{let l=-1;for(;(l=s.data.indexOf(q,l+1))!==-1;)u.push({type:7,index:n}),l+=q.length-1}n++}}static createElement(e,i){const r=Q.createElement("template");return r.innerHTML=e,r}};function it(t,e,i=t,r){if(e===I)return e;let s=r!==void 0?i._$Co?.[r]:i._$Cl;const n=Et(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(t),s._$AT(t,i,r)),r!==void 0?(i._$Co??=[])[r]=s:i._$Cl=s),s!==void 0&&(e=it(t,s._$AS(t,e.values),s,r)),e}var Va=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,r=(t?.creationScope??Q).importNode(e,!0);et.currentNode=r;let s=et.nextNode(),n=0,a=0,o=i[0];for(;o!==void 0;){if(n===o.index){let u;o.type===2?u=new Wt(s,s.nextSibling,this,t):o.type===1?u=new o.ctor(s,o.name,o.strings,this,t):o.type===6&&(u=new Ga(s,this,t)),this._$AV.push(u),o=i[++a]}n!==o?.index&&(s=et.nextNode(),n++)}return et.currentNode=Q,r}p(t){let e=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},Wt=class Uu{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,i,r,s){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&e?.nodeType===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=it(this,e,i),Et(e)?e===y||e==null||e===""?(this._$AH!==y&&this._$AR(),this._$AH=y):e!==this._$AH&&e!==I&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):za(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==y&&Et(this._$AH)?this._$AA.nextSibling.data=e:this.T(Q.createTextNode(e)),this._$AH=e}$(e){const{values:i,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=De.createElement(Ia(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(i);else{const n=new Va(s,this),a=n.u(this.options);n.p(i),this.T(a),this._$AH=n}}_$AC(e){let i=Ra.get(e.strings);return i===void 0&&Ra.set(e.strings,i=new De(e)),i}k(e){xe(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let r,s=0;for(const n of e)s===i.length?i.push(r=new Uu(this.O(xt()),this.O(xt()),this,this.options)):r=i[s],r._$AI(n),s++;s<i.length&&(this._$AR(r&&r._$AB.nextSibling,s),i.length=s)}_$AR(e=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);e!==this._$AB;){const r=ja(e).nextSibling;ja(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},$t=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,r,s){this.type=1,this._$AH=y,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=y}_$AI(t,e=this,i,r){const s=this.strings;let n=!1;if(s===void 0)t=it(this,t,e,0),n=!Et(t)||t!==this._$AH&&t!==I,n&&(this._$AH=t);else{const a=t;let o,u;for(t=s[0],o=0;o<s.length-1;o++)u=it(this,a[i+o],e,o),u===I&&(u=this._$AH[o]),n||=!Et(u)||u!==this._$AH[o],u===y?t=y:t!==y&&(t+=(u??"")+s[o+1]),this._$AH[o]=u}n&&!r&&this.j(t)}j(t){t===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Wa=class extends $t{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===y?void 0:t}},Ha=class extends $t{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==y)}},qa=class extends $t{constructor(t,e,i,r,s){super(t,e,i,r,s),this.type=5}_$AI(t,e=this){if((t=it(this,t,e,0)??y)===I)return;const i=this._$AH,r=t===y&&i!==y||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==y&&(i===y||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Ga=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){it(this,t)}},oc={M:_e,P:q,A:Ce,C:1,L:Ua,R:Va,D:za,V:it,I:Wt,H:$t,N:Ha,U:qa,B:Wa,F:Ga},uc=ye.litHtmlPolyfillSupport;uc?.(De,Wt),(ye.litHtmlVersions??=[]).push("3.3.3");var lc=(t,e,i)=>{const r=i?.renderBefore??e;let s=r._$litPart$;if(s===void 0){const n=i?.renderBefore??null;r._$litPart$=s=new Wt(e.insertBefore(xt(),n),n,void 0,i??{})}return s._$AI(t),s},ke=globalThis,rt=class extends dt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=lc(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};rt._$litElement$=!0,rt.finalized=!0,ke.litElementHydrateSupport?.({LitElement:rt});var dc=ke.litElementPolyfillSupport;dc?.({LitElement:rt}),(ke.litElementVersions??=[]).push("4.2.2");function Ka(t,e){return Object.is(t,e)}var j=null,Dt=!1,Ht=1,qt=Symbol("SIGNAL");function ct(t){const e=j;return j=t,e}function cc(){return j}function hc(){return Dt}var Be={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Gt(t){if(Dt)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(j===null)return;j.consumerOnSignalRead(t);const e=j.nextProducerIndex++;if(ht(j),e<j.producerNode.length&&j.producerNode[e]!==t&&Se(j)){const i=j.producerNode[e];Kt(i,j.producerIndexOfThis[e])}j.producerNode[e]!==t&&(j.producerNode[e]=t,j.producerIndexOfThis[e]=Se(j)?Xa(t,j,e):0),j.producerLastReadVersion[e]=t.version}function pc(){Ht++}function Ja(t){if(!(!t.dirty&&t.lastCleanEpoch===Ht)){if(!t.producerMustRecompute(t)&&!bc(t)){t.dirty=!1,t.lastCleanEpoch=Ht;return}t.producerRecomputeValue(t),t.dirty=!1,t.lastCleanEpoch=Ht}}function Za(t){if(t.liveConsumerNode===void 0)return;const e=Dt;Dt=!0;try{for(const i of t.liveConsumerNode)i.dirty||gc(i)}finally{Dt=e}}function fc(){return j?.consumerAllowSignalWrites!==!1}function gc(t){t.dirty=!0,Za(t),t.consumerMarkedDirty?.call(t.wrapper??t)}function vc(t){return t&&(t.nextProducerIndex=0),ct(t)}function mc(t,e){if(ct(e),!(!t||t.producerNode===void 0||t.producerIndexOfThis===void 0||t.producerLastReadVersion===void 0)){if(Se(t))for(let i=t.nextProducerIndex;i<t.producerNode.length;i++)Kt(t.producerNode[i],t.producerIndexOfThis[i]);for(;t.producerNode.length>t.nextProducerIndex;)t.producerNode.pop(),t.producerLastReadVersion.pop(),t.producerIndexOfThis.pop()}}function bc(t){ht(t);for(let e=0;e<t.producerNode.length;e++){const i=t.producerNode[e],r=t.producerLastReadVersion[e];if(r!==i.version||(Ja(i),r!==i.version))return!0}return!1}function Xa(t,e,i){if(Oe(t),ht(t),t.liveConsumerNode.length===0){t.watched?.call(t.wrapper);for(let r=0;r<t.producerNode.length;r++)t.producerIndexOfThis[r]=Xa(t.producerNode[r],t,r)}return t.liveConsumerIndexOfThis.push(i),t.liveConsumerNode.push(e)-1}function Kt(t,e){if(Oe(t),ht(t),typeof ngDevMode<"u"&&ngDevMode&&e>=t.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${e} is out of bounds of ${t.liveConsumerNode.length} consumers)`);if(t.liveConsumerNode.length===1){t.unwatched?.call(t.wrapper);for(let r=0;r<t.producerNode.length;r++)Kt(t.producerNode[r],t.producerIndexOfThis[r])}const i=t.liveConsumerNode.length-1;if(t.liveConsumerNode[e]=t.liveConsumerNode[i],t.liveConsumerIndexOfThis[e]=t.liveConsumerIndexOfThis[i],t.liveConsumerNode.length--,t.liveConsumerIndexOfThis.length--,e<t.liveConsumerNode.length){const r=t.liveConsumerIndexOfThis[e],s=t.liveConsumerNode[e];ht(s),s.producerIndexOfThis[r]=e}}function Se(t){return t.consumerIsAlwaysLive||(t?.liveConsumerNode?.length??0)>0}function ht(t){t.producerNode??=[],t.producerIndexOfThis??=[],t.producerLastReadVersion??=[]}function Oe(t){t.liveConsumerNode??=[],t.liveConsumerIndexOfThis??=[]}function Ya(t){if(Ja(t),Gt(t),t.value===ze)throw t.error;return t.value}function wc(t){const e=Object.create(yc);e.computation=t;const i=()=>Ya(e);return i[qt]=e,i}var je=Symbol("UNSET"),Fe=Symbol("COMPUTING"),ze=Symbol("ERRORED"),yc={...Be,value:je,dirty:!0,error:null,equal:Ka,producerMustRecompute(t){return t.value===je||t.value===Fe},producerRecomputeValue(t){if(t.value===Fe)throw new Error("Detected cycle in computations.");const e=t.value;t.value=Fe;const i=vc(t);let r,s=!1;try{r=t.computation.call(t.wrapper),s=e!==je&&e!==ze&&t.equal.call(t.wrapper,e,r)}catch(n){r=ze,t.error=n}finally{mc(t,i)}if(s){t.value=e;return}t.value=r,t.version++}};function _c(){throw new Error}var Cc=_c;function xc(){Cc()}function Ec(t){const e=Object.create(Dc);e.value=t;const i=()=>(Gt(e),e.value);return i[qt]=e,i}function Ac(){return Gt(this),this.value}function $c(t,e){fc()||xc(),t.equal.call(t.wrapper,t.value,e)||(t.value=e,kc(t))}var Dc={...Be,equal:Ka,value:void 0};function kc(t){t.version++,pc(),Za(t)}var z=Symbol("node"),O;(t=>{class e{[z];#t(){}static{t.isState=s=>typeof s=="object"&&#t in s}constructor(s,n={}){const o=Ec(s)[qt];if(this[z]=o,o.wrapper=this,n){const u=n.equals;u&&(o.equal=u),o.watched=n[t.subtle.watched],o.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return Ac.call(this[z])}set(s){if(!(0,t.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(hc())throw new Error("Writes to signals not permitted during Watcher callback");const n=this[z];$c(n,s)}}t.State=e;class i{[z];#t(){}static{t.isComputed=s=>typeof s=="object"&&#t in s}constructor(s,n){const o=wc(s)[qt];if(o.consumerAllowSignalWrites=!0,this[z]=o,o.wrapper=this,n){const u=n.equals;u&&(o.equal=u),o.watched=n[t.subtle.watched],o.unwatched=n[t.subtle.unwatched]}}get(){if(!(0,t.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return Ya(this[z])}}t.Computed=i,(r=>{function s(l){let h,c=null;try{c=ct(null),h=l()}finally{ct(c)}return h}r.untrack=s;function n(l){if(!(0,t.isComputed)(l)&&!(0,t.isWatcher)(l))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return l[z].producerNode?.map(h=>h.wrapper)??[]}r.introspectSources=n;function a(l){if(!(0,t.isComputed)(l)&&!(0,t.isState)(l))throw new TypeError("Called introspectSinks without a Signal argument");return l[z].liveConsumerNode?.map(h=>h.wrapper)??[]}r.introspectSinks=a;function o(l){if(!(0,t.isComputed)(l)&&!(0,t.isState)(l))throw new TypeError("Called hasSinks without a Signal argument");const h=l[z].liveConsumerNode;return h?h.length>0:!1}r.hasSinks=o;function u(l){if(!(0,t.isComputed)(l)&&!(0,t.isWatcher)(l))throw new TypeError("Called hasSources without a Computed or Watcher argument");const h=l[z].producerNode;return h?h.length>0:!1}r.hasSources=u;class d{[z];#t(){}static{t.isWatcher=h=>#t in h}constructor(h){let c=Object.create(Be);c.wrapper=this,c.consumerMarkedDirty=h,c.consumerIsAlwaysLive=!0,c.consumerAllowSignalWrites=!1,c.producerNode=[],this[z]=c}#e(h){for(const c of h)if(!(0,t.isComputed)(c)&&!(0,t.isState)(c))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...h){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(h);const c=this[z];c.dirty=!1;const w=ct(c);for(const C of h)Gt(C[z]);ct(w)}unwatch(...h){if(!(0,t.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#e(h);const c=this[z];ht(c);for(let w=c.producerNode.length-1;w>=0;w--)if(h.includes(c.producerNode[w].wrapper)){Kt(c.producerNode[w],c.producerIndexOfThis[w]);const C=c.producerNode.length-1;if(c.producerNode[w]=c.producerNode[C],c.producerIndexOfThis[w]=c.producerIndexOfThis[C],c.producerNode.length--,c.producerIndexOfThis.length--,c.nextProducerIndex--,w<c.producerNode.length){const $=c.producerIndexOfThis[w],x=c.producerNode[w];Oe(x),x.liveConsumerIndexOfThis[$]=w}}}getPending(){if(!(0,t.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[z].producerNode.filter(c=>c.dirty).map(c=>c.wrapper)}}r.Watcher=d;function v(){return cc()?.wrapper}r.currentComputed=v,r.watched=Symbol("watched"),r.unwatched=Symbol("unwatched")})(t.subtle||(t.subtle={}))})(O||(O={}));var Te=!1,Qa=new O.subtle.Watcher(()=>{Te||(Te=!0,queueMicrotask(()=>{Te=!1;for(const t of Qa.getPending())t.get();Qa.watch()}))}),Bc=Symbol("SignalWatcherBrand"),Sc=new FinalizationRegistry(t=>{t.unwatch(...O.subtle.introspectSources(t))}),to=new WeakMap;function Oc(t){return t[Bc]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),t):class extends t{constructor(){super(...arguments),this._$St=new Map,this._$So=new O.State(0),this._$Si=!1}_$Sl(){var e,i;const r=[],s=[];this._$St.forEach((a,o)=>{(a?.beforeUpdate?r:s).push(o)});const n=(e=this.h)===null||e===void 0?void 0:e.getPending().filter(a=>a!==this._$Su&&!this._$St.has(a));r.forEach(a=>a.get()),(i=this._$Su)===null||i===void 0||i.get(),n.forEach(a=>a.get()),s.forEach(a=>a.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new O.Computed(()=>{this._$So.get(),super.performUpdate()});const e=this.h=new O.subtle.Watcher(function(){const i=to.get(this);i!==void 0&&(i._$Si===!1&&(new Set(this.getPending()).has(i._$Su)?i.requestUpdate():i._$Sv()),this.watch())});to.set(e,this),Sc.register(this,e),e.watch(this._$Su),e.watch(...Array.from(this._$St).map(([i])=>i))}_$Sp(){if(this.h===void 0)return;let e=!1;this.h.unwatch(...O.subtle.introspectSources(this.h).filter(i=>{var r;const s=((r=this._$St.get(i))===null||r===void 0?void 0:r.manualDispose)!==!0;return s&&this._$St.delete(i),e||(e=!s),s})),e||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(e,i){var r;this._$S_();const s=new O.Computed(()=>{e()});return this.h.watch(s),this._$St.set(s,i),(r=i?.beforeUpdate)!==null&&r!==void 0&&r?O.subtle.untrack(()=>s.get()):this.updateComplete.then(()=>O.subtle.untrack(()=>s.get())),()=>{this._$St.delete(s),this.h.unwatch(s),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var G={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Jt=t=>(...e)=>({_$litDirective$:t,values:e}),Zt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},{I:jc}=oc,eo=t=>t,Fc=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e,io=t=>t.strings===void 0,ro=()=>document.createComment(""),kt=(t,e,i)=>{const r=t._$AA.parentNode,s=e===void 0?t._$AB:e._$AA;if(i===void 0){const n=r.insertBefore(ro(),s),a=r.insertBefore(ro(),s);i=new jc(n,a,t,t.options)}else{const n=i._$AB.nextSibling,a=i._$AM,o=a!==t;if(o){let u;i._$AQ?.(t),i._$AM=t,i._$AP!==void 0&&(u=t._$AU)!==a._$AU&&i._$AP(u)}if(n!==s||o){let u=i._$AA;for(;u!==n;){const d=eo(u).nextSibling;eo(r).insertBefore(u,s),u=d}}}return i},st=(t,e,i=t)=>(t._$AI(e,i),t),zc={},so=(t,e=zc)=>t._$AH=e,Tc=t=>t._$AH,Pe=t=>{t._$AR(),t._$AA.remove()},Bt=(t,e)=>{const i=t._$AN;if(i===void 0)return!1;for(const r of i)r._$AO?.(e,!1),Bt(r,e);return!0},Xt=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while(i?.size===0)},no=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),Mc(e)}};function Pc(t){this._$AN!==void 0?(Xt(this),this._$AM=t,no(this)):this._$AM=t}function Nc(t,e=!1,i=0){const r=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(e)if(Array.isArray(r))for(let n=i;n<r.length;n++)Bt(r[n],!1),Xt(r[n]);else r!=null&&(Bt(r,!1),Xt(r));else Bt(this,t)}var Mc=t=>{t.type==G.CHILD&&(t._$AP??=Nc,t._$AQ??=Pc)},Lc=class extends Zt{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),no(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Bt(this,t),Xt(this))}setValue(t){if(io(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}},Ne=!1,Me=new O.subtle.Watcher(async()=>{Ne||(Ne=!0,queueMicrotask(()=>{Ne=!1;for(const t of Me.getPending())t.get();Me.watch()}))}),Rc=class extends Lc{_$S_(){var t,e;this._$Sm===void 0&&(this._$Sj=new O.Computed(()=>{var i;const r=(i=this._$SW)===null||i===void 0?void 0:i.get();return this.setValue(r),r}),this._$Sm=(e=(t=this._$Sk)===null||t===void 0?void 0:t.h)!==null&&e!==void 0?e:Me,this._$Sm.watch(this._$Sj),O.subtle.untrack(()=>{var i;return(i=this._$Sj)===null||i===void 0?void 0:i.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(t){return O.subtle.untrack(()=>t.get())}update(t,[e]){var i,r;return(i=this._$Sk)!==null&&i!==void 0||(this._$Sk=(r=t.options)===null||r===void 0?void 0:r.host),e!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=e,this._$S_(),O.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},Ic=Jt(Rc),ao=t=>(e,...i)=>t(e,...i.map(r=>r instanceof O.State||r instanceof O.Computed?Ic(r):r)),L0=ao(b),R0=ao($e),I0=O.State,U0=O.Computed;function oo(t,e){return new Promise(i=>{let r=!1;const s=a=>{r||(r=!0,i(a))},n=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:e?.media,accept:e?.accept,resolve:s}});t.dispatchEvent(n),n.defaultPrevented||s(null)})}var Yt=t=>typeof t=="number"&&Number.isFinite(t),Qt=t=>typeof t=="string",uo=t=>typeof t=="boolean",lo=t=>Array.isArray(t)&&t.every(Yt),co=t=>{if(!t||typeof t!="object")return!1;const{columns:e,rows:i}=t;return Array.isArray(e)&&e.every(Qt)&&Array.isArray(i)&&i.every(r=>Array.isArray(r)&&r.every(s=>s===null||Qt(s)||Yt(s)))},ho={number:Yt,string:Qt,boolean:uo,series:lo,table:co};function Uc(t,e){return Object.hasOwn(ho,t)&&ho[t](e)}function Vc(t,e){const{accepts:i}=t;return!Array.isArray(i)||!i.length?!0:typeof e=="string"&&i.includes(e)}var po=["label","description","placeholder","confirm","disabledReason"],fo=["hidden","disabled","readOnly"],Wc={hidden:!1,disabled:!0,readOnly:!0},go=["options","children"];function Le(t){if(!t||typeof t!="object")return!1;const e=t;return po.some(i=>typeof e[i]=="function")||fo.some(i=>typeof e[i]=="function")||go.some(i=>Array.isArray(e[i])&&e[i].some(Le))}function vo(t,e){if(!Le(e))return e;const i={...e};for(const r of po)if(typeof i[r]=="function")try{i[r]=i[r](t)}catch{i[r]=void 0}for(const r of fo)if(typeof i[r]=="function"){let s;try{s=i[r](t)}catch{s=Wc[r]}i[r]=s===void 0?void 0:!!s}for(const r of go)Array.isArray(i[r])&&(i[r]=i[r].map(s=>vo(t,s)));return i}function mo(t){return!!t&&typeof t=="object"&&Object.values(t).some(Le)}function te(t,e){return mo(e)?Object.fromEntries(Object.entries(e).map(([i,r])=>[i,vo(t,r)])):e}var Hc=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Re(t){const e=t.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(e)&&!Hc.has(e)}var ee=new WeakMap,bo=["datapending","datachange","dataerror","datarelease"],wo=["contenteditable","lang","shared","id","standalone"];function Ie(t){for(let e=t;e;){const i=e.closest("[lang]");if(i)return i.getAttribute("lang")??"";const r=e.getRootNode();e=r instanceof ShadowRoot?r.host:null}return""}var qc=class{constructor(t,e={}){this.host=t,this.callbacks=e}#t;#e;#i;#n=new Set;#o;get lang(){return this.callbacks.language?.()??Ie(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(t){t===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",t)}getSnapshot=()=>{const t=this.dataBlock,e=this.#o,i=Object.fromEntries((this.callbacks.attributes?.()??[]).map(n=>[n,this.host.getAttribute(n)])),r=e&&Object.keys(i).length===Object.keys(e.attributes).length&&Object.entries(i).every(([n,a])=>e.attributes[n]===a),s={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:r?e.attributes:Object.freeze(i),data:t?.textContent??null,dataType:this.#m(t),dataBlock:t,dataSlot:t?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#x(t),dataError:this.#p};return e&&Object.entries(s).every(([n,a])=>e[n]===a)?e:this.#o=Object.freeze(s)};subscribe=t=>(this.#n.add(t),()=>{this.#n.delete(t)});#r(t,e){this.callbacks.update?.(t,e),this.#n.forEach(i=>i())}attributeChanged(t,e,i){e!==i&&(t==="lang"||t==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(t)&&this.#r(t,e)):t==="shared"||t==="id"?(this.#d=null,this.host.isConnected?this.#v():this.callbacks.attributes?.().includes(t)&&this.#r(t,e)):this.#r(t,e))}contextChanged(){const t=this.lang,e=this.editable;if(t!==this.#e){const i=this.#e;this.#e=t,this.#r("lang",i)}if(e!==this.#i){const i=this.#i;this.#i=e,this.#r("editable",i)}}get dataBlock(){const t=Array.from(this.host.children).filter(e=>e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.localName==="script"&&Re(e.type)&&!e.hasAttribute("src"));return t.find(e=>this.#s(e))??t[0]??null}#s(t){return!!t&&t.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(t.type)}#a(t){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),t?.type,t?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(e=>e.nodeType===7&&e.nodeName==="ww-grouping").map(e=>e.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#m(this.dataBlock)}#m(t){return t?.type??this.host.constructor.dataType}#u;#f;#d=null;#C;#c=!1;#g;#h="local";#l=!1;#b;#p=null;get dataReady(){return this.#x(this.dataBlock)}#x(t){if(!this.host.isConnected)return!1;if(!this.#s(t))return!0;const e=this.#a(t);return t===this.#u&&this.#f===e&&(!this.#c||t===this.#d&&this.#C===e)}#y(t=this.dataBlock){return{block:t,mode:this.#h}}#v(){if(!(!this.host.isConnected||this.#l)){this.#l=!0;try{const t=this.dataBlock,e=this.#a(t);if(t!==this.#u||e!==this.#f){if(this.#u=t,this.#f=e,this.#d=null,this.#p=null,this.#c=!1,this.#h="local",this.#s(t)){const i=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,r=new i("datarequest",{bubbles:!0,cancelable:!0});t.dispatchEvent(r)||(this.#c=!0)}this.#c||this.#w("local")}else!this.#c&&this.data!==this.#g&&this.#w("local");this.#r("data")}finally{this.#l=!1}}}#w(t){this.#h=t,this.#d=this.dataBlock,this.#C=this.#a(this.#d),this.#g=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#y()),this.#r("data")}#E=t=>{const e=this.dataBlock;if(!this.host.isConnected||!e||t.target!==e||!this.#s(e))return;if(t.type==="datarelease"){this.#u=void 0,this.#v();return}const i=t.detail;this.#c=!0,this.#u=e,this.#f=this.#a(e),i?.mode?this.#h=i.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),t.type==="datachange"?this.#w(this.#h):(t.type==="datapending"?(this.#d=null,this.#p=null,this.callbacks.dataPending?.(this.#y(e))):(this.#p=new Error(i?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#y(e))),this.#r("data"))};setData(t,e,i={}){if(!Re(t))throw new TypeError(`'${t}' is not a data block type`);if(Object.keys(i).some(a=>a.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#v();const r=this.dataBlock;if(r&&this.#c&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const s=t==="application/json"?e.replace(/</g,"\\u003c"):e;if(/<\/script[\s/>]/i.test(s))throw new TypeError("Data blocks cannot contain a closing script tag");const n=r??this.host.ownerDocument.createElement("script");for(const[a,o]of Object.entries(i))n.setAttribute(a,o);n.type=t,n.textContent=s,r||this.host.append(n),this.#r("data")}connect(){const{host:t}=this;if(this.#t)return;const e=this.#t=t.ownerDocument,i=e.defaultView?.MutationObserver??MutationObserver;let r=ee.get(e);if(!r){const n=new Set,a=new i(()=>n.forEach(o=>o.contextChanged()));a.observe(e.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),r={runtimes:n,observer:a},ee.set(e,r)}r.runtimes.add(this),this.#e=void 0,this.contextChanged();const s=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const n of bo)s.addEventListener.call(t,n,this.#E);this.#b=new i(()=>this.#v()),this.#b.observe(t,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#u=void 0,this.#v()}disconnect(){const t=this.#t;if(!t)return;this.#t=void 0,this.#b?.disconnect(),this.#b=void 0;const e=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const r of bo)e.removeEventListener.call(this.host,r,this.#E);this.#d=null;const i=ee.get(t);i?.runtimes.delete(this),i&&!i.runtimes.size&&(i.observer.disconnect(),ee.delete(t))}},X=Jt(class extends Zt{constructor(t){if(super(t),t.type!==G.PROPERTY&&t.type!==G.ATTRIBUTE&&t.type!==G.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!io(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===I||e===y)return e;const i=t.element,r=t.name;if(t.type===G.PROPERTY){if(e===i[r])return I}else if(t.type===G.BOOLEAN_ATTRIBUTE){if(!!e===i.hasAttribute(r))return I}else if(t.type===G.ATTRIBUTE&&i.getAttribute(r)===e+"")return I;return so(t),e}}),yo=(t,e,i)=>{const r=new Map;for(let s=e;s<=i;s++)r.set(t[s],s);return r},Ue=Jt(class extends Zt{constructor(t){if(super(t),t.type!==G.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let r;i===void 0?i=e:e!==void 0&&(r=e);const s=[],n=[];let a=0;for(const o of t)s[a]=r?r(o,a):a,n[a]=i(o,a),a++;return{values:n,keys:s}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,r]){const s=Tc(t),{values:n,keys:a}=this.dt(e,i,r);if(!Array.isArray(s))return this.ut=a,n;const o=this.ut??=[],u=[];let d,v,l=0,h=s.length-1,c=0,w=n.length-1;for(;l<=h&&c<=w;)if(s[l]===null)l++;else if(s[h]===null)h--;else if(o[l]===a[c])u[c]=st(s[l],n[c]),l++,c++;else if(o[h]===a[w])u[w]=st(s[h],n[w]),h--,w--;else if(o[l]===a[w])u[w]=st(s[l],n[w]),kt(t,u[w+1],s[l]),l++,w--;else if(o[h]===a[c])u[c]=st(s[h],n[c]),kt(t,s[l],s[h]),h--,c++;else if(d===void 0&&(d=yo(a,c,w),v=yo(o,l,h)),d.has(o[l]))if(d.has(o[h])){const C=v.get(a[c]),$=C!==void 0?s[C]:null;if($===null){const x=kt(t,s[l]);st(x,n[c]),u[c]=x}else u[c]=st($,n[c]),kt(t,s[l],$),s[C]=null;c++}else Pe(s[h]),h--;else Pe(s[l]),l++;for(;c<=w;){const C=kt(t,u[w+1]);st(C,n[c]),u[c++]=C}for(;l<=h;){const C=s[l++];C!==null&&Pe(C)}return this.ut=a,so(t,u),I}}),_o={};p(_o,{compatibleControl:()=>ko,formatWidgetDuration:()=>xo,isRecord:()=>P,isWidgetFileFormat:()=>Zc,localizedText:()=>So,matchesWidgetFileFormat:()=>Xc,parseWidgetDuration:()=>Eo,readWidgetOption:()=>rh,validWidgetOptionValue:()=>sh,widgetActionRows:()=>ah,widgetActionState:()=>th,widgetConversionMethod:()=>oh,widgetDeclarations:()=>ih,widgetOptionAttribute:()=>$o,widgetOptionAttributeValue:()=>eh,widgetOptionControls:()=>Gc,widgetOptionDeclaration:()=>Oo,widgetOptionGroupState:()=>Yc,widgetOptionState:()=>Bo,widgetOptionType:()=>Ao,widgetOptionTypes:()=>Co,widgetOptionValue:()=>gt,widgetReferenceOption:()=>nh,widgetTreeLeaves:()=>ie});var Co=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],Gc=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],Kc=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,Jc=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function Zc(t){return typeof t=="string"&&(Kc.test(t)||Jc.test(t))}function Xc(t,e){const i=e.toLowerCase();return i.startsWith(".")?t.name.toLowerCase().endsWith(i):t.type.split(";",1)[0].trim().toLowerCase()===i}function xo(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(9).split("."),r=Number(e),s=Math.floor(r/3600),n=Math.floor(r/60)%60,a=i.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:n}:${String(r%60).padStart(2,"0")}${a?`.${a}`:""}`}function Eo(t){const e=t.trim().split(":");if(e.length>3||!e.every((s,n)=>(n===e.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(s)))return;const i=e.map(Number);if(i.slice(1).some(s=>s>=60))return;const r=i.reduce((s,n)=>s*60+n,0);return Number.isFinite(r)?r:void 0}var P=t=>!!t&&typeof t=="object"&&!Array.isArray(t),pt=t=>typeof t=="number"&&Number.isFinite(t)?t:void 0,ft=t=>typeof t=="string"?t:void 0,T=(t,e)=>{if(typeof t=="string")return t;if(!P(t))return;const i=Object.entries(t).filter(r=>typeof r[1]=="string");return So(Object.fromEntries(i),e)},Ve=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,e=>e.toUpperCase());function Ao(t){return t===Boolean?"boolean":t===Number?"number":t===Array?"array":t===Object?"object":t===String||t===void 0?"string":Co.includes(t)?t:"string"}function $o(t,e){return e.attribute===!1?null:typeof e.attribute=="string"?e.attribute:t.toLowerCase()}function gt(t,e=0){return t==null||e>8?null:typeof t=="string"||typeof t=="boolean"?t:typeof t=="number"?Number.isFinite(t)?t:null:Array.isArray(t)?t.slice(0,1e3).map(i=>gt(i,e+1)):P(t)&&Object.getPrototypeOf(t)===Object.prototype||P(t)&&Object.getPrototypeOf(t)===null?Object.fromEntries(Object.entries(t).slice(0,1e3).map(([i,r])=>[i,gt(r,e+1)])):null}var Do=(t,e)=>({...t.hidden===!0?{hidden:!0}:{},...t.disabled===!0?{disabled:!0}:{},...T(t.disabledReason,e)?{disabledReason:T(t.disabledReason,e)}:{}});function Yc(t,e,i){const r=P(e)?e:{};return{name:t,label:T(r.label,i)??Ve(t),...T(r.description,i)?{description:T(r.description,i)}:{},...r.collapsible===!0?{collapsible:!0}:{},...r.collapsed===!0?{collapsed:!0}:{},...r.advanced===!0?{advanced:!0}:{}}}var ko=(t,e,i)=>t==="boolean"?e==="checkbox"||e==="switch":t==="string"?e==="language":t==="number"?e==="input"||e==="range"||e==="duration":t==="select"?e==="select"||i===!0&&e==="tree"||!i&&(e==="radio"||e==="segmented"):!1;function Qc(t,e){const i=new Set;let r=1e3;const s=(n,a=0)=>a>8?[]:n.slice(0,Math.max(0,r)).flatMap(o=>{if(r--<=0||!P(o))return[];const u=T(o.label,e)??ft(o.value)??"Group",d=T(o.description,e),v={label:u,...d?{description:d}:{}};if(Array.isArray(o.children)){const l=s(o.children,a+1);return l.length?[{...v,children:l}]:[]}return typeof o.value!="string"||i.has(o.value)?[]:(i.add(o.value),[{...v,value:o.value}])});return s(t)}function ie(t){return t.flatMap(e=>e.children?ie(e.children):typeof e.value=="string"?[{value:e.value,label:e.label,...e.description?{description:e.description}:{}}]:[])}function Bo(t,e,i,r){const s=P(e)?e:{},n=Ao(s.type),a=n==="select"&&s.multiple===!0&&s.control==="tree"?Qc(Array.isArray(s.options)?s.options:[],r):void 0,o=a?ie(a):Array.isArray(s.options)?s.options.flatMap(d=>P(d)&&typeof d.value=="string"?[{value:d.value,label:T(d.label,r)??d.value,...T(d.description,r)?{description:T(d.description,r)}:{}}]:[]):void 0,u={...Do(s,r),name:t,type:n,label:T(s.label,r)??Ve(t),attribute:$o(t,s),value:gt(i),...n==="boolean"&&s.attribute!==!1&&s.inverted===!0?{inverted:!0}:{},description:T(s.description,r),placeholder:T(s.placeholder,r),multiline:s.multiline===!0||void 0,min:pt(s.min),max:pt(s.max),step:pt(s.step),pattern:ft(s.pattern),minlength:pt(s.minlength),maxlength:pt(s.maxlength),swatches:Array.isArray(s.swatches)?s.swatches.filter(d=>typeof d=="string"):void 0,media:n==="media"&&(s.media==="image"||s.media==="audio"||s.media==="video")?s.media:void 0,accept:n==="media"?ft(s.accept):void 0,multiple:s.multiple===!0||void 0,choices:o,tree:a,selector:n==="reference"?ft(s.selector):void 0,excludeSelf:n==="reference"&&typeof s.excludeSelf=="boolean"?s.excludeSelf:void 0,group:ft(s.group),control:ko(n,s.control,s.multiple)?s.control:void 0,unit:ft(s.unit),steps:n==="number"&&Array.isArray(s.steps)?[...new Set(s.steps.filter(d=>pt(d)!==void 0))].sort((d,v)=>d-v):void 0,readOnly:s.readOnly===!0||void 0};return Object.fromEntries(Object.entries(u).filter(([,d])=>d!==void 0))}function th(t,e,i){const r=P(e)?e:{},s=T(r.description,i);return{name:t,label:T(r.label,i)??Ve(t),...s?{description:s}:{},...Do(r,i),...typeof r.group=="string"?{group:r.group}:{},...typeof r.buttonGroup=="string"?{buttonGroup:r.buttonGroup}:{},...typeof r.icon=="string"?{icon:r.icon}:{},...r.intent==="default"||r.intent==="danger"?{intent:r.intent}:{},...T(r.confirm,i)?{confirm:T(r.confirm,i)}:{},...P(r.input)&&r.input.type==="file"?{input:{type:"file",...typeof r.input.accept=="string"?{accept:r.input.accept}:{},...r.input.multiple===!0?{multiple:!0}:{}}}:{}}}function eh(t,e,i=!1,r=!1){return t==="boolean"?e===!r?"":null:e===null||e===""?null:t==="object"||t==="array"||t==="select"&&i?JSON.stringify(e):String(e)}function So(t,e){if(typeof t=="string")return t;if(!t)return;const i=e.toLowerCase(),r=Object.keys(t).find(a=>a.toLowerCase()===i),s=i.split("-")[0],n=Object.keys(t).find(a=>a.toLowerCase()===s);return r&&t[r]||n&&t[n]||t._}function ih(t,e){const i=r=>{try{const s=t[r],n=P(s)?s:t.constructor[r];return P(n)?r==="convertFrom"||r==="convertTo"?n:te(t,n)??{}:{}}catch{return{}}};return e==="options"?{...i("dynamicOptions"),...i(e)}:i(e)}function Oo(t,e,i){if(!P(i)||typeof i.attribute=="string"||i.attribute===!1)return i;let r;try{r=t.constructor.elementProperties}catch{return i}const s=r instanceof Map?r.get(e):void 0;return P(s)?typeof s.attribute=="string"||s.attribute===!1?{...i,attribute:s.attribute}:s.state===!0?{...i,attribute:!1}:i:i}function rh(t,e,i,r){const s=Oo(t,e,i);let n=null;try{n=t[e]}catch{}const a=Bo(e,s,n,r);if(a.inverted&&a.attribute!==null)return{...a,value:!t.hasAttribute(a.attribute)};if(n!==void 0||a.attribute===null)return a;const o=t.getAttribute(a.attribute),u=a.type==="boolean"?o!==null:a.type==="number"&&o!==null?Number(o):o;return{...a,value:gt(u)}}function sh(t,e,i){if(e===null||e==="")return!0;if(t.type==="boolean")return typeof e=="boolean";if(t.type==="number")return typeof e=="number"&&Number.isFinite(e)&&(t.control!=="duration"||e>=0)&&(t.min===void 0||e>=t.min)&&(t.max===void 0||e<=t.max)&&(!t.steps?.length||t.steps.includes(e))&&(t.control!=="duration"||!t.step||t.step<=0||Math.abs((e-(t.min??0))/t.step-Math.round((e-(t.min??0))/t.step))<1e-7);if(t.type==="reference")return typeof e=="string"&&!!t.choices?.some(r=>r.value===e);if(t.type==="select"){let r=null;if(t.control==="tree")try{r=i[t.name]}catch{return!1}const s=n=>typeof n=="string"&&(t.control==="tree"?!!t.choices?.some(a=>a.value===n)||Array.isArray(r)&&r.includes(n):!t.choices?.length||t.choices.some(a=>a.value===n));return t.multiple?Array.isArray(e)&&e.every(s):s(e)}return!0}function nh(t,e,i,r,s=i){if(e.type!=="reference")return e;const n=new Map;s.querySelectorAll("[id]").forEach(a=>{a.id&&n.set(a.id,(n.get(a.id)??0)+1)});try{const a=Array.from(i.querySelectorAll(e.selector??"*")).flatMap(o=>{if(!r(o)||!o.id||n.get(o.id)!==1||e.excludeSelf!==!1&&o===t)return[];const u=o.getAttribute("aria-label")||o.getAttribute("title")||o.localName;return[{value:o.id,label:`${u} #${o.id}`}]});return{...e,choices:a,...typeof e.value=="string"&&e.value&&!a.some(o=>o.value===e.value)?{referenceMissing:!0}:{}}}catch{return{...e,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function ah(t){const e=[];for(const i of t){const r=e.at(-1);i.buttonGroup&&r?.[0].buttonGroup===i.buttonGroup?r.push(i):e.push([i])}return e}function oh(t,e){try{const i=typeof e=="string"?t[e]:e;return typeof i=="function"?i:void 0}catch{return}}var uh=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],lh=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),jo=t=>t.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function Fo(t){try{return new Intl.Locale(t).language}catch{return""}}function dh(t){const e=new Intl.DisplayNames([t],{type:"language",fallback:"none"});return e.resolvedOptions().locale.split("-")[0]===t.split("-")[0]?e.of(t):void 0}var re=[...uh].sort((t,e)=>t.name.localeCompare(e.name,"en",{sensitivity:"base"})).map(({code:t,name:e})=>{const i=dh(t),r=i&&jo(i)!==jo(e)&&!t.startsWith("en-")?`${e} (${i})`:e;return{value:t,label:r,description:t}}),ch=new Map(re.map(t=>[t.value,Fo(t.value)]));function hh(t=globalThis.navigator?.languages??[]){const e=new Set(t.map(Fo)),i=[],r=[];for(const s of re)(e.has(ch.get(s.value))?i:r).push(s);return!i.length||!r.length?re:[...i,{...r[0],dividerBefore:!0},...r.slice(1)]}function ph(t){const e=re.find(i=>i.value.toLowerCase()===t.toLowerCase());if(e)return e.label;try{return lh.of(t)??t}catch{return t}}var fh=globalThis.HTMLElement??class{},gh=class Vu extends fh{static observedAttributes=["label","value","placeholder","disabled"];#t;#e;#i;#n=new Map;constructor(){super();const e=this.attachShadow({mode:"open",delegatesFocus:!0}),i=this.ownerDocument,r=i.createElement("style");r.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#t=i.createElement("select"),this.#t.setAttribute("part","control"),this.#e=i.createElement("option"),this.#e.value="",this.#i=i.createElement("option"),this.#t.append(this.#e);for(const{value:s,label:n}of hh(i.defaultView?.navigator.languages)){const a=i.createElement("option");a.value=s,a.textContent=n,this.#n.set(s.toLowerCase(),s),this.#t.append(a)}this.#t.addEventListener("change",s=>{s.stopPropagation(),!this.disabled&&(this.value=this.#t.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),e.append(r,this.#t)}get label(){return this.getAttribute("label")??"Language"}set label(e){this.setAttribute("label",e)}get value(){return this.getAttribute("value")??""}set value(e){e?this.setAttribute("value",e):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(e){e===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",e)}connectedCallback(){for(const e of Vu.observedAttributes){if(!Object.hasOwn(this,e))continue;const i=Reflect.get(this,e);Reflect.deleteProperty(this,e),Reflect.set(this,e,i)}this.#t.setAttribute("aria-label",this.label),this.#t.disabled=this.disabled,this.#e.textContent=this.placeholder,this.#o()}attributeChangedCallback(e,i,r){i!==r&&(e==="value"?this.#o():e==="label"?this.#t.setAttribute("aria-label",this.label):e==="disabled"?this.#t.disabled=this.disabled:e==="placeholder"&&(this.#e.textContent=this.placeholder))}#o(){const e=this.value,i=this.#n.get(e.toLowerCase());e&&!i?(this.#i.value=e,this.#i.textContent=ph(e),this.#e.after(this.#i)):this.#i.remove(),this.#t.value=i??e}};function vh(){const t=globalThis.customElements;t&&!t.get("ww-language-picker")&&t.define("ww-language-picker",gh)}var zo=L`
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

`;function mh(t,e){if(t.type==="boolean")return e.checked;if(t.type==="select"&&t.multiple)return Array.from(e.selectedOptions,i=>i.value);if(t.type==="number"){if(!e.value.trim())return null;if(t.control!=="duration")return Number(e.value);const i=Eo(e.value),r=t.step&&t.step>0?(i-(t.min??0))/t.step:0;if(i===void 0||t.min!==void 0&&i<t.min||t.max!==void 0&&i>t.max||Math.abs(r-Math.round(r))>1e-7){e.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),e.reportValidity();return}return i}if(t.type==="object"||t.type==="array"){if(!e.value.trim())return null;try{return gt(JSON.parse(e.value))}catch{e.setCustomValidity("Enter valid JSON"),e.reportValidity();return}}return e.value}function To(t,e,i="",r){if(t.hidden)return y;const s=!!(t.disabled||t.readOnly),n=h=>{s||e(t.name,h)},a=h=>{if(s)return;const c=h.currentTarget;if("setCustomValidity"in c&&c.setCustomValidity(""),"checkValidity"in c&&!c.checkValidity()){c.reportValidity();return}const w=mh(t,c);w!==void 0&&n(w)},o=b`${t.description?b`<span class="develop-field-help">${t.description}</span>`:y}
    ${t.disabledReason&&s?b`<span class="develop-field-help">${t.disabledReason}</span>`:y}`,u=t.unit?b`<span class="widget-option-unit">${t.unit}</span>`:y,d=r?.label??b`<span class="develop-field-label" id=${`widget-${i}${t.name}`}>${t.label}</span>`;if(t.type==="boolean")return b`
    <label class="develop-field widget-option-checkbox" title=${t.disabledReason??t.description??""}>
      <input type="checkbox" class=${t.control==="switch"?"editor-switch":y} role=${t.control==="switch"?"switch":y}
        .checked=${t.value===!0} ?disabled=${s} @change=${a} />
      <span class="develop-field-label">${t.label}</span>${u}
    </label>${o}
  `;const v=t.value===null?"":typeof t.value=="object"?JSON.stringify(t.value,void 0,2):String(t.value);if(t.type==="select"&&t.control==="tree"){const h=new Set(Array.isArray(t.value)?t.value.filter($=>typeof $=="string"):[]),c=($,x)=>{const k=new Set(h);for(const N of $)x?k.add(N):k.delete(N);n([...k])},w=($,x,k)=>{const N=ie($).map(U=>U.value),F=N.filter(U=>h.has(U)).length;return b`<label><input type="checkbox" data-tree-group=${k??y} ?data-tree-select-all=${k===void 0}
        .checked=${N.length>0&&F===N.length} .indeterminate=${F>0&&F<N.length}
        ?disabled=${s||!N.length} @click=${U=>U.stopPropagation()}
        @change=${U=>c(N,U.currentTarget.checked)} />${x}</label>`},C=$=>b`<ul>${$.map(x=>b`<li>
      ${x.children?b`<details><summary>${w(x.children,x.label,x.label)}</summary>
        ${C(x.children)}</details>`:b`<label title=${x.description??""}>
        <input type="checkbox" data-value=${x.value} .checked=${h.has(x.value)} ?disabled=${s}
          @change=${k=>c([x.value],k.currentTarget.checked)} />${x.label}</label>`}
    </li>`)}</ul>`;return b`<div class="develop-field widget-option-field">${d}
      <div class="widget-option-tree" role="group" aria-label=${t.label}>
        ${w(t.tree??[],"Select all")}${C(t.tree??[])}
      </div>${o}</div>`}if(t.type==="select"&&(t.control==="radio"||t.control==="segmented")){const h=`widget-${i}${t.name}`;return b`<div class="develop-field widget-option-field">
      ${d}
      <div class=${t.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${t.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,t.choices?.length??1))}`:y}
        role="group" aria-labelledby=${h}>
        ${(t.choices??[]).map(c=>t.control==="radio"?b`
          <label><input type="radio" name=${h} value=${c.value} .checked=${t.value===c.value}
            ?disabled=${s} @change=${()=>n(c.value)} />${c.label}</label>`:b`
          <button type="button" aria-pressed=${t.value===c.value} title=${c.description??c.label}
            ?disabled=${s} @click=${()=>n(c.value)}>${c.label}</button>`)}
      </div>${u}${o}
    </div>`}let l;if(t.type==="number"&&t.control==="duration")l=b`<input type="text" data-duration aria-label=${t.label} inputmode="decimal" .value=${typeof t.value=="number"?xo(t.value):""}
      placeholder=${t.placeholder??"m:ss"} min=${t.min??0} max=${t.max??y} step=${t.step??y}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a} />`;else if(t.type==="reference"||t.type==="select"){const h=t.choices??[],c=!!(v&&!h.some(w=>w.value===v));l=r?b`<style-combobox .label=${t.label} .editable=${!1} .disabled=${s}
      .multiple=${!!t.multiple} .values=${Array.isArray(t.value)?t.value.map(String):[]}
      .value=${v} .placeholder=${t.placeholder??"Default"}
      .options=${[...t.multiple?[]:[{value:"",label:"Default"}],...!t.multiple&&c?[{value:v,label:t.type==="reference"?`Missing reference: #${v}`:v,disabled:t.type==="reference"}]:[],...h]}
      @combobox-change=${w=>{if(w.stopPropagation(),t.type==="reference"&&w.detail.value&&!h.some($=>$.value===w.detail.value))return;const C=w.detail.values??[];t.multiple?n(h.length?C.filter($=>h.some(x=>x.value===$)):C):n(w.detail.value||null)}}></style-combobox>`:b`<select aria-label=${t.label} ?multiple=${t.multiple} ?disabled=${s} @change=${a}>
      ${t.multiple?y:b`<option value="" .selected=${!v}>${t.placeholder??"Default"}</option>`}
      ${!t.multiple&&c?b`<option .value=${v} .selected=${!0} ?disabled=${t.type==="reference"}>${t.type==="reference"?`Missing reference: #${v}`:v}</option>`:y}
      ${h.map(w=>b`<option .value=${w.value}
        .selected=${Array.isArray(t.value)?t.value.includes(w.value):w.value===v}>${w.label}</option>`)}
    </select>`}else if(t.type==="number"&&t.control==="range"){const h=[...new Set(t.steps??[])].sort((C,$)=>C-$).filter(C=>(t.min===void 0||C>=t.min)&&(t.max===void 0||C<=t.max)),c=h.length>0,w=typeof t.value=="number"?t.value:t.min??h[0]??0;l=b`<input type="range" aria-label=${t.label} min=${c?0:t.min??0} max=${c?h.length-1:t.max??100}
      step=${c?1:t.step??1} .value=${String(c?Math.max(0,h.indexOf(w)):w)}
      aria-valuetext=${`${v}${t.unit?` ${t.unit}`:""}`} ?disabled=${s}
      @input=${C=>{const $=C.currentTarget;n(c?h[Number($.value)]:Number($.value))}} /><output>${v}</output>`}else if(r&&t.type==="number"&&t.control!=="input"){const h=t.steps?.length?t.steps:[t.min??0,(t.min??0)+(t.step??1),t.max??(t.min??0)+10*(t.step??1)],c=[...new Set(h)].filter(w=>(t.min===void 0||w>=t.min)&&(t.max===void 0||w<=t.max));l=b`<style-combobox .showValue=${!0} .label=${`${t.label}${t.unit?` (${t.unit})`:""}`} .value=${v}
      .unit=${t.unit??""} .disabled=${s} .placeholder=${t.placeholder??"Default"}
      .options=${c.map((w,C)=>({value:String(w),label:t.steps?.length?"Value":["Low","Medium","High"][C]}))}
      @combobox-change=${w=>{w.stopPropagation();const C=w.detail.value.trim(),$=Number(C),x=document.createElement("input");if(x.type="number",x.required=!0,t.min!==void 0&&(x.min=String(t.min)),t.max!==void 0&&(x.max=String(t.max)),x.step=t.step===void 0?"any":String(t.step),x.value=C,!C||Number.isFinite($)&&x.checkValidity()&&(!t.steps?.length||t.steps.includes($)))n(C?$:null);else{const k=w.currentTarget;k.value=v,k.close(!0)}}}></style-combobox>`}else t.type==="color"?l=r?b`<ribbon-combobox variant="color" .name=${`widget-${i}${t.name}`} .label=${t.label}
      .value=${r.safeColor(v)} .swatches=${t.swatches??[]} .disabled=${s}
      @ribbon-combobox-change=${h=>{h.stopPropagation(),n(h.detail.value||null)}}></ribbon-combobox>`:b`<input type="color" aria-label=${t.label} .value=${v}
      ?disabled=${s} @change=${a} />
      ${t.swatches?.length?b`<select aria-label=${`${t.label} presets`} ?disabled=${s} @change=${a}>
        <option value="" .selected=${!t.swatches.includes(v)}>Custom</option>
        ${t.swatches.map(h=>b`<option .value=${h} .selected=${h===v}>${h}</option>`)}
      </select>`:y}`:t.type==="media"?l=b`<div class="widget-option-media">
      <input type="url" aria-label=${t.label} .value=${v} placeholder=${t.placeholder??"https://\u2026"}
        ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a} />
      <button type="button" class="widget-option-media-pick" ?disabled=${s}
        @click=${async h=>{const c=h.currentTarget,w=r?.pickMedia?await r.pickMedia(t):await oo(c,{media:t.media,accept:t.accept});w!==null&&!s&&n(w)}}>Choose…</button>
      ${v&&!s?b`<button type="button" class="widget-option-media-clear" @click=${()=>n(null)}>Clear</button>`:y}
    </div>`:t.type==="object"||t.type==="array"?l=b`<textarea data-json aria-label=${t.label} spellcheck="false" .value=${v} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly} @change=${a}></textarea>`:t.type==="string"&&t.control==="language"?(vh(),l=b`<ww-language-picker .label=${t.label} .value=${v} .placeholder=${t.placeholder} .disabled=${s}
      @change=${h=>n(h.currentTarget.value||null)}></ww-language-picker>`):t.type==="string"&&t.multiline?l=b`<textarea aria-label=${t.label} .value=${v} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      minlength=${t.minlength??y} maxlength=${t.maxlength??y} @change=${a}></textarea>`:l=b`<input type=${t.type==="string"?"text":t.type} aria-label=${t.label} .value=${v} placeholder=${t.placeholder??""}
      ?disabled=${t.disabled} ?readonly=${t.readOnly}
      min=${t.min??y} max=${t.max??y} step=${t.step??(!r&&t.type==="number"?"any":y)}
      pattern=${t.pattern??y} minlength=${t.minlength??y} maxlength=${t.maxlength??y}
      @change=${a} />`;return b`<div class="develop-field widget-option-field">${d}
    <span class="widget-option-value">${l}${r&&t.type==="number"&&!t.control?y:u}</span>${o}</div>`}function Po(t,e,i,r,s){const n=t.filter(d=>!d.hidden),a=e.filter(d=>!d.hidden);if(!n.length&&!a.length)return y;const o=d=>b`
    ${n.filter(v=>(v.group||void 0)===d).map(r)}
    ${s(a.filter(v=>(v.group||void 0)===d))}`,u=[...i];for(const d of[...n,...a])d.group&&!u.some(v=>v.name===d.group)&&u.push({name:d.group,label:d.group});return b`<div class="widget-options">${o()}
    ${Ue(u.filter(d=>[...n,...a].some(v=>v.group===d.name)),d=>d.name,d=>b`
      <section class="widget-option-group" data-group=${d.name}>
        ${d.collapsible||d.advanced?b`<details .open=${!d.collapsed&&!d.advanced}>
          <summary>${d.label}</summary>
          ${d.description?b`<p class="develop-field-help">${d.description}</p>`:y}
          <div class="widget-option-group-fields">${o(d.name)}</div>
        </details>`:b`<strong>${d.label}</strong>
          ${d.description?b`<p class="develop-field-help">${d.description}</p>`:y}
          <div class="widget-option-group-fields">${o(d.name)}</div>`}
      </section>`)}
  </div>`}var No=Object.defineProperty,bh=Object.getOwnPropertyDescriptor,wh=Object.getOwnPropertyNames,yh=Object.prototype.hasOwnProperty,_h=(t,e)=>{for(var i in e)No(t,i,{get:e[i],enumerable:!0})},Mo=(t,e,i,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of wh(e))!yh.call(t,s)&&s!==i&&No(t,s,{get:()=>e[s],enumerable:!(r=bh(e,s))||r.enumerable});return t},Lo=(t,e,i)=>(Mo(t,e,"default"),i&&Mo(i,e,"default")),Ro={};_h(Ro,{BrowserWidgetResultStorage:()=>Uo,HttpWidgetResultStorage:()=>Wo,LitElementWw:()=>Zo,WidgetDrawer:()=>Eh,WidgetResultConflict:()=>vt,effectAccepts:()=>Vc,hasShape:()=>Uc,isBoolean:()=>uo,isDataBlockType:()=>Re,isNumber:()=>Yt,isSeries:()=>lo,isString:()=>Qt,isTable:()=>co,renderWidgetOptionField:()=>To,renderWidgetOptions:()=>Po,requestMedia:()=>oo,resolveDeclarations:()=>te,widgetOptionControlStyles:()=>zo,widgetResultEndpoint:()=>We});var B={};Lo(B,_o);var vt=class extends Error{constructor(){super("A newer result is already saved.")}};function se(t){return t==="application/json"||t==="application/xml"}function Io(t){if(t.type==="application/json")t.text.trim()&&JSON.parse(t.text);else{if(/<\/script[\s/>]/i.test(t.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(t.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var Uo=class{constructor(t,e){this.storage=t,this.key=e}async load(t){t.throwIfAborted();const e=this.storage.getItem(this.key);if(e===null)return null;const i=JSON.parse(e);if(!se(i?.type)||typeof i.text!="string")throw new Error("The browser result is invalid.");return{type:i.type,text:i.text,revision:e}}async save(t,e,i){if(i.throwIfAborted(),this.storage.getItem(this.key)!==e)throw new vt;const r=JSON.stringify(t);return this.storage.setItem(this.key,r),r}};function We(t,e){const i=new URL(t,e);if(!["http:","https:"].includes(i.protocol)||i.username||i.password||i.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return i}function Vo(t){const e=t.headers.get("ETag");return e&&/^"[!#-~\u0080-\u00ff]*"$/.test(e)?e:null}var Wo=class{constructor(t,e=globalThis.fetch.bind(globalThis)){this.request=e,this.endpoint=We(t.href,t.href)}endpoint;fetch(t,e){return this.request(this.endpoint.href,{...t,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([e,AbortSignal.timeout(15e3)])})}async load(t){const e=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},t);if(e.status===404)return null;if(e.status!==200)throw new Error(`Could not load the remote result (HTTP ${e.status}).`);const i=e.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!se(i))throw new Error("The endpoint must return a JSON or XML result.");const r=Vo(e);if(!r)throw new Error("The endpoint must return a strong ETag.");return{type:i,text:await e.text(),revision:r}}async save(t,e,i){const r=await this.fetch({method:"PUT",headers:{"Content-Type":t.type,...e===null?{"If-None-Match":"*"}:{"If-Match":e}},body:t.text},i);if(r.status===412)throw new vt;if(![200,201,204].includes(r.status))throw new Error(`Could not save the remote result (HTTP ${r.status}).`);const s=Vo(r);if(s)return s;const n=await this.load(i);if(n?.type===t.type&&n.text===t.text)return n.revision;throw new vt}};function Ch(t){const e=[];for(let n=t;n;){const a=n.getRootNode();if(n.id&&Array.from(a.querySelectorAll("[id]")).filter(o=>o.id===n.id).length===1)e.unshift(`#${n.id}`);else{const o=n.parentNode?.children;e.unshift(`${n.localName}:${o?Array.from(o).indexOf(n):0}`)}n.parentElement&&!e[0].startsWith("#")?n=n.parentElement:n="host"in a?a.host:null}const{origin:i,pathname:r,search:s}=new URL(t.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([i,r,s,e])}`}function Ho(t){return Array.from(t.children).find(e=>e.localName==="script"&&e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.getAttribute("slot")==="data"&&se(e.getAttribute("type"))&&!e.hasAttribute("src"))}var xh=class{constructor(t,e,i,r,s){this.block=t,this.type=e,this.defaults=i,this.storage=r,this.update=s,this.widget=t.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=t.textContent??"",t.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&Ho(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=t=>{t.target!==this.block||t.defaultPrevented||(t.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(t,e={}){this.block.dispatchEvent(new CustomEvent(t,{bubbles:!0,detail:{mode:"local",...e}}))}report(t,e){this.status={state:t,message:e},this.update(this.status),t==="loading"&&this.notify("datapending"),(t==="saving"||t==="saved"||t==="error"||t==="conflict")&&this.notify("datapersistence",{state:t==="saving"?"pending":t==="saved"?"saved":"error",message:e})}fail(t){if(this.controller.signal.aborted)return;const e=t instanceof Error?t.message:String(t);this.ready||this.notify("dataerror",{message:e}),this.report(t instanceof vt?"conflict":"error",e)}async load(){const t=this.controller.signal;this.report("loading");try{const e=await this.storage.load(t);if(t.aborted||!this.current)return;if(e&&e.type!==this.type)throw new Error("The saved result uses a different format.");e&&Io(e),this.revision=e?.revision??null;const i=e?.text??this.defaults;this.saved=this.type==="application/json"?i.replace(/</g,"\\u003c"):i;const r=this.block.textContent!==this.loadBase;!r&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),e&&r&&this.dirty?this.fail(new vt):(this.report(e?"saved":"ready"),this.flush())}catch(e){this.fail(e)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const t=this.block.textContent??"";t!==this.observed&&(this.observed=t,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const t=this.controller.signal;this.saving=!0;try{for(;!t.aborted&&this.current&&this.dirty;){const e={type:this.type,text:this.block.textContent??""};Io(e),this.report("saving");const i=await this.storage.save(e,this.revision,t);if(t.aborted||!this.current)return;this.revision=i,this.saved=e.text}!t.aborted&&this.status.state==="saving"&&this.report("saved")}catch(e){this.fail(e)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},qo=new WeakMap,Go={kind:"browser"},Eh=class extends rt{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[zo,L`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(t){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(e=>{const i=this.target;e.some(({target:r})=>r===i||r.parentNode===i||this.binding?.block.contains(r))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),t.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=t=>{t.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(t=this.target){return!!t&&t===this.target&&this.isConnected&&t.isConnected&&t.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const t=this.ownerDocument.defaultView?.localStorage;if(!t)throw new Error("Browser storage is unavailable.");return t}endpoint(t){if(!t.trim())throw new Error("Enter a storage endpoint.");return We(t.trim(),this.ownerDocument.baseURI).href}sync(){const t=this.target;if(!this.active(t)){this.setting!==void 0&&this.reset();return}const e=t.getAttribute("standalone").trim(),i=t.id;if(e!==this.setting||i!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=e,this.identity=i,this.key=Ch(t);let n=null;try{n=this.browserStorage().getItem(this.preferenceKey)}catch{}const a=n??e;this.draftKind=a?"http":"browser",this.draftUrl=a||e;try{this.destination=a?{kind:"http",url:this.endpoint(a)}:Go,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const r=Ho(t),s=r?.type;if(this.binding&&(this.binding.block!==r||this.binding.type!==s)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!r||!se(s)){this.defaults=void 0;return}if(this.defaults?.block!==r||this.defaults.type!==s){const n=qo.get(r),a=n?.type===s?n:{type:s,text:r.textContent??""};qo.set(r,a),this.defaults={block:r,...a}}!this.binding&&this.destination&&!this.status&&this.bind(r,s),this.binding?.changed()}bind(t,e){if(!(!this.destination||!this.defaults||!this.key))try{const i=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new Uo(this.browserStorage(),this.key):new Wo(new URL(this.destination.url)));this.binding=new xh(t,e,this.defaults.text,i,r=>{this.status=r,this.requestUpdate()})}catch(i){this.status={state:"error",message:this.message(i)},t.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=t=>{t.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(Go)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=t=>{t.preventDefault();const e=t.currentTarget.querySelector("#storage-url");if(!e)return;let i;try{i=this.endpoint(e.value)}catch(r){e.setCustomValidity(this.message(r)),e.reportValidity();return}this.switchStorage({kind:"http",url:i})&&(this.draftUrl=i),this.requestUpdate()};switchStorage(t){if(this.status?.state==="saving")return!1;if(t.kind===this.destination?.kind&&(t.kind==="browser"||this.destination.kind==="http"&&this.destination.url===t.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=t;try{this.browserStorage().setItem(this.preferenceKey,t.kind==="http"?t.url:"")}catch{}return this.sync(),!0}message(t){const e=t instanceof Error?t.message:String(t??"");return e.trim()?e:"The action could not be completed."}confirm(t){return this.ownerDocument.defaultView?.confirm?.(t)===!0}locale(t){return t.closest("[lang]")?.getAttribute("lang")??t.ownerDocument.documentElement.lang??"en"}option(t,e,i){const r=(0,B.readWidgetOption)(t,e,i,this.locale(t));return(0,B.widgetReferenceOption)(t,r,t.getRootNode(),s=>s.namespaceURI==="http://www.w3.org/1999/xhtml"&&s.localName.includes("-")&&s.matches(":defined"))}setOption=(t,e)=>{const i=this.target;if(!this.active(i))return;const r=(0,B.widgetDeclarations)(i,"options");if(!Object.hasOwn(r,t))return;const s=this.option(i,t,r[t]);if(s.hidden||s.disabled||s.readOnly||!(0,B.validWidgetOptionValue)(s,e,i)){this.requestUpdate();return}try{if(s.attribute===null)i[t]=e;else{const n=s.attribute.toLowerCase();if(n.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(n))throw new TypeError(`The ${n} attribute cannot be set as an option.`);const a=(0,B.widgetOptionAttributeValue)(s.type,e,s.multiple,s.inverted);if(a===null)i.removeAttribute(s.attribute);else{const o=a.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(n)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(o))throw new TypeError("The option contains an unsafe URL.");i.setAttribute(s.attribute,a)}}this.actionError=void 0}catch(n){this.actionError={name:"",message:this.message(n)}}this.requestUpdate()};action(t,e){const i=(0,B.widgetDeclarations)(t,"actions"),r=Object.hasOwn(i,e)?(0,B.widgetConversionMethod)(t,e):void 0;return r?{method:r,state:(0,B.widgetActionState)(e,i[e],this.locale(t))}:void 0}async run(t,e){if(this.running)return;const i=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await e()}catch(r){this.running===i&&(this.actionError={name:t,message:this.message(r)})}finally{this.running===i&&(this.running=void 0,this.requestUpdate())}}invoke=t=>{const e=this.target;if(!this.active(e)||this.running||this.fileSelection)return;const i=this.action(e,t);if(!i||i.state.hidden||i.state.disabled||i.state.confirm&&!this.confirm(i.state.confirm))return;const r=async s=>{const n=this.action(e,t);!this.active(e)||n?.method!==i.method||n.state.hidden||n.state.disabled||n.state.confirm!==i.state.confirm||JSON.stringify(n.state.input)!==JSON.stringify(i.state.input)||s&&!n.state.input?.multiple&&s.length!==1||await this.run(t,async()=>{s?await i.method.call(e,s):await i.method.call(e)})};i.state.input?this.pick({accept:i.state.input.accept??"",multiple:i.state.input.multiple,select:r}):r()};pick(t){const e=this.renderRoot.querySelector("input[type=file]");e.accept=t.accept,e.multiple=t.multiple===!0,e.value="",this.fileSelection=t;try{e.click()}catch(i){this.fileSelection=void 0,this.actionError={name:"",message:this.message(i)}}this.requestUpdate()}filePicked=t=>{const e=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!e||t.type==="cancel")return;const i=Array.from(t.currentTarget.files??[]);i.length&&e.select(i)};formats(t,e){return Object.entries((0,B.widgetDeclarations)(t,e)).filter(([i,r])=>(0,B.isWidgetFileFormat)(i)&&(0,B.widgetConversionMethod)(t,r)).map(([i])=>i)}convert(t,e,i){if(!this.active(t)||this.running||this.fileSelection)return;const r=()=>{const a=(0,B.widgetDeclarations)(t,e);return Object.hasOwn(a,i)?(0,B.widgetConversionMethod)(t,a[i]):void 0},s=r();if(!s)return;const n=async a=>this.run(`${e}:${i}`,async()=>{if(!this.active(t)||r()!==s)return;const o=a?.[0];if(e==="convertFrom"&&(!o||!(0,B.matchesWidgetFileFormat)(o,i)))throw new TypeError(`Choose a ${i} file to import.`);const u=o?t.outerHTML:null,d=await(o?s.call(t,o):s.call(t));if(!(!this.active(t)||r()!==s)){if(d===null||d===!1){if(o)throw new Error("The file could not be imported into the selected widget.");return}if(u!==null&&u!==t.outerHTML)throw new Error("The widget changed before the file could be imported.");if(o){if(typeof d!="function")throw new TypeError("A file importer must return a function that applies the imported content.");d.call(t)}else{const v=t.ownerDocument.defaultView;if(!(d instanceof v.File)||!d.name||!(0,B.matchesWidgetFileFormat)(d,i))throw new TypeError(`The widget must return a ${i} file.`);const l=v.URL.createObjectURL(d),h=t.ownerDocument.createElement("a");h.href=l,h.download=d.name,h.click(),v.setTimeout(()=>v.URL.revokeObjectURL(l),1e3)}}});e==="convertFrom"?this.pick({accept:i,select:n}):n()}renderActions(t){const e=i=>b`<div class="widget-action-item">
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
      <select id="storage-kind" .value=${X(this.draftKind)} ?disabled=${t} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?b`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${X(this.draftUrl)} @input=${e=>{const i=e.currentTarget;i.setCustomValidity(""),this.draftUrl=i.value}}>
        <button type="submit" ?disabled=${t}>Apply</button>
      </div>`:y}
    </form>`}render(){const t=this.target;if(!this.active(t))return y;const e=Object.entries((0,B.widgetDeclarations)(t,"options")).map(([a,o])=>this.option(t,a,o)),i=Object.keys((0,B.widgetDeclarations)(t,"actions")).flatMap(a=>{const o=this.action(t,a);return o?[o.state]:[]}),r=Object.entries((0,B.widgetDeclarations)(t,"optionGroups")).map(([a,o])=>(0,B.widgetOptionGroupState)(a,o,this.locale(t))),s=Po(e,i,r,a=>To(a,this.setOption),a=>this.renderActions(a)),n=this.renderConversions(t);return s===y&&n===y&&!this.defaults?y:b`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${s}${n}
        ${this.running?b`<span role="status">Working…</span>`:y}
        ${this.actionError&&!i.some(a=>a.name===this.actionError?.name)?b`<p class="error" role="alert">${this.actionError.message}</p>`:y}
        ${this.defaults?this.renderStorage():y}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};Lo(Ro,B);var Ko=new WeakMap,Jo=new WeakMap;function Ah(t){const e=t.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(e?.hostname??""))return;const i=t.constructor;let r=Jo.get(i);r||Jo.set(i,r=new Set);const s=t,n=a=>{if(!a||typeof a!="object")return!1;const o=Object.getPrototypeOf(a);return o===Object.prototype||o===null};for(const a of["permissions","options","actions","data","localize"]){if(r.has(a))continue;let o;try{const u=s[a];o=a==="data"?!Object.hasOwn(t,a):u===void 0||(a==="localize"?typeof u?.getLocale=="function"&&typeof u?.setLocale=="function":n(u)&&Object.values(u).every(n))}catch{o=!1}o||(r.add(a),console.warn(`<${t.localName}> uses "${a}" for a value that conflicts with the WebWriter widget API.`))}}var Zo=class extends Oc(rt){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const t=this.constructor;for(const e of["options","actions","permissions","optionGroups"])e in this||!mo(t[e])||Object.defineProperty(this,e,{configurable:!0,get:()=>te(this,t[e]),set:i=>Object.defineProperty(this,e,{value:i,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const t=this.constructor;let e=Ko.get(t);if(!e){e=new CustomElementRegistry;for(const[i,r]of Object.entries(t.scopedElements))e.define(i,r);Ko.set(t,e)}return e}createRenderRoot(){const t=this.constructor,e=this.registry,i=this.shadowRoot??this.attachShadow({...t.shadowRootOptions,customElementRegistry:e});ka(i,t.elementStyles),this.renderOptions.renderBefore??=i.firstChild;const r=i.customElementRegistry;return this.renderOptions.creationScope={importNode:(s,n)=>this.ownerDocument.importNode(s,{customElementRegistry:r,selfOnly:!n})},i}get editable(){return this.isContentEditable}get standalone(){return this.#t.standalone}set standalone(t){this.#t.standalone=t}get lang(){return Ie(this)}set lang(t){t==null?this.removeAttribute("lang"):this.setAttribute("lang",t)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...wo])]}attributeChangedCallback(t,e,i){super.attributeChangedCallback(t,e,i),wo.includes(t)&&this.#t.attributeChanged(t,e,i)}#t=new qc(this,{language:()=>this.lang,editable:()=>this.editable,update:(t,e)=>{if(this.requestUpdate(t,e),t==="lang"&&this.isConnected&&this.localize){const i=r=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:r}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),i)}catch(r){i(r)}}},dataPending:t=>this.dataPending(t),dataChanged:(t,e)=>this.dataChanged(t,e),dataError:(t,e)=>this.dataError(t,e)});get widgetRuntime(){return this.#t}languageChanged(){this.#t.contextChanged()}get data(){return this.#t.data}set data(t){this.setData(this.dataType??"text/plain",t??"")}get dataType(){return this.#t.dataType}get dataReady(){return this.#t.dataReady}dataPending(t){}dataChanged(t,e){}dataError(t,e){}setData(t,e,i={}){this.#t.setData(t,e,i)}#e=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),Ah(this),this.renderRoot.addEventListener("slotchange",this.#e),this.#t.connect()}disconnectedCallback(){this.#t.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#e),super.disconnectedCallback()}},$h=["permissions","options","actions","data","localize"];function Xo(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var Yo=new WeakMap;function nt(t,e,i){if(!Xo())return;const r=Yo.get(t)??Yo.set(t,new Set).get(t);r.has(e)||(r.add(e),console.warn(i))}function Dh(t,e){if(Xo())for(const i of $h){let r;try{r=t[i]}catch{continue}r===e&&nt(t.constructor,`member:${i}`,`<${t.localName}>: the public member "${i}" holds a module controller. The editor reads "${i}" as a declaration, so store the controller in a private field (#${i}).`)}}function kh(t,e,i){const r=new AbortController,s=new AbortController,n=new MutationObserver(()=>o()),a=()=>{n.disconnect(),s.abort()},o=()=>s.signal.aborted?!r.signal.aborted:e()?!0:(a(),r.abort(),!1);if(i?.aborted)a();else{for(let u=t;u;){n.observe(u,{attributes:!0});const d=u.getRootNode();u=d instanceof ShadowRoot?d.host:null}i?.addEventListener("abort",a,{once:!0,signal:s.signal}),o()}return{signal:r.signal,check:o}}var Qo=class{constructor(t,e={}){this.host=t,this.#t=e.root??(()=>t.shadowRoot)}#t;#e=null;#i=new Set;#n=new Set;get root(){const t=this.#t();if(!t)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return t}get connected(){return this.#e!==null}connect(){this.#e||(this.#e=new AbortController,Dh(this.host,this),this.onConnect())}disconnect(){const t=this.#e;t&&(this.#e=null,t.abort())}refresh(){if(this.#e){for(const t of[...this.#n])t.check();this.onRefresh()}}subscribe(t){return this.#i.add(t),()=>this.#i.delete(t)}onConnect(){}onRefresh(){}get signal(){if(!this.#e)throw new Error(`${this.constructor.name} is not connected`);return this.#e.signal}listen(t,e,i,r={}){t.addEventListener(e,i,{...r,signal:this.signal})}cleanup(t){this.signal.addEventListener("abort",t,{once:!0})}notify(){for(const t of[...this.#i])t()}whileAllowed(t,e){const i=e?AbortSignal.any([e,this.signal]):this.signal,r=kh(this.host,t,i);if(!i.aborted&&!r.signal.aborted){this.#n.add(r);const s=()=>this.#n.delete(r);i.addEventListener("abort",s,{once:!0}),r.signal.addEventListener("abort",s,{once:!0})}return r.signal}},Bh={no:"nb",nb:"no"},Sh={cnr:"sr-ME"},He=t=>t.trim().replace(/_/g,"-").toLowerCase();function qe(t,e,i){if(!t)return;const r=[];for(let a=t;a;a=a.includes("-")?a.slice(0,a.lastIndexOf("-")):"")r.push(a);const s=r[r.length-1];for(const a of r)if(a!==s||a===t){const o=e.get(a);if(o)return o}for(const a of r){const o=i?.get(a),u=o&&qe(He(o),e,null);if(u)return u}const n=[s];try{const a=new Intl.Locale(t).maximize(),o=a.script==="Aran"?"Arab":a.script,u=e.get(`${a.language}-${o}`.toLowerCase())??e.get(`${a.language}-${a.region}`.toLowerCase());if(u)return u;a.language!==s&&n.push(a.language)}catch{}for(const a of n){const o=e.get(a);if(o)return o}for(const a of n)for(const[o,u]of e)if(o.startsWith(`${a}-`))return u}function Oh(t,e,i,r={}){const s=new Map([e,...i].map(l=>[l.toLowerCase(),l])),n=new Map(Object.entries({...Sh,...r}).map(([l,h])=>[He(l),h])),a=He(t),o=qe(a,s,n);if(o)return o;const[u,...d]=a.split("-"),v=Bh[u];return v&&qe([v,...d].join("-"),s,n)||e}var Ge="en";function jh(t,e={}){const i={},r=new Map,s=new Map;for(const[n,a]of Object.entries(e))typeof a=="function"?r.set(n,a):i[n]=a;return{defaults:t,locales:Object.keys(e),catalogs:i,load(n){if(Object.hasOwn(i,n))return Promise.resolve(i[n]);const a=r.get(n);if(!a)return Promise.resolve(void 0);let o=s.get(n);return o||(o=new Promise(d=>d(a())).then(d=>i[n]=d.default).finally(()=>s.delete(n)),s.set(n,o)),o}}}function Fh(t){for(let e=t;e;){const i=e.widgetRuntime,r=i?i.lang:Ie(e);if(r||e.closest("[lang]"))return r;const s=e.getRootNode();e=s instanceof ShadowRoot?s.host:null}return""}function zh(t,e){return Oh(e,Ge,t.locales)}function Th(t,e,i){return{...t.defaults,...t.catalogs[e],...typeof i=="function"?i():i}}var ne=new WeakMap;function Ph(t,e){let i=ne.get(t);if(!i){const n=new Set,a=new MutationObserver(()=>{for(const o of[...n])o()});a.observe(t,{attributes:!0,attributeFilter:["lang"],subtree:!0}),ne.set(t,i={observer:a,listeners:n})}const{observer:r,listeners:s}=i;return s.add(e),()=>{s.delete(e),!(s.size>0||ne.get(t)!==i)&&(r.disconnect(),ne.delete(t))}}function tu(t,e){const i=[];for(let r=t;r;){const s=r.widgetRuntime,n=r.getRootNode();s&&i.push(s.subscribe(e)),(!s||n instanceof ShadowRoot)&&i.push(Ph(n,e)),r=n instanceof ShadowRoot?n.host:null}return()=>i.forEach(r=>r())}var Nh=class{#t;#e;#i;#n=null;#o=null;#r=new Set;#s;constructor(t,e,i){this.#t=t,this.#e=e,this.#i=i}get language(){return Fh(this.#t)}get locale(){const t=this.language;return this.#n?.language!==t&&(this.#n={language:t,locale:zh(this.#e,t)}),this.#n.locale}get loaded(){const t=this.locale;return t===Ge||Object.hasOwn(this.#e.catalogs,t)}get current(){const t=this.locale,e=this.#e.catalogs[t];if(e||this.#a(t),this.#o?.locale===t&&this.#o.catalog===e)return this.#o.table;const i=Th(this.#e,t,this.#i);return typeof this.#i!="function"&&(this.#o={locale:t,catalog:e,table:i}),i}follow(t){const e=()=>`${this.locale} ${this.loaded}`;let i=e();const r=()=>{this.#a(this.locale);const o=e();o!==i&&(i=o,t())},s=tu(this.#t,r),n=()=>{this.#s=void 0,r()},a=this.#t.ownerDocument.defaultView;return a?.addEventListener("online",n),this.#r.add(r),this.#s=void 0,this.#a(this.locale),()=>{this.#r.delete(r),a?.removeEventListener("online",n),s()}}#a(t){t===this.#s||t===Ge||Object.hasOwn(this.#e.catalogs,t)||(this.#s=t,this.#e.load(t).then(()=>[...this.#r].forEach(e=>e()),e=>{const i={locale:t,error:e};this.#t.dispatchEvent(new CustomEvent("localizationerror",{detail:i,bubbles:!0,composed:!0}))}))}},Mh={"af-NA":()=>Promise.resolve().then(()=>(Qu(),Oi)),"af-ZA":()=>Promise.resolve().then(()=>(tl(),Fi)),am:()=>Promise.resolve().then(()=>(el(),Ti)),ar:()=>Promise.resolve().then(()=>(il(),Ni)),az:()=>Promise.resolve().then(()=>(rl(),Li)),be:()=>Promise.resolve().then(()=>(sl(),Ii)),bg:()=>Promise.resolve().then(()=>(nl(),Vi)),bn:()=>Promise.resolve().then(()=>(al(),Hi)),bs:()=>Promise.resolve().then(()=>(ol(),Gi)),ca:()=>Promise.resolve().then(()=>(ul(),Ji)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(ll(),Xi)),ckb:()=>Promise.resolve().then(()=>(dl(),Qi)),"ckb-Arab":()=>Promise.resolve().then(()=>(cl(),er)),cs:()=>Promise.resolve().then(()=>(hl(),rr)),cy:()=>Promise.resolve().then(()=>(pl(),nr)),da:()=>Promise.resolve().then(()=>(fl(),or)),de:()=>Promise.resolve().then(()=>(gl(),lr)),dv:()=>Promise.resolve().then(()=>(vl(),cr)),el:()=>Promise.resolve().then(()=>(ml(),pr)),es:()=>Promise.resolve().then(()=>(bl(),gr)),et:()=>Promise.resolve().then(()=>(wl(),mr)),eu:()=>Promise.resolve().then(()=>(yl(),wr)),fa:()=>Promise.resolve().then(()=>(_l(),_r)),fi:()=>Promise.resolve().then(()=>(Cl(),xr)),fil:()=>Promise.resolve().then(()=>(xl(),Ar)),fr:()=>Promise.resolve().then(()=>(El(),Dr)),ga:()=>Promise.resolve().then(()=>(Al(),Br)),gl:()=>Promise.resolve().then(()=>($l(),Or)),gu:()=>Promise.resolve().then(()=>(Dl(),Fr)),ha:()=>Promise.resolve().then(()=>(kl(),Tr)),he:()=>Promise.resolve().then(()=>(Bl(),Nr)),hi:()=>Promise.resolve().then(()=>(Sl(),Lr)),hr:()=>Promise.resolve().then(()=>(Ol(),Ir)),hu:()=>Promise.resolve().then(()=>(jl(),Vr)),hy:()=>Promise.resolve().then(()=>(Fl(),Hr)),id:()=>Promise.resolve().then(()=>(zl(),Gr)),is:()=>Promise.resolve().then(()=>(Tl(),Jr)),it:()=>Promise.resolve().then(()=>(Pl(),Xr)),ja:()=>Promise.resolve().then(()=>(Nl(),Qr)),jv:()=>Promise.resolve().then(()=>(Ml(),es)),ka:()=>Promise.resolve().then(()=>(Ll(),rs)),kk:()=>Promise.resolve().then(()=>(Rl(),ns)),km:()=>Promise.resolve().then(()=>(Il(),os)),kn:()=>Promise.resolve().then(()=>(Ul(),ls)),ko:()=>Promise.resolve().then(()=>(Vl(),cs)),ku:()=>Promise.resolve().then(()=>(Wl(),ps)),"ku-Arab":()=>Promise.resolve().then(()=>(Hl(),gs)),"ku-Latn":()=>Promise.resolve().then(()=>(ql(),ms)),ky:()=>Promise.resolve().then(()=>(Gl(),ws)),la:()=>Promise.resolve().then(()=>(Kl(),_s)),lb:()=>Promise.resolve().then(()=>(Jl(),xs)),lo:()=>Promise.resolve().then(()=>(Zl(),As)),lt:()=>Promise.resolve().then(()=>(Xl(),Ds)),lv:()=>Promise.resolve().then(()=>(Yl(),Bs)),mk:()=>Promise.resolve().then(()=>(Ql(),Os)),ml:()=>Promise.resolve().then(()=>(td(),Fs)),mn:()=>Promise.resolve().then(()=>(ed(),Ts)),mr:()=>Promise.resolve().then(()=>(id(),Ns)),ms:()=>Promise.resolve().then(()=>(rd(),Ls)),mt:()=>Promise.resolve().then(()=>(sd(),Is)),my:()=>Promise.resolve().then(()=>(nd(),Vs)),nb:()=>Promise.resolve().then(()=>(ad(),Hs)),ne:()=>Promise.resolve().then(()=>(od(),Gs)),nl:()=>Promise.resolve().then(()=>(ud(),Js)),nn:()=>Promise.resolve().then(()=>(ld(),Xs)),no:()=>Promise.resolve().then(()=>(dd(),Qs)),om:()=>Promise.resolve().then(()=>(cd(),en)),or:()=>Promise.resolve().then(()=>(hd(),sn)),pa:()=>Promise.resolve().then(()=>(pd(),an)),pl:()=>Promise.resolve().then(()=>(fd(),un)),ps:()=>Promise.resolve().then(()=>(gd(),dn)),pt:()=>Promise.resolve().then(()=>(vd(),hn)),"pt-BR":()=>Promise.resolve().then(()=>(md(),fn)),"pt-PT":()=>Promise.resolve().then(()=>(bd(),vn)),ro:()=>Promise.resolve().then(()=>(wd(),bn)),ru:()=>Promise.resolve().then(()=>(yd(),yn)),si:()=>Promise.resolve().then(()=>(_d(),Cn)),sk:()=>Promise.resolve().then(()=>(Cd(),En)),sl:()=>Promise.resolve().then(()=>(xd(),$n)),so:()=>Promise.resolve().then(()=>(Ed(),kn)),sq:()=>Promise.resolve().then(()=>(Ad(),Sn)),sr:()=>Promise.resolve().then(()=>($d(),jn)),"sr-Cyrl":()=>Promise.resolve().then(()=>(Dd(),zn)),"sr-Latn":()=>Promise.resolve().then(()=>(kd(),Pn)),"sr-ME":()=>Promise.resolve().then(()=>(Bd(),Mn)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(Sd(),Rn)),sv:()=>Promise.resolve().then(()=>(Od(),Un)),sw:()=>Promise.resolve().then(()=>(jd(),Wn)),ta:()=>Promise.resolve().then(()=>(Fd(),qn)),te:()=>Promise.resolve().then(()=>(zd(),Kn)),tg:()=>Promise.resolve().then(()=>(Td(),Zn)),th:()=>Promise.resolve().then(()=>(Pd(),Yn)),ti:()=>Promise.resolve().then(()=>(Nd(),ta)),tk:()=>Promise.resolve().then(()=>(Md(),ia)),tpi:()=>Promise.resolve().then(()=>(Ld(),sa)),tr:()=>Promise.resolve().then(()=>(Rd(),aa)),uk:()=>Promise.resolve().then(()=>(Id(),ua)),ur:()=>Promise.resolve().then(()=>(Ud(),da)),uz:()=>Promise.resolve().then(()=>(Vd(),ha)),vi:()=>Promise.resolve().then(()=>(Wd(),fa)),"yue-Hans":()=>Promise.resolve().then(()=>(Hd(),va)),"yue-Hant":()=>Promise.resolve().then(()=>(qd(),ba)),zh:()=>Promise.resolve().then(()=>(Gd(),ya)),"zh-Hans":()=>Promise.resolve().then(()=>(Kd(),Ca)),"zh-Hant":()=>Promise.resolve().then(()=>(Jd(),Ea))},Lh=jh({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},Mh);function Rh(t,e){const i=new CSSStyleSheet;return i.replaceSync(e),t.adoptedStyleSheets=[i,...t.adoptedStyleSheets],Object.assign(()=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(s=>s!==i)},{sheet:i})}var eu="ww-permissionsrequest";function ae(t){if(!t||typeof t!="object")return!1;const e=Object.getPrototypeOf(t);return e===Object.prototype||e===null}function Ih(t){let e=t;for(let i=e.getRootNode();i instanceof ShadowRoot;i=e.getRootNode())e=i.host;return e}function Ke(t){let e;const i={provide:r=>e=r};return t.dispatchEvent(new CustomEvent(eu,{detail:i,bubbles:!0,composed:!0})),e}function Uh(t,e){return(Ke(t)??new Vh(Ih(t))).can(e)}var Vh=class extends Qo{#t;#e={editing:!1,granted:[]};#i;#n=null;#o="";constructor(t,e={}){super(t,e),this.#t=e}get names(){const t=Object.keys(this.#s);return t.includes("edit")?(nt(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),t.filter(e=>e!=="edit")):t}attributeOf(t){const e=this.#t.attribute?.(t);if(e)return e;const i=this.#s[t];if(ae(i)&&typeof i.attribute=="string")return i.attribute;const r=this.host.constructor.elementProperties,s=r instanceof Map?r.get(t):void 0,n=ae(s)?s.attribute:void 0;return typeof n=="string"?n:t.toLowerCase()}get editing(){return this.#t.editing?this.#t.editing():this.#i?this.#i.editing:this.#r?.editable??this.host.isContentEditable}can(t){return this.editing?!0:t==="edit"?!1:this.names.includes(t)?this.host.hasAttribute(this.attributeOf(t)):this.#i?.can(t)??!1}getSnapshot(){return this.#e}onConnect(){this.#i=this.#t.editing?void 0:Ke(this.host),this.#i&&this.cleanup(this.#i.subscribe(()=>this.#a(!0))),this.listen(this.host,eu,e=>{e.target===this.host&&(e.stopPropagation(),e.detail.provide(this))}),this.cleanup(Rh(this.root,"[data-ww-can][hidden] { display: none !important; }"));const t=this.#r;t&&this.cleanup(t.subscribe(()=>this.#a())),this.#n=new MutationObserver(()=>this.#a()),this.cleanup(()=>{this.#n?.disconnect(),this.#n=null,this.#o="",this.#i=void 0}),this.#a()}onRefresh(){this.#a()}get#r(){return this.host.widgetRuntime}get#s(){const t=this.host,e=t.permissions;if(ae(e))return e;const i=t.constructor.permissions;return ae(i)?i:{}}#a(t=!1){const e=this.names,i=["contenteditable",...e.map(o=>this.attributeOf(o))];this.#n&&i.join()!==this.#o&&(this.#o=i.join(),this.#n.observe(this.host,{attributeFilter:i}));const r=this.editing,s=e.filter(o=>this.host.hasAttribute(this.attributeOf(o))),n=this.#e,a=t||r!==n.editing||s.join()!==n.granted.join();a&&(this.#e={editing:r,granted:s});for(const o of this.root.querySelectorAll("[data-ww-can]")){const u=this.can(o.dataset.wwCan);o.dataset.wwCanMode==="disable"?o.inert===u&&(o.inert=!u):!!o.hidden===u&&(o.hidden=!u)}a&&this.notify()}},oe=new WeakMap;function Je(t,e,i){t.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:i}))}function Wh(t){const e=[];for(let i=t;i;)i=i instanceof ShadowRoot?i.host:i.parentNode,i&&e.push(i);return e}function iu(t,e){if(oe.get(t)!==e)return;oe.delete(t),e.watch?.disconnect();const i=t.isConnected?void 0:e.path.find(r=>r.isConnected);Je(t,"ww-transactionend"),i&&Je(i,"ww-transactionend",{host:t})}function Hh(t,e){if(!(e.watch||!t.isConnected)){e.watch=new MutationObserver(()=>{t.isConnected||iu(t,e)});for(const i of e.path)(i.nodeType===Node.DOCUMENT_NODE||i.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&e.watch.observe(i,{childList:!0,subtree:!0})}}function ru(t,e){let i=oe.get(t);i?i.depth++:(i={depth:1,path:Wh(t)},oe.set(t,i),Je(t,"ww-transactionstart"));const r=i,s=()=>{--r.depth===0&&iu(t,r)};let n;try{n=e()}catch(a){throw s(),a}return n instanceof Promise?(Hh(t,r),n.finally(s)):(s(),n)}var qh=["label","description","placeholder"],Ze=t=>typeof t.label=="function"||typeof t.description=="function"||!!t.children?.some(Ze);function K(t){const{type:e}=t;return e===Boolean||e==="boolean"?"boolean":e===Number||e==="number"?"number":e==="select"&&t.multiple===!0?"list":"string"}var Gh=Object.freeze([]);function at(t){const e=K(t);return t.default===void 0?e==="boolean"?!1:e==="list"?Gh:void 0:Ye(t,t.default)?.value??t.default}var Xe=t=>K(t)==="boolean"&&t.default===!0;function ue(t,e){const i=t.replace(/[A-Z]/g,r=>`-${r.toLowerCase()}`);return e.attribute??(Xe(e)?`no-${i}`:i)}function le(t){const e=i=>i.flatMap(r=>r.children?e(r.children):r.value===void 0?[]:[r]);return e(t.options??[])}function de(t,e){return typeof t!="object"||typeof e!="object"?t===e:t.length===e.length&&t.every((i,r)=>i===e[r])}var su=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,nu=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,au={date:new RegExp(`^${su}$`),time:new RegExp(`^${nu}$`),"datetime-local":new RegExp(`^${su}T${nu}$`),color:/^#[0-9a-f]{6}$/};function Kh(t,e){const{type:i,pattern:r,minlength:s,maxlength:n}=t;if(typeof i=="string"&&au[i]&&!au[i].test(e)||s!==void 0&&e.length<s||n!==void 0&&e.length>n)return!1;if(i==="select"){const a=le(t);if(a.length&&!a.some(o=>o.value===e))return!1}if(r===void 0)return!0;try{return new RegExp(`^(?:${r})$`,"v").test(e)}catch{return!0}}function Jh(t,e){const{steps:i,control:r}=t,s=t.min??(r==="duration"?0:-1/0),n=Math.min(Math.max(e,s),t.max??1/0);return i?.length?i.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a):n}function Ye(t,e){switch(K(t)){case"boolean":return typeof e=="boolean"?{value:e}:null;case"number":{const i=typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):NaN;return Number.isFinite(i)?{value:Jh(t,i)}:null}case"list":{if(!Array.isArray(e)||!e.every(s=>typeof s=="string"))return null;const i=le(t).map(s=>s.value);if(i.length&&!e.every(s=>i.includes(s)))return null;const r=i.length?i.filter(s=>e.includes(s)):[...new Set(e)];return{value:Object.freeze(r)}}default:{if(typeof e!="string"&&typeof e!="number")return null;const i=t.type==="color"?String(e).toLowerCase():String(e);return Kh(t,i)?{value:i}:null}}}var Qe=t=>t==null||t==="";function ce(t,e,i=at(t)){if(Qe(e))return at(t);const r=Ye(t,e);return r?r.value:i}function ou(t,e){const i=K(t);if(i==="boolean")return e!==null!==Xe(t);if(i!=="list"||Qe(e))return ce(t,e);let r;try{r=JSON.parse(e)}catch{return at(t)}if(!Array.isArray(r))return at(t);const s=le(t).map(n=>n.value);return ce(t,r.filter(n=>typeof n=="string"&&(!s.length||s.includes(n))))}function uu(t,e){const i=ce(t,e);return i===void 0||de(i,at(t))?null:typeof i=="boolean"?"":typeof i=="object"?JSON.stringify(i):String(i)}function he(t,e){if(typeof t!="object")return t;const i=Object.keys(t),r=n=>i.find(a=>a.toLowerCase()===n),s=r(e.toLowerCase())??r(e.toLowerCase().split("-")[0])??"_";return t[s]??t._}function lu(t){if(!Number.isFinite(t)||t<0)return"";const[e,i=""]=t.toFixed(3).split("."),r=Number(e),s=Math.floor(r/3600),n=Math.floor(r/60)%60,a=i.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:String(n)}:${String(r%60).padStart(2,"0")}${a?`.${a}`:""}`}function Zh(t){const e=t.trim().split(":"),i=(s,n)=>(n===e.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(s);if(e.length>3||!e.every(i))return;const r=e.map(Number);if(!r.slice(1).some(s=>s>=60))return r.reduce((s,n)=>s*60+n,0)}var Xh=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,du=/^(text|search|url|tel|email|password|textarea)$/,ti=t=>t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement,ei=(t,e)=>e.control==="duration"&&du.test(t.type),ii=(t,e)=>t.type==="range"&&!!e.steps?.length,Yh=(t,e)=>t.type==="radio"||t.type==="checkbox"&&e!=="boolean";function St(t,e,i){t.getAttribute(e)!==i&&t.setAttribute(e,i)}function Qh(t,e,i,r){const s=K(e);if(t instanceof HTMLSelectElement&&s==="list")return{value:[...t.selectedOptions].map(a=>a.value)};if(t.type==="checkbox"){const a=t;if(s==="boolean")return{value:a.checked};if(s!=="list")return a.checked?{value:a.value}:{value:null};const o=(Array.isArray(i)?i:[]).filter(u=>u!==a.value);return{value:a.checked?[...o,a.value]:o}}if(t.type==="radio")return t.checked?{value:t.value}:void 0;if(s==="list")return;if(s!=="number")return{value:t.value};if(t.value.trim()==="")return r?{value:null}:void 0;if(ii(t,e))return{value:e.steps[Number(t.value)]};const n=ei(t,e)?Zh(t.value):Number(t.value);return n===void 0||Number.isNaN(n)?void 0:{value:n}}function cu(t,e,i){const r=K(e),s=Array.isArray(i)?i:[];if(t instanceof HTMLSelectElement&&r==="list")for(const n of t.options)n.selected=s.includes(n.value);else if(t.type==="checkbox"||t.type==="radio"){const n=t;n.checked=r==="boolean"?i===!0:r==="list"?s.includes(n.value):n.value===String(i??"")}else{let n=String(i??"");typeof i=="number"&&ii(t,e)?n=String(e.steps.indexOf(i)):typeof i=="number"&&ei(t,e)&&(n=lu(i)),t.value!==n&&(t.value=n)}}function t0(t){if(t.hasAttribute("aria-labelledby"))return!0;for(const e of t.labels??[]){const i=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let r=i.nextNode();r;r=i.nextNode())if(!t.contains(r)&&r.nodeValue?.trim())return!0}return!1}var e0=new Set([Object,Array,"object","array"]),i0=class extends Qo{#t;#e;#i={values:{},disabled:{}};#n="";#o=new Map;#r=new WeakMap;#s=null;#a=new Map;#m=!1;constructor(t,e={}){super(t,e),this.#t=e,this.#e=new Nh(t,Lh,e.messages)}get declarations(){return this.#t.declarations??this.host.constructor.settings??{}}get language(){return this.#e.language}get(t){const e=this.declarations[t];if(!e)return;const i=this.host.getAttribute(ue(t,e)),r=this.#o.get(t);if(r&&r.text===i)return r.value;const s=ou(e,i);return this.#o.set(t,{text:i,value:s}),s}set(t,e){const i=this.declarations[t];if(!i)return!1;const r=Qe(e)?{value:at(i)}:Ye(i,e);if(!r)return!1;if(de(r.value,this.get(t)))return!0;const s=ue(t,i),n=uu(i,r.value),{rendered:a}=this.#t;return ru(this.host,()=>(n===null?this.host.removeAttribute(s):this.host.setAttribute(s,n),a?.())),!0}disabledOf(t){const e=this.declarations[t]?.disabled;return e?.(this.host)||!1}labelOf(t,e){const i=this.declarations[t];if(e===void 0)return he(this.#u(i?.label),this.language)??t;const r=i?le(i).find(s=>s.value===e):void 0;return he(this.#u(r?.label),this.language)??e}#u(t){return typeof t=="function"?t(this.host):t}#f(t){return t.some(Ze)?t.map(({label:e,description:i,children:r,...s})=>({...s,...e===void 0?{}:{label:this.#u(e)},...i===void 0?{}:{description:this.#u(i)},...r?{children:this.#f(r)}:{}})):t}#d(t){const e=qh.filter(r=>typeof t[r]=="function").map(r=>[r,this.#u(t[r])]),i=t.options?.some(Ze)?[["options",this.#f(t.options)]]:[];return Object.fromEntries([...e,...i])}editorOptions(){const t=this.#t.negativeBooleans==="property",e=Object.entries(this.declarations).map(([i,r])=>{const{default:s,disabled:n,...a}=r,o=this.disabledOf(i),u=ue(i,r),d=Xe(r)?t?{attribute:!1}:{attribute:u,inverted:!0}:{attribute:u},v=o?o===!0?{disabled:!0}:{disabled:!0,disabledReason:o}:{};return[i,{...a,...this.#d(r),...d,...v}]});return Object.fromEntries(e)}defineProperties(t=this.host){for(const e of Object.keys(this.declarations))Object.defineProperty(t,e,{get:()=>this.get(e),set:i=>void this.set(e,i),configurable:!0,enumerable:!0})}getSnapshot(){return this.#i}onConnect(){this.#C();const t=new MutationObserver(()=>this.#g());t.observe(this.host,{attributes:!0}),this.cleanup(()=>t.disconnect()),this.cleanup(tu(this.host,()=>this.#g())),this.cleanup(this.#e.follow(()=>this.#g())),this.listen(this.root,"input",e=>this.#w(e,!1)),this.listen(this.root,"change",e=>this.#w(e,!0)),this.listen(this.root,"focusout",e=>{this.#s&&e.target===this.#s.control&&this.#A(this.#s.control)}),this.cleanup(()=>{this.#_();for(const e of this.#a.values())e.remove();this.#a.clear(),this.#o.clear(),this.#m=!1}),this.#n=this.#c(),this.#g()}onRefresh(){this.#g()}#C(){const{host:t}=this,e=t.constructor,i=t.optionGroups??e.optionGroups??{};for(const[r,s]of Object.entries(this.declarations)){const n=Object.getOwnPropertyDescriptor(t,r);n&&"value"in n&&nt(e,`setting-shadowed:${r}`,`<${t.localName}>: a class field named "${r}" shadows the setting of that name. Remove the field; the setting provides the property.`),e0.has(s.type)&&nt(e,`setting-type:${r}`,`<${t.localName}>: the setting "${r}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),s.group!==void 0&&!Object.hasOwn(i,s.group)&&nt(e,`setting-group:${s.group}`,`<${t.localName}>: the setting "${r}" names the group "${s.group}", which is not declared in static optionGroups.`)}}#c(){const t=Object.entries(this.declarations);return JSON.stringify([this.language,t.map(([e])=>this.disabledOf(e)),t.map(([,e])=>this.#d(e))])}#g(){const t=Object.keys(this.declarations),e=Object.fromEntries(t.map(u=>[u,this.get(u)])),i=Object.fromEntries(t.map(u=>[u,this.disabledOf(u)]).filter(([,u])=>u)),r=this.#i,s=!t.every(u=>u in r.values&&de(e[u],r.values[u]))||JSON.stringify(i)!==JSON.stringify(r.disabled);s&&(this.#i={values:e,disabled:i});const n=this.#c();n!==this.#n&&(this.#n=n,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:a}=this;for(const u of a.querySelectorAll("[data-ww-setting-label]"))this.#b(u);const o=[...a.querySelectorAll("[data-ww-setting]")].filter(ti);for(const u of o)this.#p(u,!1);this.#h(o),s&&this.notify()}#h(t){this.#m||!t.some(e=>e.closest("[data-ww-can]"))||(this.#m=!0,!Ke(this.host)&&nt(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#l(t,e,i){const r=this.#r.get(t)?.get(e),s=t.getAttribute(e);if(s!==null&&s!==r)return;if(i===null){s!==null&&t.removeAttribute(e),this.#r.get(t)?.delete(e);return}St(t,e,i),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set(e,i)}#b(t){const[e,i]=t.dataset.wwSettingLabel.split("=",2);if(!this.declarations[e])return;const r=this.#r.get(t)?.get("text");if(t.childNodes.length&&t.textContent!==r)return;const s=this.labelOf(e,i);t.textContent!==s&&(t.textContent=s),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set("text",s)}#p(t,e){const i=t.dataset.wwSetting,r=this.declarations[i];if(!r){nt(this.host.constructor,`setting-unknown:${i}`,`<${this.host.localName}>: data-ww-setting="${i}" names no declared setting.`);return}const s=K(r);this.#x(t,r,s),t instanceof HTMLSelectElement&&this.#y(t,r),t.type==="color"&&this.#v(t,i,r),!e&&Xh.test(t.type)&&this.root.activeElement===t||(cu(t,r,this.get(i)),t.setCustomValidity(""));const a=this.disabledOf(i);t.disabled!==!!a&&(t.disabled=!!a);const o=a&&a!==!0?he(a,this.language)??null:null;this.#l(t,"aria-description",o),this.#l(t,"title",o);const u=t0(t)?null:Yh(t,s)?this.labelOf(i,t.value):this.labelOf(i);this.#l(t,"aria-label",u)}#x(t,e,i){if(i==="number"&&(t.type==="number"||t.type==="range")){const{steps:r}=e,s=ii(t,e),n=s?{min:0,max:r.length-1,step:1}:{min:e.min,max:e.max,step:e.step};for(const[u,d]of Object.entries(n))d!==void 0&&St(t,u,String(d));if(n.step===void 0&&this.#l(t,"step","any"),t.type!=="range")return;const a=this.get(t.dataset.wwSetting),o=typeof a!="number"?null:e.control==="duration"?lu(a):e.unit?`${a} ${e.unit}`:s?String(a):null;this.#l(t,"aria-valuetext",o)}else if(i==="string"&&du.test(t.type)){const{pattern:r,minlength:s,maxlength:n}=e;r!==void 0&&t.localName==="input"&&St(t,"pattern",r),s!==void 0&&St(t,"minlength",String(s)),n!==void 0&&St(t,"maxlength",String(n))}}#y(t,e){if([...t.children].some(l=>!l.hasAttribute("data-ww-choice")))return;const{language:i}=this,r=l=>he(l.label,i)??l.value??"",s=e.unit?` ${e.unit}`:"",n=K(e)==="number"?(e.steps??[]).map(l=>({value:String(l),label:`${l}${s}`})):this.#f(e.options??[]),a=l=>l.children?l.children.flatMap(a):l.value===void 0?[]:[l],o=JSON.stringify([i,n]);if(this.#r.get(t)?.get("choices")===o&&t.options.length===n.flatMap(a).length)return;const u=t.ownerDocument,d=l=>{const h=u.createElement("option");return h.setAttribute("data-ww-choice",""),h.value=l.value,h.textContent=r(l),h};t.replaceChildren(...n.flatMap(l=>{if(!l.children)return l.value===void 0?[]:[d(l)];const h=u.createElement("optgroup");return h.setAttribute("data-ww-choice",""),h.label=r(l),h.append(...a(l).map(d)),[h]})),(this.#r.get(t)??this.#r.set(t,new Map).get(t)).set("choices",o)}#v(t,e,i){const r=i.swatches??[],s=`ww-swatches-${e}`,n=t.getAttribute("list");if(n!==null&&n!==this.#r.get(t)?.get("list"))return;let a=this.#a.get(e);if(!r.length){a?.remove(),this.#a.delete(e),this.#l(t,"list",null);return}a||(a=t.ownerDocument.createElement("datalist"),a.id=s,a.setAttribute("data-ww-swatches",""),this.#a.set(e,a)),[...a.options].map(o=>o.value).join()!==r.join()&&a.replaceChildren(...r.map(o=>{const u=t.ownerDocument.createElement("option");return u.value=o,u})),a.parentNode!==this.root&&this.root.append(a),this.#l(t,"list",s)}#w(t,e){const i=t.target.closest?.("[data-ww-setting]");if(!ti(i))return;const r=i.dataset.wwSetting,s=this.declarations[r];if(!s)return;const n=i.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(r)||n&&!Uh(this.host,n)){this.#s?.control===i&&this.#_(),cu(i,s,this.get(r));return}const a=Qh(i,s,this.get(r),e);if(a){this.#E(i);const o=this.set(r,a.value);i.setCustomValidity(o?"":this.#e.current.invalid)}else K(s)==="number"&&i.value.trim()!==""&&ei(i,s)&&i.setCustomValidity(this.#e.current.invalidDuration);e&&this.#A(i)}#E(t){if(this.#s&&this.#s.control!==t&&this.#_(),!this.#s){let e;ru(this.host,()=>new Promise(i=>e=i)),this.#s={control:t,close:e,timer:void 0}}clearTimeout(this.#s.timer),this.#s.timer=setTimeout(()=>this.#_(),this.#t.entryTimeout??5e3)}#A(t){this.#_();const e=t.dataset.wwSetting;for(const i of this.root.querySelectorAll("[data-ww-setting]"))ti(i)&&i.dataset.wwSetting===e&&this.#p(i,!0)}#_(){const t=this.#s;if(!t)return;this.#s=null,clearTimeout(t.timer);const e=this.connected?this.#t.rendered?.():void 0;e?e.then(t.close,t.close):t.close()}},ri=new WeakMap,hu=new WeakSet;function r0(t,e,i){const r={attribute:ue(e,i),reflect:!0,noAccessor:!0,converter:{fromAttribute:s=>ou(i,s),toAttribute:s=>uu(i,s)}};t.createProperty(e,r),Object.defineProperty(t.prototype,e,{get(){const s=ri.get(this);return s&&e in s?s[e]:at(i)},set(s){const n=this[e],a=ce(i,s,n);if(de(a,n))return;const o=ri.get(this)??ri.set(this,{}).get(this);o[e]=a,this.requestUpdate(e,n)},configurable:!0,enumerable:!0})}function s0(t,e,i={}){class r extends t{static settings=e;static finalize(){if(!hu.has(this)){hu.add(this);const n=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[a,o]of Object.entries(n??{}))r0(this,a,o)}t.finalize.call(this)}settingsCore=new i0(this,{...i,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...n){super(...n);const a=this.constructor;for(const u of Object.keys(a.settings??{}))this.requestUpdate(u,void 0,{...a.getPropertyOptions(u),reflect:!1});const o=this.settingsCore;this.addController({hostConnected:()=>o.connect(),hostDisconnected:()=>o.disconnect(),hostUpdated:()=>o.refresh()})}get options(){return{...te(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return r}var n0=L`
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
`,si=new Set,mt=new Map,J,ni="ltr",ai="en",pu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(pu){const t=new MutationObserver(gu);ni=document.documentElement.dir||"ltr",ai=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function fu(...t){t.map(e=>{const i=e.$code.toLowerCase();mt.has(i)?mt.set(i,Object.assign(Object.assign({},mt.get(i)),e)):mt.set(i,e),J||(J=e)}),gu()}function gu(){pu&&(ni=document.documentElement.dir||"ltr",ai=document.documentElement.lang||navigator.language),[...si.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var a0=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){si.add(this.host)}hostDisconnected(){si.delete(this.host)}dir(){return`${this.host.dir||ni}`.toLowerCase()}lang(){const t=`${this.host.lang||ai}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return J?J.$code.toLowerCase():"en"}}getTranslationData(t){var e,i;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const s=r.language.toLowerCase(),n=(i=(e=r.region)===null||e===void 0?void 0:e.toLowerCase())!==null&&i!==void 0?i:"",a=mt.get(`${s}-${n}`),o=mt.get(s);return{locale:r,language:s,region:n,primary:a,secondary:o}}exists(t,e){var i;const{primary:r,secondary:s}=this.getTranslationData((i=e.lang)!==null&&i!==void 0?i:this.lang());return e=Object.assign({includeFallback:!1},e),!!(r&&r[t]||s&&s[t]||e.includeFallback&&J&&J[t])}term(t,...e){const{primary:i,secondary:r}=this.getTranslationData(this.lang());let s;if(i&&i[t])s=i[t];else if(r&&r[t])s=r[t];else if(J&&J[t])s=J[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof s=="function"?s(...e):s}date(t,e){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),e).format(t)}number(t,e){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),e).format(t)}relativeTime(t,e,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(t,e)}},vu={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};fu(vu);var o0=vu,oi=class extends a0{};fu(o0);var bt=L`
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
`,mu=Object.defineProperty,u0=Object.defineProperties,l0=Object.getOwnPropertyDescriptor,d0=Object.getOwnPropertyDescriptors,bu=Object.getOwnPropertySymbols,c0=Object.prototype.hasOwnProperty,h0=Object.prototype.propertyIsEnumerable,wu=t=>{throw TypeError(t)},yu=(t,e,i)=>e in t?mu(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Ot=(t,e)=>{for(var i in e||(e={}))c0.call(e,i)&&yu(t,i,e[i]);if(bu)for(var i of bu(e))h0.call(e,i)&&yu(t,i,e[i]);return t},_u=(t,e)=>u0(t,d0(e)),g=(t,e,i,r)=>{for(var s=r>1?void 0:r?l0(e,i):e,n=t.length-1,a;n>=0;n--)(a=t[n])&&(s=(r?a(e,i,s):a(s))||s);return r&&s&&mu(e,i,s),s},Cu=(t,e,i)=>e.has(t)||wu("Cannot "+i),p0=(t,e,i)=>(Cu(t,e,"read from private field"),i?i.call(t):e.get(t)),f0=(t,e,i)=>e.has(t)?wu("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),g0=(t,e,i,r)=>(Cu(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),v0=t=>(e,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},m0={attribute:!0,type:String,converter:lt,reflect:!1,hasChanged:we},b0=(t=m0,e,i)=>{const{kind:r,metadata:s}=i;let n=globalThis.litPropertyMetadata.get(s);if(n===void 0&&globalThis.litPropertyMetadata.set(s,n=new Map),r==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),r==="accessor"){const{name:a}=i;return{set(o){const u=e.get.call(this);e.set.call(this,o),this.requestUpdate(a,u,t,!0,o)},init(o){return o!==void 0&&this.C(a,void 0,t,o),o}}}if(r==="setter"){const{name:a}=i;return function(o){const u=this[a];e.call(this,o),this.requestUpdate(a,u,t,!0,o)}}throw Error("Unsupported decorator location: "+r)};function m(t){return(e,i)=>typeof i=="object"?b0(t,e,i):((r,s,n)=>{const a=s.hasOwnProperty(n);return s.constructor.createProperty(n,r),a?Object.getOwnPropertyDescriptor(s,n):void 0})(t,e,i)}function V(t){return m({...t,state:!0,attribute:!1})}var xu=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,i),i);function jt(t,e){return(i,r,s)=>{const n=a=>a.renderRoot?.querySelector(t)??null;if(e){const{get:a,set:o}=typeof r=="object"?i:s??(()=>{const u=Symbol();return{get(){return this[u]},set(d){this[u]=d}}})();return xu(i,r,{get(){let u=a.call(this);return u===void 0&&(u=n(this),(u!==null||this.hasUpdated)&&o.call(this,u)),u}})}return xu(i,r,{get(){return n(this)}})}}var pe,W=class extends rt{constructor(){super(),f0(this,pe,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){const i=new CustomEvent(t,Ot({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(i),i}static define(t,e=this,i={}){const r=customElements.get(t);if(!r){try{customElements.define(t,e,i)}catch{customElements.define(t,class extends e{},i)}return}let s=" (unknown version)",n=s;"version"in e&&e.version&&(s=" v"+e.version),"version"in r&&r.version&&(n=" v"+r.version),!(s&&n&&s===n)&&console.warn(`Attempted to register <${t}>${s}, but <${t}>${n} has already been registered.`)}attributeChangedCallback(t,e,i){p0(this,pe)||(this.constructor.elementProperties.forEach((r,s)=>{r.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),g0(this,pe,!0)),super.attributeChangedCallback(t,e,i)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,i)=>{t.has(i)&&this[i]==null&&(this[i]=e)})}};pe=new WeakMap,W.version="2.20.1",W.dependencies={},g([m()],W.prototype,"dir",2),g([m()],W.prototype,"lang",2);var Eu=class extends W{constructor(){super(...arguments),this.localize=new oi(this)}render(){return b`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};Eu.styles=[bt,n0];var Ft=new WeakMap,zt=new WeakMap,Tt=new WeakMap,ui=new WeakSet,fe=new WeakMap,li=class{constructor(t,e){this.handleFormData=i=>{const r=this.options.disabled(this.host),s=this.options.name(this.host),n=this.options.value(this.host),a=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!r&&!a&&typeof s=="string"&&s.length>0&&typeof n<"u"&&(Array.isArray(n)?n.forEach(o=>{i.formData.append(s,o.toString())}):i.formData.append(s,n.toString()))},this.handleFormSubmit=i=>{var r;const s=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&((r=Ft.get(this.form))==null||r.forEach(a=>{this.setUserInteracted(a,!0)})),this.form&&!this.form.noValidate&&!s&&!n(this.host)&&(i.preventDefault(),i.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),fe.set(this.host,[])},this.handleInteraction=i=>{const r=fe.get(this.host);r.includes(i.type)||r.push(i.type),r.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const r of i)if(typeof r.checkValidity=="function"&&!r.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const i=this.form.querySelectorAll("*");for(const r of i)if(typeof r.reportValidity=="function"&&!r.reportValidity())return!1}return!0},(this.host=t).addController(this),this.options=Ot({form:i=>{const r=i.form;if(r){const n=i.getRootNode().querySelector(`#${r}`);if(n)return n}return i.closest("form")},name:i=>i.name,value:i=>i.value,defaultValue:i=>i.defaultValue,disabled:i=>{var r;return(r=i.disabled)!=null?r:!1},reportValidity:i=>typeof i.reportValidity=="function"?i.reportValidity():!0,checkValidity:i=>typeof i.checkValidity=="function"?i.checkValidity():!0,setValue:(i,r)=>i.value=r,assumeInteractionOn:["sl-input"]},e)}hostConnected(){const t=this.options.form(this.host);t&&this.attachForm(t),fe.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),fe.delete(this.host),this.options.assumeInteractionOn.forEach(t=>{this.host.removeEventListener(t,this.handleInteraction)})}hostUpdated(){const t=this.options.form(this.host);t||this.detachForm(),t&&this.form!==t&&(this.detachForm(),this.attachForm(t)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(t){t?(this.form=t,Ft.has(this.form)?Ft.get(this.form).add(this.host):Ft.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),zt.has(this.form)||(zt.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Tt.has(this.form)||(Tt.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const t=Ft.get(this.form);t&&(t.delete(this.host),t.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),zt.has(this.form)&&(this.form.reportValidity=zt.get(this.form),zt.delete(this.form)),Tt.has(this.form)&&(this.form.checkValidity=Tt.get(this.form),Tt.delete(this.form)),this.form=void 0))}setUserInteracted(t,e){e?ui.add(t):ui.delete(t),t.requestUpdate()}doAction(t,e){if(this.form){const i=document.createElement("button");i.type=t,i.style.position="absolute",i.style.width="0",i.style.height="0",i.style.clipPath="inset(50%)",i.style.overflow="hidden",i.style.whiteSpace="nowrap",e&&(i.name=e.name,i.value=e.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(r=>{e.hasAttribute(r)&&i.setAttribute(r,e.getAttribute(r))})),this.form.append(i),i.click(),i.remove()}}getForm(){var t;return(t=this.form)!=null?t:null}reset(t){this.doAction("reset",t)}submit(t){this.doAction("submit",t)}setValidity(t){const e=this.host,i=!!ui.has(e),r=!!e.required;e.toggleAttribute("data-required",r),e.toggleAttribute("data-optional",!r),e.toggleAttribute("data-invalid",!t),e.toggleAttribute("data-valid",t),e.toggleAttribute("data-user-invalid",!t&&i),e.toggleAttribute("data-user-valid",t&&i)}updateValidity(){const t=this.host;this.setValidity(t.validity.valid)}emitInvalidEvent(t){const e=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||e.preventDefault(),this.host.dispatchEvent(e)||t?.preventDefault()}},di=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),V0=Object.freeze(_u(Ot({},di),{valid:!1,valueMissing:!0})),W0=Object.freeze(_u(Ot({},di),{valid:!1,customError:!0})),w0=L`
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
`,ci=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=i=>{const r=i.target;(this.slotNames.includes("[default]")&&!r.name||r.name&&this.slotNames.includes(r.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},hi="";function Au(t){hi=t}function y0(t=""){if(!hi){const e=[...document.getElementsByTagName("script")],i=e.find(r=>r.hasAttribute("data-shoelace"));if(i)Au(i.getAttribute("data-shoelace"));else{const r=e.find(n=>/shoelace(\.min)?\.js($|\?)/.test(n.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(n.src));let s="";r&&(s=r.getAttribute("src")),Au(s.split("/").slice(0,-1).join("/"))}}return hi.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var _0={name:"default",resolver:t=>y0(`assets/icons/${t}.svg`)},C0=_0,$u={caret:`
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
  `},x0={name:"system",resolver:t=>t in $u?`data:image/svg+xml,${encodeURIComponent($u[t])}`:""},E0=x0,A0=[C0,E0],pi=[];function $0(t){pi.push(t)}function D0(t){pi=pi.filter(e=>e!==t)}function Du(t){return A0.find(e=>e.name===t)}var k0=L`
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
`;function Z(t,e){const i=Ot({waitUntilFirstUpdate:!1},e);return(r,s)=>{const{update:n}=r,a=Array.isArray(t)?t:[t];r.update=function(o){a.forEach(u=>{const d=u;if(o.has(d)){const v=o.get(d),l=this[d];v!==l&&(!i.waitUntilFirstUpdate||this.hasUpdated)&&this[s](v,l)}}),n.call(this,o)}}}var Pt=Symbol(),ge=Symbol(),fi,gi=new Map,H=class extends W{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var i;let r;if(e?.spriteSheet)return this.svg=b`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(r=await fetch(t,{mode:"cors"}),!r.ok)return r.status===410?Pt:ge}catch{return ge}try{const s=document.createElement("div");s.innerHTML=await r.text();const n=s.firstElementChild;if(((i=n?.tagName)==null?void 0:i.toLowerCase())!=="svg")return Pt;fi||(fi=new DOMParser);const o=fi.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):Pt}catch{return Pt}}connectedCallback(){super.connectedCallback(),$0(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),D0(this)}getIconSource(){const t=Du(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;const{url:e,fromLibrary:i}=this.getIconSource(),r=i?Du(this.library):void 0;if(!e){this.svg=null;return}let s=gi.get(e);if(s||(s=this.resolveIcon(e,r),gi.set(e,s)),!this.initialRender)return;const n=await s;if(n===ge&&gi.delete(e),e===this.getIconSource().url){if(Fc(n)){if(this.svg=n,r){await this.updateComplete;const a=this.shadowRoot.querySelector("[part='svg']");typeof r.mutator=="function"&&a&&r.mutator(a)}return}switch(n){case ge:case Pt:this.svg=null,this.emit("sl-error");break;default:this.svg=n.cloneNode(!0),(t=r?.mutator)==null||t.call(r,this.svg),this.emit("sl-load")}}}render(){return this.svg}};H.styles=[bt,k0],g([V()],H.prototype,"svg",2),g([m({reflect:!0})],H.prototype,"name",2),g([m()],H.prototype,"src",2),g([m()],H.prototype,"label",2),g([m({reflect:!0})],H.prototype,"library",2),g([Z("label")],H.prototype,"handleLabelChange",1),g([Z(["name","src","library"])],H.prototype,"setIcon",1);var Nt=Jt(class extends Zt{constructor(t){if(super(t),t.type!==G.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}const i=t.element.classList;for(const r of this.st)r in e||(i.remove(r),this.st.delete(r));for(const r in e){const s=!!e[r];s===this.st.has(r)||this.nt?.has(r)||(s?(i.add(r),this.st.add(r)):(i.remove(r),this.st.delete(r)))}return I}}),ku=Symbol.for(""),B0=t=>{if(t?.r===ku)return t?._$litStatic$},Bu=(t,...e)=>({_$litStatic$:e.reduce((i,r,s)=>i+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(r)+t[s+1],t[0]),r:ku}),Su=new Map,vi=t=>(e,...i)=>{const r=i.length;let s,n;const a=[],o=[];let u,d=0,v=!1;for(;d<r;){for(u=e[d];d<r&&(n=i[d],(s=B0(n))!==void 0);)u+=s+e[++d],v=!0;d!==r&&o.push(n),a.push(u),d++}if(d===r&&a.push(e[r]),v){const l=a.join("$$lit$$");(e=Su.get(l))===void 0&&(a.raw=a,Su.set(l,e=a)),i=o}return t(e,...i)},mi=vi(b),H0=vi($e),q0=vi(ac),E=t=>t??y,D=class extends W{constructor(){super(...arguments),this.formControlController=new li(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new ci(this,"[default]","prefix","suffix"),this.localize=new oi(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:di}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(t){this.isButton()&&(this.button.setCustomValidity(t),this.formControlController.updateValidity())}render(){const t=this.isLink(),e=t?Bu`a`:Bu`button`;return mi`
      <${e}
        part="base"
        class=${Nt({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${E(t?void 0:this.disabled)}
        type=${E(t?void 0:this.type)}
        title=${this.title}
        name=${E(t?void 0:this.name)}
        value=${E(t?void 0:this.value)}
        href=${E(t&&!this.disabled?this.href:void 0)}
        target=${E(t?this.target:void 0)}
        download=${E(t?this.download:void 0)}
        rel=${E(t?this.rel:void 0)}
        role=${E(t?void 0:"button")}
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
        ${this.caret?mi` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?mi`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${e}>
    `}};D.styles=[bt,w0],D.dependencies={"sl-icon":H,"sl-spinner":Eu},g([jt(".button")],D.prototype,"button",2),g([V()],D.prototype,"hasFocus",2),g([V()],D.prototype,"invalid",2),g([m()],D.prototype,"title",2),g([m({reflect:!0})],D.prototype,"variant",2),g([m({reflect:!0})],D.prototype,"size",2),g([m({type:Boolean,reflect:!0})],D.prototype,"caret",2),g([m({type:Boolean,reflect:!0})],D.prototype,"disabled",2),g([m({type:Boolean,reflect:!0})],D.prototype,"loading",2),g([m({type:Boolean,reflect:!0})],D.prototype,"outline",2),g([m({type:Boolean,reflect:!0})],D.prototype,"pill",2),g([m({type:Boolean,reflect:!0})],D.prototype,"circle",2),g([m()],D.prototype,"type",2),g([m()],D.prototype,"name",2),g([m()],D.prototype,"value",2),g([m()],D.prototype,"href",2),g([m()],D.prototype,"target",2),g([m()],D.prototype,"rel",2),g([m()],D.prototype,"download",2),g([m()],D.prototype,"form",2),g([m({attribute:"formaction"})],D.prototype,"formAction",2),g([m({attribute:"formenctype"})],D.prototype,"formEnctype",2),g([m({attribute:"formmethod"})],D.prototype,"formMethod",2),g([m({attribute:"formnovalidate",type:Boolean})],D.prototype,"formNoValidate",2),g([m({attribute:"formtarget"})],D.prototype,"formTarget",2),g([Z("disabled",{waitUntilFirstUpdate:!0})],D.prototype,"handleDisabledChange",1);var S0=L`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,Mt=class extends W{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(t){const e=Lt(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(t){const e=Lt(t.target);e?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(t){const e=Lt(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(t){const e=Lt(t.target);e?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const t=[...this.defaultSlot.assignedElements({flatten:!0})];t.forEach(e=>{const i=t.indexOf(e),r=Lt(e);r&&(r.toggleAttribute("data-sl-button-group__button",!0),r.toggleAttribute("data-sl-button-group__button--first",i===0),r.toggleAttribute("data-sl-button-group__button--inner",i>0&&i<t.length-1),r.toggleAttribute("data-sl-button-group__button--last",i===t.length-1),r.toggleAttribute("data-sl-button-group__button--radio",r.tagName.toLowerCase()==="sl-radio-button"))})}render(){return b`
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
    `}};Mt.styles=[bt,S0],g([jt("slot")],Mt.prototype,"defaultSlot",2),g([V()],Mt.prototype,"disableRole",2),g([m()],Mt.prototype,"label",2);function Lt(t){var e;const i="sl-button, sl-radio-button";return(e=t.closest(i))!=null?e:t.querySelector(i)}var O0=L`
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
`,Ou=(t="value")=>(e,i)=>{const r=e.constructor,s=r.prototype.attributeChangedCallback;r.prototype.attributeChangedCallback=function(n,a,o){var u;const d=r.getPropertyOptions(t),v=typeof d.attribute=="string"?d.attribute:t;if(n===v){const l=d.converter||lt,c=(typeof l=="function"?l:(u=l?.fromAttribute)!=null?u:lt.fromAttribute)(o,d.type);this[t]!==c&&(this[i]=c)}s.call(this,n,a,o)}},ju=L`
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
`,_=class extends W{constructor(){super(...arguments),this.formControlController=new li(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new ci(this,"help-text","label"),this.localize=new oi(this),this.hasFocus=!1,this.title="",this.__numberInput=Object.assign(document.createElement("input"),{type:"number"}),this.__dateInput=Object.assign(document.createElement("input"),{type:"date"}),this.type="text",this.name="",this.value="",this.defaultValue="",this.size="medium",this.filled=!1,this.pill=!1,this.label="",this.helpText="",this.clearable=!1,this.disabled=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form="",this.required=!1,this.spellcheck=!0}get valueAsDate(){var t;return this.__dateInput.type=this.type,this.__dateInput.value=this.value,((t=this.input)==null?void 0:t.valueAsDate)||this.__dateInput.valueAsDate}set valueAsDate(t){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=t,this.value=this.__dateInput.value}get valueAsNumber(){var t;return this.__numberInput.value=this.value,((t=this.input)==null?void 0:t.valueAsNumber)||this.__numberInput.valueAsNumber}set valueAsNumber(t){this.__numberInput.valueAsNumber=t,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.emit("sl-change")}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit("sl-input")}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}handleKeyDown(t){const e=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!e&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,i="none"){this.input.setSelectionRange(t,e,i)}setRangeText(t,e,i,r="preserve"){const s=e??this.input.selectionStart,n=i??this.input.selectionEnd;this.input.setRangeText(t,s,n,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){const t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,r=this.helpText?!0:!!e,n=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value=="number"||this.value.length>0);return b`
      <div
        part="form-control"
        class=${Nt({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":r})}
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
            class=${Nt({input:!0,"input--small":this.size==="small","input--medium":this.size==="medium","input--large":this.size==="large","input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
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
              name=${E(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${E(this.placeholder)}
              minlength=${E(this.minlength)}
              maxlength=${E(this.maxlength)}
              min=${E(this.min)}
              max=${E(this.max)}
              step=${E(this.step)}
              .value=${X(this.value)}
              autocapitalize=${E(this.autocapitalize)}
              autocomplete=${E(this.autocomplete)}
              autocorrect=${E(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${E(this.pattern)}
              enterkeyhint=${E(this.enterkeyhint)}
              inputmode=${E(this.inputmode)}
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
    `}};_.styles=[bt,ju,O0],_.dependencies={"sl-icon":H},g([jt(".input__control")],_.prototype,"input",2),g([V()],_.prototype,"hasFocus",2),g([m()],_.prototype,"title",2),g([m({reflect:!0})],_.prototype,"type",2),g([m()],_.prototype,"name",2),g([m()],_.prototype,"value",2),g([Ou()],_.prototype,"defaultValue",2),g([m({reflect:!0})],_.prototype,"size",2),g([m({type:Boolean,reflect:!0})],_.prototype,"filled",2),g([m({type:Boolean,reflect:!0})],_.prototype,"pill",2),g([m()],_.prototype,"label",2),g([m({attribute:"help-text"})],_.prototype,"helpText",2),g([m({type:Boolean})],_.prototype,"clearable",2),g([m({type:Boolean,reflect:!0})],_.prototype,"disabled",2),g([m()],_.prototype,"placeholder",2),g([m({type:Boolean,reflect:!0})],_.prototype,"readonly",2),g([m({attribute:"password-toggle",type:Boolean})],_.prototype,"passwordToggle",2),g([m({attribute:"password-visible",type:Boolean})],_.prototype,"passwordVisible",2),g([m({attribute:"no-spin-buttons",type:Boolean})],_.prototype,"noSpinButtons",2),g([m({reflect:!0})],_.prototype,"form",2),g([m({type:Boolean,reflect:!0})],_.prototype,"required",2),g([m()],_.prototype,"pattern",2),g([m({type:Number})],_.prototype,"minlength",2),g([m({type:Number})],_.prototype,"maxlength",2),g([m()],_.prototype,"min",2),g([m()],_.prototype,"max",2),g([m()],_.prototype,"step",2),g([m()],_.prototype,"autocapitalize",2),g([m()],_.prototype,"autocorrect",2),g([m()],_.prototype,"autocomplete",2),g([m({type:Boolean})],_.prototype,"autofocus",2),g([m()],_.prototype,"enterkeyhint",2),g([m({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],_.prototype,"spellcheck",2),g([m()],_.prototype,"inputmode",2),g([Z("disabled",{waitUntilFirstUpdate:!0})],_.prototype,"handleDisabledChange",1),g([Z("step",{waitUntilFirstUpdate:!0})],_.prototype,"handleStepChange",1),g([Z("value",{waitUntilFirstUpdate:!0})],_.prototype,"handleValueChange",1);var j0=L`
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
`,A=class extends W{constructor(){super(...arguments),this.formControlController=new li(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new ci(this,"help-text","label"),this.hasFocus=!1,this.title="",this.name="",this.value="",this.size="medium",this.filled=!1,this.label="",this.helpText="",this.placeholder="",this.rows=4,this.resize="vertical",this.disabled=!1,this.readonly=!1,this.form="",this.required=!1,this.spellcheck=!0,this.defaultValue=""}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.setTextareaHeight()),this.updateComplete.then(()=>{this.setTextareaHeight(),this.resizeObserver.observe(this.input)})}firstUpdated(){this.formControlController.updateValidity()}disconnectedCallback(){var t;super.disconnectedCallback(),this.input&&((t=this.resizeObserver)==null||t.unobserve(this.input))}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.setTextareaHeight(),this.emit("sl-change")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.emit("sl-input")}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}setTextareaHeight(){this.resize==="auto"?(this.sizeAdjuster.style.height=`${this.input.clientHeight}px`,this.input.style.height="auto",this.input.style.height=`${this.input.scrollHeight}px`):this.input.style.height=""}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleRowsChange(){this.setTextareaHeight()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity(),this.setTextareaHeight()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(t){if(t){typeof t.top=="number"&&(this.input.scrollTop=t.top),typeof t.left=="number"&&(this.input.scrollLeft=t.left);return}return{top:this.input.scrollTop,left:this.input.scrollTop}}setSelectionRange(t,e,i="none"){this.input.setSelectionRange(t,e,i)}setRangeText(t,e,i,r="preserve"){const s=e??this.input.selectionStart,n=i??this.input.selectionEnd;this.input.setRangeText(t,s,n,r),this.value!==this.input.value&&(this.value=this.input.value,this.setTextareaHeight())}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(t){this.input.setCustomValidity(t),this.formControlController.updateValidity()}render(){const t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),i=this.label?!0:!!t,r=this.helpText?!0:!!e;return b`
      <div
        part="form-control"
        class=${Nt({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":i,"form-control--has-help-text":r})}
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
            class=${Nt({textarea:!0,"textarea--small":this.size==="small","textarea--medium":this.size==="medium","textarea--large":this.size==="large","textarea--standard":!this.filled,"textarea--filled":this.filled,"textarea--disabled":this.disabled,"textarea--focused":this.hasFocus,"textarea--empty":!this.value,"textarea--resize-none":this.resize==="none","textarea--resize-vertical":this.resize==="vertical","textarea--resize-auto":this.resize==="auto"})}
          >
            <textarea
              part="textarea"
              id="input"
              class="textarea__control"
              title=${this.title}
              name=${E(this.name)}
              .value=${X(this.value)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${E(this.placeholder)}
              rows=${E(this.rows)}
              minlength=${E(this.minlength)}
              maxlength=${E(this.maxlength)}
              autocapitalize=${E(this.autocapitalize)}
              autocorrect=${E(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${E(this.spellcheck)}
              enterkeyhint=${E(this.enterkeyhint)}
              inputmode=${E(this.inputmode)}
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
    `}};A.styles=[bt,ju,j0],g([jt(".textarea__control")],A.prototype,"input",2),g([jt(".textarea__size-adjuster")],A.prototype,"sizeAdjuster",2),g([V()],A.prototype,"hasFocus",2),g([m()],A.prototype,"title",2),g([m()],A.prototype,"name",2),g([m()],A.prototype,"value",2),g([m({reflect:!0})],A.prototype,"size",2),g([m({type:Boolean,reflect:!0})],A.prototype,"filled",2),g([m()],A.prototype,"label",2),g([m({attribute:"help-text"})],A.prototype,"helpText",2),g([m()],A.prototype,"placeholder",2),g([m({type:Number})],A.prototype,"rows",2),g([m()],A.prototype,"resize",2),g([m({type:Boolean,reflect:!0})],A.prototype,"disabled",2),g([m({type:Boolean,reflect:!0})],A.prototype,"readonly",2),g([m({reflect:!0})],A.prototype,"form",2),g([m({type:Boolean,reflect:!0})],A.prototype,"required",2),g([m({type:Number})],A.prototype,"minlength",2),g([m({type:Number})],A.prototype,"maxlength",2),g([m()],A.prototype,"autocapitalize",2),g([m()],A.prototype,"autocorrect",2),g([m()],A.prototype,"autocomplete",2),g([m({type:Boolean})],A.prototype,"autofocus",2),g([m()],A.prototype,"enterkeyhint",2),g([m({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],A.prototype,"spellcheck",2),g([m()],A.prototype,"inputmode",2),g([Ou()],A.prototype,"defaultValue",2),g([Z("disabled",{waitUntilFirstUpdate:!0})],A.prototype,"handleDisabledChange",1),g([Z("rows",{waitUntilFirstUpdate:!0})],A.prototype,"handleRowsChange",1),g([Z("value",{waitUntilFirstUpdate:!0})],A.prototype,"handleValueChange",1);var F0=L`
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
`,z0=L`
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
`,T0=L`
	:host {
		container-type: inline-size;
		inline-size: 30rem;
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
	.toolbar, .sections { padding: 8px; }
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
		min-block-size: 0;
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
		block-size: clamp(7rem, 35cqw, 14rem);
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
`,wt={free:{name:["Freie Notizen","Free notes"],sections:[["Notizen","Notes"]]},experiment:{name:["Versuchsprotokoll","Experiment report"],sections:[["Fragestellung","Research question"],["Vermutung","Hypothesis"],["Aufbau und Durchf\xFChrung","Setup and procedure"],["Beobachtungen und Messwerte","Observations and measurements"],["Auswertung","Evaluation"]]},source:{name:["Quellenanalyse","Source analysis"],sections:[["Herkunft","Origin"],["Kernaussage","Main claim"],["Belege","Evidence"],["Einordnung","Context"]]},comparison:{name:["Vergleich","Comparison"],sections:[["Vergleichskriterien","Comparison criteria"],["Befunde zu A","Findings for A"],["Befunde zu B","Findings for B"],["Gemeinsamkeiten und Unterschiede","Similarities and differences"],["Fazit","Conclusion"]]},media:{name:["Text oder Medien erschlie\xDFen","Analyse text or media"],sections:[["Kernaussage","Main idea"],["Wichtige Stelle","Key passage"],["Eigene Erkl\xE4rung","My explanation"],["Offene Frage","Open question"]]},solution:{name:["L\xF6sungsweg dokumentieren","Document a solution"],sections:[["Gegeben und gesucht","Known and unknown"],["Ansatz","Method"],["Rechenweg oder Skizze","Calculation or sketch"],["Ergebnispr\xFCfung","Check the result"]]},reflection:{name:["Lernreflexion","Learning reflection"],sections:[["Das habe ich verstanden","What I understood"],["Hier bin ich unsicher","What I am unsure about"],["N\xE4chster Schritt","Next step"]]}},P0=Object.keys(wt).map(t=>{const[e,i]=wt[t].name;return{value:t,label:{_:i,de:e,"de-DE":e}}});function N0(t,e,i){if(e)try{const{base:r,sections:s}=JSON.parse(e);if(r===t&&Array.isArray(s)&&s.length&&s.every(n=>n&&typeof n.id=="string"&&typeof n.title=="string"&&(n.prompt===void 0||typeof n.prompt=="string")&&(n.columns===void 0||Array.isArray(n.columns)&&n.columns.every(a=>typeof a=="string"))))return s}catch{}return(wt[t]??wt.free).sections.map((r,s)=>({id:`${t}-${s}`,title:r[i==="de"?0:1]}))}var Fu={text:"",strokes:[],rows:[]},zu,Tu,Pu,Nu,Mu,Lu,bi,Ru,S,wi,yi,_i,Ci,xi,Ei;Ru=[v0("webwriter-applet-notes")];var R=class Wu extends(bi=s0(Zo,{template:{type:"select",default:"free",label:{_:"Note template",de:"Notizvorlage"},options:P0}}),Lu=[m({attribute:"template-layout",reflect:!0})],Mu=[V()],Nu=[V()],Pu=[V()],Tu=[V()],zu=[V()],bi){constructor(){super(...arguments),ut(this,wi,M(S,8,this,"")),M(S,11,this),ut(this,yi,M(S,12,this,!1)),M(S,15,this),ut(this,_i,M(S,16,this,!1)),M(S,19,this),ut(this,Ci,M(S,20,this,[])),M(S,23,this),ut(this,xi,M(S,24,this,{})),M(S,27,this),ut(this,Ei,M(S,28,this,!1)),M(S,31,this),_t(this,"drawings",new Map),_t(this,"memory",new Map)}get locale(){return this.lang.toLowerCase().startsWith("de")?"de":"en"}text(e,i){return this.locale==="de"?e:i}get sections(){return N0(this.template,this.templateLayout,this.locale)}get storageKey(){if(!this.id)return;const{origin:e,pathname:i,search:r}=this.ownerDocument.location??location;return Wu.storagePrefix+JSON.stringify([e,i,r,this.id,this.template])}willUpdate(e){if(super.willUpdate(e),this.configuring&&!this.editable&&(this.configuring=!1),!this.hasUpdated||e.has("template")){this.draft=this.memory.get(this.template)??{};const i=this.storageKey;if(this.saveUnavailable=!i,i)try{const r=this.ownerDocument.defaultView.localStorage.getItem(i);r&&(this.draft=JSON.parse(r))}catch{this.saveUnavailable=!0}this.drawings.clear(),this.configuring=!1}}write(e,i){const r={...this.draft,[e]:{...this.draft[e]??Fu,...i}};this.draft=r,this.memory.set(this.template,r);const s=this.storageKey;if(s)try{this.ownerDocument.defaultView.localStorage.setItem(s,JSON.stringify(r))}catch{this.saveUnavailable=!0}}startStroke(e,i){if(!this.ink||i.button!==0||this.drawings.has(e))return;i.currentTarget.setPointerCapture(i.pointerId),this.drawings.set(e,{pointer:i.pointerId,points:[]}),this.extendStroke(e,i)}extendStroke(e,i){const r=this.drawings.get(e);if(r?.pointer!==i.pointerId)return;const s=i.currentTarget,{left:n,top:a,width:o,height:u}=s.getBoundingClientRect();if(!o||!u)return;const d=i.getCoalescedEvents?.()??[];for(const v of d.length?d:[i]){const l=Math.max(0,Math.min(900,(v.clientX-n)/o*900)),h=Math.max(0,Math.min(240,(v.clientY-a)/u*240));r.points.push(`${l.toFixed(1)},${h.toFixed(1)}`)}s.querySelector(".preview")?.setAttribute("points",r.points.join(" "))}finishStroke(e,i){const r=this.drawings.get(e);if(r?.pointer!==i.pointerId||(i.type==="pointerup"&&this.extendStroke(e,i),this.drawings.delete(e),i.currentTarget.querySelector(".preview")?.removeAttribute("points"),i.type!=="pointerup"||!r.points.length))return;const n=r.points[0];if(r.points.every(a=>a===n)){const[a,o]=n.split(",").map(Number);r.points.push(`${a+.1},${o}`)}this.write(e,{strokes:[...this.draft[e]?.strokes??[],{points:r.points.join(" "),time:performance.timeOrigin+performance.now()}]})}get lastDrawn(){let e=-1/0,i;for(const r of this.sections){const s=this.draft[r.id]?.strokes.at(-1);s&&s.time>e&&(e=s.time,i=r.id)}return i}undoStroke(){const e=this.lastDrawn;e&&this.write(e,{strokes:this.draft[e].strokes.slice(0,-1)})}renderTable(e,i){const r=e.columns??[];return r.length?b`<div class="table-wrap"><table aria-label=${e.title}>
			<thead><tr>${r.map(s=>b`<th scope="col">${s}</th>`)}</tr></thead>
			<tbody>${i.map((s,n)=>b`<tr>${r.map((a,o)=>b`<td>
				<sl-input size="small" label=${`${a}, ${n+1}`} .value=${X(s[o]??"")}
					@sl-input=${u=>{const d=i.map(v=>[...v]);d[n][o]=u.currentTarget.value,this.write(e.id,{rows:d})}}></sl-input>
			</td>`)}</tr>`)}</tbody>
		</table><sl-button size="small" type="button" @click=${()=>this.write(e.id,{rows:[...i,r.map(()=>"")]})}>
			${this.text("Messwert hinzuf\xFCgen","Add measurement")}</sl-button></div>`:y}renderSection(e){const i=this.draft[e.id]??Fu;return b`<section class="note">
			<h3>${e.title}</h3>
			${e.prompt?b`<p class="prompt">${e.prompt}</p>`:y}
			${!this.ink||i.text?b`<sl-textarea size="small" rows="2" label=${e.title} .value=${X(i.text)} ?readonly=${this.ink}
				@sl-input=${r=>this.write(e.id,{text:r.currentTarget.value})}></sl-textarea>`:y}
			${this.ink||i.strokes.length?b`<svg class=${this.ink?"ink active":"ink"}
				viewBox="0 0 900 240" preserveAspectRatio="none" role="img" aria-label=${this.text("Handschrift","Handwriting")}
				@pointerdown=${r=>this.startStroke(e.id,r)}
				@pointermove=${r=>this.extendStroke(e.id,r)}
				@pointerup=${r=>this.finishStroke(e.id,r)}
				@pointercancel=${r=>this.finishStroke(e.id,r)}
				@lostpointercapture=${r=>this.finishStroke(e.id,r)}>
				${i.strokes.map(r=>$e`<polyline points=${r.points}></polyline>`)}
				<polyline class="preview"></polyline>
			</svg>`:y}
			${this.renderTable(e,i.rows)}
		</section>`}updateLayout(e,i){this.layoutDraft=this.layoutDraft.map(r=>r.id===e?{...r,...i}:r)}moveSection(e,i){const r=[...this.layoutDraft];[r[e],r[e+i]]=[r[e+i],r[e]],this.layoutDraft=r}renderTemplateEditor(){return b`
			${Ue(this.layoutDraft,e=>e.id,(e,i)=>b`<section class="note">
				<sl-input size="small" label=${this.text("\xDCberschrift","Heading")} .value=${X(e.title)} @sl-input=${r=>this.updateLayout(e.id,{title:r.currentTarget.value})}></sl-input>
				<sl-input size="small" label=${this.text("Leitfrage","Prompt")} .value=${X(e.prompt??"")} @sl-input=${r=>this.updateLayout(e.id,{prompt:r.currentTarget.value})}></sl-input>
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
			</div>`}render(){const e=(wt[this.template]??wt.free).name[this.locale==="de"?0:1];return b`<section class="notes" aria-labelledby="notes-title" contenteditable="false" data-ww-capture-selection="false">
			<header class="toolbar">
				<h2 id="notes-title">${e}</h2>
				${this.configuring?y:b`<sl-button-group label=${this.text("Eingabe","Input mode")}>
					<sl-button size="small" type="button" variant=${this.ink?"default":"primary"} aria-pressed=${!this.ink}
						@click=${()=>this.ink=!1}>${this.text("Tippen","Type")}</sl-button>
					<sl-button size="small" type="button" variant=${this.ink?"primary":"default"} aria-pressed=${this.ink}
						@click=${()=>this.ink=!0}>${this.text("Stift","Pen")}</sl-button>
					<sl-button size="small" type="button" ?disabled=${!this.lastDrawn}
						@click=${()=>this.undoStroke()}>${this.text("Strich zur\xFCck","Undo stroke")}</sl-button>
				</sl-button-group>`}
				${this.editable?b`<sl-button size="small" type="button" @click=${()=>{this.configuring=!this.configuring,this.configuring&&(this.layoutDraft=this.sections)}}>${this.configuring?this.text("Abbrechen","Cancel"):this.text("Vorlage bearbeiten","Edit template")}</sl-button>`:y}
			</header>
			<div class="sections">
				${this.configuring?this.renderTemplateEditor():Ue(this.sections,i=>i.id,i=>this.renderSection(i))}
				${this.saveUnavailable&&Object.keys(this.draft).length?b`<p class="status" role="status">${this.text("Notizen bleiben nur w\xE4hrend dieser Sitzung erhalten.","Notes are kept for this session only.")}</p>`:y}
			</div>
		</section>`}};S=Ku(bi),wi=new WeakMap,yi=new WeakMap,_i=new WeakMap,Ci=new WeakMap,xi=new WeakMap,Ei=new WeakMap,Y(S,4,"templateLayout",Lu,R,wi),Y(S,4,"ink",Mu,R,yi),Y(S,4,"configuring",Nu,R,_i),Y(S,4,"layoutDraft",Pu,R,Ci),Y(S,4,"draft",Tu,R,xi),Y(S,4,"saveUnavailable",zu,R,Ei),R=Y(S,0,"WebwriterAppletNotes",Ru,R),_t(R,"scopedElements",{"sl-button":D,"sl-button-group":Mt,"sl-input":_,"sl-textarea":A}),_t(R,"styles",[F0,z0,T0]),_t(R,"storagePrefix","webwriter-applet-notes/v1/"),M(S,1,R);var M0=R;export{M0 as WebwriterAppletNotes};/*! Bundled license information:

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
