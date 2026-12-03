var uo=Object.create,We=Object.defineProperty,to=Object.getOwnPropertyDescriptor,io=Object.getOwnPropertyNames,Pt=(e,u)=>(u=Symbol[e])?u:Symbol.for("Symbol."+e),ce=e=>{throw TypeError(e)},Ot=(e,u,t)=>u in e?We(e,u,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[u]=t,Mt=(e,u)=>We(e,"name",{value:u,configurable:!0}),g=(e,u)=>function(){return e&&(u=(0,e[io(e)[0]])(e=0)),u},m=(e,u)=>{for(var t in u)We(e,t,{get:u[t],enumerable:!0})},no=e=>[,,,uo(e?.[Pt("metadata")]??null)],Nt=["class","method","getter","setter","accessor","field","value","get","set"],we=e=>e!==void 0&&typeof e!="function"?ce("Function expected"):e,so=(e,u,t,i,n)=>({kind:Nt[e],name:u,metadata:i,addInitializer:s=>t._?ce("Already initialized"):n.push(we(s||null))}),ro=(e,u)=>Ot(u,Pt("metadata"),e[3]),I=(e,u,t,i)=>{for(var n=0,s=e[u>>1],r=s&&s.length;n<r;n++)u&1?s[n].call(t):i=s[n].call(t,i);return i},ee=(e,u,t,i,n,s)=>{var r,a,o,d,f,l=u&7,p=!!(u&8),h=!!(u&16),b=l>3?e.length+1:l?p?1:2:0,D=Nt[l+5],y=l>3&&(e[b-1]=[]),B=e[b]||(e[b]=[]),F=l&&(!h&&!p&&(n=n.prototype),l<5&&(l>3||!h)&&to(l<4?n:{get[t](){return Tt(this,s)},set[t](z){return It(this,s,z)}},t));l?h&&l<4&&Mt(s,(l>2?"set ":l>1?"get ":"")+t):Mt(n,t);for(var T=i.length-1;T>=0;T--)d=so(l,t,o={},e[3],B),l&&(d.static=p,d.private=h,f=d.access={has:h?z=>ao(n,z):z=>t in z},l^3&&(f.get=h?z=>(l^1?Tt:oo)(z,n,l^4?s:F.get):z=>z[t]),l>2&&(f.set=h?(z,W)=>It(z,n,W,l^4?s:F.set):(z,W)=>z[t]=W)),a=(0,i[T])(l?l<4?h?s:F[D]:l>4?void 0:{get:F.get,set:F.set}:n,d),o._=1,l^4||a===void 0?we(a)&&(l>4?y.unshift(a):l?h?s=a:F[D]=a:n=a):typeof a!="object"||a===null?ce("Object expected"):(we(r=a.get)&&(F.get=r),we(r=a.set)&&(F.set=r),we(r=a.init)&&y.unshift(r));return l||ro(e,n),F&&We(n,t,F),h?l^4?s:F:n},ye=(e,u,t)=>Ot(e,typeof u!="symbol"?u+"":u,t),yu=(e,u,t)=>u.has(e)||ce("Cannot "+t),ao=(e,u)=>Object(u)!==u?ce('Cannot use the "in" operator on this value'):e.has(u),Tt=(e,u,t)=>(yu(e,u,"read from private field"),t?t.call(e):u.get(e)),he=(e,u,t)=>u.has(e)?ce("Cannot add the same private member more than once"):u instanceof WeakSet?u.add(e):u.set(e,t),It=(e,u,t,i)=>(yu(e,u,"write to private field"),i?i.call(e,t):u.set(e,t),t),oo=(e,u,t)=>(yu(e,u,"access private method"),t),Rt={};m(Rt,{default:()=>Lt});var Lt,lo=g({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Lt={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Ut={};m(Ut,{default:()=>Vt});var Vt,co=g({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){Vt={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Ht={};m(Ht,{default:()=>Wt});var Wt,ho=g({"node_modules/@webwriter/widget/messages/settings/am.js"(){Wt={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),Kt={};m(Kt,{default:()=>qt});var qt,po=g({"node_modules/@webwriter/widget/messages/settings/ar.js"(){qt={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),Qt={};m(Qt,{default:()=>Gt});var Gt,mo=g({"node_modules/@webwriter/widget/messages/settings/az.js"(){Gt={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),Zt={};m(Zt,{default:()=>Jt});var Jt,go=g({"node_modules/@webwriter/widget/messages/settings/be.js"(){Jt={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Yt={};m(Yt,{default:()=>Xt});var Xt,vo=g({"node_modules/@webwriter/widget/messages/settings/bg.js"(){Xt={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),ei={};m(ei,{default:()=>ui});var ui,fo=g({"node_modules/@webwriter/widget/messages/settings/bn.js"(){ui={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),ti={};m(ti,{default:()=>ii});var ii,Co=g({"node_modules/@webwriter/widget/messages/settings/bs.js"(){ii={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),ni={};m(ni,{default:()=>si});var si,bo=g({"node_modules/@webwriter/widget/messages/settings/ca.js"(){si={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),ri={};m(ri,{default:()=>ai});var ai,Eo=g({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){ai={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),oi={};m(oi,{default:()=>li});var li,xo=g({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){li={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),di={};m(di,{default:()=>ci});var ci,Ao=g({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){ci={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),hi={};m(hi,{default:()=>pi});var pi,Do=g({"node_modules/@webwriter/widget/messages/settings/cs.js"(){pi={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),mi={};m(mi,{default:()=>gi});var gi,Bo=g({"node_modules/@webwriter/widget/messages/settings/cy.js"(){gi={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),vi={};m(vi,{default:()=>fi});var fi,wo=g({"node_modules/@webwriter/widget/messages/settings/da.js"(){fi={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),Ci={};m(Ci,{default:()=>bi});var bi,yo=g({"node_modules/@webwriter/widget/messages/settings/de.js"(){bi={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),Ei={};m(Ei,{default:()=>xi});var xi,ko=g({"node_modules/@webwriter/widget/messages/settings/dv.js"(){xi={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),Ai={};m(Ai,{default:()=>Di});var Di,Fo=g({"node_modules/@webwriter/widget/messages/settings/el.js"(){Di={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),Bi={};m(Bi,{default:()=>wi});var wi,_o=g({"node_modules/@webwriter/widget/messages/settings/es.js"(){wi={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),yi={};m(yi,{default:()=>ki});var ki,So=g({"node_modules/@webwriter/widget/messages/settings/et.js"(){ki={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),Fi={};m(Fi,{default:()=>_i});var _i,$o=g({"node_modules/@webwriter/widget/messages/settings/eu.js"(){_i={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),Si={};m(Si,{default:()=>$i});var $i,jo=g({"node_modules/@webwriter/widget/messages/settings/fa.js"(){$i={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),ji={};m(ji,{default:()=>zi});var zi,zo=g({"node_modules/@webwriter/widget/messages/settings/fi.js"(){zi={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Pi={};m(Pi,{default:()=>Oi});var Oi,Po=g({"node_modules/@webwriter/widget/messages/settings/fil.js"(){Oi={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),Mi={};m(Mi,{default:()=>Ni});var Ni,Oo=g({"node_modules/@webwriter/widget/messages/settings/fr.js"(){Ni={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),Ti={};m(Ti,{default:()=>Ii});var Ii,Mo=g({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Ii={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Ri={};m(Ri,{default:()=>Li});var Li,No=g({"node_modules/@webwriter/widget/messages/settings/gl.js"(){Li={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Ui={};m(Ui,{default:()=>Vi});var Vi,To=g({"node_modules/@webwriter/widget/messages/settings/gu.js"(){Vi={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),Hi={};m(Hi,{default:()=>Wi});var Wi,Io=g({"node_modules/@webwriter/widget/messages/settings/ha.js"(){Wi={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),Ki={};m(Ki,{default:()=>qi});var qi,Ro=g({"node_modules/@webwriter/widget/messages/settings/he.js"(){qi={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),Qi={};m(Qi,{default:()=>Gi});var Gi,Lo=g({"node_modules/@webwriter/widget/messages/settings/hi.js"(){Gi={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),Zi={};m(Zi,{default:()=>Ji});var Ji,Uo=g({"node_modules/@webwriter/widget/messages/settings/hr.js"(){Ji={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Yi={};m(Yi,{default:()=>Xi});var Xi,Vo=g({"node_modules/@webwriter/widget/messages/settings/hu.js"(){Xi={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),e0={};m(e0,{default:()=>u0});var u0,Ho=g({"node_modules/@webwriter/widget/messages/settings/hy.js"(){u0={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),t0={};m(t0,{default:()=>i0});var i0,Wo=g({"node_modules/@webwriter/widget/messages/settings/id.js"(){i0={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),n0={};m(n0,{default:()=>s0});var s0,Ko=g({"node_modules/@webwriter/widget/messages/settings/is.js"(){s0={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),r0={};m(r0,{default:()=>a0});var a0,qo=g({"node_modules/@webwriter/widget/messages/settings/it.js"(){a0={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),o0={};m(o0,{default:()=>l0});var l0,Qo=g({"node_modules/@webwriter/widget/messages/settings/ja.js"(){l0={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),d0={};m(d0,{default:()=>c0});var c0,Go=g({"node_modules/@webwriter/widget/messages/settings/jv.js"(){c0={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),h0={};m(h0,{default:()=>p0});var p0,Zo=g({"node_modules/@webwriter/widget/messages/settings/ka.js"(){p0={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),m0={};m(m0,{default:()=>g0});var g0,Jo=g({"node_modules/@webwriter/widget/messages/settings/kk.js"(){g0={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),v0={};m(v0,{default:()=>f0});var f0,Yo=g({"node_modules/@webwriter/widget/messages/settings/km.js"(){f0={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),C0={};m(C0,{default:()=>b0});var b0,Xo=g({"node_modules/@webwriter/widget/messages/settings/kn.js"(){b0={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),E0={};m(E0,{default:()=>x0});var x0,el=g({"node_modules/@webwriter/widget/messages/settings/ko.js"(){x0={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),A0={};m(A0,{default:()=>D0});var D0,ul=g({"node_modules/@webwriter/widget/messages/settings/ku.js"(){D0={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),B0={};m(B0,{default:()=>w0});var w0,tl=g({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){w0={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),y0={};m(y0,{default:()=>k0});var k0,il=g({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){k0={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),F0={};m(F0,{default:()=>_0});var _0,nl=g({"node_modules/@webwriter/widget/messages/settings/ky.js"(){_0={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),S0={};m(S0,{default:()=>$0});var $0,sl=g({"node_modules/@webwriter/widget/messages/settings/la.js"(){$0={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),j0={};m(j0,{default:()=>z0});var z0,rl=g({"node_modules/@webwriter/widget/messages/settings/lb.js"(){z0={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),P0={};m(P0,{default:()=>O0});var O0,al=g({"node_modules/@webwriter/widget/messages/settings/lo.js"(){O0={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),M0={};m(M0,{default:()=>N0});var N0,ol=g({"node_modules/@webwriter/widget/messages/settings/lt.js"(){N0={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),T0={};m(T0,{default:()=>I0});var I0,ll=g({"node_modules/@webwriter/widget/messages/settings/lv.js"(){I0={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),R0={};m(R0,{default:()=>L0});var L0,dl=g({"node_modules/@webwriter/widget/messages/settings/mk.js"(){L0={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),U0={};m(U0,{default:()=>V0});var V0,cl=g({"node_modules/@webwriter/widget/messages/settings/ml.js"(){V0={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),H0={};m(H0,{default:()=>W0});var W0,hl=g({"node_modules/@webwriter/widget/messages/settings/mn.js"(){W0={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),K0={};m(K0,{default:()=>q0});var q0,pl=g({"node_modules/@webwriter/widget/messages/settings/mr.js"(){q0={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),Q0={};m(Q0,{default:()=>G0});var G0,ml=g({"node_modules/@webwriter/widget/messages/settings/ms.js"(){G0={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),Z0={};m(Z0,{default:()=>J0});var J0,gl=g({"node_modules/@webwriter/widget/messages/settings/mt.js"(){J0={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),Y0={};m(Y0,{default:()=>X0});var X0,vl=g({"node_modules/@webwriter/widget/messages/settings/my.js"(){X0={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),en={};m(en,{default:()=>un});var un,fl=g({"node_modules/@webwriter/widget/messages/settings/nb.js"(){un={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),tn={};m(tn,{default:()=>nn});var nn,Cl=g({"node_modules/@webwriter/widget/messages/settings/ne.js"(){nn={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),sn={};m(sn,{default:()=>rn});var rn,bl=g({"node_modules/@webwriter/widget/messages/settings/nl.js"(){rn={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),an={};m(an,{default:()=>on});var on,El=g({"node_modules/@webwriter/widget/messages/settings/nn.js"(){on={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),ln={};m(ln,{default:()=>dn});var dn,xl=g({"node_modules/@webwriter/widget/messages/settings/no.js"(){dn={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),cn={};m(cn,{default:()=>hn});var hn,Al=g({"node_modules/@webwriter/widget/messages/settings/om.js"(){hn={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),pn={};m(pn,{default:()=>mn});var mn,Dl=g({"node_modules/@webwriter/widget/messages/settings/or.js"(){mn={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),gn={};m(gn,{default:()=>vn});var vn,Bl=g({"node_modules/@webwriter/widget/messages/settings/pa.js"(){vn={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),fn={};m(fn,{default:()=>Cn});var Cn,wl=g({"node_modules/@webwriter/widget/messages/settings/pl.js"(){Cn={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),bn={};m(bn,{default:()=>En});var En,yl=g({"node_modules/@webwriter/widget/messages/settings/ps.js"(){En={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),xn={};m(xn,{default:()=>An});var An,kl=g({"node_modules/@webwriter/widget/messages/settings/pt.js"(){An={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),Dn={};m(Dn,{default:()=>Bn});var Bn,Fl=g({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){Bn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),wn={};m(wn,{default:()=>yn});var yn,_l=g({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){yn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),kn={};m(kn,{default:()=>Fn});var Fn,Sl=g({"node_modules/@webwriter/widget/messages/settings/ro.js"(){Fn={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),_n={};m(_n,{default:()=>Sn});var Sn,$l=g({"node_modules/@webwriter/widget/messages/settings/ru.js"(){Sn={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),$n={};m($n,{default:()=>jn});var jn,jl=g({"node_modules/@webwriter/widget/messages/settings/si.js"(){jn={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),zn={};m(zn,{default:()=>Pn});var Pn,zl=g({"node_modules/@webwriter/widget/messages/settings/sk.js"(){Pn={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),On={};m(On,{default:()=>Mn});var Mn,Pl=g({"node_modules/@webwriter/widget/messages/settings/sl.js"(){Mn={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),Nn={};m(Nn,{default:()=>Tn});var Tn,Ol=g({"node_modules/@webwriter/widget/messages/settings/so.js"(){Tn={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),In={};m(In,{default:()=>Rn});var Rn,Ml=g({"node_modules/@webwriter/widget/messages/settings/sq.js"(){Rn={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Ln={};m(Ln,{default:()=>Un});var Un,Nl=g({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Un={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Vn={};m(Vn,{default:()=>Hn});var Hn,Tl=g({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){Hn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Wn={};m(Wn,{default:()=>Kn});var Kn,Il=g({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){Kn={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),qn={};m(qn,{default:()=>Qn});var Qn,Rl=g({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){Qn={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Gn={};m(Gn,{default:()=>Zn});var Zn,Ll=g({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){Zn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Jn={};m(Jn,{default:()=>Yn});var Yn,Ul=g({"node_modules/@webwriter/widget/messages/settings/sv.js"(){Yn={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),Xn={};m(Xn,{default:()=>es});var es,Vl=g({"node_modules/@webwriter/widget/messages/settings/sw.js"(){es={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),us={};m(us,{default:()=>ts});var ts,Hl=g({"node_modules/@webwriter/widget/messages/settings/ta.js"(){ts={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),is={};m(is,{default:()=>ns});var ns,Wl=g({"node_modules/@webwriter/widget/messages/settings/te.js"(){ns={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),ss={};m(ss,{default:()=>rs});var rs,Kl=g({"node_modules/@webwriter/widget/messages/settings/tg.js"(){rs={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),as={};m(as,{default:()=>os});var os,ql=g({"node_modules/@webwriter/widget/messages/settings/th.js"(){os={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),ls={};m(ls,{default:()=>ds});var ds,Ql=g({"node_modules/@webwriter/widget/messages/settings/ti.js"(){ds={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),cs={};m(cs,{default:()=>hs});var hs,Gl=g({"node_modules/@webwriter/widget/messages/settings/tk.js"(){hs={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),ps={};m(ps,{default:()=>ms});var ms,Zl=g({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){ms={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),gs={};m(gs,{default:()=>vs});var vs,Jl=g({"node_modules/@webwriter/widget/messages/settings/tr.js"(){vs={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),fs={};m(fs,{default:()=>Cs});var Cs,Yl=g({"node_modules/@webwriter/widget/messages/settings/uk.js"(){Cs={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),bs={};m(bs,{default:()=>Es});var Es,Xl=g({"node_modules/@webwriter/widget/messages/settings/ur.js"(){Es={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),xs={};m(xs,{default:()=>As});var As,e4=g({"node_modules/@webwriter/widget/messages/settings/uz.js"(){As={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),Ds={};m(Ds,{default:()=>Bs});var Bs,u4=g({"node_modules/@webwriter/widget/messages/settings/vi.js"(){Bs={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),ws={};m(ws,{default:()=>ys});var ys,t4=g({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){ys={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),ks={};m(ks,{default:()=>Fs});var Fs,i4=g({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){Fs={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),_s={};m(_s,{default:()=>Ss});var Ss,n4=g({"node_modules/@webwriter/widget/messages/settings/zh.js"(){Ss={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),$s={};m($s,{default:()=>js});var js,s4=g({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){js={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),zs={};m(zs,{default:()=>Ps});var Ps,r4=g({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){Ps={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Ke=globalThis,ku=Ke.ShadowRoot&&(Ke.ShadyCSS===void 0||Ke.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Fu=Symbol(),Os=new WeakMap,Ms=class{constructor(e,u,t){if(this._$cssResult$=!0,t!==Fu)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=u}get styleSheet(){let e=this.o;const u=this.t;if(ku&&e===void 0){const t=u!==void 0&&u.length===1;t&&(e=Os.get(u)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&Os.set(u,e))}return e}toString(){return this.cssText}},a4=e=>new Ms(typeof e=="string"?e:e+"",void 0,Fu),M=(e,...u)=>{const t=e.length===1?e[0]:u.reduce((i,n,s)=>i+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[s+1],e[0]);return new Ms(t,e,Fu)},Ns=(e,u)=>{if(ku)e.adoptedStyleSheets=u.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const t of u){const i=document.createElement("style"),n=Ke.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=t.cssText,e.appendChild(i)}},Ts=ku?e=>e:e=>e instanceof CSSStyleSheet?(u=>{let t="";for(const i of u.cssRules)t+=i.cssText;return a4(t)})(e):e,{is:o4,defineProperty:l4,getOwnPropertyDescriptor:d4,getOwnPropertyNames:c4,getOwnPropertySymbols:h4,getPrototypeOf:p4}=Object,qe=globalThis,Is=qe.trustedTypes,m4=Is?Is.emptyScript:"",g4=qe.reactiveElementPolyfillSupport,ke=(e,u)=>e,pe={toAttribute(e,u){switch(u){case Boolean:e=e?m4:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,u){let t=e;switch(u){case Boolean:t=e!==null;break;case Number:t=e===null?null:Number(e);break;case Object:case Array:try{t=JSON.parse(e)}catch{t=null}}return t}},_u=(e,u)=>!o4(e,u),Rs={attribute:!0,type:String,converter:pe,reflect:!1,useDefault:!1,hasChanged:_u};Symbol.metadata??=Symbol("metadata"),qe.litPropertyMetadata??=new WeakMap;var me=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,u=Rs){if(u.state&&(u.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((u=Object.create(u)).wrapped=!0),this.elementProperties.set(e,u),!u.noAccessor){const t=Symbol(),i=this.getPropertyDescriptor(e,t,u);i!==void 0&&l4(this.prototype,e,i)}}static getPropertyDescriptor(e,u,t){const{get:i,set:n}=d4(this.prototype,e)??{get(){return this[u]},set(s){this[u]=s}};return{get:i,set(s){const r=i?.call(this);n?.call(this,s),this.requestUpdate(e,r,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Rs}static _$Ei(){if(this.hasOwnProperty(ke("elementProperties")))return;const e=p4(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ke("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ke("properties"))){const u=this.properties,t=[...c4(u),...h4(u)];for(const i of t)this.createProperty(i,u[i])}const e=this[Symbol.metadata];if(e!==null){const u=litPropertyMetadata.get(e);if(u!==void 0)for(const[t,i]of u)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[u,t]of this.elementProperties){const i=this._$Eu(u,t);i!==void 0&&this._$Eh.set(i,u)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const u=[];if(Array.isArray(e)){const t=new Set(e.flat(1/0).reverse());for(const i of t)u.unshift(Ts(i))}else e!==void 0&&u.push(Ts(e));return u}static _$Eu(e,u){const t=u.attribute;return t===!1?void 0:typeof t=="string"?t:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,u=this.constructor.elementProperties;for(const t of u.keys())this.hasOwnProperty(t)&&(e.set(t,this[t]),delete this[t]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ns(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,u,t){this._$AK(e,t)}_$ET(e,u){const t=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,t);if(i!==void 0&&t.reflect===!0){const n=(t.converter?.toAttribute!==void 0?t.converter:pe).toAttribute(u,t.type);this._$Em=e,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(e,u){const t=this.constructor,i=t._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const n=t.getPropertyOptions(i),s=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:pe;this._$Em=i;const r=s.fromAttribute(u,n.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(e,u,t,i=!1,n){if(e!==void 0){const s=this.constructor;if(i===!1&&(n=this[e]),t??=s.getPropertyOptions(e),!((t.hasChanged??_u)(n,u)||t.useDefault&&t.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,t))))return;this.C(e,u,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,u,{useDefault:t,reflect:i,wrapped:n},s){t&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??u??this[e]),n!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||t||(u=void 0),this._$AL.set(e,u)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(u){Promise.reject(u)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[i,n]of t){const{wrapped:s}=n,r=this[i];s!==!0||this._$AL.has(i)||r===void 0||this.C(i,void 0,n,r)}}let e=!1;const u=this._$AL;try{e=this.shouldUpdate(u),e?(this.willUpdate(u),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(u)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(u)}willUpdate(e){}_$AE(e){this._$EO?.forEach(u=>u.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(u=>this._$ET(u,this[u])),this._$EM()}updated(e){}firstUpdated(e){}};me.elementStyles=[],me.shadowRootOptions={mode:"open"},me[ke("elementProperties")]=new Map,me[ke("finalized")]=new Map,g4?.({ReactiveElement:me}),(qe.reactiveElementVersions??=[]).push("2.1.2");var Su=globalThis,Ls=e=>e,Qe=Su.trustedTypes,Us=Qe?Qe.createPolicy("lit-html",{createHTML:e=>e}):void 0,$u="$lit$",q=`lit$${Math.random().toFixed(9).slice(2)}$`,ju="?"+q,v4=`<${ju}>`,ue=document,Fe=()=>ue.createComment(""),_e=e=>e===null||typeof e!="object"&&typeof e!="function",zu=Array.isArray,Vs=e=>zu(e)||typeof e?.[Symbol.iterator]=="function",Pu=`[ 	
\f\r]`,Se=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Hs=/-->/g,Ws=/>/g,te=RegExp(`>|${Pu}(?:([^\\s"'>=/]+)(${Pu}*=${Pu}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ks=/'/g,qs=/"/g,Qs=/^(?:script|style|textarea|title)$/i,Ou=e=>(u,...t)=>({_$litType$:e,strings:u,values:t}),C=Ou(1),ge=Ou(2),f4=Ou(3),U=Symbol.for("lit-noChange"),E=Symbol.for("lit-nothing"),Gs=new WeakMap,ie=ue.createTreeWalker(ue,129);function Zs(e,u){if(!zu(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Us!==void 0?Us.createHTML(u):u}var Js=(e,u)=>{const t=e.length-1,i=[];let n,s=u===2?"<svg>":u===3?"<math>":"",r=Se;for(let a=0;a<t;a++){const o=e[a];let d,f,l=-1,p=0;for(;p<o.length&&(r.lastIndex=p,f=r.exec(o),f!==null);)p=r.lastIndex,r===Se?f[1]==="!--"?r=Hs:f[1]!==void 0?r=Ws:f[2]!==void 0?(Qs.test(f[2])&&(n=RegExp("</"+f[2],"g")),r=te):f[3]!==void 0&&(r=te):r===te?f[0]===">"?(r=n??Se,l=-1):f[1]===void 0?l=-2:(l=r.lastIndex-f[2].length,d=f[1],r=f[3]===void 0?te:f[3]==='"'?qs:Ks):r===qs||r===Ks?r=te:r===Hs||r===Ws?r=Se:(r=te,n=void 0);const h=r===te&&e[a+1].startsWith("/>")?" ":"";s+=r===Se?o+v4:l>=0?(i.push(d),o.slice(0,l)+$u+o.slice(l)+q+h):o+q+(l===-2?a:h)}return[Zs(e,s+(e[t]||"<?>")+(u===2?"</svg>":u===3?"</math>":"")),i]},Mu=class Ja{constructor({strings:u,_$litType$:t},i){let n;this.parts=[];let s=0,r=0;const a=u.length-1,o=this.parts,[d,f]=Js(u,t);if(this.el=Ja.createElement(d,i),ie.currentNode=this.el.content,t===2||t===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(n=ie.nextNode())!==null&&o.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(const l of n.getAttributeNames())if(l.endsWith($u)){const p=f[r++],h=n.getAttribute(l).split(q),b=/([.?@])?(.*)/.exec(p);o.push({type:1,index:s,name:b[2],strings:h,ctor:b[1]==="."?Xs:b[1]==="?"?er:b[1]==="@"?ur:$e}),n.removeAttribute(l)}else l.startsWith(q)&&(o.push({type:6,index:s}),n.removeAttribute(l));if(Qs.test(n.tagName)){const l=n.textContent.split(q),p=l.length-1;if(p>0){n.textContent=Qe?Qe.emptyScript:"";for(let h=0;h<p;h++)n.append(l[h],Fe()),ie.nextNode(),o.push({type:2,index:++s});n.append(l[p],Fe())}}}else if(n.nodeType===8)if(n.data===ju)o.push({type:2,index:s});else{let l=-1;for(;(l=n.data.indexOf(q,l+1))!==-1;)o.push({type:7,index:s}),l+=q.length-1}s++}}static createElement(u,t){const i=ue.createElement("template");return i.innerHTML=u,i}};function ne(e,u,t=e,i){if(u===U)return u;let n=i!==void 0?t._$Co?.[i]:t._$Cl;const s=_e(u)?void 0:u._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(e),n._$AT(e,t,i)),i!==void 0?(t._$Co??=[])[i]=n:t._$Cl=n),n!==void 0&&(u=ne(e,n._$AS(e,u.values),n,i)),u}var Ys=class{constructor(e,u){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=u}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:u},parts:t}=this._$AD,i=(e?.creationScope??ue).importNode(u,!0);ie.currentNode=i;let n=ie.nextNode(),s=0,r=0,a=t[0];for(;a!==void 0;){if(s===a.index){let o;a.type===2?o=new Ge(n,n.nextSibling,this,e):a.type===1?o=new a.ctor(n,a.name,a.strings,this,e):a.type===6&&(o=new tr(n,this,e)),this._$AV.push(o),a=t[++r]}s!==a?.index&&(n=ie.nextNode(),s++)}return ie.currentNode=ue,i}p(e){let u=0;for(const t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(e,t,u),u+=t.strings.length-2):t._$AI(e[u])),u++}},Ge=class Ya{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(u,t,i,n){this.type=2,this._$AH=E,this._$AN=void 0,this._$AA=u,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let u=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&u?.nodeType===11&&(u=t.parentNode),u}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(u,t=this){u=ne(this,u,t),_e(u)?u===E||u==null||u===""?(this._$AH!==E&&this._$AR(),this._$AH=E):u!==this._$AH&&u!==U&&this._(u):u._$litType$!==void 0?this.$(u):u.nodeType!==void 0?this.T(u):Vs(u)?this.k(u):this._(u)}O(u){return this._$AA.parentNode.insertBefore(u,this._$AB)}T(u){this._$AH!==u&&(this._$AR(),this._$AH=this.O(u))}_(u){this._$AH!==E&&_e(this._$AH)?this._$AA.nextSibling.data=u:this.T(ue.createTextNode(u)),this._$AH=u}$(u){const{values:t,_$litType$:i}=u,n=typeof i=="number"?this._$AC(u):(i.el===void 0&&(i.el=Mu.createElement(Zs(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{const s=new Ys(n,this),r=s.u(this.options);s.p(t),this.T(r),this._$AH=s}}_$AC(u){let t=Gs.get(u.strings);return t===void 0&&Gs.set(u.strings,t=new Mu(u)),t}k(u){zu(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,n=0;for(const s of u)n===t.length?t.push(i=new Ya(this.O(Fe()),this.O(Fe()),this,this.options)):i=t[n],i._$AI(s),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(u=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);u!==this._$AB;){const i=Ls(u).nextSibling;Ls(u).remove(),u=i}}setConnected(u){this._$AM===void 0&&(this._$Cv=u,this._$AP?.(u))}},$e=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,u,t,i,n){this.type=1,this._$AH=E,this._$AN=void 0,this.element=e,this.name=u,this._$AM=i,this.options=n,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=E}_$AI(e,u=this,t,i){const n=this.strings;let s=!1;if(n===void 0)e=ne(this,e,u,0),s=!_e(e)||e!==this._$AH&&e!==U,s&&(this._$AH=e);else{const r=e;let a,o;for(e=n[0],a=0;a<n.length-1;a++)o=ne(this,r[t+a],u,a),o===U&&(o=this._$AH[a]),s||=!_e(o)||o!==this._$AH[a],o===E?e=E:e!==E&&(e+=(o??"")+n[a+1]),this._$AH[a]=o}s&&!i&&this.j(e)}j(e){e===E?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Xs=class extends $e{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===E?void 0:e}},er=class extends $e{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==E)}},ur=class extends $e{constructor(e,u,t,i,n){super(e,u,t,i,n),this.type=5}_$AI(e,u=this){if((e=ne(this,e,u,0)??E)===U)return;const t=this._$AH,i=e===E&&t!==E||e.capture!==t.capture||e.once!==t.once||e.passive!==t.passive,n=e!==E&&(t===E||i);i&&this.element.removeEventListener(this.name,this,t),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},tr=class{constructor(e,u,t){this.element=e,this.type=6,this._$AN=void 0,this._$AM=u,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(e){ne(this,e)}},C4={M:$u,P:q,A:ju,C:1,L:Js,R:Ys,D:Vs,V:ne,I:Ge,H:$e,N:er,U:ur,B:Xs,F:tr},b4=Su.litHtmlPolyfillSupport;b4?.(Mu,Ge),(Su.litHtmlVersions??=[]).push("3.3.3");var E4=(e,u,t)=>{const i=t?.renderBefore??u;let n=i._$litPart$;if(n===void 0){const s=t?.renderBefore??null;i._$litPart$=n=new Ge(u.insertBefore(Fe(),s),s,void 0,t??{})}return n._$AI(e),n},Nu=globalThis,se=class extends me{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const u=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=E4(u,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};se._$litElement$=!0,se.finalized=!0,Nu.litElementHydrateSupport?.({LitElement:se});var x4=Nu.litElementPolyfillSupport;x4?.({LitElement:se}),(Nu.litElementVersions??=[]).push("4.2.2");function ir(e,u){return Object.is(e,u)}var j=null,je=!1,Ze=1,Je=Symbol("SIGNAL");function ve(e){const u=j;return j=e,u}function A4(){return j}function D4(){return je}var Tu={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Ye(e){if(je)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(j===null)return;j.consumerOnSignalRead(e);const u=j.nextProducerIndex++;if(fe(j),u<j.producerNode.length&&j.producerNode[u]!==e&&Iu(j)){const t=j.producerNode[u];Xe(t,j.producerIndexOfThis[u])}j.producerNode[u]!==e&&(j.producerNode[u]=e,j.producerIndexOfThis[u]=Iu(j)?rr(e,j,u):0),j.producerLastReadVersion[u]=e.version}function B4(){Ze++}function nr(e){if(!(!e.dirty&&e.lastCleanEpoch===Ze)){if(!e.producerMustRecompute(e)&&!_4(e)){e.dirty=!1,e.lastCleanEpoch=Ze;return}e.producerRecomputeValue(e),e.dirty=!1,e.lastCleanEpoch=Ze}}function sr(e){if(e.liveConsumerNode===void 0)return;const u=je;je=!0;try{for(const t of e.liveConsumerNode)t.dirty||y4(t)}finally{je=u}}function w4(){return j?.consumerAllowSignalWrites!==!1}function y4(e){e.dirty=!0,sr(e),e.consumerMarkedDirty?.call(e.wrapper??e)}function k4(e){return e&&(e.nextProducerIndex=0),ve(e)}function F4(e,u){if(ve(u),!(!e||e.producerNode===void 0||e.producerIndexOfThis===void 0||e.producerLastReadVersion===void 0)){if(Iu(e))for(let t=e.nextProducerIndex;t<e.producerNode.length;t++)Xe(e.producerNode[t],e.producerIndexOfThis[t]);for(;e.producerNode.length>e.nextProducerIndex;)e.producerNode.pop(),e.producerLastReadVersion.pop(),e.producerIndexOfThis.pop()}}function _4(e){fe(e);for(let u=0;u<e.producerNode.length;u++){const t=e.producerNode[u],i=e.producerLastReadVersion[u];if(i!==t.version||(nr(t),i!==t.version))return!0}return!1}function rr(e,u,t){if(Ru(e),fe(e),e.liveConsumerNode.length===0){e.watched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)e.producerIndexOfThis[i]=rr(e.producerNode[i],e,i)}return e.liveConsumerIndexOfThis.push(t),e.liveConsumerNode.push(u)-1}function Xe(e,u){if(Ru(e),fe(e),typeof ngDevMode<"u"&&ngDevMode&&u>=e.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${u} is out of bounds of ${e.liveConsumerNode.length} consumers)`);if(e.liveConsumerNode.length===1){e.unwatched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)Xe(e.producerNode[i],e.producerIndexOfThis[i])}const t=e.liveConsumerNode.length-1;if(e.liveConsumerNode[u]=e.liveConsumerNode[t],e.liveConsumerIndexOfThis[u]=e.liveConsumerIndexOfThis[t],e.liveConsumerNode.length--,e.liveConsumerIndexOfThis.length--,u<e.liveConsumerNode.length){const i=e.liveConsumerIndexOfThis[u],n=e.liveConsumerNode[u];fe(n),n.producerIndexOfThis[i]=u}}function Iu(e){return e.consumerIsAlwaysLive||(e?.liveConsumerNode?.length??0)>0}function fe(e){e.producerNode??=[],e.producerIndexOfThis??=[],e.producerLastReadVersion??=[]}function Ru(e){e.liveConsumerNode??=[],e.liveConsumerIndexOfThis??=[]}function ar(e){if(nr(e),Ye(e),e.value===Vu)throw e.error;return e.value}function S4(e){const u=Object.create($4);u.computation=e;const t=()=>ar(u);return t[Je]=u,t}var Lu=Symbol("UNSET"),Uu=Symbol("COMPUTING"),Vu=Symbol("ERRORED"),$4={...Tu,value:Lu,dirty:!0,error:null,equal:ir,producerMustRecompute(e){return e.value===Lu||e.value===Uu},producerRecomputeValue(e){if(e.value===Uu)throw new Error("Detected cycle in computations.");const u=e.value;e.value=Uu;const t=k4(e);let i,n=!1;try{i=e.computation.call(e.wrapper),n=u!==Lu&&u!==Vu&&e.equal.call(e.wrapper,u,i)}catch(s){i=Vu,e.error=s}finally{F4(e,t)}if(n){e.value=u;return}e.value=i,e.version++}};function j4(){throw new Error}var z4=j4;function P4(){z4()}function O4(e){const u=Object.create(T4);u.value=e;const t=()=>(Ye(u),u.value);return t[Je]=u,t}function M4(){return Ye(this),this.value}function N4(e,u){w4()||P4(),e.equal.call(e.wrapper,e.value,u)||(e.value=u,I4(e))}var T4={...Tu,equal:ir,value:void 0};function I4(e){e.version++,B4(),sr(e)}var P=Symbol("node"),$;(e=>{class u{[P];#e(){}static{e.isState=n=>typeof n=="object"&&#e in n}constructor(n,s={}){const a=O4(n)[Je];if(this[P]=a,a.wrapper=this,s){const o=s.equals;o&&(a.equal=o),a.watched=s[e.subtle.watched],a.unwatched=s[e.subtle.unwatched]}}get(){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return M4.call(this[P])}set(n){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(D4())throw new Error("Writes to signals not permitted during Watcher callback");const s=this[P];N4(s,n)}}e.State=u;class t{[P];#e(){}static{e.isComputed=n=>typeof n=="object"&&#e in n}constructor(n,s){const a=S4(n)[Je];if(a.consumerAllowSignalWrites=!0,this[P]=a,a.wrapper=this,s){const o=s.equals;o&&(a.equal=o),a.watched=s[e.subtle.watched],a.unwatched=s[e.subtle.unwatched]}}get(){if(!(0,e.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return ar(this[P])}}e.Computed=t,(i=>{function n(l){let p,h=null;try{h=ve(null),p=l()}finally{ve(h)}return p}i.untrack=n;function s(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return l[P].producerNode?.map(p=>p.wrapper)??[]}i.introspectSources=s;function r(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called introspectSinks without a Signal argument");return l[P].liveConsumerNode?.map(p=>p.wrapper)??[]}i.introspectSinks=r;function a(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called hasSinks without a Signal argument");const p=l[P].liveConsumerNode;return p?p.length>0:!1}i.hasSinks=a;function o(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called hasSources without a Computed or Watcher argument");const p=l[P].producerNode;return p?p.length>0:!1}i.hasSources=o;class d{[P];#e(){}static{e.isWatcher=p=>#e in p}constructor(p){let h=Object.create(Tu);h.wrapper=this,h.consumerMarkedDirty=p,h.consumerIsAlwaysLive=!0,h.consumerAllowSignalWrites=!1,h.producerNode=[],this[P]=h}#u(p){for(const h of p)if(!(0,e.isComputed)(h)&&!(0,e.isState)(h))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...p){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#u(p);const h=this[P];h.dirty=!1;const b=ve(h);for(const D of p)Ye(D[P]);ve(b)}unwatch(...p){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#u(p);const h=this[P];fe(h);for(let b=h.producerNode.length-1;b>=0;b--)if(p.includes(h.producerNode[b].wrapper)){Xe(h.producerNode[b],h.producerIndexOfThis[b]);const D=h.producerNode.length-1;if(h.producerNode[b]=h.producerNode[D],h.producerIndexOfThis[b]=h.producerIndexOfThis[D],h.producerNode.length--,h.producerIndexOfThis.length--,h.nextProducerIndex--,b<h.producerNode.length){const y=h.producerIndexOfThis[b],B=h.producerNode[b];Ru(B),B.liveConsumerIndexOfThis[y]=b}}}getPending(){if(!(0,e.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[P].producerNode.filter(h=>h.dirty).map(h=>h.wrapper)}}i.Watcher=d;function f(){return A4()?.wrapper}i.currentComputed=f,i.watched=Symbol("watched"),i.unwatched=Symbol("unwatched")})(e.subtle||(e.subtle={}))})($||($={}));var Hu=!1,or=new $.subtle.Watcher(()=>{Hu||(Hu=!0,queueMicrotask(()=>{Hu=!1;for(const e of or.getPending())e.get();or.watch()}))}),R4=Symbol("SignalWatcherBrand"),L4=new FinalizationRegistry(e=>{e.unwatch(...$.subtle.introspectSources(e))}),lr=new WeakMap;function U4(e){return e[R4]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),e):class extends e{constructor(){super(...arguments),this._$St=new Map,this._$So=new $.State(0),this._$Si=!1}_$Sl(){var u,t;const i=[],n=[];this._$St.forEach((r,a)=>{(r?.beforeUpdate?i:n).push(a)});const s=(u=this.h)===null||u===void 0?void 0:u.getPending().filter(r=>r!==this._$Su&&!this._$St.has(r));i.forEach(r=>r.get()),(t=this._$Su)===null||t===void 0||t.get(),s.forEach(r=>r.get()),n.forEach(r=>r.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new $.Computed(()=>{this._$So.get(),super.performUpdate()});const u=this.h=new $.subtle.Watcher(function(){const t=lr.get(this);t!==void 0&&(t._$Si===!1&&(new Set(this.getPending()).has(t._$Su)?t.requestUpdate():t._$Sv()),this.watch())});lr.set(u,this),L4.register(this,u),u.watch(this._$Su),u.watch(...Array.from(this._$St).map(([t])=>t))}_$Sp(){if(this.h===void 0)return;let u=!1;this.h.unwatch(...$.subtle.introspectSources(this.h).filter(t=>{var i;const n=((i=this._$St.get(t))===null||i===void 0?void 0:i.manualDispose)!==!0;return n&&this._$St.delete(t),u||(u=!n),n})),u||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(u,t){var i;this._$S_();const n=new $.Computed(()=>{u()});return this.h.watch(n),this._$St.set(n,t),(i=t?.beforeUpdate)!==null&&i!==void 0&&i?$.subtle.untrack(()=>n.get()):this.updateComplete.then(()=>$.subtle.untrack(()=>n.get())),()=>{this._$St.delete(n),this.h.unwatch(n),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var Q={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},eu=e=>(...u)=>({_$litDirective$:e,values:u}),uu=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,u,t){this._$Ct=e,this._$AM=u,this._$Ci=t}_$AS(e,u){return this.update(e,u)}update(e,u){return this.render(...u)}},{I:V4}=C4,dr=e=>e,H4=(e,u)=>u===void 0?e?._$litType$!==void 0:e?._$litType$===u,cr=e=>e.strings===void 0,hr=()=>document.createComment(""),ze=(e,u,t)=>{const i=e._$AA.parentNode,n=u===void 0?e._$AB:u._$AA;if(t===void 0){const s=i.insertBefore(hr(),n),r=i.insertBefore(hr(),n);t=new V4(s,r,e,e.options)}else{const s=t._$AB.nextSibling,r=t._$AM,a=r!==e;if(a){let o;t._$AQ?.(e),t._$AM=e,t._$AP!==void 0&&(o=e._$AU)!==r._$AU&&t._$AP(o)}if(s!==n||a){let o=t._$AA;for(;o!==s;){const d=dr(o).nextSibling;dr(i).insertBefore(o,n),o=d}}}return t},re=(e,u,t=e)=>(e._$AI(u,t),e),W4={},pr=(e,u=W4)=>e._$AH=u,K4=e=>e._$AH,Wu=e=>{e._$AR(),e._$AA.remove()},Pe=(e,u)=>{const t=e._$AN;if(t===void 0)return!1;for(const i of t)i._$AO?.(u,!1),Pe(i,u);return!0},tu=e=>{let u,t;do{if((u=e._$AM)===void 0)break;t=u._$AN,t.delete(e),e=u}while(t?.size===0)},mr=e=>{for(let u;u=e._$AM;e=u){let t=u._$AN;if(t===void 0)u._$AN=t=new Set;else if(t.has(e))break;t.add(e),G4(u)}};function q4(e){this._$AN!==void 0?(tu(this),this._$AM=e,mr(this)):this._$AM=e}function Q4(e,u=!1,t=0){const i=this._$AH,n=this._$AN;if(n!==void 0&&n.size!==0)if(u)if(Array.isArray(i))for(let s=t;s<i.length;s++)Pe(i[s],!1),tu(i[s]);else i!=null&&(Pe(i,!1),tu(i));else Pe(this,e)}var G4=e=>{e.type==Q.CHILD&&(e._$AP??=Q4,e._$AQ??=q4)},Z4=class extends uu{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,u,t){super._$AT(e,u,t),mr(this),this.isConnected=e._$AU}_$AO(e,u=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),u&&(Pe(this,e),tu(this))}setValue(e){if(cr(this._$Ct))this._$Ct._$AI(e,this);else{const u=[...this._$Ct._$AH];u[this._$Ci]=e,this._$Ct._$AI(u,this,0)}}disconnected(){}reconnected(){}},Ku=!1,qu=new $.subtle.Watcher(async()=>{Ku||(Ku=!0,queueMicrotask(()=>{Ku=!1;for(const e of qu.getPending())e.get();qu.watch()}))}),J4=class extends Z4{_$S_(){var e,u;this._$Sm===void 0&&(this._$Sj=new $.Computed(()=>{var t;const i=(t=this._$SW)===null||t===void 0?void 0:t.get();return this.setValue(i),i}),this._$Sm=(u=(e=this._$Sk)===null||e===void 0?void 0:e.h)!==null&&u!==void 0?u:qu,this._$Sm.watch(this._$Sj),$.subtle.untrack(()=>{var t;return(t=this._$Sj)===null||t===void 0?void 0:t.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(e){return $.subtle.untrack(()=>e.get())}update(e,[u]){var t,i;return(t=this._$Sk)!==null&&t!==void 0||(this._$Sk=(i=e.options)===null||i===void 0?void 0:i.host),u!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=u,this._$S_(),$.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},Y4=eu(J4),gr=e=>(u,...t)=>e(u,...t.map(i=>i instanceof $.State||i instanceof $.Computed?Y4(i):i)),i3=gr(C),n3=gr(ge),s3=$.State,r3=$.Computed;function vr(e,u){return new Promise(t=>{let i=!1;const n=r=>{i||(i=!0,t(r))},s=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:u?.media,accept:u?.accept,resolve:n}});e.dispatchEvent(s),s.defaultPrevented||n(null)})}var iu=e=>typeof e=="number"&&Number.isFinite(e),nu=e=>typeof e=="string",fr=e=>typeof e=="boolean",Cr=e=>Array.isArray(e)&&e.every(iu),br=e=>{if(!e||typeof e!="object")return!1;const{columns:u,rows:t}=e;return Array.isArray(u)&&u.every(nu)&&Array.isArray(t)&&t.every(i=>Array.isArray(i)&&i.every(n=>n===null||nu(n)||iu(n)))},Er={number:iu,string:nu,boolean:fr,series:Cr,table:br};function X4(e,u){return Object.hasOwn(Er,e)&&Er[e](u)}function ed(e,u){const{accepts:t}=e;return!Array.isArray(t)||!t.length?!0:typeof u=="string"&&t.includes(u)}var xr=["label","description","placeholder","confirm","disabledReason"],Ar=["hidden","disabled","readOnly"],ud={hidden:!1,disabled:!0,readOnly:!0},Dr=["options","children"];function Qu(e){if(!e||typeof e!="object")return!1;const u=e;return xr.some(t=>typeof u[t]=="function")||Ar.some(t=>typeof u[t]=="function")||Dr.some(t=>Array.isArray(u[t])&&u[t].some(Qu))}function Br(e,u){if(!Qu(u))return u;const t={...u};for(const i of xr)if(typeof t[i]=="function")try{t[i]=t[i](e)}catch{t[i]=void 0}for(const i of Ar)if(typeof t[i]=="function"){let n;try{n=t[i](e)}catch{n=ud[i]}t[i]=n===void 0?void 0:!!n}for(const i of Dr)Array.isArray(t[i])&&(t[i]=t[i].map(n=>Br(e,n)));return t}function wr(e){return!!e&&typeof e=="object"&&Object.values(e).some(Qu)}function su(e,u){return wr(u)?Object.fromEntries(Object.entries(u).map(([t,i])=>[t,Br(e,i)])):u}var td=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Gu(e){const u=e.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(u)&&!td.has(u)}var ru=new WeakMap,yr=["datapending","datachange","dataerror","datarelease"],kr=["contenteditable","lang","shared","id","standalone"];function Zu(e){for(let u=e;u;){const t=u.closest("[lang]");if(t)return t.getAttribute("lang")??"";const i=u.getRootNode();u=i instanceof ShadowRoot?i.host:null}return""}var id=class{constructor(e,u={}){this.host=e,this.callbacks=u}#e;#u;#t;#s=new Set;#a;get lang(){return this.callbacks.language?.()??Zu(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(e){e===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",e)}getSnapshot=()=>{const e=this.dataBlock,u=this.#a,t=Object.fromEntries((this.callbacks.attributes?.()??[]).map(s=>[s,this.host.getAttribute(s)])),i=u&&Object.keys(t).length===Object.keys(u.attributes).length&&Object.entries(t).every(([s,r])=>u.attributes[s]===r),n={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:i?u.attributes:Object.freeze(t),data:e?.textContent??null,dataType:this.#f(e),dataBlock:e,dataSlot:e?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#D(e),dataError:this.#p};return u&&Object.entries(n).every(([s,r])=>u[s]===r)?u:this.#a=Object.freeze(n)};subscribe=e=>(this.#s.add(e),()=>{this.#s.delete(e)});#i(e,u){this.callbacks.update?.(e,u),this.#s.forEach(t=>t())}attributeChanged(e,u,t){u!==t&&(e==="lang"||e==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(e)&&this.#i(e,u)):e==="shared"||e==="id"?(this.#d=null,this.host.isConnected?this.#v():this.callbacks.attributes?.().includes(e)&&this.#i(e,u)):this.#i(e,u))}contextChanged(){const e=this.lang,u=this.editable;if(e!==this.#u){const t=this.#u;this.#u=e,this.#i("lang",t)}if(u!==this.#t){const t=this.#t;this.#t=u,this.#i("editable",t)}}get dataBlock(){const e=Array.from(this.host.children).filter(u=>u.namespaceURI==="http://www.w3.org/1999/xhtml"&&u.localName==="script"&&Gu(u.type)&&!u.hasAttribute("src"));return e.find(u=>this.#n(u))??e[0]??null}#n(e){return!!e&&e.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(e.type)}#r(e){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),e?.type,e?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(u=>u.nodeType===7&&u.nodeName==="ww-grouping").map(u=>u.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#f(this.dataBlock)}#f(e){return e?.type??this.host.constructor.dataType}#o;#m;#d=null;#A;#c=!1;#g;#h="local";#l=!1;#C;#p=null;get dataReady(){return this.#D(this.dataBlock)}#D(e){if(!this.host.isConnected)return!1;if(!this.#n(e))return!0;const u=this.#r(e);return e===this.#o&&this.#m===u&&(!this.#c||e===this.#d&&this.#A===u)}#E(e=this.dataBlock){return{block:e,mode:this.#h}}#v(){if(!(!this.host.isConnected||this.#l)){this.#l=!0;try{const e=this.dataBlock,u=this.#r(e);if(e!==this.#o||u!==this.#m){if(this.#o=e,this.#m=u,this.#d=null,this.#p=null,this.#c=!1,this.#h="local",this.#n(e)){const t=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,i=new t("datarequest",{bubbles:!0,cancelable:!0});e.dispatchEvent(i)||(this.#c=!0)}this.#c||this.#b("local")}else!this.#c&&this.data!==this.#g&&this.#b("local");this.#i("data")}finally{this.#l=!1}}}#b(e){this.#h=e,this.#d=this.dataBlock,this.#A=this.#r(this.#d),this.#g=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#E()),this.#i("data")}#B=e=>{const u=this.dataBlock;if(!this.host.isConnected||!u||e.target!==u||!this.#n(u))return;if(e.type==="datarelease"){this.#o=void 0,this.#v();return}const t=e.detail;this.#c=!0,this.#o=u,this.#m=this.#r(u),t?.mode?this.#h=t.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),e.type==="datachange"?this.#b(this.#h):(e.type==="datapending"?(this.#d=null,this.#p=null,this.callbacks.dataPending?.(this.#E(u))):(this.#p=new Error(t?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#E(u))),this.#i("data"))};setData(e,u,t={}){if(!Gu(e))throw new TypeError(`'${e}' is not a data block type`);if(Object.keys(t).some(r=>r.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#v();const i=this.dataBlock;if(i&&this.#c&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const n=e==="application/json"?u.replace(/</g,"\\u003c"):u;if(/<\/script[\s/>]/i.test(n))throw new TypeError("Data blocks cannot contain a closing script tag");const s=i??this.host.ownerDocument.createElement("script");for(const[r,a]of Object.entries(t))s.setAttribute(r,a);s.type=e,s.textContent=n,i||this.host.append(s),this.#i("data")}connect(){const{host:e}=this;if(this.#e)return;const u=this.#e=e.ownerDocument,t=u.defaultView?.MutationObserver??MutationObserver;let i=ru.get(u);if(!i){const s=new Set,r=new t(()=>s.forEach(a=>a.contextChanged()));r.observe(u.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),i={runtimes:s,observer:r},ru.set(u,i)}i.runtimes.add(this),this.#u=void 0,this.contextChanged();const n=u.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const s of yr)n.addEventListener.call(e,s,this.#B);this.#C=new t(()=>this.#v()),this.#C.observe(e,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#o=void 0,this.#v()}disconnect(){const e=this.#e;if(!e)return;this.#e=void 0,this.#C?.disconnect(),this.#C=void 0;const u=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const i of yr)u.removeEventListener.call(this.host,i,this.#B);this.#d=null;const t=ru.get(e);t?.runtimes.delete(this),t&&!t.runtimes.size&&(t.observer.disconnect(),ru.delete(e))}},Y=eu(class extends uu{constructor(e){if(super(e),e.type!==Q.PROPERTY&&e.type!==Q.ATTRIBUTE&&e.type!==Q.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!cr(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[u]){if(u===U||u===E)return u;const t=e.element,i=e.name;if(e.type===Q.PROPERTY){if(u===t[i])return U}else if(e.type===Q.BOOLEAN_ATTRIBUTE){if(!!u===t.hasAttribute(i))return U}else if(e.type===Q.ATTRIBUTE&&t.getAttribute(i)===u+"")return U;return pr(e),u}}),Fr=(e,u,t)=>{const i=new Map;for(let n=u;n<=t;n++)i.set(e[n],n);return i},Ju=eu(class extends uu{constructor(e){if(super(e),e.type!==Q.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,u,t){let i;t===void 0?t=u:u!==void 0&&(i=u);const n=[],s=[];let r=0;for(const a of e)n[r]=i?i(a,r):r,s[r]=t(a,r),r++;return{values:s,keys:n}}render(e,u,t){return this.dt(e,u,t).values}update(e,[u,t,i]){const n=K4(e),{values:s,keys:r}=this.dt(u,t,i);if(!Array.isArray(n))return this.ut=r,s;const a=this.ut??=[],o=[];let d,f,l=0,p=n.length-1,h=0,b=s.length-1;for(;l<=p&&h<=b;)if(n[l]===null)l++;else if(n[p]===null)p--;else if(a[l]===r[h])o[h]=re(n[l],s[h]),l++,h++;else if(a[p]===r[b])o[b]=re(n[p],s[b]),p--,b--;else if(a[l]===r[b])o[b]=re(n[l],s[b]),ze(e,o[b+1],n[l]),l++,b--;else if(a[p]===r[h])o[h]=re(n[p],s[h]),ze(e,n[l],n[p]),p--,h++;else if(d===void 0&&(d=Fr(r,h,b),f=Fr(a,l,p)),d.has(a[l]))if(d.has(a[p])){const D=f.get(r[h]),y=D!==void 0?n[D]:null;if(y===null){const B=ze(e,n[l]);re(B,s[h]),o[h]=B}else o[h]=re(y,s[h]),ze(e,n[l],y),n[D]=null;h++}else Wu(n[p]),p--;else Wu(n[l]),l++;for(;h<=b;){const D=ze(e,o[b+1]);re(D,s[h]),o[h++]=D}for(;l<=p;){const D=n[l++];D!==null&&Wu(D)}return this.ut=r,pr(e,o),U}}),_r={};m(_r,{compatibleControl:()=>Mr,formatWidgetDuration:()=>$r,isRecord:()=>N,isWidgetFileFormat:()=>ad,localizedText:()=>Tr,matchesWidgetFileFormat:()=>od,parseWidgetDuration:()=>jr,readWidgetOption:()=>md,validWidgetOptionValue:()=>gd,widgetActionRows:()=>fd,widgetActionState:()=>cd,widgetConversionMethod:()=>Cd,widgetDeclarations:()=>pd,widgetOptionAttribute:()=>Pr,widgetOptionAttributeValue:()=>hd,widgetOptionControls:()=>nd,widgetOptionDeclaration:()=>Ir,widgetOptionGroupState:()=>ld,widgetOptionState:()=>Nr,widgetOptionType:()=>zr,widgetOptionTypes:()=>Sr,widgetOptionValue:()=>Ee,widgetReferenceOption:()=>vd,widgetTreeLeaves:()=>au});var Sr=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],nd=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],sd=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,rd=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function ad(e){return typeof e=="string"&&(sd.test(e)||rd.test(e))}function od(e,u){const t=u.toLowerCase();return t.startsWith(".")?e.name.toLowerCase().endsWith(t):e.type.split(";",1)[0].trim().toLowerCase()===t}function $r(e){if(!Number.isFinite(e)||e<0)return"";const[u,t=""]=e.toFixed(9).split("."),i=Number(u),n=Math.floor(i/3600),s=Math.floor(i/60)%60,r=t.replace(/0+$/,"");return`${n?`${n}:${String(s).padStart(2,"0")}`:s}:${String(i%60).padStart(2,"0")}${r?`.${r}`:""}`}function jr(e){const u=e.trim().split(":");if(u.length>3||!u.every((n,s)=>(s===u.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(n)))return;const t=u.map(Number);if(t.slice(1).some(n=>n>=60))return;const i=t.reduce((n,s)=>n*60+s,0);return Number.isFinite(i)?i:void 0}var N=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Ce=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,be=e=>typeof e=="string"?e:void 0,O=(e,u)=>{if(typeof e=="string")return e;if(!N(e))return;const t=Object.entries(e).filter(i=>typeof i[1]=="string");return Tr(Object.fromEntries(t),u)},Yu=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,u=>u.toUpperCase());function zr(e){return e===Boolean?"boolean":e===Number?"number":e===Array?"array":e===Object?"object":e===String||e===void 0?"string":Sr.includes(e)?e:"string"}function Pr(e,u){return u.attribute===!1?null:typeof u.attribute=="string"?u.attribute:e.toLowerCase()}function Ee(e,u=0){return e==null||u>8?null:typeof e=="string"||typeof e=="boolean"?e:typeof e=="number"?Number.isFinite(e)?e:null:Array.isArray(e)?e.slice(0,1e3).map(t=>Ee(t,u+1)):N(e)&&Object.getPrototypeOf(e)===Object.prototype||N(e)&&Object.getPrototypeOf(e)===null?Object.fromEntries(Object.entries(e).slice(0,1e3).map(([t,i])=>[t,Ee(i,u+1)])):null}var Or=(e,u)=>({...e.hidden===!0?{hidden:!0}:{},...e.disabled===!0?{disabled:!0}:{},...O(e.disabledReason,u)?{disabledReason:O(e.disabledReason,u)}:{}});function ld(e,u,t){const i=N(u)?u:{};return{name:e,label:O(i.label,t)??Yu(e),...O(i.description,t)?{description:O(i.description,t)}:{},...i.collapsible===!0?{collapsible:!0}:{},...i.collapsed===!0?{collapsed:!0}:{},...i.advanced===!0?{advanced:!0}:{}}}var Mr=(e,u,t)=>e==="boolean"?u==="checkbox"||u==="switch":e==="string"?u==="language":e==="number"?u==="input"||u==="range"||u==="duration":e==="select"?u==="select"||t===!0&&u==="tree"||!t&&(u==="radio"||u==="segmented"):!1;function dd(e,u){const t=new Set;let i=1e3;const n=(s,r=0)=>r>8?[]:s.slice(0,Math.max(0,i)).flatMap(a=>{if(i--<=0||!N(a))return[];const o=O(a.label,u)??be(a.value)??"Group",d=O(a.description,u),f={label:o,...d?{description:d}:{}};if(Array.isArray(a.children)){const l=n(a.children,r+1);return l.length?[{...f,children:l}]:[]}return typeof a.value!="string"||t.has(a.value)?[]:(t.add(a.value),[{...f,value:a.value}])});return n(e)}function au(e){return e.flatMap(u=>u.children?au(u.children):typeof u.value=="string"?[{value:u.value,label:u.label,...u.description?{description:u.description}:{}}]:[])}function Nr(e,u,t,i){const n=N(u)?u:{},s=zr(n.type),r=s==="select"&&n.multiple===!0&&n.control==="tree"?dd(Array.isArray(n.options)?n.options:[],i):void 0,a=r?au(r):Array.isArray(n.options)?n.options.flatMap(d=>N(d)&&typeof d.value=="string"?[{value:d.value,label:O(d.label,i)??d.value,...O(d.description,i)?{description:O(d.description,i)}:{}}]:[]):void 0,o={...Or(n,i),name:e,type:s,label:O(n.label,i)??Yu(e),attribute:Pr(e,n),value:Ee(t),...s==="boolean"&&n.attribute!==!1&&n.inverted===!0?{inverted:!0}:{},description:O(n.description,i),placeholder:O(n.placeholder,i),multiline:n.multiline===!0||void 0,min:Ce(n.min),max:Ce(n.max),step:Ce(n.step),pattern:be(n.pattern),minlength:Ce(n.minlength),maxlength:Ce(n.maxlength),swatches:Array.isArray(n.swatches)?n.swatches.filter(d=>typeof d=="string"):void 0,media:s==="media"&&(n.media==="image"||n.media==="audio"||n.media==="video")?n.media:void 0,accept:s==="media"?be(n.accept):void 0,multiple:n.multiple===!0||void 0,choices:a,tree:r,selector:s==="reference"?be(n.selector):void 0,excludeSelf:s==="reference"&&typeof n.excludeSelf=="boolean"?n.excludeSelf:void 0,group:be(n.group),control:Mr(s,n.control,n.multiple)?n.control:void 0,unit:be(n.unit),steps:s==="number"&&Array.isArray(n.steps)?[...new Set(n.steps.filter(d=>Ce(d)!==void 0))].sort((d,f)=>d-f):void 0,readOnly:n.readOnly===!0||void 0};return Object.fromEntries(Object.entries(o).filter(([,d])=>d!==void 0))}function cd(e,u,t){const i=N(u)?u:{},n=O(i.description,t);return{name:e,label:O(i.label,t)??Yu(e),...n?{description:n}:{},...Or(i,t),...typeof i.group=="string"?{group:i.group}:{},...typeof i.buttonGroup=="string"?{buttonGroup:i.buttonGroup}:{},...typeof i.icon=="string"?{icon:i.icon}:{},...i.intent==="default"||i.intent==="danger"?{intent:i.intent}:{},...O(i.confirm,t)?{confirm:O(i.confirm,t)}:{},...N(i.input)&&i.input.type==="file"?{input:{type:"file",...typeof i.input.accept=="string"?{accept:i.input.accept}:{},...i.input.multiple===!0?{multiple:!0}:{}}}:{}}}function hd(e,u,t=!1,i=!1){return e==="boolean"?u===!i?"":null:u===null||u===""?null:e==="object"||e==="array"||e==="select"&&t?JSON.stringify(u):String(u)}function Tr(e,u){if(typeof e=="string")return e;if(!e)return;const t=u.toLowerCase(),i=Object.keys(e).find(r=>r.toLowerCase()===t),n=t.split("-")[0],s=Object.keys(e).find(r=>r.toLowerCase()===n);return i&&e[i]||s&&e[s]||e._}function pd(e,u){const t=i=>{try{const n=e[i],s=N(n)?n:e.constructor[i];return N(s)?i==="convertFrom"||i==="convertTo"?s:su(e,s)??{}:{}}catch{return{}}};return u==="options"?{...t("dynamicOptions"),...t(u)}:t(u)}function Ir(e,u,t){if(!N(t)||typeof t.attribute=="string"||t.attribute===!1)return t;let i;try{i=e.constructor.elementProperties}catch{return t}const n=i instanceof Map?i.get(u):void 0;return N(n)?typeof n.attribute=="string"||n.attribute===!1?{...t,attribute:n.attribute}:n.state===!0?{...t,attribute:!1}:t:t}function md(e,u,t,i){const n=Ir(e,u,t);let s=null;try{s=e[u]}catch{}const r=Nr(u,n,s,i);if(r.inverted&&r.attribute!==null)return{...r,value:!e.hasAttribute(r.attribute)};if(s!==void 0||r.attribute===null)return r;const a=e.getAttribute(r.attribute),o=r.type==="boolean"?a!==null:r.type==="number"&&a!==null?Number(a):a;return{...r,value:Ee(o)}}function gd(e,u,t){if(u===null||u==="")return!0;if(e.type==="boolean")return typeof u=="boolean";if(e.type==="number")return typeof u=="number"&&Number.isFinite(u)&&(e.control!=="duration"||u>=0)&&(e.min===void 0||u>=e.min)&&(e.max===void 0||u<=e.max)&&(!e.steps?.length||e.steps.includes(u))&&(e.control!=="duration"||!e.step||e.step<=0||Math.abs((u-(e.min??0))/e.step-Math.round((u-(e.min??0))/e.step))<1e-7);if(e.type==="reference")return typeof u=="string"&&!!e.choices?.some(i=>i.value===u);if(e.type==="select"){let i=null;if(e.control==="tree")try{i=t[e.name]}catch{return!1}const n=s=>typeof s=="string"&&(e.control==="tree"?!!e.choices?.some(r=>r.value===s)||Array.isArray(i)&&i.includes(s):!e.choices?.length||e.choices.some(r=>r.value===s));return e.multiple?Array.isArray(u)&&u.every(n):n(u)}return!0}function vd(e,u,t,i,n=t){if(u.type!=="reference")return u;const s=new Map;n.querySelectorAll("[id]").forEach(r=>{r.id&&s.set(r.id,(s.get(r.id)??0)+1)});try{const r=Array.from(t.querySelectorAll(u.selector??"*")).flatMap(a=>{if(!i(a)||!a.id||s.get(a.id)!==1||u.excludeSelf!==!1&&a===e)return[];const o=a.getAttribute("aria-label")||a.getAttribute("title")||a.localName;return[{value:a.id,label:`${o} #${a.id}`}]});return{...u,choices:r,...typeof u.value=="string"&&u.value&&!r.some(a=>a.value===u.value)?{referenceMissing:!0}:{}}}catch{return{...u,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function fd(e){const u=[];for(const t of e){const i=u.at(-1);t.buttonGroup&&i?.[0].buttonGroup===t.buttonGroup?i.push(t):u.push([t])}return u}function Cd(e,u){try{const t=typeof u=="string"?e[u]:u;return typeof t=="function"?t:void 0}catch{return}}var bd=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],Ed=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),Rr=e=>e.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function Lr(e){try{return new Intl.Locale(e).language}catch{return""}}function xd(e){const u=new Intl.DisplayNames([e],{type:"language",fallback:"none"});return u.resolvedOptions().locale.split("-")[0]===e.split("-")[0]?u.of(e):void 0}var ou=[...bd].sort((e,u)=>e.name.localeCompare(u.name,"en",{sensitivity:"base"})).map(({code:e,name:u})=>{const t=xd(e),i=t&&Rr(t)!==Rr(u)&&!e.startsWith("en-")?`${u} (${t})`:u;return{value:e,label:i,description:e}}),Ad=new Map(ou.map(e=>[e.value,Lr(e.value)]));function Dd(e=globalThis.navigator?.languages??[]){const u=new Set(e.map(Lr)),t=[],i=[];for(const n of ou)(u.has(Ad.get(n.value))?t:i).push(n);return!t.length||!i.length?ou:[...t,{...i[0],dividerBefore:!0},...i.slice(1)]}function Bd(e){const u=ou.find(t=>t.value.toLowerCase()===e.toLowerCase());if(u)return u.label;try{return Ed.of(e)??e}catch{return e}}var wd=globalThis.HTMLElement??class{},yd=class Xa extends wd{static observedAttributes=["label","value","placeholder","disabled"];#e;#u;#t;#s=new Map;constructor(){super();const u=this.attachShadow({mode:"open",delegatesFocus:!0}),t=this.ownerDocument,i=t.createElement("style");i.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#e=t.createElement("select"),this.#e.setAttribute("part","control"),this.#u=t.createElement("option"),this.#u.value="",this.#t=t.createElement("option"),this.#e.append(this.#u);for(const{value:n,label:s}of Dd(t.defaultView?.navigator.languages)){const r=t.createElement("option");r.value=n,r.textContent=s,this.#s.set(n.toLowerCase(),n),this.#e.append(r)}this.#e.addEventListener("change",n=>{n.stopPropagation(),!this.disabled&&(this.value=this.#e.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),u.append(i,this.#e)}get label(){return this.getAttribute("label")??"Language"}set label(u){this.setAttribute("label",u)}get value(){return this.getAttribute("value")??""}set value(u){u?this.setAttribute("value",u):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(u){u===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",u)}get disabled(){return this.hasAttribute("disabled")}set disabled(u){this.toggleAttribute("disabled",u)}connectedCallback(){for(const u of Xa.observedAttributes){if(!Object.hasOwn(this,u))continue;const t=Reflect.get(this,u);Reflect.deleteProperty(this,u),Reflect.set(this,u,t)}this.#e.setAttribute("aria-label",this.label),this.#e.disabled=this.disabled,this.#u.textContent=this.placeholder,this.#a()}attributeChangedCallback(u,t,i){t!==i&&(u==="value"?this.#a():u==="label"?this.#e.setAttribute("aria-label",this.label):u==="disabled"?this.#e.disabled=this.disabled:u==="placeholder"&&(this.#u.textContent=this.placeholder))}#a(){const u=this.value,t=this.#s.get(u.toLowerCase());u&&!t?(this.#t.value=u,this.#t.textContent=Bd(u),this.#u.after(this.#t)):this.#t.remove(),this.#e.value=t??u}};function kd(){const e=globalThis.customElements;e&&!e.get("ww-language-picker")&&e.define("ww-language-picker",yd)}var Ur=M`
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

`;function Fd(e,u){if(e.type==="boolean")return u.checked;if(e.type==="select"&&e.multiple)return Array.from(u.selectedOptions,t=>t.value);if(e.type==="number"){if(!u.value.trim())return null;if(e.control!=="duration")return Number(u.value);const t=jr(u.value),i=e.step&&e.step>0?(t-(e.min??0))/e.step:0;if(t===void 0||e.min!==void 0&&t<e.min||e.max!==void 0&&t>e.max||Math.abs(i-Math.round(i))>1e-7){u.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),u.reportValidity();return}return t}if(e.type==="object"||e.type==="array"){if(!u.value.trim())return null;try{return Ee(JSON.parse(u.value))}catch{u.setCustomValidity("Enter valid JSON"),u.reportValidity();return}}return u.value}function Vr(e,u,t="",i){if(e.hidden)return E;const n=!!(e.disabled||e.readOnly),s=p=>{n||u(e.name,p)},r=p=>{if(n)return;const h=p.currentTarget;if("setCustomValidity"in h&&h.setCustomValidity(""),"checkValidity"in h&&!h.checkValidity()){h.reportValidity();return}const b=Fd(e,h);b!==void 0&&s(b)},a=C`${e.description?C`<span class="develop-field-help">${e.description}</span>`:E}
    ${e.disabledReason&&n?C`<span class="develop-field-help">${e.disabledReason}</span>`:E}`,o=e.unit?C`<span class="widget-option-unit">${e.unit}</span>`:E,d=i?.label??C`<span class="develop-field-label" id=${`widget-${t}${e.name}`}>${e.label}</span>`;if(e.type==="boolean")return C`
    <label class="develop-field widget-option-checkbox" title=${e.disabledReason??e.description??""}>
      <input type="checkbox" class=${e.control==="switch"?"editor-switch":E} role=${e.control==="switch"?"switch":E}
        .checked=${e.value===!0} ?disabled=${n} @change=${r} />
      <span class="develop-field-label">${e.label}</span>${o}
    </label>${a}
  `;const f=e.value===null?"":typeof e.value=="object"?JSON.stringify(e.value,void 0,2):String(e.value);if(e.type==="select"&&e.control==="tree"){const p=new Set(Array.isArray(e.value)?e.value.filter(y=>typeof y=="string"):[]),h=(y,B)=>{const F=new Set(p);for(const T of y)B?F.add(T):F.delete(T);s([...F])},b=(y,B,F)=>{const T=au(y).map(W=>W.value),z=T.filter(W=>p.has(W)).length;return C`<label><input type="checkbox" data-tree-group=${F??E} ?data-tree-select-all=${F===void 0}
        .checked=${T.length>0&&z===T.length} .indeterminate=${z>0&&z<T.length}
        ?disabled=${n||!T.length} @click=${W=>W.stopPropagation()}
        @change=${W=>h(T,W.currentTarget.checked)} />${B}</label>`},D=y=>C`<ul>${y.map(B=>C`<li>
      ${B.children?C`<details><summary>${b(B.children,B.label,B.label)}</summary>
        ${D(B.children)}</details>`:C`<label title=${B.description??""}>
        <input type="checkbox" data-value=${B.value} .checked=${p.has(B.value)} ?disabled=${n}
          @change=${F=>h([B.value],F.currentTarget.checked)} />${B.label}</label>`}
    </li>`)}</ul>`;return C`<div class="develop-field widget-option-field">${d}
      <div class="widget-option-tree" role="group" aria-label=${e.label}>
        ${b(e.tree??[],"Select all")}${D(e.tree??[])}
      </div>${a}</div>`}if(e.type==="select"&&(e.control==="radio"||e.control==="segmented")){const p=`widget-${t}${e.name}`;return C`<div class="develop-field widget-option-field">
      ${d}
      <div class=${e.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${e.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,e.choices?.length??1))}`:E}
        role="group" aria-labelledby=${p}>
        ${(e.choices??[]).map(h=>e.control==="radio"?C`
          <label><input type="radio" name=${p} value=${h.value} .checked=${e.value===h.value}
            ?disabled=${n} @change=${()=>s(h.value)} />${h.label}</label>`:C`
          <button type="button" aria-pressed=${e.value===h.value} title=${h.description??h.label}
            ?disabled=${n} @click=${()=>s(h.value)}>${h.label}</button>`)}
      </div>${o}${a}
    </div>`}let l;if(e.type==="number"&&e.control==="duration")l=C`<input type="text" data-duration aria-label=${e.label} inputmode="decimal" .value=${typeof e.value=="number"?$r(e.value):""}
      placeholder=${e.placeholder??"m:ss"} min=${e.min??0} max=${e.max??E} step=${e.step??E}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${r} />`;else if(e.type==="reference"||e.type==="select"){const p=e.choices??[],h=!!(f&&!p.some(b=>b.value===f));l=i?C`<style-combobox .label=${e.label} .editable=${!1} .disabled=${n}
      .multiple=${!!e.multiple} .values=${Array.isArray(e.value)?e.value.map(String):[]}
      .value=${f} .placeholder=${e.placeholder??"Default"}
      .options=${[...e.multiple?[]:[{value:"",label:"Default"}],...!e.multiple&&h?[{value:f,label:e.type==="reference"?`Missing reference: #${f}`:f,disabled:e.type==="reference"}]:[],...p]}
      @combobox-change=${b=>{if(b.stopPropagation(),e.type==="reference"&&b.detail.value&&!p.some(y=>y.value===b.detail.value))return;const D=b.detail.values??[];e.multiple?s(p.length?D.filter(y=>p.some(B=>B.value===y)):D):s(b.detail.value||null)}}></style-combobox>`:C`<select aria-label=${e.label} ?multiple=${e.multiple} ?disabled=${n} @change=${r}>
      ${e.multiple?E:C`<option value="" .selected=${!f}>${e.placeholder??"Default"}</option>`}
      ${!e.multiple&&h?C`<option .value=${f} .selected=${!0} ?disabled=${e.type==="reference"}>${e.type==="reference"?`Missing reference: #${f}`:f}</option>`:E}
      ${p.map(b=>C`<option .value=${b.value}
        .selected=${Array.isArray(e.value)?e.value.includes(b.value):b.value===f}>${b.label}</option>`)}
    </select>`}else if(e.type==="number"&&e.control==="range"){const p=[...new Set(e.steps??[])].sort((D,y)=>D-y).filter(D=>(e.min===void 0||D>=e.min)&&(e.max===void 0||D<=e.max)),h=p.length>0,b=typeof e.value=="number"?e.value:e.min??p[0]??0;l=C`<input type="range" aria-label=${e.label} min=${h?0:e.min??0} max=${h?p.length-1:e.max??100}
      step=${h?1:e.step??1} .value=${String(h?Math.max(0,p.indexOf(b)):b)}
      aria-valuetext=${`${f}${e.unit?` ${e.unit}`:""}`} ?disabled=${n}
      @input=${D=>{const y=D.currentTarget;s(h?p[Number(y.value)]:Number(y.value))}} /><output>${f}</output>`}else if(i&&e.type==="number"&&e.control!=="input"){const p=e.steps?.length?e.steps:[e.min??0,(e.min??0)+(e.step??1),e.max??(e.min??0)+10*(e.step??1)],h=[...new Set(p)].filter(b=>(e.min===void 0||b>=e.min)&&(e.max===void 0||b<=e.max));l=C`<style-combobox .showValue=${!0} .label=${`${e.label}${e.unit?` (${e.unit})`:""}`} .value=${f}
      .unit=${e.unit??""} .disabled=${n} .placeholder=${e.placeholder??"Default"}
      .options=${h.map((b,D)=>({value:String(b),label:e.steps?.length?"Value":["Low","Medium","High"][D]}))}
      @combobox-change=${b=>{b.stopPropagation();const D=b.detail.value.trim(),y=Number(D),B=document.createElement("input");if(B.type="number",B.required=!0,e.min!==void 0&&(B.min=String(e.min)),e.max!==void 0&&(B.max=String(e.max)),B.step=e.step===void 0?"any":String(e.step),B.value=D,!D||Number.isFinite(y)&&B.checkValidity()&&(!e.steps?.length||e.steps.includes(y)))s(D?y:null);else{const F=b.currentTarget;F.value=f,F.close(!0)}}}></style-combobox>`}else e.type==="color"?l=i?C`<ribbon-combobox variant="color" .name=${`widget-${t}${e.name}`} .label=${e.label}
      .value=${i.safeColor(f)} .swatches=${e.swatches??[]} .disabled=${n}
      @ribbon-combobox-change=${p=>{p.stopPropagation(),s(p.detail.value||null)}}></ribbon-combobox>`:C`<input type="color" aria-label=${e.label} .value=${f}
      ?disabled=${n} @change=${r} />
      ${e.swatches?.length?C`<select aria-label=${`${e.label} presets`} ?disabled=${n} @change=${r}>
        <option value="" .selected=${!e.swatches.includes(f)}>Custom</option>
        ${e.swatches.map(p=>C`<option .value=${p} .selected=${p===f}>${p}</option>`)}
      </select>`:E}`:e.type==="media"?l=C`<div class="widget-option-media">
      <input type="url" aria-label=${e.label} .value=${f} placeholder=${e.placeholder??"https://\u2026"}
        ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${r} />
      <button type="button" class="widget-option-media-pick" ?disabled=${n}
        @click=${async p=>{const h=p.currentTarget,b=i?.pickMedia?await i.pickMedia(e):await vr(h,{media:e.media,accept:e.accept});b!==null&&!n&&s(b)}}>Choose…</button>
      ${f&&!n?C`<button type="button" class="widget-option-media-clear" @click=${()=>s(null)}>Clear</button>`:E}
    </div>`:e.type==="object"||e.type==="array"?l=C`<textarea data-json aria-label=${e.label} spellcheck="false" .value=${f} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${r}></textarea>`:e.type==="string"&&e.control==="language"?(kd(),l=C`<ww-language-picker .label=${e.label} .value=${f} .placeholder=${e.placeholder} .disabled=${n}
      @change=${p=>s(p.currentTarget.value||null)}></ww-language-picker>`):e.type==="string"&&e.multiline?l=C`<textarea aria-label=${e.label} .value=${f} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      minlength=${e.minlength??E} maxlength=${e.maxlength??E} @change=${r}></textarea>`:l=C`<input type=${e.type==="string"?"text":e.type} aria-label=${e.label} .value=${f} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      min=${e.min??E} max=${e.max??E} step=${e.step??(!i&&e.type==="number"?"any":E)}
      pattern=${e.pattern??E} minlength=${e.minlength??E} maxlength=${e.maxlength??E}
      @change=${r} />`;return C`<div class="develop-field widget-option-field">${d}
    <span class="widget-option-value">${l}${i&&e.type==="number"&&!e.control?E:o}</span>${a}</div>`}function Hr(e,u,t,i,n){const s=e.filter(d=>!d.hidden),r=u.filter(d=>!d.hidden);if(!s.length&&!r.length)return E;const a=d=>C`
    ${s.filter(f=>(f.group||void 0)===d).map(i)}
    ${n(r.filter(f=>(f.group||void 0)===d))}`,o=[...t];for(const d of[...s,...r])d.group&&!o.some(f=>f.name===d.group)&&o.push({name:d.group,label:d.group});return C`<div class="widget-options">${a()}
    ${Ju(o.filter(d=>[...s,...r].some(f=>f.group===d.name)),d=>d.name,d=>C`
      <section class="widget-option-group" data-group=${d.name}>
        ${d.collapsible||d.advanced?C`<details .open=${!d.collapsed&&!d.advanced}>
          <summary>${d.label}</summary>
          ${d.description?C`<p class="develop-field-help">${d.description}</p>`:E}
          <div class="widget-option-group-fields">${a(d.name)}</div>
        </details>`:C`<strong>${d.label}</strong>
          ${d.description?C`<p class="develop-field-help">${d.description}</p>`:E}
          <div class="widget-option-group-fields">${a(d.name)}</div>`}
      </section>`)}
  </div>`}var Wr=Object.defineProperty,_d=Object.getOwnPropertyDescriptor,Sd=Object.getOwnPropertyNames,$d=Object.prototype.hasOwnProperty,jd=(e,u)=>{for(var t in u)Wr(e,t,{get:u[t],enumerable:!0})},Kr=(e,u,t,i)=>{if(u&&typeof u=="object"||typeof u=="function")for(let n of Sd(u))!$d.call(e,n)&&n!==t&&Wr(e,n,{get:()=>u[n],enumerable:!(i=_d(u,n))||i.enumerable});return e},qr=(e,u,t)=>(Kr(e,u,"default"),t&&Kr(t,u,"default")),Qr={};jd(Qr,{BrowserWidgetResultStorage:()=>Zr,HttpWidgetResultStorage:()=>Yr,LitElementWw:()=>na,WidgetDrawer:()=>Od,WidgetResultConflict:()=>xe,effectAccepts:()=>ed,hasShape:()=>X4,isBoolean:()=>fr,isDataBlockType:()=>Gu,isNumber:()=>iu,isSeries:()=>Cr,isString:()=>nu,isTable:()=>br,renderWidgetOptionField:()=>Vr,renderWidgetOptions:()=>Hr,requestMedia:()=>vr,resolveDeclarations:()=>su,widgetOptionControlStyles:()=>Ur,widgetResultEndpoint:()=>Xu});var _={};qr(_,_r);var xe=class extends Error{constructor(){super("A newer result is already saved.")}};function lu(e){return e==="application/json"||e==="application/xml"}function Gr(e){if(e.type==="application/json")e.text.trim()&&JSON.parse(e.text);else{if(/<\/script[\s/>]/i.test(e.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(e.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var Zr=class{constructor(e,u){this.storage=e,this.key=u}async load(e){e.throwIfAborted();const u=this.storage.getItem(this.key);if(u===null)return null;const t=JSON.parse(u);if(!lu(t?.type)||typeof t.text!="string")throw new Error("The browser result is invalid.");return{type:t.type,text:t.text,revision:u}}async save(e,u,t){if(t.throwIfAborted(),this.storage.getItem(this.key)!==u)throw new xe;const i=JSON.stringify(e);return this.storage.setItem(this.key,i),i}};function Xu(e,u){const t=new URL(e,u);if(!["http:","https:"].includes(t.protocol)||t.username||t.password||t.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return t}function Jr(e){const u=e.headers.get("ETag");return u&&/^"[!#-~\u0080-\u00ff]*"$/.test(u)?u:null}var Yr=class{constructor(e,u=globalThis.fetch.bind(globalThis)){this.request=u,this.endpoint=Xu(e.href,e.href)}endpoint;fetch(e,u){return this.request(this.endpoint.href,{...e,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([u,AbortSignal.timeout(15e3)])})}async load(e){const u=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},e);if(u.status===404)return null;if(u.status!==200)throw new Error(`Could not load the remote result (HTTP ${u.status}).`);const t=u.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!lu(t))throw new Error("The endpoint must return a JSON or XML result.");const i=Jr(u);if(!i)throw new Error("The endpoint must return a strong ETag.");return{type:t,text:await u.text(),revision:i}}async save(e,u,t){const i=await this.fetch({method:"PUT",headers:{"Content-Type":e.type,...u===null?{"If-None-Match":"*"}:{"If-Match":u}},body:e.text},t);if(i.status===412)throw new xe;if(![200,201,204].includes(i.status))throw new Error(`Could not save the remote result (HTTP ${i.status}).`);const n=Jr(i);if(n)return n;const s=await this.load(t);if(s?.type===e.type&&s.text===e.text)return s.revision;throw new xe}};function zd(e){const u=[];for(let s=e;s;){const r=s.getRootNode();if(s.id&&Array.from(r.querySelectorAll("[id]")).filter(a=>a.id===s.id).length===1)u.unshift(`#${s.id}`);else{const a=s.parentNode?.children;u.unshift(`${s.localName}:${a?Array.from(a).indexOf(s):0}`)}s.parentElement&&!u[0].startsWith("#")?s=s.parentElement:s="host"in r?r.host:null}const{origin:t,pathname:i,search:n}=new URL(e.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([t,i,n,u])}`}function Xr(e){return Array.from(e.children).find(u=>u.localName==="script"&&u.namespaceURI==="http://www.w3.org/1999/xhtml"&&u.getAttribute("slot")==="data"&&lu(u.getAttribute("type"))&&!u.hasAttribute("src"))}var Pd=class{constructor(e,u,t,i,n){this.block=e,this.type=u,this.defaults=t,this.storage=i,this.update=n,this.widget=e.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=e.textContent??"",e.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&Xr(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=e=>{e.target!==this.block||e.defaultPrevented||(e.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(e,u={}){this.block.dispatchEvent(new CustomEvent(e,{bubbles:!0,detail:{mode:"local",...u}}))}report(e,u){this.status={state:e,message:u},this.update(this.status),e==="loading"&&this.notify("datapending"),(e==="saving"||e==="saved"||e==="error"||e==="conflict")&&this.notify("datapersistence",{state:e==="saving"?"pending":e==="saved"?"saved":"error",message:u})}fail(e){if(this.controller.signal.aborted)return;const u=e instanceof Error?e.message:String(e);this.ready||this.notify("dataerror",{message:u}),this.report(e instanceof xe?"conflict":"error",u)}async load(){const e=this.controller.signal;this.report("loading");try{const u=await this.storage.load(e);if(e.aborted||!this.current)return;if(u&&u.type!==this.type)throw new Error("The saved result uses a different format.");u&&Gr(u),this.revision=u?.revision??null;const t=u?.text??this.defaults;this.saved=this.type==="application/json"?t.replace(/</g,"\\u003c"):t;const i=this.block.textContent!==this.loadBase;!i&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),u&&i&&this.dirty?this.fail(new xe):(this.report(u?"saved":"ready"),this.flush())}catch(u){this.fail(u)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const e=this.block.textContent??"";e!==this.observed&&(this.observed=e,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const e=this.controller.signal;this.saving=!0;try{for(;!e.aborted&&this.current&&this.dirty;){const u={type:this.type,text:this.block.textContent??""};Gr(u),this.report("saving");const t=await this.storage.save(u,this.revision,e);if(e.aborted||!this.current)return;this.revision=t,this.saved=u.text}!e.aborted&&this.status.state==="saving"&&this.report("saved")}catch(u){this.fail(u)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},ea=new WeakMap,ua={kind:"browser"},Od=class extends se{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[Ur,M`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(e){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(u=>{const t=this.target;u.some(({target:i})=>i===t||i.parentNode===t||this.binding?.block.contains(i))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),e.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=e=>{e.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(e=this.target){return!!e&&e===this.target&&this.isConnected&&e.isConnected&&e.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const e=this.ownerDocument.defaultView?.localStorage;if(!e)throw new Error("Browser storage is unavailable.");return e}endpoint(e){if(!e.trim())throw new Error("Enter a storage endpoint.");return Xu(e.trim(),this.ownerDocument.baseURI).href}sync(){const e=this.target;if(!this.active(e)){this.setting!==void 0&&this.reset();return}const u=e.getAttribute("standalone").trim(),t=e.id;if(u!==this.setting||t!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=u,this.identity=t,this.key=zd(e);let s=null;try{s=this.browserStorage().getItem(this.preferenceKey)}catch{}const r=s??u;this.draftKind=r?"http":"browser",this.draftUrl=r||u;try{this.destination=r?{kind:"http",url:this.endpoint(r)}:ua,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const i=Xr(e),n=i?.type;if(this.binding&&(this.binding.block!==i||this.binding.type!==n)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!i||!lu(n)){this.defaults=void 0;return}if(this.defaults?.block!==i||this.defaults.type!==n){const s=ea.get(i),r=s?.type===n?s:{type:n,text:i.textContent??""};ea.set(i,r),this.defaults={block:i,...r}}!this.binding&&this.destination&&!this.status&&this.bind(i,n),this.binding?.changed()}bind(e,u){if(!(!this.destination||!this.defaults||!this.key))try{const t=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new Zr(this.browserStorage(),this.key):new Yr(new URL(this.destination.url)));this.binding=new Pd(e,u,this.defaults.text,t,i=>{this.status=i,this.requestUpdate()})}catch(t){this.status={state:"error",message:this.message(t)},e.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=e=>{e.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(ua)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=e=>{e.preventDefault();const u=e.currentTarget.querySelector("#storage-url");if(!u)return;let t;try{t=this.endpoint(u.value)}catch(i){u.setCustomValidity(this.message(i)),u.reportValidity();return}this.switchStorage({kind:"http",url:t})&&(this.draftUrl=t),this.requestUpdate()};switchStorage(e){if(this.status?.state==="saving")return!1;if(e.kind===this.destination?.kind&&(e.kind==="browser"||this.destination.kind==="http"&&this.destination.url===e.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=e;try{this.browserStorage().setItem(this.preferenceKey,e.kind==="http"?e.url:"")}catch{}return this.sync(),!0}message(e){const u=e instanceof Error?e.message:String(e??"");return u.trim()?u:"The action could not be completed."}confirm(e){return this.ownerDocument.defaultView?.confirm?.(e)===!0}locale(e){return e.closest("[lang]")?.getAttribute("lang")??e.ownerDocument.documentElement.lang??"en"}option(e,u,t){const i=(0,_.readWidgetOption)(e,u,t,this.locale(e));return(0,_.widgetReferenceOption)(e,i,e.getRootNode(),n=>n.namespaceURI==="http://www.w3.org/1999/xhtml"&&n.localName.includes("-")&&n.matches(":defined"))}setOption=(e,u)=>{const t=this.target;if(!this.active(t))return;const i=(0,_.widgetDeclarations)(t,"options");if(!Object.hasOwn(i,e))return;const n=this.option(t,e,i[e]);if(n.hidden||n.disabled||n.readOnly||!(0,_.validWidgetOptionValue)(n,u,t)){this.requestUpdate();return}try{if(n.attribute===null)t[e]=u;else{const s=n.attribute.toLowerCase();if(s.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(s))throw new TypeError(`The ${s} attribute cannot be set as an option.`);const r=(0,_.widgetOptionAttributeValue)(n.type,u,n.multiple,n.inverted);if(r===null)t.removeAttribute(n.attribute);else{const a=r.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(s)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(a))throw new TypeError("The option contains an unsafe URL.");t.setAttribute(n.attribute,r)}}this.actionError=void 0}catch(s){this.actionError={name:"",message:this.message(s)}}this.requestUpdate()};action(e,u){const t=(0,_.widgetDeclarations)(e,"actions"),i=Object.hasOwn(t,u)?(0,_.widgetConversionMethod)(e,u):void 0;return i?{method:i,state:(0,_.widgetActionState)(u,t[u],this.locale(e))}:void 0}async run(e,u){if(this.running)return;const t=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await u()}catch(i){this.running===t&&(this.actionError={name:e,message:this.message(i)})}finally{this.running===t&&(this.running=void 0,this.requestUpdate())}}invoke=e=>{const u=this.target;if(!this.active(u)||this.running||this.fileSelection)return;const t=this.action(u,e);if(!t||t.state.hidden||t.state.disabled||t.state.confirm&&!this.confirm(t.state.confirm))return;const i=async n=>{const s=this.action(u,e);!this.active(u)||s?.method!==t.method||s.state.hidden||s.state.disabled||s.state.confirm!==t.state.confirm||JSON.stringify(s.state.input)!==JSON.stringify(t.state.input)||n&&!s.state.input?.multiple&&n.length!==1||await this.run(e,async()=>{n?await t.method.call(u,n):await t.method.call(u)})};t.state.input?this.pick({accept:t.state.input.accept??"",multiple:t.state.input.multiple,select:i}):i()};pick(e){const u=this.renderRoot.querySelector("input[type=file]");u.accept=e.accept,u.multiple=e.multiple===!0,u.value="",this.fileSelection=e;try{u.click()}catch(t){this.fileSelection=void 0,this.actionError={name:"",message:this.message(t)}}this.requestUpdate()}filePicked=e=>{const u=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!u||e.type==="cancel")return;const t=Array.from(e.currentTarget.files??[]);t.length&&u.select(t)};formats(e,u){return Object.entries((0,_.widgetDeclarations)(e,u)).filter(([t,i])=>(0,_.isWidgetFileFormat)(t)&&(0,_.widgetConversionMethod)(e,i)).map(([t])=>t)}convert(e,u,t){if(!this.active(e)||this.running||this.fileSelection)return;const i=()=>{const r=(0,_.widgetDeclarations)(e,u);return Object.hasOwn(r,t)?(0,_.widgetConversionMethod)(e,r[t]):void 0},n=i();if(!n)return;const s=async r=>this.run(`${u}:${t}`,async()=>{if(!this.active(e)||i()!==n)return;const a=r?.[0];if(u==="convertFrom"&&(!a||!(0,_.matchesWidgetFileFormat)(a,t)))throw new TypeError(`Choose a ${t} file to import.`);const o=a?e.outerHTML:null,d=await(a?n.call(e,a):n.call(e));if(!(!this.active(e)||i()!==n)){if(d===null||d===!1){if(a)throw new Error("The file could not be imported into the selected widget.");return}if(o!==null&&o!==e.outerHTML)throw new Error("The widget changed before the file could be imported.");if(a){if(typeof d!="function")throw new TypeError("A file importer must return a function that applies the imported content.");d.call(e)}else{const f=e.ownerDocument.defaultView;if(!(d instanceof f.File)||!d.name||!(0,_.matchesWidgetFileFormat)(d,t))throw new TypeError(`The widget must return a ${t} file.`);const l=f.URL.createObjectURL(d),p=e.ownerDocument.createElement("a");p.href=l,p.download=d.name,p.click(),f.setTimeout(()=>f.URL.revokeObjectURL(l),1e3)}}});u==="convertFrom"?this.pick({accept:t,select:s}):s()}renderActions(e){const u=t=>C`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${t.intent??E}
        ?disabled=${t.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(t.name)}>${t.label}</button>
      ${t.description?C`<span class="develop-field-help">${t.description}</span>`:E}
      ${t.disabled&&t.disabledReason?C`<span class="develop-field-help">${t.disabledReason}</span>`:E}
      ${this.actionError?.name===t.name?C`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:E}
    </div>`;return C`<div class="widget-actions">${(0,_.widgetActionRows)(e).map(t=>t.length===1?u(t[0]):C`<div class="choice-group widget-action-group" role="group">${t.map(u)}</div>`)}</div>`}renderConversions(e){const u=this.formats(e,"convertFrom"),t=this.formats(e,"convertTo");if(!u.length&&!t.length)return E;const i=(n,s,r)=>n.map(a=>C`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(e,s,a)}>${r} ${a}</button>
    `);return C`<div class="conversion-group" role="group" aria-label="Import and export">
      ${i(u,"convertFrom","Import")}${i(t,"convertTo","Export")}
    </div>`}renderStorage(){const e=this.status?.state==="saving";return C`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${Y(this.draftKind)} ?disabled=${e} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?C`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${Y(this.draftUrl)} @input=${u=>{const t=u.currentTarget;t.setCustomValidity(""),this.draftUrl=t.value}}>
        <button type="submit" ?disabled=${e}>Apply</button>
      </div>`:E}
    </form>`}render(){const e=this.target;if(!this.active(e))return E;const u=Object.entries((0,_.widgetDeclarations)(e,"options")).map(([r,a])=>this.option(e,r,a)),t=Object.keys((0,_.widgetDeclarations)(e,"actions")).flatMap(r=>{const a=this.action(e,r);return a?[a.state]:[]}),i=Object.entries((0,_.widgetDeclarations)(e,"optionGroups")).map(([r,a])=>(0,_.widgetOptionGroupState)(r,a,this.locale(e))),n=Hr(u,t,i,r=>Vr(r,this.setOption),r=>this.renderActions(r)),s=this.renderConversions(e);return n===E&&s===E&&!this.defaults?E:C`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${n}${s}
        ${this.running?C`<span role="status">Working…</span>`:E}
        ${this.actionError&&!t.some(r=>r.name===this.actionError?.name)?C`<p class="error" role="alert">${this.actionError.message}</p>`:E}
        ${this.defaults?this.renderStorage():E}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};qr(Qr,_);var ta=new WeakMap,ia=new WeakMap;function Md(e){const u=e.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(u?.hostname??""))return;const t=e.constructor;let i=ia.get(t);i||ia.set(t,i=new Set);const n=e,s=r=>{if(!r||typeof r!="object")return!1;const a=Object.getPrototypeOf(r);return a===Object.prototype||a===null};for(const r of["permissions","options","actions","data","localize"]){if(i.has(r))continue;let a;try{const o=n[r];a=r==="data"?!Object.hasOwn(e,r):o===void 0||(r==="localize"?typeof o?.getLocale=="function"&&typeof o?.setLocale=="function":s(o)&&Object.values(o).every(s))}catch{a=!1}a||(i.add(r),console.warn(`<${e.localName}> uses "${r}" for a value that conflicts with the WebWriter widget API.`))}}var na=class extends U4(se){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const e=this.constructor;for(const u of["options","actions","permissions","optionGroups"])u in this||!wr(e[u])||Object.defineProperty(this,u,{configurable:!0,get:()=>su(this,e[u]),set:t=>Object.defineProperty(this,u,{value:t,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const e=this.constructor;let u=ta.get(e);if(!u){u=new CustomElementRegistry;for(const[t,i]of Object.entries(e.scopedElements))u.define(t,i);ta.set(e,u)}return u}createRenderRoot(){const e=this.constructor,u=this.registry,t=this.shadowRoot??this.attachShadow({...e.shadowRootOptions,customElementRegistry:u});Ns(t,e.elementStyles),this.renderOptions.renderBefore??=t.firstChild;const i=t.customElementRegistry;return this.renderOptions.creationScope={importNode:(n,s)=>this.ownerDocument.importNode(n,{customElementRegistry:i,selfOnly:!s})},t}get editable(){return this.isContentEditable}get standalone(){return this.#e.standalone}set standalone(e){this.#e.standalone=e}get lang(){return Zu(this)}set lang(e){e==null?this.removeAttribute("lang"):this.setAttribute("lang",e)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...kr])]}attributeChangedCallback(e,u,t){super.attributeChangedCallback(e,u,t),kr.includes(e)&&this.#e.attributeChanged(e,u,t)}#e=new id(this,{language:()=>this.lang,editable:()=>this.editable,update:(e,u)=>{if(this.requestUpdate(e,u),e==="lang"&&this.isConnected&&this.localize){const t=i=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:i}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),t)}catch(i){t(i)}}},dataPending:e=>this.dataPending(e),dataChanged:(e,u)=>this.dataChanged(e,u),dataError:(e,u)=>this.dataError(e,u)});get widgetRuntime(){return this.#e}languageChanged(){this.#e.contextChanged()}get data(){return this.#e.data}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#e.dataType}get dataReady(){return this.#e.dataReady}dataPending(e){}dataChanged(e,u){}dataError(e,u){}setData(e,u,t={}){this.#e.setData(e,u,t)}#u=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),Md(this),this.renderRoot.addEventListener("slotchange",this.#u),this.#e.connect()}disconnectedCallback(){this.#e.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#u),super.disconnectedCallback()}},Nd=["permissions","options","actions","data","localize"];function sa(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var ra=new WeakMap;function ae(e,u,t){if(!sa())return;const i=ra.get(e)??ra.set(e,new Set).get(e);i.has(u)||(i.add(u),console.warn(t))}function Td(e,u){if(sa())for(const t of Nd){let i;try{i=e[t]}catch{continue}i===u&&ae(e.constructor,`member:${t}`,`<${e.localName}>: the public member "${t}" holds a module controller. The editor reads "${t}" as a declaration, so store the controller in a private field (#${t}).`)}}function Id(e,u,t){const i=new AbortController,n=new AbortController,s=new MutationObserver(()=>a()),r=()=>{s.disconnect(),n.abort()},a=()=>n.signal.aborted?!i.signal.aborted:u()?!0:(r(),i.abort(),!1);if(t?.aborted)r();else{for(let o=e;o;){s.observe(o,{attributes:!0});const d=o.getRootNode();o=d instanceof ShadowRoot?d.host:null}t?.addEventListener("abort",r,{once:!0,signal:n.signal}),a()}return{signal:i.signal,check:a}}var aa=class{constructor(e,u={}){this.host=e,this.#e=u.root??(()=>e.shadowRoot)}#e;#u=null;#t=new Set;#s=new Set;get root(){const e=this.#e();if(!e)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return e}get connected(){return this.#u!==null}connect(){this.#u||(this.#u=new AbortController,Td(this.host,this),this.onConnect())}disconnect(){const e=this.#u;e&&(this.#u=null,e.abort())}refresh(){if(this.#u){for(const e of[...this.#s])e.check();this.onRefresh()}}subscribe(e){return this.#t.add(e),()=>this.#t.delete(e)}onConnect(){}onRefresh(){}get signal(){if(!this.#u)throw new Error(`${this.constructor.name} is not connected`);return this.#u.signal}listen(e,u,t,i={}){e.addEventListener(u,t,{...i,signal:this.signal})}cleanup(e){this.signal.addEventListener("abort",e,{once:!0})}notify(){for(const e of[...this.#t])e()}whileAllowed(e,u){const t=u?AbortSignal.any([u,this.signal]):this.signal,i=Id(this.host,e,t);if(!t.aborted&&!i.signal.aborted){this.#s.add(i);const n=()=>this.#s.delete(i);t.addEventListener("abort",n,{once:!0}),i.signal.addEventListener("abort",n,{once:!0})}return i.signal}},Rd={no:"nb",nb:"no"},Ld={cnr:"sr-ME"},et=e=>e.trim().replace(/_/g,"-").toLowerCase();function ut(e,u,t){if(!e)return;const i=[];for(let r=e;r;r=r.includes("-")?r.slice(0,r.lastIndexOf("-")):"")i.push(r);const n=i[i.length-1];for(const r of i)if(r!==n||r===e){const a=u.get(r);if(a)return a}for(const r of i){const a=t?.get(r),o=a&&ut(et(a),u,null);if(o)return o}const s=[n];try{const r=new Intl.Locale(e).maximize(),a=r.script==="Aran"?"Arab":r.script,o=u.get(`${r.language}-${a}`.toLowerCase())??u.get(`${r.language}-${r.region}`.toLowerCase());if(o)return o;r.language!==n&&s.push(r.language)}catch{}for(const r of s){const a=u.get(r);if(a)return a}for(const r of s)for(const[a,o]of u)if(a.startsWith(`${r}-`))return o}function oa(e,u,t,i={}){const n=new Map([u,...t].map(l=>[l.toLowerCase(),l])),s=new Map(Object.entries({...Ld,...i}).map(([l,p])=>[et(l),p])),r=et(e),a=ut(r,n,s);if(a)return a;const[o,...d]=r.split("-"),f=Rd[o];return f&&ut([f,...d].join("-"),n,s)||u}var tt="en";function Ud(e,u={}){const t={},i=new Map,n=new Map;for(const[s,r]of Object.entries(u))typeof r=="function"?i.set(s,r):t[s]=r;return{defaults:e,locales:Object.keys(u),catalogs:t,load(s){if(Object.hasOwn(t,s))return Promise.resolve(t[s]);const r=i.get(s);if(!r)return Promise.resolve(void 0);let a=n.get(s);return a||(a=new Promise(d=>d(r())).then(d=>t[s]=d.default).finally(()=>n.delete(s)),n.set(s,a)),a}}}function Vd(e){for(let u=e;u;){const t=u.widgetRuntime,i=t?t.lang:Zu(u);if(i||u.closest("[lang]"))return i;const n=u.getRootNode();u=n instanceof ShadowRoot?n.host:null}return""}function Hd(e,u){return oa(u,tt,e.locales)}function Wd(e,u,t){return{...e.defaults,...e.catalogs[u],...typeof t=="function"?t():t}}var du=new WeakMap;function Kd(e,u){let t=du.get(e);if(!t){const s=new Set,r=new MutationObserver(()=>{for(const a of[...s])a()});r.observe(e,{attributes:!0,attributeFilter:["lang"],subtree:!0}),du.set(e,t={observer:r,listeners:s})}const{observer:i,listeners:n}=t;return n.add(u),()=>{n.delete(u),!(n.size>0||du.get(e)!==t)&&(i.disconnect(),du.delete(e))}}function la(e,u){const t=[];for(let i=e;i;){const n=i.widgetRuntime,s=i.getRootNode();n&&t.push(n.subscribe(u)),(!n||s instanceof ShadowRoot)&&t.push(Kd(s,u)),i=s instanceof ShadowRoot?s.host:null}return()=>t.forEach(i=>i())}var qd=class{#e;#u;#t;#s=null;#a=null;#i=new Set;#n;constructor(e,u,t){this.#e=e,this.#u=u,this.#t=t}get language(){return Vd(this.#e)}get locale(){const e=this.language;return this.#s?.language!==e&&(this.#s={language:e,locale:Hd(this.#u,e)}),this.#s.locale}get loaded(){const e=this.locale;return e===tt||Object.hasOwn(this.#u.catalogs,e)}get current(){const e=this.locale,u=this.#u.catalogs[e];if(u||this.#r(e),this.#a?.locale===e&&this.#a.catalog===u)return this.#a.table;const t=Wd(this.#u,e,this.#t);return typeof this.#t!="function"&&(this.#a={locale:e,catalog:u,table:t}),t}follow(e){const u=()=>`${this.locale} ${this.loaded}`;let t=u();const i=()=>{this.#r(this.locale);const a=u();a!==t&&(t=a,e())},n=la(this.#e,i),s=()=>{this.#n=void 0,i()},r=this.#e.ownerDocument.defaultView;return r?.addEventListener("online",s),this.#i.add(i),this.#n=void 0,this.#r(this.locale),()=>{this.#i.delete(i),r?.removeEventListener("online",s),n()}}#r(e){e===this.#n||e===tt||Object.hasOwn(this.#u.catalogs,e)||(this.#n=e,this.#u.load(e).then(()=>[...this.#i].forEach(u=>u()),u=>{const t={locale:e,error:u};this.#e.dispatchEvent(new CustomEvent("localizationerror",{detail:t,bubbles:!0,composed:!0}))}))}},Qd={"af-NA":()=>Promise.resolve().then(()=>(lo(),Rt)),"af-ZA":()=>Promise.resolve().then(()=>(co(),Ut)),am:()=>Promise.resolve().then(()=>(ho(),Ht)),ar:()=>Promise.resolve().then(()=>(po(),Kt)),az:()=>Promise.resolve().then(()=>(mo(),Qt)),be:()=>Promise.resolve().then(()=>(go(),Zt)),bg:()=>Promise.resolve().then(()=>(vo(),Yt)),bn:()=>Promise.resolve().then(()=>(fo(),ei)),bs:()=>Promise.resolve().then(()=>(Co(),ti)),ca:()=>Promise.resolve().then(()=>(bo(),ni)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(Eo(),ri)),ckb:()=>Promise.resolve().then(()=>(xo(),oi)),"ckb-Arab":()=>Promise.resolve().then(()=>(Ao(),di)),cs:()=>Promise.resolve().then(()=>(Do(),hi)),cy:()=>Promise.resolve().then(()=>(Bo(),mi)),da:()=>Promise.resolve().then(()=>(wo(),vi)),de:()=>Promise.resolve().then(()=>(yo(),Ci)),dv:()=>Promise.resolve().then(()=>(ko(),Ei)),el:()=>Promise.resolve().then(()=>(Fo(),Ai)),es:()=>Promise.resolve().then(()=>(_o(),Bi)),et:()=>Promise.resolve().then(()=>(So(),yi)),eu:()=>Promise.resolve().then(()=>($o(),Fi)),fa:()=>Promise.resolve().then(()=>(jo(),Si)),fi:()=>Promise.resolve().then(()=>(zo(),ji)),fil:()=>Promise.resolve().then(()=>(Po(),Pi)),fr:()=>Promise.resolve().then(()=>(Oo(),Mi)),ga:()=>Promise.resolve().then(()=>(Mo(),Ti)),gl:()=>Promise.resolve().then(()=>(No(),Ri)),gu:()=>Promise.resolve().then(()=>(To(),Ui)),ha:()=>Promise.resolve().then(()=>(Io(),Hi)),he:()=>Promise.resolve().then(()=>(Ro(),Ki)),hi:()=>Promise.resolve().then(()=>(Lo(),Qi)),hr:()=>Promise.resolve().then(()=>(Uo(),Zi)),hu:()=>Promise.resolve().then(()=>(Vo(),Yi)),hy:()=>Promise.resolve().then(()=>(Ho(),e0)),id:()=>Promise.resolve().then(()=>(Wo(),t0)),is:()=>Promise.resolve().then(()=>(Ko(),n0)),it:()=>Promise.resolve().then(()=>(qo(),r0)),ja:()=>Promise.resolve().then(()=>(Qo(),o0)),jv:()=>Promise.resolve().then(()=>(Go(),d0)),ka:()=>Promise.resolve().then(()=>(Zo(),h0)),kk:()=>Promise.resolve().then(()=>(Jo(),m0)),km:()=>Promise.resolve().then(()=>(Yo(),v0)),kn:()=>Promise.resolve().then(()=>(Xo(),C0)),ko:()=>Promise.resolve().then(()=>(el(),E0)),ku:()=>Promise.resolve().then(()=>(ul(),A0)),"ku-Arab":()=>Promise.resolve().then(()=>(tl(),B0)),"ku-Latn":()=>Promise.resolve().then(()=>(il(),y0)),ky:()=>Promise.resolve().then(()=>(nl(),F0)),la:()=>Promise.resolve().then(()=>(sl(),S0)),lb:()=>Promise.resolve().then(()=>(rl(),j0)),lo:()=>Promise.resolve().then(()=>(al(),P0)),lt:()=>Promise.resolve().then(()=>(ol(),M0)),lv:()=>Promise.resolve().then(()=>(ll(),T0)),mk:()=>Promise.resolve().then(()=>(dl(),R0)),ml:()=>Promise.resolve().then(()=>(cl(),U0)),mn:()=>Promise.resolve().then(()=>(hl(),H0)),mr:()=>Promise.resolve().then(()=>(pl(),K0)),ms:()=>Promise.resolve().then(()=>(ml(),Q0)),mt:()=>Promise.resolve().then(()=>(gl(),Z0)),my:()=>Promise.resolve().then(()=>(vl(),Y0)),nb:()=>Promise.resolve().then(()=>(fl(),en)),ne:()=>Promise.resolve().then(()=>(Cl(),tn)),nl:()=>Promise.resolve().then(()=>(bl(),sn)),nn:()=>Promise.resolve().then(()=>(El(),an)),no:()=>Promise.resolve().then(()=>(xl(),ln)),om:()=>Promise.resolve().then(()=>(Al(),cn)),or:()=>Promise.resolve().then(()=>(Dl(),pn)),pa:()=>Promise.resolve().then(()=>(Bl(),gn)),pl:()=>Promise.resolve().then(()=>(wl(),fn)),ps:()=>Promise.resolve().then(()=>(yl(),bn)),pt:()=>Promise.resolve().then(()=>(kl(),xn)),"pt-BR":()=>Promise.resolve().then(()=>(Fl(),Dn)),"pt-PT":()=>Promise.resolve().then(()=>(_l(),wn)),ro:()=>Promise.resolve().then(()=>(Sl(),kn)),ru:()=>Promise.resolve().then(()=>($l(),_n)),si:()=>Promise.resolve().then(()=>(jl(),$n)),sk:()=>Promise.resolve().then(()=>(zl(),zn)),sl:()=>Promise.resolve().then(()=>(Pl(),On)),so:()=>Promise.resolve().then(()=>(Ol(),Nn)),sq:()=>Promise.resolve().then(()=>(Ml(),In)),sr:()=>Promise.resolve().then(()=>(Nl(),Ln)),"sr-Cyrl":()=>Promise.resolve().then(()=>(Tl(),Vn)),"sr-Latn":()=>Promise.resolve().then(()=>(Il(),Wn)),"sr-ME":()=>Promise.resolve().then(()=>(Rl(),qn)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(Ll(),Gn)),sv:()=>Promise.resolve().then(()=>(Ul(),Jn)),sw:()=>Promise.resolve().then(()=>(Vl(),Xn)),ta:()=>Promise.resolve().then(()=>(Hl(),us)),te:()=>Promise.resolve().then(()=>(Wl(),is)),tg:()=>Promise.resolve().then(()=>(Kl(),ss)),th:()=>Promise.resolve().then(()=>(ql(),as)),ti:()=>Promise.resolve().then(()=>(Ql(),ls)),tk:()=>Promise.resolve().then(()=>(Gl(),cs)),tpi:()=>Promise.resolve().then(()=>(Zl(),ps)),tr:()=>Promise.resolve().then(()=>(Jl(),gs)),uk:()=>Promise.resolve().then(()=>(Yl(),fs)),ur:()=>Promise.resolve().then(()=>(Xl(),bs)),uz:()=>Promise.resolve().then(()=>(e4(),xs)),vi:()=>Promise.resolve().then(()=>(u4(),Ds)),"yue-Hans":()=>Promise.resolve().then(()=>(t4(),ws)),"yue-Hant":()=>Promise.resolve().then(()=>(i4(),ks)),zh:()=>Promise.resolve().then(()=>(n4(),_s)),"zh-Hans":()=>Promise.resolve().then(()=>(s4(),$s)),"zh-Hant":()=>Promise.resolve().then(()=>(r4(),zs))},Gd=Ud({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},Qd);function Zd(e,u){const t=new CSSStyleSheet;return t.replaceSync(u),e.adoptedStyleSheets=[t,...e.adoptedStyleSheets],Object.assign(()=>{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(n=>n!==t)},{sheet:t})}var da="ww-permissionsrequest";function cu(e){if(!e||typeof e!="object")return!1;const u=Object.getPrototypeOf(e);return u===Object.prototype||u===null}function Jd(e){let u=e;for(let t=u.getRootNode();t instanceof ShadowRoot;t=u.getRootNode())u=t.host;return u}function it(e){let u;const t={provide:i=>u=i};return e.dispatchEvent(new CustomEvent(da,{detail:t,bubbles:!0,composed:!0})),u}function Yd(e,u){return(it(e)??new Xd(Jd(e))).can(u)}var Xd=class extends aa{#e;#u={editing:!1,granted:[]};#t;#s=null;#a="";constructor(e,u={}){super(e,u),this.#e=u}get names(){const e=Object.keys(this.#n);return e.includes("edit")?(ae(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),e.filter(u=>u!=="edit")):e}attributeOf(e){const u=this.#e.attribute?.(e);if(u)return u;const t=this.#n[e];if(cu(t)&&typeof t.attribute=="string")return t.attribute;const i=this.host.constructor.elementProperties,n=i instanceof Map?i.get(e):void 0,s=cu(n)?n.attribute:void 0;return typeof s=="string"?s:e.toLowerCase()}get editing(){return this.#e.editing?this.#e.editing():this.#t?this.#t.editing:this.#i?.editable??this.host.isContentEditable}can(e){return this.editing?!0:e==="edit"?!1:this.names.includes(e)?this.host.hasAttribute(this.attributeOf(e)):this.#t?.can(e)??!1}getSnapshot(){return this.#u}onConnect(){this.#t=this.#e.editing?void 0:it(this.host),this.#t&&this.cleanup(this.#t.subscribe(()=>this.#r(!0))),this.listen(this.host,da,u=>{u.target===this.host&&(u.stopPropagation(),u.detail.provide(this))}),this.cleanup(Zd(this.root,"[data-ww-can][hidden] { display: none !important; }"));const e=this.#i;e&&this.cleanup(e.subscribe(()=>this.#r())),this.#s=new MutationObserver(()=>this.#r()),this.cleanup(()=>{this.#s?.disconnect(),this.#s=null,this.#a="",this.#t=void 0}),this.#r()}onRefresh(){this.#r()}get#i(){return this.host.widgetRuntime}get#n(){const e=this.host,u=e.permissions;if(cu(u))return u;const t=e.constructor.permissions;return cu(t)?t:{}}#r(e=!1){const u=this.names,t=["contenteditable",...u.map(a=>this.attributeOf(a))];this.#s&&t.join()!==this.#a&&(this.#a=t.join(),this.#s.observe(this.host,{attributeFilter:t}));const i=this.editing,n=u.filter(a=>this.host.hasAttribute(this.attributeOf(a))),s=this.#u,r=e||i!==s.editing||n.join()!==s.granted.join();r&&(this.#u={editing:i,granted:n});for(const a of this.root.querySelectorAll("[data-ww-can]")){const o=this.can(a.dataset.wwCan);a.dataset.wwCanMode==="disable"?a.inert===o&&(a.inert=!o):!!a.hidden===o&&(a.hidden=!o)}r&&this.notify()}},hu=new WeakMap;function nt(e,u,t){e.dispatchEvent(new CustomEvent(u,{bubbles:!0,composed:!0,detail:t}))}function ec(e){const u=[];for(let t=e;t;)t=t instanceof ShadowRoot?t.host:t.parentNode,t&&u.push(t);return u}function ca(e,u){if(hu.get(e)!==u)return;hu.delete(e),u.watch?.disconnect();const t=e.isConnected?void 0:u.path.find(i=>i.isConnected);nt(e,"ww-transactionend"),t&&nt(t,"ww-transactionend",{host:e})}function uc(e,u){if(!(u.watch||!e.isConnected)){u.watch=new MutationObserver(()=>{e.isConnected||ca(e,u)});for(const t of u.path)(t.nodeType===Node.DOCUMENT_NODE||t.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&u.watch.observe(t,{childList:!0,subtree:!0})}}function ha(e,u){let t=hu.get(e);t?t.depth++:(t={depth:1,path:ec(e)},hu.set(e,t),nt(e,"ww-transactionstart"));const i=t,n=()=>{--i.depth===0&&ca(e,i)};let s;try{s=u()}catch(r){throw n(),r}return s instanceof Promise?(uc(e,i),s.finally(n)):(n(),s)}var tc=["label","description","placeholder"],st=e=>typeof e.label=="function"||typeof e.description=="function"||!!e.children?.some(st);function G(e){const{type:u}=e;return u===Boolean||u==="boolean"?"boolean":u===Number||u==="number"?"number":u==="select"&&e.multiple===!0?"list":"string"}var ic=Object.freeze([]);function oe(e){const u=G(e);return e.default===void 0?u==="boolean"?!1:u==="list"?ic:void 0:at(e,e.default)?.value??e.default}var rt=e=>G(e)==="boolean"&&e.default===!0;function pu(e,u){const t=e.replace(/[A-Z]/g,i=>`-${i.toLowerCase()}`);return u.attribute??(rt(u)?`no-${t}`:t)}function mu(e){const u=t=>t.flatMap(i=>i.children?u(i.children):i.value===void 0?[]:[i]);return u(e.options??[])}function gu(e,u){return typeof e!="object"||typeof u!="object"?e===u:e.length===u.length&&e.every((t,i)=>t===u[i])}var pa=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,ma=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,ga={date:new RegExp(`^${pa}$`),time:new RegExp(`^${ma}$`),"datetime-local":new RegExp(`^${pa}T${ma}$`),color:/^#[0-9a-f]{6}$/};function nc(e,u){const{type:t,pattern:i,minlength:n,maxlength:s}=e;if(typeof t=="string"&&ga[t]&&!ga[t].test(u)||n!==void 0&&u.length<n||s!==void 0&&u.length>s)return!1;if(t==="select"){const r=mu(e);if(r.length&&!r.some(a=>a.value===u))return!1}if(i===void 0)return!0;try{return new RegExp(`^(?:${i})$`,"v").test(u)}catch{return!0}}function sc(e,u){const{steps:t,control:i}=e,n=e.min??(i==="duration"?0:-1/0),s=Math.min(Math.max(u,n),e.max??1/0);return t?.length?t.reduce((r,a)=>Math.abs(a-s)<Math.abs(r-s)?a:r):s}function at(e,u){switch(G(e)){case"boolean":return typeof u=="boolean"?{value:u}:null;case"number":{const t=typeof u=="number"?u:typeof u=="string"&&u.trim()!==""?Number(u):NaN;return Number.isFinite(t)?{value:sc(e,t)}:null}case"list":{if(!Array.isArray(u)||!u.every(n=>typeof n=="string"))return null;const t=mu(e).map(n=>n.value);if(t.length&&!u.every(n=>t.includes(n)))return null;const i=t.length?t.filter(n=>u.includes(n)):[...new Set(u)];return{value:Object.freeze(i)}}default:{if(typeof u!="string"&&typeof u!="number")return null;const t=e.type==="color"?String(u).toLowerCase():String(u);return nc(e,t)?{value:t}:null}}}var ot=e=>e==null||e==="";function vu(e,u,t=oe(e)){if(ot(u))return oe(e);const i=at(e,u);return i?i.value:t}function va(e,u){const t=G(e);if(t==="boolean")return u!==null!==rt(e);if(t!=="list"||ot(u))return vu(e,u);let i;try{i=JSON.parse(u)}catch{return oe(e)}if(!Array.isArray(i))return oe(e);const n=mu(e).map(s=>s.value);return vu(e,i.filter(s=>typeof s=="string"&&(!n.length||n.includes(s))))}function fa(e,u){const t=vu(e,u);return t===void 0||gu(t,oe(e))?null:typeof t=="boolean"?"":typeof t=="object"?JSON.stringify(t):String(t)}function fu(e,u){if(typeof e!="object")return e;const t=Object.keys(e),i=s=>t.find(r=>r.toLowerCase()===s),n=i(u.toLowerCase())??i(u.toLowerCase().split("-")[0])??"_";return e[n]??e._}function Ca(e){if(!Number.isFinite(e)||e<0)return"";const[u,t=""]=e.toFixed(3).split("."),i=Number(u),n=Math.floor(i/3600),s=Math.floor(i/60)%60,r=t.replace(/0+$/,"");return`${n?`${n}:${String(s).padStart(2,"0")}`:String(s)}:${String(i%60).padStart(2,"0")}${r?`.${r}`:""}`}function rc(e){const u=e.trim().split(":"),t=(n,s)=>(s===u.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(n);if(u.length>3||!u.every(t))return;const i=u.map(Number);if(!i.slice(1).some(n=>n>=60))return i.reduce((n,s)=>n*60+s,0)}var ac=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,ba=/^(text|search|url|tel|email|password|textarea)$/,lt=e=>e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement,dt=(e,u)=>u.control==="duration"&&ba.test(e.type),ct=(e,u)=>e.type==="range"&&!!u.steps?.length,oc=(e,u)=>e.type==="radio"||e.type==="checkbox"&&u!=="boolean";function Oe(e,u,t){e.getAttribute(u)!==t&&e.setAttribute(u,t)}function lc(e,u,t,i){const n=G(u);if(e instanceof HTMLSelectElement&&n==="list")return{value:[...e.selectedOptions].map(r=>r.value)};if(e.type==="checkbox"){const r=e;if(n==="boolean")return{value:r.checked};if(n!=="list")return r.checked?{value:r.value}:{value:null};const a=(Array.isArray(t)?t:[]).filter(o=>o!==r.value);return{value:r.checked?[...a,r.value]:a}}if(e.type==="radio")return e.checked?{value:e.value}:void 0;if(n==="list")return;if(n!=="number")return{value:e.value};if(e.value.trim()==="")return i?{value:null}:void 0;if(ct(e,u))return{value:u.steps[Number(e.value)]};const s=dt(e,u)?rc(e.value):Number(e.value);return s===void 0||Number.isNaN(s)?void 0:{value:s}}function Ea(e,u,t){const i=G(u),n=Array.isArray(t)?t:[];if(e instanceof HTMLSelectElement&&i==="list")for(const s of e.options)s.selected=n.includes(s.value);else if(e.type==="checkbox"||e.type==="radio"){const s=e;s.checked=i==="boolean"?t===!0:i==="list"?n.includes(s.value):s.value===String(t??"")}else{let s=String(t??"");typeof t=="number"&&ct(e,u)?s=String(u.steps.indexOf(t)):typeof t=="number"&&dt(e,u)&&(s=Ca(t)),e.value!==s&&(e.value=s)}}function dc(e){if(e.hasAttribute("aria-labelledby"))return!0;for(const u of e.labels??[]){const t=u.ownerDocument.createTreeWalker(u,NodeFilter.SHOW_TEXT);for(let i=t.nextNode();i;i=t.nextNode())if(!e.contains(i)&&i.nodeValue?.trim())return!0}return!1}var cc=new Set([Object,Array,"object","array"]),hc=class extends aa{#e;#u;#t={values:{},disabled:{}};#s="";#a=new Map;#i=new WeakMap;#n=null;#r=new Map;#f=!1;constructor(e,u={}){super(e,u),this.#e=u,this.#u=new qd(e,Gd,u.messages)}get declarations(){return this.#e.declarations??this.host.constructor.settings??{}}get language(){return this.#u.language}get(e){const u=this.declarations[e];if(!u)return;const t=this.host.getAttribute(pu(e,u)),i=this.#a.get(e);if(i&&i.text===t)return i.value;const n=va(u,t);return this.#a.set(e,{text:t,value:n}),n}set(e,u){const t=this.declarations[e];if(!t)return!1;const i=ot(u)?{value:oe(t)}:at(t,u);if(!i)return!1;if(gu(i.value,this.get(e)))return!0;const n=pu(e,t),s=fa(t,i.value),{rendered:r}=this.#e;return ha(this.host,()=>(s===null?this.host.removeAttribute(n):this.host.setAttribute(n,s),r?.())),!0}disabledOf(e){const u=this.declarations[e]?.disabled;return u?.(this.host)||!1}labelOf(e,u){const t=this.declarations[e];if(u===void 0)return fu(this.#o(t?.label),this.language)??e;const i=t?mu(t).find(n=>n.value===u):void 0;return fu(this.#o(i?.label),this.language)??u}#o(e){return typeof e=="function"?e(this.host):e}#m(e){return e.some(st)?e.map(({label:u,description:t,children:i,...n})=>({...n,...u===void 0?{}:{label:this.#o(u)},...t===void 0?{}:{description:this.#o(t)},...i?{children:this.#m(i)}:{}})):e}#d(e){const u=tc.filter(i=>typeof e[i]=="function").map(i=>[i,this.#o(e[i])]),t=e.options?.some(st)?[["options",this.#m(e.options)]]:[];return Object.fromEntries([...u,...t])}editorOptions(){const e=this.#e.negativeBooleans==="property",u=Object.entries(this.declarations).map(([t,i])=>{const{default:n,disabled:s,...r}=i,a=this.disabledOf(t),o=pu(t,i),d=rt(i)?e?{attribute:!1}:{attribute:o,inverted:!0}:{attribute:o},f=a?a===!0?{disabled:!0}:{disabled:!0,disabledReason:a}:{};return[t,{...r,...this.#d(i),...d,...f}]});return Object.fromEntries(u)}defineProperties(e=this.host){for(const u of Object.keys(this.declarations))Object.defineProperty(e,u,{get:()=>this.get(u),set:t=>{this.set(u,t)},configurable:!0,enumerable:!0})}getSnapshot(){return this.#t}onConnect(){this.#A();const e=new MutationObserver(()=>this.#g());e.observe(this.host,{attributes:!0}),this.cleanup(()=>e.disconnect()),this.cleanup(la(this.host,()=>this.#g())),this.cleanup(this.#u.follow(()=>this.#g())),this.listen(this.root,"input",u=>this.#b(u,!1)),this.listen(this.root,"change",u=>this.#b(u,!0)),this.listen(this.root,"focusout",u=>{this.#n&&u.target===this.#n.control&&this.#w(this.#n.control)}),this.cleanup(()=>{this.#x();for(const u of this.#r.values())u.remove();this.#r.clear(),this.#a.clear(),this.#f=!1}),this.#s=this.#c(),this.#g()}onRefresh(){this.#g()}#A(){const{host:e}=this,u=e.constructor,t=e.optionGroups??u.optionGroups??{};for(const[i,n]of Object.entries(this.declarations)){const s=Object.getOwnPropertyDescriptor(e,i);s&&"value"in s&&ae(u,`setting-shadowed:${i}`,`<${e.localName}>: a class field named "${i}" shadows the setting of that name. Remove the field; the setting provides the property.`),cc.has(n.type)&&ae(u,`setting-type:${i}`,`<${e.localName}>: the setting "${i}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),n.group!==void 0&&!Object.hasOwn(t,n.group)&&ae(u,`setting-group:${n.group}`,`<${e.localName}>: the setting "${i}" names the group "${n.group}", which is not declared in static optionGroups.`)}}#c(){const e=Object.entries(this.declarations);return JSON.stringify([this.language,e.map(([u])=>this.disabledOf(u)),e.map(([,u])=>this.#d(u))])}#g(){const e=Object.keys(this.declarations),u=Object.fromEntries(e.map(o=>[o,this.get(o)])),t=Object.fromEntries(e.map(o=>[o,this.disabledOf(o)]).filter(([,o])=>o)),i=this.#t,n=!e.every(o=>o in i.values&&gu(u[o],i.values[o]))||JSON.stringify(t)!==JSON.stringify(i.disabled);n&&(this.#t={values:u,disabled:t});const s=this.#c();s!==this.#s&&(this.#s=s,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:r}=this;for(const o of r.querySelectorAll("[data-ww-setting-label]"))this.#C(o);const a=[...r.querySelectorAll("[data-ww-setting]")].filter(lt);for(const o of a)this.#p(o,!1);this.#h(a),n&&this.notify()}#h(e){this.#f||!e.some(u=>u.closest("[data-ww-can]"))||(this.#f=!0,!it(this.host)&&ae(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#l(e,u,t){const i=this.#i.get(e)?.get(u),n=e.getAttribute(u);if(n!==null&&n!==i)return;if(t===null){n!==null&&e.removeAttribute(u),this.#i.get(e)?.delete(u);return}Oe(e,u,t),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set(u,t)}#C(e){const[u,t]=e.dataset.wwSettingLabel.split("=",2);if(!this.declarations[u])return;const i=this.#i.get(e)?.get("text");if(e.childNodes.length&&e.textContent!==i)return;const n=this.labelOf(u,t);e.textContent!==n&&(e.textContent=n),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("text",n)}#p(e,u){const t=e.dataset.wwSetting,i=this.declarations[t];if(!i){ae(this.host.constructor,`setting-unknown:${t}`,`<${this.host.localName}>: data-ww-setting="${t}" names no declared setting.`);return}const n=G(i);this.#D(e,i,n),e instanceof HTMLSelectElement&&this.#E(e,i),e.type==="color"&&this.#v(e,t,i),!u&&ac.test(e.type)&&this.root.activeElement===e||(Ea(e,i,this.get(t)),e.setCustomValidity(""));const r=this.disabledOf(t);e.disabled!==!!r&&(e.disabled=!!r);const a=r&&r!==!0?fu(r,this.language)??null:null;this.#l(e,"aria-description",a),this.#l(e,"title",a);const o=dc(e)?null:oc(e,n)?this.labelOf(t,e.value):this.labelOf(t);this.#l(e,"aria-label",o)}#D(e,u,t){if(t==="number"&&(e.type==="number"||e.type==="range")){const{steps:i}=u,n=ct(e,u),s=n?{min:0,max:i.length-1,step:1}:{min:u.min,max:u.max,step:u.step};for(const[o,d]of Object.entries(s))d!==void 0&&Oe(e,o,String(d));if(s.step===void 0&&this.#l(e,"step","any"),e.type!=="range")return;const r=this.get(e.dataset.wwSetting),a=typeof r!="number"?null:u.control==="duration"?Ca(r):u.unit?`${r} ${u.unit}`:n?String(r):null;this.#l(e,"aria-valuetext",a)}else if(t==="string"&&ba.test(e.type)){const{pattern:i,minlength:n,maxlength:s}=u;i!==void 0&&e.localName==="input"&&Oe(e,"pattern",i),n!==void 0&&Oe(e,"minlength",String(n)),s!==void 0&&Oe(e,"maxlength",String(s))}}#E(e,u){if([...e.children].some(l=>!l.hasAttribute("data-ww-choice")))return;const{language:t}=this,i=l=>fu(l.label,t)??l.value??"",n=u.unit?` ${u.unit}`:"",s=G(u)==="number"?(u.steps??[]).map(l=>({value:String(l),label:`${l}${n}`})):this.#m(u.options??[]),r=l=>l.children?l.children.flatMap(r):l.value===void 0?[]:[l],a=JSON.stringify([t,s]);if(this.#i.get(e)?.get("choices")===a&&e.options.length===s.flatMap(r).length)return;const o=e.ownerDocument,d=l=>{const p=o.createElement("option");return p.setAttribute("data-ww-choice",""),p.value=l.value,p.textContent=i(l),p};e.replaceChildren(...s.flatMap(l=>{if(!l.children)return l.value===void 0?[]:[d(l)];const p=o.createElement("optgroup");return p.setAttribute("data-ww-choice",""),p.label=i(l),p.append(...r(l).map(d)),[p]})),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("choices",a)}#v(e,u,t){const i=t.swatches??[],n=`ww-swatches-${u}`,s=e.getAttribute("list");if(s!==null&&s!==this.#i.get(e)?.get("list"))return;let r=this.#r.get(u);if(!i.length){r?.remove(),this.#r.delete(u),this.#l(e,"list",null);return}r||(r=e.ownerDocument.createElement("datalist"),r.id=n,r.setAttribute("data-ww-swatches",""),this.#r.set(u,r)),[...r.options].map(a=>a.value).join()!==i.join()&&r.replaceChildren(...i.map(a=>{const o=e.ownerDocument.createElement("option");return o.value=a,o})),r.parentNode!==this.root&&this.root.append(r),this.#l(e,"list",n)}#b(e,u){const t=e.target.closest?.("[data-ww-setting]");if(!lt(t))return;const i=t.dataset.wwSetting,n=this.declarations[i];if(!n)return;const s=t.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(i)||s&&!Yd(this.host,s)){this.#n?.control===t&&this.#x(),Ea(t,n,this.get(i));return}const r=lc(t,n,this.get(i),u);if(r){this.#B(t);const a=this.set(i,r.value);t.setCustomValidity(a?"":this.#u.current.invalid)}else G(n)==="number"&&t.value.trim()!==""&&dt(t,n)&&t.setCustomValidity(this.#u.current.invalidDuration);u&&this.#w(t)}#B(e){if(this.#n&&this.#n.control!==e&&this.#x(),!this.#n){let u;ha(this.host,()=>new Promise(t=>u=t)),this.#n={control:e,close:u,timer:void 0}}clearTimeout(this.#n.timer),this.#n.timer=setTimeout(()=>this.#x(),this.#e.entryTimeout??5e3)}#w(e){this.#x();const u=e.dataset.wwSetting;for(const t of this.root.querySelectorAll("[data-ww-setting]"))lt(t)&&t.dataset.wwSetting===u&&this.#p(t,!0)}#x(){const e=this.#n;if(!e)return;this.#n=null,clearTimeout(e.timer);const u=this.connected?this.#e.rendered?.():void 0;u?u.then(e.close,e.close):e.close()}},ht=new WeakMap,xa=new WeakSet;function pc(e,u,t){const i={attribute:pu(u,t),reflect:!0,noAccessor:!0,converter:{fromAttribute:n=>va(t,n),toAttribute:n=>fa(t,n)}};e.createProperty(u,i),Object.defineProperty(e.prototype,u,{get(){const n=ht.get(this);return n&&u in n?n[u]:oe(t)},set(n){const s=this[u],r=vu(t,n,s);if(gu(r,s))return;const a=ht.get(this)??ht.set(this,{}).get(this);a[u]=r,this.requestUpdate(u,s)},configurable:!0,enumerable:!0})}function mc(e,u,t={}){class i extends e{static settings=u;static finalize(){if(!xa.has(this)){xa.add(this);const s=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[r,a]of Object.entries(s??{}))pc(this,r,a)}e.finalize.call(this)}settingsCore=new hc(this,{...t,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...s){super(...s);const r=this.constructor;for(const o of Object.keys(r.settings??{}))this.requestUpdate(o,void 0,{...r.getPropertyOptions(o),reflect:!1});const a=this.settingsCore;this.addController({hostConnected:()=>a.connect(),hostDisconnected:()=>a.disconnect(),hostUpdated:()=>a.refresh()})}get options(){return{...su(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return i}var gc=M`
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
`,pt=new Set,Ae=new Map,Z,mt="ltr",gt="en",Aa=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Aa){const e=new MutationObserver(Ba);mt=document.documentElement.dir||"ltr",gt=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Da(...e){e.map(u=>{const t=u.$code.toLowerCase();Ae.has(t)?Ae.set(t,Object.assign(Object.assign({},Ae.get(t)),u)):Ae.set(t,u),Z||(Z=u)}),Ba()}function Ba(){Aa&&(mt=document.documentElement.dir||"ltr",gt=document.documentElement.lang||navigator.language),[...pt.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var vc=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){pt.add(this.host)}hostDisconnected(){pt.delete(this.host)}dir(){return`${this.host.dir||mt}`.toLowerCase()}lang(){const e=`${this.host.lang||gt}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Z?Z.$code.toLowerCase():"en"}}getTranslationData(e){var u,t;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const n=i.language.toLowerCase(),s=(t=(u=i.region)===null||u===void 0?void 0:u.toLowerCase())!==null&&t!==void 0?t:"",r=Ae.get(`${n}-${s}`),a=Ae.get(n);return{locale:i,language:n,region:s,primary:r,secondary:a}}exists(e,u){var t;const{primary:i,secondary:n}=this.getTranslationData((t=u.lang)!==null&&t!==void 0?t:this.lang());return u=Object.assign({includeFallback:!1},u),!!(i&&i[e]||n&&n[e]||u.includeFallback&&Z&&Z[e])}term(e,...u){const{primary:t,secondary:i}=this.getTranslationData(this.lang());let n;if(t&&t[e])n=t[e];else if(i&&i[e])n=i[e];else if(Z&&Z[e])n=Z[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof n=="function"?n(...u):n}date(e,u){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),u).format(e)}number(e,u){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),u).format(e)}relativeTime(e,u,t){return new Intl.RelativeTimeFormat(this.lang(),t).format(e,u)}},wa={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(e,u)=>`Go to slide ${e} of ${u}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:e=>`Slide ${e}`,toggleColorFormat:"Toggle color format"};Da(wa);var fc=wa,Cu=class extends vc{};Da(fc);var X=M`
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
`,ya=Object.defineProperty,Cc=Object.defineProperties,bc=Object.getOwnPropertyDescriptor,Ec=Object.getOwnPropertyDescriptors,ka=Object.getOwnPropertySymbols,xc=Object.prototype.hasOwnProperty,Ac=Object.prototype.propertyIsEnumerable,Fa=e=>{throw TypeError(e)},_a=(e,u,t)=>u in e?ya(e,u,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[u]=t,Me=(e,u)=>{for(var t in u||(u={}))xc.call(u,t)&&_a(e,t,u[t]);if(ka)for(var t of ka(u))Ac.call(u,t)&&_a(e,t,u[t]);return e},Sa=(e,u)=>Cc(e,Ec(u)),c=(e,u,t,i)=>{for(var n=i>1?void 0:i?bc(u,t):u,s=e.length-1,r;s>=0;s--)(r=e[s])&&(n=(i?r(u,t,n):r(n))||n);return i&&n&&ya(u,t,n),n},$a=(e,u,t)=>u.has(e)||Fa("Cannot "+t),Dc=(e,u,t)=>($a(e,u,"read from private field"),t?t.call(e):u.get(e)),Bc=(e,u,t)=>u.has(e)?Fa("Cannot add the same private member more than once"):u instanceof WeakSet?u.add(e):u.set(e,t),wc=(e,u,t,i)=>($a(e,u,"write to private field"),i?i.call(e,t):u.set(e,t),t),yc=e=>(u,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(e,u)}):customElements.define(e,u)},kc={attribute:!0,type:String,converter:pe,reflect:!1,hasChanged:_u},Fc=(e=kc,u,t)=>{const{kind:i,metadata:n}=t;let s=globalThis.litPropertyMetadata.get(n);if(s===void 0&&globalThis.litPropertyMetadata.set(n,s=new Map),i==="setter"&&((e=Object.create(e)).wrapped=!0),s.set(t.name,e),i==="accessor"){const{name:r}=t;return{set(a){const o=u.get.call(this);u.set.call(this,a),this.requestUpdate(r,o,e,!0,a)},init(a){return a!==void 0&&this.C(r,void 0,e,a),a}}}if(i==="setter"){const{name:r}=t;return function(a){const o=this[r];u.call(this,a),this.requestUpdate(r,o,e,!0,a)}}throw Error("Unsupported decorator location: "+i)};function v(e){return(u,t)=>typeof t=="object"?Fc(e,u,t):((i,n,s)=>{const r=n.hasOwnProperty(s);return n.constructor.createProperty(s,i),r?Object.getOwnPropertyDescriptor(n,s):void 0})(e,u,t)}function V(e){return v({...e,state:!0,attribute:!1})}var ja=(e,u,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof u!="object"&&Object.defineProperty(e,u,t),t);function De(e,u){return(t,i,n)=>{const s=r=>r.renderRoot?.querySelector(e)??null;if(u){const{get:r,set:a}=typeof i=="object"?t:n??(()=>{const o=Symbol();return{get(){return this[o]},set(d){this[o]=d}}})();return ja(t,i,{get(){let o=r.call(this);return o===void 0&&(o=s(this),(o!==null||this.hasUpdated)&&a.call(this,o)),o}})}return ja(t,i,{get(){return s(this)}})}}var bu,H=class extends se{constructor(){super(),Bc(this,bu,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([e,u])=>{this.constructor.define(e,u)})}emit(e,u){const t=new CustomEvent(e,Me({bubbles:!0,cancelable:!1,composed:!0,detail:{}},u));return this.dispatchEvent(t),t}static define(e,u=this,t={}){const i=customElements.get(e);if(!i){try{customElements.define(e,u,t)}catch{customElements.define(e,class extends u{},t)}return}let n=" (unknown version)",s=n;"version"in u&&u.version&&(n=" v"+u.version),"version"in i&&i.version&&(s=" v"+i.version),!(n&&s&&n===s)&&console.warn(`Attempted to register <${e}>${n}, but <${e}>${s} has already been registered.`)}attributeChangedCallback(e,u,t){Dc(this,bu)||(this.constructor.elementProperties.forEach((i,n)=>{i.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),wc(this,bu,!0)),super.attributeChangedCallback(e,u,t)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((u,t)=>{e.has(t)&&this[t]==null&&(this[t]=u)})}};bu=new WeakMap,H.version="2.20.1",H.dependencies={},c([v()],H.prototype,"dir",2),c([v()],H.prototype,"lang",2);var za=class extends H{constructor(){super(...arguments),this.localize=new Cu(this)}render(){return C`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};za.styles=[X,gc];var Ne=new WeakMap,Te=new WeakMap,Ie=new WeakMap,vt=new WeakSet,Eu=new WeakMap,ft=class{constructor(e,u){this.handleFormData=t=>{const i=this.options.disabled(this.host),n=this.options.name(this.host),s=this.options.value(this.host),r=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!i&&!r&&typeof n=="string"&&n.length>0&&typeof s<"u"&&(Array.isArray(s)?s.forEach(a=>{t.formData.append(n,a.toString())}):t.formData.append(n,s.toString()))},this.handleFormSubmit=t=>{var i;const n=this.options.disabled(this.host),s=this.options.reportValidity;this.form&&!this.form.noValidate&&((i=Ne.get(this.form))==null||i.forEach(r=>{this.setUserInteracted(r,!0)})),this.form&&!this.form.noValidate&&!n&&!s(this.host)&&(t.preventDefault(),t.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Eu.set(this.host,[])},this.handleInteraction=t=>{const i=Eu.get(this.host);i.includes(t.type)||i.push(t.type),i.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const t=this.form.querySelectorAll("*");for(const i of t)if(typeof i.checkValidity=="function"&&!i.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const t=this.form.querySelectorAll("*");for(const i of t)if(typeof i.reportValidity=="function"&&!i.reportValidity())return!1}return!0},(this.host=e).addController(this),this.options=Me({form:t=>{const i=t.form;if(i){const s=t.getRootNode().querySelector(`#${i}`);if(s)return s}return t.closest("form")},name:t=>t.name,value:t=>t.value,defaultValue:t=>t.defaultValue,disabled:t=>{var i;return(i=t.disabled)!=null?i:!1},reportValidity:t=>typeof t.reportValidity=="function"?t.reportValidity():!0,checkValidity:t=>typeof t.checkValidity=="function"?t.checkValidity():!0,setValue:(t,i)=>t.value=i,assumeInteractionOn:["sl-input"]},u)}hostConnected(){const e=this.options.form(this.host);e&&this.attachForm(e),Eu.set(this.host,[]),this.options.assumeInteractionOn.forEach(u=>{this.host.addEventListener(u,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Eu.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){const e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,Ne.has(this.form)?Ne.get(this.form).add(this.host):Ne.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),Te.has(this.form)||(Te.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Ie.has(this.form)||(Ie.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const e=Ne.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),Te.has(this.form)&&(this.form.reportValidity=Te.get(this.form),Te.delete(this.form)),Ie.has(this.form)&&(this.form.checkValidity=Ie.get(this.form),Ie.delete(this.form)),this.form=void 0))}setUserInteracted(e,u){u?vt.add(e):vt.delete(e),e.requestUpdate()}doAction(e,u){if(this.form){const t=document.createElement("button");t.type=e,t.style.position="absolute",t.style.width="0",t.style.height="0",t.style.clipPath="inset(50%)",t.style.overflow="hidden",t.style.whiteSpace="nowrap",u&&(t.name=u.name,t.value=u.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(i=>{u.hasAttribute(i)&&t.setAttribute(i,u.getAttribute(i))})),this.form.append(t),t.click(),t.remove()}}getForm(){var e;return(e=this.form)!=null?e:null}reset(e){this.doAction("reset",e)}submit(e){this.doAction("submit",e)}setValidity(e){const u=this.host,t=!!vt.has(u),i=!!u.required;u.toggleAttribute("data-required",i),u.toggleAttribute("data-optional",!i),u.toggleAttribute("data-invalid",!e),u.toggleAttribute("data-valid",e),u.toggleAttribute("data-user-invalid",!e&&t),u.toggleAttribute("data-user-valid",e&&t)}updateValidity(){const e=this.host;this.setValidity(e.validity.valid)}emitInvalidEvent(e){const u=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});e||u.preventDefault(),this.host.dispatchEvent(u)||e?.preventDefault()}},Ct=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),a3=Object.freeze(Sa(Me({},Ct),{valid:!1,valueMissing:!0})),o3=Object.freeze(Sa(Me({},Ct),{valid:!1,customError:!0})),_c=M`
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
`,bt=class{constructor(e,...u){this.slotNames=[],this.handleSlotChange=t=>{const i=t.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=u}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===e.ELEMENT_NODE){const u=e;if(u.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!u.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},Et="";function Pa(e){Et=e}function Sc(e=""){if(!Et){const u=[...document.getElementsByTagName("script")],t=u.find(i=>i.hasAttribute("data-shoelace"));if(t)Pa(t.getAttribute("data-shoelace"));else{const i=u.find(s=>/shoelace(\.min)?\.js($|\?)/.test(s.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(s.src));let n="";i&&(n=i.getAttribute("src")),Pa(n.split("/").slice(0,-1).join("/"))}}return Et.replace(/\/$/,"")+(e?`/${e.replace(/^\//,"")}`:"")}var $c={name:"default",resolver:e=>Sc(`assets/icons/${e}.svg`)},jc=$c,Oa={caret:`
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
  `},zc={name:"system",resolver:e=>e in Oa?`data:image/svg+xml,${encodeURIComponent(Oa[e])}`:""},Pc=zc,Oc=[jc,Pc],xt=[];function Mc(e){xt.push(e)}function Nc(e){xt=xt.filter(u=>u!==e)}function Ma(e){return Oc.find(u=>u.name===e)}var Tc=M`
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
`;function J(e,u){const t=Me({waitUntilFirstUpdate:!1},u);return(i,n)=>{const{update:s}=i,r=Array.isArray(e)?e:[e];i.update=function(a){r.forEach(o=>{const d=o;if(a.has(d)){const f=a.get(d),l=this[d];f!==l&&(!t.waitUntilFirstUpdate||this.hasUpdated)&&this[n](f,l)}}),s.call(this,a)}}}var Re=Symbol(),xu=Symbol(),At,Dt=new Map,K=class extends H{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(e,u){var t;let i;if(u?.spriteSheet)return this.svg=C`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(i=await fetch(e,{mode:"cors"}),!i.ok)return i.status===410?Re:xu}catch{return xu}try{const n=document.createElement("div");n.innerHTML=await i.text();const s=n.firstElementChild;if(((t=s?.tagName)==null?void 0:t.toLowerCase())!=="svg")return Re;At||(At=new DOMParser);const a=At.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return a?(a.part.add("svg"),document.adoptNode(a)):Re}catch{return Re}}connectedCallback(){super.connectedCallback(),Mc(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Nc(this)}getIconSource(){const e=Ma(this.library);return this.name&&e?{url:e.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var e;const{url:u,fromLibrary:t}=this.getIconSource(),i=t?Ma(this.library):void 0;if(!u){this.svg=null;return}let n=Dt.get(u);if(n||(n=this.resolveIcon(u,i),Dt.set(u,n)),!this.initialRender)return;const s=await n;if(s===xu&&Dt.delete(u),u===this.getIconSource().url){if(H4(s)){if(this.svg=s,i){await this.updateComplete;const r=this.shadowRoot.querySelector("[part='svg']");typeof i.mutator=="function"&&r&&i.mutator(r)}return}switch(s){case xu:case Re:this.svg=null,this.emit("sl-error");break;default:this.svg=s.cloneNode(!0),(e=i?.mutator)==null||e.call(i,this.svg),this.emit("sl-load")}}}render(){return this.svg}};K.styles=[X,Tc],c([V()],K.prototype,"svg",2),c([v({reflect:!0})],K.prototype,"name",2),c([v()],K.prototype,"src",2),c([v()],K.prototype,"label",2),c([v({reflect:!0})],K.prototype,"library",2),c([J("label")],K.prototype,"handleLabelChange",1),c([J(["name","src","library"])],K.prototype,"setIcon",1);var le=eu(class extends uu{constructor(e){if(super(e),e.type!==Q.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(u=>e[u]).join(" ")+" "}update(e,[u]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in u)u[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(u)}const t=e.element.classList;for(const i of this.st)i in u||(t.remove(i),this.st.delete(i));for(const i in u){const n=!!u[i];n===this.st.has(i)||this.nt?.has(i)||(n?(t.add(i),this.st.add(i)):(t.remove(i),this.st.delete(i)))}return U}}),Na=Symbol.for(""),Ic=e=>{if(e?.r===Na)return e?._$litStatic$},Au=(e,...u)=>({_$litStatic$:u.reduce((t,i,n)=>t+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+e[n+1],e[0]),r:Na}),Ta=new Map,Bt=e=>(u,...t)=>{const i=t.length;let n,s;const r=[],a=[];let o,d=0,f=!1;for(;d<i;){for(o=u[d];d<i&&(s=t[d],(n=Ic(s))!==void 0);)o+=n+u[++d],f=!0;d!==i&&a.push(s),r.push(o),d++}if(d===i&&r.push(u[i]),f){const l=r.join("$$lit$$");(u=Ta.get(l))===void 0&&(r.raw=r,Ta.set(l,u=r)),t=a}return e(u,...t)},Du=Bt(C),l3=Bt(ge),d3=Bt(f4),x=e=>e??E,k=class extends H{constructor(){super(...arguments),this.formControlController=new ft(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new bt(this,"[default]","prefix","suffix"),this.localize=new Cu(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:Ct}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){const e=this.isLink(),u=e?Au`a`:Au`button`;return Du`
      <${u}
        part="base"
        class=${le({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${x(e?void 0:this.disabled)}
        type=${x(e?void 0:this.type)}
        title=${this.title}
        name=${x(e?void 0:this.name)}
        value=${x(e?void 0:this.value)}
        href=${x(e&&!this.disabled?this.href:void 0)}
        target=${x(e?this.target:void 0)}
        download=${x(e?this.download:void 0)}
        rel=${x(e?this.rel:void 0)}
        role=${x(e?void 0:"button")}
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
        ${this.caret?Du` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?Du`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${u}>
    `}};k.styles=[X,_c],k.dependencies={"sl-icon":K,"sl-spinner":za},c([De(".button")],k.prototype,"button",2),c([V()],k.prototype,"hasFocus",2),c([V()],k.prototype,"invalid",2),c([v()],k.prototype,"title",2),c([v({reflect:!0})],k.prototype,"variant",2),c([v({reflect:!0})],k.prototype,"size",2),c([v({type:Boolean,reflect:!0})],k.prototype,"caret",2),c([v({type:Boolean,reflect:!0})],k.prototype,"disabled",2),c([v({type:Boolean,reflect:!0})],k.prototype,"loading",2),c([v({type:Boolean,reflect:!0})],k.prototype,"outline",2),c([v({type:Boolean,reflect:!0})],k.prototype,"pill",2),c([v({type:Boolean,reflect:!0})],k.prototype,"circle",2),c([v()],k.prototype,"type",2),c([v()],k.prototype,"name",2),c([v()],k.prototype,"value",2),c([v()],k.prototype,"href",2),c([v()],k.prototype,"target",2),c([v()],k.prototype,"rel",2),c([v()],k.prototype,"download",2),c([v()],k.prototype,"form",2),c([v({attribute:"formaction"})],k.prototype,"formAction",2),c([v({attribute:"formenctype"})],k.prototype,"formEnctype",2),c([v({attribute:"formmethod"})],k.prototype,"formMethod",2),c([v({attribute:"formnovalidate",type:Boolean})],k.prototype,"formNoValidate",2),c([v({attribute:"formtarget"})],k.prototype,"formTarget",2),c([J("disabled",{waitUntilFirstUpdate:!0})],k.prototype,"handleDisabledChange",1);var Rc=M`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,Le=class extends H{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(e){const u=Ue(e.target);u?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(e){const u=Ue(e.target);u?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(e){const u=Ue(e.target);u?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(e){const u=Ue(e.target);u?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const e=[...this.defaultSlot.assignedElements({flatten:!0})];e.forEach(u=>{const t=e.indexOf(u),i=Ue(u);i&&(i.toggleAttribute("data-sl-button-group__button",!0),i.toggleAttribute("data-sl-button-group__button--first",t===0),i.toggleAttribute("data-sl-button-group__button--inner",t>0&&t<e.length-1),i.toggleAttribute("data-sl-button-group__button--last",t===e.length-1),i.toggleAttribute("data-sl-button-group__button--radio",i.tagName.toLowerCase()==="sl-radio-button"))})}render(){return C`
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
    `}};Le.styles=[X,Rc],c([De("slot")],Le.prototype,"defaultSlot",2),c([V()],Le.prototype,"disableRole",2),c([v()],Le.prototype,"label",2);function Ue(e){var u;const t="sl-button, sl-radio-button";return(u=e.closest(t))!=null?u:e.querySelector(t)}var Lc=M`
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
`,Ia=(e="value")=>(u,t)=>{const i=u.constructor,n=i.prototype.attributeChangedCallback;i.prototype.attributeChangedCallback=function(s,r,a){var o;const d=i.getPropertyOptions(e),f=typeof d.attribute=="string"?d.attribute:e;if(s===f){const l=d.converter||pe,h=(typeof l=="function"?l:(o=l?.fromAttribute)!=null?o:pe.fromAttribute)(a,d.type);this[e]!==h&&(this[t]=h)}n.call(this,s,r,a)}},Ra=M`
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
`,A=class extends H{constructor(){super(...arguments),this.formControlController=new ft(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new bt(this,"help-text","label"),this.localize=new Cu(this),this.hasFocus=!1,this.title="",this.__numberInput=Object.assign(document.createElement("input"),{type:"number"}),this.__dateInput=Object.assign(document.createElement("input"),{type:"date"}),this.type="text",this.name="",this.value="",this.defaultValue="",this.size="medium",this.filled=!1,this.pill=!1,this.label="",this.helpText="",this.clearable=!1,this.disabled=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form="",this.required=!1,this.spellcheck=!0}get valueAsDate(){var e;return this.__dateInput.type=this.type,this.__dateInput.value=this.value,((e=this.input)==null?void 0:e.valueAsDate)||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){var e;return this.__numberInput.value=this.value,((e=this.input)==null?void 0:e.valueAsNumber)||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.emit("sl-change")}handleClearClick(e){e.preventDefault(),this.value!==""&&(this.value="",this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit("sl-input")}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleKeyDown(e){const u=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!u&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,u,t="none"){this.input.setSelectionRange(e,u,t)}setRangeText(e,u,t,i="preserve"){const n=u??this.input.selectionStart,s=t??this.input.selectionEnd;this.input.setRangeText(e,n,s,i),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(e){this.input.setCustomValidity(e),this.formControlController.updateValidity()}render(){const e=this.hasSlotController.test("label"),u=this.hasSlotController.test("help-text"),t=this.label?!0:!!e,i=this.helpText?!0:!!u,s=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value=="number"||this.value.length>0);return C`
      <div
        part="form-control"
        class=${le({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":t,"form-control--has-help-text":i})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${t?"false":"true"}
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
              name=${x(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${x(this.placeholder)}
              minlength=${x(this.minlength)}
              maxlength=${x(this.maxlength)}
              min=${x(this.min)}
              max=${x(this.max)}
              step=${x(this.step)}
              .value=${Y(this.value)}
              autocapitalize=${x(this.autocapitalize)}
              autocomplete=${x(this.autocomplete)}
              autocorrect=${x(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${x(this.pattern)}
              enterkeyhint=${x(this.enterkeyhint)}
              inputmode=${x(this.inputmode)}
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
    `}};A.styles=[X,Ra,Lc],A.dependencies={"sl-icon":K},c([De(".input__control")],A.prototype,"input",2),c([V()],A.prototype,"hasFocus",2),c([v()],A.prototype,"title",2),c([v({reflect:!0})],A.prototype,"type",2),c([v()],A.prototype,"name",2),c([v()],A.prototype,"value",2),c([Ia()],A.prototype,"defaultValue",2),c([v({reflect:!0})],A.prototype,"size",2),c([v({type:Boolean,reflect:!0})],A.prototype,"filled",2),c([v({type:Boolean,reflect:!0})],A.prototype,"pill",2),c([v()],A.prototype,"label",2),c([v({attribute:"help-text"})],A.prototype,"helpText",2),c([v({type:Boolean})],A.prototype,"clearable",2),c([v({type:Boolean,reflect:!0})],A.prototype,"disabled",2),c([v()],A.prototype,"placeholder",2),c([v({type:Boolean,reflect:!0})],A.prototype,"readonly",2),c([v({attribute:"password-toggle",type:Boolean})],A.prototype,"passwordToggle",2),c([v({attribute:"password-visible",type:Boolean})],A.prototype,"passwordVisible",2),c([v({attribute:"no-spin-buttons",type:Boolean})],A.prototype,"noSpinButtons",2),c([v({reflect:!0})],A.prototype,"form",2),c([v({type:Boolean,reflect:!0})],A.prototype,"required",2),c([v()],A.prototype,"pattern",2),c([v({type:Number})],A.prototype,"minlength",2),c([v({type:Number})],A.prototype,"maxlength",2),c([v()],A.prototype,"min",2),c([v()],A.prototype,"max",2),c([v()],A.prototype,"step",2),c([v()],A.prototype,"autocapitalize",2),c([v()],A.prototype,"autocorrect",2),c([v()],A.prototype,"autocomplete",2),c([v({type:Boolean})],A.prototype,"autofocus",2),c([v()],A.prototype,"enterkeyhint",2),c([v({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],A.prototype,"spellcheck",2),c([v()],A.prototype,"inputmode",2),c([J("disabled",{waitUntilFirstUpdate:!0})],A.prototype,"handleDisabledChange",1),c([J("step",{waitUntilFirstUpdate:!0})],A.prototype,"handleStepChange",1),c([J("value",{waitUntilFirstUpdate:!0})],A.prototype,"handleValueChange",1);var Uc=M`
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
`,Vc=M`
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
`,R=class extends H{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){const e=!!this.href,u=e?Au`a`:Au`button`;return Du`
      <${u}
        part="base"
        class=${le({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${x(e?void 0:this.disabled)}
        type=${x(e?void 0:"button")}
        href=${x(e?this.href:void 0)}
        target=${x(e?this.target:void 0)}
        download=${x(e?this.download:void 0)}
        rel=${x(e&&this.target?"noreferrer noopener":void 0)}
        role=${x(e?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        aria-label="${this.label}"
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <sl-icon
          class="icon-button__icon"
          name=${x(this.name)}
          library=${x(this.library)}
          src=${x(this.src)}
          aria-hidden="true"
        ></sl-icon>
      </${u}>
    `}};R.styles=[X,Vc],R.dependencies={"sl-icon":K},c([De(".icon-button")],R.prototype,"button",2),c([V()],R.prototype,"hasFocus",2),c([v()],R.prototype,"name",2),c([v()],R.prototype,"library",2),c([v()],R.prototype,"src",2),c([v()],R.prototype,"href",2),c([v()],R.prototype,"target",2),c([v()],R.prototype,"download",2),c([v()],R.prototype,"label",2),c([v({type:Boolean,reflect:!0})],R.prototype,"disabled",2);var de=class extends H{constructor(){super(...arguments),this.localize=new Cu(this),this.variant="neutral",this.size="medium",this.pill=!1,this.removable=!1}handleRemoveClick(){this.emit("sl-remove")}render(){return C`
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
    `}};de.styles=[X,Uc],de.dependencies={"sl-icon-button":R},c([v({reflect:!0})],de.prototype,"variant",2),c([v({reflect:!0})],de.prototype,"size",2),c([v({type:Boolean,reflect:!0})],de.prototype,"pill",2),c([v({type:Boolean})],de.prototype,"removable",2);var Hc=M`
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
`,w=class extends H{constructor(){super(...arguments),this.formControlController=new ft(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new bt(this,"help-text","label"),this.hasFocus=!1,this.title="",this.name="",this.value="",this.size="medium",this.filled=!1,this.label="",this.helpText="",this.placeholder="",this.rows=4,this.resize="vertical",this.disabled=!1,this.readonly=!1,this.form="",this.required=!1,this.spellcheck=!0,this.defaultValue=""}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.setTextareaHeight()),this.updateComplete.then(()=>{this.setTextareaHeight(),this.resizeObserver.observe(this.input)})}firstUpdated(){this.formControlController.updateValidity()}disconnectedCallback(){var e;super.disconnectedCallback(),this.input&&((e=this.resizeObserver)==null||e.unobserve(this.input))}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.setTextareaHeight(),this.emit("sl-change")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.emit("sl-input")}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}setTextareaHeight(){this.resize==="auto"?(this.sizeAdjuster.style.height=`${this.input.clientHeight}px`,this.input.style.height="auto",this.input.style.height=`${this.input.scrollHeight}px`):this.input.style.height=""}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleRowsChange(){this.setTextareaHeight()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity(),this.setTextareaHeight()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(e){if(e){typeof e.top=="number"&&(this.input.scrollTop=e.top),typeof e.left=="number"&&(this.input.scrollLeft=e.left);return}return{top:this.input.scrollTop,left:this.input.scrollTop}}setSelectionRange(e,u,t="none"){this.input.setSelectionRange(e,u,t)}setRangeText(e,u,t,i="preserve"){const n=u??this.input.selectionStart,s=t??this.input.selectionEnd;this.input.setRangeText(e,n,s,i),this.value!==this.input.value&&(this.value=this.input.value,this.setTextareaHeight())}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(e){this.input.setCustomValidity(e),this.formControlController.updateValidity()}render(){const e=this.hasSlotController.test("label"),u=this.hasSlotController.test("help-text"),t=this.label?!0:!!e,i=this.helpText?!0:!!u;return C`
      <div
        part="form-control"
        class=${le({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":t,"form-control--has-help-text":i})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${t?"false":"true"}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${le({textarea:!0,"textarea--small":this.size==="small","textarea--medium":this.size==="medium","textarea--large":this.size==="large","textarea--standard":!this.filled,"textarea--filled":this.filled,"textarea--disabled":this.disabled,"textarea--focused":this.hasFocus,"textarea--empty":!this.value,"textarea--resize-none":this.resize==="none","textarea--resize-vertical":this.resize==="vertical","textarea--resize-auto":this.resize==="auto"})}
          >
            <textarea
              part="textarea"
              id="input"
              class="textarea__control"
              title=${this.title}
              name=${x(this.name)}
              .value=${Y(this.value)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${x(this.placeholder)}
              rows=${x(this.rows)}
              minlength=${x(this.minlength)}
              maxlength=${x(this.maxlength)}
              autocapitalize=${x(this.autocapitalize)}
              autocorrect=${x(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${x(this.spellcheck)}
              enterkeyhint=${x(this.enterkeyhint)}
              inputmode=${x(this.inputmode)}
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
          aria-hidden=${i?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};w.styles=[X,Ra,Hc],c([De(".textarea__control")],w.prototype,"input",2),c([De(".textarea__size-adjuster")],w.prototype,"sizeAdjuster",2),c([V()],w.prototype,"hasFocus",2),c([v()],w.prototype,"title",2),c([v()],w.prototype,"name",2),c([v()],w.prototype,"value",2),c([v({reflect:!0})],w.prototype,"size",2),c([v({type:Boolean,reflect:!0})],w.prototype,"filled",2),c([v()],w.prototype,"label",2),c([v({attribute:"help-text"})],w.prototype,"helpText",2),c([v()],w.prototype,"placeholder",2),c([v({type:Number})],w.prototype,"rows",2),c([v()],w.prototype,"resize",2),c([v({type:Boolean,reflect:!0})],w.prototype,"disabled",2),c([v({type:Boolean,reflect:!0})],w.prototype,"readonly",2),c([v({reflect:!0})],w.prototype,"form",2),c([v({type:Boolean,reflect:!0})],w.prototype,"required",2),c([v({type:Number})],w.prototype,"minlength",2),c([v({type:Number})],w.prototype,"maxlength",2),c([v()],w.prototype,"autocapitalize",2),c([v()],w.prototype,"autocorrect",2),c([v()],w.prototype,"autocomplete",2),c([v({type:Boolean})],w.prototype,"autofocus",2),c([v()],w.prototype,"enterkeyhint",2),c([v({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],w.prototype,"spellcheck",2),c([v()],w.prototype,"inputmode",2),c([Ia()],w.prototype,"defaultValue",2),c([J("disabled",{waitUntilFirstUpdate:!0})],w.prototype,"handleDisabledChange",1),c([J("rows",{waitUntilFirstUpdate:!0})],w.prototype,"handleRowsChange",1),c([J("value",{waitUntilFirstUpdate:!0})],w.prototype,"handleValueChange",1);var Wc=M`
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
`;function wt(e){return C`<sl-tag slot="label" class="heading-tag" size="small" variant="neutral">${e}</sl-tag>`}var Kc=M`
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
`,qc=M`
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
`,Bu={"en-US":{notes:"Notes",template:"Note template",free:"Free notes",experiment:"Experiment report",researchQuestion:"Research question",hypothesis:"Hypothesis",setup:"Setup and procedure",observations:"Observations and measurements",evaluation:"Evaluation",source:"Source analysis",origin:"Origin",claim:"Main claim",evidence:"Evidence",context:"Context",comparison:"Comparison",criteria:"Comparison criteria",findingsA:"Findings for A",findingsB:"Findings for B",similarities:"Similarities and differences",conclusion:"Conclusion",media:"Analyze text or media",mainIdea:"Main idea",passage:"Key passage",explanation:"My explanation",openQuestion:"Open question",solution:"Document a solution",known:"Known and unknown",method:"Method",sketch:"Calculation or sketch",check:"Check the result",reflection:"Learning reflection",understood:"What I understood",unsure:"What I am unsure about",nextStep:"Next step",measurement:"Add measurement",handwriting:"Handwriting",heading:"Heading",prompt:"Prompt",columns:"Table columns (separate with |)",moveUp:"Move up",moveDown:"Move down",remove:"Remove",newSection:"New section",addSection:"Add section",save:"Save template",inputMode:"Input mode",type:"Type",pen:"Pen",undo:"Undo stroke",cancel:"Cancel",edit:"Edit template",session:"Notes are kept for this session only."},"en-GB":{notes:"Notes",template:"Note template",free:"Free notes",experiment:"Experiment report",researchQuestion:"Research question",hypothesis:"Hypothesis",setup:"Setup and procedure",observations:"Observations and measurements",evaluation:"Evaluation",source:"Source analysis",origin:"Origin",claim:"Main claim",evidence:"Evidence",context:"Context",comparison:"Comparison",criteria:"Comparison criteria",findingsA:"Findings for A",findingsB:"Findings for B",similarities:"Similarities and differences",conclusion:"Conclusion",media:"Analyse text or media",mainIdea:"Main idea",passage:"Key passage",explanation:"My explanation",openQuestion:"Open question",solution:"Document a solution",known:"Known and unknown",method:"Method",sketch:"Calculation or sketch",check:"Check the result",reflection:"Learning reflection",understood:"What I understood",unsure:"What I am unsure about",nextStep:"Next step",measurement:"Add measurement",handwriting:"Handwriting",heading:"Heading",prompt:"Prompt",columns:"Table columns (separate with |)",moveUp:"Move up",moveDown:"Move down",remove:"Remove",newSection:"New section",addSection:"Add section",save:"Save template",inputMode:"Input mode",type:"Type",pen:"Pen",undo:"Undo stroke",cancel:"Cancel",edit:"Edit template",session:"Notes are kept for this session only."},"en-CA":{notes:"Notes",template:"Note template",free:"Free notes",experiment:"Experiment report",researchQuestion:"Research question",hypothesis:"Hypothesis",setup:"Setup and procedure",observations:"Observations and measurements",evaluation:"Evaluation",source:"Source analysis",origin:"Origin",claim:"Main claim",evidence:"Evidence",context:"Context",comparison:"Comparison",criteria:"Comparison criteria",findingsA:"Findings for A",findingsB:"Findings for B",similarities:"Similarities and differences",conclusion:"Conclusion",media:"Analyse text or media",mainIdea:"Main idea",passage:"Key passage",explanation:"My explanation",openQuestion:"Open question",solution:"Document a solution",known:"Known and unknown",method:"Method",sketch:"Calculation or sketch",check:"Check the result",reflection:"Learning reflection",understood:"What I understood",unsure:"What I am unsure about",nextStep:"Next step",measurement:"Add measurement",handwriting:"Handwriting",heading:"Heading",prompt:"Prompt",columns:"Table columns (separate with |)",moveUp:"Move up",moveDown:"Move down",remove:"Remove",newSection:"New section",addSection:"Add section",save:"Save template",inputMode:"Input mode",type:"Type",pen:"Pen",undo:"Undo stroke",cancel:"Cancel",edit:"Edit template",session:"Notes are kept for this session only."},"en-AU":{notes:"Notes",template:"Note template",free:"Free notes",experiment:"Experiment report",researchQuestion:"Research question",hypothesis:"Hypothesis",setup:"Setup and procedure",observations:"Observations and measurements",evaluation:"Evaluation",source:"Source analysis",origin:"Origin",claim:"Main claim",evidence:"Evidence",context:"Context",comparison:"Comparison",criteria:"Comparison criteria",findingsA:"Findings for A",findingsB:"Findings for B",similarities:"Similarities and differences",conclusion:"Conclusion",media:"Analyse text or media",mainIdea:"Main idea",passage:"Key passage",explanation:"My explanation",openQuestion:"Open question",solution:"Document a solution",known:"Known and unknown",method:"Method",sketch:"Calculation or sketch",check:"Check the result",reflection:"Learning reflection",understood:"What I understood",unsure:"What I am unsure about",nextStep:"Next step",measurement:"Add measurement",handwriting:"Handwriting",heading:"Heading",prompt:"Prompt",columns:"Table columns (separate with |)",moveUp:"Move up",moveDown:"Move down",remove:"Remove",newSection:"New section",addSection:"Add section",save:"Save template",inputMode:"Input mode",type:"Type",pen:"Pen",undo:"Undo stroke",cancel:"Cancel",edit:"Edit template",session:"Notes are kept for this session only."},"en-IN":{notes:"Notes",template:"Note template",free:"Free notes",experiment:"Experiment report",researchQuestion:"Research question",hypothesis:"Hypothesis",setup:"Setup and procedure",observations:"Observations and measurements",evaluation:"Evaluation",source:"Source analysis",origin:"Origin",claim:"Main claim",evidence:"Evidence",context:"Context",comparison:"Comparison",criteria:"Comparison criteria",findingsA:"Findings for A",findingsB:"Findings for B",similarities:"Similarities and differences",conclusion:"Conclusion",media:"Analyse text or media",mainIdea:"Main idea",passage:"Key passage",explanation:"My explanation",openQuestion:"Open question",solution:"Document a solution",known:"Known and unknown",method:"Method",sketch:"Calculation or sketch",check:"Check the result",reflection:"Learning reflection",understood:"What I understood",unsure:"What I am unsure about",nextStep:"Next step",measurement:"Add measurement",handwriting:"Handwriting",heading:"Heading",prompt:"Prompt",columns:"Table columns (separate with |)",moveUp:"Move up",moveDown:"Move down",remove:"Remove",newSection:"New section",addSection:"Add section",save:"Save template",inputMode:"Input mode",type:"Type",pen:"Pen",undo:"Undo stroke",cancel:"Cancel",edit:"Edit template",session:"Notes are kept for this session only."},fr:{notes:"Notes",template:"Mod\xE8le de note",free:"Notes libres",experiment:"Compte rendu d\u2019exp\xE9rience",researchQuestion:"Question de recherche",hypothesis:"Hypoth\xE8se",setup:"Protocole et proc\xE9dure",observations:"Observations et mesures",evaluation:"\xC9valuation",source:"Analyse de source",origin:"Origine",claim:"Affirmation principale",evidence:"\xC9l\xE9ments probants",context:"Contexte",comparison:"Comparaison",criteria:"Crit\xE8res de comparaison",findingsA:"R\xE9sultats pour A",findingsB:"R\xE9sultats pour B",similarities:"Similarit\xE9s et diff\xE9rences",conclusion:"Conclusion",media:"Analyser un texte ou un m\xE9dia",mainIdea:"Id\xE9e principale",passage:"Passage cl\xE9",explanation:"Mon explication",openQuestion:"Question ouverte",solution:"Documenter une solution",known:"\xC9l\xE9ments connus et inconnus",method:"M\xE9thode",sketch:"Calcul ou croquis",check:"V\xE9rifier le r\xE9sultat",reflection:"R\xE9flexion sur l\u2019apprentissage",understood:"Ce que j\u2019ai compris",unsure:"Ce qui n\u2019est pas clair pour moi",nextStep:"\xC9tape suivante",measurement:"Ajouter une mesure",handwriting:"\xC9criture manuscrite",heading:"Titre",prompt:"Consigne",columns:"Colonnes du tableau (s\xE9par\xE9es par |)",moveUp:"Monter",moveDown:"Descendre",remove:"Supprimer",newSection:"Nouvelle section",addSection:"Ajouter une section",save:"Enregistrer le mod\xE8le",inputMode:"Mode de saisie",type:"Texte",pen:"Stylet",undo:"Annuler le trac\xE9",cancel:"Annuler",edit:"Modifier le mod\xE8le",session:"Les notes sont conserv\xE9es uniquement pour cette session."},es:{notes:"Notas",template:"Plantilla de nota",free:"Notas libres",experiment:"Informe de experimento",researchQuestion:"Pregunta de investigaci\xF3n",hypothesis:"Hip\xF3tesis",setup:"Preparaci\xF3n y procedimiento",observations:"Observaciones y mediciones",evaluation:"Evaluaci\xF3n",source:"An\xE1lisis de fuentes",origin:"Origen",claim:"Afirmaci\xF3n principal",evidence:"Pruebas",context:"Contexto",comparison:"Comparaci\xF3n",criteria:"Criterios de comparaci\xF3n",findingsA:"Resultados para A",findingsB:"Resultados para B",similarities:"Similitudes y diferencias",conclusion:"Conclusi\xF3n",media:"Analizar texto o contenido multimedia",mainIdea:"Idea principal",passage:"Pasaje clave",explanation:"Mi explicaci\xF3n",openQuestion:"Pregunta abierta",solution:"Documentar una soluci\xF3n",known:"Conocido y desconocido",method:"M\xE9todo",sketch:"C\xE1lculo o esquema",check:"Comprobar el resultado",reflection:"Reflexi\xF3n sobre el aprendizaje",understood:"Qu\xE9 he entendido",unsure:"Qu\xE9 no tengo claro",nextStep:"Siguiente paso",measurement:"A\xF1adir medici\xF3n",handwriting:"Escritura a mano",heading:"Encabezado",prompt:"Indicaci\xF3n",columns:"Columnas de la tabla (separadas por |)",moveUp:"Subir",moveDown:"Bajar",remove:"Eliminar",newSection:"Nueva secci\xF3n",addSection:"A\xF1adir secci\xF3n",save:"Guardar plantilla",inputMode:"Modo de entrada",type:"Escribir",pen:"L\xE1piz",undo:"Deshacer trazo",cancel:"Cancelar",edit:"Editar plantilla",session:"Las notas se conservan solo durante esta sesi\xF3n."},"de-DE":{notes:"Notizen",template:"Notizvorlage",free:"Freie Notizen",experiment:"Versuchsprotokoll",researchQuestion:"Forschungsfrage",hypothesis:"Hypothese",setup:"Aufbau und Durchf\xFChrung",observations:"Beobachtungen und Messungen",evaluation:"Auswertung",source:"Quellenanalyse",origin:"Ursprung",claim:"Kernaussage",evidence:"Belege",context:"Kontext",comparison:"Vergleich",criteria:"Vergleichskriterien",findingsA:"Ergebnisse zu A",findingsB:"Ergebnisse zu B",similarities:"Gemeinsamkeiten und Unterschiede",conclusion:"Fazit",media:"Text oder Medium analysieren",mainIdea:"Kernaussage",passage:"Schl\xFCsselpassage",explanation:"Meine Erkl\xE4rung",openQuestion:"Offene Frage",solution:"L\xF6sung dokumentieren",known:"Bekanntes und Unbekanntes",method:"Methode",sketch:"Berechnung oder Skizze",check:"Ergebnis \xFCberpr\xFCfen",reflection:"Lernreflexion",understood:"Was ich verstanden habe",unsure:"Was mir unklar ist",nextStep:"N\xE4chster Schritt",measurement:"Messung hinzuf\xFCgen",handwriting:"Handschrift",heading:"\xDCberschrift",prompt:"Aufgabe",columns:"Tabellenspalten (getrennt durch |)",moveUp:"Nach oben",moveDown:"Nach unten",remove:"Entfernen",newSection:"Neuer Abschnitt",addSection:"Abschnitt hinzuf\xFCgen",save:"Vorlage speichern",inputMode:"Eingabemodus",type:"Tippen",pen:"Stift",undo:"Strich r\xFCckg\xE4ngig machen",cancel:"Abbrechen",edit:"Vorlage bearbeiten",session:"Notizen werden nur f\xFCr diese Sitzung gespeichert."},"de-AT":{notes:"Notizen",template:"Notizvorlage",free:"Freie Notizen",experiment:"Versuchsprotokoll",researchQuestion:"Forschungsfrage",hypothesis:"Hypothese",setup:"Aufbau und Durchf\xFChrung",observations:"Beobachtungen und Messungen",evaluation:"Auswertung",source:"Quellenanalyse",origin:"Ursprung",claim:"Kernaussage",evidence:"Belege",context:"Kontext",comparison:"Vergleich",criteria:"Vergleichskriterien",findingsA:"Ergebnisse zu A",findingsB:"Ergebnisse zu B",similarities:"Gemeinsamkeiten und Unterschiede",conclusion:"Fazit",media:"Text oder Medium analysieren",mainIdea:"Kernaussage",passage:"Schl\xFCsselpassage",explanation:"Meine Erkl\xE4rung",openQuestion:"Offene Frage",solution:"L\xF6sung dokumentieren",known:"Bekanntes und Unbekanntes",method:"Methode",sketch:"Berechnung oder Skizze",check:"Ergebnis \xFCberpr\xFCfen",reflection:"Lernreflexion",understood:"Was ich verstanden habe",unsure:"Was mir unklar ist",nextStep:"N\xE4chster Schritt",measurement:"Messung hinzuf\xFCgen",handwriting:"Handschrift",heading:"\xDCberschrift",prompt:"Aufgabe",columns:"Tabellenspalten (getrennt durch |)",moveUp:"Nach oben",moveDown:"Nach unten",remove:"Entfernen",newSection:"Neuer Abschnitt",addSection:"Abschnitt hinzuf\xFCgen",save:"Vorlage speichern",inputMode:"Eingabemodus",type:"Tippen",pen:"Stift",undo:"Strich r\xFCckg\xE4ngig machen",cancel:"Abbrechen",edit:"Vorlage bearbeiten",session:"Notizen werden nur f\xFCr diese Sitzung gespeichert."},"de-CH":{notes:"Notizen",template:"Notizvorlage",free:"Freie Notizen",experiment:"Versuchsprotokoll",researchQuestion:"Forschungsfrage",hypothesis:"Hypothese",setup:"Aufbau und Durchf\xFChrung",observations:"Beobachtungen und Messungen",evaluation:"Auswertung",source:"Quellenanalyse",origin:"Ursprung",claim:"Kernaussage",evidence:"Belege",context:"Kontext",comparison:"Vergleich",criteria:"Vergleichskriterien",findingsA:"Ergebnisse zu A",findingsB:"Ergebnisse zu B",similarities:"Gemeinsamkeiten und Unterschiede",conclusion:"Fazit",media:"Text oder Medium analysieren",mainIdea:"Kernaussage",passage:"Schl\xFCsselpassage",explanation:"Meine Erkl\xE4rung",openQuestion:"Offene Frage",solution:"L\xF6sung dokumentieren",known:"Bekanntes und Unbekanntes",method:"Methode",sketch:"Berechnung oder Skizze",check:"Ergebnis \xFCberpr\xFCfen",reflection:"Lernreflexion",understood:"Was ich verstanden habe",unsure:"Was mir unklar ist",nextStep:"N\xE4chster Schritt",measurement:"Messung hinzuf\xFCgen",handwriting:"Handschrift",heading:"\xDCberschrift",prompt:"Aufgabe",columns:"Tabellenspalten (getrennt durch |)",moveUp:"Nach oben",moveDown:"Nach unten",remove:"Entfernen",newSection:"Neuer Abschnitt",addSection:"Abschnitt hinzuf\xFCgen",save:"Vorlage speichern",inputMode:"Eingabemodus",type:"Tippen",pen:"Stift",undo:"Strich r\xFCckg\xE4ngig machen",cancel:"Abbrechen",edit:"Vorlage bearbeiten",session:"Notizen werden nur f\xFCr diese Sitzung gespeichert."},"pt-PT":{notes:"Notas",template:"Modelo de nota",free:"Notas livres",experiment:"Relat\xF3rio de experi\xEAncia",researchQuestion:"Quest\xE3o de investiga\xE7\xE3o",hypothesis:"Hip\xF3tese",setup:"Montagem e procedimento",observations:"Observa\xE7\xF5es e medi\xE7\xF5es",evaluation:"Avalia\xE7\xE3o",source:"An\xE1lise de fontes",origin:"Origem",claim:"Afirma\xE7\xE3o principal",evidence:"Provas",context:"Contexto",comparison:"Compara\xE7\xE3o",criteria:"Crit\xE9rios de compara\xE7\xE3o",findingsA:"Resultados de A",findingsB:"Resultados de B",similarities:"Semelhan\xE7as e diferen\xE7as",conclusion:"Conclus\xE3o",media:"Analisar texto ou conte\xFAdo multim\xE9dia",mainIdea:"Ideia principal",passage:"Excerto-chave",explanation:"A minha explica\xE7\xE3o",openQuestion:"Quest\xE3o em aberto",solution:"Documentar uma solu\xE7\xE3o",known:"Conhecido e desconhecido",method:"M\xE9todo",sketch:"C\xE1lculo ou esbo\xE7o",check:"Verificar o resultado",reflection:"Reflex\xE3o sobre a aprendizagem",understood:"O que compreendi",unsure:"O que n\xE3o compreendi",nextStep:"Pr\xF3ximo passo",measurement:"Adicionar medi\xE7\xE3o",handwriting:"Escrita manual",heading:"T\xEDtulo",prompt:"Instru\xE7\xE3o",columns:"Colunas da tabela (separadas por |)",moveUp:"Mover para cima",moveDown:"Mover para baixo",remove:"Remover",newSection:"Nova sec\xE7\xE3o",addSection:"Adicionar sec\xE7\xE3o",save:"Guardar modelo",inputMode:"Modo de introdu\xE7\xE3o",type:"Escrever",pen:"Caneta",undo:"Anular tra\xE7o",cancel:"Cancelar",edit:"Editar modelo",session:"As notas s\xE3o guardadas apenas durante esta sess\xE3o."},"pt-BR":{notes:"Anota\xE7\xF5es",template:"Modelo de anota\xE7\xE3o",free:"Anota\xE7\xF5es livres",experiment:"Relat\xF3rio de experimento",researchQuestion:"Quest\xE3o de pesquisa",hypothesis:"Hip\xF3tese",setup:"Montagem e procedimento",observations:"Observa\xE7\xF5es e medi\xE7\xF5es",evaluation:"Avalia\xE7\xE3o",source:"An\xE1lise de fontes",origin:"Origem",claim:"Afirma\xE7\xE3o principal",evidence:"Evid\xEAncias",context:"Contexto",comparison:"Compara\xE7\xE3o",criteria:"Crit\xE9rios de compara\xE7\xE3o",findingsA:"Resultados de A",findingsB:"Resultados de B",similarities:"Semelhan\xE7as e diferen\xE7as",conclusion:"Conclus\xE3o",media:"Analisar texto ou m\xEDdia",mainIdea:"Ideia principal",passage:"Trecho-chave",explanation:"Minha explica\xE7\xE3o",openQuestion:"Quest\xE3o em aberto",solution:"Documentar uma solu\xE7\xE3o",known:"Conhecido e desconhecido",method:"M\xE9todo",sketch:"C\xE1lculo ou esbo\xE7o",check:"Conferir o resultado",reflection:"Reflex\xE3o de aprendizagem",understood:"O que entendi",unsure:"O que n\xE3o entendi",nextStep:"Pr\xF3xima etapa",measurement:"Adicionar medi\xE7\xE3o",handwriting:"Escrita \xE0 m\xE3o",heading:"T\xEDtulo",prompt:"Instru\xE7\xE3o",columns:"Colunas da tabela (separadas por |)",moveUp:"Mover para cima",moveDown:"Mover para baixo",remove:"Remover",newSection:"Nova se\xE7\xE3o",addSection:"Adicionar se\xE7\xE3o",save:"Salvar modelo",inputMode:"Modo de entrada",type:"Digitar",pen:"Caneta",undo:"Desfazer tra\xE7o",cancel:"Cancelar",edit:"Editar modelo",session:"As anota\xE7\xF5es s\xE3o mantidas somente durante esta sess\xE3o."},ru:{notes:"\u0417\u0430\u043C\u0435\u0442\u043A\u0438",template:"\u0428\u0430\u0431\u043B\u043E\u043D \u0437\u0430\u043C\u0435\u0442\u043A\u0438",free:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438",experiment:"\u041E\u0442\u0447\u0451\u0442 \u043E\u0431 \u044D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\u0435",researchQuestion:"\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u0432\u043E\u043F\u0440\u043E\u0441",hypothesis:"\u0413\u0438\u043F\u043E\u0442\u0435\u0437\u0430",setup:"\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u0430",observations:"\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F \u0438 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F",evaluation:"\u041E\u0446\u0435\u043D\u043A\u0430",source:"\u0410\u043D\u0430\u043B\u0438\u0437 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430",origin:"\u041F\u0440\u043E\u0438\u0441\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0435",claim:"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0442\u0435\u0437\u0438\u0441",evidence:"\u0414\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430",context:"\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442",comparison:"\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435",criteria:"\u041A\u0440\u0438\u0442\u0435\u0440\u0438\u0438 \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F",findingsA:"\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0434\u043B\u044F A",findingsB:"\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0434\u043B\u044F B",similarities:"\u0421\u0445\u043E\u0434\u0441\u0442\u0432\u0430 \u0438 \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u044F",conclusion:"\u0412\u044B\u0432\u043E\u0434",media:"\u0410\u043D\u0430\u043B\u0438\u0437 \u0442\u0435\u043A\u0441\u0442\u0430 \u0438\u043B\u0438 \u043C\u0435\u0434\u0438\u0430",mainIdea:"\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043C\u044B\u0441\u043B\u044C",passage:"\u041A\u043B\u044E\u0447\u0435\u0432\u043E\u0439 \u043E\u0442\u0440\u044B\u0432\u043E\u043A",explanation:"\u041C\u043E\u0451 \u043E\u0431\u044A\u044F\u0441\u043D\u0435\u043D\u0438\u0435",openQuestion:"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0432\u043E\u043F\u0440\u043E\u0441",solution:"\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0440\u0435\u0448\u0435\u043D\u0438\u0435",known:"\u0418\u0437\u0432\u0435\u0441\u0442\u043D\u043E\u0435 \u0438 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E\u0435",method:"\u041C\u0435\u0442\u043E\u0434",sketch:"\u0412\u044B\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u044D\u0441\u043A\u0438\u0437",check:"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442",reflection:"\u0420\u0435\u0444\u043B\u0435\u043A\u0441\u0438\u044F \u043E\u0431 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0438",understood:"\u0427\u0442\u043E \u044F \u043F\u043E\u043D\u044F\u043B(\u0430)",unsure:"\u0427\u0442\u043E \u043C\u043D\u0435 \u043D\u0435\u043F\u043E\u043D\u044F\u0442\u043D\u043E",nextStep:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0448\u0430\u0433",measurement:"\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u0435",handwriting:"\u0420\u0443\u043A\u043E\u043F\u0438\u0441\u043D\u044B\u0439 \u0432\u0432\u043E\u0434",heading:"\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",prompt:"\u0417\u0430\u0434\u0430\u043D\u0438\u0435",columns:"\u0421\u0442\u043E\u043B\u0431\u0446\u044B \u0442\u0430\u0431\u043B\u0438\u0446\u044B (\u0440\u0430\u0437\u0434\u0435\u043B\u044F\u0439\u0442\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u043C |)",moveUp:"\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u0432\u0432\u0435\u0440\u0445",moveDown:"\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u0432\u043D\u0438\u0437",remove:"\u0423\u0434\u0430\u043B\u0438\u0442\u044C",newSection:"\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u0437\u0434\u0435\u043B",addSection:"\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0434\u0435\u043B",save:"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D",inputMode:"\u0420\u0435\u0436\u0438\u043C \u0432\u0432\u043E\u0434\u0430",type:"\u0422\u0435\u043A\u0441\u0442",pen:"\u041F\u0435\u0440\u043E",undo:"\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0448\u0442\u0440\u0438\u0445",cancel:"\u041E\u0442\u043C\u0435\u043D\u0430",edit:"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D",session:"\u0417\u0430\u043C\u0435\u0442\u043A\u0438 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 \u044D\u0442\u043E\u0433\u043E \u0441\u0435\u0430\u043D\u0441\u0430."},it:{notes:"Appunti",template:"Modello di appunto",free:"Appunti liberi",experiment:"Relazione di esperimento",researchQuestion:"Domanda di ricerca",hypothesis:"Ipotesi",setup:"Impostazione e procedura",observations:"Osservazioni e misurazioni",evaluation:"Valutazione",source:"Analisi delle fonti",origin:"Origine",claim:"Tesi principale",evidence:"Prove",context:"Contesto",comparison:"Confronto",criteria:"Criteri di confronto",findingsA:"Risultati per A",findingsB:"Risultati per B",similarities:"Somiglianze e differenze",conclusion:"Conclusione",media:"Analizza testo o contenuto multimediale",mainIdea:"Idea principale",passage:"Passaggio chiave",explanation:"La mia spiegazione",openQuestion:"Questione aperta",solution:"Documenta una soluzione",known:"Dati noti e incognite",method:"Metodo",sketch:"Calcolo o schizzo",check:"Verifica il risultato",reflection:"Riflessione sull\u2019apprendimento",understood:"Cosa ho capito",unsure:"Cosa non mi \xE8 chiaro",nextStep:"Prossimo passaggio",measurement:"Aggiungi misurazione",handwriting:"Scrittura a mano",heading:"Intestazione",prompt:"Consegna",columns:"Colonne della tabella (separate da |)",moveUp:"Sposta su",moveDown:"Sposta gi\xF9",remove:"Rimuovi",newSection:"Nuova sezione",addSection:"Aggiungi sezione",save:"Salva modello",inputMode:"Modalit\xE0 di inserimento",type:"Testo",pen:"Penna",undo:"Annulla tratto",cancel:"Annulla",edit:"Modifica modello",session:"Gli appunti vengono conservati solo per questa sessione."},pl:{notes:"Notatki",template:"Szablon notatki",free:"Wolne notatki",experiment:"Sprawozdanie z eksperymentu",researchQuestion:"Pytanie badawcze",hypothesis:"Hipoteza",setup:"Przygotowanie i procedura",observations:"Obserwacje i pomiary",evaluation:"Ocena",source:"Analiza \u017Ar\xF3d\u0142a",origin:"Pochodzenie",claim:"G\u0142\xF3wna teza",evidence:"Dowody",context:"Kontekst",comparison:"Por\xF3wnanie",criteria:"Kryteria por\xF3wnania",findingsA:"Wyniki dla A",findingsB:"Wyniki dla B",similarities:"Podobie\u0144stwa i r\xF3\u017Cnice",conclusion:"Wniosek",media:"Analizuj tekst lub multimedia",mainIdea:"G\u0142\xF3wna my\u015Bl",passage:"Kluczowy fragment",explanation:"Moje wyja\u015Bnienie",openQuestion:"Pytanie otwarte",solution:"Udokumentuj rozwi\u0105zanie",known:"Znane i nieznane",method:"Metoda",sketch:"Obliczenie lub szkic",check:"Sprawd\u017A wynik",reflection:"Refleksja nad nauk\u0105",understood:"Co rozumiem",unsure:"Czego nie jestem pewien/pewna",nextStep:"Nast\u0119pny krok",measurement:"Dodaj pomiar",handwriting:"Pismo odr\u0119czne",heading:"Nag\u0142\xF3wek",prompt:"Polecenie",columns:"Kolumny tabeli (oddzielone znakiem |)",moveUp:"Przesu\u0144 w g\xF3r\u0119",moveDown:"Przesu\u0144 w d\xF3\u0142",remove:"Usu\u0144",newSection:"Nowa sekcja",addSection:"Dodaj sekcj\u0119",save:"Zapisz szablon",inputMode:"Tryb wprowadzania",type:"Tekst",pen:"Pi\xF3ro",undo:"Cofnij kresk\u0119",cancel:"Anuluj",edit:"Edytuj szablon",session:"Notatki s\u0105 przechowywane tylko na czas tej sesji."},"zh-Hans":{notes:"\u7B14\u8BB0",template:"\u7B14\u8BB0\u6A21\u677F",free:"\u81EA\u7531\u7B14\u8BB0",experiment:"\u5B9E\u9A8C\u62A5\u544A",researchQuestion:"\u7814\u7A76\u95EE\u9898",hypothesis:"\u5047\u8BBE",setup:"\u8BBE\u7F6E\u4E0E\u6B65\u9AA4",observations:"\u89C2\u5BDF\u4E0E\u6D4B\u91CF",evaluation:"\u8BC4\u4F30",source:"\u8D44\u6599\u6765\u6E90\u5206\u6790",origin:"\u6765\u6E90",claim:"\u4E3B\u8981\u8BBA\u70B9",evidence:"\u8BC1\u636E",context:"\u80CC\u666F",comparison:"\u6BD4\u8F83",criteria:"\u6BD4\u8F83\u6807\u51C6",findingsA:"A \u7684\u53D1\u73B0",findingsB:"B \u7684\u53D1\u73B0",similarities:"\u5F02\u540C",conclusion:"\u7ED3\u8BBA",media:"\u5206\u6790\u6587\u672C\u6216\u5A92\u4F53",mainIdea:"\u4E3B\u65E8",passage:"\u5173\u952E\u6BB5\u843D",explanation:"\u6211\u7684\u89E3\u91CA",openQuestion:"\u5F00\u653E\u5F0F\u95EE\u9898",solution:"\u8BB0\u5F55\u89E3\u6CD5",known:"\u5DF2\u77E5\u4E0E\u672A\u77E5",method:"\u65B9\u6CD5",sketch:"\u8BA1\u7B97\u6216\u8349\u56FE",check:"\u68C0\u67E5\u7ED3\u679C",reflection:"\u5B66\u4E60\u53CD\u601D",understood:"\u6211\u7406\u89E3\u7684\u5185\u5BB9",unsure:"\u6211\u4E0D\u786E\u5B9A\u7684\u5185\u5BB9",nextStep:"\u4E0B\u4E00\u6B65",measurement:"\u6DFB\u52A0\u6D4B\u91CF",handwriting:"\u624B\u5199",heading:"\u6807\u9898",prompt:"\u63D0\u793A",columns:"\u8868\u683C\u5217\uFF08\u7528 | \u5206\u9694\uFF09",moveUp:"\u4E0A\u79FB",moveDown:"\u4E0B\u79FB",remove:"\u79FB\u9664",newSection:"\u65B0\u5EFA\u7AE0\u8282",addSection:"\u6DFB\u52A0\u7AE0\u8282",save:"\u4FDD\u5B58\u6A21\u677F",inputMode:"\u8F93\u5165\u6A21\u5F0F",type:"\u6253\u5B57",pen:"\u7B14",undo:"\u64A4\u9500\u7B14\u753B",cancel:"\u53D6\u6D88",edit:"\u7F16\u8F91\u6A21\u677F",session:"\u7B14\u8BB0\u4EC5\u5728\u672C\u6B21\u4F1A\u8BDD\u4E2D\u4FDD\u7559\u3002"},"zh-Hant":{notes:"\u7B46\u8A18",template:"\u7B46\u8A18\u7BC4\u672C",free:"\u81EA\u7531\u7B46\u8A18",experiment:"\u5BE6\u9A57\u5831\u544A",researchQuestion:"\u7814\u7A76\u554F\u984C",hypothesis:"\u5047\u8A2D",setup:"\u8A2D\u7F6E\u8207\u6B65\u9A5F",observations:"\u89C0\u5BDF\u8207\u6E2C\u91CF",evaluation:"\u8A55\u4F30",source:"\u8CC7\u6599\u4F86\u6E90\u5206\u6790",origin:"\u4F86\u6E90",claim:"\u4E3B\u8981\u8AD6\u9EDE",evidence:"\u8B49\u64DA",context:"\u80CC\u666F",comparison:"\u6BD4\u8F03",criteria:"\u6BD4\u8F03\u6A19\u6E96",findingsA:"A \u7684\u767C\u73FE",findingsB:"B \u7684\u767C\u73FE",similarities:"\u7570\u540C",conclusion:"\u7D50\u8AD6",media:"\u5206\u6790\u6587\u5B57\u6216\u5A92\u9AD4",mainIdea:"\u4E3B\u65E8",passage:"\u95DC\u9375\u6BB5\u843D",explanation:"\u6211\u7684\u89E3\u91CB",openQuestion:"\u958B\u653E\u5F0F\u554F\u984C",solution:"\u8A18\u9304\u89E3\u6CD5",known:"\u5DF2\u77E5\u8207\u672A\u77E5",method:"\u65B9\u6CD5",sketch:"\u8A08\u7B97\u6216\u8349\u5716",check:"\u6AA2\u67E5\u7D50\u679C",reflection:"\u5B78\u7FD2\u53CD\u601D",understood:"\u6211\u7406\u89E3\u7684\u5167\u5BB9",unsure:"\u6211\u4E0D\u78BA\u5B9A\u7684\u5167\u5BB9",nextStep:"\u4E0B\u4E00\u6B65",measurement:"\u65B0\u589E\u6E2C\u91CF",handwriting:"\u624B\u5BEB",heading:"\u6A19\u984C",prompt:"\u63D0\u793A",columns:"\u8868\u683C\u6B04\uFF08\u4EE5 | \u5206\u9694\uFF09",moveUp:"\u4E0A\u79FB",moveDown:"\u4E0B\u79FB",remove:"\u79FB\u9664",newSection:"\u65B0\u589E\u7AE0\u7BC0",addSection:"\u65B0\u589E\u7AE0\u7BC0",save:"\u5132\u5B58\u7BC4\u672C",inputMode:"\u8F38\u5165\u6A21\u5F0F",type:"\u6253\u5B57",pen:"\u7B46",undo:"\u5FA9\u539F\u7B46\u756B",cancel:"\u53D6\u6D88",edit:"\u7DE8\u8F2F\u7BC4\u672C",session:"\u7B46\u8A18\u50C5\u5728\u672C\u6B21\u5DE5\u4F5C\u968E\u6BB5\u4E2D\u4FDD\u7559\u3002"},hi:{notes:"\u0928\u094B\u091F\u094D\u0938",template:"\u0928\u094B\u091F \u091F\u0947\u092E\u094D\u092A\u0932\u0947\u091F",free:"\u092E\u0941\u0915\u094D\u0924 \u0928\u094B\u091F\u094D\u0938",experiment:"\u092A\u094D\u0930\u092F\u094B\u0917 \u0930\u093F\u092A\u094B\u0930\u094D\u091F",researchQuestion:"\u0936\u094B\u0927 \u092A\u094D\u0930\u0936\u094D\u0928",hypothesis:"\u092A\u0930\u093F\u0915\u0932\u094D\u092A\u0928\u093E",setup:"\u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E \u0914\u0930 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E",observations:"\u0905\u0935\u0932\u094B\u0915\u0928 \u0914\u0930 \u092E\u093E\u092A",evaluation:"\u092E\u0942\u0932\u094D\u092F\u093E\u0902\u0915\u0928",source:"\u0938\u094D\u0930\u094B\u0924 \u0935\u093F\u0936\u094D\u0932\u0947\u0937\u0923",origin:"\u0909\u0924\u094D\u092A\u0924\u094D\u0924\u093F",claim:"\u092E\u0941\u0916\u094D\u092F \u0926\u093E\u0935\u093E",evidence:"\u0938\u093E\u0915\u094D\u0937\u094D\u092F",context:"\u0938\u0902\u0926\u0930\u094D\u092D",comparison:"\u0924\u0941\u0932\u0928\u093E",criteria:"\u0924\u0941\u0932\u0928\u093E \u0915\u0947 \u092E\u093E\u0928\u0926\u0902\u0921",findingsA:"A \u0915\u0947 \u0928\u093F\u0937\u094D\u0915\u0930\u094D\u0937",findingsB:"B \u0915\u0947 \u0928\u093F\u0937\u094D\u0915\u0930\u094D\u0937",similarities:"\u0938\u092E\u093E\u0928\u0924\u093E\u090F\u0901 \u0914\u0930 \u0905\u0902\u0924\u0930",conclusion:"\u0928\u093F\u0937\u094D\u0915\u0930\u094D\u0937",media:"\u092A\u093E\u0920 \u092F\u093E \u092E\u0940\u0921\u093F\u092F\u093E \u0915\u093E \u0935\u093F\u0936\u094D\u0932\u0947\u0937\u0923 \u0915\u0930\u0947\u0902",mainIdea:"\u092E\u0941\u0916\u094D\u092F \u0935\u093F\u091A\u093E\u0930",passage:"\u092E\u0939\u0924\u094D\u0935\u092A\u0942\u0930\u094D\u0923 \u0905\u0902\u0936",explanation:"\u092E\u0947\u0930\u0940 \u0935\u094D\u092F\u093E\u0916\u094D\u092F\u093E",openQuestion:"\u0916\u0941\u0932\u093E \u092A\u094D\u0930\u0936\u094D\u0928",solution:"\u0938\u092E\u093E\u0927\u093E\u0928 \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902",known:"\u091C\u094D\u091E\u093E\u0924 \u0914\u0930 \u0905\u091C\u094D\u091E\u093E\u0924",method:"\u0935\u093F\u0927\u093F",sketch:"\u0917\u0923\u0928\u093E \u092F\u093E \u0930\u0947\u0916\u093E\u091A\u093F\u0924\u094D\u0930",check:"\u092A\u0930\u093F\u0923\u093E\u092E \u091C\u093E\u0901\u091A\u0947\u0902",reflection:"\u0938\u0940\u0916\u0928\u0947 \u092A\u0930 \u091A\u093F\u0902\u0924\u0928",understood:"\u092E\u0948\u0902\u0928\u0947 \u0915\u094D\u092F\u093E \u0938\u092E\u091D\u093E",unsure:"\u091C\u093F\u0938 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902 \u092E\u0948\u0902 \u0905\u0928\u093F\u0936\u094D\u091A\u093F\u0924 \u0939\u0942\u0901",nextStep:"\u0905\u0917\u0932\u093E \u0915\u0926\u092E",measurement:"\u092E\u093E\u092A \u091C\u094B\u0921\u093C\u0947\u0902",handwriting:"\u0939\u0938\u094D\u0924\u0932\u0947\u0916\u0928",heading:"\u0936\u0940\u0930\u094D\u0937\u0915",prompt:"\u092A\u094D\u0930\u0949\u092E\u094D\u092A\u094D\u091F",columns:"\u0924\u093E\u0932\u093F\u0915\u093E \u0915\u0947 \u0915\u0949\u0932\u092E (| \u0938\u0947 \u0905\u0932\u0917 \u0915\u0930\u0947\u0902)",moveUp:"\u090A\u092A\u0930 \u0932\u0947 \u091C\u093E\u090F\u0901",moveDown:"\u0928\u0940\u091A\u0947 \u0932\u0947 \u091C\u093E\u090F\u0901",remove:"\u0939\u091F\u093E\u090F\u0901",newSection:"\u0928\u092F\u093E \u0905\u0928\u0941\u092D\u093E\u0917",addSection:"\u0905\u0928\u0941\u092D\u093E\u0917 \u091C\u094B\u0921\u093C\u0947\u0902",save:"\u091F\u0947\u092E\u094D\u092A\u0932\u0947\u091F \u0938\u0939\u0947\u091C\u0947\u0902",inputMode:"\u0907\u0928\u092A\u0941\u091F \u092E\u094B\u0921",type:"\u091F\u093E\u0907\u092A \u0915\u0930\u0947\u0902",pen:"\u092A\u0947\u0928",undo:"\u0938\u094D\u091F\u094D\u0930\u094B\u0915 \u092A\u0942\u0930\u094D\u0935\u0935\u0924 \u0915\u0930\u0947\u0902",cancel:"\u0930\u0926\u094D\u0926 \u0915\u0930\u0947\u0902",edit:"\u091F\u0947\u092E\u094D\u092A\u0932\u0947\u091F \u0938\u0902\u092A\u093E\u0926\u093F\u0924 \u0915\u0930\u0947\u0902",session:"\u0928\u094B\u091F\u094D\u0938 \u0915\u0947\u0935\u0932 \u0907\u0938 \u0938\u0924\u094D\u0930 \u0915\u0947 \u0932\u093F\u090F \u0930\u0916\u0947 \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964"},ar:{notes:"\u0645\u0644\u0627\u062D\u0638\u0627\u062A",template:"\u0642\u0627\u0644\u0628 \u0645\u0644\u0627\u062D\u0638\u0627\u062A",free:"\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u062D\u0631\u0629",experiment:"\u062A\u0642\u0631\u064A\u0631 \u062A\u062C\u0631\u0628\u0629",researchQuestion:"\u0633\u0624\u0627\u0644 \u0628\u062D\u062B",hypothesis:"\u0641\u0631\u0636\u064A\u0629",setup:"\u0627\u0644\u0625\u0639\u062F\u0627\u062F \u0648\u0627\u0644\u0625\u062C\u0631\u0627\u0621",observations:"\u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0648\u0627\u0644\u0642\u064A\u0627\u0633\u0627\u062A",evaluation:"\u0627\u0644\u062A\u0642\u064A\u064A\u0645",source:"\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0645\u0635\u062F\u0631",origin:"\u0627\u0644\u0623\u0635\u0644",claim:"\u0627\u0644\u0627\u062F\u0639\u0627\u0621 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",evidence:"\u0627\u0644\u0623\u062F\u0644\u0629",context:"\u0627\u0644\u0633\u064A\u0627\u0642",comparison:"\u0645\u0642\u0627\u0631\u0646\u0629",criteria:"\u0645\u0639\u0627\u064A\u064A\u0631 \u0627\u0644\u0645\u0642\u0627\u0631\u0646\u0629",findingsA:"\u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u062E\u0627\u0635\u0629 \u0628\u0640 A",findingsB:"\u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u062E\u0627\u0635\u0629 \u0628\u0640 B",similarities:"\u0623\u0648\u062C\u0647 \u0627\u0644\u062A\u0634\u0627\u0628\u0647 \u0648\u0627\u0644\u0627\u062E\u062A\u0644\u0627\u0641",conclusion:"\u0627\u0644\u062E\u0644\u0627\u0635\u0629",media:"\u062A\u062D\u0644\u064A\u0644 \u0646\u0635 \u0623\u0648 \u0648\u0633\u0627\u0626\u0637",mainIdea:"\u0627\u0644\u0641\u0643\u0631\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",passage:"\u0645\u0642\u0637\u0639 \u0623\u0633\u0627\u0633\u064A",explanation:"\u062A\u0641\u0633\u064A\u0631\u064A",openQuestion:"\u0633\u0624\u0627\u0644 \u0645\u0641\u062A\u0648\u062D",solution:"\u062A\u0648\u062B\u064A\u0642 \u062D\u0644",known:"\u0627\u0644\u0645\u0639\u0631\u0648\u0641 \u0648\u0627\u0644\u0645\u062C\u0647\u0648\u0644",method:"\u0627\u0644\u0637\u0631\u064A\u0642\u0629",sketch:"\u062D\u0633\u0627\u0628 \u0623\u0648 \u0631\u0633\u0645 \u062A\u062E\u0637\u064A\u0637\u064A",check:"\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0646\u062A\u064A\u062C\u0629",reflection:"\u062A\u0623\u0645\u0644 \u0641\u064A \u0627\u0644\u062A\u0639\u0644\u0645",understood:"\u0645\u0627 \u0641\u0647\u0645\u062A\u0647",unsure:"\u0645\u0627 \u0644\u0633\u062A \u0645\u062A\u0623\u0643\u062F\u064B\u0627 \u0645\u0646\u0647",nextStep:"\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",measurement:"\u0625\u0636\u0627\u0641\u0629 \u0642\u064A\u0627\u0633",handwriting:"\u0643\u062A\u0627\u0628\u0629 \u0628\u062E\u0637 \u0627\u0644\u064A\u062F",heading:"\u0639\u0646\u0648\u0627\u0646",prompt:"\u0645\u0648\u062C\u0651\u0647",columns:"\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u062C\u062F\u0648\u0644 (\u0627\u0641\u0635\u0644 \u0628\u064A\u0646\u0647\u0627 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 |)",moveUp:"\u062A\u062D\u0631\u064A\u0643 \u0644\u0623\u0639\u0644\u0649",moveDown:"\u062A\u062D\u0631\u064A\u0643 \u0644\u0623\u0633\u0641\u0644",remove:"\u0625\u0632\u0627\u0644\u0629",newSection:"\u0642\u0633\u0645 \u062C\u062F\u064A\u062F",addSection:"\u0625\u0636\u0627\u0641\u0629 \u0642\u0633\u0645",save:"\u062D\u0641\u0638 \u0627\u0644\u0642\u0627\u0644\u0628",inputMode:"\u0648\u0636\u0639 \u0627\u0644\u0625\u062F\u062E\u0627\u0644",type:"\u0643\u062A\u0627\u0628\u0629",pen:"\u0642\u0644\u0645",undo:"\u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0627\u0644\u062D\u0631\u0643\u0629",cancel:"\u0625\u0644\u063A\u0627\u0621",edit:"\u062A\u062D\u0631\u064A\u0631 \u0627\u0644\u0642\u0627\u0644\u0628",session:"\u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0644\u0647\u0630\u0647 \u0627\u0644\u062C\u0644\u0633\u0629 \u0641\u0642\u0637."},bn:{notes:"\u09A8\u09CB\u099F",template:"\u09A8\u09CB\u099F\u09C7\u09B0 \u099F\u09C7\u09AE\u09AA\u09CD\u09B2\u09C7\u099F",free:"\u09AE\u09C1\u0995\u09CD\u09A4 \u09A8\u09CB\u099F",experiment:"\u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u09AC\u09C7\u09A6\u09A8",researchQuestion:"\u0997\u09AC\u09C7\u09B7\u09A3\u09BE \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8",hypothesis:"\u0985\u09A8\u09C1\u09AE\u09BE\u09A8",setup:"\u09B8\u09C7\u099F\u0986\u09AA \u0993 \u09AA\u09A6\u09CD\u09A7\u09A4\u09BF",observations:"\u09AA\u09B0\u09CD\u09AF\u09AC\u09C7\u0995\u09CD\u09B7\u09A3 \u0993 \u09AA\u09B0\u09BF\u09AE\u09BE\u09AA",evaluation:"\u09AE\u09C2\u09B2\u09CD\u09AF\u09BE\u09AF\u09BC\u09A8",source:"\u0989\u09CE\u09B8 \u09AC\u09BF\u09B6\u09CD\u09B2\u09C7\u09B7\u09A3",origin:"\u0989\u09CE\u09B8",claim:"\u09AE\u09C2\u09B2 \u09A6\u09BE\u09AC\u09BF",evidence:"\u09AA\u09CD\u09B0\u09AE\u09BE\u09A3",context:"\u09AA\u09CD\u09B0\u09C7\u0995\u09CD\u09B7\u09BE\u09AA\u099F",comparison:"\u09A4\u09C1\u09B2\u09A8\u09BE",criteria:"\u09A4\u09C1\u09B2\u09A8\u09BE\u09B0 \u09AE\u09BE\u09A8\u09A6\u09A3\u09CD\u09A1",findingsA:"A-\u098F\u09B0 \u09AB\u09B2\u09BE\u09AB\u09B2",findingsB:"B-\u098F\u09B0 \u09AB\u09B2\u09BE\u09AB\u09B2",similarities:"\u09AE\u09BF\u09B2 \u0993 \u0985\u09AE\u09BF\u09B2",conclusion:"\u0989\u09AA\u09B8\u0982\u09B9\u09BE\u09B0",media:"\u09AA\u09BE\u09A0\u09CD\u09AF \u09AC\u09BE \u09AE\u09BF\u09A1\u09BF\u09AF\u09BC\u09BE \u09AC\u09BF\u09B6\u09CD\u09B2\u09C7\u09B7\u09A3",mainIdea:"\u09AE\u09C2\u09B2 \u09AD\u09BE\u09AC\u09A8\u09BE",passage:"\u0997\u09C1\u09B0\u09C1\u09A4\u09CD\u09AC\u09AA\u09C2\u09B0\u09CD\u09A3 \u0985\u0982\u09B6",explanation:"\u0986\u09AE\u09BE\u09B0 \u09AC\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE",openQuestion:"\u0989\u09A8\u09CD\u09AE\u09C1\u0995\u09CD\u09A4 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8",solution:"\u09B8\u09AE\u09BE\u09A7\u09BE\u09A8 \u09A8\u09A5\u09BF\u09AD\u09C1\u0995\u09CD\u09A4 \u0995\u09B0\u09C1\u09A8",known:"\u099C\u09CD\u099E\u09BE\u09A4 \u0993 \u0985\u099C\u09CD\u099E\u09BE\u09A4",method:"\u09AA\u09A6\u09CD\u09A7\u09A4\u09BF",sketch:"\u09B9\u09BF\u09B8\u09BE\u09AC \u09AC\u09BE \u09B8\u09CD\u0995\u09C7\u099A",check:"\u09AB\u09B2\u09BE\u09AB\u09B2 \u09AF\u09BE\u099A\u09BE\u0987 \u0995\u09B0\u09C1\u09A8",reflection:"\u09B6\u09C7\u0996\u09BE\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u09AB\u09B2\u09A8",understood:"\u0986\u09AE\u09BF \u09AF\u09BE \u09AC\u09C1\u099D\u09C7\u099B\u09BF",unsure:"\u09AF\u09C7 \u09AC\u09BF\u09B7\u09AF\u09BC\u09C7 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u09A8\u0987",nextStep:"\u09AA\u09B0\u09AC\u09B0\u09CD\u09A4\u09C0 \u09A7\u09BE\u09AA",measurement:"\u09AA\u09B0\u09BF\u09AE\u09BE\u09AA \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8",handwriting:"\u09B9\u09BE\u09A4\u09C7\u09B0 \u09B2\u09C7\u0996\u09BE",heading:"\u09B6\u09BF\u09B0\u09CB\u09A8\u09BE\u09AE",prompt:"\u09AA\u09CD\u09B0\u09AE\u09CD\u09AA\u099F",columns:"\u09B8\u09BE\u09B0\u09A3\u09BF\u09B0 \u0995\u09B2\u09BE\u09AE (| \u09A6\u09BF\u09AF\u09BC\u09C7 \u0986\u09B2\u09BE\u09A6\u09BE \u0995\u09B0\u09C1\u09A8)",moveUp:"\u0993\u09AA\u09B0\u09C7 \u09B8\u09B0\u09BE\u09A8",moveDown:"\u09A8\u09BF\u099A\u09C7 \u09B8\u09B0\u09BE\u09A8",remove:"\u09B8\u09B0\u09BE\u09A8",newSection:"\u09A8\u09A4\u09C1\u09A8 \u09AC\u09BF\u09AD\u09BE\u0997",addSection:"\u09AC\u09BF\u09AD\u09BE\u0997 \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8",save:"\u099F\u09C7\u09AE\u09AA\u09CD\u09B2\u09C7\u099F \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3",inputMode:"\u0987\u09A8\u09AA\u09C1\u099F \u09AE\u09CB\u09A1",type:"\u099F\u09BE\u0987\u09AA",pen:"\u0995\u09B2\u09AE",undo:"\u09B8\u09CD\u099F\u09CD\u09B0\u09CB\u0995 \u09AA\u09C2\u09B0\u09CD\u09AC\u09BE\u09AC\u09B8\u09CD\u09A5\u09BE\u09AF\u09BC \u09AB\u09C7\u09B0\u09BE\u09A8",cancel:"\u09AC\u09BE\u09A4\u09BF\u09B2",edit:"\u099F\u09C7\u09AE\u09AA\u09CD\u09B2\u09C7\u099F \u09B8\u09AE\u09CD\u09AA\u09BE\u09A6\u09A8\u09BE",session:"\u09A8\u09CB\u099F \u09B6\u09C1\u09A7\u09C1 \u098F\u0987 \u09B8\u09C7\u09B6\u09A8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u0964"},ur:{notes:"\u0646\u0648\u0679\u0633",template:"\u0646\u0648\u0679 \u06A9\u0627 \u0633\u0627\u0646\u0686\u06C1",free:"\u0622\u0632\u0627\u062F \u0646\u0648\u0679\u0633",experiment:"\u062A\u062C\u0631\u0628\u06D2 \u06A9\u06CC \u0631\u067E\u0648\u0631\u0679",researchQuestion:"\u062A\u062D\u0642\u06CC\u0642\u06CC \u0633\u0648\u0627\u0644",hypothesis:"\u0645\u0641\u0631\u0648\u0636\u06C1",setup:"\u062A\u0631\u062A\u06CC\u0628 \u0627\u0648\u0631 \u0637\u0631\u06CC\u0642\u06C2 \u06A9\u0627\u0631",observations:"\u0645\u0634\u0627\u06C1\u062F\u0627\u062A \u0627\u0648\u0631 \u067E\u06CC\u0645\u0627\u0626\u0634\u06CC\u06BA",evaluation:"\u062C\u0627\u0626\u0632\u06C1",source:"\u0645\u0627\u062E\u0630 \u06A9\u0627 \u062A\u062C\u0632\u06CC\u06C1",origin:"\u0645\u0627\u062E\u0630",claim:"\u0628\u0646\u06CC\u0627\u062F\u06CC \u062F\u0639\u0648\u06CC\u0670",evidence:"\u0634\u0648\u0627\u06C1\u062F",context:"\u0633\u06CC\u0627\u0642",comparison:"\u0645\u0648\u0627\u0632\u0646\u06C1",criteria:"\u0645\u0648\u0627\u0632\u0646\u06D2 \u06A9\u06D2 \u0645\u0639\u06CC\u0627\u0631",findingsA:"A \u06A9\u06D2 \u0646\u062A\u0627\u0626\u062C",findingsB:"B \u06A9\u06D2 \u0646\u062A\u0627\u0626\u062C",similarities:"\u0645\u0645\u0627\u062B\u0644\u062A\u06CC\u06BA \u0627\u0648\u0631 \u0627\u062E\u062A\u0644\u0627\u0641\u0627\u062A",conclusion:"\u0646\u062A\u06CC\u062C\u06C1",media:"\u0645\u062A\u0646 \u06CC\u0627 \u0645\u06CC\u0688\u06CC\u0627 \u06A9\u0627 \u062A\u062C\u0632\u06CC\u06C1 \u06A9\u0631\u06CC\u06BA",mainIdea:"\u0645\u0631\u06A9\u0632\u06CC \u062E\u06CC\u0627\u0644",passage:"\u0627\u06C1\u0645 \u0627\u0642\u062A\u0628\u0627\u0633",explanation:"\u0645\u06CC\u0631\u06CC \u0648\u0636\u0627\u062D\u062A",openQuestion:"\u06A9\u06BE\u0644\u0627 \u0633\u0648\u0627\u0644",solution:"\u062D\u0644 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA",known:"\u0645\u0639\u0644\u0648\u0645 \u0627\u0648\u0631 \u0646\u0627\u0645\u0639\u0644\u0648\u0645",method:"\u0637\u0631\u06CC\u0642\u06C1",sketch:"\u062D\u0633\u0627\u0628 \u06CC\u0627 \u062E\u0627\u06A9\u06C1",check:"\u0646\u062A\u06CC\u062C\u06C1 \u0686\u06CC\u06A9 \u06A9\u0631\u06CC\u06BA",reflection:"\u0633\u06CC\u06A9\u06BE\u0646\u06D2 \u067E\u0631 \u063A\u0648\u0631",understood:"\u0645\u06CC\u06BA \u0646\u06D2 \u06A9\u06CC\u0627 \u0633\u0645\u062C\u06BE\u0627",unsure:"\u062C\u0633 \u0628\u0627\u0631\u06D2 \u0645\u06CC\u06BA \u0645\u062C\u06BE\u06D2 \u06CC\u0642\u06CC\u0646 \u0646\u06C1\u06CC\u06BA",nextStep:"\u0627\u06AF\u0644\u0627 \u0642\u062F\u0645",measurement:"\u067E\u06CC\u0645\u0627\u0626\u0634 \u0634\u0627\u0645\u0644 \u06A9\u0631\u06CC\u06BA",handwriting:"\u062F\u0633\u062A \u062E\u0637",heading:"\u0633\u0631\u062E\u06CC",prompt:"\u0627\u0634\u0627\u0631\u06C1",columns:"\u062C\u062F\u0648\u0644 \u06A9\u06D2 \u06A9\u0627\u0644\u0645 (| \u0633\u06D2 \u0627\u0644\u06AF \u06A9\u0631\u06CC\u06BA)",moveUp:"\u0627\u0648\u067E\u0631 \u0644\u06D2 \u062C\u0627\u0626\u06CC\u06BA",moveDown:"\u0646\u06CC\u0686\u06D2 \u0644\u06D2 \u062C\u0627\u0626\u06CC\u06BA",remove:"\u06C1\u0679\u0627\u0626\u06CC\u06BA",newSection:"\u0646\u06CC\u0627 \u062D\u0635\u06C1",addSection:"\u062D\u0635\u06C1 \u0634\u0627\u0645\u0644 \u06A9\u0631\u06CC\u06BA",save:"\u0633\u0627\u0646\u0686\u06C1 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA",inputMode:"\u0627\u0650\u0646 \u067E\u0679 \u0645\u0648\u0688",type:"\u0679\u0627\u0626\u067E \u06A9\u0631\u06CC\u06BA",pen:"\u0642\u0644\u0645",undo:"\u0644\u06A9\u06CC\u0631 \u0648\u0627\u067E\u0633 \u06A9\u0631\u06CC\u06BA",cancel:"\u0645\u0646\u0633\u0648\u062E",edit:"\u0633\u0627\u0646\u0686\u06C1 \u062A\u0631\u0645\u06CC\u0645 \u06A9\u0631\u06CC\u06BA",session:"\u0646\u0648\u0679\u0633 \u0635\u0631\u0641 \u0627\u0633 \u0633\u06CC\u0634\u0646 \u06A9\u06D2 \u0644\u06CC\u06D2 \u0645\u062D\u0641\u0648\u0638 \u06C1\u06CC\u06BA\u06D4"},id:{notes:"Catatan",template:"Templat catatan",free:"Catatan bebas",experiment:"Laporan percobaan",researchQuestion:"Pertanyaan penelitian",hypothesis:"Hipotesis",setup:"Persiapan dan prosedur",observations:"Pengamatan dan pengukuran",evaluation:"Evaluasi",source:"Analisis sumber",origin:"Asal",claim:"Klaim utama",evidence:"Bukti",context:"Konteks",comparison:"Perbandingan",criteria:"Kriteria perbandingan",findingsA:"Temuan untuk A",findingsB:"Temuan untuk B",similarities:"Persamaan dan perbedaan",conclusion:"Kesimpulan",media:"Analisis teks atau media",mainIdea:"Gagasan utama",passage:"Bagian penting",explanation:"Penjelasan saya",openQuestion:"Pertanyaan terbuka",solution:"Dokumentasikan solusi",known:"Diketahui dan ditanyakan",method:"Metode",sketch:"Perhitungan atau sketsa",check:"Periksa hasil",reflection:"Refleksi pembelajaran",understood:"Yang saya pahami",unsure:"Yang masih saya ragukan",nextStep:"Langkah berikutnya",measurement:"Tambah pengukuran",handwriting:"Tulisan tangan",heading:"Judul bagian",prompt:"Pertanyaan pemandu",columns:"Kolom tabel (pisahkan dengan |)",moveUp:"Naikkan",moveDown:"Turunkan",remove:"Hapus",newSection:"Bagian baru",addSection:"Tambah bagian",save:"Simpan templat",inputMode:"Mode masukan",type:"Ketik",pen:"Pena",undo:"Urungkan goresan",cancel:"Batal",edit:"Edit templat",session:"Catatan hanya disimpan selama sesi ini."},fa:{notes:"\u06CC\u0627\u062F\u062F\u0627\u0634\u062A\u200C\u0647\u0627",template:"\u0627\u0644\u06AF\u0648\u06CC \u06CC\u0627\u062F\u062F\u0627\u0634\u062A",free:"\u06CC\u0627\u062F\u062F\u0627\u0634\u062A \u0622\u0632\u0627\u062F",experiment:"\u06AF\u0632\u0627\u0631\u0634 \u0622\u0632\u0645\u0627\u06CC\u0634",researchQuestion:"\u067E\u0631\u0633\u0634 \u067E\u0698\u0648\u0647\u0634",hypothesis:"\u0641\u0631\u0636\u06CC\u0647",setup:"\u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u0648 \u0631\u0648\u0634 \u06A9\u0627\u0631",observations:"\u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0648 \u0627\u0646\u062F\u0627\u0632\u0647\u200C\u06AF\u06CC\u0631\u06CC\u200C\u0647\u0627",evaluation:"\u0627\u0631\u0632\u06CC\u0627\u0628\u06CC",source:"\u062A\u062D\u0644\u06CC\u0644 \u0645\u0646\u0628\u0639",origin:"\u062E\u0627\u0633\u062A\u06AF\u0627\u0647",claim:"\u0627\u062F\u0639\u0627\u06CC \u0627\u0635\u0644\u06CC",evidence:"\u0634\u0648\u0627\u0647\u062F",context:"\u0632\u0645\u06CC\u0646\u0647",comparison:"\u0645\u0642\u0627\u06CC\u0633\u0647",criteria:"\u0645\u0639\u06CC\u0627\u0631\u0647\u0627\u06CC \u0645\u0642\u0627\u06CC\u0633\u0647",findingsA:"\u06CC\u0627\u0641\u062A\u0647\u200C\u0647\u0627\u06CC A",findingsB:"\u06CC\u0627\u0641\u062A\u0647\u200C\u0647\u0627\u06CC B",similarities:"\u0634\u0628\u0627\u0647\u062A\u200C\u0647\u0627 \u0648 \u062A\u0641\u0627\u0648\u062A\u200C\u0647\u0627",conclusion:"\u0646\u062A\u06CC\u062C\u0647\u200C\u06AF\u06CC\u0631\u06CC",media:"\u062A\u062D\u0644\u06CC\u0644 \u0645\u062A\u0646 \u06CC\u0627 \u0631\u0633\u0627\u0646\u0647",mainIdea:"\u0627\u06CC\u062F\u0647\u0654 \u0627\u0635\u0644\u06CC",passage:"\u0628\u062E\u0634 \u0645\u0647\u0645",explanation:"\u062A\u0648\u0636\u06CC\u062D \u0645\u0646",openQuestion:"\u067E\u0631\u0633\u0634 \u0628\u0627\u0632",solution:"\u062B\u0628\u062A \u0631\u0627\u0647\u200C\u062D\u0644",known:"\u062F\u0627\u0646\u0633\u062A\u0647\u200C\u0647\u0627 \u0648 \u0646\u0627\u062F\u0627\u0646\u0633\u062A\u0647\u200C\u0647\u0627",method:"\u0631\u0648\u0634",sketch:"\u0645\u062D\u0627\u0633\u0628\u0647 \u06CC\u0627 \u0637\u0631\u062D",check:"\u0628\u0631\u0631\u0633\u06CC \u0646\u062A\u06CC\u062C\u0647",reflection:"\u0628\u0627\u0632\u0627\u0646\u062F\u06CC\u0634\u06CC \u062F\u0631 \u06CC\u0627\u062F\u06AF\u06CC\u0631\u06CC",understood:"\u0622\u0646\u0686\u0647 \u0641\u0647\u0645\u06CC\u062F\u0645",unsure:"\u0622\u0646\u0686\u0647 \u062F\u0631\u0628\u0627\u0631\u0647\u200C\u0627\u0634 \u0645\u0637\u0645\u0626\u0646 \u0646\u06CC\u0633\u062A\u0645",nextStep:"\u06AF\u0627\u0645 \u0628\u0639\u062F\u06CC",measurement:"\u0627\u0641\u0632\u0648\u062F\u0646 \u0627\u0646\u062F\u0627\u0632\u0647\u200C\u06AF\u06CC\u0631\u06CC",handwriting:"\u062F\u0633\u062A\u200C\u0646\u0648\u06CC\u0633",heading:"\u0639\u0646\u0648\u0627\u0646",prompt:"\u062F\u0633\u062A\u0648\u0631",columns:"\u0633\u062A\u0648\u0646\u200C\u0647\u0627\u06CC \u062C\u062F\u0648\u0644 (\u0628\u0627 | \u062C\u062F\u0627 \u06A9\u0646\u06CC\u062F)",moveUp:"\u0627\u0646\u062A\u0642\u0627\u0644 \u0628\u0647 \u0628\u0627\u0644\u0627",moveDown:"\u0627\u0646\u062A\u0642\u0627\u0644 \u0628\u0647 \u067E\u0627\u06CC\u06CC\u0646",remove:"\u062D\u0630\u0641",newSection:"\u0628\u062E\u0634 \u062C\u062F\u06CC\u062F",addSection:"\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u062E\u0634",save:"\u0630\u062E\u06CC\u0631\u0647\u0654 \u0627\u0644\u06AF\u0648",inputMode:"\u062D\u0627\u0644\u062A \u0648\u0631\u0648\u062F\u06CC",type:"\u062A\u0627\u06CC\u067E",pen:"\u0642\u0644\u0645",undo:"\u0648\u0627\u06AF\u0631\u062F\u0627\u0646\u06CC \u062D\u0631\u06A9\u062A \u0642\u0644\u0645",cancel:"\u0644\u063A\u0648",edit:"\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0627\u0644\u06AF\u0648",session:"\u06CC\u0627\u062F\u062F\u0627\u0634\u062A\u200C\u0647\u0627 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 \u0646\u0634\u0633\u062A \u0646\u06AF\u0647 \u062F\u0627\u0634\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F."},ja:{notes:"\u30E1\u30E2",template:"\u30E1\u30E2\u306E\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8",free:"\u81EA\u7531\u30E1\u30E2",experiment:"\u5B9F\u9A13\u30EC\u30DD\u30FC\u30C8",researchQuestion:"\u7814\u7A76\u8AB2\u984C",hypothesis:"\u4EEE\u8AAC",setup:"\u6E96\u5099\u3068\u624B\u9806",observations:"\u89B3\u5BDF\u3068\u6E2C\u5B9A",evaluation:"\u8A55\u4FA1",source:"\u8CC7\u6599\u306E\u5206\u6790",origin:"\u51FA\u5178",claim:"\u4E3B\u5F35",evidence:"\u6839\u62E0",context:"\u80CC\u666F",comparison:"\u6BD4\u8F03",criteria:"\u6BD4\u8F03\u57FA\u6E96",findingsA:"A \u306E\u8ABF\u67FB\u7D50\u679C",findingsB:"B \u306E\u8ABF\u67FB\u7D50\u679C",similarities:"\u985E\u4F3C\u70B9\u3068\u76F8\u9055\u70B9",conclusion:"\u7D50\u8AD6",media:"\u30C6\u30AD\u30B9\u30C8\u3084\u30E1\u30C7\u30A3\u30A2\u3092\u5206\u6790",mainIdea:"\u8981\u65E8",passage:"\u91CD\u8981\u306A\u4E00\u7BC0",explanation:"\u81EA\u5206\u306E\u8AAC\u660E",openQuestion:"\u672A\u89E3\u6C7A\u306E\u554F\u3044",solution:"\u89E3\u6CD5\u3092\u8A18\u9332",known:"\u65E2\u77E5\u3068\u672A\u77E5",method:"\u65B9\u6CD5",sketch:"\u8A08\u7B97\u307E\u305F\u306F\u30B9\u30B1\u30C3\u30C1",check:"\u7D50\u679C\u3092\u78BA\u8A8D",reflection:"\u5B66\u7FD2\u306E\u632F\u308A\u8FD4\u308A",understood:"\u7406\u89E3\u3057\u305F\u3053\u3068",unsure:"\u4E0D\u78BA\u304B\u306A\u3053\u3068",nextStep:"\u6B21\u306E\u30B9\u30C6\u30C3\u30D7",measurement:"\u6E2C\u5B9A\u3092\u8FFD\u52A0",handwriting:"\u624B\u66F8\u304D",heading:"\u898B\u51FA\u3057",prompt:"\u30D7\u30ED\u30F3\u30D7\u30C8",columns:"\u8868\u306E\u5217\uFF08| \u3067\u533A\u5207\u308B\uFF09",moveUp:"\u4E0A\u3078\u79FB\u52D5",moveDown:"\u4E0B\u3078\u79FB\u52D5",remove:"\u524A\u9664",newSection:"\u65B0\u3057\u3044\u30BB\u30AF\u30B7\u30E7\u30F3",addSection:"\u30BB\u30AF\u30B7\u30E7\u30F3\u3092\u8FFD\u52A0",save:"\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u3092\u4FDD\u5B58",inputMode:"\u5165\u529B\u30E2\u30FC\u30C9",type:"\u5165\u529B",pen:"\u30DA\u30F3",undo:"\u30B9\u30C8\u30ED\u30FC\u30AF\u3092\u5143\u306B\u623B\u3059",cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",edit:"\u30C6\u30F3\u30D7\u30EC\u30FC\u30C8\u3092\u7DE8\u96C6",session:"\u30E1\u30E2\u306F\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u4E2D\u306E\u307F\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002"},te:{notes:"\u0C28\u0C4B\u0C1F\u0C4D\u0C38\u0C4D",template:"\u0C28\u0C4B\u0C1F\u0C4D \u0C1F\u0C46\u0C02\u0C2A\u0C4D\u0C32\u0C47\u0C1F\u0C4D",free:"\u0C38\u0C4D\u0C35\u0C47\u0C1A\u0C4D\u0C1B\u0C3E \u0C28\u0C4B\u0C1F\u0C4D\u0C38\u0C4D",experiment:"\u0C2A\u0C4D\u0C30\u0C2F\u0C4B\u0C17 \u0C28\u0C3F\u0C35\u0C47\u0C26\u0C3F\u0C15",researchQuestion:"\u0C2A\u0C30\u0C3F\u0C36\u0C4B\u0C27\u0C28 \u0C2A\u0C4D\u0C30\u0C36\u0C4D\u0C28",hypothesis:"\u0C2A\u0C30\u0C3F\u0C15\u0C32\u0C4D\u0C2A\u0C28",setup:"\u0C0F\u0C30\u0C4D\u0C2A\u0C3E\u0C1F\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C35\u0C3F\u0C27\u0C3E\u0C28\u0C02",observations:"\u0C2A\u0C30\u0C3F\u0C36\u0C40\u0C32\u0C28\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C4A\u0C32\u0C24\u0C32\u0C41",evaluation:"\u0C2E\u0C42\u0C32\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C28\u0C02",source:"\u0C2E\u0C42\u0C32 \u0C35\u0C3F\u0C36\u0C4D\u0C32\u0C47\u0C37\u0C23",origin:"\u0C2E\u0C42\u0C32\u0C02",claim:"\u0C2A\u0C4D\u0C30\u0C27\u0C3E\u0C28 \u0C35\u0C3E\u0C26\u0C28",evidence:"\u0C06\u0C27\u0C3E\u0C30\u0C3E\u0C32\u0C41",context:"\u0C38\u0C02\u0C26\u0C30\u0C4D\u0C2D\u0C02",comparison:"\u0C2A\u0C4B\u0C32\u0C3F\u0C15",criteria:"\u0C2A\u0C4B\u0C32\u0C3F\u0C15 \u0C2A\u0C4D\u0C30\u0C2E\u0C3E\u0C23\u0C3E\u0C32\u0C41",findingsA:"A \u0C15\u0C4B\u0C38\u0C02 \u0C15\u0C28\u0C41\u0C17\u0C4A\u0C28\u0C4D\u0C28\u0C35\u0C3F",findingsB:"B \u0C15\u0C4B\u0C38\u0C02 \u0C15\u0C28\u0C41\u0C17\u0C4A\u0C28\u0C4D\u0C28\u0C35\u0C3F",similarities:"\u0C38\u0C3E\u0C30\u0C42\u0C2A\u0C4D\u0C2F\u0C24\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C24\u0C47\u0C21\u0C3E\u0C32\u0C41",conclusion:"\u0C2E\u0C41\u0C17\u0C3F\u0C02\u0C2A\u0C41",media:"\u0C35\u0C1A\u0C28\u0C02 \u0C32\u0C47\u0C26\u0C3E \u0C2E\u0C40\u0C21\u0C3F\u0C2F\u0C3E\u0C28\u0C41 \u0C35\u0C3F\u0C36\u0C4D\u0C32\u0C47\u0C37\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",mainIdea:"\u0C2A\u0C4D\u0C30\u0C27\u0C3E\u0C28 \u0C2D\u0C3E\u0C35\u0C28",passage:"\u0C2E\u0C41\u0C16\u0C4D\u0C2F\u0C2E\u0C48\u0C28 \u0C2D\u0C3E\u0C17\u0C02",explanation:"\u0C28\u0C3E \u0C35\u0C3F\u0C35\u0C30\u0C23",openQuestion:"\u0C24\u0C46\u0C30\u0C3F\u0C1A\u0C3F \u0C09\u0C28\u0C4D\u0C28 \u0C2A\u0C4D\u0C30\u0C36\u0C4D\u0C28",solution:"\u0C2A\u0C30\u0C3F\u0C37\u0C4D\u0C15\u0C3E\u0C30\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",known:"\u0C24\u0C46\u0C32\u0C3F\u0C38\u0C3F\u0C28\u0C35\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C24\u0C46\u0C32\u0C3F\u0C2F\u0C28\u0C3F\u0C35\u0C3F",method:"\u0C2A\u0C26\u0C4D\u0C27\u0C24\u0C3F",sketch:"\u0C32\u0C46\u0C15\u0C4D\u0C15\u0C3F\u0C02\u0C2A\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C38\u0C4D\u0C15\u0C46\u0C1A\u0C4D",check:"\u0C2B\u0C32\u0C3F\u0C24\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C24\u0C28\u0C3F\u0C16\u0C40 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",reflection:"\u0C28\u0C47\u0C30\u0C4D\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28\u0C26\u0C3E\u0C28\u0C3F\u0C2A\u0C48 \u0C06\u0C32\u0C4B\u0C1A\u0C28",understood:"\u0C28\u0C47\u0C28\u0C41 \u0C05\u0C30\u0C4D\u0C25\u0C02 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28\u0C26\u0C3F",unsure:"\u0C28\u0C3E\u0C15\u0C41 \u0C05\u0C28\u0C3F\u0C36\u0C4D\u0C1A\u0C3F\u0C24\u0C02\u0C17\u0C3E \u0C09\u0C28\u0C4D\u0C28\u0C26\u0C3F",nextStep:"\u0C24\u0C26\u0C41\u0C2A\u0C30\u0C3F \u0C26\u0C36",measurement:"\u0C15\u0C4A\u0C32\u0C24\u0C28\u0C41 \u0C1C\u0C4B\u0C21\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",handwriting:"\u0C1A\u0C47\u0C24\u0C3F\u0C30\u0C3E\u0C24",heading:"\u0C36\u0C40\u0C30\u0C4D\u0C37\u0C3F\u0C15",prompt:"\u0C38\u0C42\u0C1A\u0C28",columns:"\u0C2A\u0C1F\u0C4D\u0C1F\u0C3F\u0C15 \u0C28\u0C3F\u0C32\u0C41\u0C35\u0C41 \u0C35\u0C30\u0C41\u0C38\u0C32\u0C41 (| \u0C24\u0C4B \u0C35\u0C47\u0C30\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F)",moveUp:"\u0C2A\u0C48\u0C15\u0C3F \u0C24\u0C30\u0C32\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",moveDown:"\u0C15\u0C3F\u0C02\u0C26\u0C3F\u0C15\u0C3F \u0C24\u0C30\u0C32\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",remove:"\u0C24\u0C4A\u0C32\u0C17\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",newSection:"\u0C15\u0C4A\u0C24\u0C4D\u0C24 \u0C35\u0C3F\u0C2D\u0C3E\u0C17\u0C02",addSection:"\u0C35\u0C3F\u0C2D\u0C3E\u0C17\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C1C\u0C4B\u0C21\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",save:"\u0C1F\u0C46\u0C02\u0C2A\u0C4D\u0C32\u0C47\u0C1F\u0C4D\u200C\u0C28\u0C41 \u0C38\u0C47\u0C35\u0C4D \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",inputMode:"\u0C07\u0C28\u0C4D\u200C\u0C2A\u0C41\u0C1F\u0C4D \u0C2E\u0C4B\u0C21\u0C4D",type:"\u0C1F\u0C48\u0C2A\u0C4D \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",pen:"\u0C2A\u0C46\u0C28\u0C4D",undo:"\u0C38\u0C4D\u0C1F\u0C4D\u0C30\u0C4B\u0C15\u0C4D\u200C\u0C28\u0C41 \u0C35\u0C46\u0C28\u0C15\u0C4D\u0C15\u0C3F \u0C24\u0C40\u0C38\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F",cancel:"\u0C30\u0C26\u0C4D\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",edit:"\u0C1F\u0C46\u0C02\u0C2A\u0C4D\u0C32\u0C47\u0C1F\u0C4D\u200C\u0C28\u0C41 \u0C38\u0C35\u0C30\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",session:"\u0C28\u0C4B\u0C1F\u0C4D\u0C38\u0C4D \u0C08 \u0C38\u0C46\u0C37\u0C28\u0C4D\u200C\u0C15\u0C3F \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47 \u0C09\u0C02\u0C1A\u0C2C\u0C21\u0C24\u0C3E\u0C2F\u0C3F."},tr:{notes:"Notlar",template:"Not \u015Fablonu",free:"Serbest notlar",experiment:"Deney raporu",researchQuestion:"Ara\u015Ft\u0131rma sorusu",hypothesis:"Hipotez",setup:"D\xFCzenek ve uygulama",observations:"G\xF6zlemler ve \xF6l\xE7\xFCmler",evaluation:"De\u011Ferlendirme",source:"Kaynak analizi",origin:"K\xF6ken",claim:"Ana iddia",evidence:"Kan\u0131t",context:"Ba\u011Flam",comparison:"Kar\u015F\u0131la\u015Ft\u0131rma",criteria:"Kar\u015F\u0131la\u015Ft\u0131rma \xF6l\xE7\xFCtleri",findingsA:"A bulgular\u0131",findingsB:"B bulgular\u0131",similarities:"Benzerlikler ve farkl\u0131l\u0131klar",conclusion:"Sonu\xE7",media:"Metni veya medyay\u0131 incele",mainIdea:"Ana fikir",passage:"\xD6nemli b\xF6l\xFCm",explanation:"Kendi a\xE7\u0131klamam",openQuestion:"A\xE7\u0131k soru",solution:"\xC7\xF6z\xFCm\xFC belgele",known:"Verilenler ve istenenler",method:"Y\xF6ntem",sketch:"Hesaplama veya \xE7izim",check:"Sonucu kontrol et",reflection:"\xD6\u011Frenme \xFCzerine d\xFC\u015F\xFCnme",understood:"Anlad\u0131klar\u0131m",unsure:"Emin olmad\u0131klar\u0131m",nextStep:"Sonraki ad\u0131m",measurement:"\xD6l\xE7\xFCm ekle",handwriting:"El yaz\u0131s\u0131",heading:"Ba\u015Fl\u0131k",prompt:"Y\xF6nlendirici soru",columns:"Tablo s\xFCtunlar\u0131 (| ile ay\u0131r\u0131n)",moveUp:"Yukar\u0131 ta\u015F\u0131",moveDown:"A\u015Fa\u011F\u0131 ta\u015F\u0131",remove:"Kald\u0131r",newSection:"Yeni b\xF6l\xFCm",addSection:"B\xF6l\xFCm ekle",save:"\u015Eablonu kaydet",inputMode:"Giri\u015F modu",type:"Yaz",pen:"Kalem",undo:"Son \xE7izgiyi geri al",cancel:"\u0130ptal",edit:"\u015Eablonu d\xFCzenle",session:"Notlar yaln\u0131zca bu oturum boyunca saklan\u0131r."},vi:{notes:"Ghi ch\xFA",template:"M\u1EABu ghi ch\xFA",free:"Ghi ch\xFA t\u1EF1 do",experiment:"B\xE1o c\xE1o th\xED nghi\u1EC7m",researchQuestion:"C\xE2u h\u1ECFi nghi\xEAn c\u1EE9u",hypothesis:"Gi\u1EA3 thuy\u1EBFt",setup:"B\u1ED1 tr\xED v\xE0 quy tr\xECnh",observations:"Quan s\xE1t v\xE0 \u0111o l\u01B0\u1EDDng",evaluation:"\u0110\xE1nh gi\xE1",source:"Ph\xE2n t\xEDch ngu\u1ED3n",origin:"Xu\u1EA5t x\u1EE9",claim:"Lu\u1EADn \u0111i\u1EC3m ch\xEDnh",evidence:"B\u1EB1ng ch\u1EE9ng",context:"B\u1ED1i c\u1EA3nh",comparison:"So s\xE1nh",criteria:"Ti\xEAu ch\xED so s\xE1nh",findingsA:"K\u1EBFt qu\u1EA3 v\u1EC1 A",findingsB:"K\u1EBFt qu\u1EA3 v\u1EC1 B",similarities:"\u0110i\u1EC3m gi\u1ED1ng v\xE0 kh\xE1c nhau",conclusion:"K\u1EBFt lu\u1EADn",media:"Ph\xE2n t\xEDch v\u0103n b\u1EA3n ho\u1EB7c n\u1ED9i dung \u0111a ph\u01B0\u01A1ng ti\u1EC7n",mainIdea:"\xDD ch\xEDnh",passage:"\u0110o\u1EA1n quan tr\u1ECDng",explanation:"Gi\u1EA3i th\xEDch c\u1EE7a t\xF4i",openQuestion:"C\xE2u h\u1ECFi c\xF2n b\u1ECF ng\u1ECF",solution:"Ghi l\u1EA1i l\u1EDDi gi\u1EA3i",known:"D\u1EEF ki\u1EC7n v\xE0 y\xEAu c\u1EA7u",method:"Ph\u01B0\u01A1ng ph\xE1p",sketch:"Ph\xE9p t\xEDnh ho\u1EB7c ph\xE1c th\u1EA3o",check:"Ki\u1EC3m tra k\u1EBFt qu\u1EA3",reflection:"Suy ng\u1EABm v\u1EC1 vi\u1EC7c h\u1ECDc",understood:"\u0110i\u1EC1u t\xF4i \u0111\xE3 hi\u1EC3u",unsure:"\u0110i\u1EC1u t\xF4i ch\u01B0a ch\u1EAFc",nextStep:"B\u01B0\u1EDBc ti\u1EBFp theo",measurement:"Th\xEAm ph\xE9p \u0111o",handwriting:"Ch\u1EEF vi\u1EBFt tay",heading:"Ti\xEAu \u0111\u1EC1",prompt:"C\xE2u h\u1ECFi g\u1EE3i \xFD",columns:"C\u1ED9t b\u1EA3ng (ph\xE2n c\xE1ch b\u1EB1ng |)",moveUp:"Di chuy\u1EC3n l\xEAn",moveDown:"Di chuy\u1EC3n xu\u1ED1ng",remove:"X\xF3a",newSection:"Ph\u1EA7n m\u1EDBi",addSection:"Th\xEAm ph\u1EA7n",save:"L\u01B0u m\u1EABu",inputMode:"Ch\u1EBF \u0111\u1ED9 nh\u1EADp",type:"G\xF5 ch\u1EEF",pen:"B\xFAt",undo:"Ho\xE0n t\xE1c n\xE9t v\u1EBD",cancel:"H\u1EE7y",edit:"Ch\u1EC9nh s\u1EEDa m\u1EABu",session:"Ghi ch\xFA ch\u1EC9 \u0111\u01B0\u1EE3c l\u01B0u trong phi\xEAn n\xE0y."},ko:{notes:"\uBA54\uBAA8",template:"\uBA54\uBAA8 \uD15C\uD50C\uB9BF",free:"\uC790\uC720 \uBA54\uBAA8",experiment:"\uC2E4\uD5D8 \uBCF4\uACE0\uC11C",researchQuestion:"\uC5F0\uAD6C \uC9C8\uBB38",hypothesis:"\uAC00\uC124",setup:"\uC900\uBE44 \uBC0F \uC808\uCC28",observations:"\uAD00\uCC30 \uBC0F \uCE21\uC815",evaluation:"\uD3C9\uAC00",source:"\uC790\uB8CC \uBD84\uC11D",origin:"\uCD9C\uCC98",claim:"\uD575\uC2EC \uC8FC\uC7A5",evidence:"\uADFC\uAC70",context:"\uB9E5\uB77D",comparison:"\uBE44\uAD50",criteria:"\uBE44\uAD50 \uAE30\uC900",findingsA:"A\uC758 \uC870\uC0AC \uACB0\uACFC",findingsB:"B\uC758 \uC870\uC0AC \uACB0\uACFC",similarities:"\uACF5\uD1B5\uC810\uACFC \uCC28\uC774\uC810",conclusion:"\uACB0\uB860",media:"\uD14D\uC2A4\uD2B8 \uB610\uB294 \uBBF8\uB514\uC5B4 \uBD84\uC11D",mainIdea:"\uD575\uC2EC \uC0DD\uAC01",passage:"\uD575\uC2EC \uAD6C\uC808",explanation:"\uB098\uC758 \uC124\uBA85",openQuestion:"\uC5F4\uB9B0 \uC9C8\uBB38",solution:"\uD480\uC774 \uAE30\uB85D",known:"\uC54C\uACE0 \uC788\uB294 \uAC83\uACFC \uBAA8\uB974\uB294 \uAC83",method:"\uBC29\uBC95",sketch:"\uACC4\uC0B0 \uB610\uB294 \uC2A4\uCF00\uCE58",check:"\uACB0\uACFC \uD655\uC778",reflection:"\uD559\uC2B5 \uC131\uCC30",understood:"\uC774\uD574\uD55C \uB0B4\uC6A9",unsure:"\uD655\uC2E4\uD558\uC9C0 \uC54A\uC740 \uB0B4\uC6A9",nextStep:"\uB2E4\uC74C \uB2E8\uACC4",measurement:"\uCE21\uC815 \uCD94\uAC00",handwriting:"\uC190\uAE00\uC528",heading:"\uC81C\uBAA9",prompt:"\uD504\uB86C\uD504\uD2B8",columns:"\uD45C \uC5F4 (|\uB85C \uAD6C\uBD84)",moveUp:"\uC704\uB85C \uC774\uB3D9",moveDown:"\uC544\uB798\uB85C \uC774\uB3D9",remove:"\uC0AD\uC81C",newSection:"\uC0C8 \uC139\uC158",addSection:"\uC139\uC158 \uCD94\uAC00",save:"\uD15C\uD50C\uB9BF \uC800\uC7A5",inputMode:"\uC785\uB825 \uBAA8\uB4DC",type:"\uC785\uB825",pen:"\uD39C",undo:"\uD68D \uC2E4\uD589 \uCDE8\uC18C",cancel:"\uCDE8\uC18C",edit:"\uD15C\uD50C\uB9BF \uD3B8\uC9D1",session:"\uBA54\uBAA8\uB294 \uC774 \uC138\uC158 \uB3D9\uC548\uC5D0\uB9CC \uC800\uC7A5\uB429\uB2C8\uB2E4."},bg:{notes:"\u0411\u0435\u043B\u0435\u0436\u043A\u0438",template:"\u0428\u0430\u0431\u043B\u043E\u043D \u0437\u0430 \u0431\u0435\u043B\u0435\u0436\u043A\u0430",free:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0438 \u0431\u0435\u043B\u0435\u0436\u043A\u0438",experiment:"\u0414\u043E\u043A\u043B\u0430\u0434 \u0437\u0430 \u0435\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442",researchQuestion:"\u0418\u0437\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u0441\u043A\u0438 \u0432\u044A\u043F\u0440\u043E\u0441",hypothesis:"\u0425\u0438\u043F\u043E\u0442\u0435\u0437\u0430",setup:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u0430",observations:"\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F \u0438 \u0438\u0437\u043C\u0435\u0440\u0432\u0430\u043D\u0438\u044F",evaluation:"\u041E\u0446\u0435\u043D\u043A\u0430",source:"\u0410\u043D\u0430\u043B\u0438\u0437 \u043D\u0430 \u0438\u0437\u0442\u043E\u0447\u043D\u0438\u043A",origin:"\u041F\u0440\u043E\u0438\u0437\u0445\u043E\u0434",claim:"\u041E\u0441\u043D\u043E\u0432\u043D\u043E \u0442\u0432\u044A\u0440\u0434\u0435\u043D\u0438\u0435",evidence:"\u0414\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0441\u0442\u0432\u0430",context:"\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442",comparison:"\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435",criteria:"\u041A\u0440\u0438\u0442\u0435\u0440\u0438\u0438 \u0437\u0430 \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435",findingsA:"\u0420\u0435\u0437\u0443\u043B\u0442\u0430\u0442\u0438 \u0437\u0430 A",findingsB:"\u0420\u0435\u0437\u0443\u043B\u0442\u0430\u0442\u0438 \u0437\u0430 B",similarities:"\u041F\u0440\u0438\u043B\u0438\u043A\u0438 \u0438 \u0440\u0430\u0437\u043B\u0438\u043A\u0438",conclusion:"\u0417\u0430\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435",media:"\u0410\u043D\u0430\u043B\u0438\u0437\u0438\u0440\u0430\u0439 \u0442\u0435\u043A\u0441\u0442 \u0438\u043B\u0438 \u043C\u0435\u0434\u0438\u044F",mainIdea:"\u041E\u0441\u043D\u043E\u0432\u043D\u0430 \u0438\u0434\u0435\u044F",passage:"\u041A\u043B\u044E\u0447\u043E\u0432 \u043E\u0442\u043A\u044A\u0441",explanation:"\u041C\u043E\u0435\u0442\u043E \u043E\u0431\u044F\u0441\u043D\u0435\u043D\u0438\u0435",openQuestion:"\u041E\u0442\u0432\u043E\u0440\u0435\u043D \u0432\u044A\u043F\u0440\u043E\u0441",solution:"\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0438\u0440\u0430\u0439 \u0440\u0435\u0448\u0435\u043D\u0438\u0435",known:"\u0418\u0437\u0432\u0435\u0441\u0442\u043D\u043E \u0438 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E",method:"\u041C\u0435\u0442\u043E\u0434",sketch:"\u0418\u0437\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u0441\u043A\u0438\u0446\u0430",check:"\u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u0440\u0435\u0437\u0443\u043B\u0442\u0430\u0442\u0430",reflection:"\u0420\u0435\u0444\u043B\u0435\u043A\u0441\u0438\u044F \u0437\u0430 \u0443\u0447\u0435\u043D\u0435\u0442\u043E",understood:"\u041A\u0430\u043A\u0432\u043E \u0440\u0430\u0437\u0431\u0440\u0430\u0445",unsure:"\u041A\u0430\u043A\u0432\u043E \u043D\u0435 \u043C\u0438 \u0435 \u044F\u0441\u043D\u043E",nextStep:"\u0421\u043B\u0435\u0434\u0432\u0430\u0449\u0430 \u0441\u0442\u044A\u043F\u043A\u0430",measurement:"\u0414\u043E\u0431\u0430\u0432\u0438 \u0438\u0437\u043C\u0435\u0440\u0432\u0430\u043D\u0435",handwriting:"\u0420\u044A\u043A\u043E\u043F\u0438\u0441\u0435\u043D \u0442\u0435\u043A\u0441\u0442",heading:"\u0417\u0430\u0433\u043B\u0430\u0432\u0438\u0435",prompt:"\u0417\u0430\u0434\u0430\u043D\u0438\u0435",columns:"\u041A\u043E\u043B\u043E\u043D\u0438 \u043D\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u0430\u0442\u0430 (\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438 \u0441 |)",moveUp:"\u041F\u0440\u0435\u043C\u0435\u0441\u0442\u0438 \u043D\u0430\u0433\u043E\u0440\u0435",moveDown:"\u041F\u0440\u0435\u043C\u0435\u0441\u0442\u0438 \u043D\u0430\u0434\u043E\u043B\u0443",remove:"\u041F\u0440\u0435\u043C\u0430\u0445\u043D\u0438",newSection:"\u041D\u043E\u0432 \u0440\u0430\u0437\u0434\u0435\u043B",addSection:"\u0414\u043E\u0431\u0430\u0432\u0438 \u0440\u0430\u0437\u0434\u0435\u043B",save:"\u0417\u0430\u043F\u0430\u0437\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u0430",inputMode:"\u0420\u0435\u0436\u0438\u043C \u043D\u0430 \u0432\u044A\u0432\u0435\u0436\u0434\u0430\u043D\u0435",type:"\u0422\u0435\u043A\u0441\u0442",pen:"\u041F\u0438\u0441\u0430\u043B\u043A\u0430",undo:"\u041E\u0442\u043C\u0435\u043D\u0438 \u0449\u0440\u0438\u0445",cancel:"\u041E\u0442\u043A\u0430\u0437",edit:"\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u0430\u0439 \u0448\u0430\u0431\u043B\u043E\u043D\u0430",session:"\u0411\u0435\u043B\u0435\u0436\u043A\u0438\u0442\u0435 \u0441\u0435 \u043F\u0430\u0437\u044F\u0442 \u0441\u0430\u043C\u043E \u0437\u0430 \u0442\u0430\u0437\u0438 \u0441\u0435\u0441\u0438\u044F."},hr:{notes:"Bilje\u0161ke",template:"Predlo\u017Eak bilje\u0161ke",free:"Slobodne bilje\u0161ke",experiment:"Izvje\u0161\u0107e o pokusu",researchQuestion:"Istra\u017Eiva\u010Dko pitanje",hypothesis:"Hipoteza",setup:"Postavke i postupak",observations:"Opa\u017Eanja i mjerenja",evaluation:"Procjena",source:"Analiza izvora",origin:"Podrijetlo",claim:"Glavna tvrdnja",evidence:"Dokazi",context:"Kontekst",comparison:"Usporedba",criteria:"Kriteriji usporedbe",findingsA:"Nalazi za A",findingsB:"Nalazi za B",similarities:"Sli\u010Dnosti i razlike",conclusion:"Zaklju\u010Dak",media:"Analiziraj tekst ili medij",mainIdea:"Glavna ideja",passage:"Klju\u010Dni odlomak",explanation:"Moje obja\u0161njenje",openQuestion:"Otvoreno pitanje",solution:"Dokumentiraj rje\u0161enje",known:"Poznato i nepoznato",method:"Metoda",sketch:"Izra\u010Dun ili skica",check:"Provjeri rezultat",reflection:"Osvrt na u\u010Denje",understood:"\u0160to sam razumio/la",unsure:"\u0160to mi nije jasno",nextStep:"Sljede\u0107i korak",measurement:"Dodaj mjerenje",handwriting:"Rukopis",heading:"Naslov",prompt:"Uputa",columns:"Stupci tablice (odvojeni znakom |)",moveUp:"Pomakni gore",moveDown:"Pomakni dolje",remove:"Ukloni",newSection:"Novi odjeljak",addSection:"Dodaj odjeljak",save:"Spremi predlo\u017Eak",inputMode:"Na\u010Din unosa",type:"Tipkanje",pen:"Olovka",undo:"Poni\u0161ti potez",cancel:"Odustani",edit:"Uredi predlo\u017Eak",session:"Bilje\u0161ke se \u010Duvaju samo tijekom ove sesije."},cs:{notes:"Pozn\xE1mky",template:"\u0160ablona pozn\xE1mky",free:"Voln\xE9 pozn\xE1mky",experiment:"Zpr\xE1va o experimentu",researchQuestion:"V\xFDzkumn\xE1 ot\xE1zka",hypothesis:"Hypot\xE9za",setup:"Uspo\u0159\xE1d\xE1n\xED a postup",observations:"Pozorov\xE1n\xED a m\u011B\u0159en\xED",evaluation:"Vyhodnocen\xED",source:"Anal\xFDza zdroje",origin:"P\u016Fvod",claim:"Hlavn\xED tvrzen\xED",evidence:"D\u016Fkazy",context:"Kontext",comparison:"Porovn\xE1n\xED",criteria:"Krit\xE9ria porovn\xE1n\xED",findingsA:"Zji\u0161t\u011Bn\xED pro A",findingsB:"Zji\u0161t\u011Bn\xED pro B",similarities:"Podobnosti a rozd\xEDly",conclusion:"Z\xE1v\u011Br",media:"Analyzovat text nebo m\xE9dia",mainIdea:"Hlavn\xED my\u0161lenka",passage:"Kl\xED\u010Dov\xE1 pas\xE1\u017E",explanation:"Moje vysv\u011Btlen\xED",openQuestion:"Otev\u0159en\xE1 ot\xE1zka",solution:"Zdokumentovat \u0159e\u0161en\xED",known:"Zn\xE1m\xE9 a nezn\xE1m\xE9",method:"Metoda",sketch:"V\xFDpo\u010Det nebo n\xE1\u010Drt",check:"Zkontrolovat v\xFDsledek",reflection:"Reflexe u\u010Den\xED",understood:"Co jsem pochopil/a",unsure:"\u010Cemu nerozum\xEDm",nextStep:"Dal\u0161\xED krok",measurement:"P\u0159idat m\u011B\u0159en\xED",handwriting:"Rukopis",heading:"Nadpis",prompt:"Zad\xE1n\xED",columns:"Sloupce tabulky (odd\u011Blen\xE9 znakem |)",moveUp:"Posunout nahoru",moveDown:"Posunout dol\u016F",remove:"Odebrat",newSection:"Nov\xE1 \u010D\xE1st",addSection:"P\u0159idat \u010D\xE1st",save:"Ulo\u017Eit \u0161ablonu",inputMode:"Re\u017Eim zad\xE1v\xE1n\xED",type:"Text",pen:"Pero",undo:"Vr\xE1tit tah",cancel:"Zru\u0161it",edit:"Upravit \u0161ablonu",session:"Pozn\xE1mky se uchov\xE1vaj\xED pouze po dobu t\xE9to relace."},da:{notes:"Noter",template:"Noteskabelon",free:"Frie noter",experiment:"Eksperimentrapport",researchQuestion:"Forskningssp\xF8rgsm\xE5l",hypothesis:"Hypotese",setup:"Ops\xE6tning og fremgangsm\xE5de",observations:"Observationer og m\xE5linger",evaluation:"Evaluering",source:"Kildeanalyse",origin:"Oprindelse",claim:"Hovedp\xE5stand",evidence:"Evidens",context:"Kontekst",comparison:"Sammenligning",criteria:"Sammenligningskriterier",findingsA:"Resultater for A",findingsB:"Resultater for B",similarities:"Ligheder og forskelle",conclusion:"Konklusion",media:"Analys\xE9r tekst eller medier",mainIdea:"Hovedid\xE9",passage:"N\xF8glepassage",explanation:"Min forklaring",openQuestion:"\xC5bent sp\xF8rgsm\xE5l",solution:"Dokument\xE9r en l\xF8sning",known:"Kendt og ukendt",method:"Metode",sketch:"Beregning eller skitse",check:"Kontroll\xE9r resultatet",reflection:"L\xE6ringsrefleksion",understood:"Det, jeg har forst\xE5et",unsure:"Det, jeg er usikker p\xE5",nextStep:"N\xE6ste trin",measurement:"Tilf\xF8j m\xE5ling",handwriting:"H\xE5ndskrift",heading:"Overskrift",prompt:"Opgave",columns:"Tabelkolonner (adskilt med |)",moveUp:"Flyt op",moveDown:"Flyt ned",remove:"Fjern",newSection:"Nyt afsnit",addSection:"Tilf\xF8j afsnit",save:"Gem skabelon",inputMode:"Inputtilstand",type:"Skriv",pen:"Pen",undo:"Fortryd streg",cancel:"Annuller",edit:"Redig\xE9r skabelon",session:"Noter gemmes kun for denne session."},nl:{notes:"Notities",template:"Notitiesjabloon",free:"Vrije notities",experiment:"Experimenteerverslag",researchQuestion:"Onderzoeksvraag",hypothesis:"Hypothese",setup:"Opstelling en procedure",observations:"Waarnemingen en metingen",evaluation:"Evaluatie",source:"Bronanalyse",origin:"Herkomst",claim:"Hoofdstelling",evidence:"Bewijs",context:"Context",comparison:"Vergelijking",criteria:"Vergelijkingscriteria",findingsA:"Bevindingen voor A",findingsB:"Bevindingen voor B",similarities:"Overeenkomsten en verschillen",conclusion:"Conclusie",media:"Tekst of media analyseren",mainIdea:"Hoofdgedachte",passage:"Kernpassage",explanation:"Mijn uitleg",openQuestion:"Open vraag",solution:"Een oplossing documenteren",known:"Bekend en onbekend",method:"Methode",sketch:"Berekening of schets",check:"Controleer het resultaat",reflection:"Leerreflectie",understood:"Wat ik begrepen heb",unsure:"Wat ik nog niet weet",nextStep:"Volgende stap",measurement:"Meting toevoegen",handwriting:"Handschrift",heading:"Kop",prompt:"Opdracht",columns:"Tabelkolommen (scheiden met |)",moveUp:"Omhoog",moveDown:"Omlaag",remove:"Verwijderen",newSection:"Nieuwe sectie",addSection:"Sectie toevoegen",save:"Sjabloon opslaan",inputMode:"Invoermodus",type:"Typen",pen:"Pen",undo:"Lijn ongedaan maken",cancel:"Annuleren",edit:"Sjabloon bewerken",session:"Notities worden alleen tijdens deze sessie bewaard."},et:{notes:"M\xE4rkmed",template:"M\xE4rkme mall",free:"Vabad m\xE4rkmed",experiment:"Katsearuanne",researchQuestion:"Uurimisk\xFCsimus",hypothesis:"H\xFCpotees",setup:"Seadistus ja protseduur",observations:"Vaatlused ja m\xF5\xF5tmised",evaluation:"Hindamine",source:"Allika anal\xFC\xFCs",origin:"P\xE4ritolu",claim:"P\xF5hiv\xE4ide",evidence:"T\xF5endid",context:"Kontekst",comparison:"V\xF5rdlus",criteria:"V\xF5rdluskriteeriumid",findingsA:"A tulemused",findingsB:"B tulemused",similarities:"Sarnasused ja erinevused",conclusion:"J\xE4reldus",media:"Anal\xFC\xFCsi teksti v\xF5i meediat",mainIdea:"P\xF5hiidee",passage:"Oluline l\xF5ik",explanation:"Minu selgitus",openQuestion:"Avatud k\xFCsimus",solution:"Dokumenteeri lahendus",known:"Teada ja teadmata",method:"Meetod",sketch:"Arvutus v\xF5i visand",check:"Kontrolli tulemust",reflection:"\xD5ppimise refleksioon",understood:"Mida ma m\xF5istsin",unsure:"Millest ma pole kindel",nextStep:"J\xE4rgmine samm",measurement:"Lisa m\xF5\xF5tmine",handwriting:"K\xE4sikiri",heading:"Pealkiri",prompt:"\xDClesanne",columns:"Tabeli veerud (eralda m\xE4rgiga |)",moveUp:"Liiguta \xFCles",moveDown:"Liiguta alla",remove:"Eemalda",newSection:"Uus jaotis",addSection:"Lisa jaotis",save:"Salvesta mall",inputMode:"Sisestusre\u017Eiim",type:"Tekst",pen:"Pliiats",undo:"V\xF5ta joon tagasi",cancel:"T\xFChista",edit:"Muuda malli",session:"M\xE4rkmeid s\xE4ilitatakse ainult selle seansi jooksul."},fi:{notes:"Muistiinpanot",template:"Muistiinpanomalli",free:"Vapaat muistiinpanot",experiment:"Koeraportti",researchQuestion:"Tutkimuskysymys",hypothesis:"Hypoteesi",setup:"Asetelma ja menettely",observations:"Havainnot ja mittaukset",evaluation:"Arviointi",source:"L\xE4hdeanalyysi",origin:"Alkuper\xE4",claim:"P\xE4\xE4v\xE4ite",evidence:"Todisteet",context:"Konteksti",comparison:"Vertailu",criteria:"Vertailuperusteet",findingsA:"A:n havainnot",findingsB:"B:n havainnot",similarities:"Yht\xE4l\xE4isyydet ja erot",conclusion:"Johtop\xE4\xE4t\xF6s",media:"Analysoi teksti\xE4 tai mediaa",mainIdea:"P\xE4\xE4ajatus",passage:"Keskeinen kohta",explanation:"Oma selitykseni",openQuestion:"Avoin kysymys",solution:"Dokumentoi ratkaisu",known:"Tunnettu ja tuntematon",method:"Menetelm\xE4",sketch:"Laskutoimitus tai luonnos",check:"Tarkista tulos",reflection:"Oppimisen pohdinta",understood:"Mit\xE4 ymm\xE4rsin",unsure:"Mist\xE4 olen ep\xE4varma",nextStep:"Seuraava vaihe",measurement:"Lis\xE4\xE4 mittaus",handwriting:"K\xE4sinkirjoitus",heading:"Otsikko",prompt:"Kehote",columns:"Taulukon sarakkeet (erottele merkill\xE4 |)",moveUp:"Siirr\xE4 yl\xF6s",moveDown:"Siirr\xE4 alas",remove:"Poista",newSection:"Uusi osio",addSection:"Lis\xE4\xE4 osio",save:"Tallenna malli",inputMode:"Sy\xF6tt\xF6tapa",type:"Kirjoitus",pen:"Kyn\xE4",undo:"Kumoa viiva",cancel:"Peruuta",edit:"Muokkaa mallia",session:"Muistiinpanot s\xE4ilyv\xE4t vain t\xE4m\xE4n istunnon ajan."},el:{notes:"\u03A3\u03B7\u03BC\u03B5\u03B9\u03CE\u03C3\u03B5\u03B9\u03C2",template:"\u03A0\u03C1\u03CC\u03C4\u03C5\u03C0\u03BF \u03C3\u03B7\u03BC\u03B5\u03AF\u03C9\u03C3\u03B7\u03C2",free:"\u0395\u03BB\u03B5\u03CD\u03B8\u03B5\u03C1\u03B5\u03C2 \u03C3\u03B7\u03BC\u03B5\u03B9\u03CE\u03C3\u03B5\u03B9\u03C2",experiment:"\u0391\u03BD\u03B1\u03C6\u03BF\u03C1\u03AC \u03C0\u03B5\u03B9\u03C1\u03AC\u03BC\u03B1\u03C4\u03BF\u03C2",researchQuestion:"\u0395\u03C1\u03B5\u03C5\u03BD\u03B7\u03C4\u03B9\u03BA\u03CC \u03B5\u03C1\u03CE\u03C4\u03B7\u03BC\u03B1",hypothesis:"\u03A5\u03C0\u03CC\u03B8\u03B5\u03C3\u03B7",setup:"\u03A1\u03CD\u03B8\u03BC\u03B9\u03C3\u03B7 \u03BA\u03B1\u03B9 \u03B4\u03B9\u03B1\u03B4\u03B9\u03BA\u03B1\u03C3\u03AF\u03B1",observations:"\u03A0\u03B1\u03C1\u03B1\u03C4\u03B7\u03C1\u03AE\u03C3\u03B5\u03B9\u03C2 \u03BA\u03B1\u03B9 \u03BC\u03B5\u03C4\u03C1\u03AE\u03C3\u03B5\u03B9\u03C2",evaluation:"\u0391\u03BE\u03B9\u03BF\u03BB\u03CC\u03B3\u03B7\u03C3\u03B7",source:"\u0391\u03BD\u03AC\u03BB\u03C5\u03C3\u03B7 \u03C0\u03B7\u03B3\u03AE\u03C2",origin:"\u03A0\u03C1\u03BF\u03AD\u03BB\u03B5\u03C5\u03C3\u03B7",claim:"\u039A\u03CD\u03C1\u03B9\u03BF\u03C2 \u03B9\u03C3\u03C7\u03C5\u03C1\u03B9\u03C3\u03BC\u03CC\u03C2",evidence:"\u03A4\u03B5\u03BA\u03BC\u03AE\u03C1\u03B9\u03B1",context:"\u03A0\u03BB\u03B1\u03AF\u03C3\u03B9\u03BF",comparison:"\u03A3\u03CD\u03B3\u03BA\u03C1\u03B9\u03C3\u03B7",criteria:"\u039A\u03C1\u03B9\u03C4\u03AE\u03C1\u03B9\u03B1 \u03C3\u03CD\u03B3\u03BA\u03C1\u03B9\u03C3\u03B7\u03C2",findingsA:"\u0395\u03C5\u03C1\u03AE\u03BC\u03B1\u03C4\u03B1 \u03B3\u03B9\u03B1 \u03C4\u03BF A",findingsB:"\u0395\u03C5\u03C1\u03AE\u03BC\u03B1\u03C4\u03B1 \u03B3\u03B9\u03B1 \u03C4\u03BF B",similarities:"\u039F\u03BC\u03BF\u03B9\u03CC\u03C4\u03B7\u03C4\u03B5\u03C2 \u03BA\u03B1\u03B9 \u03B4\u03B9\u03B1\u03C6\u03BF\u03C1\u03AD\u03C2",conclusion:"\u03A3\u03C5\u03BC\u03C0\u03AD\u03C1\u03B1\u03C3\u03BC\u03B1",media:"\u0391\u03BD\u03AC\u03BB\u03C5\u03C3\u03B7 \u03BA\u03B5\u03B9\u03BC\u03AD\u03BD\u03BF\u03C5 \u03AE \u03BC\u03AD\u03C3\u03BF\u03C5",mainIdea:"\u039A\u03CD\u03C1\u03B9\u03B1 \u03B9\u03B4\u03AD\u03B1",passage:"\u0392\u03B1\u03C3\u03B9\u03BA\u03CC \u03B1\u03C0\u03CC\u03C3\u03C0\u03B1\u03C3\u03BC\u03B1",explanation:"\u0397 \u03B5\u03BE\u03AE\u03B3\u03B7\u03C3\u03AE \u03BC\u03BF\u03C5",openQuestion:"\u0391\u03BD\u03BF\u03B9\u03C7\u03C4\u03CC \u03B5\u03C1\u03CE\u03C4\u03B7\u03BC\u03B1",solution:"\u039A\u03B1\u03C4\u03B1\u03B3\u03C1\u03B1\u03C6\u03AE \u03BB\u03CD\u03C3\u03B7\u03C2",known:"\u0393\u03BD\u03C9\u03C3\u03C4\u03AC \u03BA\u03B1\u03B9 \u03AC\u03B3\u03BD\u03C9\u03C3\u03C4\u03B1",method:"\u039C\u03AD\u03B8\u03BF\u03B4\u03BF\u03C2",sketch:"\u03A5\u03C0\u03BF\u03BB\u03BF\u03B3\u03B9\u03C3\u03BC\u03CC\u03C2 \u03AE \u03C3\u03BA\u03AF\u03C4\u03C3\u03BF",check:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03B1\u03C0\u03BF\u03C4\u03B5\u03BB\u03AD\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2",reflection:"\u0391\u03BD\u03B1\u03C3\u03C4\u03BF\u03C7\u03B1\u03C3\u03BC\u03CC\u03C2 \u03BC\u03AC\u03B8\u03B7\u03C3\u03B7\u03C2",understood:"\u03A4\u03B9 \u03BA\u03B1\u03C4\u03AC\u03BB\u03B1\u03B2\u03B1",unsure:"\u03A4\u03B9 \u03B4\u03B5\u03BD \u03BC\u03BF\u03C5 \u03B5\u03AF\u03BD\u03B1\u03B9 \u03C3\u03B1\u03C6\u03AD\u03C2",nextStep:"\u0395\u03C0\u03CC\u03BC\u03B5\u03BD\u03BF \u03B2\u03AE\u03BC\u03B1",measurement:"\u03A0\u03C1\u03BF\u03C3\u03B8\u03AE\u03BA\u03B7 \u03BC\u03AD\u03C4\u03C1\u03B7\u03C3\u03B7\u03C2",handwriting:"\u03A7\u03B5\u03B9\u03C1\u03CC\u03B3\u03C1\u03B1\u03C6\u03BF",heading:"\u0395\u03C0\u03B9\u03BA\u03B5\u03C6\u03B1\u03BB\u03AF\u03B4\u03B1",prompt:"\u0395\u03C1\u03CE\u03C4\u03B7\u03BC\u03B1",columns:"\u03A3\u03C4\u03AE\u03BB\u03B5\u03C2 \u03C0\u03AF\u03BD\u03B1\u03BA\u03B1 (\u03B4\u03B9\u03B1\u03C7\u03C9\u03C1\u03B9\u03C3\u03BC\u03CC\u03C2 \u03BC\u03B5 |)",moveUp:"\u039C\u03B5\u03C4\u03B1\u03BA\u03AF\u03BD\u03B7\u03C3\u03B7 \u03C0\u03AC\u03BD\u03C9",moveDown:"\u039C\u03B5\u03C4\u03B1\u03BA\u03AF\u03BD\u03B7\u03C3\u03B7 \u03BA\u03AC\u03C4\u03C9",remove:"\u0391\u03C6\u03B1\u03AF\u03C1\u03B5\u03C3\u03B7",newSection:"\u039D\u03AD\u03B1 \u03B5\u03BD\u03CC\u03C4\u03B7\u03C4\u03B1",addSection:"\u03A0\u03C1\u03BF\u03C3\u03B8\u03AE\u03BA\u03B7 \u03B5\u03BD\u03CC\u03C4\u03B7\u03C4\u03B1\u03C2",save:"\u0391\u03C0\u03BF\u03B8\u03AE\u03BA\u03B5\u03C5\u03C3\u03B7 \u03C0\u03C1\u03BF\u03C4\u03CD\u03C0\u03BF\u03C5",inputMode:"\u039B\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1 \u03B5\u03B9\u03C3\u03B1\u03B3\u03C9\u03B3\u03AE\u03C2",type:"\u03A0\u03BB\u03B7\u03BA\u03C4\u03C1\u03BF\u03BB\u03CC\u03B3\u03B7\u03C3\u03B7",pen:"\u03A0\u03AD\u03BD\u03B1",undo:"\u0391\u03BD\u03B1\u03AF\u03C1\u03B5\u03C3\u03B7 \u03B3\u03C1\u03B1\u03BC\u03BC\u03AE\u03C2",cancel:"\u0391\u03BA\u03CD\u03C1\u03C9\u03C3\u03B7",edit:"\u0395\u03C0\u03B5\u03BE\u03B5\u03C1\u03B3\u03B1\u03C3\u03AF\u03B1 \u03C0\u03C1\u03BF\u03C4\u03CD\u03C0\u03BF\u03C5",session:"\u039F\u03B9 \u03C3\u03B7\u03BC\u03B5\u03B9\u03CE\u03C3\u03B5\u03B9\u03C2 \u03B4\u03B9\u03B1\u03C4\u03B7\u03C1\u03BF\u03CD\u03BD\u03C4\u03B1\u03B9 \u03BC\u03CC\u03BD\u03BF \u03B3\u03B9\u03B1 \u03B1\u03C5\u03C4\u03AE\u03BD \u03C4\u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1."},hu:{notes:"Jegyzetek",template:"Jegyzetsablon",free:"Szabad jegyzetek",experiment:"K\xEDs\xE9rleti jelent\xE9s",researchQuestion:"Kutat\xE1si k\xE9rd\xE9s",hypothesis:"Hipot\xE9zis",setup:"Elrendez\xE9s \xE9s elj\xE1r\xE1s",observations:"Megfigyel\xE9sek \xE9s m\xE9r\xE9sek",evaluation:"\xC9rt\xE9kel\xE9s",source:"Forr\xE1selemz\xE9s",origin:"Eredet",claim:"F\u0151 \xE1ll\xEDt\xE1s",evidence:"Bizony\xEDt\xE9k",context:"Kontextus",comparison:"\xD6sszehasonl\xEDt\xE1s",criteria:"\xD6sszehasonl\xEDt\xE1si szempontok",findingsA:"A eredm\xE9nyei",findingsB:"B eredm\xE9nyei",similarities:"Hasonl\xF3s\xE1gok \xE9s k\xFCl\xF6nbs\xE9gek",conclusion:"K\xF6vetkeztet\xE9s",media:"Sz\xF6veg vagy m\xE9dia elemz\xE9se",mainIdea:"F\u0151 gondolat",passage:"Kulcsfontoss\xE1g\xFA r\xE9szlet",explanation:"Saj\xE1t magyar\xE1zatom",openQuestion:"Nyitott k\xE9rd\xE9s",solution:"Megold\xE1s dokument\xE1l\xE1sa",known:"Ismert \xE9s ismeretlen",method:"M\xF3dszer",sketch:"Sz\xE1m\xEDt\xE1s vagy v\xE1zlat",check:"Eredm\xE9ny ellen\u0151rz\xE9se",reflection:"Tanul\xE1si reflexi\xF3",understood:"Amit meg\xE9rtettem",unsure:"Amiben bizonytalan vagyok",nextStep:"K\xF6vetkez\u0151 l\xE9p\xE9s",measurement:"M\xE9r\xE9s hozz\xE1ad\xE1sa",handwriting:"K\xE9z\xEDr\xE1s",heading:"C\xEDmsor",prompt:"Feladat",columns:"T\xE1bl\xE1zat oszlopai (elv\xE1laszt\xE1s: |)",moveUp:"Mozgat\xE1s fel",moveDown:"Mozgat\xE1s le",remove:"Elt\xE1vol\xEDt\xE1s",newSection:"\xDAj szakasz",addSection:"Szakasz hozz\xE1ad\xE1sa",save:"Sablon ment\xE9se",inputMode:"Beviteli m\xF3d",type:"G\xE9pel\xE9s",pen:"Toll",undo:"Von\xE1s visszavon\xE1sa",cancel:"M\xE9gse",edit:"Sablon szerkeszt\xE9se",session:"A jegyzetek csak ebben a munkamenetben maradnak meg."},ga:{notes:"N\xF3ta\xED",template:"Teimpl\xE9ad n\xF3ta\xED",free:"N\xF3ta\xED saora",experiment:"Tuairisc turgnaimh",researchQuestion:"Ceist taighde",hypothesis:"Hipit\xE9is",setup:"Socr\xFA agus n\xF3s imeachta",observations:"Breathnuithe agus tomhais",evaluation:"Meas\xFAn\xFA",source:"Anail\xEDs foinse",origin:"Bun\xFAs",claim:"Pr\xEDomh\xE9ileamh",evidence:"Fianaise",context:"Comhth\xE9acs",comparison:"Compar\xE1id",criteria:"Crit\xE9ir chompar\xE1ide",findingsA:"Tortha\xED do A",findingsB:"Tortha\xED do B",similarities:"Cos\xFAlachta\xED agus difr\xEDochta\xED",conclusion:"Concl\xFAid",media:"D\xE9an anail\xEDs ar th\xE9acs n\xF3 ar mhe\xE1in",mainIdea:"Pr\xEDomhsmaoineamh",passage:"Sliocht t\xE1bhachtach",explanation:"Mo mh\xEDni\xFA",openQuestion:"Ceist oscailte",solution:"Taifead r\xE9iteach",known:"Ar eolas agus anaithnid",method:"Modh",sketch:"R\xEDomh n\xF3 sceitse",check:"Seice\xE1il an toradh",reflection:"Machnamh foghlama",understood:"An m\xE9id a thuig m\xE9",unsure:"An m\xE9id nach bhfuilim cinnte faoi",nextStep:"An ch\xE9ad ch\xE9im eile",measurement:"Cuir tomhas leis",handwriting:"L\xE1mhscr\xEDbhneoireacht",heading:"Ceannteideal",prompt:"Leid",columns:"Col\xFAin t\xE1bla (dealaigh le |)",moveUp:"Bog suas",moveDown:"Bog s\xEDos",remove:"Bain",newSection:"Rann\xF3g nua",addSection:"Cuir rann\xF3g leis",save:"S\xE1bh\xE1il teimpl\xE9ad",inputMode:"M\xF3d ionchuir",type:"Cl\xF3scr\xEDobh",pen:"Peann",undo:"Cealaigh str\xF3c",cancel:"Cealaigh",edit:"Cuir teimpl\xE9ad in eagar",session:"N\xED choime\xE1dtar n\xF3ta\xED ach don seisi\xFAn seo."},lv:{notes:"Piez\u012Bmes",template:"Piez\u012Bmju veidne",free:"Br\u012Bv\u0101s piez\u012Bmes",experiment:"Eksperimenta p\u0101rskats",researchQuestion:"P\u0113tniec\u012Bbas jaut\u0101jums",hypothesis:"Hipot\u0113ze",setup:"Iek\u0101rta un proced\u016Bra",observations:"Nov\u0113rojumi un m\u0113r\u012Bjumi",evaluation:"Nov\u0113rt\u0113jums",source:"Avota anal\u012Bze",origin:"Izcelsme",claim:"Galvenais apgalvojums",evidence:"Pier\u0101d\u012Bjumi",context:"Konteksts",comparison:"Sal\u012Bdzin\u0101jums",criteria:"Sal\u012Bdzin\u0101\u0161anas krit\u0113riji",findingsA:"A atradumi",findingsB:"B atradumi",similarities:"L\u012Bdz\u012Bbas un at\u0161\u0137ir\u012Bbas",conclusion:"Secin\u0101jums",media:"Analiz\u0113t tekstu vai mediju",mainIdea:"Galven\u0101 doma",passage:"Svar\u012Bg\u0101kais fragments",explanation:"Mans skaidrojums",openQuestion:"Atv\u0113rts jaut\u0101jums",solution:"Dokument\u0113t risin\u0101jumu",known:"Zin\u0101mais un nezin\u0101mais",method:"Metode",sketch:"Apr\u0113\u0137ins vai skice",check:"P\u0101rbaud\u012Bt rezult\u0101tu",reflection:"M\u0101c\u012Bbu p\u0101rdomas",understood:"Ko es sapratu",unsure:"Par ko neesmu p\u0101rliecin\u0101ts",nextStep:"N\u0101kamais solis",measurement:"Pievienot m\u0113r\u012Bjumu",handwriting:"Rokraksts",heading:"Virsraksts",prompt:"Uzdevums",columns:"Tabulas kolonnas (atdaliet ar |)",moveUp:"P\u0101rvietot aug\u0161up",moveDown:"P\u0101rvietot lejup",remove:"No\u0146emt",newSection:"Jauna sada\u013Ca",addSection:"Pievienot sada\u013Cu",save:"Saglab\u0101t veidni",inputMode:"Ievades re\u017E\u012Bms",type:"Rakst\u012Bt",pen:"Pildspalva",undo:"Atsaukt vilkumu",cancel:"Atcelt",edit:"Redi\u0123\u0113t veidni",session:"Piez\u012Bmes tiek saglab\u0101tas tikai \u0161ai sesijai."},lt:{notes:"Pastabos",template:"Pastab\u0173 \u0161ablonas",free:"Laisvos pastabos",experiment:"Eksperimento ataskaita",researchQuestion:"Tyrimo klausimas",hypothesis:"Hipotez\u0117",setup:"Paruo\u0161imas ir eiga",observations:"Steb\u0117jimai ir matavimai",evaluation:"\u012Evertinimas",source:"\u0160altinio analiz\u0117",origin:"Kilm\u0117",claim:"Pagrindinis teiginys",evidence:"\u012Erodymai",context:"Kontekstas",comparison:"Palyginimas",criteria:"Palyginimo kriterijai",findingsA:"A radiniai",findingsB:"B radiniai",similarities:"Pana\u0161umai ir skirtumai",conclusion:"I\u0161vada",media:"Analizuoti tekst\u0105 ar medij\u0105",mainIdea:"Pagrindin\u0117 mintis",passage:"Svarbi i\u0161trauka",explanation:"Mano paai\u0161kinimas",openQuestion:"Atviras klausimas",solution:"Dokumentuoti sprendim\u0105",known:"\u017Dinoma ir ne\u017Einoma",method:"Metodas",sketch:"Skai\u010Diavimas arba eskizas",check:"Patikrinti rezultat\u0105",reflection:"Mokymosi apm\u0105stymas",understood:"K\u0105 supratau",unsure:"D\u0117l ko abejoju",nextStep:"Kitas \u017Eingsnis",measurement:"Prid\u0117ti matavim\u0105",handwriting:"Ra\u0161ysena",heading:"Antra\u0161t\u0117",prompt:"Raginimas",columns:"Lentel\u0117s stulpeliai (atskirti |)",moveUp:"Perkelti auk\u0161tyn",moveDown:"Perkelti \u017Eemyn",remove:"Pa\u0161alinti",newSection:"Nauja skiltis",addSection:"Prid\u0117ti skilt\u012F",save:"I\u0161saugoti \u0161ablon\u0105",inputMode:"\u012Evesties re\u017Eimas",type:"Ra\u0161yti",pen:"Ra\u0161iklis",undo:"Anuliuoti br\u016Bk\u0161n\u012F",cancel:"At\u0161aukti",edit:"Redaguoti \u0161ablon\u0105",session:"Pastabos saugomos tik \u0161ios sesijos metu."},mt:{notes:"Noti",template:"Mudell tan-noti",free:"Noti liberi",experiment:"Rapport tal-esperiment",researchQuestion:"Mistoqsija ta\u2019 ri\u010Berka",hypothesis:"Ipote\u017Ci",setup:"T\u0127ejjija u pro\u010Bedura",observations:"Osservazzjonijiet u kejl",evaluation:"Evalwazzjoni",source:"Anali\u017Ci tas-sors",origin:"Ori\u0121ini",claim:"Dikjarazzjoni ewlenija",evidence:"Evidenza",context:"Kuntest",comparison:"Tqabbil",criteria:"Kriterji ta\u2019 tqabbil",findingsA:"Sejbiet g\u0127al A",findingsB:"Sejbiet g\u0127al B",similarities:"Xebh u differenzi",conclusion:"Konklu\u017Cjoni",media:"Analizza test jew midja",mainIdea:"Idea ewlenija",passage:"Silta ewlenija",explanation:"L-ispjegazzjoni tieg\u0127i",openQuestion:"Mistoqsija miftu\u0127a",solution:"Iddokumenta soluzzjoni",known:"Mag\u0127ruf u mhux mag\u0127ruf",method:"Metodu",sketch:"Kalkolu jew ske\u010B\u010B",check:"I\u010B\u010Bekkja r-ri\u017Cultat",reflection:"Riflessjoni dwar it-tag\u0127lim",understood:"Dak li fhimt",unsure:"Dak li m\u2019iniex \u010Bert dwaru",nextStep:"Pass li jmiss",measurement:"\u017Bid kejl",handwriting:"Kalligrafija",heading:"Titlu",prompt:"Su\u0121\u0121eriment",columns:"Kolonni tat-tabella (ifred b\u2019|)",moveUp:"Mexxi \u2019l fuq",moveDown:"Mexxi \u2019l isfel",remove:"Ne\u0127\u0127i",newSection:"Sezzjoni \u0121dida",addSection:"\u017Bid sezzjoni",save:"Issejvja l-mudell",inputMode:"Modalit\xE0 tad-d\u0127ul",type:"Ittajpja",pen:"Pinna",undo:"\u0126oll il-linja",cancel:"Ikkan\u010Bella",edit:"Editja l-mudell",session:"In-noti jin\u017Cammu g\u0127al din is-sessjoni biss."},ro:{notes:"Note",template:"\u0218ablon de noti\u021Be",free:"Note libere",experiment:"Raport de experiment",researchQuestion:"\xCEntrebare de cercetare",hypothesis:"Ipotez\u0103",setup:"Preg\u0103tire \u0219i procedur\u0103",observations:"Observa\u021Bii \u0219i m\u0103sur\u0103tori",evaluation:"Evaluare",source:"Analiza sursei",origin:"Origine",claim:"Afirma\u021Bia principal\u0103",evidence:"Dovezi",context:"Context",comparison:"Compara\u021Bie",criteria:"Criterii de compara\u021Bie",findingsA:"Constat\u0103ri pentru A",findingsB:"Constat\u0103ri pentru B",similarities:"Asem\u0103n\u0103ri \u0219i diferen\u021Be",conclusion:"Concluzie",media:"Analizeaz\u0103 text sau con\u021Binut media",mainIdea:"Ideea principal\u0103",passage:"Fragment-cheie",explanation:"Explica\u021Bia mea",openQuestion:"\xCEntrebare deschis\u0103",solution:"Documenteaz\u0103 o solu\u021Bie",known:"Cunoscut \u0219i necunoscut",method:"Metod\u0103",sketch:"Calcul sau schi\u021B\u0103",check:"Verific\u0103 rezultatul",reflection:"Reflec\u021Bie asupra \xEEnv\u0103\u021B\u0103rii",understood:"Ce am \xEEn\u021Beles",unsure:"Ce nu sunt sigur",nextStep:"Urm\u0103torul pas",measurement:"Adaug\u0103 o m\u0103sur\u0103toare",handwriting:"Scris de m\xE2n\u0103",heading:"Titlu",prompt:"Indica\u021Bie",columns:"Coloanele tabelului (separ\u0103 cu |)",moveUp:"Mut\u0103 \xEEn sus",moveDown:"Mut\u0103 \xEEn jos",remove:"Elimin\u0103",newSection:"Sec\u021Biune nou\u0103",addSection:"Adaug\u0103 sec\u021Biune",save:"Salveaz\u0103 \u0219ablonul",inputMode:"Mod de introducere",type:"Tasteaz\u0103",pen:"Stilou",undo:"Anuleaz\u0103 tr\u0103s\u0103tura",cancel:"Anuleaz\u0103",edit:"Editeaz\u0103 \u0219ablonul",session:"Noti\u021Bele se p\u0103streaz\u0103 doar pentru aceast\u0103 sesiune."},sk:{notes:"Pozn\xE1mky",template:"\u0160abl\xF3na pozn\xE1mok",free:"Vo\u013En\xE9 pozn\xE1mky",experiment:"Spr\xE1va o experimente",researchQuestion:"V\xFDskumn\xE1 ot\xE1zka",hypothesis:"Hypot\xE9za",setup:"Pr\xEDprava a postup",observations:"Pozorovania a merania",evaluation:"Hodnotenie",source:"Anal\xFDza zdroja",origin:"P\xF4vod",claim:"Hlavn\xE9 tvrdenie",evidence:"D\xF4kazy",context:"Kontext",comparison:"Porovnanie",criteria:"Krit\xE9ri\xE1 porovnania",findingsA:"Zistenia pre A",findingsB:"Zistenia pre B",similarities:"Podobnosti a rozdiely",conclusion:"Z\xE1ver",media:"Analyzova\u0165 text alebo m\xE9di\xE1",mainIdea:"Hlavn\xE1 my\u0161lienka",passage:"K\u013E\xFA\u010Dov\xE1 pas\xE1\u017E",explanation:"Moje vysvetlenie",openQuestion:"Otvoren\xE1 ot\xE1zka",solution:"Zdokumentova\u0165 rie\u0161enie",known:"Zn\xE1me a nezn\xE1me",method:"Met\xF3da",sketch:"V\xFDpo\u010Det alebo n\xE1\u010Drt",check:"Skontrolova\u0165 v\xFDsledok",reflection:"Reflexia u\u010Denia",understood:"\u010Co som pochopil",unsure:"\u010C\xEDm si nie som ist\xFD",nextStep:"\u010Eal\u0161\xED krok",measurement:"Prida\u0165 meranie",handwriting:"Ru\u010Dn\xE9 p\xEDsmo",heading:"Nadpis",prompt:"Zadanie",columns:"St\u013Apce tabu\u013Eky (odde\u013Ete znakom |)",moveUp:"Posun\xFA\u0165 nahor",moveDown:"Posun\xFA\u0165 nadol",remove:"Odstr\xE1ni\u0165",newSection:"Nov\xE1 sekcia",addSection:"Prida\u0165 sekciu",save:"Ulo\u017Ei\u0165 \u0161abl\xF3nu",inputMode:"Re\u017Eim zad\xE1vania",type:"P\xEDsa\u0165",pen:"Pero",undo:"Vr\xE1ti\u0165 \u0165ah",cancel:"Zru\u0161i\u0165",edit:"Upravi\u0165 \u0161abl\xF3nu",session:"Pozn\xE1mky sa uchov\xE1vaj\xFA iba po\u010Das tejto rel\xE1cie."},sl:{notes:"Opombe",template:"Predloga za opombe",free:"Proste opombe",experiment:"Poro\u010Dilo o poskusu",researchQuestion:"Raziskovalno vpra\u0161anje",hypothesis:"Hipoteza",setup:"Priprava in postopek",observations:"Opazovanja in meritve",evaluation:"Ocena",source:"Analiza vira",origin:"Izvor",claim:"Glavna trditev",evidence:"Dokazi",context:"Kontekst",comparison:"Primerjava",criteria:"Merila za primerjavo",findingsA:"Ugotovitve za A",findingsB:"Ugotovitve za B",similarities:"Podobnosti in razlike",conclusion:"Sklep",media:"Analiziraj besedilo ali medij",mainIdea:"Glavna misel",passage:"Klju\u010Dni odlomek",explanation:"Moja razlaga",openQuestion:"Odprto vpra\u0161anje",solution:"Dokumentiraj re\u0161itev",known:"Znano in neznano",method:"Metoda",sketch:"Izra\u010Dun ali skica",check:"Preveri rezultat",reflection:"Razmislek o u\u010Denju",understood:"Kaj sem razumel",unsure:"O \u010Dem nisem prepri\u010Dan",nextStep:"Naslednji korak",measurement:"Dodaj meritev",handwriting:"Rokopis",heading:"Naslov",prompt:"Poziv",columns:"Stolpci tabele (lo\u010Dite z |)",moveUp:"Premakni navzgor",moveDown:"Premakni navzdol",remove:"Odstrani",newSection:"Nov razdelek",addSection:"Dodaj razdelek",save:"Shrani predlogo",inputMode:"Na\u010Din vnosa",type:"Tipkaj",pen:"Pero",undo:"Razveljavi potezo",cancel:"Prekli\u010Di",edit:"Uredi predlogo",session:"Opombe se hranijo samo za to sejo."},sv:{notes:"Anteckningar",template:"Anteckningsmall",free:"Fria anteckningar",experiment:"Experimentrapport",researchQuestion:"Forskningsfr\xE5ga",hypothesis:"Hypotes",setup:"Utrustning och metod",observations:"Observationer och m\xE4tningar",evaluation:"Utv\xE4rdering",source:"K\xE4llanalys",origin:"Ursprung",claim:"Huvudp\xE5st\xE5ende",evidence:"Bel\xE4gg",context:"Sammanhang",comparison:"J\xE4mf\xF6relse",criteria:"J\xE4mf\xF6relsekriterier",findingsA:"Resultat f\xF6r A",findingsB:"Resultat f\xF6r B",similarities:"Likheter och skillnader",conclusion:"Slutsats",media:"Analysera text eller media",mainIdea:"Huvudid\xE9",passage:"Nyckelavsnitt",explanation:"Min f\xF6rklaring",openQuestion:"\xD6ppen fr\xE5ga",solution:"Dokumentera en l\xF6sning",known:"K\xE4nt och ok\xE4nt",method:"Metod",sketch:"Ber\xE4kning eller skiss",check:"Kontrollera resultatet",reflection:"L\xE4randereflektion",understood:"Vad jag f\xF6rstod",unsure:"Vad jag \xE4r os\xE4ker p\xE5",nextStep:"N\xE4sta steg",measurement:"L\xE4gg till m\xE4tning",handwriting:"Handskrift",heading:"Rubrik",prompt:"Uppmaning",columns:"Tabellkolumner (separera med |)",moveUp:"Flytta upp",moveDown:"Flytta ned",remove:"Ta bort",newSection:"Ny sektion",addSection:"L\xE4gg till sektion",save:"Spara mall",inputMode:"Inmatningsl\xE4ge",type:"Skriv",pen:"Penna",undo:"\xC5ngra penseldrag",cancel:"Avbryt",edit:"Redigera mall",session:"Anteckningar sparas endast under den h\xE4r sessionen."},nb:{notes:"Notater",template:"Notatmal",free:"Frie notater",experiment:"Eksperimentrapport",researchQuestion:"Forskningssp\xF8rsm\xE5l",hypothesis:"Hypotese",setup:"Oppsett og fremgangsm\xE5te",observations:"Observasjoner og m\xE5linger",evaluation:"Evaluering",source:"Kildeanalyse",origin:"Opprinnelse",claim:"Hovedp\xE5stand",evidence:"Bevis",context:"Kontekst",comparison:"Sammenligning",criteria:"Sammenligningskriterier",findingsA:"Funn for A",findingsB:"Funn for B",similarities:"Likheter og forskjeller",conclusion:"Konklusjon",media:"Analyser tekst eller medier",mainIdea:"Hovedid\xE9",passage:"N\xF8kkelavsnitt",explanation:"Min forklaring",openQuestion:"\xC5pent sp\xF8rsm\xE5l",solution:"Dokumenter en l\xF8sning",known:"Kjent og ukjent",method:"Metode",sketch:"Beregning eller skisse",check:"Kontroller resultatet",reflection:"L\xE6ringsrefleksjon",understood:"Hva jeg forsto",unsure:"Hva jeg er usikker p\xE5",nextStep:"Neste steg",measurement:"Legg til m\xE5ling",handwriting:"H\xE5ndskrift",heading:"Overskrift",prompt:"Ledetekst",columns:"Tabellkolonner (skill med |)",moveUp:"Flytt opp",moveDown:"Flytt ned",remove:"Fjern",newSection:"Ny seksjon",addSection:"Legg til seksjon",save:"Lagre mal",inputMode:"Inndatamodus",type:"Skriv",pen:"Penn",undo:"Angre strek",cancel:"Avbryt",edit:"Rediger mal",session:"Notater lagres bare for denne \xF8kten."},nn:{notes:"Notat",template:"Notatmal",free:"Frie notat",experiment:"Eksperimentrapport",researchQuestion:"Forskningssp\xF8rsm\xE5l",hypothesis:"Hypotese",setup:"Oppsett og framgangsm\xE5te",observations:"Observasjonar og m\xE5lingar",evaluation:"Evaluering",source:"Kjeldeanalyse",origin:"Opphav",claim:"Hovudp\xE5stand",evidence:"Bevis",context:"Kontekst",comparison:"Samanlikning",criteria:"Samanlikningskriterium",findingsA:"Funn for A",findingsB:"Funn for B",similarities:"Likskapar og skilnader",conclusion:"Konklusjon",media:"Analyser tekst eller medium",mainIdea:"Hovudid\xE9",passage:"N\xF8kkelavsnitt",explanation:"Mi forklaring",openQuestion:"Open sp\xF8rsm\xE5l",solution:"Dokumenter ei l\xF8ysing",known:"Kjent og ukjent",method:"Metode",sketch:"Utrekning eller skisse",check:"Kontroller resultatet",reflection:"L\xE6ringsrefleksjon",understood:"Det eg forstod",unsure:"Det eg er usikker p\xE5",nextStep:"Neste steg",measurement:"Legg til m\xE5ling",handwriting:"Handskrift",heading:"Overskrift",prompt:"Oppg\xE5ve",columns:"Tabellkolonnar (skil med |)",moveUp:"Flytt opp",moveDown:"Flytt ned",remove:"Fjern",newSection:"Ny seksjon",addSection:"Legg til seksjon",save:"Lagre mal",inputMode:"Inndatamodus",type:"Skriv",pen:"Penn",undo:"Angre strek",cancel:"Avbryt",edit:"Rediger mal",session:"Notat blir berre tekne vare p\xE5 i denne \xF8kta."},is:{notes:"Gl\xF3sur",template:"Gl\xF3susni\xF0m\xE1t",free:"Frj\xE1lsar gl\xF3sur",experiment:"Tilraunask\xFDrsla",researchQuestion:"Ranns\xF3knarspurning",hypothesis:"Tilg\xE1ta",setup:"Uppsetning og framkv\xE6md",observations:"Athuganir og m\xE6lingar",evaluation:"Mat",source:"Greining heimildar",origin:"Uppruni",claim:"Meginfullyr\xF0ing",evidence:"G\xF6gn",context:"Samhengi",comparison:"Samanbur\xF0ur",criteria:"Samanbur\xF0arvi\xF0mi\xF0",findingsA:"Ni\xF0urst\xF6\xF0ur fyrir A",findingsB:"Ni\xF0urst\xF6\xF0ur fyrir B",similarities:"L\xEDkindi og munur",conclusion:"Ni\xF0ursta\xF0a",media:"Greina texta e\xF0a mi\xF0il",mainIdea:"Meginhugmynd",passage:"Lykilkafli",explanation:"M\xEDn sk\xFDring",openQuestion:"Opin spurning",solution:"Skr\xE1 lausn",known:"\xDEekkt og \xF3\xFEekkt",method:"A\xF0fer\xF0",sketch:"\xDAtreikningur e\xF0a skissa",check:"Athuga ni\xF0urst\xF6\xF0u",reflection:"\xCDgrundun um n\xE1m",understood:"\xDEa\xF0 sem \xE9g skildi",unsure:"\xDEa\xF0 sem \xE9g er \xF3viss um",nextStep:"N\xE6sta skref",measurement:"B\xE6ta vi\xF0 m\xE6lingu",handwriting:"Rith\xF6nd",heading:"Fyrirs\xF6gn",prompt:"Fyrirm\xE6li",columns:"D\xE1lkar t\xF6flu (a\xF0skildu me\xF0 |)",moveUp:"F\xE6ra upp",moveDown:"F\xE6ra ni\xF0ur",remove:"Fjarl\xE6gja",newSection:"N\xFDr kafli",addSection:"B\xE6ta vi\xF0 kafla",save:"Vista sni\xF0m\xE1t",inputMode:"Inntakshamur",type:"Skrifa",pen:"Penni",undo:"Afturkalla strok",cancel:"H\xE6tta vi\xF0",edit:"Breyta sni\xF0m\xE1ti",session:"Gl\xF3sur eru a\xF0eins var\xF0veittar \xED \xFEessari lotu."},uk:{notes:"\u041D\u043E\u0442\u0430\u0442\u043A\u0438",template:"\u0428\u0430\u0431\u043B\u043E\u043D \u043D\u043E\u0442\u0430\u0442\u043E\u043A",free:"\u0412\u0456\u043B\u044C\u043D\u0456 \u043D\u043E\u0442\u0430\u0442\u043A\u0438",experiment:"\u0417\u0432\u0456\u0442 \u043F\u0440\u043E \u0435\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442",researchQuestion:"\u0414\u043E\u0441\u043B\u0456\u0434\u043D\u0438\u0446\u044C\u043A\u0435 \u043F\u0438\u0442\u0430\u043D\u043D\u044F",hypothesis:"\u0413\u0456\u043F\u043E\u0442\u0435\u0437\u0430",setup:"\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F \u0442\u0430 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u0430",observations:"\u0421\u043F\u043E\u0441\u0442\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F \u0442\u0430 \u0432\u0438\u043C\u0456\u0440\u044E\u0432\u0430\u043D\u043D\u044F",evaluation:"\u041E\u0446\u0456\u043D\u044E\u0432\u0430\u043D\u043D\u044F",source:"\u0410\u043D\u0430\u043B\u0456\u0437 \u0434\u0436\u0435\u0440\u0435\u043B\u0430",origin:"\u041F\u043E\u0445\u043E\u0434\u0436\u0435\u043D\u043D\u044F",claim:"\u0413\u043E\u043B\u043E\u0432\u043D\u0435 \u0442\u0432\u0435\u0440\u0434\u0436\u0435\u043D\u043D\u044F",evidence:"\u0414\u043E\u043A\u0430\u0437\u0438",context:"\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442",comparison:"\u041F\u043E\u0440\u0456\u0432\u043D\u044F\u043D\u043D\u044F",criteria:"\u041A\u0440\u0438\u0442\u0435\u0440\u0456\u0457 \u043F\u043E\u0440\u0456\u0432\u043D\u044F\u043D\u043D\u044F",findingsA:"\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0438 \u0434\u043B\u044F A",findingsB:"\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0438 \u0434\u043B\u044F B",similarities:"\u041F\u043E\u0434\u0456\u0431\u043D\u043E\u0441\u0442\u0456 \u0442\u0430 \u0432\u0456\u0434\u043C\u0456\u043D\u043D\u043E\u0441\u0442\u0456",conclusion:"\u0412\u0438\u0441\u043D\u043E\u0432\u043E\u043A",media:"\u0410\u043D\u0430\u043B\u0456\u0437 \u0442\u0435\u043A\u0441\u0442\u0443 \u0430\u0431\u043E \u043C\u0435\u0434\u0456\u0430",mainIdea:"\u0413\u043E\u043B\u043E\u0432\u043D\u0430 \u0434\u0443\u043C\u043A\u0430",passage:"\u041A\u043B\u044E\u0447\u043E\u0432\u0438\u0439 \u0443\u0440\u0438\u0432\u043E\u043A",explanation:"\u041C\u043E\u0454 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u043D\u044F",openQuestion:"\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0435 \u043F\u0438\u0442\u0430\u043D\u043D\u044F",solution:"\u0417\u0430\u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0443\u0432\u0430\u0442\u0438 \u0440\u043E\u0437\u0432\u2019\u044F\u0437\u043E\u043A",known:"\u0412\u0456\u0434\u043E\u043C\u0435 \u0439 \u043D\u0435\u0432\u0456\u0434\u043E\u043C\u0435",method:"\u041C\u0435\u0442\u043E\u0434",sketch:"\u041E\u0431\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044F \u0430\u0431\u043E \u0435\u0441\u043A\u0456\u0437",check:"\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0438\u0442\u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442",reflection:"\u0420\u0435\u0444\u043B\u0435\u043A\u0441\u0456\u044F \u043D\u0430\u0432\u0447\u0430\u043D\u043D\u044F",understood:"\u0429\u043E \u044F \u0437\u0440\u043E\u0437\u0443\u043C\u0456\u0432",unsure:"\u0423 \u0447\u043E\u043C\u0443 \u044F \u043D\u0435 \u0432\u043F\u0435\u0432\u043D\u0435\u043D\u0438\u0439",nextStep:"\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043A\u0440\u043E\u043A",measurement:"\u0414\u043E\u0434\u0430\u0442\u0438 \u0432\u0438\u043C\u0456\u0440\u044E\u0432\u0430\u043D\u043D\u044F",handwriting:"\u0420\u0443\u043A\u043E\u043F\u0438\u0441",heading:"\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",prompt:"\u041F\u0456\u0434\u043A\u0430\u0437\u043A\u0430",columns:"\u0421\u0442\u043E\u0432\u043F\u0446\u0456 \u0442\u0430\u0431\u043B\u0438\u0446\u0456 (\u0440\u043E\u0437\u0434\u0456\u043B\u044F\u0439\u0442\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u043C |)",moveUp:"\u041F\u0435\u0440\u0435\u043C\u0456\u0441\u0442\u0438\u0442\u0438 \u0432\u0433\u043E\u0440\u0443",moveDown:"\u041F\u0435\u0440\u0435\u043C\u0456\u0441\u0442\u0438\u0442\u0438 \u0432\u043D\u0438\u0437",remove:"\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438",newSection:"\u041D\u043E\u0432\u0438\u0439 \u0440\u043E\u0437\u0434\u0456\u043B",addSection:"\u0414\u043E\u0434\u0430\u0442\u0438 \u0440\u043E\u0437\u0434\u0456\u043B",save:"\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438 \u0448\u0430\u0431\u043B\u043E\u043D",inputMode:"\u0420\u0435\u0436\u0438\u043C \u0432\u0432\u0435\u0434\u0435\u043D\u043D\u044F",type:"\u0414\u0440\u0443\u043A\u0443\u0432\u0430\u0442\u0438",pen:"\u041F\u0435\u0440\u043E",undo:"\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438 \u0448\u0442\u0440\u0438\u0445",cancel:"\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438",edit:"\u0420\u0435\u0434\u0430\u0433\u0443\u0432\u0430\u0442\u0438 \u0448\u0430\u0431\u043B\u043E\u043D",session:"\u041D\u043E\u0442\u0430\u0442\u043A\u0438 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0442\u044C\u0441\u044F \u043B\u0438\u0448\u0435 \u043F\u0440\u043E\u0442\u044F\u0433\u043E\u043C \u0446\u044C\u043E\u0433\u043E \u0441\u0435\u0430\u043D\u0441\u0443."},sr:{notes:"\u0411\u0435\u043B\u0435\u0448\u043A\u0435",template:"\u0428\u0430\u0431\u043B\u043E\u043D \u0431\u0435\u043B\u0435\u0448\u043A\u0438",free:"\u0421\u043B\u043E\u0431\u043E\u0434\u043D\u0435 \u0431\u0435\u043B\u0435\u0448\u043A\u0435",experiment:"\u0418\u0437\u0432\u0435\u0448\u0442\u0430\u0458 \u043E \u0435\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\u0443",researchQuestion:"\u0418\u0441\u0442\u0440\u0430\u0436\u0438\u0432\u0430\u0447\u043A\u043E \u043F\u0438\u0442\u0430\u045A\u0435",hypothesis:"\u0425\u0438\u043F\u043E\u0442\u0435\u0437\u0430",setup:"\u041F\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u0438 \u043F\u043E\u0441\u0442\u0443\u043F\u0430\u043A",observations:"\u0417\u0430\u043F\u0430\u0436\u0430\u045A\u0430 \u0438 \u043C\u0435\u0440\u0435\u045A\u0430",evaluation:"\u041F\u0440\u043E\u0446\u0435\u043D\u0430",source:"\u0410\u043D\u0430\u043B\u0438\u0437\u0430 \u0438\u0437\u0432\u043E\u0440\u0430",origin:"\u041F\u043E\u0440\u0435\u043A\u043B\u043E",claim:"\u0413\u043B\u0430\u0432\u043D\u0430 \u0442\u0432\u0440\u0434\u045A\u0430",evidence:"\u0414\u043E\u043A\u0430\u0437\u0438",context:"\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442",comparison:"\u041F\u043E\u0440\u0435\u0452\u0435\u045A\u0435",criteria:"\u041A\u0440\u0438\u0442\u0435\u0440\u0438\u0458\u0443\u043C\u0438 \u043F\u043E\u0440\u0435\u0452\u0435\u045A\u0430",findingsA:"\u041D\u0430\u043B\u0430\u0437\u0438 \u0437\u0430 A",findingsB:"\u041D\u0430\u043B\u0430\u0437\u0438 \u0437\u0430 B",similarities:"\u0421\u043B\u0438\u0447\u043D\u043E\u0441\u0442\u0438 \u0438 \u0440\u0430\u0437\u043B\u0438\u043A\u0435",conclusion:"\u0417\u0430\u043A\u0459\u0443\u0447\u0430\u043A",media:"\u0410\u043D\u0430\u043B\u0438\u0437\u0438\u0440\u0430\u0458 \u0442\u0435\u043A\u0441\u0442 \u0438\u043B\u0438 \u043C\u0435\u0434\u0438\u0458",mainIdea:"\u0413\u043B\u0430\u0432\u043D\u0430 \u0438\u0434\u0435\u0458\u0430",passage:"\u041A\u0459\u0443\u0447\u043D\u0438 \u043E\u0434\u043B\u043E\u043C\u0430\u043A",explanation:"\u041C\u043E\u0458\u0435 \u043E\u0431\u0458\u0430\u0448\u045A\u0435\u045A\u0435",openQuestion:"\u041E\u0442\u0432\u043E\u0440\u0435\u043D\u043E \u043F\u0438\u0442\u0430\u045A\u0435",solution:"\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0443\u0458 \u0440\u0435\u0448\u0435\u045A\u0435",known:"\u041F\u043E\u0437\u043D\u0430\u0442\u043E \u0438 \u043D\u0435\u043F\u043E\u0437\u043D\u0430\u0442\u043E",method:"\u041C\u0435\u0442\u043E\u0434",sketch:"\u0420\u0430\u0447\u0443\u043D \u0438\u043B\u0438 \u0441\u043A\u0438\u0446\u0430",check:"\u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u0440\u0435\u0437\u0443\u043B\u0442\u0430\u0442",reflection:"\u041E\u0441\u0432\u0440\u0442 \u043D\u0430 \u0443\u0447\u0435\u045A\u0435",understood:"\u0428\u0442\u0430 \u0441\u0430\u043C \u0440\u0430\u0437\u0443\u043C\u0435\u043E",unsure:"\u0423 \u0448\u0442\u0430 \u043D\u0438\u0441\u0430\u043C \u0441\u0438\u0433\u0443\u0440\u0430\u043D",nextStep:"\u0421\u043B\u0435\u0434\u0435\u045B\u0438 \u043A\u043E\u0440\u0430\u043A",measurement:"\u0414\u043E\u0434\u0430\u0458 \u043C\u0435\u0440\u0435\u045A\u0435",handwriting:"\u0420\u0443\u043A\u043E\u043F\u0438\u0441",heading:"\u041D\u0430\u0441\u043B\u043E\u0432",prompt:"\u0423\u043F\u0443\u0442\u0441\u0442\u0432\u043E",columns:"\u041A\u043E\u043B\u043E\u043D\u0435 \u0442\u0430\u0431\u0435\u043B\u0435 (\u0440\u0430\u0437\u0434\u0432\u043E\u0458\u0438\u0442\u0435 \u0437\u043D\u0430\u043A\u043E\u043C |)",moveUp:"\u041F\u043E\u043C\u0435\u0440\u0438 \u043D\u0430\u0433\u043E\u0440\u0435",moveDown:"\u041F\u043E\u043C\u0435\u0440\u0438 \u043D\u0430\u0434\u043E\u043B\u0435",remove:"\u0423\u043A\u043B\u043E\u043D\u0438",newSection:"\u041D\u043E\u0432\u0438 \u043E\u0434\u0435\u0459\u0430\u043A",addSection:"\u0414\u043E\u0434\u0430\u0458 \u043E\u0434\u0435\u0459\u0430\u043A",save:"\u0421\u0430\u0447\u0443\u0432\u0430\u0458 \u0448\u0430\u0431\u043B\u043E\u043D",inputMode:"\u0420\u0435\u0436\u0438\u043C \u0443\u043D\u043E\u0441\u0430",type:"\u041A\u0443\u0446\u0430\u045A\u0435",pen:"\u041E\u043B\u043E\u0432\u043A\u0430",undo:"\u041E\u043F\u043E\u0437\u043E\u0432\u0438 \u043F\u043E\u0442\u0435\u0437",cancel:"\u041E\u0442\u043A\u0430\u0436\u0438",edit:"\u0423\u0440\u0435\u0434\u0438 \u0448\u0430\u0431\u043B\u043E\u043D",session:"\u0411\u0435\u043B\u0435\u0448\u043A\u0435 \u0441\u0435 \u0447\u0443\u0432\u0430\u0458\u0443 \u0441\u0430\u043C\u043E \u0442\u043E\u043A\u043E\u043C \u043E\u0432\u0435 \u0441\u0435\u0441\u0438\u0458\u0435."},sq:{notes:"Sh\xEBnime",template:"Model sh\xEBnimesh",free:"Sh\xEBnime t\xEB lira",experiment:"Raport eksperimenti",researchQuestion:"Pyetje k\xEBrkimore",hypothesis:"Hipotez\xEB",setup:"Konfigurimi dhe procedura",observations:"V\xEBzhgime dhe matje",evaluation:"Vler\xEBsim",source:"Analiz\xEB e burimit",origin:"Origjina",claim:"Pretendimi kryesor",evidence:"Prova",context:"Konteksti",comparison:"Krahasim",criteria:"Kriteret e krahasimit",findingsA:"Gjetjet p\xEBr A",findingsB:"Gjetjet p\xEBr B",similarities:"Ngjashm\xEBri dhe dallime",conclusion:"P\xEBrfundim",media:"Analizo tekst ose media",mainIdea:"Ideja kryesore",passage:"Pasazhi ky\xE7",explanation:"Shpjegimi im",openQuestion:"Pyetje e hapur",solution:"Dokumento nj\xEB zgjidhje",known:"T\xEB njohura dhe t\xEB panjohura",method:"Metod\xEB",sketch:"Llogaritje ose skic\xEB",check:"Kontrollo rezultatin",reflection:"Reflektim mbi t\xEB nx\xEBnit",understood:"\xC7far\xEB kuptova",unsure:"P\xEBr \xE7far\xEB nuk jam i sigurt",nextStep:"Hapi tjet\xEBr",measurement:"Shto matje",handwriting:"Shkrim dore",heading:"Titull",prompt:"K\xEBrkes\xEB",columns:"Kolonat e tabel\xEBs (ndaji me |)",moveUp:"L\xEBviz lart",moveDown:"L\xEBviz posht\xEB",remove:"Hiq",newSection:"Seksion i ri",addSection:"Shto seksion",save:"Ruaj modelin",inputMode:"Modaliteti i hyrjes",type:"Shkruaj",pen:"Stilolaps",undo:"Zhb\xEBj vij\xEBn",cancel:"Anulo",edit:"Redakto modelin",session:"Sh\xEBnimet ruhen vet\xEBm p\xEBr k\xEBt\xEB sesion."},mk:{notes:"\u0411\u0435\u043B\u0435\u0448\u043A\u0438",template:"\u0428\u0430\u0431\u043B\u043E\u043D \u0437\u0430 \u0431\u0435\u043B\u0435\u0448\u043A\u0438",free:"\u0421\u043B\u043E\u0431\u043E\u0434\u043D\u0438 \u0431\u0435\u043B\u0435\u0448\u043A\u0438",experiment:"\u0418\u0437\u0432\u0435\u0448\u0442\u0430\u0458 \u043E\u0434 \u0435\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442",researchQuestion:"\u0418\u0441\u0442\u0440\u0430\u0436\u0443\u0432\u0430\u0447\u043A\u043E \u043F\u0440\u0430\u0448\u0430\u045A\u0435",hypothesis:"\u0425\u0438\u043F\u043E\u0442\u0435\u0437\u0430",setup:"\u041F\u043E\u0441\u0442\u0430\u0432\u0443\u0432\u0430\u045A\u0435 \u0438 \u043F\u043E\u0441\u0442\u0430\u043F\u043A\u0430",observations:"\u041D\u0430\u0431\u0459\u0443\u0434\u0443\u0432\u0430\u045A\u0430 \u0438 \u043C\u0435\u0440\u0435\u045A\u0430",evaluation:"\u0415\u0432\u0430\u043B\u0443\u0430\u0446\u0438\u0458\u0430",source:"\u0410\u043D\u0430\u043B\u0438\u0437\u0430 \u043D\u0430 \u0438\u0437\u0432\u043E\u0440",origin:"\u041F\u043E\u0442\u0435\u043A\u043B\u043E",claim:"\u0413\u043B\u0430\u0432\u043D\u043E \u0442\u0432\u0440\u0434\u0435\u045A\u0435",evidence:"\u0414\u043E\u043A\u0430\u0437\u0438",context:"\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442",comparison:"\u0421\u043F\u043E\u0440\u0435\u0434\u0431\u0430",criteria:"\u041A\u0440\u0438\u0442\u0435\u0440\u0438\u0443\u043C\u0438 \u0437\u0430 \u0441\u043F\u043E\u0440\u0435\u0434\u0431\u0430",findingsA:"\u041D\u0430\u043E\u0434\u0438 \u0437\u0430 A",findingsB:"\u041D\u0430\u043E\u0434\u0438 \u0437\u0430 B",similarities:"\u0421\u043B\u0438\u0447\u043D\u043E\u0441\u0442\u0438 \u0438 \u0440\u0430\u0437\u043B\u0438\u043A\u0438",conclusion:"\u0417\u0430\u043A\u043B\u0443\u0447\u043E\u043A",media:"\u0410\u043D\u0430\u043B\u0438\u0437\u0438\u0440\u0430\u0458 \u0442\u0435\u043A\u0441\u0442 \u0438\u043B\u0438 \u043C\u0435\u0434\u0438\u0443\u043C",mainIdea:"\u0413\u043B\u0430\u0432\u043D\u0430 \u0438\u0434\u0435\u0458\u0430",passage:"\u041A\u043B\u0443\u0447\u0435\u043D \u043F\u0430\u0441\u0443\u0441",explanation:"\u041C\u043E\u0435 \u043E\u0431\u0458\u0430\u0441\u043D\u0443\u0432\u0430\u045A\u0435",openQuestion:"\u041E\u0442\u0432\u043E\u0440\u0435\u043D\u043E \u043F\u0440\u0430\u0448\u0430\u045A\u0435",solution:"\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0438\u0440\u0430\u0458 \u0440\u0435\u0448\u0435\u043D\u0438\u0435",known:"\u041F\u043E\u0437\u043D\u0430\u0442\u043E \u0438 \u043D\u0435\u043F\u043E\u0437\u043D\u0430\u0442\u043E",method:"\u041C\u0435\u0442\u043E\u0434",sketch:"\u041F\u0440\u0435\u0441\u043C\u0435\u0442\u043A\u0430 \u0438\u043B\u0438 \u0441\u043A\u0438\u0446\u0430",check:"\u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u0433\u043E \u0440\u0435\u0437\u0443\u043B\u0442\u0430\u0442\u043E\u0442",reflection:"\u041E\u0441\u0432\u0440\u0442 \u043D\u0430 \u0443\u0447\u0435\u045A\u0435\u0442\u043E",understood:"\u0428\u0442\u043E \u0440\u0430\u0437\u0431\u0440\u0430\u0432",unsure:"\u0417\u0430 \u0448\u0442\u043E \u043D\u0435 \u0441\u0443\u043C \u0441\u0438\u0433\u0443\u0440\u0435\u043D",nextStep:"\u0421\u043B\u0435\u0434\u0435\u043D \u0447\u0435\u043A\u043E\u0440",measurement:"\u0414\u043E\u0434\u0430\u0458 \u043C\u0435\u0440\u0435\u045A\u0435",handwriting:"\u0420\u0430\u043A\u043E\u043F\u0438\u0441",heading:"\u041D\u0430\u0441\u043B\u043E\u0432",prompt:"\u041F\u043E\u0442\u0441\u0435\u0442\u043D\u0438\u043A",columns:"\u041A\u043E\u043B\u043E\u043D\u0438 \u043D\u0430 \u0442\u0430\u0431\u0435\u043B\u0430\u0442\u0430 (\u0440\u0430\u0437\u0434\u0432\u043E\u0458\u0442\u0435 \u0441\u043E |)",moveUp:"\u041F\u0440\u0435\u043C\u0435\u0441\u0442\u0438 \u043D\u0430\u0433\u043E\u0440\u0435",moveDown:"\u041F\u0440\u0435\u043C\u0435\u0441\u0442\u0438 \u043D\u0430\u0434\u043E\u043B\u0443",remove:"\u041E\u0442\u0441\u0442\u0440\u0430\u043D\u0438",newSection:"\u041D\u043E\u0432 \u0434\u0435\u043B",addSection:"\u0414\u043E\u0434\u0430\u0458 \u0434\u0435\u043B",save:"\u0417\u0430\u0447\u0443\u0432\u0430\u0458 \u0448\u0430\u0431\u043B\u043E\u043D",inputMode:"\u0420\u0435\u0436\u0438\u043C \u043D\u0430 \u0432\u043D\u0435\u0441\u0443\u0432\u0430\u045A\u0435",type:"\u041F\u0438\u0448\u0443\u0432\u0430\u045A\u0435",pen:"\u041F\u0435\u043D\u043A\u0430\u043B\u043E",undo:"\u0412\u0440\u0430\u0442\u0438 \u043F\u043E\u0442\u0435\u0433",cancel:"\u041E\u0442\u043A\u0430\u0436\u0438",edit:"\u0423\u0440\u0435\u0434\u0438 \u0448\u0430\u0431\u043B\u043E\u043D",session:"\u0411\u0435\u043B\u0435\u0448\u043A\u0438\u0442\u0435 \u0441\u0435 \u0447\u0443\u0432\u0430\u0430\u0442 \u0441\u0430\u043C\u043E \u0437\u0430 \u043E\u0432\u0430\u0430 \u0441\u0435\u0441\u0438\u0458\u0430."},bs:{notes:"Bilje\u0161ke",template:"Predlo\u017Eak bilje\u0161ki",free:"Slobodne bilje\u0161ke",experiment:"Izvje\u0161taj o eksperimentu",researchQuestion:"Istra\u017Eiva\u010Dko pitanje",hypothesis:"Hipoteza",setup:"Postavka i postupak",observations:"Zapa\u017Eanja i mjerenja",evaluation:"Evaluacija",source:"Analiza izvora",origin:"Porijeklo",claim:"Glavna tvrdnja",evidence:"Dokazi",context:"Kontekst",comparison:"Pore\u0111enje",criteria:"Kriteriji pore\u0111enja",findingsA:"Nalazi za A",findingsB:"Nalazi za B",similarities:"Sli\u010Dnosti i razlike",conclusion:"Zaklju\u010Dak",media:"Analiziraj tekst ili medij",mainIdea:"Glavna ideja",passage:"Klju\u010Dni odlomak",explanation:"Moje obja\u0161njenje",openQuestion:"Otvoreno pitanje",solution:"Dokumentuj rje\u0161enje",known:"Poznato i nepoznato",method:"Metoda",sketch:"Izra\u010Dun ili skica",check:"Provjeri rezultat",reflection:"Osvrt na u\u010Denje",understood:"\u0160ta sam razumio",unsure:"U \u0161ta nisam siguran",nextStep:"Sljede\u0107i korak",measurement:"Dodaj mjerenje",handwriting:"Rukopis",heading:"Naslov",prompt:"Upit",columns:"Kolone tabele (odvoji znakom |)",moveUp:"Pomjeri gore",moveDown:"Pomjeri dolje",remove:"Ukloni",newSection:"Nova sekcija",addSection:"Dodaj sekciju",save:"Sa\u010Duvaj predlo\u017Eak",inputMode:"Na\u010Din unosa",type:"Kucaj",pen:"Olovka",undo:"Poni\u0161ti potez",cancel:"Otka\u017Ei",edit:"Uredi predlo\u017Eak",session:"Bilje\u0161ke se \u010Duvaju samo tokom ove sesije."},cnr:{notes:"Bilje\u0161ke",template:"Predlo\u017Eak bilje\u0161ki",free:"Slobodne bilje\u0161ke",experiment:"Izvje\u0161taj o eksperimentu",researchQuestion:"Istra\u017Eiva\u010Dko pitanje",hypothesis:"Hipoteza",setup:"Postavka i postupak",observations:"Zapa\u017Eanja i mjerenja",evaluation:"Evaluacija",source:"Analiza izvora",origin:"Porijeklo",claim:"Glavna tvrdnja",evidence:"Dokazi",context:"Kontekst",comparison:"Pore\u0111enje",criteria:"Kriteriji pore\u0111enja",findingsA:"Nalazi za A",findingsB:"Nalazi za B",similarities:"Sli\u010Dnosti i razlike",conclusion:"Zaklju\u010Dak",media:"Analiziraj tekst ili medij",mainIdea:"Glavna ideja",passage:"Klju\u010Dni odlomak",explanation:"Moje obja\u0161njenje",openQuestion:"Otvoreno pitanje",solution:"Dokumentuj rje\u0161enje",known:"Poznato i nepoznato",method:"Metoda",sketch:"Izra\u010Dun ili skica",check:"Provjeri rezultat",reflection:"Osvrt na u\u010Denje",understood:"\u0160ta sam razumio",unsure:"U \u0161ta nisam siguran",nextStep:"Sljede\u0107i korak",measurement:"Dodaj mjerenje",handwriting:"Rukopis",heading:"Naslov",prompt:"Upit",columns:"Kolone tabele (odvoji znakom |)",moveUp:"Pomjeri gore",moveDown:"Pomjeri dolje",remove:"Ukloni",newSection:"Nova sekcija",addSection:"Dodaj sekciju",save:"Sa\u010Duvaj predlo\u017Eak",inputMode:"Na\u010Din unosa",type:"Kucaj",pen:"Olovka",undo:"Poni\u0161ti potez",cancel:"Otka\u017Ei",edit:"Uredi predlo\u017Eak",session:"Bilje\u0161ke se \u010Duvaju samo tokom ove sesije."},lb:{notes:"Notizen",template:"Notizenvorlag",free:"Fr\xE4i Notizen",experiment:"Experimentbericht",researchQuestion:"Fuerschungsfro",hypothesis:"Hypothees",setup:"Opbau a Prozedur",observations:"Observatiounen a Miessungen",evaluation:"Bew\xE4ertung",source:"Quellenanalys",origin:"Urspronk",claim:"Haaptbehaaptung",evidence:"Beweiser",context:"Kontext",comparison:"Verglach",criteria:"Vergl\xE4ichskritt\xE4ren",findingsA:"Erkenntnesser fir A",findingsB:"Erkenntnesser fir B",similarities:"\xC4hnlechkeeten an \xCBnnerscheeder",conclusion:"Conclusioun",media:"Text oder Medien analys\xE9ieren",mainIdea:"Haaptiddi",passage:"Schl\xEBsselpassage",explanation:"Meng Erkl\xE4rung",openQuestion:"Oppen Fro",solution:"Eng L\xE9isung dokument\xE9ieren",known:"Bekannt an onbekannt",method:"Method",sketch:"Berechnung oder Skizz",check:"Resultat iwwerpr\xE9iwen",reflection:"L\xE9ierreflexioun",understood:"Wat ech verstanen hunn",unsure:"Wat mir net kloer ass",nextStep:"N\xE4chste Schr\xEBtt",measurement:"Miessung derb\xE4isetzen",handwriting:"Handschr\xEBft",heading:"Iwwerschr\xEBft",prompt:"Ufro",columns:"Tabellspalten (mat | trennen)",moveUp:"No uewen r\xE9ckelen",moveDown:"No \xEBnnen r\xE9ckelen",remove:"Ewechhuelen",newSection:"Neien Abschnitt",addSection:"Abschnitt derb\xE4isetzen",save:"Virlag sp\xE4icheren",inputMode:"Agabemodus",type:"Tippen",pen:"St\xEBft",undo:"Str\xE9ch r\xE9ckg\xE4ngeg maachen",cancel:"Ofbriechen",edit:"Virlag \xE4nneren",session:"Notize ginn n\xEBmme fir d\xEBs Sessioun gesp\xE4ichert."},be:{notes:"\u041D\u0430\u0442\u0430\u0442\u043A\u0456",template:"\u0428\u0430\u0431\u043B\u043E\u043D \u043D\u0430\u0442\u0430\u0442\u0430\u043A",free:"\u0421\u0432\u0430\u0431\u043E\u0434\u043D\u044B\u044F \u043D\u0430\u0442\u0430\u0442\u043A\u0456",experiment:"\u0421\u043F\u0440\u0430\u0432\u0430\u0437\u0434\u0430\u0447\u0430 \u043F\u0440\u0430 \u044D\u043A\u0441\u043F\u0435\u0440\u044B\u043C\u0435\u043D\u0442",researchQuestion:"\u0414\u0430\u0441\u043B\u0435\u0434\u0447\u0430\u0435 \u043F\u044B\u0442\u0430\u043D\u043D\u0435",hypothesis:"\u0413\u0456\u043F\u043E\u0442\u044D\u0437\u0430",setup:"\u041F\u0430\u0434\u0440\u044B\u0445\u0442\u043E\u045E\u043A\u0430 \u0456 \u043F\u0440\u0430\u0446\u044D\u0434\u0443\u0440\u0430",observations:"\u041D\u0430\u0437\u0456\u0440\u0430\u043D\u043D\u0456 \u0456 \u0432\u044B\u043C\u044F\u0440\u044D\u043D\u043D\u0456",evaluation:"\u0410\u0446\u044D\u043D\u043A\u0430",source:"\u0410\u043D\u0430\u043B\u0456\u0437 \u043A\u0440\u044B\u043D\u0456\u0446\u044B",origin:"\u041F\u0430\u0445\u043E\u0434\u0436\u0430\u043D\u043D\u0435",claim:"\u0413\u0430\u043B\u043E\u045E\u043D\u0430\u0435 \u0441\u0446\u0432\u044F\u0440\u0434\u0436\u044D\u043D\u043D\u0435",evidence:"\u0414\u043E\u043A\u0430\u0437\u044B",context:"\u041A\u0430\u043D\u0442\u044D\u043A\u0441\u0442",comparison:"\u041F\u0430\u0440\u0430\u045E\u043D\u0430\u043D\u043D\u0435",criteria:"\u041A\u0440\u044B\u0442\u044D\u0440\u044B\u0456 \u043F\u0430\u0440\u0430\u045E\u043D\u0430\u043D\u043D\u044F",findingsA:"\u0412\u044B\u043D\u0456\u043A\u0456 \u0434\u043B\u044F A",findingsB:"\u0412\u044B\u043D\u0456\u043A\u0456 \u0434\u043B\u044F B",similarities:"\u041F\u0430\u0434\u0430\u0431\u0435\u043D\u0441\u0442\u0432\u044B \u0456 \u0430\u0434\u0440\u043E\u0437\u043D\u0435\u043D\u043D\u0456",conclusion:"\u0412\u044B\u0441\u043D\u043E\u0432\u0430",media:"\u0410\u043D\u0430\u043B\u0456\u0437 \u0442\u044D\u043A\u0441\u0442\u0443 \u0430\u0431\u043E \u043C\u0435\u0434\u044B\u044F",mainIdea:"\u0413\u0430\u043B\u043E\u045E\u043D\u0430\u044F \u0434\u0443\u043C\u043A\u0430",passage:"\u041A\u043B\u044E\u0447\u0430\u0432\u044B \u045E\u0440\u044B\u0432\u0430\u043A",explanation:"\u041C\u0430\u0451 \u0442\u043B\u0443\u043C\u0430\u0447\u044D\u043D\u043D\u0435",openQuestion:"\u0410\u0434\u043A\u0440\u044B\u0442\u0430\u0435 \u043F\u044B\u0442\u0430\u043D\u043D\u0435",solution:"\u0417\u0430\u0434\u0430\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0432\u0430\u0446\u044C \u0440\u0430\u0448\u044D\u043D\u043D\u0435",known:"\u0412\u044F\u0434\u043E\u043C\u0430\u0435 \u0456 \u043D\u0435\u0432\u044F\u0434\u043E\u043C\u0430\u0435",method:"\u041C\u0435\u0442\u0430\u0434",sketch:"\u0420\u0430\u0437\u043B\u0456\u043A \u0430\u0431\u043E \u044D\u0441\u043A\u0456\u0437",check:"\u041F\u0440\u0430\u0432\u0435\u0440\u044B\u0446\u044C \u0432\u044B\u043D\u0456\u043A",reflection:"\u0420\u044D\u0444\u043B\u0435\u043A\u0441\u0456\u044F \u043D\u0430\u0432\u0443\u0447\u0430\u043D\u043D\u044F",understood:"\u0428\u0442\u043E \u044F \u0437\u0440\u0430\u0437\u0443\u043C\u0435\u045E",unsure:"\u0423 \u0447\u044B\u043C \u044F \u043D\u0435 \u045E\u043F\u044D\u045E\u043D\u0435\u043D\u044B",nextStep:"\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u044B \u043A\u0440\u043E\u043A",measurement:"\u0414\u0430\u0434\u0430\u0446\u044C \u0432\u044B\u043C\u044F\u0440\u044D\u043D\u043D\u0435",handwriting:"\u0420\u0443\u043A\u0430\u043F\u0456\u0441",heading:"\u0417\u0430\u0433\u0430\u043B\u043E\u0432\u0430\u043A",prompt:"\u041F\u0430\u0434\u043A\u0430\u0437\u043A\u0430",columns:"\u0421\u043B\u0443\u043F\u043A\u0456 \u0442\u0430\u0431\u043B\u0456\u0446\u044B (\u043F\u0430\u0434\u0437\u044F\u043B\u044F\u0439\u0446\u0435 \u0441\u0456\u043C\u0432\u0430\u043B\u0430\u043C |)",moveUp:"\u041F\u0435\u0440\u0430\u043C\u044F\u0441\u0446\u0456\u0446\u044C \u0443\u0432\u0435\u0440\u0445",moveDown:"\u041F\u0435\u0440\u0430\u043C\u044F\u0441\u0446\u0456\u0446\u044C \u0443\u043D\u0456\u0437",remove:"\u0412\u044B\u0434\u0430\u043B\u0456\u0446\u044C",newSection:"\u041D\u043E\u0432\u044B \u0440\u0430\u0437\u0434\u0437\u0435\u043B",addSection:"\u0414\u0430\u0434\u0430\u0446\u044C \u0440\u0430\u0437\u0434\u0437\u0435\u043B",save:"\u0417\u0430\u0445\u0430\u0432\u0430\u0446\u044C \u0448\u0430\u0431\u043B\u043E\u043D",inputMode:"\u0420\u044D\u0436\u044B\u043C \u0443\u0432\u043E\u0434\u0443",type:"\u0414\u0440\u0443\u043A\u0430\u0432\u0430\u0446\u044C",pen:"\u041F\u044F\u0440\u043E",undo:"\u0410\u0434\u043C\u044F\u043D\u0456\u0446\u044C \u0448\u0442\u0440\u044B\u0445",cancel:"\u0421\u043A\u0430\u0441\u0430\u0432\u0430\u0446\u044C",edit:"\u0420\u044D\u0434\u0430\u0433\u0430\u0432\u0430\u0446\u044C \u0448\u0430\u0431\u043B\u043E\u043D",session:"\u041D\u0430\u0442\u0430\u0442\u043A\u0456 \u0437\u0430\u0445\u043E\u045E\u0432\u0430\u044E\u0446\u0446\u0430 \u0442\u043E\u043B\u044C\u043A\u0456 \u043D\u0430 \u043F\u0440\u0430\u0446\u044F\u0433\u0443 \u0433\u044D\u0442\u0430\u0433\u0430 \u0441\u0435\u0430\u043D\u0441\u0430."},ca:{notes:"Notes",template:"Plantilla de notes",free:"Notes lliures",experiment:"Informe d'experiment",researchQuestion:"Pregunta de recerca",hypothesis:"Hip\xF2tesi",setup:"Preparaci\xF3 i procediment",observations:"Observacions i mesures",evaluation:"Avaluaci\xF3",source:"An\xE0lisi de la font",origin:"Origen",claim:"Afirmaci\xF3 principal",evidence:"Proves",context:"Context",comparison:"Comparaci\xF3",criteria:"Criteris de comparaci\xF3",findingsA:"Resultats per a A",findingsB:"Resultats per a B",similarities:"Similituds i difer\xE8ncies",conclusion:"Conclusi\xF3",media:"Analitza text o contingut multim\xE8dia",mainIdea:"Idea principal",passage:"Fragment clau",explanation:"La meva explicaci\xF3",openQuestion:"Pregunta oberta",solution:"Documenta una soluci\xF3",known:"Conegut i desconegut",method:"M\xE8tode",sketch:"C\xE0lcul o esb\xF3s",check:"Comprova el resultat",reflection:"Reflexi\xF3 sobre l'aprenentatge",understood:"Qu\xE8 he ent\xE8s",unsure:"Qu\xE8 no tinc clar",nextStep:"Pas seg\xFCent",measurement:"Afegeix una mesura",handwriting:"Escriptura a m\xE0",heading:"Encap\xE7alament",prompt:"Indicaci\xF3",columns:"Columnes de la taula (separa-les amb |)",moveUp:"Mou amunt",moveDown:"Mou avall",remove:"Elimina",newSection:"Secci\xF3 nova",addSection:"Afegeix una secci\xF3",save:"Desa la plantilla",inputMode:"Mode d'entrada",type:"Escriu",pen:"Bol\xEDgraf",undo:"Desf\xE9s el tra\xE7",cancel:"Cancel\xB7la",edit:"Edita la plantilla",session:"Les notes nom\xE9s es conserven durant aquesta sessi\xF3."},gl:{notes:"Notas",template:"Modelo de notas",free:"Notas libres",experiment:"Informe do experimento",researchQuestion:"Pregunta de investigaci\xF3n",hypothesis:"Hip\xF3tese",setup:"Preparaci\xF3n e procedemento",observations:"Observaci\xF3ns e medici\xF3ns",evaluation:"Avaliaci\xF3n",source:"An\xE1lise da fonte",origin:"Orixe",claim:"Afirmaci\xF3n principal",evidence:"Probas",context:"Contexto",comparison:"Comparaci\xF3n",criteria:"Criterios de comparaci\xF3n",findingsA:"Achados para A",findingsB:"Achados para B",similarities:"Semellanzas e diferenzas",conclusion:"Conclusi\xF3n",media:"Analizar texto ou medios",mainIdea:"Idea principal",passage:"Fragmento clave",explanation:"A mi\xF1a explicaci\xF3n",openQuestion:"Pregunta aberta",solution:"Documentar unha soluci\xF3n",known:"Co\xF1ecido e desco\xF1ecido",method:"M\xE9todo",sketch:"C\xE1lculo ou esbozo",check:"Comprobar o resultado",reflection:"Reflexi\xF3n sobre a aprendizaxe",understood:"O que entend\xEDn",unsure:"O que non te\xF1o claro",nextStep:"Seguinte paso",measurement:"Engadir medici\xF3n",handwriting:"Escritura a man",heading:"T\xEDtulo",prompt:"Indicaci\xF3n",columns:"Columnas da t\xE1boa (separar con |)",moveUp:"Mover arriba",moveDown:"Mover abaixo",remove:"Eliminar",newSection:"Secci\xF3n nova",addSection:"Engadir secci\xF3n",save:"Gardar modelo",inputMode:"Modo de entrada",type:"Escribir",pen:"Pluma",undo:"Desfacer trazo",cancel:"Cancelar",edit:"Editar modelo",session:"As notas s\xF3 se conservan durante esta sesi\xF3n."},ms:{notes:"Nota",template:"Templat nota",free:"Nota bebas",experiment:"Laporan eksperimen",researchQuestion:"Soalan kajian",hypothesis:"Hipotesis",setup:"Persediaan dan prosedur",observations:"Pemerhatian dan ukuran",evaluation:"Penilaian",source:"Analisis sumber",origin:"Asal usul",claim:"Dakwaan utama",evidence:"Bukti",context:"Konteks",comparison:"Perbandingan",criteria:"Kriteria perbandingan",findingsA:"Dapatan untuk A",findingsB:"Dapatan untuk B",similarities:"Persamaan dan perbezaan",conclusion:"Kesimpulan",media:"Analisis teks atau media",mainIdea:"Idea utama",passage:"Petikan penting",explanation:"Penjelasan saya",openQuestion:"Soalan yang belum terjawab",solution:"Dokumentasikan penyelesaian",known:"Perkara yang diketahui dan yang dicari",method:"Kaedah",sketch:"Pengiraan atau lakaran",check:"Semak hasil",reflection:"Refleksi pembelajaran",understood:"Perkara yang saya fahami",unsure:"Perkara yang saya masih ragu",nextStep:"Langkah seterusnya",measurement:"Tambah ukuran",handwriting:"Tulisan tangan",heading:"Tajuk",prompt:"Soalan panduan",columns:"Lajur jadual (asingkan dengan |)",moveUp:"Alih ke atas",moveDown:"Alih ke bawah",remove:"Buang",newSection:"Bahagian baharu",addSection:"Tambah bahagian",save:"Simpan templat",inputMode:"Mod input",type:"Taip",pen:"Pen",undo:"Buat asal coretan",cancel:"Batal",edit:"Edit templat",session:"Nota hanya disimpan sepanjang sesi ini."},he:{notes:"\u05D4\u05E2\u05E8\u05D5\u05EA",template:"\u05EA\u05D1\u05E0\u05D9\u05EA \u05D4\u05E2\u05E8\u05D5\u05EA",free:"\u05D4\u05E2\u05E8\u05D5\u05EA \u05D7\u05D5\u05E4\u05E9\u05D9\u05D5\u05EA",experiment:"\u05D3\u05D5\u05D7 \u05E0\u05D9\u05E1\u05D5\u05D9",researchQuestion:"\u05E9\u05D0\u05DC\u05EA \u05DE\u05D7\u05E7\u05E8",hypothesis:"\u05D4\u05E9\u05E2\u05E8\u05D4",setup:"\u05E6\u05D9\u05D5\u05D3 \u05D5\u05DE\u05D4\u05DC\u05DA \u05D4\u05E0\u05D9\u05E1\u05D5\u05D9",observations:"\u05EA\u05E6\u05E4\u05D9\u05D5\u05EA \u05D5\u05DE\u05D3\u05D9\u05D3\u05D5\u05EA",evaluation:"\u05D4\u05E2\u05E8\u05DB\u05D4",source:"\u05E0\u05D9\u05EA\u05D5\u05D7 \u05DE\u05E7\u05D5\u05E8",origin:"\u05DE\u05E7\u05D5\u05E8",claim:"\u05D8\u05E2\u05E0\u05D4 \u05DE\u05E8\u05DB\u05D6\u05D9\u05EA",evidence:"\u05E8\u05D0\u05D9\u05D5\u05EA",context:"\u05D4\u05E7\u05E9\u05E8",comparison:"\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4",criteria:"\u05E7\u05E8\u05D9\u05D8\u05E8\u05D9\u05D5\u05E0\u05D9\u05DD \u05DC\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4",findingsA:"\u05DE\u05DE\u05E6\u05D0\u05D9\u05DD \u05E2\u05D1\u05D5\u05E8 \u05D0\u05F3",findingsB:"\u05DE\u05DE\u05E6\u05D0\u05D9\u05DD \u05E2\u05D1\u05D5\u05E8 \u05D1\u05F3",similarities:"\u05E7\u05D5\u05D5\u05D9 \u05D3\u05DE\u05D9\u05D5\u05DF \u05D5\u05D4\u05D1\u05D3\u05DC\u05D9\u05DD",conclusion:"\u05DE\u05E1\u05E7\u05E0\u05D4",media:"\u05E0\u05EA\u05D7\u05D5 \u05D8\u05E7\u05E1\u05D8 \u05D0\u05D5 \u05DE\u05D3\u05D9\u05D4",mainIdea:"\u05E8\u05E2\u05D9\u05D5\u05DF \u05DE\u05E8\u05DB\u05D6\u05D9",passage:"\u05E7\u05D8\u05E2 \u05DE\u05E8\u05DB\u05D6\u05D9",explanation:"\u05D4\u05D4\u05E1\u05D1\u05E8 \u05E9\u05DC\u05D9",openQuestion:"\u05E9\u05D0\u05DC\u05D4 \u05E4\u05EA\u05D5\u05D7\u05D4",solution:"\u05EA\u05E2\u05D3\u05D5 \u05E4\u05EA\u05E8\u05D5\u05DF",known:"\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D5\u05DE\u05D4 \u05E6\u05E8\u05D9\u05DA \u05DC\u05DE\u05E6\u05D5\u05D0",method:"\u05E9\u05D9\u05D8\u05D4",sketch:"\u05D7\u05D9\u05E9\u05D5\u05D1 \u05D0\u05D5 \u05E9\u05E8\u05D8\u05D5\u05D8",check:"\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4",reflection:"\u05D4\u05EA\u05D1\u05D5\u05E0\u05E0\u05D5\u05EA \u05D1\u05DC\u05DE\u05D9\u05D3\u05D4",understood:"\u05DE\u05D4 \u05D4\u05D1\u05E0\u05EA\u05D9",unsure:"\u05D1\u05DE\u05D4 \u05D0\u05E0\u05D9 \u05DC\u05D0 \u05D1\u05D8\u05D5\u05D7",nextStep:"\u05D4\u05E6\u05E2\u05D3 \u05D4\u05D1\u05D0",measurement:"\u05D4\u05D5\u05E1\u05E3 \u05DE\u05D3\u05D9\u05D3\u05D4",handwriting:"\u05DB\u05EA\u05D1 \u05D9\u05D3",heading:"\u05DB\u05D5\u05EA\u05E8\u05EA",prompt:"\u05E9\u05D0\u05DC\u05D4 \u05DE\u05E0\u05D7\u05D4",columns:"\u05E2\u05DE\u05D5\u05D3\u05D5\u05EA \u05D8\u05D1\u05DC\u05D4 (\u05D4\u05E4\u05E8\u05D9\u05D3\u05D5 \u05D1\u05D0\u05DE\u05E6\u05E2\u05D5\u05EA |)",moveUp:"\u05D4\u05E2\u05D1\u05E8 \u05DC\u05DE\u05E2\u05DC\u05D4",moveDown:"\u05D4\u05E2\u05D1\u05E8 \u05DC\u05DE\u05D8\u05D4",remove:"\u05D4\u05E1\u05E8",newSection:"\u05E1\u05E2\u05D9\u05E3 \u05D7\u05D3\u05E9",addSection:"\u05D4\u05D5\u05E1\u05E3 \u05E1\u05E2\u05D9\u05E3",save:"\u05E9\u05DE\u05D5\u05E8 \u05EA\u05D1\u05E0\u05D9\u05EA",inputMode:"\u05DE\u05E6\u05D1 \u05E7\u05DC\u05D8",type:"\u05D4\u05E7\u05DC\u05D3\u05D4",pen:"\u05E2\u05D8",undo:"\u05D1\u05D8\u05DC \u05E7\u05D5 \u05D0\u05D7\u05E8\u05D5\u05DF",cancel:"\u05D1\u05D9\u05D8\u05D5\u05DC",edit:"\u05E2\u05E8\u05D5\u05DA \u05EA\u05D1\u05E0\u05D9\u05EA",session:"\u05D4\u05D4\u05E2\u05E8\u05D5\u05EA \u05E0\u05E9\u05DE\u05E8\u05D5\u05EA \u05DC\u05DE\u05E9\u05DA \u05D4\u05E4\u05E2\u05DC\u05D4 \u05D6\u05D5 \u05D1\u05DC\u05D1\u05D3."}},Qc=["en-US","en-GB","en-CA","en-AU","en-IN","fr","es","de-DE","de-AT","de-CH","pt-PT","pt-BR","ru","it","pl","zh-Hans","zh-Hant","hi","ar","bn","ur","id","fa","ja","te","tr","vi","ko","bg","hr","cs","da","nl","et","fi","el","hu","ga","lv","lt","mt","ro","sk","sl","sv","nb","nn","is","uk","sr","sq","mk","bs","cnr","lb","be","ca","gl","ms","he"],Ve="en-US",Gc=Qc.filter(e=>e!==Ve),Zc={en:Ve,de:"de-DE",pt:"pt-BR",zh:"zh-Hans"},Jc=new Set(["ar","fa","he","ur"]);function La(e){return oa(e,Ve,Gc)}function Yc(e){return Jc.has(e)?"rtl":"ltr"}function yt(e,u){return e[u]??e[Ve]}function Ua(e,u){const t={_:e[Ve][u]};for(const[i,n]of Object.entries(e))t[i]=n[u];for(const[i,n]of Object.entries(Zc))t[i]=yt(e,n)[u];return t}var wu={free:["notes"],experiment:["researchQuestion","hypothesis","setup","observations","evaluation"],source:["origin","claim","evidence","context"],comparison:["criteria","findingsA","findingsB","similarities","conclusion"],media:["mainIdea","passage","explanation","openQuestion"],solution:["known","method","sketch","check"],reflection:["understood","unsure","nextStep"]},Xc=Object.keys(wu).map(e=>({value:e,label:Ua(Bu,e)}));function e3(e,u,t){if(u)try{const{base:n,sections:s}=JSON.parse(u);if(n===e&&Array.isArray(s)&&s.length&&s.every(r=>r&&typeof r.id=="string"&&typeof r.title=="string"&&(r.prompt===void 0||typeof r.prompt=="string")&&(r.columns===void 0||Array.isArray(r.columns)&&r.columns.every(a=>typeof a=="string"))))return s}catch{}const i=yt(Bu,La(t));return(wu[e]??wu.free).map((n,s)=>({id:`${e}-${s}`,title:i[n]}))}var Va={text:"",strokes:[],rows:[]},He=900,Be=240,u3=CSS.supports("field-sizing","content")?"none":"auto",Ha,Wa,Ka,qa,Qa,Ga,kt,Za,S,Ft,_t,St,$t,jt,zt;Za=[yc("webwriter-applet-notes")];var L=class eo extends(kt=mc(na,{template:{type:"select",default:"free",label:Ua(Bu,"template"),options:Xc}}),Ga=[v({attribute:"template-layout",reflect:!0})],Qa=[V()],qa=[V()],Ka=[V()],Wa=[V()],Ha=[V()],kt){constructor(){super(...arguments),he(this,Ft,I(S,8,this,"")),I(S,11,this),he(this,_t,I(S,12,this,!1)),I(S,15,this),he(this,St,I(S,16,this,!1)),I(S,19,this),he(this,$t,I(S,20,this,[])),I(S,23,this),he(this,jt,I(S,24,this,{})),I(S,27,this),he(this,zt,I(S,28,this,!1)),I(S,31,this),ye(this,"drawings",new Map),ye(this,"memory",new Map)}get locale(){return La(this.lang)}get labels(){return yt(Bu,this.locale)}get sections(){return e3(this.template,this.templateLayout,this.locale)}get storageKey(){if(!this.id)return;const{origin:u,pathname:t,search:i}=this.ownerDocument.location??location;return eo.storagePrefix+JSON.stringify([u,t,i,this.id,this.template])}willUpdate(u){if(super.willUpdate(u),this.configuring&&!this.editable&&(this.configuring=!1),!this.hasUpdated||u.has("template")){this.draft=this.memory.get(this.template)??{};const t=this.storageKey;if(this.saveUnavailable=!t,t)try{const i=this.ownerDocument.defaultView.localStorage.getItem(t);i&&(this.draft=JSON.parse(i))}catch{this.saveUnavailable=!0}this.drawings.clear(),this.configuring=!1}}write(u,t){const i={...this.draft,[u]:{...this.draft[u]??Va,...t}};this.draft=i,this.memory.set(this.template,i);const n=this.storageKey;if(n)try{this.ownerDocument.defaultView.localStorage.setItem(n,JSON.stringify(i))}catch{this.saveUnavailable=!0}}startStroke(u,t){if(!this.ink||t.button!==0||this.drawings.has(u))return;t.currentTarget.setPointerCapture(t.pointerId),this.drawings.set(u,{pointer:t.pointerId,points:[]}),this.extendStroke(u,t)}extendStroke(u,t){const i=this.drawings.get(u);if(i?.pointer!==t.pointerId)return;const n=t.currentTarget,{left:s,top:r,width:a,height:o}=n.getBoundingClientRect();if(!a||!o)return;const d=t.getCoalescedEvents?.()??[];for(const f of d.length?d:[t]){const l=Math.max(0,Math.min(He,(f.clientX-s)/a*He)),p=Math.max(0,Math.min(Be,(f.clientY-r)/o*Be));i.points.push(`${l.toFixed(1)},${p.toFixed(1)}`)}n.querySelector(".preview")?.setAttribute("points",i.points.join(" "))}finishStroke(u,t){const i=this.drawings.get(u);if(i?.pointer!==t.pointerId||(t.type==="pointerup"&&this.extendStroke(u,t),this.drawings.delete(u),t.currentTarget.querySelector(".preview")?.removeAttribute("points"),t.type!=="pointerup"||!i.points.length))return;const s=i.points[0];if(i.points.every(r=>r===s)){const[r,a]=s.split(",").map(Number);i.points.push(`${r+.1},${a}`)}this.write(u,{strokes:[...this.draft[u]?.strokes??[],{points:i.points.join(" "),time:performance.timeOrigin+performance.now()}]})}get lastDrawn(){let u=-1/0,t;for(const i of this.sections){const n=this.draft[i.id]?.strokes.at(-1);n&&n.time>u&&(u=n.time,t=i.id)}return t}undoStroke(){const u=this.lastDrawn;u&&this.write(u,{strokes:this.draft[u].strokes.slice(0,-1)})}renderTable(u,t){const i=u.columns??[];return i.length?C`<div class="table-wrap"><table aria-label=${u.title}>
			<thead><tr>${i.map(n=>C`<th scope="col"><sl-tag class="heading-tag" size="small" variant="neutral">${n}</sl-tag></th>`)}</tr></thead>
			<tbody>${t.map((n,s)=>C`<tr>${i.map((r,a)=>C`<td>
				<sl-input size="small" label=${`${r}, ${s+1}`} .value=${Y(n[a]??"")}
					@sl-input=${o=>{const d=t.map(f=>[...f]);d[s][a]=o.currentTarget.value,this.write(u.id,{rows:d})}}></sl-input>
			</td>`)}</tr>`)}</tbody>
		</table><sl-button size="small" type="button" @click=${()=>this.write(u.id,{rows:[...t,i.map(()=>"")]})}>
			${this.labels.measurement}</sl-button></div>`:E}renderInk(u,t){const i=u.columns??[];return C`<div class="ink-area">
			${i.length?C`<div class="ink-headers"
				style=${`grid-template-columns: repeat(${i.length}, minmax(0, 1fr))`}>
				${i.map(n=>C`<span><sl-tag class="heading-tag" size="small" variant="neutral">${n}</sl-tag></span>`)}
			</div>`:E}
			<svg class="ink" viewBox=${`0 0 ${He} ${Be}`} preserveAspectRatio="none" role="img"
				aria-label=${`${this.labels.handwriting}: ${u.title}`}
				@pointerdown=${n=>this.startStroke(u.id,n)}
				@pointermove=${n=>this.extendStroke(u.id,n)}
				@pointerup=${n=>this.finishStroke(u.id,n)}
				@pointercancel=${n=>this.finishStroke(u.id,n)}
				@lostpointercapture=${n=>this.finishStroke(u.id,n)}>
				${i.length?ge`<g class="ink-grid" aria-hidden="true">
					${i.slice(1).map((n,s)=>{const r=He*(s+1)/i.length;return ge`<line x1=${r} x2=${r} y1="0" y2=${Be}></line>`})}
					${[.25,.5,.75].map(n=>ge`<line x1="0" x2=${He}
						y1=${Be*n} y2=${Be*n}></line>`)}
				</g>`:E}
				${t.map(n=>ge`<polyline points=${n.points}></polyline>`)}
				<polyline class="preview"></polyline>
			</svg>
		</div>`}renderSection(u){const t=this.draft[u.id]??Va;return C`<section class="note">
			<h3><sl-tag class="heading-tag" size="small" variant="neutral">${u.title}</sl-tag></h3>
			${u.prompt?C`<p class="prompt">${u.prompt}</p>`:E}
			${this.ink?this.renderInk(u,t.strokes):C`<sl-textarea size="medium" resize=${u3} rows="2" label=${u.title} .value=${Y(t.text)}
				@sl-input=${i=>this.write(u.id,{text:i.currentTarget.value})}></sl-textarea>
				${this.renderTable(u,t.rows)}`}
		</section>`}updateLayout(u,t){this.layoutDraft=this.layoutDraft.map(i=>i.id===u?{...i,...t}:i)}moveSection(u,t){const i=[...this.layoutDraft];[i[u],i[u+t]]=[i[u+t],i[u]],this.layoutDraft=i}renderTemplateEditor(){return C`
			${Ju(this.layoutDraft,u=>u.id,(u,t)=>C`<section class="note">
				<sl-input size="small" .value=${Y(u.title)} @sl-input=${i=>this.updateLayout(u.id,{title:i.currentTarget.value})}>
					${wt(this.labels.heading)}
				</sl-input>
				<sl-input size="small" .value=${Y(u.prompt??"")} @sl-input=${i=>this.updateLayout(u.id,{prompt:i.currentTarget.value})}>
					${wt(this.labels.prompt)}
				</sl-input>
				<sl-input size="small"
					.value=${(u.columns??[]).join(" | ")} @sl-change=${i=>this.updateLayout(u.id,{columns:i.currentTarget.value.split("|").map(n=>n.trim()).filter(Boolean)})}>
					${wt(this.labels.columns)}
				</sl-input>
				<div class="row-actions">
					<sl-button size="small" type="button" aria-label=${this.labels.moveUp} ?disabled=${t===0}
						@click=${()=>this.moveSection(t,-1)}>↑</sl-button>
					<sl-button size="small" type="button" aria-label=${this.labels.moveDown} ?disabled=${t===this.layoutDraft.length-1}
						@click=${()=>this.moveSection(t,1)}>↓</sl-button>
					<sl-button size="small" type="button" ?disabled=${this.layoutDraft.length<=1}
						@click=${()=>this.layoutDraft=this.layoutDraft.filter(i=>i.id!==u.id)}>${this.labels.remove}</sl-button>
				</div>
			</section>`)}
			<div class="row-actions">
				<sl-button size="small" type="button" @click=${()=>this.layoutDraft=[...this.layoutDraft,{id:crypto.randomUUID(),title:this.labels.newSection}]}>${this.labels.addSection}</sl-button>
				<sl-button size="small" type="button" variant="primary" ?disabled=${this.layoutDraft.some(u=>!u.title.trim())}
					@click=${()=>{this.templateLayout=JSON.stringify({base:this.template,sections:this.layoutDraft}),this.configuring=!1}}>${this.labels.save}</sl-button>
			</div>`}render(){const u=this.labels[Object.hasOwn(wu,this.template)?this.template:"free"];return C`<section class="notes" lang=${this.locale} dir=${Yc(this.locale)} aria-labelledby="notes-title" contenteditable="false" data-ww-capture-selection="false">
			<header class="toolbar">
				<h2 id="notes-title"><sl-tag class="heading-tag" size="small" variant="primary">${u}</sl-tag></h2>
				${this.configuring?E:C`<sl-button-group label=${this.labels.inputMode}>
					<sl-button size="small" type="button" variant=${this.ink?"default":"primary"} aria-pressed=${!this.ink}
						@click=${()=>{this.drawings.clear(),this.ink=!1}}>${this.labels.type}</sl-button>
					<sl-button size="small" type="button" variant=${this.ink?"primary":"default"} aria-pressed=${this.ink}
						@click=${()=>this.ink=!0}>${this.labels.pen}</sl-button>
					<sl-button class="undo-stroke" size="small" type="button" title=${this.labels.undo}
						?disabled=${!this.ink||!this.lastDrawn} @click=${()=>this.undoStroke()}>
						<svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
							<path d="M2 6h8a3 3 0 0 1 0 6H8M2 6l3-3M2 6l3 3"/>
						</svg>
						<span class="sr-only">${this.labels.undo}</span>
					</sl-button>
				</sl-button-group>`}
				${this.editable?C`<sl-button size="small" type="button" @click=${()=>{this.configuring=!this.configuring,this.configuring&&(this.drawings.clear(),this.layoutDraft=this.sections)}}>${this.configuring?this.labels.cancel:this.labels.edit}</sl-button>`:E}
			</header>
			<div class="sections">
				${this.configuring?this.renderTemplateEditor():Ju(this.sections,t=>t.id,t=>this.renderSection(t))}
				${this.saveUnavailable&&Object.keys(this.draft).length?C`<p class="status" role="status">${this.labels.session}</p>`:E}
			</div>
		</section>`}};S=no(kt),Ft=new WeakMap,_t=new WeakMap,St=new WeakMap,$t=new WeakMap,jt=new WeakMap,zt=new WeakMap,ee(S,4,"templateLayout",Ga,L,Ft),ee(S,4,"ink",Qa,L,_t),ee(S,4,"configuring",qa,L,St),ee(S,4,"layoutDraft",Ka,L,$t),ee(S,4,"draft",Wa,L,jt),ee(S,4,"saveUnavailable",Ha,L,zt),L=ee(S,0,"WebwriterAppletNotes",Za,L),ye(L,"scopedElements",{"sl-button":k,"sl-button-group":Le,"sl-input":A,"sl-tag":de,"sl-textarea":w}),ye(L,"styles",[Wc,Kc,qc]),ye(L,"storagePrefix","webwriter-applet-notes/v1/"),I(S,1,L);var t3=L;export{t3 as WebwriterAppletNotes};/*! Bundled license information:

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
