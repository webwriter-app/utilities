var jl=Object.create,$t=Object.defineProperty,Tl=Object.getOwnPropertyDescriptor,Ml=Object.getOwnPropertyNames,Hi=(e,t)=>(t=Symbol[e])?t:Symbol.for("Symbol."+e),He=e=>{throw TypeError(e)},Wi=(e,t,u)=>t in e?$t(e,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):e[t]=u,Ki=(e,t)=>$t(e,"name",{value:t,configurable:!0}),b=(e,t)=>function(){return e&&(t=(0,e[Ml(e)[0]])(e=0)),t},g=(e,t)=>{for(var u in t)$t(e,u,{get:t[u],enumerable:!0})},Rl=e=>[,,,jl(e?.[Hi("metadata")]??null)],Gi=["class","method","getter","setter","accessor","field","value","get","set"],nt=e=>e!==void 0&&typeof e!="function"?He("Function expected"):e,Nl=(e,t,u,i,r)=>({kind:Gi[e],name:t,metadata:i,addInitializer:a=>u._?He("Already initialized"):r.push(nt(a||null))}),Ll=(e,t)=>Wi(t,Hi("metadata"),e[3]),N=(e,t,u,i)=>{for(var r=0,a=e[t>>1],s=a&&a.length;r<s;r++)t&1?a[r].call(u):i=a[r].call(u,i);return i},pe=(e,t,u,i,r,a)=>{var s,n,o,c,p,l=t&7,m=!!(t&8),d=!!(t&16),f=l>3?e.length+1:l?m?1:2:0,C=Gi[l+5],x=l>3&&(e[f-1]=[]),w=e[f]||(e[f]=[]),E=l&&(!d&&!m&&(r=r.prototype),l<5&&(l>3||!d)&&Tl(l<4?r:{get[u](){return Xi(this,a)},set[u](D){return Qi(this,a,D)}},u));l?d&&l<4&&Ki(a,(l>2?"set ":l>1?"get ":"")+u):Ki(r,u);for(var _=i.length-1;_>=0;_--)c=Nl(l,u,o={},e[3],w),l&&(c.static=m,c.private=d,p=c.access={has:d?D=>ql(r,D):D=>u in D},l^3&&(p.get=d?D=>(l^1?Xi:Vl)(D,r,l^4?a:E.get):D=>D[u]),l>2&&(p.set=d?(D,O)=>Qi(D,r,O,l^4?a:E.set):(D,O)=>D[u]=O)),n=(0,i[_])(l?l<4?d?a:E[C]:l>4?void 0:{get:E.get,set:E.set}:r,c),o._=1,l^4||n===void 0?nt(n)&&(l>4?x.unshift(n):l?d?a=n:E[C]=n:r=n):typeof n!="object"||n===null?He("Object expected"):(nt(s=n.get)&&(E.get=s),nt(s=n.set)&&(E.set=s),nt(s=n.init)&&x.unshift(s));return l||Ll(e,r),E&&$t(r,u,E),d?l^4?a:E:r},Zi=(e,t,u)=>Wi(e,typeof t!="symbol"?t+"":t,u),yu=(e,t,u)=>t.has(e)||He("Cannot "+u),ql=(e,t)=>Object(t)!==t?He('Cannot use the "in" operator on this value'):e.has(t),Xi=(e,t,u)=>(yu(e,t,"read from private field"),u?u.call(e):t.get(e)),we=(e,t,u)=>t.has(e)?He("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,u),Qi=(e,t,u,i)=>(yu(e,t,"write to private field"),i?i.call(e,u):t.set(e,u),u),Vl=(e,t,u)=>(yu(e,t,"access private method"),u),Yi={};g(Yi,{default:()=>Ji});var Ji,Il=b({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Ji={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),er={};g(er,{default:()=>tr});var tr,Ul=b({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){tr={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),ur={};g(ur,{default:()=>ir});var ir,Hl=b({"node_modules/@webwriter/widget/messages/settings/am.js"(){ir={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),rr={};g(rr,{default:()=>ar});var ar,Wl=b({"node_modules/@webwriter/widget/messages/settings/ar.js"(){ar={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),sr={};g(sr,{default:()=>nr});var nr,Kl=b({"node_modules/@webwriter/widget/messages/settings/az.js"(){nr={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),or={};g(or,{default:()=>lr});var lr,Gl=b({"node_modules/@webwriter/widget/messages/settings/be.js"(){lr={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),cr={};g(cr,{default:()=>dr});var dr,Zl=b({"node_modules/@webwriter/widget/messages/settings/bg.js"(){dr={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),pr={};g(pr,{default:()=>hr});var hr,Xl=b({"node_modules/@webwriter/widget/messages/settings/bn.js"(){hr={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),mr={};g(mr,{default:()=>fr});var fr,Ql=b({"node_modules/@webwriter/widget/messages/settings/bs.js"(){fr={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),vr={};g(vr,{default:()=>gr});var gr,Yl=b({"node_modules/@webwriter/widget/messages/settings/ca.js"(){gr={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),br={};g(br,{default:()=>Cr});var Cr,Jl=b({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){Cr={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),yr={};g(yr,{default:()=>wr});var wr,ec=b({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){wr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Er={};g(Er,{default:()=>xr});var xr,tc=b({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){xr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Dr={};g(Dr,{default:()=>Ar});var Ar,uc=b({"node_modules/@webwriter/widget/messages/settings/cs.js"(){Ar={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),Br={};g(Br,{default:()=>_r});var _r,ic=b({"node_modules/@webwriter/widget/messages/settings/cy.js"(){_r={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),kr={};g(kr,{default:()=>Fr});var Fr,rc=b({"node_modules/@webwriter/widget/messages/settings/da.js"(){Fr={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),$r={};g($r,{default:()=>Sr});var Sr,ac=b({"node_modules/@webwriter/widget/messages/settings/de.js"(){Sr={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),Pr={};g(Pr,{default:()=>zr});var zr,sc=b({"node_modules/@webwriter/widget/messages/settings/dv.js"(){zr={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),Or={};g(Or,{default:()=>jr});var jr,nc=b({"node_modules/@webwriter/widget/messages/settings/el.js"(){jr={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),Tr={};g(Tr,{default:()=>Mr});var Mr,oc=b({"node_modules/@webwriter/widget/messages/settings/es.js"(){Mr={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),Rr={};g(Rr,{default:()=>Nr});var Nr,lc=b({"node_modules/@webwriter/widget/messages/settings/et.js"(){Nr={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),Lr={};g(Lr,{default:()=>qr});var qr,cc=b({"node_modules/@webwriter/widget/messages/settings/eu.js"(){qr={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),Vr={};g(Vr,{default:()=>Ir});var Ir,dc=b({"node_modules/@webwriter/widget/messages/settings/fa.js"(){Ir={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),Ur={};g(Ur,{default:()=>Hr});var Hr,pc=b({"node_modules/@webwriter/widget/messages/settings/fi.js"(){Hr={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Wr={};g(Wr,{default:()=>Kr});var Kr,hc=b({"node_modules/@webwriter/widget/messages/settings/fil.js"(){Kr={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),Gr={};g(Gr,{default:()=>Zr});var Zr,mc=b({"node_modules/@webwriter/widget/messages/settings/fr.js"(){Zr={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),Xr={};g(Xr,{default:()=>Qr});var Qr,fc=b({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Qr={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Yr={};g(Yr,{default:()=>Jr});var Jr,vc=b({"node_modules/@webwriter/widget/messages/settings/gl.js"(){Jr={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),ea={};g(ea,{default:()=>ta});var ta,gc=b({"node_modules/@webwriter/widget/messages/settings/gu.js"(){ta={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),ua={};g(ua,{default:()=>ia});var ia,bc=b({"node_modules/@webwriter/widget/messages/settings/ha.js"(){ia={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),ra={};g(ra,{default:()=>aa});var aa,Cc=b({"node_modules/@webwriter/widget/messages/settings/he.js"(){aa={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),sa={};g(sa,{default:()=>na});var na,yc=b({"node_modules/@webwriter/widget/messages/settings/hi.js"(){na={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),oa={};g(oa,{default:()=>la});var la,wc=b({"node_modules/@webwriter/widget/messages/settings/hr.js"(){la={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),ca={};g(ca,{default:()=>da});var da,Ec=b({"node_modules/@webwriter/widget/messages/settings/hu.js"(){da={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),pa={};g(pa,{default:()=>ha});var ha,xc=b({"node_modules/@webwriter/widget/messages/settings/hy.js"(){ha={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),ma={};g(ma,{default:()=>fa});var fa,Dc=b({"node_modules/@webwriter/widget/messages/settings/id.js"(){fa={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),va={};g(va,{default:()=>ga});var ga,Ac=b({"node_modules/@webwriter/widget/messages/settings/is.js"(){ga={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),ba={};g(ba,{default:()=>Ca});var Ca,Bc=b({"node_modules/@webwriter/widget/messages/settings/it.js"(){Ca={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),ya={};g(ya,{default:()=>wa});var wa,_c=b({"node_modules/@webwriter/widget/messages/settings/ja.js"(){wa={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),Ea={};g(Ea,{default:()=>xa});var xa,kc=b({"node_modules/@webwriter/widget/messages/settings/jv.js"(){xa={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),Da={};g(Da,{default:()=>Aa});var Aa,Fc=b({"node_modules/@webwriter/widget/messages/settings/ka.js"(){Aa={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),Ba={};g(Ba,{default:()=>_a});var _a,$c=b({"node_modules/@webwriter/widget/messages/settings/kk.js"(){_a={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),ka={};g(ka,{default:()=>Fa});var Fa,Sc=b({"node_modules/@webwriter/widget/messages/settings/km.js"(){Fa={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),$a={};g($a,{default:()=>Sa});var Sa,Pc=b({"node_modules/@webwriter/widget/messages/settings/kn.js"(){Sa={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),Pa={};g(Pa,{default:()=>za});var za,zc=b({"node_modules/@webwriter/widget/messages/settings/ko.js"(){za={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),Oa={};g(Oa,{default:()=>ja});var ja,Oc=b({"node_modules/@webwriter/widget/messages/settings/ku.js"(){ja={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),Ta={};g(Ta,{default:()=>Ma});var Ma,jc=b({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){Ma={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Ra={};g(Ra,{default:()=>Na});var Na,Tc=b({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){Na={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),La={};g(La,{default:()=>qa});var qa,Mc=b({"node_modules/@webwriter/widget/messages/settings/ky.js"(){qa={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),Va={};g(Va,{default:()=>Ia});var Ia,Rc=b({"node_modules/@webwriter/widget/messages/settings/la.js"(){Ia={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),Ua={};g(Ua,{default:()=>Ha});var Ha,Nc=b({"node_modules/@webwriter/widget/messages/settings/lb.js"(){Ha={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),Wa={};g(Wa,{default:()=>Ka});var Ka,Lc=b({"node_modules/@webwriter/widget/messages/settings/lo.js"(){Ka={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),Ga={};g(Ga,{default:()=>Za});var Za,qc=b({"node_modules/@webwriter/widget/messages/settings/lt.js"(){Za={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),Xa={};g(Xa,{default:()=>Qa});var Qa,Vc=b({"node_modules/@webwriter/widget/messages/settings/lv.js"(){Qa={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),Ya={};g(Ya,{default:()=>Ja});var Ja,Ic=b({"node_modules/@webwriter/widget/messages/settings/mk.js"(){Ja={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),es={};g(es,{default:()=>ts});var ts,Uc=b({"node_modules/@webwriter/widget/messages/settings/ml.js"(){ts={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),us={};g(us,{default:()=>is});var is,Hc=b({"node_modules/@webwriter/widget/messages/settings/mn.js"(){is={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),rs={};g(rs,{default:()=>as});var as,Wc=b({"node_modules/@webwriter/widget/messages/settings/mr.js"(){as={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),ss={};g(ss,{default:()=>ns});var ns,Kc=b({"node_modules/@webwriter/widget/messages/settings/ms.js"(){ns={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),os={};g(os,{default:()=>ls});var ls,Gc=b({"node_modules/@webwriter/widget/messages/settings/mt.js"(){ls={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),cs={};g(cs,{default:()=>ds});var ds,Zc=b({"node_modules/@webwriter/widget/messages/settings/my.js"(){ds={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),ps={};g(ps,{default:()=>hs});var hs,Xc=b({"node_modules/@webwriter/widget/messages/settings/nb.js"(){hs={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),ms={};g(ms,{default:()=>fs});var fs,Qc=b({"node_modules/@webwriter/widget/messages/settings/ne.js"(){fs={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),vs={};g(vs,{default:()=>gs});var gs,Yc=b({"node_modules/@webwriter/widget/messages/settings/nl.js"(){gs={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),bs={};g(bs,{default:()=>Cs});var Cs,Jc=b({"node_modules/@webwriter/widget/messages/settings/nn.js"(){Cs={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),ys={};g(ys,{default:()=>ws});var ws,ed=b({"node_modules/@webwriter/widget/messages/settings/no.js"(){ws={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Es={};g(Es,{default:()=>xs});var xs,td=b({"node_modules/@webwriter/widget/messages/settings/om.js"(){xs={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),Ds={};g(Ds,{default:()=>As});var As,ud=b({"node_modules/@webwriter/widget/messages/settings/or.js"(){As={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),Bs={};g(Bs,{default:()=>_s});var _s,id=b({"node_modules/@webwriter/widget/messages/settings/pa.js"(){_s={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),ks={};g(ks,{default:()=>Fs});var Fs,rd=b({"node_modules/@webwriter/widget/messages/settings/pl.js"(){Fs={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),$s={};g($s,{default:()=>Ss});var Ss,ad=b({"node_modules/@webwriter/widget/messages/settings/ps.js"(){Ss={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),Ps={};g(Ps,{default:()=>zs});var zs,sd=b({"node_modules/@webwriter/widget/messages/settings/pt.js"(){zs={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),Os={};g(Os,{default:()=>js});var js,nd=b({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){js={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),Ts={};g(Ts,{default:()=>Ms});var Ms,od=b({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){Ms={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),Rs={};g(Rs,{default:()=>Ns});var Ns,ld=b({"node_modules/@webwriter/widget/messages/settings/ro.js"(){Ns={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),Ls={};g(Ls,{default:()=>qs});var qs,cd=b({"node_modules/@webwriter/widget/messages/settings/ru.js"(){qs={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Vs={};g(Vs,{default:()=>Is});var Is,dd=b({"node_modules/@webwriter/widget/messages/settings/si.js"(){Is={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),Us={};g(Us,{default:()=>Hs});var Hs,pd=b({"node_modules/@webwriter/widget/messages/settings/sk.js"(){Hs={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),Ws={};g(Ws,{default:()=>Ks});var Ks,hd=b({"node_modules/@webwriter/widget/messages/settings/sl.js"(){Ks={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),Gs={};g(Gs,{default:()=>Zs});var Zs,md=b({"node_modules/@webwriter/widget/messages/settings/so.js"(){Zs={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),Xs={};g(Xs,{default:()=>Qs});var Qs,fd=b({"node_modules/@webwriter/widget/messages/settings/sq.js"(){Qs={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Ys={};g(Ys,{default:()=>Js});var Js,vd=b({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Js={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),en={};g(en,{default:()=>tn});var tn,gd=b({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){tn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),un={};g(un,{default:()=>rn});var rn,bd=b({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){rn={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),an={};g(an,{default:()=>sn});var sn,Cd=b({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){sn={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),nn={};g(nn,{default:()=>on});var on,yd=b({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){on={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),ln={};g(ln,{default:()=>cn});var cn,wd=b({"node_modules/@webwriter/widget/messages/settings/sv.js"(){cn={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),dn={};g(dn,{default:()=>pn});var pn,Ed=b({"node_modules/@webwriter/widget/messages/settings/sw.js"(){pn={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),hn={};g(hn,{default:()=>mn});var mn,xd=b({"node_modules/@webwriter/widget/messages/settings/ta.js"(){mn={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),fn={};g(fn,{default:()=>vn});var vn,Dd=b({"node_modules/@webwriter/widget/messages/settings/te.js"(){vn={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),gn={};g(gn,{default:()=>bn});var bn,Ad=b({"node_modules/@webwriter/widget/messages/settings/tg.js"(){bn={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),Cn={};g(Cn,{default:()=>yn});var yn,Bd=b({"node_modules/@webwriter/widget/messages/settings/th.js"(){yn={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),wn={};g(wn,{default:()=>En});var En,_d=b({"node_modules/@webwriter/widget/messages/settings/ti.js"(){En={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),xn={};g(xn,{default:()=>Dn});var Dn,kd=b({"node_modules/@webwriter/widget/messages/settings/tk.js"(){Dn={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),An={};g(An,{default:()=>Bn});var Bn,Fd=b({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){Bn={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),_n={};g(_n,{default:()=>kn});var kn,$d=b({"node_modules/@webwriter/widget/messages/settings/tr.js"(){kn={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),Fn={};g(Fn,{default:()=>$n});var $n,Sd=b({"node_modules/@webwriter/widget/messages/settings/uk.js"(){$n={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Sn={};g(Sn,{default:()=>Pn});var Pn,Pd=b({"node_modules/@webwriter/widget/messages/settings/ur.js"(){Pn={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),zn={};g(zn,{default:()=>On});var On,zd=b({"node_modules/@webwriter/widget/messages/settings/uz.js"(){On={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),jn={};g(jn,{default:()=>Tn});var Tn,Od=b({"node_modules/@webwriter/widget/messages/settings/vi.js"(){Tn={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),Mn={};g(Mn,{default:()=>Rn});var Rn,jd=b({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){Rn={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),Nn={};g(Nn,{default:()=>Ln});var Ln,Td=b({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){Ln={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),qn={};g(qn,{default:()=>Vn});var Vn,Md=b({"node_modules/@webwriter/widget/messages/settings/zh.js"(){Vn={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),In={};g(In,{default:()=>Un});var Un,Rd=b({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){Un={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Hn={};g(Hn,{default:()=>Wn});var Wn,Nd=b({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){Wn={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),St=globalThis,wu=St.ShadowRoot&&(St.ShadyCSS===void 0||St.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Eu=Symbol(),Kn=new WeakMap,Gn=class{constructor(e,t,u){if(this._$cssResult$=!0,u!==Eu)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(wu&&e===void 0){const u=t!==void 0&&t.length===1;u&&(e=Kn.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),u&&Kn.set(t,e))}return e}toString(){return this.cssText}},Ld=e=>new Gn(typeof e=="string"?e:e+"",void 0,Eu),V=(e,...t)=>{const u=e.length===1?e[0]:t.reduce((i,r,a)=>i+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[a+1],e[0]);return new Gn(u,e,Eu)},Zn=(e,t)=>{if(wu)e.adoptedStyleSheets=t.map(u=>u instanceof CSSStyleSheet?u:u.styleSheet);else for(const u of t){const i=document.createElement("style"),r=St.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=u.cssText,e.appendChild(i)}},Xn=wu?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let u="";for(const i of t.cssRules)u+=i.cssText;return Ld(u)})(e):e,{is:qd,defineProperty:Vd,getOwnPropertyDescriptor:Id,getOwnPropertyNames:Ud,getOwnPropertySymbols:Hd,getPrototypeOf:Wd}=Object,Pt=globalThis,Qn=Pt.trustedTypes,Kd=Qn?Qn.emptyScript:"",Gd=Pt.reactiveElementPolyfillSupport,ot=(e,t)=>e,We={toAttribute(e,t){switch(t){case Boolean:e=e?Kd:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let u=e;switch(t){case Boolean:u=e!==null;break;case Number:u=e===null?null:Number(e);break;case Object:case Array:try{u=JSON.parse(e)}catch{u=null}}return u}},xu=(e,t)=>!qd(e,t),Yn={attribute:!0,type:String,converter:We,reflect:!1,useDefault:!1,hasChanged:xu};Symbol.metadata??=Symbol("metadata"),Pt.litPropertyMetadata??=new WeakMap;var Ke=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Yn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const u=Symbol(),i=this.getPropertyDescriptor(e,u,t);i!==void 0&&Vd(this.prototype,e,i)}}static getPropertyDescriptor(e,t,u){const{get:i,set:r}=Id(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:i,set(a){const s=i?.call(this);r?.call(this,a),this.requestUpdate(e,s,u)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Yn}static _$Ei(){if(this.hasOwnProperty(ot("elementProperties")))return;const e=Wd(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ot("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ot("properties"))){const t=this.properties,u=[...Ud(t),...Hd(t)];for(const i of u)this.createProperty(i,t[i])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[u,i]of t)this.elementProperties.set(u,i)}this._$Eh=new Map;for(const[t,u]of this.elementProperties){const i=this._$Eu(t,u);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const u=new Set(e.flat(1/0).reverse());for(const i of u)t.unshift(Xn(i))}else e!==void 0&&t.push(Xn(e));return t}static _$Eu(e,t){const u=t.attribute;return u===!1?void 0:typeof u=="string"?u:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const u of t.keys())this.hasOwnProperty(u)&&(e.set(u,this[u]),delete this[u]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Zn(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,u){this._$AK(e,u)}_$ET(e,t){const u=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,u);if(i!==void 0&&u.reflect===!0){const r=(u.converter?.toAttribute!==void 0?u.converter:We).toAttribute(t,u.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){const u=this.constructor,i=u._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const r=u.getPropertyOptions(i),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:We;this._$Em=i;const s=a.fromAttribute(t,r.type);this[i]=s??this._$Ej?.get(i)??s,this._$Em=null}}requestUpdate(e,t,u,i=!1,r){if(e!==void 0){const a=this.constructor;if(i===!1&&(r=this[e]),u??=a.getPropertyOptions(e),!((u.hasChanged??xu)(r,t)||u.useDefault&&u.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,u))))return;this.C(e,t,u)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:u,reflect:i,wrapped:r},a){u&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),r!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||u||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}const u=this.constructor.elementProperties;if(u.size>0)for(const[i,r]of u){const{wrapped:a}=r,s=this[i];a!==!0||this._$AL.has(i)||s===void 0||this.C(i,void 0,r,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(u=>u.hostUpdate?.()),this.update(t)):this._$EM()}catch(u){throw e=!1,this._$EM(),u}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};Ke.elementStyles=[],Ke.shadowRootOptions={mode:"open"},Ke[ot("elementProperties")]=new Map,Ke[ot("finalized")]=new Map,Gd?.({ReactiveElement:Ke}),(Pt.reactiveElementVersions??=[]).push("2.1.2");var Du=globalThis,Jn=e=>e,zt=Du.trustedTypes,eo=zt?zt.createPolicy("lit-html",{createHTML:e=>e}):void 0,Au="$lit$",he=`lit$${Math.random().toFixed(9).slice(2)}$`,Bu="?"+he,Zd=`<${Bu}>`,Se=document,lt=()=>Se.createComment(""),ct=e=>e===null||typeof e!="object"&&typeof e!="function",_u=Array.isArray,to=e=>_u(e)||typeof e?.[Symbol.iterator]=="function",ku=`[ 	
\f\r]`,dt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,uo=/-->/g,io=/>/g,Pe=RegExp(`>|${ku}(?:([^\\s"'>=/]+)(${ku}*=${ku}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ro=/'/g,ao=/"/g,so=/^(?:script|style|textarea|title)$/i,Fu=e=>(t,...u)=>({_$litType$:e,strings:t,values:u}),y=Fu(1),no=Fu(2),Xd=Fu(3),Z=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),oo=new WeakMap,ze=Se.createTreeWalker(Se,129);function lo(e,t){if(!_u(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return eo!==void 0?eo.createHTML(t):t}var co=(e,t)=>{const u=e.length-1,i=[];let r,a=t===2?"<svg>":t===3?"<math>":"",s=dt;for(let n=0;n<u;n++){const o=e[n];let c,p,l=-1,m=0;for(;m<o.length&&(s.lastIndex=m,p=s.exec(o),p!==null);)m=s.lastIndex,s===dt?p[1]==="!--"?s=uo:p[1]!==void 0?s=io:p[2]!==void 0?(so.test(p[2])&&(r=RegExp("</"+p[2],"g")),s=Pe):p[3]!==void 0&&(s=Pe):s===Pe?p[0]===">"?(s=r??dt,l=-1):p[1]===void 0?l=-2:(l=s.lastIndex-p[2].length,c=p[1],s=p[3]===void 0?Pe:p[3]==='"'?ao:ro):s===ao||s===ro?s=Pe:s===uo||s===io?s=dt:(s=Pe,r=void 0);const d=s===Pe&&e[n+1].startsWith("/>")?" ":"";a+=s===dt?o+Zd:l>=0?(i.push(c),o.slice(0,l)+Au+o.slice(l)+he+d):o+he+(l===-2?n:d)}return[lo(e,a+(e[u]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},$u=class Sl{constructor({strings:t,_$litType$:u},i){let r;this.parts=[];let a=0,s=0;const n=t.length-1,o=this.parts,[c,p]=co(t,u);if(this.el=Sl.createElement(c,i),ze.currentNode=this.el.content,u===2||u===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(r=ze.nextNode())!==null&&o.length<n;){if(r.nodeType===1){if(r.hasAttributes())for(const l of r.getAttributeNames())if(l.endsWith(Au)){const m=p[s++],d=r.getAttribute(l).split(he),f=/([.?@])?(.*)/.exec(m);o.push({type:1,index:a,name:f[2],strings:d,ctor:f[1]==="."?ho:f[1]==="?"?mo:f[1]==="@"?fo:pt}),r.removeAttribute(l)}else l.startsWith(he)&&(o.push({type:6,index:a}),r.removeAttribute(l));if(so.test(r.tagName)){const l=r.textContent.split(he),m=l.length-1;if(m>0){r.textContent=zt?zt.emptyScript:"";for(let d=0;d<m;d++)r.append(l[d],lt()),ze.nextNode(),o.push({type:2,index:++a});r.append(l[m],lt())}}}else if(r.nodeType===8)if(r.data===Bu)o.push({type:2,index:a});else{let l=-1;for(;(l=r.data.indexOf(he,l+1))!==-1;)o.push({type:7,index:a}),l+=he.length-1}a++}}static createElement(t,u){const i=Se.createElement("template");return i.innerHTML=t,i}};function Oe(e,t,u=e,i){if(t===Z)return t;let r=i!==void 0?u._$Co?.[i]:u._$Cl;const a=ct(t)?void 0:t._$litDirective$;return r?.constructor!==a&&(r?._$AO?.(!1),a===void 0?r=void 0:(r=new a(e),r._$AT(e,u,i)),i!==void 0?(u._$Co??=[])[i]=r:u._$Cl=r),r!==void 0&&(t=Oe(e,r._$AS(e,t.values),r,i)),t}var po=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:u}=this._$AD,i=(e?.creationScope??Se).importNode(t,!0);ze.currentNode=i;let r=ze.nextNode(),a=0,s=0,n=u[0];for(;n!==void 0;){if(a===n.index){let o;n.type===2?o=new Ot(r,r.nextSibling,this,e):n.type===1?o=new n.ctor(r,n.name,n.strings,this,e):n.type===6&&(o=new vo(r,this,e)),this._$AV.push(o),n=u[++s]}a!==n?.index&&(r=ze.nextNode(),a++)}return ze.currentNode=Se,i}p(e){let t=0;for(const u of this._$AV)u!==void 0&&(u.strings!==void 0?(u._$AI(e,u,t),t+=u.strings.length-2):u._$AI(e[t])),t++}},Ot=class Pl{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,u,i,r){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=u,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const u=this._$AM;return u!==void 0&&t?.nodeType===11&&(t=u.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,u=this){t=Oe(this,t,u),ct(t)?t===A||t==null||t===""?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==Z&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):to(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==A&&ct(this._$AH)?this._$AA.nextSibling.data=t:this.T(Se.createTextNode(t)),this._$AH=t}$(t){const{values:u,_$litType$:i}=t,r=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=$u.createElement(lo(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(u);else{const a=new po(r,this),s=a.u(this.options);a.p(u),this.T(s),this._$AH=a}}_$AC(t){let u=oo.get(t.strings);return u===void 0&&oo.set(t.strings,u=new $u(t)),u}k(t){_u(this._$AH)||(this._$AH=[],this._$AR());const u=this._$AH;let i,r=0;for(const a of t)r===u.length?u.push(i=new Pl(this.O(lt()),this.O(lt()),this,this.options)):i=u[r],i._$AI(a),r++;r<u.length&&(this._$AR(i&&i._$AB.nextSibling,r),u.length=r)}_$AR(t=this._$AA.nextSibling,u){for(this._$AP?.(!1,!0,u);t!==this._$AB;){const i=Jn(t).nextSibling;Jn(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},pt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,u,i,r){this.type=1,this._$AH=A,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,u.length>2||u[0]!==""||u[1]!==""?(this._$AH=Array(u.length-1).fill(new String),this.strings=u):this._$AH=A}_$AI(e,t=this,u,i){const r=this.strings;let a=!1;if(r===void 0)e=Oe(this,e,t,0),a=!ct(e)||e!==this._$AH&&e!==Z,a&&(this._$AH=e);else{const s=e;let n,o;for(e=r[0],n=0;n<r.length-1;n++)o=Oe(this,s[u+n],t,n),o===Z&&(o=this._$AH[n]),a||=!ct(o)||o!==this._$AH[n],o===A?e=A:e!==A&&(e+=(o??"")+r[n+1]),this._$AH[n]=o}a&&!i&&this.j(e)}j(e){e===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ho=class extends pt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===A?void 0:e}},mo=class extends pt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==A)}},fo=class extends pt{constructor(e,t,u,i,r){super(e,t,u,i,r),this.type=5}_$AI(e,t=this){if((e=Oe(this,e,t,0)??A)===Z)return;const u=this._$AH,i=e===A&&u!==A||e.capture!==u.capture||e.once!==u.once||e.passive!==u.passive,r=e!==A&&(u===A||i);i&&this.element.removeEventListener(this.name,this,u),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},vo=class{constructor(e,t,u){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=u}get _$AU(){return this._$AM._$AU}_$AI(e){Oe(this,e)}},Qd={M:Au,P:he,A:Bu,C:1,L:co,R:po,D:to,V:Oe,I:Ot,H:pt,N:mo,U:fo,B:ho,F:vo},Yd=Du.litHtmlPolyfillSupport;Yd?.($u,Ot),(Du.litHtmlVersions??=[]).push("3.3.3");var Jd=(e,t,u)=>{const i=u?.renderBefore??t;let r=i._$litPart$;if(r===void 0){const a=u?.renderBefore??null;i._$litPart$=r=new Ot(t.insertBefore(lt(),a),a,void 0,u??{})}return r._$AI(e),r},Su=globalThis,Ge=class extends Ke{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Jd(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Z}};Ge._$litElement$=!0,Ge.finalized=!0,Su.litElementHydrateSupport?.({LitElement:Ge});var e4=Su.litElementPolyfillSupport;e4?.({LitElement:Ge}),(Su.litElementVersions??=[]).push("4.2.2");function go(e,t){return Object.is(e,t)}var M=null,ht=!1,jt=1,Tt=Symbol("SIGNAL");function Ze(e){const t=M;return M=e,t}function t4(){return M}function u4(){return ht}var Pu={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Mt(e){if(ht)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(M===null)return;M.consumerOnSignalRead(e);const t=M.nextProducerIndex++;if(Xe(M),t<M.producerNode.length&&M.producerNode[t]!==e&&zu(M)){const u=M.producerNode[t];Rt(u,M.producerIndexOfThis[t])}M.producerNode[t]!==e&&(M.producerNode[t]=e,M.producerIndexOfThis[t]=zu(M)?yo(e,M,t):0),M.producerLastReadVersion[t]=e.version}function i4(){jt++}function bo(e){if(!(!e.dirty&&e.lastCleanEpoch===jt)){if(!e.producerMustRecompute(e)&&!o4(e)){e.dirty=!1,e.lastCleanEpoch=jt;return}e.producerRecomputeValue(e),e.dirty=!1,e.lastCleanEpoch=jt}}function Co(e){if(e.liveConsumerNode===void 0)return;const t=ht;ht=!0;try{for(const u of e.liveConsumerNode)u.dirty||a4(u)}finally{ht=t}}function r4(){return M?.consumerAllowSignalWrites!==!1}function a4(e){e.dirty=!0,Co(e),e.consumerMarkedDirty?.call(e.wrapper??e)}function s4(e){return e&&(e.nextProducerIndex=0),Ze(e)}function n4(e,t){if(Ze(t),!(!e||e.producerNode===void 0||e.producerIndexOfThis===void 0||e.producerLastReadVersion===void 0)){if(zu(e))for(let u=e.nextProducerIndex;u<e.producerNode.length;u++)Rt(e.producerNode[u],e.producerIndexOfThis[u]);for(;e.producerNode.length>e.nextProducerIndex;)e.producerNode.pop(),e.producerLastReadVersion.pop(),e.producerIndexOfThis.pop()}}function o4(e){Xe(e);for(let t=0;t<e.producerNode.length;t++){const u=e.producerNode[t],i=e.producerLastReadVersion[t];if(i!==u.version||(bo(u),i!==u.version))return!0}return!1}function yo(e,t,u){if(Ou(e),Xe(e),e.liveConsumerNode.length===0){e.watched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)e.producerIndexOfThis[i]=yo(e.producerNode[i],e,i)}return e.liveConsumerIndexOfThis.push(u),e.liveConsumerNode.push(t)-1}function Rt(e,t){if(Ou(e),Xe(e),typeof ngDevMode<"u"&&ngDevMode&&t>=e.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${t} is out of bounds of ${e.liveConsumerNode.length} consumers)`);if(e.liveConsumerNode.length===1){e.unwatched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)Rt(e.producerNode[i],e.producerIndexOfThis[i])}const u=e.liveConsumerNode.length-1;if(e.liveConsumerNode[t]=e.liveConsumerNode[u],e.liveConsumerIndexOfThis[t]=e.liveConsumerIndexOfThis[u],e.liveConsumerNode.length--,e.liveConsumerIndexOfThis.length--,t<e.liveConsumerNode.length){const i=e.liveConsumerIndexOfThis[t],r=e.liveConsumerNode[t];Xe(r),r.producerIndexOfThis[i]=t}}function zu(e){return e.consumerIsAlwaysLive||(e?.liveConsumerNode?.length??0)>0}function Xe(e){e.producerNode??=[],e.producerIndexOfThis??=[],e.producerLastReadVersion??=[]}function Ou(e){e.liveConsumerNode??=[],e.liveConsumerIndexOfThis??=[]}function wo(e){if(bo(e),Mt(e),e.value===Mu)throw e.error;return e.value}function l4(e){const t=Object.create(c4);t.computation=e;const u=()=>wo(t);return u[Tt]=t,u}var ju=Symbol("UNSET"),Tu=Symbol("COMPUTING"),Mu=Symbol("ERRORED"),c4={...Pu,value:ju,dirty:!0,error:null,equal:go,producerMustRecompute(e){return e.value===ju||e.value===Tu},producerRecomputeValue(e){if(e.value===Tu)throw new Error("Detected cycle in computations.");const t=e.value;e.value=Tu;const u=s4(e);let i,r=!1;try{i=e.computation.call(e.wrapper),r=t!==ju&&t!==Mu&&e.equal.call(e.wrapper,t,i)}catch(a){i=Mu,e.error=a}finally{n4(e,u)}if(r){e.value=t;return}e.value=i,e.version++}};function d4(){throw new Error}var p4=d4;function h4(){p4()}function m4(e){const t=Object.create(g4);t.value=e;const u=()=>(Mt(t),t.value);return u[Tt]=t,u}function f4(){return Mt(this),this.value}function v4(e,t){r4()||h4(),e.equal.call(e.wrapper,e.value,t)||(e.value=t,b4(e))}var g4={...Pu,equal:go,value:void 0};function b4(e){e.version++,i4(),Co(e)}var L=Symbol("node"),T;(e=>{class t{[L];#e(){}static{e.isState=r=>typeof r=="object"&&#e in r}constructor(r,a={}){const n=m4(r)[Tt];if(this[L]=n,n.wrapper=this,a){const o=a.equals;o&&(n.equal=o),n.watched=a[e.subtle.watched],n.unwatched=a[e.subtle.unwatched]}}get(){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return f4.call(this[L])}set(r){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(u4())throw new Error("Writes to signals not permitted during Watcher callback");const a=this[L];v4(a,r)}}e.State=t;class u{[L];#e(){}static{e.isComputed=r=>typeof r=="object"&&#e in r}constructor(r,a){const n=l4(r)[Tt];if(n.consumerAllowSignalWrites=!0,this[L]=n,n.wrapper=this,a){const o=a.equals;o&&(n.equal=o),n.watched=a[e.subtle.watched],n.unwatched=a[e.subtle.unwatched]}}get(){if(!(0,e.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return wo(this[L])}}e.Computed=u,(i=>{function r(l){let m,d=null;try{d=Ze(null),m=l()}finally{Ze(d)}return m}i.untrack=r;function a(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return l[L].producerNode?.map(m=>m.wrapper)??[]}i.introspectSources=a;function s(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called introspectSinks without a Signal argument");return l[L].liveConsumerNode?.map(m=>m.wrapper)??[]}i.introspectSinks=s;function n(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called hasSinks without a Signal argument");const m=l[L].liveConsumerNode;return m?m.length>0:!1}i.hasSinks=n;function o(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called hasSources without a Computed or Watcher argument");const m=l[L].producerNode;return m?m.length>0:!1}i.hasSources=o;class c{[L];#e(){}static{e.isWatcher=m=>#e in m}constructor(m){let d=Object.create(Pu);d.wrapper=this,d.consumerMarkedDirty=m,d.consumerIsAlwaysLive=!0,d.consumerAllowSignalWrites=!1,d.producerNode=[],this[L]=d}#t(m){for(const d of m)if(!(0,e.isComputed)(d)&&!(0,e.isState)(d))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...m){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(m);const d=this[L];d.dirty=!1;const f=Ze(d);for(const C of m)Mt(C[L]);Ze(f)}unwatch(...m){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(m);const d=this[L];Xe(d);for(let f=d.producerNode.length-1;f>=0;f--)if(m.includes(d.producerNode[f].wrapper)){Rt(d.producerNode[f],d.producerIndexOfThis[f]);const C=d.producerNode.length-1;if(d.producerNode[f]=d.producerNode[C],d.producerIndexOfThis[f]=d.producerIndexOfThis[C],d.producerNode.length--,d.producerIndexOfThis.length--,d.nextProducerIndex--,f<d.producerNode.length){const x=d.producerIndexOfThis[f],w=d.producerNode[f];Ou(w),w.liveConsumerIndexOfThis[x]=f}}}getPending(){if(!(0,e.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[L].producerNode.filter(d=>d.dirty).map(d=>d.wrapper)}}i.Watcher=c;function p(){return t4()?.wrapper}i.currentComputed=p,i.watched=Symbol("watched"),i.unwatched=Symbol("unwatched")})(e.subtle||(e.subtle={}))})(T||(T={}));var Ru=!1,Eo=new T.subtle.Watcher(()=>{Ru||(Ru=!0,queueMicrotask(()=>{Ru=!1;for(const e of Eo.getPending())e.get();Eo.watch()}))}),C4=Symbol("SignalWatcherBrand"),y4=new FinalizationRegistry(e=>{e.unwatch(...T.subtle.introspectSources(e))}),xo=new WeakMap;function w4(e){return e[C4]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),e):class extends e{constructor(){super(...arguments),this._$St=new Map,this._$So=new T.State(0),this._$Si=!1}_$Sl(){var t,u;const i=[],r=[];this._$St.forEach((s,n)=>{(s?.beforeUpdate?i:r).push(n)});const a=(t=this.h)===null||t===void 0?void 0:t.getPending().filter(s=>s!==this._$Su&&!this._$St.has(s));i.forEach(s=>s.get()),(u=this._$Su)===null||u===void 0||u.get(),a.forEach(s=>s.get()),r.forEach(s=>s.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new T.Computed(()=>{this._$So.get(),super.performUpdate()});const t=this.h=new T.subtle.Watcher(function(){const u=xo.get(this);u!==void 0&&(u._$Si===!1&&(new Set(this.getPending()).has(u._$Su)?u.requestUpdate():u._$Sv()),this.watch())});xo.set(t,this),y4.register(this,t),t.watch(this._$Su),t.watch(...Array.from(this._$St).map(([u])=>u))}_$Sp(){if(this.h===void 0)return;let t=!1;this.h.unwatch(...T.subtle.introspectSources(this.h).filter(u=>{var i;const r=((i=this._$St.get(u))===null||i===void 0?void 0:i.manualDispose)!==!0;return r&&this._$St.delete(u),t||(t=!r),r})),t||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(t,u){var i;this._$S_();const r=new T.Computed(()=>{t()});return this.h.watch(r),this._$St.set(r,u),(i=u?.beforeUpdate)!==null&&i!==void 0&&i?T.subtle.untrack(()=>r.get()):this.updateComplete.then(()=>T.subtle.untrack(()=>r.get())),()=>{this._$St.delete(r),this.h.unwatch(r),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var se={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},mt=e=>(...t)=>({_$litDirective$:e,values:t}),ft=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,u){this._$Ct=e,this._$AM=t,this._$Ci=u}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:E4}=Qd,Do=e=>e,x4=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Ao=e=>e.strings===void 0,Bo=()=>document.createComment(""),vt=(e,t,u)=>{const i=e._$AA.parentNode,r=t===void 0?e._$AB:t._$AA;if(u===void 0){const a=i.insertBefore(Bo(),r),s=i.insertBefore(Bo(),r);u=new E4(a,s,e,e.options)}else{const a=u._$AB.nextSibling,s=u._$AM,n=s!==e;if(n){let o;u._$AQ?.(e),u._$AM=e,u._$AP!==void 0&&(o=e._$AU)!==s._$AU&&u._$AP(o)}if(a!==r||n){let o=u._$AA;for(;o!==a;){const c=Do(o).nextSibling;Do(i).insertBefore(o,r),o=c}}}return u},je=(e,t,u=e)=>(e._$AI(t,u),e),D4={},_o=(e,t=D4)=>e._$AH=t,A4=e=>e._$AH,Nu=e=>{e._$AR(),e._$AA.remove()},gt=(e,t)=>{const u=e._$AN;if(u===void 0)return!1;for(const i of u)i._$AO?.(t,!1),gt(i,t);return!0},Nt=e=>{let t,u;do{if((t=e._$AM)===void 0)break;u=t._$AN,u.delete(e),e=t}while(u?.size===0)},ko=e=>{for(let t;t=e._$AM;e=t){let u=t._$AN;if(u===void 0)t._$AN=u=new Set;else if(u.has(e))break;u.add(e),k4(t)}};function B4(e){this._$AN!==void 0?(Nt(this),this._$AM=e,ko(this)):this._$AM=e}function _4(e,t=!1,u=0){const i=this._$AH,r=this._$AN;if(r!==void 0&&r.size!==0)if(t)if(Array.isArray(i))for(let a=u;a<i.length;a++)gt(i[a],!1),Nt(i[a]);else i!=null&&(gt(i,!1),Nt(i));else gt(this,e)}var k4=e=>{e.type==se.CHILD&&(e._$AP??=_4,e._$AQ??=B4)},F4=class extends ft{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,u){super._$AT(e,t,u),ko(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(gt(this,e),Nt(this))}setValue(e){if(Ao(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},Lu=!1,qu=new T.subtle.Watcher(async()=>{Lu||(Lu=!0,queueMicrotask(()=>{Lu=!1;for(const e of qu.getPending())e.get();qu.watch()}))}),$4=class extends F4{_$S_(){var e,t;this._$Sm===void 0&&(this._$Sj=new T.Computed(()=>{var u;const i=(u=this._$SW)===null||u===void 0?void 0:u.get();return this.setValue(i),i}),this._$Sm=(t=(e=this._$Sk)===null||e===void 0?void 0:e.h)!==null&&t!==void 0?t:qu,this._$Sm.watch(this._$Sj),T.subtle.untrack(()=>{var u;return(u=this._$Sj)===null||u===void 0?void 0:u.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(e){return T.subtle.untrack(()=>e.get())}update(e,[t]){var u,i;return(u=this._$Sk)!==null&&u!==void 0||(this._$Sk=(i=e.options)===null||i===void 0?void 0:i.host),t!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=t,this._$S_(),T.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},S4=mt($4),Fo=e=>(t,...u)=>e(t,...u.map(i=>i instanceof T.State||i instanceof T.Computed?S4(i):i)),K3=Fo(y),G3=Fo(no),Z3=T.State,X3=T.Computed,$o=["options","data","localize"];function So(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var Po=new WeakMap;function Qe(e,t,u){if(!So())return;const i=Po.get(e)??Po.set(e,new Set).get(e);i.has(t)||(i.add(t),console.warn(u))}function P4(e,t){if(So())for(const u of $o){let i;try{i=e[u]}catch{continue}i===t&&Qe(e.constructor,`member:${u}`,`<${e.localName}>: the public member "${u}" holds a module controller. The editor reads "${u}" as a declaration, so store the controller in a private field (#${u}).`)}}function z4(e,t,u){const i=new AbortController,r=new AbortController,a=new MutationObserver(()=>n()),s=()=>{a.disconnect(),r.abort()},n=()=>r.signal.aborted?!i.signal.aborted:t()?!0:(s(),i.abort(),!1);if(u?.aborted)s();else{for(let o=e;o;){a.observe(o,{attributes:!0});const c=o.getRootNode();o=c instanceof ShadowRoot?c.host:null}u?.addEventListener("abort",s,{once:!0,signal:r.signal}),n()}return{signal:i.signal,check:n}}var zo=class{constructor(e,t={}){this.host=e,this.#e=t.root??(()=>e.shadowRoot)}#e;#t=null;#u=new Set;#r=new Set;get root(){const e=this.#e();if(!e)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return e}get connected(){return this.#t!==null}connect(){this.#t||(this.#t=new AbortController,P4(this.host,this),this.onConnect())}disconnect(){const e=this.#t;e&&(this.#t=null,e.abort())}refresh(){if(this.#t){for(const e of[...this.#r])e.check();this.onRefresh()}}subscribe(e){return this.#u.add(e),()=>this.#u.delete(e)}onConnect(){}onRefresh(){}get signal(){if(!this.#t)throw new Error(`${this.constructor.name} is not connected`);return this.#t.signal}listen(e,t,u,i={}){e.addEventListener(t,u,{...i,signal:this.signal})}cleanup(e){this.signal.addEventListener("abort",e,{once:!0})}notify(){for(const e of[...this.#u])e()}whileAllowed(e,t){const u=t?AbortSignal.any([t,this.signal]):this.signal,i=z4(this.host,e,u);if(!u.aborted&&!i.signal.aborted){this.#r.add(i);const r=()=>this.#r.delete(i);u.addEventListener("abort",r,{once:!0}),i.signal.addEventListener("abort",r,{once:!0})}return i.signal}},O4=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Vu(e){const t=e.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(t)&&!O4.has(t)}function Oo(e){return e.namespaceURI==="http://www.w3.org/1999/xhtml"&&e.localName==="script"&&!e.hasAttribute("src")&&Vu(e.getAttribute("type")??"")}function jo(e){return e==="individual"||e==="group"||e==="all"}function j4(e,t,u){const i=t?.getAttribute("data-scope")??u??e.getAttribute("data-scope")??"individual";return jo(i)?i:null}function T4(e){return e==="application/json"}function Lt(e){return!!e&&Oo(e)&&e.getAttribute("slot")==="data"&&T4(e.getAttribute("type"))}function bt(e){const t=new Map;for(const u of e.children){if(!Lt(u))continue;const i=u.getAttribute("data-scope");t.has(i)||t.set(i,u)}return t}function M4(e){const t=bt(e);return t.get(null)??t.values().next().value}function R4(e){return M4(e)??Array.from(e.children).find(t=>Oo(t)&&t.getAttribute("slot")!=="solution"&&t.getAttribute("slot")!=="data")??null}function To(e,t){return new Promise(u=>{let i=!1;const r=s=>{i||(i=!0,u(s))},a=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:t?.media,accept:t?.accept,resolve:r}});e.dispatchEvent(a),a.defaultPrevented||r(null)})}var qt=e=>typeof e=="number"&&Number.isFinite(e),Vt=e=>typeof e=="string",Mo=e=>typeof e=="boolean",Ro=e=>Array.isArray(e)&&e.every(qt),No=e=>{if(!e||typeof e!="object")return!1;const{columns:t,rows:u}=e;return Array.isArray(t)&&t.every(Vt)&&Array.isArray(u)&&u.every(i=>Array.isArray(i)&&i.every(r=>r===null||Vt(r)||qt(r)))},Lo={number:qt,string:Vt,boolean:Mo,series:Ro,table:No};function N4(e,t){return Object.hasOwn(Lo,e)&&Lo[e](t)}function L4(e,t){const{accepts:u}=e;return!Array.isArray(u)||!u.length?!0:typeof t=="string"&&u.includes(t)}var qo=new WeakMap;function q4(e,t){const u=qo.get(e);if(u){if(t&&t!==u)throw new TypeError("The widget already has different internals");return u}const i=t??e.attachInternals();return qo.set(e,i),i}var It=new WeakMap,Vo=["datapending","datachange","dataerror","datarelease"],Io=["contenteditable","lang","data-scope","id"];function Iu(e){for(let t=e;t;){const u=t.closest("[lang]");if(u)return u.getAttribute("lang")??"";const i=t.getRootNode();t=i instanceof ShadowRoot?i.host:null}return""}var V4=class{constructor(e,t={}){this.host=e,this.callbacks=t;const u=e.constructor.observedAttributes??[];this.#e=[...new Set(u)].filter(i=>!Io.includes(i)&&!t.frameworkAttributes?.includes(i))}#e;#t;#u;#r;#n=new Set;#a=new Map;get lang(){return this.callbacks.language?.()??Iu(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}getSnapshot=e=>{const t=e?bt(this.host).get(e)??null:this.dataBlock,u=this.#v(t),i=this.#a.get(e),r=Object.fromEntries(this.#e.map(n=>[n,this.host.getAttribute(n)])),a=i&&Object.keys(r).length===Object.keys(i.attributes).length&&Object.entries(r).every(([n,o])=>i.attributes[n]===o),s={editable:this.editable,lang:this.lang,attributes:a?i.attributes:Object.freeze(r),data:t?.textContent??null,dataBlock:t,dataMode:u?.mode??"local",dataReady:(!e||!!t)&&this.#f(t,u),dataError:u?.error??null,scopeId:u?.identity.scopeId,participantId:u?.identity.participantId,members:u?.identity.members};return i&&Object.entries(s).every(([n,o])=>i[n]===o)?i:(this.#a.set(e,Object.freeze(s)),s)};subscribe=e=>(this.#n.add(e),()=>{this.#n.delete(e)});#i(e,t){this.callbacks.update?.(e,t),this.#n.forEach(u=>u())}attributeChanged(e,t,u){t!==u&&(e==="lang"||e==="contenteditable"?this.contextChanged():e==="data-scope"||e==="id"?this.host.isConnected&&this.#h():this.#e.includes(e)&&this.#i(e,t))}contextChanged(){const e=this.lang,t=this.editable;if(e!==this.#u){const u=this.#u;this.#u=e,this.#i("lang",u)}if(t!==this.#r){const u=this.#r;this.#r=t,this.#i("editable",u)}}get dataBlock(){return R4(this.host)}#o(e){const t=e?.getAttribute("data-scope");return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,e?.type,e?.getAttribute("slot"),t,t??this.host.getAttribute("data-scope"),...Array.from(this.host.childNodes).filter(u=>u.nodeType===7&&u.nodeName==="ww-grouping").map(u=>u.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.dataBlock?.type??this.host.constructor.dataType}#s=new Map;#c=!1;#m;#p;get dataReady(){return this.#f(this.dataBlock)}#v(e){const t=this.#s.get(e);return t&&t.scope===this.#o(e)?t:void 0}#f(e,t=this.#v(e)){return this.host.isConnected&&(!Lt(e)||!!t?.ready)}#d(e){const t=this.#o(e),u=this.#s.get(e);if(u?.scope===t)return u;const i={scope:t,mode:"local",managed:!1,ready:!1,error:null,identity:{}};return this.#s.set(e,i),i}#h(){if(!(!this.host.isConnected||this.#c)){this.#c=!0;try{const e=new Set(bt(this.host).values());e.size||e.add(this.dataBlock);const t=e.values().next().value;let u=e.size!==this.#s.size||this.#m!==t;this.#m=t;for(const i of this.#s.keys())e.has(i)||this.#s.delete(i);for(const i of e){const r=this.#s.get(i),a=this.#d(i);if(a!==r&&(u=!0),a!==r&&Lt(i)){const s=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,n=new s("datarequest",{bubbles:!0,cancelable:!0});i.dispatchEvent(n)||(a.managed=!0)}!a.managed&&a.lastText!==(i?.textContent??null)&&(this.#l(i,a),u=!0)}u&&this.#i("data")}finally{this.#c=!1}}}#l(e,t){t.ready=!0,t.lastText=e?.textContent??null,t.error=null}#b=e=>{const t=e.target;if(!this.host.isConnected||t?.parentElement!==this.host||!Lt(t)||bt(this.host).get(t.getAttribute("data-scope"))!==t)return;if(e.type==="datarelease"){this.#s.delete(t),this.#h();return}const u=e.detail,i=this.#d(t);if(i.managed=!0,u?.mode?i.mode=u.mode:i.mode==="local"&&(i.mode=j4(this.host,t)??"local"),e.type==="datachange"){const{scopeId:r,participantId:a,members:s}=u??{},n=i.identity.members,o=n&&s&&n.length===s.length&&n.every((c,p)=>c===s[p]);i.identity={scopeId:r,participantId:a,members:o?n:s&&Object.freeze([...s])},this.#l(t,i)}else e.type==="datapending"?(i.ready=!1,i.identity={},i.error=null):i.error=new Error(u?.message??"Widget data is unavailable");this.#c||this.#i("data")};setData(e,t,u={}){if(!Vu(e))throw new TypeError(`'${e}' is not a data block type`);if(Object.keys(u).some(c=>c.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#h();const i=Object.entries(u).find(([c])=>c.toLowerCase()==="data-scope")?.[1];if(i!==void 0&&!jo(i))throw new TypeError("Unknown widget data-scope");const r=i?bt(this.host).get(i):this.dataBlock;if((Object.entries(u).find(([c])=>c.toLowerCase()==="slot")?.[1]??r?.getAttribute("slot"))==="data"&&e!=="application/json")throw new TypeError("Widget data requires application/json");if(i&&!r)throw new DOMException("Missing widget data-scope block","InvalidStateError");if(r&&this.#s.get(r)?.managed&&!this.#f(r))throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const s=e==="application/json"?t.replace(/</g,"\\u003c"):t;if(/<\/script[\s/>]/i.test(s))throw new TypeError("Data blocks cannot contain a closing script tag");const n=r??this.host.ownerDocument.createElement("script");for(const[c,p]of Object.entries(u))n.setAttribute(c,p);n.type=e,n.textContent=s,r||this.host.append(n);const o=this.#v(n);o&&!o.managed&&this.#l(n,o),this.#i("data")}connect(){const{host:e}=this;if(this.#t)return;const t=this.#t=e.ownerDocument,u=t.defaultView?.MutationObserver??MutationObserver;let i=It.get(t);if(!i){const a=new Set,s=new u(()=>a.forEach(n=>n.contextChanged()));s.observe(t.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),i={runtimes:a,observer:s},It.set(t,i)}i.runtimes.add(this),this.#s.clear(),this.#u=void 0,this.contextChanged();const r=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const a of Vo)r.addEventListener.call(e,a,this.#b);this.#p=new u(()=>this.#h()),this.#p.observe(e,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot","data-scope"]}),this.#h()}disconnect(){const e=this.#t;if(!e)return;this.#t=void 0,this.#p?.disconnect(),this.#p=void 0;const t=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const i of Vo)t.removeEventListener.call(this.host,i,this.#b);for(const i of this.#s.values())i.ready=!1,i.identity={};this.#a.clear();const u=It.get(e);u?.runtimes.delete(this),u&&!u.runtimes.size&&(u.observer.disconnect(),It.delete(e))}};function I4(e){return class extends e{connectedMoveCallback(){this.widgetRuntime.contextChanged(),super.connectedMoveCallback?.()}}}var Uo=(e,t,u)=>{const i=new Map;for(let r=t;r<=u;r++)i.set(e[r],r);return i},Uu=mt(class extends ft{constructor(e){if(super(e),e.type!==se.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,u){let i;u===void 0?u=t:t!==void 0&&(i=t);const r=[],a=[];let s=0;for(const n of e)r[s]=i?i(n,s):s,a[s]=u(n,s),s++;return{values:a,keys:r}}render(e,t,u){return this.dt(e,t,u).values}update(e,[t,u,i]){const r=A4(e),{values:a,keys:s}=this.dt(t,u,i);if(!Array.isArray(r))return this.ut=s,a;const n=this.ut??=[],o=[];let c,p,l=0,m=r.length-1,d=0,f=a.length-1;for(;l<=m&&d<=f;)if(r[l]===null)l++;else if(r[m]===null)m--;else if(n[l]===s[d])o[d]=je(r[l],a[d]),l++,d++;else if(n[m]===s[f])o[f]=je(r[m],a[f]),m--,f--;else if(n[l]===s[f])o[f]=je(r[l],a[f]),vt(e,o[f+1],r[l]),l++,f--;else if(n[m]===s[d])o[d]=je(r[m],a[d]),vt(e,r[l],r[m]),m--,d++;else if(c===void 0&&(c=Uo(s,d,f),p=Uo(n,l,m)),c.has(n[l]))if(c.has(n[m])){const C=p.get(s[d]),x=C!==void 0?r[C]:null;if(x===null){const w=vt(e,r[l]);je(w,a[d]),o[d]=w}else o[d]=je(x,a[d]),vt(e,r[l],x),r[C]=null;d++}else Nu(r[m]),m--;else Nu(r[l]),l++;for(;d<=f;){const C=vt(e,o[f+1]);je(C,a[d]),o[d++]=C}for(;l<=m;){const C=r[l++];C!==null&&Nu(C)}return this.ut=s,_o(e,o),Z}}),Ho={};g(Ho,{acceptsWidgetFile:()=>W4,formatWidgetDuration:()=>Ut,isBooleanOption:()=>Ee,isNumberOption:()=>Ct,isRecord:()=>R,isTemporalOption:()=>Ht,localizedText:()=>Ye,parseWidgetDuration:()=>Ku,readWidgetOption:()=>Y4,validWidgetNumber:()=>Xu,validWidgetOptionValue:()=>J4,widgetActionAvailable:()=>X4,widgetActionRows:()=>tp,widgetActionState:()=>Z4,widgetControls:()=>Jo,widgetDeclarations:()=>Yo,widgetMethod:()=>up,widgetOptionAttribute:()=>Go,widgetOptionAttributeValue:()=>Q4,widgetOptionDeclaration:()=>Kt,widgetOptionGroupState:()=>K4,widgetOptionState:()=>Qo,widgetOptionType:()=>Ko,widgetOptionTypes:()=>Gu,widgetOptionValue:()=>Ae,widgetReferenceOption:()=>ep,widgetTreeLeaves:()=>Wt});var U4={no:"nb",nb:"no"},H4={cnr:"sr-ME"};function Ye(e,t){if(typeof e=="string")return e;if(!e)return;const u=t.toLowerCase(),i=u.split("-")[0];let r;for(const[a,s]of Object.entries(e)){if(typeof s!="string"||!s)continue;const n=a.toLowerCase();if(n===u)return s;n===i&&(r??=s)}return r??(typeof e._=="string"&&e._||void 0)}var Hu=e=>e.trim().replace(/_/g,"-").toLowerCase();function Wu(e,t,u){if(!e)return;const i=[];for(let s=e;s;s=s.includes("-")?s.slice(0,s.lastIndexOf("-")):"")i.push(s);const r=i[i.length-1];for(const s of i)if(s!==r||s===e){const n=t.get(s);if(n)return n}for(const s of i){const n=u?.get(s),o=n&&Wu(Hu(n),t,null);if(o)return o}const a=[r];try{const s=new Intl.Locale(e).maximize(),n=s.script==="Aran"?"Arab":s.script,o=t.get(`${s.language}-${n}`.toLowerCase())??t.get(`${s.language}-${s.region}`.toLowerCase());if(o)return o;s.language!==r&&a.push(s.language)}catch{}for(const s of a){const n=t.get(s);if(n)return n}for(const s of a)for(const[n,o]of t)if(n.startsWith(`${s}-`))return o}function Wo(e,t,u,i={}){const r=new Map([t,...u].map(l=>[l.toLowerCase(),l])),a=new Map(Object.entries({...H4,...i}).map(([l,m])=>[Hu(l),m])),s=Hu(e),n=Wu(s,r,a);if(n)return n;const[o,...c]=s.split("-"),p=U4[o];return p&&Wu([p,...c].join("-"),r,a)||t}function Ut(e){if(!Number.isFinite(e)||e<0)return"";const[t,u=""]=e.toFixed(3).split("."),i=Number(t),r=Math.floor(i/3600),a=Math.floor(i/60)%60,s=u.replace(/0+$/,"");return`${r?`${r}:${String(a).padStart(2,"0")}`:String(a)}:${String(i%60).padStart(2,"0")}${s?`.${s}`:""}`}function Ku(e){const t=e.trim().split(":"),u=(a,s)=>(s===t.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(a);if(t.length>3||!t.every(u))return;const i=t.map(Number);if(i.slice(1).some(a=>a>=60))return;const r=i.reduce((a,s)=>a*60+s,0);return Number.isFinite(r)?r:void 0}var Gu=["text","textarea","language","checkbox","switch","number","range","duration","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","radio","segmented","tree","reference"],Ee=e=>e==="checkbox"||e==="switch",Ct=e=>e==="number"||e==="range"||e==="duration",Ht=e=>e==="date"||e==="datetime-local"||e==="time";function W4(e,t){if(!t?.trim())return!0;const u=e.type.split(";",1)[0].trim().toLowerCase();return t.toLowerCase().split(",").some(i=>{const r=i.trim();return r.startsWith(".")?e.name.toLowerCase().endsWith(r):r.endsWith("/*")?u.startsWith(r.slice(0,-1)):!!u&&u===r})}var R=e=>!!e&&typeof e=="object"&&!Array.isArray(e),xe=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,De=e=>typeof e=="string"?e:void 0,I=(e,t)=>typeof e=="string"||R(e)?Ye(e,t):void 0,Zu=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,t=>t.toUpperCase());function Ko(e){return Gu.includes(e)?e:"text"}function Go(e,t){return t.attribute===!1?null:typeof t.attribute=="string"?t.attribute:e.toLowerCase()}function Ae(e,t=0){return e==null||t>8?null:typeof e=="string"||typeof e=="boolean"?e:typeof e=="number"?Number.isFinite(e)?e:null:Array.isArray(e)?e.slice(0,1e3).map(u=>Ae(u,t+1)):R(e)&&Object.getPrototypeOf(e)===Object.prototype||R(e)&&Object.getPrototypeOf(e)===null?Object.fromEntries(Object.entries(e).slice(0,1e3).map(([u,i])=>[u,Ae(i,t+1)])):null}var Zo=e=>e!==void 0&&typeof e!="boolean",Xo=(e,t)=>{const u=I(e.disabled,t),i=Zo(e.hidden)||Zo(e.readOnly)||e.disabled!==void 0&&e.disabled!==!1;return{...xe(e.order)!==void 0?{order:e.order}:{},...e.hidden===!0?{hidden:!0}:{},...i?{disabled:u||!0}:{}}};function K4(e,t,u){const i=R(t)?t:{};return{name:e,label:I(i.label,u)??Zu(e),...xe(i.order)!==void 0?{order:i.order}:{},...I(i.description,u)?{description:I(i.description,u)}:{},...typeof i.open=="boolean"?{open:i.open}:{}}}function G4(e,t){const u=new Set;let i=1e3;const r=(a,s=0)=>s>8?[]:a.slice(0,Math.max(0,i)).flatMap(n=>{if(i--<=0||!R(n))return[];const o=I(n.label,t)??De(n.value)??"Group",c=I(n.description,t),p={label:o,...c?{description:c}:{}};if(Array.isArray(n.children)){const l=r(n.children,s+1);return l.length?[{...p,children:l}]:[]}return typeof n.value!="string"||u.has(n.value)?[]:(u.add(n.value),[{...p,value:n.value}])});return r(e)}function Wt(e){return e.flatMap(t=>t.children?Wt(t.children):typeof t.value=="string"?[{value:t.value,label:t.label,...t.description?{description:t.description}:{}}]:[])}function Qo(e,t,u,i){const r=R(t)?t:{},a=Ko(r.type),s=a==="tree"?G4(Array.isArray(r.options)?r.options:[],i):void 0,n=s?Wt(s):Array.isArray(r.options)?r.options.flatMap(c=>R(c)&&typeof c.value=="string"?[{value:c.value,label:I(c.label,i)??c.value,...I(c.description,i)?{description:I(c.description,i)}:{}}]:[]):void 0,o={...Xo(r,i),name:e,type:a,label:I(r.label,i)??Zu(e),attribute:Go(e,r),value:Ae(u),...Ee(a)&&r.attribute!==!1&&r.inverted===!0?{inverted:!0}:{},description:I(r.description,i),placeholder:I(r.placeholder,i),min:Ht(a)?De(r.min):xe(r.min),max:Ht(a)?De(r.max):xe(r.max),step:xe(r.step),pattern:De(r.pattern),minlength:xe(r.minlength),maxlength:xe(r.maxlength),swatches:Array.isArray(r.swatches)?r.swatches.filter(c=>typeof c=="string"):void 0,media:a==="media"&&(r.media==="image"||r.media==="audio"||r.media==="video")?r.media:void 0,accept:a==="media"?De(r.accept):void 0,multiple:a==="tree"||a==="select"&&r.multiple===!0||void 0,choices:n,tree:s,selector:a==="reference"?De(r.selector):void 0,excludeSelf:a==="reference"&&typeof r.excludeSelf=="boolean"?r.excludeSelf:void 0,group:De(r.group),unit:De(r.unit),steps:Ct(a)&&Array.isArray(r.steps)?[...new Set(r.steps.filter(c=>xe(c)!==void 0))].sort((c,p)=>c-p):void 0,readOnly:r.readOnly===!0||void 0};return Object.fromEntries(Object.entries(o).filter(([,c])=>c!==void 0))}function Z4(e,t,u){const i=R(t)?t:{},r=I(i.description,u),a=I(i.confirm,u);return{name:e,label:I(i.label,u)??Zu(e),...r?{description:r}:{},...Xo(i,u),...typeof i.group=="string"?{group:i.group}:{},...typeof i.buttonGroup=="string"?{buttonGroup:i.buttonGroup}:{},...typeof i.icon=="string"?{icon:i.icon}:{},...i.intent==="default"||i.intent==="danger"?{intent:i.intent}:{},...a?.trim()?{confirm:a}:i.confirm!==void 0?{disabled:!0}:{},...i.type==="file"?{type:"file",...typeof i.accept=="string"?{accept:i.accept}:{},...i.multiple===!0?{multiple:!0}:{}}:{type:"button"}}}function X4(e,t){return!t.hidden&&!t.disabled&&t.name===e.name&&t.type===e.type&&t.confirm===e.confirm&&t.accept===e.accept&&t.multiple===e.multiple}function Q4(e,t,u=!1,i=!1){return Ee(e)?t===!i?"":null:t===null||t===""?null:e==="object"||e==="array"||e==="tree"||e==="select"&&u?JSON.stringify(t):String(t)}function Yo(e){try{const t=e.options;return R(t)?t:{}}catch{return{}}}function Jo(e){const t=()=>Object.create(null),u=t(),i=t(),r=t(),a=t(),s=new Set;let n=0;function o(c,p,l){if(!c||!R(p)||"controls"in p)return;if(s.has(c)){delete u[c],delete i[c],delete r[c];return}if(s.add(c),p.permission===!0){if(!Ee(p.type)||p.inverted)return;const f=Kt(e,c,p);R(f)&&f.attribute!==!1&&(r[c]=f);return}const m=p.type==="button"||p.type==="file";if(!m&&p.type!==void 0&&!Gu.includes(p.type))return;const d=m?i:u;d[c]={...p,group:l,order:n++}}try{for(const[c,p]of Object.entries(Yo(e)))if(R(p)&&"controls"in p){if(!c||!R(p.controls)||p.type!==void 0)continue;a[c]={open:p.open,label:p.label,description:p.description,order:n++};for(const[l,m]of Object.entries(p.controls))o(l,m,c)}else o(c,p);return{fields:u,buttons:i,permissions:r,groups:a}}catch{return{fields:t(),buttons:t(),permissions:t(),groups:t()}}}function Kt(e,t,u){if(!R(u)||typeof u.attribute=="string"||u.attribute===!1)return u;let i;try{i=e.constructor.elementProperties}catch{return u}const r=i instanceof Map?i.get(t):void 0;return R(r)?typeof r.attribute=="string"||r.attribute===!1?{...u,attribute:r.attribute}:r.state===!0?{...u,attribute:!1}:u:u}function e0(e,t){if(t.inverted&&t.attribute!==null)return!e.hasAttribute(t.attribute);try{const u=e[t.name];if(u!==void 0||t.attribute===null)return Ae(u);const i=e.getAttribute(t.attribute);return Ee(t.type)?i!==null:i===null?null:Ct(t.type)?Ae(Number(i)):t.type==="object"||t.type==="array"||t.multiple?Ae(JSON.parse(i)):i}catch{return null}}function Y4(e,t,u,i){const r=Kt(e,t,u),a=Qo(t,r,null,i);return a.value=e0(e,a),a}function Xu(e,t){if(typeof t!="number"||!Number.isFinite(t))return!1;const u=e.type==="range"&&!e.steps?.length,i=typeof e.min=="number"?e.min:u||e.type==="duration"?0:void 0,r=typeof e.max=="number"?e.max:u?100:void 0;if(i!==void 0&&t<i||r!==void 0&&t>r)return!1;if(e.steps?.length)return e.steps.includes(t);const a=e.step??(u?1:0),s=a>0?(t-(i??0))/a:0;return Math.abs(s-Math.round(s))<1e-7}function J4(e,t,u){if(t===null||t==="")return!0;if(Ee(e.type))return typeof t=="boolean";if(Ct(e.type))return Xu(e,t);if(e.type==="reference")return typeof t=="string"&&!!e.choices?.some(i=>i.value===t);if(["select","tree","radio","segmented"].includes(e.type)){const i=e.type==="tree"?e0(u,e):null,r=a=>typeof a=="string"&&(e.type==="tree"?!!e.choices?.some(s=>s.value===a)||Array.isArray(i)&&i.includes(a):!e.choices?.length||e.choices.some(s=>s.value===a));return e.multiple?Array.isArray(t)&&t.every(r):r(t)}if(e.type==="array")return Array.isArray(t);if(e.type==="object")return R(t);if(typeof t!="string"||e.minlength!==void 0&&t.length<e.minlength||e.maxlength!==void 0&&t.length>e.maxlength)return!1;if(Ht(e.type)||e.type==="email"||e.type==="url"||e.pattern){const i=u.ownerDocument.createElement("input");return i.type=e.type,e.pattern&&(i.pattern=e.pattern),e.min!==void 0&&(i.min=String(e.min)),e.max!==void 0&&(i.max=String(e.max)),e.step!==void 0&&(i.step=String(e.step)),i.value=t,!!i.value&&i.checkValidity()}return!0}function ep(e,t,u,i,r=u){if(t.type!=="reference")return t;const a=new Map;r.querySelectorAll("[id]").forEach(s=>{s.id&&a.set(s.id,(a.get(s.id)??0)+1)});try{const s=Array.from(u.querySelectorAll(t.selector??"*")).flatMap(n=>{if(!i(n)||!n.id||a.get(n.id)!==1||t.excludeSelf!==!1&&n===e)return[];const o=n.getAttribute("aria-label")||n.getAttribute("title")||n.localName;return[{value:n.id,label:`${o} #${n.id}`}]});return{...t,choices:s,...typeof t.value=="string"&&t.value&&!s.some(n=>n.value===t.value)?{referenceMissing:!0}:{}}}catch{return{...t,choices:[],disabled:"Invalid reference selector"}}}function tp(e){const t=[];for(const u of e){const i=t.at(-1);u.buttonGroup&&i?.[0].buttonGroup===u.buttonGroup?i.push(u):t.push([u])}return t}function up(e,t){try{const u=typeof t=="string"?e[t]:t;return typeof u=="function"?u:void 0}catch{return}}var ip=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"fr",name:"French"},{code:"es",name:"Spanish"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"ru",name:"Russian"},{code:"it",name:"Italian"},{code:"pl",name:"Polish"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"hi",name:"Hindi"},{code:"ar",name:"Arabic"},{code:"bn",name:"Bangla"},{code:"ur",name:"Urdu"},{code:"id",name:"Indonesian"},{code:"fa",name:"Persian"},{code:"ja",name:"Japanese"},{code:"te",name:"Telugu"},{code:"tr",name:"Turkish"},{code:"vi",name:"Vietnamese"},{code:"ko",name:"Korean"},{code:"bg",name:"Bulgarian"},{code:"hr",name:"Croatian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"ro",name:"Romanian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"is",name:"Icelandic"},{code:"uk",name:"Ukrainian"},{code:"sr",name:"Serbian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"lb",name:"Luxembourgish"},{code:"be",name:"Belarusian"},{code:"ca",name:"Catalan"},{code:"gl",name:"Galician"},{code:"ms",name:"Malay"},{code:"he",name:"Hebrew"}],rp=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),t0=e=>e.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function u0(e){try{return new Intl.Locale(e).language}catch{return""}}function ap(e){const t=new Intl.DisplayNames([e],{type:"language",fallback:"none"});return t.resolvedOptions().locale.split("-")[0]===e.split("-")[0]?t.of(e):void 0}var Gt=[...ip].sort((e,t)=>e.name.localeCompare(t.name,"en",{sensitivity:"base"})).map(({code:e,name:t})=>{const u=ap(e),i=u&&t0(u)!==t0(t)&&!e.startsWith("en-")?`${t} (${u})`:t;return{value:e,label:i,description:e}}),sp=new Map(Gt.map(e=>[e.value,u0(e.value)]));function np(e=globalThis.navigator?.languages??[]){const t=new Set(e.map(u0)),u=[],i=[];for(const r of Gt)(t.has(sp.get(r.value))?u:i).push(r);return!u.length||!i.length?Gt:[...u,{...i[0],dividerBefore:!0},...i.slice(1)]}function op(e){const t=Gt.find(u=>u.value.toLowerCase()===e.toLowerCase());if(t)return t.label;try{return rp.of(e)??e}catch{return e}}var lp=globalThis.HTMLElement??class{},cp=class zl extends lp{static observedAttributes=["label","value","placeholder","disabled"];#e;#t;#u;constructor(){super();const t=this.attachShadow({mode:"open",delegatesFocus:!0}),u=this.ownerDocument,i=u.createElement("style");i.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#e=u.createElement("select"),this.#e.setAttribute("part","control"),this.#t=u.createElement("option"),this.#t.value="",this.#u=u.createElement("option"),this.#e.append(this.#t);for(const{value:r,label:a}of np(u.defaultView?.navigator.languages)){const s=u.createElement("option");s.value=r,s.textContent=a,this.#e.append(s)}this.#e.addEventListener("change",r=>{r.stopPropagation(),!this.disabled&&(this.value=this.#e.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),t.append(i,this.#e)}get label(){return this.getAttribute("label")??"Language"}set label(t){this.setAttribute("label",t)}get value(){return this.getAttribute("value")??""}set value(t){t?this.setAttribute("value",t):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(t){t===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",t)}get disabled(){return this.hasAttribute("disabled")}set disabled(t){this.toggleAttribute("disabled",t)}connectedCallback(){for(const t of zl.observedAttributes){if(!Object.hasOwn(this,t))continue;const u=Reflect.get(this,t);Reflect.deleteProperty(this,t),Reflect.set(this,t,u)}this.#e.setAttribute("aria-label",this.label),this.#e.disabled=this.disabled,this.#t.textContent=this.placeholder,this.#r()}attributeChangedCallback(t,u,i){u!==i&&(t==="value"?this.#r():t==="label"?this.#e.setAttribute("aria-label",this.label):t==="disabled"?this.#e.disabled=this.disabled:t==="placeholder"&&(this.#t.textContent=this.placeholder))}#r(){const t=this.value,u=t.toLowerCase(),i=Array.from(this.#e.options).find(r=>r!==this.#u&&r.value.toLowerCase()===u)?.value;t&&!i?(this.#u.value=t,this.#u.textContent=op(t),this.#t.after(this.#u)):this.#u.remove(),this.#e.value=i??t}};function dp(){const e=globalThis.customElements;e&&!e.get("ww-language-picker")&&e.define("ww-language-picker",cp)}var pp=V`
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

`;function hp(e,t){if(Ee(e.type))return t.checked;if(e.type==="select"&&e.multiple)return Array.from(t.selectedOptions,u=>u.value);if(Ct(e.type)){if(!t.value.trim())return null;const u=e.type==="duration"?Ku(t.value):t.valueAsNumber;if(!Xu(e,u)){t.setCustomValidity(e.steps?.length?`Choose one of ${e.steps.join(", ")}`:"Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),t.reportValidity();return}return u}if(e.type==="object"||e.type==="array"){if(!t.value.trim())return null;try{const u=Ae(JSON.parse(t.value));if(e.type==="array"?Array.isArray(u):R(u))return u;t.setCustomValidity(`Enter a JSON ${e.type}`)}catch{t.setCustomValidity("Enter valid JSON")}t.reportValidity();return}return t.value}function mp(e,t,u="",i){if(e.hidden)return A;const r=!!(e.disabled||e.readOnly),a=d=>{r||t(e.name,d)},s=d=>{if(r)return;const f=d.currentTarget;if("setCustomValidity"in f&&f.setCustomValidity(""),"checkValidity"in f&&!f.checkValidity()){f.reportValidity();return}const C=hp(e,f);C!==void 0&&a(C)},n=typeof e.disabled=="string"?e.disabled:void 0,o=y`${e.description?y`<span class="develop-field-help">${e.description}</span>`:A}
    ${n?y`<span class="develop-field-help">${n}</span>`:A}`,c=e.unit?y`<span class="widget-option-unit">${e.unit}</span>`:A,p=i?.label??y`<span class="develop-field-label" id=${`widget-${u}${e.name}`}>${e.label}</span>`;if(Ee(e.type))return y`
    <label class="develop-field widget-option-checkbox" title=${n??e.description??""}>
      <input type="checkbox" class=${e.type==="switch"?"editor-switch":A} role=${e.type==="switch"?"switch":A}
        .checked=${e.value===!0} ?disabled=${r} @change=${s} />
      <span class="develop-field-label">${e.label}</span>${c}
    </label>${o}
  `;const l=e.value===null?"":typeof e.value=="object"?JSON.stringify(e.value,void 0,2):String(e.value);if(e.type==="tree"){const d=new Set(Array.isArray(e.value)?e.value.filter(w=>typeof w=="string"):[]),f=(w,E)=>{const _=new Set(d);for(const D of w)E?_.add(D):_.delete(D);a([..._])},C=(w,E,_)=>{const D=Wt(w).map($=>$.value),O=D.filter($=>d.has($)).length;return y`<label><input type="checkbox" data-tree-group=${_??A} ?data-tree-select-all=${_===void 0}
        .checked=${D.length>0&&O===D.length} .indeterminate=${O>0&&O<D.length}
        ?disabled=${r||!D.length} @click=${$=>$.stopPropagation()}
        @change=${$=>f(D,$.currentTarget.checked)} />${E}</label>`},x=w=>y`<ul>${w.map(E=>y`<li>
      ${E.children?y`<details><summary>${C(E.children,E.label,E.label)}</summary>
        ${x(E.children)}</details>`:y`<label title=${E.description??""}>
        <input type="checkbox" data-value=${E.value} .checked=${d.has(E.value)} ?disabled=${r}
          @change=${_=>f([E.value],_.currentTarget.checked)} />${E.label}</label>`}
    </li>`)}</ul>`;return y`<div class="develop-field widget-option-field">${p}
      <div class="widget-option-tree" role="group" aria-label=${e.label}>
        ${C(e.tree??[],"Select all")}${x(e.tree??[])}
      </div>${o}</div>`}if(e.type==="radio"||e.type==="segmented"){const d=`widget-${u}${e.name}`;return y`<div class="develop-field widget-option-field">
      ${p}
      <div class=${e.type==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${e.type==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,e.choices?.length??1))}`:A}
        role="group" aria-labelledby=${d}>
        ${(e.choices??[]).map(f=>e.type==="radio"?y`
          <label><input type="radio" name=${d} value=${f.value} .checked=${e.value===f.value}
            ?disabled=${r} @change=${()=>a(f.value)} />${f.label}</label>`:y`
          <button type="button" aria-pressed=${e.value===f.value} title=${f.description??f.label}
            ?disabled=${r} @click=${()=>a(f.value)}>${f.label}</button>`)}
      </div>${c}${o}
    </div>`}let m;if(e.type==="duration")m=y`<input type="text" data-duration aria-label=${e.label} inputmode="decimal" .value=${typeof e.value=="number"?Ut(e.value):""}
      placeholder=${e.placeholder??"m:ss"} min=${e.min??0} max=${e.max??A} step=${e.step??A}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${s} />`;else if(e.type==="reference"||e.type==="select"){const d=e.choices??[],f=!!(l&&!d.some(C=>C.value===l));m=i?y`<style-combobox .label=${e.label} .editable=${!1} .disabled=${r}
      .multiple=${!!e.multiple} .values=${Array.isArray(e.value)?e.value.map(String):[]}
      .value=${l} .placeholder=${e.placeholder??"Default"}
      .options=${[...e.multiple?[]:[{value:"",label:"Default"}],...!e.multiple&&f?[{value:l,label:e.type==="reference"?`Missing reference: #${l}`:l,disabled:e.type==="reference"}]:[],...d]}
      @combobox-change=${C=>{if(C.stopPropagation(),e.type==="reference"&&C.detail.value&&!d.some(w=>w.value===C.detail.value))return;const x=C.detail.values??[];e.multiple?a(d.length?x.filter(w=>d.some(E=>E.value===w)):x):a(C.detail.value||null)}}></style-combobox>`:y`<select aria-label=${e.label} ?multiple=${e.multiple} ?disabled=${r} @change=${s}>
      ${e.multiple?A:y`<option value="" .selected=${!l}>${e.placeholder??"Default"}</option>`}
      ${!e.multiple&&f?y`<option .value=${l} .selected=${!0} ?disabled=${e.type==="reference"}>${e.type==="reference"?`Missing reference: #${l}`:l}</option>`:A}
      ${d.map(C=>y`<option .value=${C.value}
        .selected=${Array.isArray(e.value)?e.value.includes(C.value):C.value===l}>${C.label}</option>`)}
    </select>`}else if(e.type==="range"){const d=[...new Set(e.steps??[])].sort((x,w)=>x-w).filter(x=>(e.min===void 0||x>=Number(e.min))&&(e.max===void 0||x<=Number(e.max))),f=d.length>0,C=typeof e.value=="number"?e.value:Number(e.min??d[0]??0);m=y`<input type="range" aria-label=${e.label} min=${f?0:e.min??0} max=${f?d.length-1:e.max??100}
      step=${f?1:e.step??1} .value=${String(f?Math.max(0,d.indexOf(C)):C)}
      aria-valuetext=${`${l}${e.unit?` ${e.unit}`:""}`} ?disabled=${r}
      @input=${x=>{const w=x.currentTarget;a(f?d[Number(w.value)]:Number(w.value))}} /><output>${l}</output>`}else e.type==="color"?m=i?y`<ribbon-combobox variant="color" .name=${`widget-${u}${e.name}`} .label=${e.label}
      .value=${i.safeColor(l)} .swatches=${e.swatches??[]} .disabled=${r}
      @ribbon-combobox-change=${d=>{d.stopPropagation(),a(d.detail.value||null)}}></ribbon-combobox>`:y`<input type="color" aria-label=${e.label} .value=${l}
      ?disabled=${r} @change=${s} />
      ${e.swatches?.length?y`<select aria-label=${`${e.label} presets`} ?disabled=${r} @change=${s}>
        <option value="" .selected=${!e.swatches.includes(l)}>Custom</option>
        ${e.swatches.map(d=>y`<option .value=${d} .selected=${d===l}>${d}</option>`)}
      </select>`:A}`:e.type==="media"?m=y`<div class="widget-option-media">
      <input type="url" aria-label=${e.label} .value=${l} placeholder=${e.placeholder??"https://\u2026"}
        ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${s} />
      <button type="button" class="widget-option-media-pick" ?disabled=${r}
        @click=${async d=>{const f=d.currentTarget,C=i?.pickMedia?await i.pickMedia(e):await To(f,{media:e.media,accept:e.accept});C!==null&&!r&&a(C)}}>Choose…</button>
      ${l&&!r?y`<button type="button" class="widget-option-media-clear" @click=${()=>a(null)}>Clear</button>`:A}
    </div>`:e.type==="object"||e.type==="array"?m=y`<textarea data-json aria-label=${e.label} spellcheck="false" .value=${l} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${s}></textarea>`:e.type==="language"?(dp(),m=y`<ww-language-picker .label=${e.label} .value=${l} .placeholder=${e.placeholder} .disabled=${r}
      @change=${d=>a(d.currentTarget.value||null)}></ww-language-picker>`):e.type==="textarea"?m=y`<textarea aria-label=${e.label} .value=${l} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      minlength=${e.minlength??A} maxlength=${e.maxlength??A} @change=${s}></textarea>`:m=y`<input type=${e.type} aria-label=${e.label} .value=${l} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      min=${e.min??A} max=${e.max??A} step=${e.steps?.length?"any":e.step??(e.type==="number"?"any":A)}
      pattern=${e.pattern??A} minlength=${e.minlength??A} maxlength=${e.maxlength??A}
      @change=${s} />`;return y`<div class="develop-field widget-option-field">${p}
    <span class="widget-option-value">${m}${c}</span>${o}</div>`}function fp(e,t,u,i,r){const a=(c,p)=>(c.order??1/0)-(p.order??1/0),s=new Map(u.map(c=>[c.name,{...c,items:[]}])),n=[];for(const c of[...e,...t].sort(a)){if(c.hidden)continue;const p=c.group?s.get(c.group):void 0;p?p.items.push(c):n.push(c)}for(const c of s.values())c.items.length&&n.push(c);if(!n.length)return A;n.sort(a);function o(c){const p=[];for(const l of c)if("attribute"in l||"items"in l)p.push(l);else{const m=p.at(-1);Array.isArray(m)?m.push(l):p.push([l])}return Uu(p,l=>Array.isArray(l)?"buttons:"+l[0].name:("attribute"in l?"field:":"group:")+l.name,l=>{if(Array.isArray(l))return r(l);if("attribute"in l)return i(l);const m=y`
        ${l.description?y`<p class="develop-field-help">${l.description}</p>`:A}
        <div class="widget-option-group-fields">${o(l.items)}</div>`;return y`<section class="widget-option-group" data-group=${l.name}>
        ${l.open===void 0?y`<strong>${l.label}</strong>${m}`:y`<details .open=${l.open}><summary>${l.label}</summary>${m}</details>`}
      </section>`})}return y`<div class="widget-options">${o(n)}</div>`}var i0=Object.defineProperty,vp=Object.getOwnPropertyDescriptor,gp=Object.getOwnPropertyNames,bp=Object.prototype.hasOwnProperty,Cp=(e,t)=>{for(var u in t)i0(e,u,{get:t[u],enumerable:!0})},r0=(e,t,u,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of gp(t))!bp.call(e,r)&&r!==u&&i0(e,r,{get:()=>t[r],enumerable:!(i=vp(t,r))||i.enumerable});return e},a0=(e,t,u)=>(r0(e,t,"default"),u&&r0(u,t,"default")),s0={};Cp(s0,{LitElementWw:()=>c0,effectAccepts:()=>L4,hasShape:()=>N4,isBoolean:()=>Mo,isDataBlockType:()=>Vu,isNumber:()=>qt,isSeries:()=>Ro,isString:()=>Vt,isTable:()=>No,renderWidgetOptionField:()=>mp,renderWidgetOptions:()=>fp,requestMedia:()=>To,widgetInternals:()=>q4,widgetOptionControlStyles:()=>pp,withStatePreservingMoves:()=>I4});var n0={};a0(n0,Ho),a0(s0,n0);var o0=new WeakMap,l0=new WeakMap;function yp(e){const t=e.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(t?.hostname??""))return;const u=e.constructor;let i=l0.get(u);i||l0.set(u,i=new Set);const r=e,a=s=>{if(!s||typeof s!="object")return!1;const n=Object.getPrototypeOf(s);return n===Object.prototype||n===null};for(const s of $o){if(i.has(s))continue;let n;try{const o=r[s];n=s==="data"?!Object.hasOwn(e,s):o===void 0||(s==="localize"?typeof o?.getLocale=="function"&&typeof o?.setLocale=="function":a(o)&&Object.values(o).every(a))}catch{n=!1}n||(i.add(s),console.warn(`<${e.localName}> uses "${s}" for a value that conflicts with the WebWriter widget API.`))}}var c0=class extends w4(Ge){static scopedElements={};static dataType=void 0;localize;get registry(){const e=this.constructor;let t=o0.get(e);if(!t){t=new CustomElementRegistry;for(const[u,i]of Object.entries(e.scopedElements))t.define(u,i);o0.set(e,t)}return t}createRenderRoot(){const e=this.constructor,t=this.registry,u=this.shadowRoot??this.attachShadow({...e.shadowRootOptions,customElementRegistry:t});Zn(u,e.elementStyles),this.renderOptions.renderBefore??=u.firstChild;const i=u.customElementRegistry;return this.renderOptions.creationScope={importNode:(r,a)=>this.ownerDocument.importNode(r,{customElementRegistry:i,selfOnly:!a})},u}get editable(){return this.isContentEditable}get lang(){return Iu(this)}set lang(e){e==null?this.removeAttribute("lang"):this.setAttribute("lang",e)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...Io])]}attributeChangedCallback(e,t,u){super.attributeChangedCallback(e,t,u),this.#e.attributeChanged(e,t,u)}#e=new V4(this,{language:()=>this.lang,editable:()=>this.editable,update:(e,t)=>{if(e==="editable"||e==="data"||e==="lang"?this.requestUpdate(e,t):this.requestUpdate(),e==="lang"&&this.isConnected&&this.localize){const u=i=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:i}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),u)}catch(i){u(i)}}}});get widgetRuntime(){return this.#e}get data(){return this.#e.data}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#e.dataType}get dataReady(){return this.#e.dataReady}setData(e,t,u={}){this.#e.setData(e,t,u)}#t=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),yp(this),this.renderRoot.addEventListener("slotchange",this.#t),this.#e.connect()}disconnectedCallback(){this.#e.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#t),super.disconnectedCallback()}},Qu="en";function wp(e,t={}){const u={},i=new Map,r=new Map;for(const[a,s]of Object.entries(t))typeof s=="function"?i.set(a,s):u[a]=s;return{defaults:e,locales:Object.keys(t),catalogs:u,load(a){if(Object.hasOwn(u,a))return Promise.resolve(u[a]);const s=i.get(a);if(!s)return Promise.resolve(void 0);let n=r.get(a);return n||(n=new Promise(c=>c(s())).then(c=>u[a]=c.default).finally(()=>r.delete(a)),r.set(a,n)),n}}}function Ep(e){for(let t=e;t;){const u=t.widgetRuntime,i=u?u.lang:Iu(t);if(i||t.closest("[lang]"))return i;const r=t.getRootNode();t=r instanceof ShadowRoot?r.host:null}return""}function xp(e,t){return Wo(t,Qu,e.locales)}function Dp(e,t,u){return{...e.defaults,...e.catalogs[t],...typeof u=="function"?u():u}}var Zt=new WeakMap;function Ap(e,t){let u=Zt.get(e);if(!u){const a=new Set,s=new MutationObserver(()=>{for(const n of[...a])n()});s.observe(e,{attributes:!0,attributeFilter:["lang"],subtree:!0}),Zt.set(e,u={observer:s,listeners:a})}const{observer:i,listeners:r}=u;return r.add(t),()=>{r.delete(t),!(r.size>0||Zt.get(e)!==u)&&(i.disconnect(),Zt.delete(e))}}function d0(e,t){const u=[];for(let i=e;i;){const r=i.widgetRuntime,a=i.getRootNode();r&&u.push(r.subscribe(t)),(!r||a instanceof ShadowRoot)&&u.push(Ap(a,t)),i=a instanceof ShadowRoot?a.host:null}return()=>u.forEach(i=>i())}var Bp=class{#e;#t;#u;#r=null;#n=null;#a=new Set;#i;constructor(e,t,u){this.#e=e,this.#t=t,this.#u=u}get language(){return Ep(this.#e)}get locale(){const e=this.language;return this.#r?.language!==e&&(this.#r={language:e,locale:xp(this.#t,e)}),this.#r.locale}get loaded(){const e=this.locale;return e===Qu||Object.hasOwn(this.#t.catalogs,e)}get current(){const e=this.locale,t=this.#t.catalogs[e];if(t||this.#o(e),this.#n?.locale===e&&this.#n.catalog===t)return this.#n.table;const u=Dp(this.#t,e,this.#u);return typeof this.#u!="function"&&(this.#n={locale:e,catalog:t,table:u}),u}follow(e){const t=()=>`${this.locale} ${this.loaded}`;let u=t();const i=()=>{this.#o(this.locale);const n=t();n!==u&&(u=n,e())},r=d0(this.#e,i),a=()=>{this.#i=void 0,i()},s=this.#e.ownerDocument.defaultView;return s?.addEventListener("online",a),this.#a.add(i),this.#i=void 0,this.#o(this.locale),()=>{this.#a.delete(i),s?.removeEventListener("online",a),r()}}#o(e){e===this.#i||e===Qu||Object.hasOwn(this.#t.catalogs,e)||(this.#i=e,this.#t.load(e).then(()=>[...this.#a].forEach(t=>t()),t=>{const u={locale:e,error:t};this.#e.dispatchEvent(new CustomEvent("localizationerror",{detail:u,bubbles:!0,composed:!0}))}))}},_p={"af-NA":()=>Promise.resolve().then(()=>(Il(),Yi)),"af-ZA":()=>Promise.resolve().then(()=>(Ul(),er)),am:()=>Promise.resolve().then(()=>(Hl(),ur)),ar:()=>Promise.resolve().then(()=>(Wl(),rr)),az:()=>Promise.resolve().then(()=>(Kl(),sr)),be:()=>Promise.resolve().then(()=>(Gl(),or)),bg:()=>Promise.resolve().then(()=>(Zl(),cr)),bn:()=>Promise.resolve().then(()=>(Xl(),pr)),bs:()=>Promise.resolve().then(()=>(Ql(),mr)),ca:()=>Promise.resolve().then(()=>(Yl(),vr)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(Jl(),br)),ckb:()=>Promise.resolve().then(()=>(ec(),yr)),"ckb-Arab":()=>Promise.resolve().then(()=>(tc(),Er)),cs:()=>Promise.resolve().then(()=>(uc(),Dr)),cy:()=>Promise.resolve().then(()=>(ic(),Br)),da:()=>Promise.resolve().then(()=>(rc(),kr)),de:()=>Promise.resolve().then(()=>(ac(),$r)),dv:()=>Promise.resolve().then(()=>(sc(),Pr)),el:()=>Promise.resolve().then(()=>(nc(),Or)),es:()=>Promise.resolve().then(()=>(oc(),Tr)),et:()=>Promise.resolve().then(()=>(lc(),Rr)),eu:()=>Promise.resolve().then(()=>(cc(),Lr)),fa:()=>Promise.resolve().then(()=>(dc(),Vr)),fi:()=>Promise.resolve().then(()=>(pc(),Ur)),fil:()=>Promise.resolve().then(()=>(hc(),Wr)),fr:()=>Promise.resolve().then(()=>(mc(),Gr)),ga:()=>Promise.resolve().then(()=>(fc(),Xr)),gl:()=>Promise.resolve().then(()=>(vc(),Yr)),gu:()=>Promise.resolve().then(()=>(gc(),ea)),ha:()=>Promise.resolve().then(()=>(bc(),ua)),he:()=>Promise.resolve().then(()=>(Cc(),ra)),hi:()=>Promise.resolve().then(()=>(yc(),sa)),hr:()=>Promise.resolve().then(()=>(wc(),oa)),hu:()=>Promise.resolve().then(()=>(Ec(),ca)),hy:()=>Promise.resolve().then(()=>(xc(),pa)),id:()=>Promise.resolve().then(()=>(Dc(),ma)),is:()=>Promise.resolve().then(()=>(Ac(),va)),it:()=>Promise.resolve().then(()=>(Bc(),ba)),ja:()=>Promise.resolve().then(()=>(_c(),ya)),jv:()=>Promise.resolve().then(()=>(kc(),Ea)),ka:()=>Promise.resolve().then(()=>(Fc(),Da)),kk:()=>Promise.resolve().then(()=>($c(),Ba)),km:()=>Promise.resolve().then(()=>(Sc(),ka)),kn:()=>Promise.resolve().then(()=>(Pc(),$a)),ko:()=>Promise.resolve().then(()=>(zc(),Pa)),ku:()=>Promise.resolve().then(()=>(Oc(),Oa)),"ku-Arab":()=>Promise.resolve().then(()=>(jc(),Ta)),"ku-Latn":()=>Promise.resolve().then(()=>(Tc(),Ra)),ky:()=>Promise.resolve().then(()=>(Mc(),La)),la:()=>Promise.resolve().then(()=>(Rc(),Va)),lb:()=>Promise.resolve().then(()=>(Nc(),Ua)),lo:()=>Promise.resolve().then(()=>(Lc(),Wa)),lt:()=>Promise.resolve().then(()=>(qc(),Ga)),lv:()=>Promise.resolve().then(()=>(Vc(),Xa)),mk:()=>Promise.resolve().then(()=>(Ic(),Ya)),ml:()=>Promise.resolve().then(()=>(Uc(),es)),mn:()=>Promise.resolve().then(()=>(Hc(),us)),mr:()=>Promise.resolve().then(()=>(Wc(),rs)),ms:()=>Promise.resolve().then(()=>(Kc(),ss)),mt:()=>Promise.resolve().then(()=>(Gc(),os)),my:()=>Promise.resolve().then(()=>(Zc(),cs)),nb:()=>Promise.resolve().then(()=>(Xc(),ps)),ne:()=>Promise.resolve().then(()=>(Qc(),ms)),nl:()=>Promise.resolve().then(()=>(Yc(),vs)),nn:()=>Promise.resolve().then(()=>(Jc(),bs)),no:()=>Promise.resolve().then(()=>(ed(),ys)),om:()=>Promise.resolve().then(()=>(td(),Es)),or:()=>Promise.resolve().then(()=>(ud(),Ds)),pa:()=>Promise.resolve().then(()=>(id(),Bs)),pl:()=>Promise.resolve().then(()=>(rd(),ks)),ps:()=>Promise.resolve().then(()=>(ad(),$s)),pt:()=>Promise.resolve().then(()=>(sd(),Ps)),"pt-BR":()=>Promise.resolve().then(()=>(nd(),Os)),"pt-PT":()=>Promise.resolve().then(()=>(od(),Ts)),ro:()=>Promise.resolve().then(()=>(ld(),Rs)),ru:()=>Promise.resolve().then(()=>(cd(),Ls)),si:()=>Promise.resolve().then(()=>(dd(),Vs)),sk:()=>Promise.resolve().then(()=>(pd(),Us)),sl:()=>Promise.resolve().then(()=>(hd(),Ws)),so:()=>Promise.resolve().then(()=>(md(),Gs)),sq:()=>Promise.resolve().then(()=>(fd(),Xs)),sr:()=>Promise.resolve().then(()=>(vd(),Ys)),"sr-Cyrl":()=>Promise.resolve().then(()=>(gd(),en)),"sr-Latn":()=>Promise.resolve().then(()=>(bd(),un)),"sr-ME":()=>Promise.resolve().then(()=>(Cd(),an)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(yd(),nn)),sv:()=>Promise.resolve().then(()=>(wd(),ln)),sw:()=>Promise.resolve().then(()=>(Ed(),dn)),ta:()=>Promise.resolve().then(()=>(xd(),hn)),te:()=>Promise.resolve().then(()=>(Dd(),fn)),tg:()=>Promise.resolve().then(()=>(Ad(),gn)),th:()=>Promise.resolve().then(()=>(Bd(),Cn)),ti:()=>Promise.resolve().then(()=>(_d(),wn)),tk:()=>Promise.resolve().then(()=>(kd(),xn)),tpi:()=>Promise.resolve().then(()=>(Fd(),An)),tr:()=>Promise.resolve().then(()=>($d(),_n)),uk:()=>Promise.resolve().then(()=>(Sd(),Fn)),ur:()=>Promise.resolve().then(()=>(Pd(),Sn)),uz:()=>Promise.resolve().then(()=>(zd(),zn)),vi:()=>Promise.resolve().then(()=>(Od(),jn)),"yue-Hans":()=>Promise.resolve().then(()=>(jd(),Mn)),"yue-Hant":()=>Promise.resolve().then(()=>(Td(),Nn)),zh:()=>Promise.resolve().then(()=>(Md(),qn)),"zh-Hans":()=>Promise.resolve().then(()=>(Rd(),In)),"zh-Hant":()=>Promise.resolve().then(()=>(Nd(),Hn))},kp=wp({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},_p);function Fp(e,t){const u=e.ownerDocument.defaultView?.CSSStyleSheet??CSSStyleSheet,i=new u;return i.replaceSync(t),e.adoptedStyleSheets=[i,...e.adoptedStyleSheets],Object.assign(()=>{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(a=>a!==i)},{sheet:i})}var p0="ww-permissionsrequest";function $p(e){let t=e;for(let u=t.getRootNode();u instanceof ShadowRoot;u=t.getRootNode())t=u.host;return t}function Yu(e){let t;const u={provide:i=>t=i};return e.dispatchEvent(new CustomEvent(p0,{detail:u,bubbles:!0,composed:!0})),t}function Sp(e,t){return(Yu(e)??new Pp($p(e))).can(t)}var Pp=class extends zo{#e;#t={editing:!1,granted:[]};#u;#r=null;#n="";constructor(e,t={}){super(e,t),this.#e=t}get names(){return Object.keys(this.#a)}get#a(){const e=Jo(this.host).permissions;return Object.hasOwn(e,"edit")&&(Qe(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),delete e.edit),e}attributeOf(e){return this.#i(e,this.#a[e])}#i(e,t){const u=this.#e.attribute?.(e);if(u)return u;const i=Kt(this.host,e,t??{});return R(i)&&typeof i.attribute=="string"?i.attribute:e.toLowerCase()}get editing(){return this.#e.editing?this.#e.editing():this.#u?this.#u.editing:this.#o?.editable??this.host.isContentEditable}can(e){if(this.editing)return!0;if(e==="edit")return!1;const t=this.#a;return Object.hasOwn(t,e)?this.host.hasAttribute(this.#i(e,t[e])):this.#u?.can(e)??!1}getSnapshot(){return this.#t}onConnect(){this.#u=this.#e.editing?void 0:Yu(this.host),this.#u&&this.cleanup(this.#u.subscribe(()=>this.#s(!0))),this.listen(this.host,p0,t=>{t.target===this.host&&(t.stopPropagation(),t.detail.provide(this))}),this.cleanup(Fp(this.root,"[data-ww-can][hidden] { display: none !important; }"));const e=this.#o;e&&this.cleanup(e.subscribe(()=>this.#s())),this.listen(this.host,"optionschange",t=>{t.target===this.host&&this.#s()}),this.#r=new MutationObserver(()=>this.#s()),this.cleanup(()=>{this.#r?.disconnect(),this.#r=null,this.#n="",this.#u=void 0}),this.#s()}onRefresh(){this.#s()}get#o(){return this.host.widgetRuntime}#s(e=!1){const t=this.#a,u=["contenteditable"],i=[];for(const[n,o]of Object.entries(t)){const c=this.#i(n,o);u.push(c),this.host.hasAttribute(c)&&i.push(n)}this.#r&&u.join()!==this.#n&&(this.#n=u.join(),this.#r.observe(this.host,{attributeFilter:u}));const r=this.editing,a=this.#t,s=e||r!==a.editing||i.join()!==a.granted.join();s&&(this.#t={editing:r,granted:i});for(const n of this.root.querySelectorAll("[data-ww-can]")){const o=n.dataset.wwCan,c=r||o!=="edit"&&(Object.hasOwn(t,o)?i.includes(o):this.#u?.can(o)??!1);n.dataset.wwCanMode==="disable"?n.inert===c&&(n.inert=!c):!!n.hidden===c&&(n.hidden=!c)}s&&this.notify()}},Je=new WeakMap;function h0(e,t){Je.get(e)===t&&(Je.delete(e),t.watch?.disconnect(),t.lifetime.abort())}function zp(e,t){if(t.watch||Je.get(e)!==t)return;const u=e.ownerDocument.defaultView?.MutationObserver??MutationObserver,i=t.watch=new u(r);function r(){if(Je.get(e)!==t)return;if(!e.isConnected)return h0(e,t);i.disconnect();let a=e;for(;a;)a=a.parentNode??a.host??null,a&&i.observe(a,{childList:!0})}e.isConnected?r():queueMicrotask(r)}function m0(e,t){let u=Je.get(e);if(u)u.depth++;else{const s=e.ownerDocument.defaultView;u={depth:1,lifetime:new(s?.AbortController??AbortController)},Je.set(e,u);const n=s?.CustomEvent??CustomEvent;e.dispatchEvent(new n("ww-transaction",{bubbles:!0,composed:!0,detail:{signal:u.lifetime.signal}}))}const i=u,r=()=>{--i.depth===0&&h0(e,i)};let a=!1;try{const s=t();if(s&&typeof s.then=="function"){zp(e,i);const n=Promise.resolve(s).finally(r);return a=!0,n}return s}finally{a||r()}}var Op=["label","description","placeholder"],Ju=e=>typeof e.label=="function"||typeof e.description=="function"||!!e.children?.some(Ju);function me(e){const{type:t}=e;return t==="checkbox"||t==="switch"?"boolean":t==="number"||t==="range"||t==="duration"?"number":t==="tree"||t==="select"&&e.multiple===!0?"list":"string"}var jp=Object.freeze([]);function Te(e){const t=me(e);return e.default===void 0?t==="boolean"?!1:t==="list"?jp:void 0:ti(e,e.default)?.value??e.default}var ei=e=>me(e)==="boolean"&&e.default===!0;function Xt(e,t){const u=e.replace(/[A-Z]/g,i=>`-${i.toLowerCase()}`);return t.attribute??(ei(t)?`no-${u}`:u)}function Qt(e){const t=u=>u.flatMap(i=>i.children?t(i.children):i.value===void 0?[]:[i]);return t(e.options??[])}function Yt(e,t){return typeof e!="object"||typeof t!="object"?e===t:e.length===t.length&&e.every((u,i)=>u===t[i])}var f0=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,v0=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,g0={date:new RegExp(`^${f0}$`),time:new RegExp(`^${v0}$`),"datetime-local":new RegExp(`^${f0}T${v0}$`),color:/^#[0-9a-f]{6}$/};function Tp(e,t){const{type:u,pattern:i,minlength:r,maxlength:a}=e;if(typeof u=="string"&&g0[u]&&!g0[u].test(t)||r!==void 0&&t.length<r||a!==void 0&&t.length>a)return!1;if(u==="select"||u==="radio"||u==="segmented"){const s=Qt(e);if(s.length&&!s.some(n=>n.value===t))return!1}if(i===void 0)return!0;try{return new RegExp(`^(?:${i})$`,"v").test(t)}catch{return!0}}function Mp(e,t){const{steps:u,type:i}=e,r=e.min??(i==="duration"?0:-1/0),a=Math.min(Math.max(t,r),e.max??1/0);return u?.length?u.reduce((s,n)=>Math.abs(n-a)<Math.abs(s-a)?n:s):a}function ti(e,t){switch(me(e)){case"boolean":return typeof t=="boolean"?{value:t}:null;case"number":{const u=typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):NaN;return Number.isFinite(u)?{value:Mp(e,u)}:null}case"list":{if(!Array.isArray(t)||!t.every(r=>typeof r=="string"))return null;const u=Qt(e).map(r=>r.value);if(u.length&&!t.every(r=>u.includes(r)))return null;const i=u.length?u.filter(r=>t.includes(r)):[...new Set(t)];return{value:Object.freeze(i)}}default:{if(typeof t!="string"&&typeof t!="number")return null;const u=e.type==="color"?String(t).toLowerCase():String(t);return Tp(e,u)?{value:u}:null}}}var ui=e=>e==null||e==="";function Jt(e,t,u=Te(e)){if(ui(t))return Te(e);const i=ti(e,t);return i?i.value:u}function b0(e,t){const u=me(e);if(u==="boolean")return t!==null!==ei(e);if(u!=="list"||ui(t))return Jt(e,t);let i;try{i=JSON.parse(t)}catch{return Te(e)}if(!Array.isArray(i))return Te(e);const r=Qt(e).map(a=>a.value);return Jt(e,i.filter(a=>typeof a=="string"&&(!r.length||r.includes(a))))}function C0(e,t){const u=Jt(e,t);return u===void 0||Yt(u,Te(e))?null:typeof u=="boolean"?"":typeof u=="object"?JSON.stringify(u):String(u)}var Rp=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,y0=/^(text|search|url|tel|email|password|textarea)$/,ii=e=>e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement,ri=(e,t)=>t.type==="duration"&&y0.test(e.type),ai=(e,t)=>e.type==="range"&&!!t.steps?.length,Np=(e,t)=>e.type==="radio"||e.type==="checkbox"&&t!=="boolean";function yt(e,t,u){e.getAttribute(t)!==u&&e.setAttribute(t,u)}function Lp(e,t,u,i){const r=me(t);if(e instanceof HTMLSelectElement&&r==="list")return{value:[...e.selectedOptions].map(s=>s.value)};if(e.type==="checkbox"){const s=e;if(r==="boolean")return{value:s.checked};if(r!=="list")return s.checked?{value:s.value}:{value:null};const n=(Array.isArray(u)?u:[]).filter(o=>o!==s.value);return{value:s.checked?[...n,s.value]:n}}if(e.type==="radio")return e.checked?{value:e.value}:void 0;if(r==="list")return;if(r!=="number")return{value:e.value};if(e.value.trim()==="")return i?{value:null}:void 0;if(ai(e,t))return{value:t.steps[Number(e.value)]};const a=ri(e,t)?Ku(e.value):Number(e.value);return a===void 0||Number.isNaN(a)?void 0:{value:a}}function w0(e,t,u){const i=me(t),r=Array.isArray(u)?u:[];if(e instanceof HTMLSelectElement&&i==="list")for(const a of e.options)a.selected=r.includes(a.value);else if(e.type==="checkbox"||e.type==="radio"){const a=e;a.checked=i==="boolean"?u===!0:i==="list"?r.includes(a.value):a.value===String(u??"")}else{let a=String(u??"");typeof u=="number"&&ai(e,t)?a=String(t.steps.indexOf(u)):typeof u=="number"&&ri(e,t)&&(a=Ut(u)),e.value!==a&&(e.value=a)}}function qp(e){if(e.hasAttribute("aria-labelledby"))return!0;for(const t of e.labels??[]){const u=t.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let i=u.nextNode();i;i=u.nextNode())if(!e.contains(i)&&i.nodeValue?.trim())return!0}return!1}var Vp=new Set([Object,Array,"object","array"]),Ip=class extends zo{#e;#t;#u={values:{},disabled:{}};#r="";#n=new Map;#a=new WeakMap;#i=null;#o=new Map;#s=!1;constructor(e,t={}){super(e,t),this.#e=t,this.#t=new Bp(e,kp,t.messages)}get declarations(){return this.#e.declarations??this.host.constructor.settings??{}}get language(){return this.#t.language}get(e){const t=this.declarations[e];if(!t)return;const u=this.host.getAttribute(Xt(e,t)),i=this.#n.get(e);if(i&&i.text===u)return i.value;const r=b0(t,u);return this.#n.set(e,{text:u,value:r}),r}set(e,t){const u=this.declarations[e];if(!u)return!1;const i=ui(t)?{value:Te(u)}:ti(u,t);if(!i)return!1;if(Yt(i.value,this.get(e)))return!0;const r=Xt(e,u),a=C0(u,i.value),{rendered:s}=this.#e;return m0(this.host,()=>(a===null?this.host.removeAttribute(r):this.host.setAttribute(r,a),s?.())),!0}disabledOf(e){const t=this.declarations[e]?.disabled;return(typeof t=="function"?t(this.host):t)??!1}labelOf(e,t){const u=this.declarations[e];if(t===void 0)return Ye(this.#c(u?.label),this.language)??e;const i=u?Qt(u).find(r=>r.value===t):void 0;return Ye(this.#c(i?.label),this.language)??t}#c(e){return typeof e=="function"?e(this.host):e}#m(e){return e.some(Ju)?e.map(({label:t,description:u,children:i,...r})=>({...r,...t===void 0?{}:{label:this.#c(t)},...u===void 0?{}:{description:this.#c(u)},...i?{children:this.#m(i)}:{}})):e}#p(e){const t=Op.filter(i=>typeof e[i]=="function").map(i=>[i,this.#c(e[i])]),u=e.options?.some(Ju)?[["options",this.#m(e.options)]]:[];return Object.fromEntries([...t,...u])}editorOptions(){const e=Object.entries(this.declarations).map(([t,u])=>{const{default:i,disabled:r,...a}=u,s=this.disabledOf(t),n=Xt(t,u),o=ei(u)?{attribute:n,inverted:!0}:{attribute:n},c=s===!1?{}:{disabled:s};return[t,{...a,...this.#p(u),...o,...c}]});return Object.fromEntries(e)}defineProperties(e=this.host){const t=[],u=()=>{for(const{name:i,previous:r,descriptor:a}of t.splice(0).reverse()){const s=Object.getOwnPropertyDescriptor(e,i);s?.get!==a.get||s?.set!==a.set||(r?Object.defineProperty(e,i,r):Reflect.deleteProperty(e,i))}};try{for(const i of Object.keys(this.declarations)){const r=Object.getOwnPropertyDescriptor(e,i),a={get:()=>this.get(i),set:s=>{this.set(i,s)},configurable:!0,enumerable:!0};Object.defineProperty(e,i,a),t.push({name:i,previous:r,descriptor:a})}}catch(i){throw u(),i}return u}getSnapshot(){return this.#u}onConnect(){this.#v();const e=new MutationObserver(()=>this.#d());e.observe(this.host,{attributes:!0}),this.cleanup(()=>e.disconnect()),this.cleanup(d0(this.host,()=>this.#d())),this.cleanup(this.#t.follow(()=>this.#d())),this.listen(this.root,"input",t=>this.#y(t,!1)),this.listen(this.root,"change",t=>this.#y(t,!0)),this.listen(this.root,"focusout",t=>{this.#i&&t.target===this.#i.control&&this.#w(this.#i.control)}),this.cleanup(()=>{this.#g();for(const t of this.#o.values())t.remove();this.#o.clear(),this.#n.clear(),this.#s=!1}),this.#r=this.#f(),this.#d()}onRefresh(){this.#d()}#v(){const{host:e}=this,t=e.constructor;for(const[u,i]of Object.entries(this.declarations)){const r=Object.getOwnPropertyDescriptor(e,u);r&&"value"in r&&Qe(t,`setting-shadowed:${u}`,`<${e.localName}>: a class field named "${u}" shadows the setting of that name. Remove the field; the setting provides the property.`),Vp.has(i.type)&&Qe(t,`setting-type:${u}`,`<${e.localName}>: the setting "${u}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`)}}#f(){const e=Object.entries(this.declarations);return JSON.stringify([this.language,e.map(([t])=>this.disabledOf(t)),e.map(([,t])=>this.#p(t))])}#d(){const e=Object.keys(this.declarations),t=Object.fromEntries(e.map(o=>[o,this.get(o)])),u=Object.fromEntries(e.map(o=>[o,this.disabledOf(o)]).filter(([,o])=>o)),i=this.#u,r=!e.every(o=>o in i.values&&Yt(t[o],i.values[o]))||JSON.stringify(u)!==JSON.stringify(i.disabled);r&&(this.#u={values:t,disabled:u});const a=this.#f();a!==this.#r&&(this.#r=a,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:s}=this;for(const o of s.querySelectorAll("[data-ww-setting-label]"))this.#b(o);const n=[...s.querySelectorAll("[data-ww-setting]")].filter(ii);for(const o of n)this.#C(o,!1);this.#h(n),r&&this.notify()}#h(e){this.#s||!e.some(t=>t.closest("[data-ww-can]"))||(this.#s=!0,!Yu(this.host)&&Qe(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#l(e,t,u){const i=this.#a.get(e)?.get(t),r=e.getAttribute(t);if(r!==null&&r!==i)return;if(u===null){r!==null&&e.removeAttribute(t),this.#a.get(e)?.delete(t);return}yt(e,t,u),(this.#a.get(e)??this.#a.set(e,new Map).get(e)).set(t,u)}#b(e){const[t,u]=e.dataset.wwSettingLabel.split("=",2);if(!this.declarations[t])return;const i=this.#a.get(e)?.get("text");if(e.childNodes.length&&e.textContent!==i)return;const r=this.labelOf(t,u);e.textContent!==r&&(e.textContent=r),(this.#a.get(e)??this.#a.set(e,new Map).get(e)).set("text",r)}#C(e,t){const u=e.dataset.wwSetting,i=this.declarations[u];if(!i){Qe(this.host.constructor,`setting-unknown:${u}`,`<${this.host.localName}>: data-ww-setting="${u}" names no declared setting.`);return}const r=me(i);this.#E(e,i,r),e instanceof HTMLSelectElement&&this.#x(e,i),e.type==="color"&&this.#D(e,u,i),!t&&Rp.test(e.type)&&this.root.activeElement===e||(w0(e,i,this.get(u)),e.setCustomValidity(""));const s=this.disabledOf(u);e.disabled!==!!s&&(e.disabled=!!s);const n=s&&s!==!0?Ye(s,this.language)??null:null;this.#l(e,"aria-description",n),this.#l(e,"title",n);const o=qp(e)?null:Np(e,r)?this.labelOf(u,e.value):this.labelOf(u);this.#l(e,"aria-label",o)}#E(e,t,u){if(u==="number"&&(e.type==="number"||e.type==="range")){const{steps:i}=t,r=ai(e,t),a=r?{min:0,max:i.length-1,step:1}:{min:t.min,max:t.max,step:t.step};for(const[o,c]of Object.entries(a))c!==void 0&&yt(e,o,String(c));if(a.step===void 0&&this.#l(e,"step","any"),e.type!=="range")return;const s=this.get(e.dataset.wwSetting),n=typeof s!="number"?null:t.type==="duration"?Ut(s):t.unit?`${s} ${t.unit}`:r?String(s):null;this.#l(e,"aria-valuetext",n)}else if(u==="string"&&y0.test(e.type)){const{pattern:i,minlength:r,maxlength:a}=t;i!==void 0&&e.localName==="input"&&yt(e,"pattern",i),r!==void 0&&yt(e,"minlength",String(r)),a!==void 0&&yt(e,"maxlength",String(a))}}#x(e,t){if([...e.children].some(l=>!l.hasAttribute("data-ww-choice")))return;const{language:u}=this,i=l=>Ye(l.label,u)??l.value??"",r=t.unit?` ${t.unit}`:"",a=me(t)==="number"?(t.steps??[]).map(l=>({value:String(l),label:`${l}${r}`})):this.#m(t.options??[]),s=l=>l.children?l.children.flatMap(s):l.value===void 0?[]:[l],n=JSON.stringify([u,a]);if(this.#a.get(e)?.get("choices")===n&&e.options.length===a.flatMap(s).length)return;const o=e.ownerDocument,c=l=>{const m=o.createElement("option");return m.setAttribute("data-ww-choice",""),m.value=l.value,m.textContent=i(l),m};e.replaceChildren(...a.flatMap(l=>{if(!l.children)return l.value===void 0?[]:[c(l)];const m=o.createElement("optgroup");return m.setAttribute("data-ww-choice",""),m.label=i(l),m.append(...s(l).map(c)),[m]})),(this.#a.get(e)??this.#a.set(e,new Map).get(e)).set("choices",n)}#D(e,t,u){const i=u.swatches??[],r=`ww-swatches-${t}`,a=e.getAttribute("list");if(a!==null&&a!==this.#a.get(e)?.get("list"))return;let s=this.#o.get(t);if(!i.length){s?.remove(),this.#o.delete(t),this.#l(e,"list",null);return}s||(s=e.ownerDocument.createElement("datalist"),s.id=r,s.setAttribute("data-ww-swatches",""),this.#o.set(t,s)),[...s.options].map(n=>n.value).join()!==i.join()&&s.replaceChildren(...i.map(n=>{const o=e.ownerDocument.createElement("option");return o.value=n,o})),s.parentNode!==this.root&&this.root.append(s),this.#l(e,"list",r)}#y(e,t){const u=e.target.closest?.("[data-ww-setting]");if(!ii(u))return;const i=u.dataset.wwSetting,r=this.declarations[i];if(!r)return;const a=u.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(i)||a&&!Sp(this.host,a)){this.#i?.control===u&&this.#g(),w0(u,r,this.get(i));return}const s=Lp(u,r,this.get(i),t);if(s){this.#A(u);const n=this.set(i,s.value);u.setCustomValidity(n?"":this.#t.current.invalid)}else me(r)==="number"&&u.value.trim()!==""&&ri(u,r)&&u.setCustomValidity(this.#t.current.invalidDuration);t&&this.#w(u)}#A(e){if(this.#i&&this.#i.control!==e&&this.#g(),!this.#i){let t;m0(this.host,()=>new Promise(u=>t=u)),this.#i={control:e,close:t,timer:void 0}}clearTimeout(this.#i.timer),this.#i.timer=setTimeout(()=>this.#g(),this.#e.entryTimeout??5e3)}#w(e){this.#g();const t=e.dataset.wwSetting;for(const u of this.root.querySelectorAll("[data-ww-setting]"))ii(u)&&u.dataset.wwSetting===t&&this.#C(u,!0)}#g(){const e=this.#i;if(!e)return;this.#i=null,clearTimeout(e.timer);const t=this.connected?this.#e.rendered?.():void 0;t?t.then(e.close,e.close):e.close()}},si=new WeakMap,E0=new WeakSet;function Up(e,t,u){const i={attribute:Xt(t,u),reflect:!0,noAccessor:!0,converter:{fromAttribute:r=>b0(u,r),toAttribute:r=>C0(u,r)}};e.createProperty(t,i),Object.defineProperty(e.prototype,t,{get(){const r=si.get(this);return r&&t in r?r[t]:Te(u)},set(r){const a=this[t],s=Jt(u,r,a);if(Yt(s,a))return;const n=si.get(this)??si.set(this,{}).get(this);n[t]=s,this.requestUpdate(t,a)},configurable:!0,enumerable:!0})}function Hp(e,t,u={}){class i extends e{static settings=t;static finalize(){if(!E0.has(this)){E0.add(this);const a=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[s,n]of Object.entries(a??{}))Up(this,s,n)}e.finalize.call(this)}settingsCore=new Ip(this,{...u,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...a){super(...a);const s=this.constructor;for(const o of Object.keys(s.settings??{}))this.requestUpdate(o,void 0,{...s.getPropertyOptions(o),reflect:!1});const n=this.settingsCore;this.addController({hostConnected:()=>n.connect(),hostDisconnected:()=>n.disconnect(),hostUpdated:()=>n.refresh()})}get options(){return{...Reflect.get(e.prototype,"options",this),...this.settingsCore.editorOptions()}}}return i}var Wp=V`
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
`,ni=new Set,et=new Map,fe,oi="ltr",li="en",x0=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(x0){const e=new MutationObserver(A0);oi=document.documentElement.dir||"ltr",li=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function D0(...e){e.map(t=>{const u=t.$code.toLowerCase();et.has(u)?et.set(u,Object.assign(Object.assign({},et.get(u)),t)):et.set(u,t),fe||(fe=t)}),A0()}function A0(){x0&&(oi=document.documentElement.dir||"ltr",li=document.documentElement.lang||navigator.language),[...ni.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Kp=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){ni.add(this.host)}hostDisconnected(){ni.delete(this.host)}dir(){return`${this.host.dir||oi}`.toLowerCase()}lang(){const e=`${this.host.lang||li}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return fe?fe.$code.toLowerCase():"en"}}getTranslationData(e){var t,u;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const r=i.language.toLowerCase(),a=(u=(t=i.region)===null||t===void 0?void 0:t.toLowerCase())!==null&&u!==void 0?u:"",s=et.get(`${r}-${a}`),n=et.get(r);return{locale:i,language:r,region:a,primary:s,secondary:n}}exists(e,t){var u;const{primary:i,secondary:r}=this.getTranslationData((u=t.lang)!==null&&u!==void 0?u:this.lang());return t=Object.assign({includeFallback:!1},t),!!(i&&i[e]||r&&r[e]||t.includeFallback&&fe&&fe[e])}term(e,...t){const{primary:u,secondary:i}=this.getTranslationData(this.lang());let r;if(u&&u[e])r=u[e];else if(i&&i[e])r=i[e];else if(fe&&fe[e])r=fe[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof r=="function"?r(...t):r}date(e,t){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),t).format(e)}number(e,t){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),t).format(e)}relativeTime(e,t,u){return new Intl.RelativeTimeFormat(this.lang(),u).format(e,t)}},B0={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:e=>`Slide ${e}`,toggleColorFormat:"Toggle color format"};D0(B0);var Gp=B0,Me=class extends Kp{};D0(Gp);var ne=V`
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
`,_0=Object.defineProperty,Zp=Object.defineProperties,Xp=Object.getOwnPropertyDescriptor,Qp=Object.getOwnPropertyDescriptors,k0=Object.getOwnPropertySymbols,Yp=Object.prototype.hasOwnProperty,Jp=Object.prototype.propertyIsEnumerable,F0=e=>{throw TypeError(e)},$0=(e,t,u)=>t in e?_0(e,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):e[t]=u,Re=(e,t)=>{for(var u in t||(t={}))Yp.call(t,u)&&$0(e,u,t[u]);if(k0)for(var u of k0(t))Jp.call(t,u)&&$0(e,u,t[u]);return e},eu=(e,t)=>Zp(e,Qp(t)),h=(e,t,u,i)=>{for(var r=i>1?void 0:i?Xp(t,u):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(r=(i?s(t,u,r):s(r))||r);return i&&r&&_0(t,u,r),r},S0=(e,t,u)=>t.has(e)||F0("Cannot "+u),eh=(e,t,u)=>(S0(e,t,"read from private field"),u?u.call(e):t.get(e)),th=(e,t,u)=>t.has(e)?F0("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,u),uh=(e,t,u,i)=>(S0(e,t,"write to private field"),i?i.call(e,u):t.set(e,u),u),ih=e=>(t,u)=>{u!==void 0?u.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},rh={attribute:!0,type:String,converter:We,reflect:!1,hasChanged:xu},ah=(e=rh,t,u)=>{const{kind:i,metadata:r}=u;let a=globalThis.litPropertyMetadata.get(r);if(a===void 0&&globalThis.litPropertyMetadata.set(r,a=new Map),i==="setter"&&((e=Object.create(e)).wrapped=!0),a.set(u.name,e),i==="accessor"){const{name:s}=u;return{set(n){const o=t.get.call(this);t.set.call(this,n),this.requestUpdate(s,o,e,!0,n)},init(n){return n!==void 0&&this.C(s,void 0,e,n),n}}}if(i==="setter"){const{name:s}=u;return function(n){const o=this[s];t.call(this,n),this.requestUpdate(s,o,e,!0,n)}}throw Error("Unsupported decorator location: "+i)};function v(e){return(t,u)=>typeof u=="object"?ah(e,t,u):((i,r,a)=>{const s=r.hasOwnProperty(a);return r.constructor.createProperty(a,i),s?Object.getOwnPropertyDescriptor(r,a):void 0})(e,t,u)}function j(e){return v({...e,state:!0,attribute:!1})}var P0=(e,t,u)=>(u.configurable=!0,u.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,u),u);function X(e,t){return(u,i,r)=>{const a=s=>s.renderRoot?.querySelector(e)??null;if(t){const{get:s,set:n}=typeof i=="object"?u:r??(()=>{const o=Symbol();return{get(){return this[o]},set(c){this[o]=c}}})();return P0(u,i,{get(){let o=s.call(this);return o===void 0&&(o=a(this),(o!==null||this.hasUpdated)&&n.call(this,o)),o}})}return P0(u,i,{get(){return a(this)}})}}var tu,H=class extends Ge{constructor(){super(),th(this,tu,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){const u=new CustomEvent(e,Re({bubbles:!0,cancelable:!1,composed:!0,detail:{}},t));return this.dispatchEvent(u),u}static define(e,t=this,u={}){const i=customElements.get(e);if(!i){try{customElements.define(e,t,u)}catch{customElements.define(e,class extends t{},u)}return}let r=" (unknown version)",a=r;"version"in t&&t.version&&(r=" v"+t.version),"version"in i&&i.version&&(a=" v"+i.version),!(r&&a&&r===a)&&console.warn(`Attempted to register <${e}>${r}, but <${e}>${a} has already been registered.`)}attributeChangedCallback(e,t,u){eh(this,tu)||(this.constructor.elementProperties.forEach((i,r)=>{i.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),uh(this,tu,!0)),super.attributeChangedCallback(e,t,u)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,u)=>{e.has(u)&&this[u]==null&&(this[u]=t)})}};tu=new WeakMap,H.version="2.20.1",H.dependencies={},h([v()],H.prototype,"dir",2),h([v()],H.prototype,"lang",2);var ci=class extends H{constructor(){super(...arguments),this.localize=new Me(this)}render(){return y`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};ci.styles=[ne,Wp];var wt=new WeakMap,Et=new WeakMap,xt=new WeakMap,di=new WeakSet,uu=new WeakMap,pi=class{constructor(e,t){this.handleFormData=u=>{const i=this.options.disabled(this.host),r=this.options.name(this.host),a=this.options.value(this.host),s=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!i&&!s&&typeof r=="string"&&r.length>0&&typeof a<"u"&&(Array.isArray(a)?a.forEach(n=>{u.formData.append(r,n.toString())}):u.formData.append(r,a.toString()))},this.handleFormSubmit=u=>{var i;const r=this.options.disabled(this.host),a=this.options.reportValidity;this.form&&!this.form.noValidate&&((i=wt.get(this.form))==null||i.forEach(s=>{this.setUserInteracted(s,!0)})),this.form&&!this.form.noValidate&&!r&&!a(this.host)&&(u.preventDefault(),u.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),uu.set(this.host,[])},this.handleInteraction=u=>{const i=uu.get(this.host);i.includes(u.type)||i.push(u.type),i.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const u=this.form.querySelectorAll("*");for(const i of u)if(typeof i.checkValidity=="function"&&!i.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const u=this.form.querySelectorAll("*");for(const i of u)if(typeof i.reportValidity=="function"&&!i.reportValidity())return!1}return!0},(this.host=e).addController(this),this.options=Re({form:u=>{const i=u.form;if(i){const a=u.getRootNode().querySelector(`#${i}`);if(a)return a}return u.closest("form")},name:u=>u.name,value:u=>u.value,defaultValue:u=>u.defaultValue,disabled:u=>{var i;return(i=u.disabled)!=null?i:!1},reportValidity:u=>typeof u.reportValidity=="function"?u.reportValidity():!0,checkValidity:u=>typeof u.checkValidity=="function"?u.checkValidity():!0,setValue:(u,i)=>u.value=i,assumeInteractionOn:["sl-input"]},t)}hostConnected(){const e=this.options.form(this.host);e&&this.attachForm(e),uu.set(this.host,[]),this.options.assumeInteractionOn.forEach(t=>{this.host.addEventListener(t,this.handleInteraction)})}hostDisconnected(){this.detachForm(),uu.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){const e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,wt.has(this.form)?wt.get(this.form).add(this.host):wt.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),Et.has(this.form)||(Et.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),xt.has(this.form)||(xt.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const e=wt.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),Et.has(this.form)&&(this.form.reportValidity=Et.get(this.form),Et.delete(this.form)),xt.has(this.form)&&(this.form.checkValidity=xt.get(this.form),xt.delete(this.form)),this.form=void 0))}setUserInteracted(e,t){t?di.add(e):di.delete(e),e.requestUpdate()}doAction(e,t){if(this.form){const u=document.createElement("button");u.type=e,u.style.position="absolute",u.style.width="0",u.style.height="0",u.style.clipPath="inset(50%)",u.style.overflow="hidden",u.style.whiteSpace="nowrap",t&&(u.name=t.name,u.value=t.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(i=>{t.hasAttribute(i)&&u.setAttribute(i,t.getAttribute(i))})),this.form.append(u),u.click(),u.remove()}}getForm(){var e;return(e=this.form)!=null?e:null}reset(e){this.doAction("reset",e)}submit(e){this.doAction("submit",e)}setValidity(e){const t=this.host,u=!!di.has(t),i=!!t.required;t.toggleAttribute("data-required",i),t.toggleAttribute("data-optional",!i),t.toggleAttribute("data-invalid",!e),t.toggleAttribute("data-valid",e),t.toggleAttribute("data-user-invalid",!e&&u),t.toggleAttribute("data-user-valid",e&&u)}updateValidity(){const e=this.host;this.setValidity(e.validity.valid)}emitInvalidEvent(e){const t=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});e||t.preventDefault(),this.host.dispatchEvent(t)||e?.preventDefault()}},hi=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),Q3=Object.freeze(eu(Re({},hi),{valid:!1,valueMissing:!0})),Y3=Object.freeze(eu(Re({},hi),{valid:!1,customError:!0})),sh=V`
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
`,mi=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=u=>{const i=u.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===e.ELEMENT_NODE){const t=e;if(t.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},fi="";function z0(e){fi=e}function nh(e=""){if(!fi){const t=[...document.getElementsByTagName("script")],u=t.find(i=>i.hasAttribute("data-shoelace"));if(u)z0(u.getAttribute("data-shoelace"));else{const i=t.find(a=>/shoelace(\.min)?\.js($|\?)/.test(a.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(a.src));let r="";i&&(r=i.getAttribute("src")),z0(r.split("/").slice(0,-1).join("/"))}}return fi.replace(/\/$/,"")+(e?`/${e.replace(/^\//,"")}`:"")}var oh={name:"default",resolver:e=>nh(`assets/icons/${e}.svg`)},lh=oh,O0={caret:`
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
  `},ch={name:"system",resolver:e=>e in O0?`data:image/svg+xml,${encodeURIComponent(O0[e])}`:""},dh=ch,ph=[lh,dh],vi=[];function hh(e){vi.push(e)}function mh(e){vi=vi.filter(t=>t!==e)}function j0(e){return ph.find(t=>t.name===e)}var fh=V`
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
`;function Y(e,t){const u=Re({waitUntilFirstUpdate:!1},t);return(i,r)=>{const{update:a}=i,s=Array.isArray(e)?e:[e];i.update=function(n){s.forEach(o=>{const c=o;if(n.has(c)){const p=n.get(c),l=this[c];p!==l&&(!u.waitUntilFirstUpdate||this.hasUpdated)&&this[r](p,l)}}),a.call(this,n)}}}var Dt=Symbol(),iu=Symbol(),gi,bi=new Map,W=class extends H{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(e,t){var u;let i;if(t?.spriteSheet)return this.svg=y`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(i=await fetch(e,{mode:"cors"}),!i.ok)return i.status===410?Dt:iu}catch{return iu}try{const r=document.createElement("div");r.innerHTML=await i.text();const a=r.firstElementChild;if(((u=a?.tagName)==null?void 0:u.toLowerCase())!=="svg")return Dt;gi||(gi=new DOMParser);const n=gi.parseFromString(a.outerHTML,"text/html").body.querySelector("svg");return n?(n.part.add("svg"),document.adoptNode(n)):Dt}catch{return Dt}}connectedCallback(){super.connectedCallback(),hh(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),mh(this)}getIconSource(){const e=j0(this.library);return this.name&&e?{url:e.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var e;const{url:t,fromLibrary:u}=this.getIconSource(),i=u?j0(this.library):void 0;if(!t){this.svg=null;return}let r=bi.get(t);if(r||(r=this.resolveIcon(t,i),bi.set(t,r)),!this.initialRender)return;const a=await r;if(a===iu&&bi.delete(t),t===this.getIconSource().url){if(x4(a)){if(this.svg=a,i){await this.updateComplete;const s=this.shadowRoot.querySelector("[part='svg']");typeof i.mutator=="function"&&s&&i.mutator(s)}return}switch(a){case iu:case Dt:this.svg=null,this.emit("sl-error");break;default:this.svg=a.cloneNode(!0),(e=i?.mutator)==null||e.call(i,this.svg),this.emit("sl-load")}}}render(){return this.svg}};W.styles=[ne,fh],h([j()],W.prototype,"svg",2),h([v({reflect:!0})],W.prototype,"name",2),h([v()],W.prototype,"src",2),h([v()],W.prototype,"label",2),h([v({reflect:!0})],W.prototype,"library",2),h([Y("label")],W.prototype,"handleLabelChange",1),h([Y(["name","src","library"])],W.prototype,"setIcon",1);var oe=mt(class extends ft{constructor(e){if(super(e),e.type!==se.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in t)t[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(t)}const u=e.element.classList;for(const i of this.st)i in t||(u.remove(i),this.st.delete(i));for(const i in t){const r=!!t[i];r===this.st.has(i)||this.nt?.has(i)||(r?(u.add(i),this.st.add(i)):(u.remove(i),this.st.delete(i)))}return Z}}),T0=Symbol.for(""),vh=e=>{if(e?.r===T0)return e?._$litStatic$},ru=(e,...t)=>({_$litStatic$:t.reduce((u,i,r)=>u+(a=>{if(a._$litStatic$!==void 0)return a._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${a}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+e[r+1],e[0]),r:T0}),M0=new Map,Ci=e=>(t,...u)=>{const i=u.length;let r,a;const s=[],n=[];let o,c=0,p=!1;for(;c<i;){for(o=t[c];c<i&&(a=u[c],(r=vh(a))!==void 0);)o+=r+t[++c],p=!0;c!==i&&n.push(a),s.push(o),c++}if(c===i&&s.push(t[i]),p){const l=s.join("$$lit$$");(t=M0.get(l))===void 0&&(s.raw=s,M0.set(l,t=s)),u=n}return e(t,...u)},au=Ci(y),J3=Ci(no),em=Ci(Xd),F=e=>e??A,S=class extends H{constructor(){super(...arguments),this.formControlController=new pi(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new mi(this,"[default]","prefix","suffix"),this.localize=new Me(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:hi}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){const e=this.isLink(),t=e?ru`a`:ru`button`;return au`
      <${t}
        part="base"
        class=${oe({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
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
        ${this.caret?au` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?au`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${t}>
    `}};S.styles=[ne,sh],S.dependencies={"sl-icon":W,"sl-spinner":ci},h([X(".button")],S.prototype,"button",2),h([j()],S.prototype,"hasFocus",2),h([j()],S.prototype,"invalid",2),h([v()],S.prototype,"title",2),h([v({reflect:!0})],S.prototype,"variant",2),h([v({reflect:!0})],S.prototype,"size",2),h([v({type:Boolean,reflect:!0})],S.prototype,"caret",2),h([v({type:Boolean,reflect:!0})],S.prototype,"disabled",2),h([v({type:Boolean,reflect:!0})],S.prototype,"loading",2),h([v({type:Boolean,reflect:!0})],S.prototype,"outline",2),h([v({type:Boolean,reflect:!0})],S.prototype,"pill",2),h([v({type:Boolean,reflect:!0})],S.prototype,"circle",2),h([v()],S.prototype,"type",2),h([v()],S.prototype,"name",2),h([v()],S.prototype,"value",2),h([v()],S.prototype,"href",2),h([v()],S.prototype,"target",2),h([v()],S.prototype,"rel",2),h([v()],S.prototype,"download",2),h([v()],S.prototype,"form",2),h([v({attribute:"formaction"})],S.prototype,"formAction",2),h([v({attribute:"formenctype"})],S.prototype,"formEnctype",2),h([v({attribute:"formmethod"})],S.prototype,"formMethod",2),h([v({attribute:"formnovalidate",type:Boolean})],S.prototype,"formNoValidate",2),h([v({attribute:"formtarget"})],S.prototype,"formTarget",2),h([Y("disabled",{waitUntilFirstUpdate:!0})],S.prototype,"handleDisabledChange",1);var gh=V`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,At=class extends H{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(e){const t=Bt(e.target);t?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(e){const t=Bt(e.target);t?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(e){const t=Bt(e.target);t?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(e){const t=Bt(e.target);t?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const e=[...this.defaultSlot.assignedElements({flatten:!0})];e.forEach(t=>{const u=e.indexOf(t),i=Bt(t);i&&(i.toggleAttribute("data-sl-button-group__button",!0),i.toggleAttribute("data-sl-button-group__button--first",u===0),i.toggleAttribute("data-sl-button-group__button--inner",u>0&&u<e.length-1),i.toggleAttribute("data-sl-button-group__button--last",u===e.length-1),i.toggleAttribute("data-sl-button-group__button--radio",i.tagName.toLowerCase()==="sl-radio-button"))})}render(){return y`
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
    `}};At.styles=[ne,gh],h([X("slot")],At.prototype,"defaultSlot",2),h([j()],At.prototype,"disableRole",2),h([v()],At.prototype,"label",2);function Bt(e){var t;const u="sl-button, sl-radio-button";return(t=e.closest(u))!=null?t:e.querySelector(u)}var bh=V`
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
`,Ch=(e="value")=>(t,u)=>{const i=t.constructor,r=i.prototype.attributeChangedCallback;i.prototype.attributeChangedCallback=function(a,s,n){var o;const c=i.getPropertyOptions(e),p=typeof c.attribute=="string"?c.attribute:e;if(a===p){const l=c.converter||We,d=(typeof l=="function"?l:(o=l?.fromAttribute)!=null?o:We.fromAttribute)(n,c.type);this[e]!==d&&(this[u]=d)}r.call(this,a,s,n)}},R0=V`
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
`,yh=mt(class extends ft{constructor(e){if(super(e),e.type!==se.PROPERTY&&e.type!==se.ATTRIBUTE&&e.type!==se.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ao(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Z||t===A)return t;const u=e.element,i=e.name;if(e.type===se.PROPERTY){if(t===u[i])return Z}else if(e.type===se.BOOLEAN_ATTRIBUTE){if(!!t===u.hasAttribute(i))return Z}else if(e.type===se.ATTRIBUTE&&u.getAttribute(i)===t+"")return Z;return _o(e),t}}),B=class extends H{constructor(){super(...arguments),this.formControlController=new pi(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new mi(this,"help-text","label"),this.localize=new Me(this),this.hasFocus=!1,this.title="",this.__numberInput=Object.assign(document.createElement("input"),{type:"number"}),this.__dateInput=Object.assign(document.createElement("input"),{type:"date"}),this.type="text",this.name="",this.value="",this.defaultValue="",this.size="medium",this.filled=!1,this.pill=!1,this.label="",this.helpText="",this.clearable=!1,this.disabled=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form="",this.required=!1,this.spellcheck=!0}get valueAsDate(){var e;return this.__dateInput.type=this.type,this.__dateInput.value=this.value,((e=this.input)==null?void 0:e.valueAsDate)||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){var e;return this.__numberInput.value=this.value,((e=this.input)==null?void 0:e.valueAsNumber)||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleChange(){this.value=this.input.value,this.emit("sl-change")}handleClearClick(e){e.preventDefault(),this.value!==""&&(this.value="",this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit("sl-input")}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleKeyDown(e){const t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!t&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,u="none"){this.input.setSelectionRange(e,t,u)}setRangeText(e,t,u,i="preserve"){const r=t??this.input.selectionStart,a=u??this.input.selectionEnd;this.input.setRangeText(e,r,a,i),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(e){this.input.setCustomValidity(e),this.formControlController.updateValidity()}render(){const e=this.hasSlotController.test("label"),t=this.hasSlotController.test("help-text"),u=this.label?!0:!!e,i=this.helpText?!0:!!t,a=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value=="number"||this.value.length>0);return y`
      <div
        part="form-control"
        class=${oe({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":u,"form-control--has-help-text":i})}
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
            class=${oe({input:!0,"input--small":this.size==="small","input--medium":this.size==="medium","input--large":this.size==="large","input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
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
              .value=${yh(this.value)}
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

            ${a?y`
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
          aria-hidden=${i?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};B.styles=[ne,R0,bh],B.dependencies={"sl-icon":W},h([X(".input__control")],B.prototype,"input",2),h([j()],B.prototype,"hasFocus",2),h([v()],B.prototype,"title",2),h([v({reflect:!0})],B.prototype,"type",2),h([v()],B.prototype,"name",2),h([v()],B.prototype,"value",2),h([Ch()],B.prototype,"defaultValue",2),h([v({reflect:!0})],B.prototype,"size",2),h([v({type:Boolean,reflect:!0})],B.prototype,"filled",2),h([v({type:Boolean,reflect:!0})],B.prototype,"pill",2),h([v()],B.prototype,"label",2),h([v({attribute:"help-text"})],B.prototype,"helpText",2),h([v({type:Boolean})],B.prototype,"clearable",2),h([v({type:Boolean,reflect:!0})],B.prototype,"disabled",2),h([v()],B.prototype,"placeholder",2),h([v({type:Boolean,reflect:!0})],B.prototype,"readonly",2),h([v({attribute:"password-toggle",type:Boolean})],B.prototype,"passwordToggle",2),h([v({attribute:"password-visible",type:Boolean})],B.prototype,"passwordVisible",2),h([v({attribute:"no-spin-buttons",type:Boolean})],B.prototype,"noSpinButtons",2),h([v({reflect:!0})],B.prototype,"form",2),h([v({type:Boolean,reflect:!0})],B.prototype,"required",2),h([v()],B.prototype,"pattern",2),h([v({type:Number})],B.prototype,"minlength",2),h([v({type:Number})],B.prototype,"maxlength",2),h([v()],B.prototype,"min",2),h([v()],B.prototype,"max",2),h([v()],B.prototype,"step",2),h([v()],B.prototype,"autocapitalize",2),h([v()],B.prototype,"autocorrect",2),h([v()],B.prototype,"autocomplete",2),h([v({type:Boolean})],B.prototype,"autofocus",2),h([v()],B.prototype,"enterkeyhint",2),h([v({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],B.prototype,"spellcheck",2),h([v()],B.prototype,"inputmode",2),h([Y("disabled",{waitUntilFirstUpdate:!0})],B.prototype,"handleDisabledChange",1),h([Y("step",{waitUntilFirstUpdate:!0})],B.prototype,"handleStepChange",1),h([Y("value",{waitUntilFirstUpdate:!0})],B.prototype,"handleValueChange",1);var wh=V`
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
`,Eh=V`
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
`,Q=class extends H{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){const e=!!this.href,t=e?ru`a`:ru`button`;return au`
      <${t}
        part="base"
        class=${oe({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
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
    `}};Q.styles=[ne,Eh],Q.dependencies={"sl-icon":W},h([X(".icon-button")],Q.prototype,"button",2),h([j()],Q.prototype,"hasFocus",2),h([v()],Q.prototype,"name",2),h([v()],Q.prototype,"library",2),h([v()],Q.prototype,"src",2),h([v()],Q.prototype,"href",2),h([v()],Q.prototype,"target",2),h([v()],Q.prototype,"download",2),h([v()],Q.prototype,"label",2),h([v({type:Boolean,reflect:!0})],Q.prototype,"disabled",2);var Be=class extends H{constructor(){super(...arguments),this.localize=new Me(this),this.variant="neutral",this.size="medium",this.pill=!1,this.removable=!1}handleRemoveClick(){this.emit("sl-remove")}render(){return y`
      <span
        part="base"
        class=${oe({tag:!0,"tag--primary":this.variant==="primary","tag--success":this.variant==="success","tag--neutral":this.variant==="neutral","tag--warning":this.variant==="warning","tag--danger":this.variant==="danger","tag--text":this.variant==="text","tag--small":this.size==="small","tag--medium":this.size==="medium","tag--large":this.size==="large","tag--pill":this.pill,"tag--removable":this.removable})}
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
    `}};Be.styles=[ne,wh],Be.dependencies={"sl-icon-button":Q},h([v({reflect:!0})],Be.prototype,"variant",2),h([v({reflect:!0})],Be.prototype,"size",2),h([v({type:Boolean,reflect:!0})],Be.prototype,"pill",2),h([v({type:Boolean})],Be.prototype,"removable",2);var xh=V`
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
`;function Dh(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Ah(e,t,u="vertical",i="smooth"){const r=Dh(e,t),a=r.top+t.scrollTop,s=r.left+t.scrollLeft,n=t.scrollLeft,o=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(u==="horizontal"||u==="both")&&(s<n?t.scrollTo({left:s,behavior:i}):s+e.clientWidth>o&&t.scrollTo({left:s-t.offsetWidth+e.clientWidth,behavior:i})),(u==="vertical"||u==="both")&&(a<c?t.scrollTo({top:a,behavior:i}):a+e.clientHeight>p&&t.scrollTo({top:a-t.offsetHeight+e.clientHeight,behavior:i}))}var Bh=V`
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
`,_e=Math.min,ve=Math.max,su=Math.round,nu=Math.floor,ge=e=>({x:e,y:e}),_h={left:"right",right:"left",bottom:"top",top:"bottom"};function N0(e,t,u){return ve(e,_e(t,u))}function tt(e,t){return typeof e=="function"?e(t):e}function Ne(e){return e.split("-")[0]}function ut(e){return e.split("-")[1]}function L0(e){return e==="x"?"y":"x"}function yi(e){return e==="y"?"height":"width"}function be(e){const t=e[0];return t==="t"||t==="b"?"y":"x"}function wi(e){return L0(be(e))}function kh(e,t,u){u===void 0&&(u=!1);const i=ut(e),r=wi(e),a=yi(r);let s=r==="x"?i===(u?"end":"start")?"right":"left":i==="start"?"bottom":"top";return t.reference[a]>t.floating[a]&&(s=ou(s)),[s,ou(s)]}function Fh(e){const t=ou(e);return[Ei(e),t,Ei(t)]}function Ei(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var q0=["left","right"],V0=["right","left"],$h=["top","bottom"],Sh=["bottom","top"];function Ph(e,t,u){switch(e){case"top":case"bottom":return u?t?V0:q0:t?q0:V0;case"left":case"right":return t?$h:Sh;default:return[]}}function zh(e,t,u,i){const r=ut(e);let a=Ph(Ne(e),u==="start",i);return r&&(a=a.map(s=>s+"-"+r),t&&(a=a.concat(a.map(Ei)))),a}function ou(e){const t=Ne(e);return _h[t]+e.slice(t.length)}function Oh(e){var t,u,i,r;return{top:(t=e.top)!=null?t:0,right:(u=e.right)!=null?u:0,bottom:(i=e.bottom)!=null?i:0,left:(r=e.left)!=null?r:0}}function I0(e){return typeof e!="number"?Oh(e):{top:e,right:e,bottom:e,left:e}}function lu(e){const{x:t,y:u,width:i,height:r}=e;return{width:i,height:r,top:u,left:t,right:t+i,bottom:u+r,x:t,y:u}}function U0(e,t,u){let{reference:i,floating:r}=e;const a=be(t),s=wi(t),n=yi(s),o=Ne(t),c=a==="y",p=i.x+i.width/2-r.width/2,l=i.y+i.height/2-r.height/2,m=i[n]/2-r[n]/2;let d;switch(o){case"top":d={x:p,y:i.y-r.height};break;case"bottom":d={x:p,y:i.y+i.height};break;case"right":d={x:i.x+i.width,y:l};break;case"left":d={x:i.x-r.width,y:l};break;default:d={x:i.x,y:i.y}}const f=ut(t);return f&&(d[s]+=m*(f==="end"?1:-1)*(u&&c?-1:1)),d}async function jh(e,t){var u;t===void 0&&(t={});const{x:i,y:r,platform:a,rects:s,elements:n,strategy:o}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:l="floating",altBoundary:m=!1,padding:d=0}=tt(t,e),f=I0(d),x=n[m?l==="floating"?"reference":"floating":l],w=lu(await a.getClippingRect({element:(u=await(a.isElement==null?void 0:a.isElement(x)))==null||u?x:x.contextElement||await(a.getDocumentElement==null?void 0:a.getDocumentElement(n.floating)),boundary:c,rootBoundary:p,strategy:o})),E=l==="floating"?{x:i,y:r,width:s.floating.width,height:s.floating.height}:s.reference,_=await(a.getOffsetParent==null?void 0:a.getOffsetParent(n.floating)),D=await(a.isElement==null?void 0:a.isElement(_))&&await(a.getScale==null?void 0:a.getScale(_))||{x:1,y:1},O=lu(a.convertOffsetParentRelativeRectToViewportRelativeRect?await a.convertOffsetParentRelativeRectToViewportRelativeRect({elements:n,rect:E,offsetParent:_,strategy:o}):E);return{top:(w.top-O.top+f.top)/D.y,bottom:(O.bottom-w.bottom+f.bottom)/D.y,left:(w.left-O.left+f.left)/D.x,right:(O.right-w.right+f.right)/D.x}}var Th=50,Mh=async(e,t,u)=>{const{placement:i="bottom",strategy:r="absolute",middleware:a=[],platform:s}=u,n=s.detectOverflow?s:{...s,detectOverflow:jh},o=await(s.isRTL==null?void 0:s.isRTL(t));let c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:l}=U0(c,i,o),m=i,d=0;const f={};for(let C=0;C<a.length;C++){const x=a[C];if(!x)continue;const{name:w,fn:E}=x,{x:_,y:D,data:O,reset:$}=await E({x:p,y:l,initialPlacement:i,placement:m,strategy:r,middlewareData:f,rects:c,platform:n,elements:{reference:e,floating:t}});p=_??p,l=D??l,f[w]={...f[w],...O},$&&d<Th&&(d++,typeof $=="object"&&($.placement&&(m=$.placement),$.rects&&(c=$.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):$.rects),{x:p,y:l}=U0(c,m,o)),C=-1)}return{x:p,y:l,placement:m,strategy:r,middlewareData:f}},Rh=e=>({name:"arrow",options:e,async fn(t){const{x:u,y:i,placement:r,rects:a,platform:s,elements:n,middlewareData:o}=t,{element:c,padding:p=0}=tt(e,t)||{};if(c==null)return{};const l=I0(p),m={x:u,y:i},d=wi(r),f=yi(d),C=await s.getDimensions(c),x=d==="y",w=x?"top":"left",E=x?"bottom":"right",_=x?"clientHeight":"clientWidth",D=a.reference[f]+a.reference[d]-m[d]-a.floating[f],O=m[d]-a.reference[d],$=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c));let U=$?$[_]:0;(!U||!await(s.isElement==null?void 0:s.isElement($)))&&(U=n.floating[_]||a.floating[f]);const ee=D/2-O/2,re=U/2-C[f]/2-1,q=_e(l[w],re),at=_e(l[E],re),st=U-C[f]-at,ae=U/2-C[f]/2+ee,te=N0(q,ae,st),Fe=!o.arrow&&ut(r)!=null&&ae!==te&&a.reference[f]/2-(ae<q?q:at)-C[f]/2<0,de=Fe?ae<q?ae-q:ae-st:0;return{[d]:m[d]+de,data:{[d]:te,centerOffset:ae-te-de,...Fe&&{alignmentOffset:de}},reset:Fe}}}),Nh=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var u,i;const{placement:r,middlewareData:a,rects:s,initialPlacement:n,platform:o,elements:c}=t,{mainAxis:p=!0,crossAxis:l=!0,fallbackPlacements:m,fallbackStrategy:d="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:C=!0,...x}=tt(e,t);if((u=a.arrow)!=null&&u.alignmentOffset)return{};const w=Ne(r),E=be(n),_=Ne(n)===n,D=await(o.isRTL==null?void 0:o.isRTL(c.floating)),O=m||(_||!C?[ou(n)]:Fh(n)),$=f!=="none";!m&&$&&O.push(...zh(n,C,f,D));const U=[n,...O],ee=await o.detectOverflow(t,x),re=[];let q=((i=a.flip)==null?void 0:i.overflows)||[];if(p&&re.push(ee[w]),l){const te=kh(r,s,D);re.push(ee[te[0]],ee[te[1]])}if(q=[...q,{placement:r,overflows:re}],!re.every(te=>te<=0)){var at,st;const te=(((at=a.flip)==null?void 0:at.index)||0)+1,Fe=U[te];if(Fe&&(!(l==="alignment"?E!==be(Fe):!1)||q.every(ue=>be(ue.placement)===E?ue.overflows[0]>0:!0)))return{data:{index:te,overflows:q},reset:{placement:Fe}};let de=(st=q.filter($e=>$e.overflows[0]<=0).sort(($e,ue)=>$e.overflows[1]-ue.overflows[1])[0])==null?void 0:st.placement;if(!de)switch(d){case"bestFit":{var ae;const $e=(ae=q.filter(ue=>{if($){const ye=be(ue.placement);return ye===E||ye==="y"}return!0}).map(ue=>[ue.placement,ue.overflows.filter(ye=>ye>0).reduce((ye,Ol)=>ye+Ol,0)]).sort((ue,ye)=>ue[1]-ye[1])[0])==null?void 0:ae[0];$e&&(de=$e);break}case"initialPlacement":de=n;break}if(r!==de)return{reset:{placement:de}}}return{}}}},Lh=new Set(["left","top"]);async function qh(e,t){const{placement:u,platform:i,elements:r}=e,a=await(i.isRTL==null?void 0:i.isRTL(r.floating)),s=Ne(u),n=ut(u),o=be(u)==="y",c=Lh.has(s)?-1:1,p=a&&o?-1:1,l=tt(t,e);let{mainAxis:m,crossAxis:d,alignmentAxis:f}=typeof l=="number"?{mainAxis:l,crossAxis:0,alignmentAxis:null}:{mainAxis:l.mainAxis||0,crossAxis:l.crossAxis||0,alignmentAxis:l.alignmentAxis};return n&&typeof f=="number"&&(d=n==="end"?f*-1:f),o?{x:d*p,y:m*c}:{x:m*c,y:d*p}}var Vh=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var u,i;const{x:r,y:a,placement:s,middlewareData:n}=t,o=await qh(t,e);return s===((u=n.offset)==null?void 0:u.placement)&&(i=n.arrow)!=null&&i.alignmentOffset?{}:{x:r+o.x,y:a+o.y,data:{...o,placement:s}}}}},Ih=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){const{x:u,y:i,placement:r,platform:a}=t,{mainAxis:s=!0,crossAxis:n=!1,limiter:o={fn:E=>{let{x:_,y:D}=E;return{x:_,y:D}}},...c}=tt(e,t),p={x:u,y:i},l=await a.detectOverflow(t,c),m=be(r),d=L0(m);let f=p[d],C=p[m];const x=(E,_)=>N0(_+l[E==="y"?"top":"left"],_,_-l[E==="y"?"bottom":"right"]);s&&(f=x(d,f)),n&&(C=x(m,C));const w=o.fn({...t,[d]:f,[m]:C});return{...w,data:{x:w.x-u,y:w.y-i,enabled:{[d]:s,[m]:n}}}}}},Uh=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){const{placement:u,rects:i,platform:r,elements:a}=t,{apply:s=()=>{},...n}=tt(e,t),o=await r.detectOverflow(t,n),c=Ne(u),p=ut(u),l=be(u)==="y",{width:m,height:d}=i.floating;let f,C;c==="top"||c==="bottom"?(f=c,C=p===(await(r.isRTL==null?void 0:r.isRTL(a.floating))?"start":"end")?"left":"right"):(C=c,f=p==="end"?"top":"bottom");const x=d-o.top-o.bottom,w=m-o.left-o.right,E=_e(d-o[f],x),_=_e(m-o[C],w),D=t.middlewareData.shift,O=!D;let $=E,U=_;D!=null&&D.enabled.x&&(U=w),D!=null&&D.enabled.y&&($=x),O&&!p&&(l?U=m-2*ve(o.left,o.right):$=d-2*ve(o.top,o.bottom)),await s({...t,availableWidth:U,availableHeight:$});const ee=await r.getDimensions(a.floating);return m!==ee.width||d!==ee.height?{reset:{rects:!0}}:{}}}};function cu(){return typeof window<"u"}function it(e){return H0(e)?(e.nodeName||"").toLowerCase():"#document"}function K(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ce(e){var t;return(t=(H0(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function H0(e){return cu()?e instanceof Node||e instanceof K(e).Node:!1}function le(e){return cu()?e instanceof Element||e instanceof K(e).Element:!1}function ke(e){return cu()?e instanceof HTMLElement||e instanceof K(e).HTMLElement:!1}function W0(e){return!cu()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof K(e).ShadowRoot}function du(e){const{overflow:t,overflowX:u,overflowY:i,display:r}=ce(e);return/auto|scroll|overlay|hidden|clip/.test(t+i+u)&&r!=="inline"&&r!=="contents"}function Hh(e){return/^(table|td|th)$/.test(it(e))}function pu(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Wh=/transform|translate|scale|rotate|perspective|filter/,Kh=/paint|layout|strict|content/,Le=e=>!!e&&e!=="none",xi;function hu(e){const t=le(e)?ce(e):e;return Le(t.transform)||Le(t.translate)||Le(t.scale)||Le(t.rotate)||Le(t.perspective)||!Di()&&(Le(t.backdropFilter)||Le(t.filter))||Wh.test(t.willChange||"")||Kh.test(t.contain||"")}function Gh(e){let t=qe(e);for(;ke(t)&&!_t(t);){if(hu(t))return t;if(pu(t))return null;t=qe(t)}return null}function Di(){return xi==null&&(xi=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),xi}function _t(e){return/^(html|body|#document)$/.test(it(e))}function ce(e){return K(e).getComputedStyle(e)}function mu(e){return le(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function qe(e){if(it(e)==="html")return e;const t=e.assignedSlot||e.parentNode||W0(e)&&e.host||Ce(e);return W0(t)?t.host:t}function K0(e){const t=qe(e);return _t(t)?(e.ownerDocument||e).body:ke(t)&&du(t)?t:K0(t)}function kt(e,t,u){var i;t===void 0&&(t=[]),u===void 0&&(u=!0);const r=K0(e),a=r===((i=e.ownerDocument)==null?void 0:i.body),s=K(r);if(a){const n=Ai(s);return t.concat(s,s.visualViewport||[],du(r)?r:[],n&&u?kt(n):[])}else return t.concat(r,kt(r,[],u))}function Ai(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function G0(e){const t=ce(e);let u=parseFloat(t.width)||0,i=parseFloat(t.height)||0;const r=ke(e),a=r?e.offsetWidth:u,s=r?e.offsetHeight:i,n=su(u)!==a||su(i)!==s;return n&&(u=a,i=s),{width:u,height:i,$:n}}function Bi(e){return le(e)?e:e.contextElement}function rt(e){const t=Bi(e);if(!ke(t))return ge(1);const u=t.getBoundingClientRect(),{width:i,height:r,$:a}=G0(t);let s=(a?su(u.width):u.width)/i,n=(a?su(u.height):u.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!n||!Number.isFinite(n))&&(n=1),{x:s,y:n}}var Zh=ge(0);function Z0(e){const t=K(e);return!Di()||!t.visualViewport?Zh:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Xh(e,t,u){return t===void 0&&(t=!1),!!u&&t&&u===K(e)}function Ve(e,t,u,i){t===void 0&&(t=!1),u===void 0&&(u=!1);const r=e.getBoundingClientRect(),a=Bi(e);let s=ge(1);t&&(i?le(i)&&(s=rt(i)):s=rt(e));const n=Xh(a,u,i)?Z0(a):ge(0);let o=(r.left+n.x)/s.x,c=(r.top+n.y)/s.y,p=r.width/s.x,l=r.height/s.y;if(a&&i){const m=K(a),d=le(i)?K(i):i;let f=m,C=Ai(f);for(;C&&d!==f;){const x=rt(C),w=C.getBoundingClientRect(),E=ce(C),_=w.left+(C.clientLeft+parseFloat(E.paddingLeft))*x.x,D=w.top+(C.clientTop+parseFloat(E.paddingTop))*x.y;o*=x.x,c*=x.y,p*=x.x,l*=x.y,o+=_,c+=D,f=K(C),C=Ai(f)}}return lu({width:p,height:l,x:o,y:c})}function fu(e,t){const u=mu(e).scrollLeft;return t?t.left+u:Ve(Ce(e)).left+u}function X0(e,t){const u=e.getBoundingClientRect(),i=u.left+t.scrollLeft-fu(e,u),r=u.top+t.scrollTop;return{x:i,y:r}}function Qh(e){let{elements:t,rect:u,offsetParent:i,strategy:r}=e;const a=r==="fixed",s=Ce(i),n=t?pu(t.floating):!1;if(i===s||n&&a)return u;let o={scrollLeft:0,scrollTop:0},c=ge(1);const p=ge(0),l=ke(i);if((l||!a)&&((it(i)!=="body"||du(s))&&(o=mu(i)),l)){const d=Ve(i);c=rt(i),p.x=d.x+i.clientLeft,p.y=d.y+i.clientTop}const m=s&&!l&&!a?X0(s,o):ge(0);return{width:u.width*c.x,height:u.height*c.y,x:u.x*c.x-o.scrollLeft*c.x+p.x+m.x,y:u.y*c.y-o.scrollTop*c.y+p.y+m.y}}function Yh(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Jh(e){const t=mu(e),u=e.ownerDocument.body,i=ve(e.scrollWidth,e.clientWidth,u.scrollWidth,u.clientWidth),r=ve(e.scrollHeight,e.clientHeight,u.scrollHeight,u.clientHeight);let a=-t.scrollLeft+fu(e);const s=-t.scrollTop;return ce(u).direction==="rtl"&&(a+=ve(e.clientWidth,u.clientWidth)-i),{width:i,height:r,x:a,y:s}}var e3=25;function t3(e,t,u){u===void 0&&(u="viewport");const i=u==="layoutViewport",r=K(e),a=Ce(e),s=r.visualViewport;let n=a.clientWidth,o=a.clientHeight,c=0,p=0;if(s){const m=!Di()||t==="fixed";i?m||(c=-s.offsetLeft,p=-s.offsetTop):(n=s.width,o=s.height,m&&(c=s.offsetLeft,p=s.offsetTop))}if(fu(a)<=0){const m=a.ownerDocument,d=m.body,f=getComputedStyle(d),C=m.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,x=Math.abs(a.clientWidth-d.clientWidth-C),w=getComputedStyle(a).scrollbarGutter==="stable both-edges"?x/2:x;w<=e3&&(n-=w)}return{width:n,height:o,x:c,y:p}}function u3(e,t){const u=Ve(e,!0,t==="fixed"),i=u.top+e.clientTop,r=u.left+e.clientLeft,a=rt(e),s=e.clientWidth*a.x,n=e.clientHeight*a.y,o=r*a.x,c=i*a.y;return{width:s,height:n,x:o,y:c}}function Q0(e,t,u){let i;if(t==="viewport"||t==="layoutViewport")i=t3(e,u,t);else if(t==="document")i=Jh(Ce(e));else if(le(t))i=u3(t,u);else{const r=Z0(e);i={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return lu(i)}function i3(e,t){const u=t.get(e);if(u)return u;let i=kt(e,[],!1).filter(n=>le(n)&&it(n)!=="body"),r=null;const a=ce(e).position==="fixed";let s=a?qe(e):e;for(;le(s)&&!_t(s);){const n=ce(s),o=hu(s),c=r?r.position:a?"fixed":"";!o&&(c==="fixed"||c==="absolute"&&n.position==="static")?i=i.filter(l=>l!==s):r=n,s=qe(s)}return t.set(e,i),i}function r3(e){let{element:t,boundary:u,rootBoundary:i,strategy:r}=e;const s=[...u==="clippingAncestors"?pu(t)?[]:i3(t,this._c):[].concat(u),i],n=Q0(t,s[0],r);let o=n.top,c=n.right,p=n.bottom,l=n.left;for(let m=1;m<s.length;m++){const d=Q0(t,s[m],r);o=ve(d.top,o),c=_e(d.right,c),p=_e(d.bottom,p),l=ve(d.left,l)}return{width:c-l,height:p-o,x:l,y:o}}function a3(e){const{width:t,height:u}=G0(e);return{width:t,height:u}}function s3(e,t,u){const i=ke(t),r=Ce(t),a=u==="fixed",s=Ve(e,!0,a,t);let n={scrollLeft:0,scrollTop:0};const o=ge(0);if((i||!a)&&((it(t)!=="body"||du(r))&&(n=mu(t)),i)){const m=Ve(t,!0,a,t);o.x=m.x+t.clientLeft,o.y=m.y+t.clientTop}!i&&r&&(o.x=fu(r));const c=r&&!i&&!a?X0(r,n):ge(0),p=s.left+n.scrollLeft-o.x-c.x,l=s.top+n.scrollTop-o.y-c.y;return{x:p,y:l,width:s.width,height:s.height}}function _i(e){return ce(e).position==="static"}function Y0(e,t){if(!ke(e)||ce(e).position==="fixed")return null;if(t)return t(e);let u=e.offsetParent;return Ce(e)===u&&(u=u.ownerDocument.body),u}function J0(e,t){const u=K(e);if(pu(e))return u;if(!ke(e)){let r=qe(e);for(;r&&!_t(r);){if(le(r)&&!_i(r))return r;r=qe(r)}return u}let i=Y0(e,t);for(;i&&Hh(i)&&_i(i);)i=Y0(i,t);return i&&_t(i)&&_i(i)&&!hu(i)?u:i||Gh(e)||u}var n3=async function(e){const t=this.getOffsetParent||J0,u=this.getDimensions,i=await u(e.floating);return{reference:s3(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function o3(e){return ce(e).direction==="rtl"}var vu={convertOffsetParentRelativeRectToViewportRelativeRect:Qh,getDocumentElement:Ce,getClippingRect:r3,getOffsetParent:J0,getElementRects:n3,getClientRects:Yh,getDimensions:a3,getScale:rt,isElement:le,isRTL:o3};function el(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function l3(e,t,u){let i=null,r;const a=Ce(e);function s(){var p;clearTimeout(r),(p=i)==null||p.disconnect(),i=null}function n(p,l){p===void 0&&(p=!1),l===void 0&&(l=1),s();const m=e.getBoundingClientRect(),{left:d,top:f,width:C,height:x}=m;if(p||t(),!C||!x)return;const w=nu(f),E=nu(a.clientWidth-(d+C)),_=nu(a.clientHeight-(f+x)),D=nu(d),$={rootMargin:-w+"px "+-E+"px "+-_+"px "+-D+"px",threshold:ve(0,_e(1,l))||1};let U=!0;function ee(re){const q=re[0].intersectionRatio;if(!el(m,e.getBoundingClientRect()))return n();if(q!==l){if(!U)return n();q?n(!1,q):r=setTimeout(()=>{n(!1,1e-7)},1e3)}U=!1}try{i=new IntersectionObserver(ee,{...$,root:a.ownerDocument})}catch{i=new IntersectionObserver(ee,$)}i.observe(e)}const o=K(e),c=()=>n(u);return o.addEventListener("resize",c),n(!0),()=>{o.removeEventListener("resize",c),s()}}function c3(e,t,u,i){i===void 0&&(i={});const{ancestorScroll:r=!0,ancestorResize:a=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:n=typeof IntersectionObserver=="function",animationFrame:o=!1}=i,c=Bi(e),p=r||a?[...c?kt(c):[],...t?kt(t):[]]:[];p.forEach(w=>{r&&w.addEventListener("scroll",u),a&&w.addEventListener("resize",u)});const l=c&&n?l3(c,u,a):null;let m=-1,d=null;s&&(d=new ResizeObserver(w=>{let[E]=w;E&&E.target===c&&d&&t&&(d.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var _;(_=d)==null||_.observe(t)})),u()}),c&&!o&&d.observe(c),t&&d.observe(t));let f,C=o?Ve(e):null;o&&x();function x(){const w=Ve(e);C&&!el(C,w)&&u(),C=w,f=requestAnimationFrame(x)}return u(),()=>{var w;p.forEach(E=>{r&&E.removeEventListener("scroll",u),a&&E.removeEventListener("resize",u)}),l?.(),(w=d)==null||w.disconnect(),d=null,o&&cancelAnimationFrame(f)}}var d3=Vh,p3=Ih,h3=Nh,tl=Uh,m3=Rh,f3=(e,t,u)=>{const i=new Map,r=u??{},a={...vu,...r.platform,_c:i};return Mh(e,t,{...r,platform:a})};function v3(e){return g3(e)}function ki(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function g3(e){for(let t=e;t;t=ki(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=ki(e);t;t=ki(t)){if(!(t instanceof Element))continue;const u=getComputedStyle(t);if(u.display!=="contents"&&(u.position!=="static"||hu(u)||t.tagName==="BODY"))return t}return null}function b3(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e.contextElement instanceof Element:!0)}var z=class extends H{constructor(){super(...arguments),this.localize=new Me(this),this.active=!1,this.placement="top",this.strategy="absolute",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl){const e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),u=this.placement.includes("top")||this.placement.includes("bottom");let i=0,r=0,a=0,s=0,n=0,o=0,c=0,p=0;u?e.top<t.top?(i=e.left,r=e.bottom,a=e.right,s=e.bottom,n=t.left,o=t.top,c=t.right,p=t.top):(i=t.left,r=t.bottom,a=t.right,s=t.bottom,n=e.left,o=e.top,c=e.right,p=e.top):e.left<t.left?(i=e.right,r=e.top,a=t.left,s=t.top,n=e.right,o=e.bottom,c=t.left,p=t.bottom):(i=t.right,r=t.top,a=e.left,s=e.top,n=t.right,o=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${a}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${n}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||b3(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){!this.anchorEl||!this.active||(this.cleanup=c3(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl)return;const e=[d3({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(tl({apply:({rects:u})=>{const i=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=i?`${u.reference.width}px`:"",this.popup.style.height=r?`${u.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height=""),this.flip&&e.push(h3({boundary:this.flipBoundary,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(p3({boundary:this.shiftBoundary,padding:this.shiftPadding})),this.autoSize?e.push(tl({boundary:this.autoSizeBoundary,padding:this.autoSizePadding,apply:({availableWidth:u,availableHeight:i})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${i}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${u}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(m3({element:this.arrowEl,padding:this.arrowPadding}));const t=this.strategy==="absolute"?u=>vu.getOffsetParent(u,v3):vu.getOffsetParent;f3(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.strategy,platform:eu(Re({},vu),{getOffsetParent:t})}).then(({x:u,y:i,middlewareData:r,placement:a})=>{const s=this.localize.dir()==="rtl",n={top:"bottom",right:"left",bottom:"top",left:"right"}[a.split("-")[0]];if(this.setAttribute("data-current-placement",a),Object.assign(this.popup.style,{left:`${u}px`,top:`${i}px`}),this.arrow){const o=r.arrow.x,c=r.arrow.y;let p="",l="",m="",d="";if(this.arrowPlacement==="start"){const f=typeof o=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",l=s?f:"",d=s?"":f}else if(this.arrowPlacement==="end"){const f=typeof o=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";l=s?"":f,d=s?f:"",m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(d=typeof o=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(d=typeof o=="number"?`${o}px`:"",p=typeof c=="number"?`${c}px`:"");Object.assign(this.arrowEl.style,{top:p,right:l,bottom:m,left:d,[n]:"calc(var(--arrow-size-diagonal) * -1)"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.emit("sl-reposition")}render(){return y`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${oe({"popup-hover-bridge":!0,"popup-hover-bridge--visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        part="popup"
        class=${oe({popup:!0,"popup--active":this.active,"popup--fixed":this.strategy==="fixed","popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?y`<div part="arrow" class="popup__arrow" role="presentation"></div>`:""}
      </div>
    `}};z.styles=[ne,Bh],h([X(".popup")],z.prototype,"popup",2),h([X(".popup__arrow")],z.prototype,"arrowEl",2),h([v()],z.prototype,"anchor",2),h([v({type:Boolean,reflect:!0})],z.prototype,"active",2),h([v({reflect:!0})],z.prototype,"placement",2),h([v({reflect:!0})],z.prototype,"strategy",2),h([v({type:Number})],z.prototype,"distance",2),h([v({type:Number})],z.prototype,"skidding",2),h([v({type:Boolean})],z.prototype,"arrow",2),h([v({attribute:"arrow-placement"})],z.prototype,"arrowPlacement",2),h([v({attribute:"arrow-padding",type:Number})],z.prototype,"arrowPadding",2),h([v({type:Boolean})],z.prototype,"flip",2),h([v({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],z.prototype,"flipFallbackPlacements",2),h([v({attribute:"flip-fallback-strategy"})],z.prototype,"flipFallbackStrategy",2),h([v({type:Object})],z.prototype,"flipBoundary",2),h([v({attribute:"flip-padding",type:Number})],z.prototype,"flipPadding",2),h([v({type:Boolean})],z.prototype,"shift",2),h([v({type:Object})],z.prototype,"shiftBoundary",2),h([v({attribute:"shift-padding",type:Number})],z.prototype,"shiftPadding",2),h([v({attribute:"auto-size"})],z.prototype,"autoSize",2),h([v()],z.prototype,"sync",2),h([v({type:Object})],z.prototype,"autoSizeBoundary",2),h([v({attribute:"auto-size-padding",type:Number})],z.prototype,"autoSizePadding",2),h([v({attribute:"hover-bridge",type:Boolean})],z.prototype,"hoverBridge",2);var ul=new Map,C3=new WeakMap;function y3(e){return e??{keyframes:[],options:{duration:0}}}function il(e,t){return t.toLowerCase()==="rtl"?{keyframes:e.rtlKeyframes||e.keyframes,options:e.options}:e}function rl(e,t){ul.set(e,y3(t))}function al(e,t,u){const i=C3.get(e);if(i?.[t])return il(i[t],u.dir);const r=ul.get(t);return r?il(r,u.dir):{keyframes:[],options:{duration:0}}}function sl(e,t){return new Promise(u=>{function i(r){r.target===e&&(e.removeEventListener(t,i),u())}e.addEventListener(t,i)})}function nl(e,t,u){return new Promise(i=>{if(u?.duration===1/0)throw new Error("Promise-based animations must be finite.");const r=e.animate(t,eu(Re({},u),{duration:w3()?0:u.duration}));r.addEventListener("cancel",i,{once:!0}),r.addEventListener("finish",i,{once:!0})})}function w3(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ol(e){return Promise.all(e.getAnimations().map(t=>new Promise(u=>{t.cancel(),requestAnimationFrame(u)})))}var Fi=class extends ft{constructor(e){if(super(e),this.it=A,e.type!==se.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===A||e==null)return this._t=void 0,this.it=e;if(e===Z)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;const t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Fi.directiveName="unsafeHTML",Fi.resultType=1;var E3=mt(Fi),k=class extends H{constructor(){super(...arguments),this.formControlController=new pi(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new mi(this,"help-text","label"),this.localize=new Me(this),this.typeToSelectString="",this.hasFocus=!1,this.displayLabel="",this.selectedOptions=[],this.valueHasChanged=!1,this.name="",this._value="",this.defaultValue="",this.size="medium",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.clearable=!1,this.open=!1,this.hoist=!1,this.filled=!1,this.pill=!1,this.label="",this.placement="bottom",this.helpText="",this.form="",this.required=!1,this.getTag=e=>y`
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
    `,this.handleDocumentFocusIn=e=>{const t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{const t=e.target,u=t.closest(".select__clear")!==null,i=t.closest("sl-icon-button")!==null;if(!(u||i)){if(e.key==="Escape"&&this.open&&!this.closeWatcher&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){const r=this.getAllOptions(),a=r.indexOf(this.currentOption);let s=Math.max(0,a);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(s=a+1,s>r.length-1&&(s=0)):e.key==="ArrowUp"?(s=a-1,s<0&&(s=r.length-1)):e.key==="Home"?s=0:e.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(e.key&&e.key.length===1||e.key==="Backspace"){const r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(const a of r)if(a.getTextLabel().toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(a);break}}}},this.handleDocumentMouseDown=e=>{const t=e.composedPath();this&&!t.includes(this)&&this.hide()}}get value(){return this._value}set value(e){this.multiple?e=Array.isArray(e)?e:e.split(" "):e=Array.isArray(e)?e.join(" "):e,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get validity(){return this.valueInput.validity}get validationMessage(){return this.valueInput.validationMessage}connectedCallback(){super.connectedCallback(),setTimeout(()=>{this.handleDefaultSlotChange()}),this.open=!1}addOpenListeners(){var e;document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn),"CloseWatcher"in window&&((e=this.closeWatcher)==null||e.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.displayInput.focus({preventScroll:!0}))})}removeOpenListeners(){var e;document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn),(e=this.closeWatcher)==null||e.destroy()}handleFocus(){this.hasFocus=!0,this.displayInput.setSelectionRange(0,0),this.emit("sl-focus")}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleLabelClick(){this.displayInput.focus()}handleComboboxMouseDown(e){const u=e.composedPath().some(i=>i instanceof Element&&i.tagName.toLowerCase()==="sl-icon-button");this.disabled||u||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.key!=="Tab"&&(e.stopPropagation(),this.handleDocumentKeyDown(e))}handleClearClick(e){e.stopPropagation(),this.valueHasChanged=!0,this.value!==""&&(this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){const u=e.target.closest("sl-option"),i=this.value;u&&!u.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(u):this.setSelectedOptions(u),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.value!==i&&this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){customElements.get("sl-option")||customElements.whenDefined("sl-option").then(()=>this.handleDefaultSlotChange());const e=this.getAllOptions(),t=this.valueHasChanged?this.value:this.defaultValue,u=Array.isArray(t)?t:[t],i=[];e.forEach(r=>i.push(r.value)),this.setSelectedOptions(e.filter(r=>u.includes(r.value)))}handleTagRemove(e,t){e.stopPropagation(),this.valueHasChanged=!0,this.disabled||(this.toggleOptionSelection(t,!1),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}))}getAllOptions(){return[...this.querySelectorAll("sl-option")]}getFirstOption(){return this.querySelector("sl-option")}setCurrentOption(e){this.getAllOptions().forEach(u=>{u.current=!1,u.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus())}setSelectedOptions(e){const t=this.getAllOptions(),u=Array.isArray(e)?e:[e];t.forEach(i=>i.selected=!1),u.length&&u.forEach(i=>i.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){var e,t,u;const i=this.getAllOptions();this.selectedOptions=i.filter(a=>a.selected);const r=this.valueHasChanged;if(this.multiple)this.value=this.selectedOptions.map(a=>a.value),this.placeholder&&this.value.length===0?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{const a=this.selectedOptions[0];this.value=(e=a?.value)!=null?e:"",this.displayLabel=(u=(t=a?.getTextLabel)==null?void 0:t.call(a))!=null?u:""}this.valueHasChanged=r,this.updateComplete.then(()=>{this.formControlController.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){const u=this.getTag(e,t);return y`<div @sl-remove=${i=>this.handleTagRemove(i,e)}>
          ${typeof u=="string"?E3(u):u}
        </div>`}else if(t===this.maxOptionsVisible)return y`<sl-tag size=${this.size}>+${this.selectedOptions.length-t}</sl-tag>`;return y``})}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleDisabledChange(){this.disabled&&(this.open=!1,this.handleOpenChange())}attributeChangedCallback(e,t,u){if(super.attributeChangedCallback(e,t,u),e==="value"){const i=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=i}}handleValueChange(){if(!this.valueHasChanged){const u=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=u}const e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value];this.setSelectedOptions(e.filter(u=>t.includes(u.value)))}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption()),this.emit("sl-show"),this.addOpenListeners(),await ol(this),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)});const{keyframes:e,options:t}=al(this,"select.show",{dir:this.localize.dir()});await nl(this.popup.popup,e,t),this.currentOption&&Ah(this.currentOption,this.listbox,"vertical","auto"),this.emit("sl-after-show")}else{this.emit("sl-hide"),this.removeOpenListeners(),await ol(this);const{keyframes:e,options:t}=al(this,"select.hide",{dir:this.localize.dir()});await nl(this.popup.popup,e,t),this.listbox.hidden=!0,this.popup.active=!1,this.emit("sl-after-hide")}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,sl(this,"sl-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,sl(this,"sl-after-hide")}checkValidity(){return this.valueInput.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.valueInput.reportValidity()}setCustomValidity(e){this.valueInput.setCustomValidity(e),this.formControlController.updateValidity()}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}render(){const e=this.hasSlotController.test("label"),t=this.hasSlotController.test("help-text"),u=this.label?!0:!!e,i=this.helpText?!0:!!t,r=this.clearable&&!this.disabled&&this.value.length>0,a=this.placeholder&&this.value&&this.value.length<=0;return y`
      <div
        part="form-control"
        class=${oe({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":u,"form-control--has-help-text":i})}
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
            class=${oe({select:!0,"select--standard":!0,"select--filled":this.filled,"select--pill":this.pill,"select--open":this.open,"select--disabled":this.disabled,"select--multiple":this.multiple,"select--focused":this.hasFocus,"select--placeholder-visible":a,"select--top":this.placement==="top","select--bottom":this.placement==="bottom","select--small":this.size==="small","select--medium":this.size==="medium","select--large":this.size==="large"})}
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
          aria-hidden=${i?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};k.styles=[ne,R0,xh],k.dependencies={"sl-icon":W,"sl-popup":z,"sl-tag":Be},h([X(".select")],k.prototype,"popup",2),h([X(".select__combobox")],k.prototype,"combobox",2),h([X(".select__display-input")],k.prototype,"displayInput",2),h([X(".select__value-input")],k.prototype,"valueInput",2),h([X(".select__listbox")],k.prototype,"listbox",2),h([j()],k.prototype,"hasFocus",2),h([j()],k.prototype,"displayLabel",2),h([j()],k.prototype,"currentOption",2),h([j()],k.prototype,"selectedOptions",2),h([j()],k.prototype,"valueHasChanged",2),h([v()],k.prototype,"name",2),h([j()],k.prototype,"value",1),h([v({attribute:"value"})],k.prototype,"defaultValue",2),h([v({reflect:!0})],k.prototype,"size",2),h([v()],k.prototype,"placeholder",2),h([v({type:Boolean,reflect:!0})],k.prototype,"multiple",2),h([v({attribute:"max-options-visible",type:Number})],k.prototype,"maxOptionsVisible",2),h([v({type:Boolean,reflect:!0})],k.prototype,"disabled",2),h([v({type:Boolean})],k.prototype,"clearable",2),h([v({type:Boolean,reflect:!0})],k.prototype,"open",2),h([v({type:Boolean})],k.prototype,"hoist",2),h([v({type:Boolean,reflect:!0})],k.prototype,"filled",2),h([v({type:Boolean,reflect:!0})],k.prototype,"pill",2),h([v()],k.prototype,"label",2),h([v({reflect:!0})],k.prototype,"placement",2),h([v({attribute:"help-text"})],k.prototype,"helpText",2),h([v({reflect:!0})],k.prototype,"form",2),h([v({type:Boolean,reflect:!0})],k.prototype,"required",2),h([v()],k.prototype,"getTag",2),h([Y("disabled",{waitUntilFirstUpdate:!0})],k.prototype,"handleDisabledChange",1),h([Y(["defaultValue","value"],{waitUntilFirstUpdate:!0})],k.prototype,"handleValueChange",1),h([Y("open",{waitUntilFirstUpdate:!0})],k.prototype,"handleOpenChange",1),rl("select.show",{keyframes:[{opacity:0,scale:.9},{opacity:1,scale:1}],options:{duration:100,easing:"ease"}}),rl("select.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.9}],options:{duration:100,easing:"ease"}});var x3=V`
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
`,J=class extends H{constructor(){super(...arguments),this.localize=new Me(this),this.isInitialized=!1,this.current=!1,this.selected=!1,this.hasHover=!1,this.value="",this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false")}handleDefaultSlotChange(){this.isInitialized?customElements.whenDefined("sl-select").then(()=>{const e=this.closest("sl-select");e&&e.handleDefaultSlotChange()}):this.isInitialized=!0}handleMouseEnter(){this.hasHover=!0}handleMouseLeave(){this.hasHover=!1}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false")}handleSelectedChange(){this.setAttribute("aria-selected",this.selected?"true":"false")}handleValueChange(){typeof this.value!="string"&&(this.value=String(this.value)),this.value.includes(" ")&&(console.error("Option values cannot include a space. All spaces have been replaced with underscores.",this),this.value=this.value.replace(/ /g,"_"))}getTextLabel(){const e=this.childNodes;let t="";return[...e].forEach(u=>{u.nodeType===Node.ELEMENT_NODE&&(u.hasAttribute("slot")||(t+=u.textContent)),u.nodeType===Node.TEXT_NODE&&(t+=u.textContent)}),t.trim()}render(){return y`
      <div
        part="base"
        class=${oe({option:!0,"option--current":this.current,"option--disabled":this.disabled,"option--selected":this.selected,"option--hover":this.hasHover})}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <sl-icon part="checked-icon" class="option__check" name="check" library="system" aria-hidden="true"></sl-icon>
        <slot part="prefix" name="prefix" class="option__prefix"></slot>
        <slot part="label" class="option__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot part="suffix" name="suffix" class="option__suffix"></slot>
      </div>
    `}};J.styles=[ne,x3],J.dependencies={"sl-icon":W},h([X(".option__label")],J.prototype,"defaultSlot",2),h([j()],J.prototype,"current",2),h([j()],J.prototype,"selected",2),h([j()],J.prototype,"hasHover",2),h([v({reflect:!0})],J.prototype,"value",2),h([v({type:Boolean,reflect:!0})],J.prototype,"disabled",2),h([Y("disabled")],J.prototype,"handleDisabledChange",1),h([Y("selected")],J.prototype,"handleSelectedChange",1),h([Y("value")],J.prototype,"handleValueChange",1);var ie=class extends Error{constructor(e){super(e),this.code=e}},$i=/\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[a-z][a-z0-9]*|[+*/^%()-])/iy,ll={sqrt:Math.sqrt,abs:Math.abs,inv:e=>dl(1,e),sin:(e,t)=>Pi(Math.sin,e,t),cos:(e,t)=>Pi(Math.cos,e,t),tan:(e,t)=>{const u=cl(e,t);if(Math.abs(Math.cos(u))<1e-15)throw new ie("domain");return Pi(Math.tan,e,t)},log:Math.log10,ln:Math.log,exp:Math.exp,pow10:e=>10**e},Si=256;function cl(e,t){return t==="deg"?e%360*(Math.PI/180):e}function Pi(e,t,u){const i=e(cl(t,u));return u==="deg"&&t%90===0?Math.round(i):i}function Ie(e){if(Number.isNaN(e))throw new ie("domain");if(!Number.isFinite(e))throw new ie("range");return e}function dl(e,t){if(t===0)throw new ie("division");return e/t}function D3(e){if(e.length>Si)throw new ie("range");const t=[],u=e.trim();for($i.lastIndex=0;$i.lastIndex<u.length;){const i=$i.exec(u);if(!i)throw new ie("syntax");t.push(i[1].toLowerCase())}return t}var A3=class{constructor(e,t){this.tokens=e,this.unit=t}index=0;parse(){const e=this.sum();if(this.index!==this.tokens.length)throw new ie("syntax");return e}consume(e){return this.tokens[this.index]!==e?!1:(this.index+=1,!0)}sum(){let e=this.product();for(;;)if(this.consume("+"))e=Ie(e+this.product());else if(this.consume("-"))e=Ie(e-this.product());else return e}product(){let e=this.unary();for(;;)if(this.consume("*"))e=Ie(e*this.unary());else if(this.consume("/"))e=Ie(dl(e,this.unary()));else return e}unary(){if(this.consume("+"))return this.unary();if(this.consume("-"))return-this.unary();const e=this.percent();return this.consume("^")?Ie(e**this.unary()):e}percent(){let e=this.atom();for(;this.consume("%");)e/=100;return e}group(){const e=this.sum();if(!this.consume(")"))throw new ie("syntax");return e}atom(){if(this.consume("("))return this.group();const e=this.tokens[this.index++];if(e==="pi")return Math.PI;if(e==="e")return Math.E;if(e&&/^[.\d]/.test(e))return Ie(Number(e));if(e&&Object.hasOwn(ll,e)&&this.consume("(")){const t=ll[e],u=this.group();if((e==="ln"||e==="log")&&u<=0)throw new ie("domain");return Ie(t(u,this.unit))}throw new ie("syntax")}};function B3(e,t="deg"){return new A3(D3(e),t).parse()}function pl(e){const t=Number(e.toPrecision(10)),u=Math.abs(t);if(u>=1e10||u>0&&u<1e-4){const[i,r]=e.toExponential(8).split("e");return`${Number(i)}e${r}`}return t.toString()}var gu={expression:""},Ue=/(?:[\d.%)]|pi|e)$/,hl=/(?:[)%]|pi|e)$/,ml=/^[+*/^-]$/,_3=/(?:\d+(?:\.\d*)?|\.\d+)$/;function fl(e){return(e.match(/\(/g)?.length??0)-(e.match(/\)/g)?.length??0)}function zi(e){return e+")".repeat(Math.max(0,fl(e)))}function Oi(e,t){if(!e)return gu;const u=zi(e);try{return{expression:u,result:B3(u,t)}}catch(i){if(i instanceof ie)return{expression:e,error:i.code};throw i}}function k3(e,t){if(Ue.test(e)||t==="-"&&e!=="-"&&!/[+*/^-]-$/.test(e))return e+t;const u=e.replace(/[+*/^-]+$/,"");return Ue.test(u)?u+t:e}function F3(e,t){if(t===")")return fl(e)>0&&Ue.test(e)?e+t:e;if(t==="."){if(hl.test(e))return e+"*0.";const r=e.match(_3)?.[0];return r?.includes(".")?e:e+(r?".":"0.")}const i=(t==="pi"||t==="e"||t==="("?Ue:hl).test(e)?"*":"";return e+i+t}function vl(e,t,u){const{expression:i}=e,r=e.result?.toString();if(t==="clear")return gu;if(t==="backspace")return{expression:i.replace(/(?:[a-z][a-z0-9]*\(|pi|.)$/,"")};if(t==="=")return r===void 0?Oi(i,u):e;if(t==="square"){const c=r??i;return Ue.test(c)?Oi(`(${zi(c)})^2`,u):e}if(t.endsWith("(")&&t!=="("){const c=t.slice(0,-1);return r!==void 0||Ue.test(i)?Oi(`${c}(${zi(r??i)})`,u):i.length+t.length<=Si?{expression:i+t}:e}const a=ml.test(t)||t==="%",s=r===void 0?i:a?r:"",n=t==="^"&&r?.startsWith("-")?`(${s})`:s,o=ml.test(t)?k3(n,t):t==="%"?Ue.test(n)?n+t:n:F3(n,t);return o.length<=Si?{expression:o}:e}function bu(e){return y`<sl-tag slot="label" class="heading-tag" size="small" variant="neutral">${e}</sl-tag>`}var $3=V`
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
`,Cu={length:[["mm",.001],["cm",.01],["m",1],["km",1e3],["in",.0254],["ft",.3048],["mi",1609.344],["pm",1e-12],["\xC5",1e-10]],area:[["mm\xB2",1e-6],["cm\xB2",1e-4],["m\xB2",1],["ha",1e4],["km\xB2",1e6]],volume:[["\xB5L",1e-6],["mL",.001],["L",1],["cm\xB3",.001],["m\xB3",1e3]],mass:[["mg",1e-6],["g",.001],["kg",1],["t",1e3],["lb",.45359237]],time:[["ms",.001],["s",1],["min",60],["h",3600],["d",86400]],temperature:[["\xB0C",1,-273.15],["K",1],["\xB0F",5/9,-459.67]]},S3=Object.keys(Cu);function gl(e){return Cu[e].map(([t])=>t)}function P3(e,t,u,i){const r=e.trim().replace(",",".");if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(r))return;const a=Cu[t].find(([d])=>d===u),s=Cu[t].find(([d])=>d===i);if(!a||!s)return;const n=Number(r),[,o,c=0]=a,[,p,l=0]=s,m=u===i?n:(n-c)*o/p+l;return Number.isFinite(m)?m:void 0}var z3=V`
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
`,ji={"en-US":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},"en-GB":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},"en-CA":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},"en-AU":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},"en-IN":{calculator:"Calculator",level:"Calculator level",basic:"Basic",extended:"Extended",scientific:"Scientific",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal separator",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range",converter:"Unit converter",quantity:"Quantity",length:"Length",area:"Area",volume:"Volume",mass:"Mass",time:"Time",temperature:"Temperature",value:"Value",from:"From",to:"To",swap:"Swap units",useResult:"Use in calculator",mode:"Mode",convert:"Convert"},fr:{calculator:"Calculatrice",level:"Niveau de la calculatrice",basic:"Basique",extended:"\xC9tendu",scientific:"Scientifique",clear:"Tout effacer",backspace:"Supprimer le dernier caract\xE8re",equals:"Calculer",percent:"Pourcentage",divide:"Diviser",multiply:"Multiplier",minus:"Moins",plus:"Plus",decimal:"S\xE9parateur d\xE9cimal",open:"Parenth\xE8se ouvrante",close:"Parenth\xE8se fermante",square:"Carr\xE9",root:"Racine carr\xE9e",power:"Puissance",reciprocal:"Inverse",absolute:"Valeur absolue",ten:"Puissance de dix",degrees:"Degr\xE9s. Passer aux radians",radians:"Radians. Passer aux degr\xE9s",syntax:"V\xE9rifier l\u2019expression",division:"Division par z\xE9ro",domain:"Non d\xE9fini",range:"Nombre hors de la plage prise en charge",converter:"Convertisseur d\u2019unit\xE9s",quantity:"Grandeur",length:"Longueur",area:"Aire",volume:"Volume",mass:"Masse",time:"Temps",temperature:"Temp\xE9rature",value:"Valeur",from:"De",to:"Vers",swap:"Inverser les unit\xE9s",useResult:"Utiliser dans la calculatrice",mode:"Mode",convert:"Convertir"},es:{calculator:"Calculadora",level:"Nivel de calculadora",basic:"B\xE1sico",extended:"Ampliado",scientific:"Cient\xEDfico",clear:"Borrar todo",backspace:"Borrar el \xFAltimo car\xE1cter",equals:"Calcular",percent:"Porcentaje",divide:"Dividir",multiply:"Multiplicar",minus:"Menos",plus:"M\xE1s",decimal:"Separador decimal",open:"Par\xE9ntesis de apertura",close:"Par\xE9ntesis de cierre",square:"Cuadrado",root:"Ra\xEDz cuadrada",power:"Potencia",reciprocal:"Rec\xEDproco",absolute:"Valor absoluto",ten:"Potencia de diez",degrees:"Grados. Cambiar a radianes",radians:"Radianes. Cambiar a grados",syntax:"Comprobar la expresi\xF3n",division:"Divisi\xF3n por cero",domain:"No definido",range:"N\xFAmero fuera del intervalo admitido",converter:"Conversor de unidades",quantity:"Magnitud",length:"Longitud",area:"\xC1rea",volume:"Volumen",mass:"Masa",time:"Tiempo",temperature:"Temperatura",value:"Valor",from:"De",to:"A",swap:"Intercambiar unidades",useResult:"Usar en la calculadora",mode:"Modo",convert:"Convertir"},"de-DE":{calculator:"Taschenrechner",level:"Rechnerstufe",basic:"Einfach",extended:"Erweitert",scientific:"Wissenschaftlich",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Dividieren",multiply:"Multiplizieren",minus:"Minus",plus:"Plus",decimal:"Dezimaltrennzeichen",open:"Klammer \xF6ffnen",close:"Klammer schlie\xDFen",square:"Quadrat",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Absolutwert",ten:"Zehnerpotenz",degrees:"Grad. Zu Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Ausdruck pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des unterst\xFCtzten Bereichs",converter:"Einheitenumrechner",quantity:"Gr\xF6\xDFe",length:"L\xE4nge",area:"Fl\xE4che",volume:"Volumen",mass:"Masse",time:"Zeit",temperature:"Temperatur",value:"Wert",from:"Von",to:"Nach",swap:"Einheiten tauschen",useResult:"Im Taschenrechner verwenden",mode:"Modus",convert:"Umrechnen"},"de-AT":{calculator:"Taschenrechner",level:"Rechnerstufe",basic:"Einfach",extended:"Erweitert",scientific:"Wissenschaftlich",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Dividieren",multiply:"Multiplizieren",minus:"Minus",plus:"Plus",decimal:"Dezimaltrennzeichen",open:"Klammer \xF6ffnen",close:"Klammer schlie\xDFen",square:"Quadrat",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Absolutwert",ten:"Zehnerpotenz",degrees:"Grad. Zu Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Ausdruck pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des unterst\xFCtzten Bereichs",converter:"Einheitenumrechner",quantity:"Gr\xF6\xDFe",length:"L\xE4nge",area:"Fl\xE4che",volume:"Volumen",mass:"Masse",time:"Zeit",temperature:"Temperatur",value:"Wert",from:"Von",to:"Nach",swap:"Einheiten tauschen",useResult:"Im Taschenrechner verwenden",mode:"Modus",convert:"Umrechnen"},"de-CH":{calculator:"Rechner",level:"Rechnerstufe",basic:"Einfach",extended:"Erweitert",scientific:"Wissenschaftlich",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Dividieren",multiply:"Multiplizieren",minus:"Minus",plus:"Plus",decimal:"Dezimaltrennzeichen",open:"Klammer \xF6ffnen",close:"Klammer schlie\xDFen",square:"Quadrat",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Absolutwert",ten:"Zehnerpotenz",degrees:"Grad. Zu Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Ausdruck pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des unterst\xFCtzten Bereichs",converter:"Einheitenumrechner",quantity:"Gr\xF6\xDFe",length:"L\xE4nge",area:"Fl\xE4che",volume:"Volumen",mass:"Masse",time:"Zeit",temperature:"Temperatur",value:"Wert",from:"Von",to:"Nach",swap:"Einheiten tauschen",useResult:"Im Taschenrechner verwenden",mode:"Modus",convert:"Umrechnen"},"pt-PT":{calculator:"Calculadora",level:"N\xEDvel da calculadora",basic:"B\xE1sico",extended:"Expandido",scientific:"Cient\xEDfico",clear:"Limpar tudo",backspace:"Apagar o \xFAltimo car\xE1cter",equals:"Calcular",percent:"Percentagem",divide:"Dividir",multiply:"Multiplicar",minus:"Menos",plus:"Mais",decimal:"Separador decimal",open:"Par\xEAntese de abertura",close:"Par\xEAntese de fecho",square:"Quadrado",root:"Raiz quadrada",power:"Pot\xEAncia",reciprocal:"Rec\xEDproco",absolute:"Valor absoluto",ten:"Pot\xEAncia de dez",degrees:"Graus. Mudar para radianos",radians:"Radianos. Mudar para graus",syntax:"Verificar a express\xE3o",division:"Divis\xE3o por zero",domain:"Indefinido",range:"N\xFAmero fora do intervalo suportado",converter:"Conversor de unidades",quantity:"Grandeza",length:"Comprimento",area:"\xC1rea",volume:"Volume",mass:"Massa",time:"Tempo",temperature:"Temperatura",value:"Valor",from:"De",to:"Para",swap:"Trocar unidades",useResult:"Usar na calculadora",mode:"Modo",convert:"Converter"},"pt-BR":{calculator:"Calculadora",level:"N\xEDvel da calculadora",basic:"B\xE1sico",extended:"Expandido",scientific:"Cient\xEDfico",clear:"Limpar tudo",backspace:"Apagar o \xFAltimo caractere",equals:"Calcular",percent:"Porcentagem",divide:"Dividir",multiply:"Multiplicar",minus:"Menos",plus:"Mais",decimal:"Separador decimal",open:"Par\xEAntese de abertura",close:"Par\xEAntese de fechamento",square:"Quadrado",root:"Raiz quadrada",power:"Pot\xEAncia",reciprocal:"Inverso",absolute:"Valor absoluto",ten:"Pot\xEAncia de dez",degrees:"Graus. Mudar para radianos",radians:"Radianos. Mudar para graus",syntax:"Verificar a express\xE3o",division:"Divis\xE3o por zero",domain:"Indefinido",range:"N\xFAmero fora do intervalo aceito",converter:"Conversor de unidades",quantity:"Grandeza",length:"Comprimento",area:"\xC1rea",volume:"Volume",mass:"Massa",time:"Tempo",temperature:"Temperatura",value:"Valor",from:"De",to:"Para",swap:"Trocar unidades",useResult:"Usar na calculadora",mode:"Modo",convert:"Converter"},ru:{calculator:"\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440",level:"\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0430",basic:"\u0411\u0430\u0437\u043E\u0432\u044B\u0439",extended:"\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u043D\u044B\u0439",scientific:"\u041D\u0430\u0443\u0447\u043D\u044B\u0439",clear:"\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0441\u0451",backspace:"\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0441\u0438\u043C\u0432\u043E\u043B",equals:"\u0412\u044B\u0447\u0438\u0441\u043B\u0438\u0442\u044C",percent:"\u041F\u0440\u043E\u0446\u0435\u043D\u0442",divide:"\u0414\u0435\u043B\u0435\u043D\u0438\u0435",multiply:"\u0423\u043C\u043D\u043E\u0436\u0435\u043D\u0438\u0435",minus:"\u041C\u0438\u043D\u0443\u0441",plus:"\u041F\u043B\u044E\u0441",decimal:"\u0414\u0435\u0441\u044F\u0442\u0438\u0447\u043D\u044B\u0439 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u044C",open:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043A\u043E\u0431\u043A\u0443",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0441\u043A\u043E\u0431\u043A\u0443",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u044B\u0439 \u043A\u043E\u0440\u0435\u043D\u044C",power:"\u0421\u0442\u0435\u043F\u0435\u043D\u044C",reciprocal:"\u041E\u0431\u0440\u0430\u0442\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E",absolute:"\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",ten:"\u0421\u0442\u0435\u043F\u0435\u043D\u044C \u0434\u0435\u0441\u044F\u0442\u0438",degrees:"\u0413\u0440\u0430\u0434\u0443\u0441\u044B. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043D\u0430 \u0440\u0430\u0434\u0438\u0430\u043D\u044B",radians:"\u0420\u0430\u0434\u0438\u0430\u043D\u044B. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043D\u0430 \u0433\u0440\u0430\u0434\u0443\u0441\u044B",syntax:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435",division:"\u0414\u0435\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 \u043D\u043E\u043B\u044C",domain:"\u041D\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043E",range:"\u0427\u0438\u0441\u043B\u043E \u0432\u043D\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0433\u043E \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430",converter:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442\u0435\u0440 \u0435\u0434\u0438\u043D\u0438\u0446",quantity:"\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u043B\u0438\u043D\u0430",area:"\u041F\u043B\u043E\u0449\u0430\u0434\u044C",volume:"\u041E\u0431\u044A\u0451\u043C",mass:"\u041C\u0430\u0441\u0441\u0430",time:"\u0412\u0440\u0435\u043C\u044F",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435",from:"\u0418\u0437",to:"\u0412",swap:"\u041F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0435\u0434\u0438\u043D\u0438\u0446\u044B",useResult:"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0432 \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0435",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u044C"},it:{calculator:"Calcolatrice",level:"Livello calcolatrice",basic:"Base",extended:"Estesa",scientific:"Scientifica",clear:"Cancella tutto",backspace:"Elimina ultimo carattere",equals:"Calcola",percent:"Percentuale",divide:"Dividi",multiply:"Moltiplica",minus:"Meno",plus:"Pi\xF9",decimal:"Separatore decimale",open:"Parentesi aperta",close:"Parentesi chiusa",square:"Quadrato",root:"Radice quadrata",power:"Potenza",reciprocal:"Reciproco",absolute:"Valore assoluto",ten:"Potenza di dieci",degrees:"Gradi. Passa ai radianti",radians:"Radianti. Passa ai gradi",syntax:"Controlla l\u2019espressione",division:"Divisione per zero",domain:"Non definito",range:"Numero fuori dall\u2019intervallo supportato",converter:"Convertitore di unit\xE0",quantity:"Grandezza",length:"Lunghezza",area:"Area",volume:"Volume",mass:"Massa",time:"Tempo",temperature:"Temperatura",value:"Valore",from:"Da",to:"A",swap:"Scambia unit\xE0",useResult:"Usa nella calcolatrice",mode:"Modalit\xE0",convert:"Converti"},pl:{calculator:"Kalkulator",level:"Poziom kalkulatora",basic:"Podstawowy",extended:"Rozszerzony",scientific:"Naukowy",clear:"Wyczy\u015B\u0107 wszystko",backspace:"Usu\u0144 ostatni znak",equals:"Oblicz",percent:"Procent",divide:"Dzielenie",multiply:"Mno\u017Cenie",minus:"Minus",plus:"Plus",decimal:"Separator dziesi\u0119tny",open:"Otw\xF3rz nawias",close:"Zamknij nawias",square:"Kwadrat",root:"Pierwiastek kwadratowy",power:"Pot\u0119ga",reciprocal:"Odwrotno\u015B\u0107",absolute:"Warto\u015B\u0107 bezwzgl\u0119dna",ten:"Pot\u0119ga dziesi\u0119ciu",degrees:"Stopnie. Prze\u0142\u0105cz na radiany",radians:"Radiany. Prze\u0142\u0105cz na stopnie",syntax:"Sprawd\u017A wyra\u017Cenie",division:"Dzielenie przez zero",domain:"Nieokre\u015Blone",range:"Liczba poza obs\u0142ugiwanym zakresem",converter:"Przelicznik jednostek",quantity:"Wielko\u015B\u0107",length:"D\u0142ugo\u015B\u0107",area:"Pole",volume:"Obj\u0119to\u015B\u0107",mass:"Masa",time:"Czas",temperature:"Temperatura",value:"Warto\u015B\u0107",from:"Z",to:"Na",swap:"Zamie\u0144 jednostki",useResult:"U\u017Cyj w kalkulatorze",mode:"Tryb",convert:"Przelicz"},"zh-Hans":{calculator:"\u8BA1\u7B97\u5668",level:"\u8BA1\u7B97\u5668\u7EA7\u522B",basic:"\u57FA\u7840",extended:"\u6269\u5C55",scientific:"\u79D1\u5B66",clear:"\u5168\u90E8\u6E05\u9664",backspace:"\u5220\u9664\u6700\u540E\u4E00\u4E2A\u5B57\u7B26",equals:"\u8BA1\u7B97",percent:"\u767E\u5206\u6BD4",divide:"\u9664",multiply:"\u4E58",minus:"\u51CF",plus:"\u52A0",decimal:"\u5C0F\u6570\u5206\u9694\u7B26",open:"\u5DE6\u62EC\u53F7",close:"\u53F3\u62EC\u53F7",square:"\u5E73\u65B9",root:"\u5E73\u65B9\u6839",power:"\u4E58\u65B9",reciprocal:"\u5012\u6570",absolute:"\u7EDD\u5BF9\u503C",ten:"\u5341\u7684\u5E42",degrees:"\u89D2\u5EA6\u3002\u5207\u6362\u4E3A\u5F27\u5EA6",radians:"\u5F27\u5EA6\u3002\u5207\u6362\u4E3A\u89D2\u5EA6",syntax:"\u68C0\u67E5\u8868\u8FBE\u5F0F",division:"\u9664\u4EE5\u96F6",domain:"\u672A\u5B9A\u4E49",range:"\u6570\u5B57\u8D85\u51FA\u652F\u6301\u8303\u56F4",converter:"\u5355\u4F4D\u6362\u7B97\u5668",quantity:"\u91CF",length:"\u957F\u5EA6",area:"\u9762\u79EF",volume:"\u4F53\u79EF",mass:"\u8D28\u91CF",time:"\u65F6\u95F4",temperature:"\u6E29\u5EA6",value:"\u6570\u503C",from:"\u4ECE",to:"\u5230",swap:"\u4EA4\u6362\u5355\u4F4D",useResult:"\u7528\u4E8E\u8BA1\u7B97\u5668",mode:"\u6A21\u5F0F",convert:"\u6362\u7B97"},"zh-Hant":{calculator:"\u8A08\u7B97\u6A5F",level:"\u8A08\u7B97\u6A5F\u7D1A\u5225",basic:"\u57FA\u790E",extended:"\u64F4\u5145",scientific:"\u79D1\u5B78",clear:"\u5168\u90E8\u6E05\u9664",backspace:"\u522A\u9664\u6700\u5F8C\u4E00\u500B\u5B57\u5143",equals:"\u8A08\u7B97",percent:"\u767E\u5206\u6BD4",divide:"\u9664",multiply:"\u4E58",minus:"\u6E1B",plus:"\u52A0",decimal:"\u5C0F\u6578\u5206\u9694\u7B26",open:"\u5DE6\u62EC\u865F",close:"\u53F3\u62EC\u865F",square:"\u5E73\u65B9",root:"\u5E73\u65B9\u6839",power:"\u4E58\u65B9",reciprocal:"\u5012\u6578",absolute:"\u7D55\u5C0D\u503C",ten:"\u5341\u7684\u6B21\u65B9",degrees:"\u89D2\u5EA6\u3002\u5207\u63DB\u70BA\u5F27\u5EA6",radians:"\u5F27\u5EA6\u3002\u5207\u63DB\u70BA\u89D2\u5EA6",syntax:"\u6AA2\u67E5\u7B97\u5F0F",division:"\u9664\u4EE5\u96F6",domain:"\u672A\u5B9A\u7FA9",range:"\u6578\u5B57\u8D85\u51FA\u652F\u63F4\u7BC4\u570D",converter:"\u55AE\u4F4D\u63DB\u7B97\u5668",quantity:"\u91CF",length:"\u9577\u5EA6",area:"\u9762\u7A4D",volume:"\u9AD4\u7A4D",mass:"\u8CEA\u91CF",time:"\u6642\u9593",temperature:"\u6EAB\u5EA6",value:"\u6578\u503C",from:"\u5F9E",to:"\u5230",swap:"\u4EA4\u63DB\u55AE\u4F4D",useResult:"\u7528\u65BC\u8A08\u7B97\u6A5F",mode:"\u6A21\u5F0F",convert:"\u63DB\u7B97"},hi:{calculator:"\u0915\u0948\u0932\u0915\u0941\u0932\u0947\u091F\u0930",level:"\u0915\u0948\u0932\u0915\u0941\u0932\u0947\u091F\u0930 \u0938\u094D\u0924\u0930",basic:"\u092C\u0941\u0928\u093F\u092F\u093E\u0926\u0940",extended:"\u0935\u093F\u0938\u094D\u0924\u093E\u0930\u093F\u0924",scientific:"\u0935\u0948\u091C\u094D\u091E\u093E\u0928\u093F\u0915",clear:"\u0938\u092C \u0938\u093E\u092B\u093C \u0915\u0930\u0947\u0902",backspace:"\u0906\u0916\u093C\u093F\u0930\u0940 \u0905\u0915\u094D\u0937\u0930 \u092E\u093F\u091F\u093E\u090F\u0901",equals:"\u0917\u0923\u0928\u093E \u0915\u0930\u0947\u0902",percent:"\u092A\u094D\u0930\u0924\u093F\u0936\u0924",divide:"\u092D\u093E\u0917",multiply:"\u0917\u0941\u0923\u093E",minus:"\u0918\u091F\u093E\u0935",plus:"\u091C\u094B\u0921\u093C",decimal:"\u0926\u0936\u092E\u0932\u0935 \u0935\u093F\u092D\u093E\u091C\u0915",open:"\u0916\u0941\u0932\u093E \u0915\u094B\u0937\u094D\u0920\u0915",close:"\u092C\u0902\u0926 \u0915\u094B\u0937\u094D\u0920\u0915",square:"\u0935\u0930\u094D\u0917",root:"\u0935\u0930\u094D\u0917\u092E\u0942\u0932",power:"\u0918\u093E\u0924",reciprocal:"\u0935\u094D\u092F\u0941\u0924\u094D\u0915\u094D\u0930\u092E",absolute:"\u0928\u093F\u0930\u092A\u0947\u0915\u094D\u0937 \u092E\u093E\u0928",ten:"10 \u0915\u0940 \u0918\u093E\u0924",degrees:"\u0921\u093F\u0917\u094D\u0930\u0940\u0964 \u0930\u0947\u0921\u093F\u092F\u0928 \u092A\u0930 \u0938\u094D\u0935\u093F\u091A \u0915\u0930\u0947\u0902",radians:"\u0930\u0947\u0921\u093F\u092F\u0928\u0964 \u0921\u093F\u0917\u094D\u0930\u0940 \u092A\u0930 \u0938\u094D\u0935\u093F\u091A \u0915\u0930\u0947\u0902",syntax:"\u0935\u094D\u092F\u0902\u091C\u0915 \u091C\u093E\u0901\u091A\u0947\u0902",division:"\u0936\u0942\u0928\u094D\u092F \u0938\u0947 \u092D\u093E\u0917",domain:"\u0905\u092A\u0930\u093F\u092D\u093E\u0937\u093F\u0924",range:"\u0938\u0902\u0916\u094D\u092F\u093E \u0938\u092E\u0930\u094D\u0925\u093F\u0924 \u0938\u0940\u092E\u093E \u0938\u0947 \u092C\u093E\u0939\u0930 \u0939\u0948",converter:"\u0907\u0915\u093E\u0908 \u092A\u0930\u093F\u0935\u0930\u094D\u0924\u0915",quantity:"\u0930\u093E\u0936\u093F",length:"\u0932\u0902\u092C\u093E\u0908",area:"\u0915\u094D\u0937\u0947\u0924\u094D\u0930\u092B\u0932",volume:"\u0906\u092F\u0924\u0928",mass:"\u0926\u094D\u0930\u0935\u094D\u092F\u092E\u093E\u0928",time:"\u0938\u092E\u092F",temperature:"\u0924\u093E\u092A\u092E\u093E\u0928",value:"\u092E\u093E\u0928",from:"\u0938\u0947",to:"\u0924\u0915",swap:"\u0907\u0915\u093E\u0907\u092F\u093E\u0901 \u092C\u0926\u0932\u0947\u0902",useResult:"\u0915\u0948\u0932\u0915\u0941\u0932\u0947\u091F\u0930 \u092E\u0947\u0902 \u0909\u092A\u092F\u094B\u0917 \u0915\u0930\u0947\u0902",mode:"\u092E\u094B\u0921",convert:"\u0930\u0942\u092A\u093E\u0902\u0924\u0930\u093F\u0924 \u0915\u0930\u0947\u0902"},ar:{calculator:"\u0627\u0644\u0622\u0644\u0629 \u0627\u0644\u062D\u0627\u0633\u0628\u0629",level:"\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0622\u0644\u0629 \u0627\u0644\u062D\u0627\u0633\u0628\u0629",basic:"\u0623\u0633\u0627\u0633\u064A",extended:"\u0645\u0648\u0633\u0639",scientific:"\u0639\u0644\u0645\u064A",clear:"\u0645\u0633\u062D \u0627\u0644\u0643\u0644",backspace:"\u062D\u0630\u0641 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0623\u062E\u064A\u0631",equals:"\u0627\u062D\u0633\u0628",percent:"\u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0626\u0648\u064A\u0629",divide:"\u0642\u0633\u0645\u0629",multiply:"\u0636\u0631\u0628",minus:"\u0637\u0631\u062D",plus:"\u062C\u0645\u0639",decimal:"\u0627\u0644\u0641\u0627\u0635\u0644 \u0627\u0644\u0639\u0634\u0631\u064A",open:"\u0642\u0648\u0633 \u0641\u062A\u062D",close:"\u0642\u0648\u0633 \u0625\u063A\u0644\u0627\u0642",square:"\u062A\u0631\u0628\u064A\u0639",root:"\u0627\u0644\u062C\u0630\u0631 \u0627\u0644\u062A\u0631\u0628\u064A\u0639\u064A",power:"\u0623\u0633",reciprocal:"\u0645\u0642\u0644\u0648\u0628",absolute:"\u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u0637\u0644\u0642\u0629",ten:"\u0642\u0648\u0629 \u0627\u0644\u0639\u062F\u062F \u0639\u0634\u0631\u0629",degrees:"\u062F\u0631\u062C\u0627\u062A. \u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0631\u0627\u062F\u064A\u0627\u0646",radians:"\u0631\u0627\u062F\u064A\u0627\u0646. \u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u062F\u0631\u062C\u0627\u062A",syntax:"\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u0639\u0628\u064A\u0631",division:"\u0627\u0644\u0642\u0633\u0645\u0629 \u0639\u0644\u0649 \u0635\u0641\u0631",domain:"\u063A\u064A\u0631 \u0645\u0639\u0631\u0651\u0641",range:"\u0627\u0644\u0639\u062F\u062F \u062E\u0627\u0631\u062C \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u062F\u0639\u0648\u0645",converter:"\u0645\u062D\u0648\u0644 \u0627\u0644\u0648\u062D\u062F\u0627\u062A",quantity:"\u0627\u0644\u0643\u0645\u064A\u0629",length:"\u0627\u0644\u0637\u0648\u0644",area:"\u0627\u0644\u0645\u0633\u0627\u062D\u0629",volume:"\u0627\u0644\u062D\u062C\u0645",mass:"\u0627\u0644\u0643\u062A\u0644\u0629",time:"\u0627\u0644\u0648\u0642\u062A",temperature:"\u062F\u0631\u062C\u0629 \u0627\u0644\u062D\u0631\u0627\u0631\u0629",value:"\u0627\u0644\u0642\u064A\u0645\u0629",from:"\u0645\u0646",to:"\u0625\u0644\u0649",swap:"\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0648\u062D\u062F\u0627\u062A",useResult:"\u0627\u0633\u062A\u062E\u062F\u0645 \u0641\u064A \u0627\u0644\u0622\u0644\u0629 \u0627\u0644\u062D\u0627\u0633\u0628\u0629",mode:"\u0627\u0644\u0648\u0636\u0639",convert:"\u062A\u062D\u0648\u064A\u0644"},bn:{calculator:"\u0995\u09CD\u09AF\u09BE\u09B2\u0995\u09C1\u09B2\u09C7\u099F\u09B0",level:"\u0995\u09CD\u09AF\u09BE\u09B2\u0995\u09C1\u09B2\u09C7\u099F\u09B0\u09C7\u09B0 \u09B8\u09CD\u09A4\u09B0",basic:"\u09AA\u09CD\u09B0\u09BE\u09A5\u09AE\u09BF\u0995",extended:"\u09AC\u09B0\u09CD\u09A7\u09BF\u09A4",scientific:"\u09AC\u09C8\u099C\u09CD\u099E\u09BE\u09A8\u09BF\u0995",clear:"\u09B8\u09AC \u09AE\u09C1\u099B\u09C1\u09A8",backspace:"\u09B6\u09C7\u09B7 \u0985\u0995\u09CD\u09B7\u09B0 \u09AE\u09C1\u099B\u09C1\u09A8",equals:"\u09B9\u09BF\u09B8\u09BE\u09AC \u0995\u09B0\u09C1\u09A8",percent:"\u09B6\u09A4\u0995\u09B0\u09BE",divide:"\u09AD\u09BE\u0997",multiply:"\u0997\u09C1\u09A3",minus:"\u09AC\u09BF\u09AF\u09BC\u09CB\u0997",plus:"\u09AF\u09CB\u0997",decimal:"\u09A6\u09B6\u09AE\u09BF\u0995 \u09AC\u09BF\u09AD\u09BE\u099C\u0995",open:"\u0996\u09CB\u09B2\u09BE \u09AC\u09A8\u09CD\u09A7\u09A8\u09C0",close:"\u09AC\u09A8\u09CD\u09A7 \u09AC\u09A8\u09CD\u09A7\u09A8\u09C0",square:"\u09AC\u09B0\u09CD\u0997",root:"\u09AC\u09B0\u09CD\u0997\u09AE\u09C2\u09B2",power:"\u0998\u09BE\u09A4",reciprocal:"\u09AC\u09CD\u09AF\u09B8\u09CD\u09A4\u0995",absolute:"\u09AA\u09B0\u09AE \u09AE\u09BE\u09A8",ten:"\u09A6\u09B6\u09C7\u09B0 \u0998\u09BE\u09A4",degrees:"\u09A1\u09BF\u0997\u09CD\u09B0\u09BF\u0964 \u09B0\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09A8\u09C7 \u09AC\u09A6\u09B2\u09BE\u09A8",radians:"\u09B0\u09C7\u09A1\u09BF\u09AF\u09BC\u09BE\u09A8\u0964 \u09A1\u09BF\u0997\u09CD\u09B0\u09BF\u09A4\u09C7 \u09AC\u09A6\u09B2\u09BE\u09A8",syntax:"\u09B0\u09BE\u09B6\u09BF\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09C1\u09A8",division:"\u09B6\u09C2\u09A8\u09CD\u09AF \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AD\u09BE\u0997",domain:"\u09B8\u0982\u099C\u09CD\u099E\u09BE\u09AF\u09BC\u09BF\u09A4 \u09A8\u09AF\u09BC",range:"\u09B8\u0982\u0996\u09CD\u09AF\u09BE\u099F\u09BF \u09B8\u09AE\u09B0\u09CD\u09A5\u09BF\u09A4 \u09B8\u09C0\u09AE\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7",converter:"\u098F\u0995\u0995 \u09B0\u09C2\u09AA\u09BE\u09A8\u09CD\u09A4\u09B0\u0995",quantity:"\u09B0\u09BE\u09B6\u09BF",length:"\u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF",area:"\u0995\u09CD\u09B7\u09C7\u09A4\u09CD\u09B0\u09AB\u09B2",volume:"\u0986\u09AF\u09BC\u09A4\u09A8",mass:"\u09AD\u09B0",time:"\u09B8\u09AE\u09AF\u09BC",temperature:"\u09A4\u09BE\u09AA\u09AE\u09BE\u09A4\u09CD\u09B0\u09BE",value:"\u09AE\u09BE\u09A8",from:"\u09A5\u09C7\u0995\u09C7",to:"\u09AA\u09CD\u09B0\u09A4\u09BF",swap:"\u098F\u0995\u0995 \u0985\u09A6\u09B2\u09AC\u09A6\u09B2",useResult:"\u0995\u09CD\u09AF\u09BE\u09B2\u0995\u09C1\u09B2\u09C7\u099F\u09B0\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0",mode:"\u09AE\u09CB\u09A1",convert:"\u09B0\u09C2\u09AA\u09BE\u09A8\u09CD\u09A4\u09B0"},ur:{calculator:"\u06A9\u06CC\u0644\u06A9\u0648\u0644\u06CC\u0679\u0631",level:"\u06A9\u06CC\u0644\u06A9\u0648\u0644\u06CC\u0679\u0631 \u06A9\u06CC \u0633\u0637\u062D",basic:"\u0628\u0646\u06CC\u0627\u062F\u06CC",extended:"\u062A\u0648\u0633\u06CC\u0639\u06CC",scientific:"\u0633\u0627\u0626\u0646\u0633\u06CC",clear:"\u0633\u0628 \u0635\u0627\u0641 \u06A9\u0631\u06CC\u06BA",backspace:"\u0622\u062E\u0631\u06CC \u062D\u0631\u0641 \u062D\u0630\u0641 \u06A9\u0631\u06CC\u06BA",equals:"\u062D\u0633\u0627\u0628 \u06A9\u0631\u06CC\u06BA",percent:"\u0641\u06CC\u0635\u062F",divide:"\u062A\u0642\u0633\u06CC\u0645",multiply:"\u0636\u0631\u0628",minus:"\u062A\u0641\u0631\u06CC\u0642",plus:"\u062C\u0645\u0639",decimal:"\u0627\u0639\u0634\u0627\u0631\u06CC \u062C\u062F\u0627\u06A9\u0627\u0631",open:"\u0642\u0648\u0633 \u06A9\u06BE\u0648\u0644\u06CC\u06BA",close:"\u0642\u0648\u0633 \u0628\u0646\u062F \u06A9\u0631\u06CC\u06BA",square:"\u0645\u0631\u0628\u0639",root:"\u0645\u0631\u0628\u0639 \u062C\u0630\u0631",power:"\u0642\u0648\u062A",reciprocal:"\u0645\u0639\u06A9\u0648\u0633",absolute:"\u0645\u0637\u0644\u0642 \u0642\u062F\u0631",ten:"\u062F\u0633 \u06A9\u06CC \u0642\u0648\u062A",degrees:"\u062F\u0631\u062C\u06D2\u06D4 \u0631\u06CC\u0688\u06CC\u0626\u0646 \u0645\u06CC\u06BA \u062A\u0628\u062F\u06CC\u0644 \u06A9\u0631\u06CC\u06BA",radians:"\u0631\u06CC\u0688\u06CC\u0626\u0646\u06D4 \u062F\u0631\u062C\u0648\u06BA \u0645\u06CC\u06BA \u062A\u0628\u062F\u06CC\u0644 \u06A9\u0631\u06CC\u06BA",syntax:"\u0627\u0638\u06C1\u0627\u0631 \u0686\u06CC\u06A9 \u06A9\u0631\u06CC\u06BA",division:"\u0635\u0641\u0631 \u0633\u06D2 \u062A\u0642\u0633\u06CC\u0645",domain:"\u063A\u06CC\u0631 \u0645\u062A\u0639\u06CC\u0646",range:"\u0639\u062F\u062F \u0645\u0639\u0627\u0648\u0646 \u062D\u062F \u0633\u06D2 \u0628\u0627\u06C1\u0631 \u06C1\u06D2",converter:"\u0627\u06A9\u0627\u0626\u06CC\u0648\u06BA \u06A9\u0627 \u0645\u0628\u062F\u0644",quantity:"\u0645\u0642\u062F\u0627\u0631",length:"\u0644\u0645\u0628\u0627\u0626\u06CC",area:"\u0631\u0642\u0628\u06C1",volume:"\u062D\u062C\u0645",mass:"\u06A9\u0645\u06CC\u062A",time:"\u0648\u0642\u062A",temperature:"\u062F\u0631\u062C\u06C1 \u062D\u0631\u0627\u0631\u062A",value:"\u0642\u062F\u0631",from:"\u0633\u06D2",to:"\u062A\u06A9",swap:"\u0627\u06A9\u0627\u0626\u06CC\u0627\u06BA \u0628\u062F\u0644\u06CC\u06BA",useResult:"\u06A9\u06CC\u0644\u06A9\u0648\u0644\u06CC\u0679\u0631 \u0645\u06CC\u06BA \u0627\u0633\u062A\u0639\u0645\u0627\u0644 \u06A9\u0631\u06CC\u06BA",mode:"\u0645\u0648\u0688",convert:"\u062A\u0628\u062F\u06CC\u0644 \u06A9\u0631\u06CC\u06BA"},id:{calculator:"Kalkulator",level:"Tingkat kalkulator",basic:"Dasar",extended:"Lanjutan",scientific:"Ilmiah",clear:"Hapus semua",backspace:"Hapus karakter terakhir",equals:"Hitung",percent:"Persen",divide:"Bagi",multiply:"Kali",minus:"Minus",plus:"Tambah",decimal:"Pemisah desimal",open:"Kurung buka",close:"Kurung tutup",square:"Kuadrat",root:"Akar kuadrat",power:"Pangkat",reciprocal:"Kebalikan",absolute:"Nilai mutlak",ten:"Pangkat sepuluh",degrees:"Derajat. Beralih ke radian",radians:"Radian. Beralih ke derajat",syntax:"Periksa ekspresi",division:"Pembagian dengan nol",domain:"Tidak terdefinisi",range:"Angka di luar rentang yang didukung",converter:"Konversi satuan",quantity:"Besaran",length:"Panjang",area:"Luas",volume:"Volume",mass:"Massa",time:"Waktu",temperature:"Suhu",value:"Nilai",from:"Dari",to:"Ke",swap:"Tukar satuan",useResult:"Gunakan di kalkulator",mode:"Mode",convert:"Konversi"},fa:{calculator:"\u0645\u0627\u0634\u06CC\u0646\u200C\u062D\u0633\u0627\u0628",level:"\u0633\u0637\u062D \u0645\u0627\u0634\u06CC\u0646\u200C\u062D\u0633\u0627\u0628",basic:"\u067E\u0627\u06CC\u0647",extended:"\u06AF\u0633\u062A\u0631\u0634\u200C\u06CC\u0627\u0641\u062A\u0647",scientific:"\u0639\u0644\u0645\u06CC",clear:"\u067E\u0627\u06A9\u200C\u06A9\u0631\u062F\u0646 \u0647\u0645\u0647",backspace:"\u062D\u0630\u0641 \u0646\u0648\u06CC\u0633\u0647\u0654 \u0622\u062E\u0631",equals:"\u0645\u062D\u0627\u0633\u0628\u0647",percent:"\u062F\u0631\u0635\u062F",divide:"\u062A\u0642\u0633\u06CC\u0645",multiply:"\u0636\u0631\u0628",minus:"\u062A\u0641\u0631\u06CC\u0642",plus:"\u062C\u0645\u0639",decimal:"\u062C\u062F\u0627\u06A9\u0646\u0646\u062F\u0647\u0654 \u0627\u0639\u0634\u0627\u0631",open:"\u067E\u0631\u0627\u0646\u062A\u0632 \u0628\u0627\u0632",close:"\u067E\u0631\u0627\u0646\u062A\u0632 \u0628\u0633\u062A\u0647",square:"\u0645\u0631\u0628\u0639",root:"\u0631\u06CC\u0634\u0647\u0654 \u062F\u0648\u0645",power:"\u062A\u0648\u0627\u0646",reciprocal:"\u0645\u0639\u06A9\u0648\u0633",absolute:"\u0642\u062F\u0631 \u0645\u0637\u0644\u0642",ten:"\u062A\u0648\u0627\u0646\u0650 \u062F\u0647",degrees:"\u062F\u0631\u062C\u0647. \u062A\u063A\u06CC\u06CC\u0631 \u0628\u0647 \u0631\u0627\u062F\u06CC\u0627\u0646",radians:"\u0631\u0627\u062F\u06CC\u0627\u0646. \u062A\u063A\u06CC\u06CC\u0631 \u0628\u0647 \u062F\u0631\u062C\u0647",syntax:"\u0639\u0628\u0627\u0631\u062A \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F",division:"\u062A\u0642\u0633\u06CC\u0645 \u0628\u0631 \u0635\u0641\u0631",domain:"\u062A\u0639\u0631\u06CC\u0641\u200C\u0646\u0634\u062F\u0647",range:"\u0639\u062F\u062F \u062E\u0627\u0631\u062C \u0627\u0632 \u0645\u062D\u062F\u0648\u062F\u0647\u0654 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC\u200C\u0634\u062F\u0647 \u0627\u0633\u062A",converter:"\u0645\u0628\u062F\u0644 \u0648\u0627\u062D\u062F",quantity:"\u06A9\u0645\u06CC\u062A",length:"\u0637\u0648\u0644",area:"\u0645\u0633\u0627\u062D\u062A",volume:"\u062D\u062C\u0645",mass:"\u062C\u0631\u0645",time:"\u0632\u0645\u0627\u0646",temperature:"\u062F\u0645\u0627",value:"\u0645\u0642\u062F\u0627\u0631",from:"\u0627\u0632",to:"\u0628\u0647",swap:"\u062C\u0627\u0628\u0647\u200C\u062C\u0627\u06CC\u06CC \u0648\u0627\u062D\u062F\u0647\u0627",useResult:"\u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u062F\u0631 \u0645\u0627\u0634\u06CC\u0646\u200C\u062D\u0633\u0627\u0628",mode:"\u062D\u0627\u0644\u062A",convert:"\u062A\u0628\u062F\u06CC\u0644"},ja:{calculator:"\u96FB\u5353",level:"\u96FB\u5353\u30EC\u30D9\u30EB",basic:"\u57FA\u672C",extended:"\u62E1\u5F35",scientific:"\u79D1\u5B66",clear:"\u3059\u3079\u3066\u30AF\u30EA\u30A2",backspace:"\u6700\u5F8C\u306E\u6587\u5B57\u3092\u524A\u9664",equals:"\u8A08\u7B97",percent:"\u30D1\u30FC\u30BB\u30F3\u30C8",divide:"\u5272\u308A\u7B97",multiply:"\u639B\u3051\u7B97",minus:"\u5F15\u304D\u7B97",plus:"\u8DB3\u3057\u7B97",decimal:"\u5C0F\u6570\u70B9",open:"\u5DE6\u62EC\u5F27",close:"\u53F3\u62EC\u5F27",square:"\u4E8C\u4E57",root:"\u5E73\u65B9\u6839",power:"\u7D2F\u4E57",reciprocal:"\u9006\u6570",absolute:"\u7D76\u5BFE\u5024",ten:"10\u306E\u7D2F\u4E57",degrees:"\u5EA6\u6570\u6CD5\u3002\u30E9\u30B8\u30A2\u30F3\u306B\u5207\u308A\u66FF\u3048",radians:"\u30E9\u30B8\u30A2\u30F3\u3002\u5EA6\u6570\u6CD5\u306B\u5207\u308A\u66FF\u3048",syntax:"\u5F0F\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044",division:"\u30BC\u30ED\u9664\u7B97",domain:"\u672A\u5B9A\u7FA9",range:"\u6570\u5024\u304C\u5BFE\u5FDC\u7BC4\u56F2\u5916\u3067\u3059",converter:"\u5358\u4F4D\u63DB\u7B97",quantity:"\u91CF",length:"\u9577\u3055",area:"\u9762\u7A4D",volume:"\u4F53\u7A4D",mass:"\u8CEA\u91CF",time:"\u6642\u9593",temperature:"\u6E29\u5EA6",value:"\u5024",from:"\u5909\u63DB\u5143",to:"\u5909\u63DB\u5148",swap:"\u5358\u4F4D\u3092\u5165\u308C\u66FF\u3048",useResult:"\u96FB\u5353\u3067\u4F7F\u7528",mode:"\u30E2\u30FC\u30C9",convert:"\u5909\u63DB"},te:{calculator:"\u0C15\u0C3E\u0C32\u0C3F\u0C15\u0C4D\u0C2F\u0C41\u0C32\u0C47\u0C1F\u0C30\u0C4D",level:"\u0C15\u0C3E\u0C32\u0C3F\u0C15\u0C4D\u0C2F\u0C41\u0C32\u0C47\u0C1F\u0C30\u0C4D \u0C38\u0C4D\u0C25\u0C3E\u0C2F\u0C3F",basic:"\u0C2A\u0C4D\u0C30\u0C3E\u0C25\u0C2E\u0C3F\u0C15\u0C02",extended:"\u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C30\u0C3F\u0C24\u0C02",scientific:"\u0C36\u0C3E\u0C38\u0C4D\u0C24\u0C4D\u0C30\u0C40\u0C2F\u0C02",clear:"\u0C05\u0C28\u0C4D\u0C28\u0C40 \u0C1A\u0C46\u0C30\u0C3F\u0C2A\u0C47\u0C2F\u0C02\u0C21\u0C3F",backspace:"\u0C1A\u0C3F\u0C35\u0C30\u0C3F \u0C05\u0C15\u0C4D\u0C37\u0C30\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C24\u0C4A\u0C32\u0C17\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",equals:"\u0C32\u0C46\u0C15\u0C4D\u0C15\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",percent:"\u0C36\u0C3E\u0C24\u0C02",divide:"\u0C2D\u0C3E\u0C17\u0C39\u0C3E\u0C30\u0C02",multiply:"\u0C17\u0C41\u0C23\u0C15\u0C3E\u0C30\u0C02",minus:"\u0C24\u0C40\u0C38\u0C3F\u0C35\u0C47\u0C24",plus:"\u0C15\u0C42\u0C21\u0C3F\u0C15",decimal:"\u0C26\u0C36\u0C3E\u0C02\u0C36 \u0C35\u0C3F\u0C2D\u0C3E\u0C1C\u0C15\u0C02",open:"\u0C24\u0C46\u0C30\u0C3F\u0C1A\u0C47 \u0C15\u0C41\u0C02\u0C21\u0C32\u0C40\u0C15\u0C30\u0C23\u0C02",close:"\u0C2E\u0C42\u0C38\u0C47 \u0C15\u0C41\u0C02\u0C21\u0C32\u0C40\u0C15\u0C30\u0C23\u0C02",square:"\u0C35\u0C30\u0C4D\u0C17\u0C02",root:"\u0C35\u0C30\u0C4D\u0C17\u0C2E\u0C42\u0C32\u0C02",power:"\u0C18\u0C3E\u0C24\u0C02",reciprocal:"\u0C35\u0C4D\u0C2F\u0C41\u0C24\u0C4D\u0C15\u0C4D\u0C30\u0C2E\u0C02",absolute:"\u0C38\u0C02\u0C2A\u0C42\u0C30\u0C4D\u0C23 \u0C35\u0C3F\u0C32\u0C41\u0C35",ten:"\u0C2A\u0C26\u0C3F \u0C18\u0C3E\u0C24\u0C02",degrees:"\u0C21\u0C3F\u0C17\u0C4D\u0C30\u0C40\u0C32\u0C41. \u0C30\u0C47\u0C21\u0C3F\u0C2F\u0C28\u0C4D\u0C32\u0C15\u0C41 \u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C02\u0C21\u0C3F",radians:"\u0C30\u0C47\u0C21\u0C3F\u0C2F\u0C28\u0C4D\u0C32\u0C41. \u0C21\u0C3F\u0C17\u0C4D\u0C30\u0C40\u0C32\u0C15\u0C41 \u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C02\u0C21\u0C3F",syntax:"\u0C35\u0C4D\u0C2F\u0C15\u0C4D\u0C24\u0C40\u0C15\u0C30\u0C23\u0C28\u0C41 \u0C24\u0C28\u0C3F\u0C16\u0C40 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",division:"\u0C38\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C24\u0C4B \u0C2D\u0C3E\u0C17\u0C39\u0C3E\u0C30\u0C02",domain:"\u0C28\u0C3F\u0C30\u0C4D\u0C35\u0C1A\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C32\u0C47\u0C26\u0C41",range:"\u0C38\u0C02\u0C16\u0C4D\u0C2F \u0C2E\u0C26\u0C4D\u0C26\u0C24\u0C41 \u0C2A\u0C30\u0C3F\u0C27\u0C3F\u0C15\u0C3F \u0C35\u0C46\u0C32\u0C41\u0C2A\u0C32 \u0C09\u0C02\u0C26\u0C3F",converter:"\u0C2F\u0C42\u0C28\u0C3F\u0C1F\u0C4D \u0C15\u0C28\u0C4D\u0C35\u0C30\u0C4D\u0C1F\u0C30\u0C4D",quantity:"\u0C2A\u0C30\u0C3F\u0C2E\u0C3E\u0C23\u0C02",length:"\u0C2A\u0C4A\u0C21\u0C35\u0C41",area:"\u0C35\u0C48\u0C36\u0C3E\u0C32\u0C4D\u0C2F\u0C02",volume:"\u0C18\u0C28\u0C2A\u0C30\u0C3F\u0C2E\u0C3E\u0C23\u0C02",mass:"\u0C26\u0C4D\u0C30\u0C35\u0C4D\u0C2F\u0C30\u0C3E\u0C36\u0C3F",time:"\u0C38\u0C2E\u0C2F\u0C02",temperature:"\u0C09\u0C37\u0C4D\u0C23\u0C4B\u0C17\u0C4D\u0C30\u0C24",value:"\u0C35\u0C3F\u0C32\u0C41\u0C35",from:"\u0C28\u0C41\u0C02\u0C21\u0C3F",to:"\u0C15\u0C41",swap:"\u0C2F\u0C42\u0C28\u0C3F\u0C1F\u0C4D\u0C32\u0C28\u0C41 \u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C02\u0C21\u0C3F",useResult:"\u0C15\u0C3E\u0C32\u0C3F\u0C15\u0C4D\u0C2F\u0C41\u0C32\u0C47\u0C1F\u0C30\u0C4D\u200C\u0C32\u0C4B \u0C09\u0C2A\u0C2F\u0C4B\u0C17\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",mode:"\u0C2E\u0C4B\u0C21\u0C4D",convert:"\u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C02\u0C21\u0C3F"},tr:{calculator:"Hesap makinesi",level:"Hesap makinesi d\xFCzeyi",basic:"Temel",extended:"Geli\u015Fmi\u015F",scientific:"Bilimsel",clear:"T\xFCm\xFCn\xFC temizle",backspace:"Son karakteri sil",equals:"Hesapla",percent:"Y\xFCzde",divide:"B\xF6l",multiply:"\xC7arp",minus:"Eksi",plus:"Art\u0131",decimal:"Ondal\u0131k ay\u0131r\u0131c\u0131",open:"Parantez a\xE7",close:"Parantez kapa",square:"Kare",root:"Karek\xF6k",power:"\xDCs",reciprocal:"\xC7arpmaya g\xF6re ters",absolute:"Mutlak de\u011Fer",ten:"Onun kuvveti",degrees:"Derece. Radyana ge\xE7",radians:"Radyan. Dereceye ge\xE7",syntax:"\u0130fadeyi kontrol edin",division:"S\u0131f\u0131ra b\xF6lme",domain:"Tan\u0131ms\u0131z",range:"Say\u0131 desteklenen aral\u0131\u011F\u0131n d\u0131\u015F\u0131nda",converter:"Birim d\xF6n\xFC\u015Ft\xFCr\xFCc\xFC",quantity:"B\xFCy\xFCkl\xFCk",length:"Uzunluk",area:"Alan",volume:"Hacim",mass:"K\xFCtle",time:"Zaman",temperature:"S\u0131cakl\u0131k",value:"De\u011Fer",from:"Kaynak",to:"Hedef",swap:"Birimleri de\u011Fi\u015Ftir",useResult:"Hesap makinesinde kullan",mode:"Mod",convert:"D\xF6n\xFC\u015Ft\xFCr"},vi:{calculator:"M\xE1y t\xEDnh",level:"M\u1EE9c \u0111\u1ED9 m\xE1y t\xEDnh",basic:"C\u01A1 b\u1EA3n",extended:"M\u1EDF r\u1ED9ng",scientific:"Khoa h\u1ECDc",clear:"X\xF3a t\u1EA5t c\u1EA3",backspace:"X\xF3a k\xFD t\u1EF1 cu\u1ED1i",equals:"T\xEDnh",percent:"Ph\u1EA7n tr\u0103m",divide:"Chia",multiply:"Nh\xE2n",minus:"Tr\u1EEB",plus:"C\u1ED9ng",decimal:"D\u1EA5u th\u1EADp ph\xE2n",open:"M\u1EDF ngo\u1EB7c",close:"\u0110\xF3ng ngo\u1EB7c",square:"B\xECnh ph\u01B0\u01A1ng",root:"C\u0103n b\u1EADc hai",power:"L\u0169y th\u1EEBa",reciprocal:"Ngh\u1ECBch \u0111\u1EA3o",absolute:"Gi\xE1 tr\u1ECB tuy\u1EC7t \u0111\u1ED1i",ten:"L\u0169y th\u1EEBa c\u1EE7a m\u01B0\u1EDDi",degrees:"\u0110\u1ED9. Chuy\u1EC3n sang radian",radians:"Radian. Chuy\u1EC3n sang \u0111\u1ED9",syntax:"Ki\u1EC3m tra bi\u1EC3u th\u1EE9c",division:"Chia cho kh\xF4ng",domain:"Kh\xF4ng x\xE1c \u0111\u1ECBnh",range:"S\u1ED1 n\u1EB1m ngo\xE0i ph\u1EA1m vi h\u1ED7 tr\u1EE3",converter:"\u0110\u1ED5i \u0111\u01A1n v\u1ECB",quantity:"\u0110\u1EA1i l\u01B0\u1EE3ng",length:"\u0110\u1ED9 d\xE0i",area:"Di\u1EC7n t\xEDch",volume:"Th\u1EC3 t\xEDch",mass:"Kh\u1ED1i l\u01B0\u1EE3ng",time:"Th\u1EDDi gian",temperature:"Nhi\u1EC7t \u0111\u1ED9",value:"Gi\xE1 tr\u1ECB",from:"T\u1EEB",to:"Sang",swap:"Ho\xE1n \u0111\u1ED5i \u0111\u01A1n v\u1ECB",useResult:"D\xF9ng trong m\xE1y t\xEDnh",mode:"Ch\u1EBF \u0111\u1ED9",convert:"Chuy\u1EC3n \u0111\u1ED5i"},ko:{calculator:"\uACC4\uC0B0\uAE30",level:"\uACC4\uC0B0\uAE30 \uC218\uC900",basic:"\uAE30\uBCF8",extended:"\uD655\uC7A5",scientific:"\uACF5\uD559\uC6A9",clear:"\uBAA8\uB450 \uC9C0\uC6B0\uAE30",backspace:"\uB9C8\uC9C0\uB9C9 \uBB38\uC790 \uC0AD\uC81C",equals:"\uACC4\uC0B0",percent:"\uD37C\uC13C\uD2B8",divide:"\uB098\uB204\uAE30",multiply:"\uACF1\uD558\uAE30",minus:"\uBE7C\uAE30",plus:"\uB354\uD558\uAE30",decimal:"\uC18C\uC218 \uAD6C\uBD84 \uAE30\uD638",open:"\uC5EC\uB294 \uAD04\uD638",close:"\uB2EB\uB294 \uAD04\uD638",square:"\uC81C\uACF1",root:"\uC81C\uACF1\uADFC",power:"\uAC70\uB4ED\uC81C\uACF1",reciprocal:"\uC5ED\uC218",absolute:"\uC808\uB313\uAC12",ten:"10\uC758 \uAC70\uB4ED\uC81C\uACF1",degrees:"\uB3C4 \uB2E8\uC704. \uB77C\uB514\uC548\uC73C\uB85C \uC804\uD658",radians:"\uB77C\uB514\uC548. \uB3C4 \uB2E8\uC704\uB85C \uC804\uD658",syntax:"\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694",division:"0\uC73C\uB85C \uB098\uB204\uAE30",domain:"\uC815\uC758\uB418\uC9C0 \uC54A\uC74C",range:"\uC9C0\uC6D0 \uBC94\uC704\uB97C \uBC97\uC5B4\uB09C \uC22B\uC790",converter:"\uB2E8\uC704 \uBCC0\uD658\uAE30",quantity:"\uC218\uB7C9",length:"\uAE38\uC774",area:"\uB113\uC774",volume:"\uBD80\uD53C",mass:"\uC9C8\uB7C9",time:"\uC2DC\uAC04",temperature:"\uC628\uB3C4",value:"\uAC12",from:"\uBCC0\uD658 \uC804",to:"\uBCC0\uD658 \uD6C4",swap:"\uB2E8\uC704 \uBC14\uAFB8\uAE30",useResult:"\uACC4\uC0B0\uAE30\uC5D0\uC11C \uC0AC\uC6A9",mode:"\uBAA8\uB4DC",convert:"\uBCC0\uD658"},bg:{calculator:"\u041A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",level:"\u041D\u0438\u0432\u043E \u043D\u0430 \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440\u0430",basic:"\u041E\u0441\u043D\u043E\u0432\u0435\u043D",extended:"\u0420\u0430\u0437\u0448\u0438\u0440\u0435\u043D",scientific:"\u041D\u0430\u0443\u0447\u0435\u043D",clear:"\u0418\u0437\u0447\u0438\u0441\u0442\u0438 \u0432\u0441\u0438\u0447\u043A\u043E",backspace:"\u0418\u0437\u0442\u0440\u0438\u0439 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u044F \u0437\u043D\u0430\u043A",equals:"\u0418\u0437\u0447\u0438\u0441\u043B\u0438",percent:"\u041F\u0440\u043E\u0446\u0435\u043D\u0442",divide:"\u0414\u0435\u043B\u0435\u043D\u0438\u0435",multiply:"\u0423\u043C\u043D\u043E\u0436\u0435\u043D\u0438\u0435",minus:"\u041C\u0438\u043D\u0443\u0441",plus:"\u041F\u043B\u044E\u0441",decimal:"\u0414\u0435\u0441\u0435\u0442\u0438\u0447\u0435\u043D \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B",open:"\u041E\u0442\u0432\u0430\u0440\u044F\u0449\u0430 \u0441\u043A\u043E\u0431\u0430",close:"\u0417\u0430\u0442\u0432\u0430\u0440\u044F\u0449\u0430 \u0441\u043A\u043E\u0431\u0430",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u0435\u043D \u043A\u043E\u0440\u0435\u043D",power:"\u0421\u0442\u0435\u043F\u0435\u043D",reciprocal:"\u0420\u0435\u0446\u0438\u043F\u0440\u043E\u0447\u043D\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442",absolute:"\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442",ten:"\u0421\u0442\u0435\u043F\u0435\u043D \u043D\u0430 \u0434\u0435\u0441\u0435\u0442",degrees:"\u0413\u0440\u0430\u0434\u0443\u0441\u0438. \u041F\u0440\u0435\u0432\u043A\u043B\u044E\u0447\u0438 \u043A\u044A\u043C \u0440\u0430\u0434\u0438\u0430\u043D\u0438",radians:"\u0420\u0430\u0434\u0438\u0430\u043D\u0438. \u041F\u0440\u0435\u0432\u043A\u043B\u044E\u0447\u0438 \u043A\u044A\u043C \u0433\u0440\u0430\u0434\u0443\u0441\u0438",syntax:"\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u0442\u0435 \u0438\u0437\u0440\u0430\u0437\u0430",division:"\u0414\u0435\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 \u043D\u0443\u043B\u0430",domain:"\u041D\u0435\u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043E",range:"\u0427\u0438\u0441\u043B\u043E \u0438\u0437\u0432\u044A\u043D \u043F\u043E\u0434\u0434\u044A\u0440\u0436\u0430\u043D\u0438\u044F \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",converter:"\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0432\u0430\u0442\u0435\u043B \u043D\u0430 \u0435\u0434\u0438\u043D\u0438\u0446\u0438",quantity:"\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u044A\u043B\u0436\u0438\u043D\u0430",area:"\u041F\u043B\u043E\u0449",volume:"\u041E\u0431\u0435\u043C",mass:"\u041C\u0430\u0441\u0430",time:"\u0412\u0440\u0435\u043C\u0435",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0421\u0442\u043E\u0439\u043D\u043E\u0441\u0442",from:"\u041E\u0442",to:"\u041A\u044A\u043C",swap:"\u0420\u0430\u0437\u043C\u0435\u043D\u0438 \u0435\u0434\u0438\u043D\u0438\u0446\u0438\u0442\u0435",useResult:"\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u0432 \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440\u0430",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0432\u0430\u0439"},hr:{calculator:"Kalkulator",level:"Razina kalkulatora",basic:"Osnovno",extended:"Pro\u0161ireno",scientific:"Znanstveno",clear:"Obri\u0161i sve",backspace:"Izbri\u0161i posljednji znak",equals:"Izra\u010Dunaj",percent:"Postotak",divide:"Dijeljenje",multiply:"Mno\u017Eenje",minus:"Minus",plus:"Plus",decimal:"Decimalni razdjelnik",open:"Otvori zagradu",close:"Zatvori zagradu",square:"Kvadrat",root:"Kvadratni korijen",power:"Potencija",reciprocal:"Recipro\u010Dna vrijednost",absolute:"Apsolutna vrijednost",ten:"Potencija broja deset",degrees:"Stupnjevi. Prebaci na radijane",radians:"Radijani. Prebaci na stupnjeve",syntax:"Provjeri izraz",division:"Dijeljenje nulom",domain:"Nedefinirano",range:"Broj izvan podr\u017Eanog raspona",converter:"Pretvara\u010D jedinica",quantity:"Veli\u010Dina",length:"Duljina",area:"Povr\u0161ina",volume:"Volumen",mass:"Masa",time:"Vrijeme",temperature:"Temperatura",value:"Vrijednost",from:"Od",to:"U",swap:"Zamijeni jedinice",useResult:"Upotrijebi u kalkulatoru",mode:"Na\u010Din rada",convert:"Pretvori"},cs:{calculator:"Kalkula\u010Dka",level:"\xDArove\u0148 kalkula\u010Dky",basic:"Z\xE1kladn\xED",extended:"Roz\u0161\xED\u0159en\xE1",scientific:"V\u011Bdeck\xE1",clear:"Vymazat v\u0161e",backspace:"Smazat posledn\xED znak",equals:"Vypo\u010D\xEDtat",percent:"Procento",divide:"D\u011Blen\xED",multiply:"N\xE1soben\xED",minus:"M\xEDnus",plus:"Plus",decimal:"Desetinn\xFD odd\u011Blova\u010D",open:"Otev\u0159\xEDt z\xE1vorku",close:"Zav\u0159\xEDt z\xE1vorku",square:"Druh\xE1 mocnina",root:"Druh\xE1 odmocnina",power:"Mocnina",reciprocal:"P\u0159evr\xE1cen\xE1 hodnota",absolute:"Absolutn\xED hodnota",ten:"Mocnina deseti",degrees:"Stupn\u011B. P\u0159epnout na radi\xE1ny",radians:"Radi\xE1ny. P\u0159epnout na stupn\u011B",syntax:"Zkontrolujte v\xFDraz",division:"D\u011Blen\xED nulou",domain:"Nedefinov\xE1no",range:"\u010C\xEDslo mimo podporovan\xFD rozsah",converter:"P\u0159evodn\xEDk jednotek",quantity:"Veli\u010Dina",length:"D\xE9lka",area:"Plocha",volume:"Objem",mass:"Hmotnost",time:"\u010Cas",temperature:"Teplota",value:"Hodnota",from:"Z",to:"Na",swap:"Prohodit jednotky",useResult:"Pou\u017E\xEDt v kalkula\u010Dce",mode:"Re\u017Eim",convert:"P\u0159ev\xE9st"},da:{calculator:"Lommeregner",level:"Lommeregnerniveau",basic:"Grundl\xE6ggende",extended:"Udvidet",scientific:"Videnskabelig",clear:"Ryd alt",backspace:"Slet sidste tegn",equals:"Beregn",percent:"Procent",divide:"Divider",multiply:"Multiplicer",minus:"Minus",plus:"Plus",decimal:"Decimalseparator",open:"\xC5bn parentes",close:"Luk parentes",square:"Kvadrat",root:"Kvadratrod",power:"Potens",reciprocal:"Reciprok v\xE6rdi",absolute:"Absolut v\xE6rdi",ten:"Tierpotens",degrees:"Grader. Skift til radianer",radians:"Radianer. Skift til grader",syntax:"Kontroll\xE9r udtrykket",division:"Division med nul",domain:"Udefineret",range:"Tal uden for det underst\xF8ttede interval",converter:"Enhedsomregner",quantity:"St\xF8rrelse",length:"L\xE6ngde",area:"Areal",volume:"Rumfang",mass:"Masse",time:"Tid",temperature:"Temperatur",value:"V\xE6rdi",from:"Fra",to:"Til",swap:"Byt enheder",useResult:"Brug i lommeregner",mode:"Tilstand",convert:"Omregn"},nl:{calculator:"Rekenmachine",level:"Niveau rekenmachine",basic:"Basis",extended:"Uitgebreid",scientific:"Wetenschappelijk",clear:"Alles wissen",backspace:"Laatste teken verwijderen",equals:"Berekenen",percent:"Procent",divide:"Delen",multiply:"Vermenigvuldigen",minus:"Min",plus:"Plus",decimal:"Decimaalteken",open:"Haakje openen",close:"Haakje sluiten",square:"Kwadraat",root:"Vierkantswortel",power:"Macht",reciprocal:"Omgekeerde",absolute:"Absolute waarde",ten:"Macht van tien",degrees:"Graden. Schakel naar radialen",radians:"Radialen. Schakel naar graden",syntax:"Controleer de uitdrukking",division:"Delen door nul",domain:"Ongedefinieerd",range:"Getal buiten het ondersteunde bereik",converter:"Eenheden omrekenen",quantity:"Grootheid",length:"Lengte",area:"Oppervlakte",volume:"Inhoud",mass:"Massa",time:"Tijd",temperature:"Temperatuur",value:"Waarde",from:"Van",to:"Naar",swap:"Eenheden wisselen",useResult:"Gebruiken in rekenmachine",mode:"Modus",convert:"Omrekenen"},et:{calculator:"Kalkulaator",level:"Kalkulaatori tase",basic:"P\xF5hiline",extended:"Laiendatud",scientific:"Teaduslik",clear:"T\xFChjenda k\xF5ik",backspace:"Kustuta viimane m\xE4rk",equals:"Arvuta",percent:"Protsent",divide:"Jaga",multiply:"Korruta",minus:"Miinus",plus:"Pluss",decimal:"K\xFCmnendm\xE4rk",open:"Ava sulg",close:"Sulge sulg",square:"Ruut",root:"Ruutjuur",power:"Aste",reciprocal:"P\xF6\xF6rdv\xE4\xE4rtus",absolute:"Absoluutv\xE4\xE4rtus",ten:"K\xFCmne aste",degrees:"Kraadid. L\xFClita radiaanidele",radians:"Radiaanid. L\xFClita kraadidele",syntax:"Kontrolli avaldist",division:"Nulliga jagamine",domain:"M\xE4\xE4ramata",range:"Arv v\xE4ljaspool toetatud vahemikku",converter:"\xDChikute teisendaja",quantity:"Suurus",length:"Pikkus",area:"Pindala",volume:"Ruumala",mass:"Mass",time:"Aeg",temperature:"Temperatuur",value:"V\xE4\xE4rtus",from:"L\xE4hte\xFChik",to:"Siht\xFChik",swap:"Vaheta \xFChikud",useResult:"Kasuta kalkulaatoris",mode:"Re\u017Eiim",convert:"Teisenda"},fi:{calculator:"Laskin",level:"Laskimen taso",basic:"Perus",extended:"Laajennettu",scientific:"Tieteellinen",clear:"Tyhjenn\xE4 kaikki",backspace:"Poista viimeinen merkki",equals:"Laske",percent:"Prosentti",divide:"Jaa",multiply:"Kerro",minus:"Miinus",plus:"Plus",decimal:"Desimaalierotin",open:"Avaa sulku",close:"Sulje sulku",square:"Neli\xF6",root:"Neli\xF6juuri",power:"Potenssi",reciprocal:"K\xE4\xE4nteisluku",absolute:"Itseisarvo",ten:"Kymmenen potenssi",degrees:"Asteet. Vaihda radiaaneihin",radians:"Radiaanit. Vaihda asteisiin",syntax:"Tarkista lauseke",division:"Nollalla jakaminen",domain:"M\xE4\xE4rittelem\xE4t\xF6n",range:"Luku tuetun alueen ulkopuolella",converter:"Yksikk\xF6muunnin",quantity:"Suure",length:"Pituus",area:"Pinta-ala",volume:"Tilavuus",mass:"Massa",time:"Aika",temperature:"L\xE4mp\xF6tila",value:"Arvo",from:"Mist\xE4",to:"Mihin",swap:"Vaihda yksik\xF6t",useResult:"K\xE4yt\xE4 laskimessa",mode:"Tila",convert:"Muunna"},el:{calculator:"\u0391\u03C1\u03B9\u03B8\u03BC\u03BF\u03BC\u03B7\u03C7\u03B1\u03BD\u03AE",level:"\u0395\u03C0\u03AF\u03C0\u03B5\u03B4\u03BF \u03B1\u03C1\u03B9\u03B8\u03BC\u03BF\u03BC\u03B7\u03C7\u03B1\u03BD\u03AE\u03C2",basic:"\u0392\u03B1\u03C3\u03B9\u03BA\u03CC",extended:"\u0395\u03BA\u03C4\u03B5\u03C4\u03B1\u03BC\u03AD\u03BD\u03BF",scientific:"\u0395\u03C0\u03B9\u03C3\u03C4\u03B7\u03BC\u03BF\u03BD\u03B9\u03BA\u03CC",clear:"\u0395\u03BA\u03BA\u03B1\u03B8\u03AC\u03C1\u03B9\u03C3\u03B7 \u03CC\u03BB\u03C9\u03BD",backspace:"\u0394\u03B9\u03B1\u03B3\u03C1\u03B1\u03C6\u03AE \u03C4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03BF\u03C5 \u03C7\u03B1\u03C1\u03B1\u03BA\u03C4\u03AE\u03C1\u03B1",equals:"\u03A5\u03C0\u03BF\u03BB\u03BF\u03B3\u03B9\u03C3\u03BC\u03CC\u03C2",percent:"\u03A0\u03BF\u03C3\u03BF\u03C3\u03C4\u03CC",divide:"\u0394\u03B9\u03B1\u03AF\u03C1\u03B5\u03C3\u03B7",multiply:"\u03A0\u03BF\u03BB\u03BB\u03B1\u03C0\u03BB\u03B1\u03C3\u03B9\u03B1\u03C3\u03BC\u03CC\u03C2",minus:"\u039C\u03B5\u03AF\u03BF\u03BD",plus:"\u03A3\u03C5\u03BD",decimal:"\u0394\u03B5\u03BA\u03B1\u03B4\u03B9\u03BA\u03CC\u03C2 \u03B4\u03B9\u03B1\u03C7\u03C9\u03C1\u03B9\u03C3\u03C4\u03AE\u03C2",open:"\u0386\u03BD\u03BF\u03B9\u03B3\u03BC\u03B1 \u03C0\u03B1\u03C1\u03AD\u03BD\u03B8\u03B5\u03C3\u03B7\u03C2",close:"\u039A\u03BB\u03B5\u03AF\u03C3\u03B9\u03BC\u03BF \u03C0\u03B1\u03C1\u03AD\u03BD\u03B8\u03B5\u03C3\u03B7\u03C2",square:"\u03A4\u03B5\u03C4\u03C1\u03AC\u03B3\u03C9\u03BD\u03BF",root:"\u03A4\u03B5\u03C4\u03C1\u03B1\u03B3\u03C9\u03BD\u03B9\u03BA\u03AE \u03C1\u03AF\u03B6\u03B1",power:"\u0394\u03CD\u03BD\u03B1\u03BC\u03B7",reciprocal:"\u0391\u03BD\u03C4\u03AF\u03C3\u03C4\u03C1\u03BF\u03C6\u03BF\u03C2",absolute:"\u0391\u03C0\u03CC\u03BB\u03C5\u03C4\u03B7 \u03C4\u03B9\u03BC\u03AE",ten:"\u0394\u03CD\u03BD\u03B1\u03BC\u03B7 \u03C4\u03BF\u03C5 \u03B4\u03AD\u03BA\u03B1",degrees:"\u039C\u03BF\u03AF\u03C1\u03B5\u03C2. \u0395\u03BD\u03B1\u03BB\u03BB\u03B1\u03B3\u03AE \u03C3\u03B5 \u03B1\u03BA\u03C4\u03AF\u03BD\u03B9\u03B1",radians:"\u0391\u03BA\u03C4\u03AF\u03BD\u03B9\u03B1. \u0395\u03BD\u03B1\u03BB\u03BB\u03B1\u03B3\u03AE \u03C3\u03B5 \u03BC\u03BF\u03AF\u03C1\u03B5\u03C2",syntax:"\u0388\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2 \u03AD\u03BA\u03C6\u03C1\u03B1\u03C3\u03B7\u03C2",division:"\u0394\u03B9\u03B1\u03AF\u03C1\u03B5\u03C3\u03B7 \u03BC\u03B5 \u03C4\u03BF \u03BC\u03B7\u03B4\u03AD\u03BD",domain:"\u039C\u03B7 \u03BF\u03C1\u03B9\u03C3\u03BC\u03AD\u03BD\u03BF",range:"\u0391\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2 \u03B5\u03BA\u03C4\u03CC\u03C2 \u03C5\u03C0\u03BF\u03C3\u03C4\u03B7\u03C1\u03B9\u03B6\u03CC\u03BC\u03B5\u03BD\u03BF\u03C5 \u03B5\u03CD\u03C1\u03BF\u03C5\u03C2",converter:"\u039C\u03B5\u03C4\u03B1\u03C4\u03C1\u03BF\u03C0\u03AD\u03B1\u03C2 \u03BC\u03BF\u03BD\u03AC\u03B4\u03C9\u03BD",quantity:"\u039C\u03AD\u03B3\u03B5\u03B8\u03BF\u03C2",length:"\u039C\u03AE\u03BA\u03BF\u03C2",area:"\u0395\u03BC\u03B2\u03B1\u03B4\u03CC\u03BD",volume:"\u038C\u03B3\u03BA\u03BF\u03C2",mass:"\u039C\u03AC\u03B6\u03B1",time:"\u03A7\u03C1\u03CC\u03BD\u03BF\u03C2",temperature:"\u0398\u03B5\u03C1\u03BC\u03BF\u03BA\u03C1\u03B1\u03C3\u03AF\u03B1",value:"\u03A4\u03B9\u03BC\u03AE",from:"\u0391\u03C0\u03CC",to:"\u03A3\u03B5",swap:"\u0395\u03BD\u03B1\u03BB\u03BB\u03B1\u03B3\u03AE \u03BC\u03BF\u03BD\u03AC\u03B4\u03C9\u03BD",useResult:"\u03A7\u03C1\u03AE\u03C3\u03B7 \u03C3\u03C4\u03B7\u03BD \u03B1\u03C1\u03B9\u03B8\u03BC\u03BF\u03BC\u03B7\u03C7\u03B1\u03BD\u03AE",mode:"\u039B\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1",convert:"\u039C\u03B5\u03C4\u03B1\u03C4\u03C1\u03BF\u03C0\u03AE"},hu:{calculator:"Sz\xE1mol\xF3g\xE9p",level:"Sz\xE1mol\xF3g\xE9p szintje",basic:"Alap",extended:"B\u0151v\xEDtett",scientific:"Tudom\xE1nyos",clear:"\xD6sszes t\xF6rl\xE9se",backspace:"Utols\xF3 karakter t\xF6rl\xE9se",equals:"Sz\xE1m\xEDt\xE1s",percent:"Sz\xE1zal\xE9k",divide:"Oszt\xE1s",multiply:"Szorz\xE1s",minus:"M\xEDnusz",plus:"Plusz",decimal:"Tizedeselv\xE1laszt\xF3",open:"Nyit\xF3 z\xE1r\xF3jel",close:"Z\xE1r\xF3 z\xE1r\xF3jel",square:"N\xE9gyzet",root:"N\xE9gyzetgy\xF6k",power:"Hatv\xE1ny",reciprocal:"Reciprok",absolute:"Abszol\xFAt \xE9rt\xE9k",ten:"T\xEDzhatv\xE1ny",degrees:"Fok. V\xE1lt\xE1s radi\xE1nra",radians:"Radi\xE1n. V\xE1lt\xE1s fokra",syntax:"Ellen\u0151rizze a kifejez\xE9st",division:"Null\xE1val oszt\xE1s",domain:"Nincs \xE9rtelmezve",range:"A sz\xE1m a t\xE1mogatott tartom\xE1nyon k\xEDv\xFCl esik",converter:"M\xE9rt\xE9kegys\xE9g-\xE1tv\xE1lt\xF3",quantity:"Mennyis\xE9g",length:"Hossz",area:"Ter\xFClet",volume:"T\xE9rfogat",mass:"T\xF6meg",time:"Id\u0151",temperature:"H\u0151m\xE9rs\xE9klet",value:"\xC9rt\xE9k",from:"Ebb\u0151l",to:"Ebbe",swap:"M\xE9rt\xE9kegys\xE9gek felcser\xE9l\xE9se",useResult:"Haszn\xE1lat a sz\xE1mol\xF3g\xE9pben",mode:"M\xF3d",convert:"\xC1tv\xE1lt\xE1s"},ga:{calculator:"\xC1ireamh\xE1n",level:"Leibh\xE9al an \xE1ireamh\xE1in",basic:"Bun\xFAsach",extended:"Breisithe",scientific:"Eola\xEDoch",clear:"Glan uile",backspace:"Scrios an carachtar deireanach",equals:"R\xEDomh",percent:"C\xE9atad\xE1n",divide:"Roinn",multiply:"Iolraigh",minus:"L\xFAide",plus:"M\xF3ide",decimal:"Deighilteoir deach\xFAlach",open:"L\xFAib\xEDn oscailte",close:"L\xFAib\xEDn d\xFAnta",square:"Cearn\xF3g",root:"Fr\xE9amh chearnach",power:"Cumhacht",reciprocal:"C\xF3mhalartach",absolute:"Luach absal\xF3ideach",ten:"Cumhacht deich",degrees:"C\xE9imeanna. Athraigh go raidian",radians:"Raidiain. Athraigh go c\xE9imeanna",syntax:"Seice\xE1il an slonn",division:"Roinnt ar nialas",domain:"Neamhshainithe",range:"Uimhir lasmuigh den raon tacaithe",converter:"Tiontaire aonad",quantity:"Cainn\xEDocht",length:"Fad",area:"Achar",volume:"Toirt",mass:"Mais",time:"Am",temperature:"Teocht",value:"Luach",from:"\xD3",to:"Go",swap:"Malartaigh aonaid",useResult:"\xDAs\xE1id san \xE1ireamh\xE1n",mode:"M\xF3d",convert:"Tiontaigh"},lv:{calculator:"Kalkulators",level:"Kalkulatora l\u012Bmenis",basic:"Pamata",extended:"Papla\u0161in\u0101ts",scientific:"Zin\u0101tniskais",clear:"Not\u012Br\u012Bt visu",backspace:"Dz\u0113st p\u0113d\u0113jo rakstz\u012Bmi",equals:"Apr\u0113\u0137in\u0101t",percent:"Procenti",divide:"Dal\u012Bt",multiply:"Reizin\u0101t",minus:"M\u012Bnus",plus:"Plus",decimal:"Decim\u0101latdal\u012Bt\u0101js",open:"Atvero\u0161\u0101 iekava",close:"Aizvero\u0161\u0101 iekava",square:"Kvadr\u0101ts",root:"Kvadr\u0101tsakne",power:"Pak\u0101pe",reciprocal:"Apgrieztais skaitlis",absolute:"Absol\u016Bt\u0101 v\u0113rt\u012Bba",ten:"Desmitnieka pak\u0101pe",degrees:"Gr\u0101di. P\u0101rsl\u0113gt uz radi\u0101niem",radians:"Radi\u0101ni. P\u0101rsl\u0113gt uz gr\u0101diem",syntax:"P\u0101rbaud\u012Bt izteiksmi",division:"Dal\u012B\u0161ana ar nulli",domain:"Nedefin\u0113ts",range:"Skaitlis \u0101rpus atbalst\u012Bt\u0101 diapazona",converter:"M\u0113rvien\u012Bbu p\u0101rveidot\u0101js",quantity:"Lielums",length:"Garums",area:"Laukums",volume:"Tilpums",mass:"Masa",time:"Laiks",temperature:"Temperat\u016Bra",value:"V\u0113rt\u012Bba",from:"No",to:"Uz",swap:"Main\u012Bt m\u0113rvien\u012Bbas",useResult:"Izmantot kalkulator\u0101",mode:"Re\u017E\u012Bms",convert:"P\u0101rveidot"},lt:{calculator:"Skai\u010Diuotuvas",level:"Skai\u010Diuotuvo lygis",basic:"Pagrindinis",extended:"I\u0161pl\u0117stinis",scientific:"Mokslinis",clear:"I\u0161valyti visk\u0105",backspace:"I\u0161trinti paskutin\u012F simbol\u012F",equals:"Skai\u010Diuoti",percent:"Procentai",divide:"Dalyti",multiply:"Dauginti",minus:"Minusas",plus:"Pliusas",decimal:"De\u0161imtainis skirtukas",open:"Atidaryti skliaust\u0105",close:"U\u017Edaryti skliaust\u0105",square:"Kvadratas",root:"Kvadratin\u0117 \u0161aknis",power:"Laipsnis",reciprocal:"Atvirk\u0161tinis skai\u010Dius",absolute:"Absoliu\u010Dioji vert\u0117",ten:"De\u0161imties laipsnis",degrees:"Laipsniai. Perjungti \u012F radianus",radians:"Radianai. Perjungti \u012F laipsnius",syntax:"Patikrinti rei\u0161kin\u012F",division:"Dalyba i\u0161 nulio",domain:"Neapibr\u0117\u017Eta",range:"Skai\u010Dius u\u017E palaikomo intervalo rib\u0173",converter:"Vienet\u0173 keitiklis",quantity:"Dydis",length:"Ilgis",area:"Plotas",volume:"T\u016Bris",mass:"Mas\u0117",time:"Laikas",temperature:"Temperat\u016Bra",value:"Reik\u0161m\u0117",from:"Nuo",to:"Iki",swap:"Sukeisti vienetus",useResult:"Naudoti skai\u010Diuotuve",mode:"Re\u017Eimas",convert:"Konvertuoti"},mt:{calculator:"Kalkulatur",level:"Livell tal-kalkulatur",basic:"Ba\u017Ciku",extended:"Esti\u017C",scientific:"Xjentifiku",clear:"\u0126assar kollox",backspace:"\u0126assar l-a\u0127\u0127ar karattru",equals:"Ikkalkula",percent:"Per\u010Bentwal",divide:"Aqsam",multiply:"Immoltiplika",minus:"Naqqas",plus:"\u017Bid",decimal:"Separatur de\u010Bimali",open:"Paren\xADte\u017Ci miftu\u0127a",close:"Paren\xADte\u017Ci mag\u0127luqa",square:"Kwadru",root:"G\u0127erq kwadrat",power:"Qawwa",reciprocal:"Re\u010Biproku",absolute:"Valur assolut",ten:"Qawwa ta\u2019 g\u0127axra",degrees:"Gradi. Aqleb g\u0127al radjani",radians:"Radjani. Aqleb g\u0127al gradi",syntax:"I\u010B\u010Bekkja l-espressjoni",division:"Divi\u017Cjoni b\u2019\u017Cero",domain:"Mhux definit",range:"Numru barra l-medda appo\u0121\u0121ata",converter:"Konvertitur tal-unitajiet",quantity:"Kwantit\xE0",length:"Tul",area:"Erja",volume:"Volum",mass:"Massa",time:"\u0126in",temperature:"Temperatura",value:"Valur",from:"Minn",to:"G\u0127al",swap:"Skambja l-unitajiet",useResult:"U\u017Ca fil-kalkulatur",mode:"Modalit\xE0",convert:"Ikkonverti"},ro:{calculator:"Calculator",level:"Nivelul calculatorului",basic:"De baz\u0103",extended:"Extins",scientific:"\u0218tiin\u021Bific",clear:"\u0218terge tot",backspace:"\u0218terge ultimul caracter",equals:"Calculeaz\u0103",percent:"Procent",divide:"\xCEmparte",multiply:"\xCEnmul\u021Be\u0219te",minus:"Minus",plus:"Plus",decimal:"Separator zecimal",open:"Parantez\u0103 deschis\u0103",close:"Parantez\u0103 \xEEnchis\u0103",square:"P\u0103trat",root:"R\u0103d\u0103cin\u0103 p\u0103trat\u0103",power:"Putere",reciprocal:"Reciproc",absolute:"Valoare absolut\u0103",ten:"Puterea lui zece",degrees:"Grade. Comut\u0103 la radiani",radians:"Radiani. Comut\u0103 la grade",syntax:"Verific\u0103 expresia",division:"\xCEmp\u0103r\u021Bire la zero",domain:"Nedefinit",range:"Num\u0103r \xEEn afara intervalului acceptat",converter:"Convertor de unit\u0103\u021Bi",quantity:"Cantitate",length:"Lungime",area:"Arie",volume:"Volum",mass:"Mas\u0103",time:"Timp",temperature:"Temperatur\u0103",value:"Valoare",from:"De la",to:"La",swap:"Schimb\u0103 unit\u0103\u021Bile",useResult:"Folose\u0219te \xEEn calculator",mode:"Mod",convert:"Converte\u0219te"},sk:{calculator:"Kalkula\u010Dka",level:"\xDArove\u0148 kalkula\u010Dky",basic:"Z\xE1kladn\xE1",extended:"Roz\u0161\xEDren\xE1",scientific:"Vedeck\xE1",clear:"Vymaza\u0165 v\u0161etko",backspace:"Odstr\xE1ni\u0165 posledn\xFD znak",equals:"Vypo\u010D\xEDta\u0165",percent:"Percento",divide:"Deli\u0165",multiply:"N\xE1sobi\u0165",minus:"M\xEDnus",plus:"Plus",decimal:"Desatinn\xFD odde\u013Eova\u010D",open:"Otvori\u0165 z\xE1tvorku",close:"Zatvori\u0165 z\xE1tvorku",square:"Druh\xE1 mocnina",root:"Druh\xE1 odmocnina",power:"Mocnina",reciprocal:"Prevr\xE1ten\xE1 hodnota",absolute:"Absol\xFAtna hodnota",ten:"Mocnina desiatich",degrees:"Stupne. Prepn\xFA\u0165 na radi\xE1ny",radians:"Radi\xE1ny. Prepn\xFA\u0165 na stupne",syntax:"Skontrolova\u0165 v\xFDraz",division:"Delenie nulou",domain:"Nedefinovan\xE9",range:"\u010C\xEDslo mimo podporovan\xE9ho rozsahu",converter:"Prevodn\xEDk jednotiek",quantity:"Veli\u010Dina",length:"D\u013A\u017Eka",area:"Plocha",volume:"Objem",mass:"Hmotnos\u0165",time:"\u010Cas",temperature:"Teplota",value:"Hodnota",from:"Z",to:"Do",swap:"Vymeni\u0165 jednotky",useResult:"Pou\u017Ei\u0165 v kalkula\u010Dke",mode:"Re\u017Eim",convert:"Previes\u0165"},sl:{calculator:"Kalkulator",level:"Raven kalkulatorja",basic:"Osnovni",extended:"Raz\u0161irjeni",scientific:"Znanstveni",clear:"Po\u010Disti vse",backspace:"Izbri\u0161i zadnji znak",equals:"Izra\u010Dunaj",percent:"Odstotek",divide:"Deli",multiply:"Mno\u017Ei",minus:"Minus",plus:"Plus",decimal:"Decimalno lo\u010Dilo",open:"Odpri oklepaj",close:"Zapri oklepaj",square:"Kvadrat",root:"Kvadratni koren",power:"Potenca",reciprocal:"Recipro\u010Dna vrednost",absolute:"Absolutna vrednost",ten:"Potenca \u0161tevila deset",degrees:"Stopinje. Preklopi na radiane",radians:"Radiani. Preklopi na stopinje",syntax:"Preveri izraz",division:"Deljenje z ni\u010D",domain:"Nedolo\u010Deno",range:"\u0160tevilo zunaj podprtega obsega",converter:"Pretvornik enot",quantity:"Koli\u010Dina",length:"Dol\u017Eina",area:"Povr\u0161ina",volume:"Prostornina",mass:"Masa",time:"\u010Cas",temperature:"Temperatura",value:"Vrednost",from:"Od",to:"Do",swap:"Zamenjaj enote",useResult:"Uporabi v kalkulatorju",mode:"Na\u010Din",convert:"Pretvori"},sv:{calculator:"Kalkylator",level:"Kalkylatorniv\xE5",basic:"Grundl\xE4ggande",extended:"Ut\xF6kad",scientific:"Vetenskaplig",clear:"Rensa allt",backspace:"Ta bort sista tecknet",equals:"Ber\xE4kna",percent:"Procent",divide:"Dividera",multiply:"Multiplicera",minus:"Minus",plus:"Plus",decimal:"Decimaltecken",open:"\xD6ppna parentes",close:"St\xE4ng parentes",square:"Kvadrat",root:"Kvadratrot",power:"Potens",reciprocal:"Reciprok",absolute:"Absolutbelopp",ten:"Tiopotens",degrees:"Grader. Byt till radianer",radians:"Radianer. Byt till grader",syntax:"Kontrollera uttrycket",division:"Division med noll",domain:"Odefinierat",range:"Talet ligger utanf\xF6r intervallet som st\xF6ds",converter:"Enhetsomvandlare",quantity:"Storhet",length:"L\xE4ngd",area:"Area",volume:"Volym",mass:"Massa",time:"Tid",temperature:"Temperatur",value:"V\xE4rde",from:"Fr\xE5n",to:"Till",swap:"Byt enheter",useResult:"Anv\xE4nd i kalkylatorn",mode:"L\xE4ge",convert:"Omvandla"},nb:{calculator:"Kalkulator",level:"Kalkulatorniv\xE5",basic:"Grunnleggende",extended:"Utvidet",scientific:"Vitenskapelig",clear:"T\xF8m alt",backspace:"Slett siste tegn",equals:"Regn ut",percent:"Prosent",divide:"Del",multiply:"Multipliser",minus:"Minus",plus:"Pluss",decimal:"Desimalskilletegn",open:"\xC5pne parentes",close:"Lukk parentes",square:"Kvadrat",root:"Kvadratrot",power:"Potens",reciprocal:"Resiprok",absolute:"Absoluttverdi",ten:"Tierpotens",degrees:"Grader. Bytt til radianer",radians:"Radianer. Bytt til grader",syntax:"Kontroller uttrykket",division:"Divisjon med null",domain:"Udefinert",range:"Tall utenfor omr\xE5det som st\xF8ttes",converter:"Enhetskonverterer",quantity:"St\xF8rrelse",length:"Lengde",area:"Areal",volume:"Volum",mass:"Masse",time:"Tid",temperature:"Temperatur",value:"Verdi",from:"Fra",to:"Til",swap:"Bytt enheter",useResult:"Bruk i kalkulator",mode:"Modus",convert:"Konverter"},nn:{calculator:"Kalkulator",level:"Kalkulatorniv\xE5",basic:"Grunnleggjande",extended:"Utvida",scientific:"Vitskapleg",clear:"T\xF8m alt",backspace:"Slett siste teikn",equals:"Rekn ut",percent:"Prosent",divide:"Del",multiply:"Multipliser",minus:"Minus",plus:"Pluss",decimal:"Desimalskiljeteikn",open:"Opne parentes",close:"Lukk parentes",square:"Kvadrat",root:"Kvadratrot",power:"Potens",reciprocal:"Resiprok",absolute:"Absoluttverdi",ten:"Tierpotens",degrees:"Gradar. Byt til radianar",radians:"Radianar. Byt til gradar",syntax:"Kontroller uttrykket",division:"Divisjon med null",domain:"Udefinert",range:"Tal utanfor omr\xE5det som er st\xF8tta",converter:"Einingstilomformar",quantity:"Storleik",length:"Lengd",area:"Areal",volume:"Volum",mass:"Masse",time:"Tid",temperature:"Temperatur",value:"Verdi",from:"Fr\xE5",to:"Til",swap:"Byt einingar",useResult:"Bruk i kalkulator",mode:"Modus",convert:"Konverter"},is:{calculator:"Reikniv\xE9l",level:"Stig reikniv\xE9lar",basic:"Einf\xF6ld",extended:"\xCDtarleg",scientific:"V\xEDsindaleg",clear:"Hreinsa allt",backspace:"Ey\xF0a s\xED\xF0asta staf",equals:"Reikna",percent:"Pr\xF3senta",divide:"Deila",multiply:"Margfalda",minus:"M\xEDnus",plus:"Pl\xFAs",decimal:"Komma",open:"Opna sviga",close:"Loka sviga",square:"Ferningur",root:"Kva\xF0ratr\xF3t",power:"Veldi",reciprocal:"Andhverfa",absolute:"Algildi",ten:"T\xEDundarveldi",degrees:"Gr\xE1\xF0ur. Skipta yfir \xED rad\xEDana",radians:"Rad\xEDanar. Skipta yfir \xED gr\xE1\xF0ur",syntax:"Athuga seg\xF0ina",division:"Deiling me\xF0 n\xFAlli",domain:"\xD3skilgreint",range:"Tala utan studds svi\xF0s",converter:"Einingabreytir",quantity:"Magn",length:"Lengd",area:"Flatarm\xE1l",volume:"R\xFAmm\xE1l",mass:"Massi",time:"T\xEDmi",temperature:"Hitastig",value:"Gildi",from:"Fr\xE1",to:"Til",swap:"V\xEDxla einingum",useResult:"Nota \xED reikniv\xE9l",mode:"Hamur",convert:"Umbreyta"},uk:{calculator:"\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440",level:"\u0420\u0456\u0432\u0435\u043D\u044C \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0430",basic:"\u0411\u0430\u0437\u043E\u0432\u0438\u0439",extended:"\u0420\u043E\u0437\u0448\u0438\u0440\u0435\u043D\u0438\u0439",scientific:"\u041D\u0430\u0443\u043A\u043E\u0432\u0438\u0439",clear:"\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438 \u0432\u0441\u0435",backspace:"\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u043E\u0441\u0442\u0430\u043D\u043D\u0456\u0439 \u0441\u0438\u043C\u0432\u043E\u043B",equals:"\u041E\u0431\u0447\u0438\u0441\u043B\u0438\u0442\u0438",percent:"\u0412\u0456\u0434\u0441\u043E\u0442\u043E\u043A",divide:"\u0414\u0456\u043B\u0435\u043D\u043D\u044F",multiply:"\u041C\u043D\u043E\u0436\u0435\u043D\u043D\u044F",minus:"\u0412\u0456\u0434\u043D\u0456\u043C\u0430\u043D\u043D\u044F",plus:"\u0414\u043E\u0434\u0430\u0432\u0430\u043D\u043D\u044F",decimal:"\u0414\u0435\u0441\u044F\u0442\u043A\u043E\u0432\u0438\u0439 \u0440\u043E\u0437\u0434\u0456\u043B\u044C\u043D\u0438\u043A",open:"\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0434\u0443\u0436\u043A\u0443",close:"\u0417\u0430\u043A\u0440\u0438\u0442\u0438 \u0434\u0443\u0436\u043A\u0443",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0439 \u043A\u043E\u0440\u0456\u043D\u044C",power:"\u0421\u0442\u0435\u043F\u0456\u043D\u044C",reciprocal:"\u041E\u0431\u0435\u0440\u043D\u0435\u043D\u0435 \u0447\u0438\u0441\u043B\u043E",absolute:"\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F",ten:"\u0421\u0442\u0435\u043F\u0456\u043D\u044C \u0434\u0435\u0441\u044F\u0442\u0438",degrees:"\u0413\u0440\u0430\u0434\u0443\u0441\u0438. \u041F\u0435\u0440\u0435\u043C\u043A\u043D\u0443\u0442\u0438 \u043D\u0430 \u0440\u0430\u0434\u0456\u0430\u043D\u0438",radians:"\u0420\u0430\u0434\u0456\u0430\u043D\u0438. \u041F\u0435\u0440\u0435\u043C\u043A\u043D\u0443\u0442\u0438 \u043D\u0430 \u0433\u0440\u0430\u0434\u0443\u0441\u0438",syntax:"\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0432\u0438\u0440\u0430\u0437",division:"\u0414\u0456\u043B\u0435\u043D\u043D\u044F \u043D\u0430 \u043D\u0443\u043B\u044C",domain:"\u041D\u0435 \u0432\u0438\u0437\u043D\u0430\u0447\u0435\u043D\u043E",range:"\u0427\u0438\u0441\u043B\u043E \u043F\u043E\u0437\u0430 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0432\u0430\u043D\u0438\u043C \u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D\u043E\u043C",converter:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442\u0435\u0440 \u043E\u0434\u0438\u043D\u0438\u0446\u044C",quantity:"\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u043E\u0432\u0436\u0438\u043D\u0430",area:"\u041F\u043B\u043E\u0449\u0430",volume:"\u041E\u0431\u2019\u0454\u043C",mass:"\u041C\u0430\u0441\u0430",time:"\u0427\u0430\u0441",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0417\u043D\u0430\u0447\u0435\u043D\u043D\u044F",from:"\u0417",to:"\u0414\u043E",swap:"\u041F\u043E\u043C\u0456\u043D\u044F\u0442\u0438 \u043E\u0434\u0438\u043D\u0438\u0446\u0456",useResult:"\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0442\u0438 \u0432 \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0456",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0435\u0440\u0435\u0442\u0432\u043E\u0440\u0438\u0442\u0438"},sr:{calculator:"\u041A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",level:"\u041D\u0438\u0432\u043E \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440\u0430",basic:"\u041E\u0441\u043D\u043E\u0432\u043D\u0438",extended:"\u041F\u0440\u043E\u0448\u0438\u0440\u0435\u043D\u0438",scientific:"\u041D\u0430\u0443\u0447\u043D\u0438",clear:"\u041E\u0431\u0440\u0438\u0448\u0438 \u0441\u0432\u0435",backspace:"\u041E\u0431\u0440\u0438\u0448\u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u045A\u0438 \u0437\u043D\u0430\u043A",equals:"\u0418\u0437\u0440\u0430\u0447\u0443\u043D\u0430\u0458",percent:"\u041F\u0440\u043E\u0446\u0435\u043D\u0430\u0442",divide:"\u0414\u0435\u0459\u0435\u045A\u0435",multiply:"\u041C\u043D\u043E\u0436\u0435\u045A\u0435",minus:"\u041E\u0434\u0443\u0437\u0438\u043C\u0430\u045A\u0435",plus:"\u0421\u0430\u0431\u0438\u0440\u0430\u045A\u0435",decimal:"\u0414\u0435\u0446\u0438\u043C\u0430\u043B\u043D\u0438 \u0440\u0430\u0437\u0434\u0435\u043B\u043D\u0438\u043A",open:"\u041E\u0442\u0432\u043E\u0440\u0435\u043D\u0430 \u0437\u0430\u0433\u0440\u0430\u0434\u0430",close:"\u0417\u0430\u0442\u0432\u043E\u0440\u0435\u043D\u0430 \u0437\u0430\u0433\u0440\u0430\u0434\u0430",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438 \u043A\u043E\u0440\u0435\u043D",power:"\u0421\u0442\u0435\u043F\u0435\u043D",reciprocal:"\u0420\u0435\u0446\u0438\u043F\u0440\u043E\u0447\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442",absolute:"\u0410\u043F\u0441\u043E\u043B\u0443\u0442\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442",ten:"\u0421\u0442\u0435\u043F\u0435\u043D \u0431\u0440\u043E\u0458\u0430 \u0434\u0435\u0441\u0435\u0442",degrees:"\u0421\u0442\u0435\u043F\u0435\u043D\u0438. \u041F\u0440\u0435\u0431\u0430\u0446\u0438 \u043D\u0430 \u0440\u0430\u0434\u0438\u0458\u0430\u043D\u0435",radians:"\u0420\u0430\u0434\u0438\u0458\u0430\u043D\u0438. \u041F\u0440\u0435\u0431\u0430\u0446\u0438 \u043D\u0430 \u0441\u0442\u0435\u043F\u0435\u043D\u0435",syntax:"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u0435 \u0438\u0437\u0440\u0430\u0437",division:"\u0414\u0435\u0459\u0435\u045A\u0435 \u043D\u0443\u043B\u043E\u043C",domain:"\u041D\u0435\u0434\u0435\u0444\u0438\u043D\u0438\u0441\u0430\u043D\u043E",range:"\u0411\u0440\u043E\u0458 \u0458\u0435 \u0432\u0430\u043D \u043F\u043E\u0434\u0440\u0436\u0430\u043D\u043E\u0433 \u043E\u043F\u0441\u0435\u0433\u0430",converter:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442\u043E\u0440 \u0458\u0435\u0434\u0438\u043D\u0438\u0446\u0430",quantity:"\u041A\u043E\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u0443\u0436\u0438\u043D\u0430",area:"\u041F\u043E\u0432\u0440\u0448\u0438\u043D\u0430",volume:"\u0417\u0430\u043F\u0440\u0435\u043C\u0438\u043D\u0430",mass:"\u041C\u0430\u0441\u0430",time:"\u0412\u0440\u0435\u043C\u0435",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0412\u0440\u0435\u0434\u043D\u043E\u0441\u0442",from:"\u041E\u0434",to:"\u0414\u043E",swap:"\u0417\u0430\u043C\u0435\u043D\u0438 \u0458\u0435\u0434\u0438\u043D\u0438\u0446\u0435",useResult:"\u041A\u043E\u0440\u0438\u0441\u0442\u0438 \u0443 \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440\u0443",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0440\u0435\u0442\u0432\u043E\u0440\u0438"},sq:{calculator:"Kalkulator",level:"Niveli i kalkulatorit",basic:"Baz\xEB",extended:"I zgjeruar",scientific:"Shkencor",clear:"Pastro t\xEB gjitha",backspace:"Fshi karakterin e fundit",equals:"Llogarit",percent:"P\xEBrqindje",divide:"Pjes\xEBto",multiply:"Shum\xEBzo",minus:"Minus",plus:"Plus",decimal:"Ndar\xEBsi dhjetor",open:"Hap kllap\xEBn",close:"Mbyll kllap\xEBn",square:"Katror",root:"Rr\xEBnja katrore",power:"Fuqi",reciprocal:"Reciprok",absolute:"Vlera absolute",ten:"Fuqia e dhjet\xEBs",degrees:"Grad\xEB. Kalo n\xEB radian\xEB",radians:"Radian\xEB. Kalo n\xEB grad\xEB",syntax:"Kontrollo shprehjen",division:"Pjes\xEBtim me zero",domain:"E pap\xEBrcaktuar",range:"Num\xEBr jasht\xEB intervalit t\xEB mb\xEBshtetur",converter:"Konvertues nj\xEBsish",quantity:"Sasi",length:"Gjat\xEBsi",area:"Sip\xEBrfaqe",volume:"V\xEBllim",mass:"Mas\xEB",time:"Koh\xEB",temperature:"Temperatur\xEB",value:"Vler\xEB",from:"Nga",to:"N\xEB",swap:"Nd\xEBrro nj\xEBsit\xEB",useResult:"P\xEBrdor n\xEB kalkulator",mode:"Modaliteti",convert:"Konverto"},mk:{calculator:"\u041A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",level:"\u041D\u0438\u0432\u043E \u043D\u0430 \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",basic:"\u041E\u0441\u043D\u043E\u0432\u0435\u043D",extended:"\u041F\u0440\u043E\u0448\u0438\u0440\u0435\u043D",scientific:"\u041D\u0430\u0443\u0447\u0435\u043D",clear:"\u0418\u0437\u0431\u0440\u0438\u0448\u0438 \u0441\xE8",backspace:"\u0418\u0437\u0431\u0440\u0438\u0448\u0438 \u0433\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u043E\u0442 \u0437\u043D\u0430\u043A",equals:"\u041F\u0440\u0435\u0441\u043C\u0435\u0442\u0430\u0458",percent:"\u041F\u0440\u043E\u0446\u0435\u043D\u0442",divide:"\u0414\u0435\u043B\u0435\u045A\u0435",multiply:"\u041C\u043D\u043E\u0436\u0435\u045A\u0435",minus:"\u041E\u0434\u0437\u0435\u043C\u0430\u045A\u0435",plus:"\u0421\u043E\u0431\u0438\u0440\u0430\u045A\u0435",decimal:"\u0414\u0435\u0446\u0438\u043C\u0430\u043B\u0435\u043D \u0440\u0430\u0437\u0434\u0435\u043B\u0443\u0432\u0430\u0447",open:"\u041E\u0442\u0432\u043E\u0440\u0435\u043D\u0430 \u0437\u0430\u0433\u0440\u0430\u0434\u0430",close:"\u0417\u0430\u0442\u0432\u043E\u0440\u0435\u043D\u0430 \u0437\u0430\u0433\u0440\u0430\u0434\u0430",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u0435\u043D \u043A\u043E\u0440\u0435\u043D",power:"\u0421\u0442\u0435\u043F\u0435\u043D",reciprocal:"\u0420\u0435\u0446\u0438\u043F\u0440\u043E\u0447\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442",absolute:"\u0410\u043F\u0441\u043E\u043B\u0443\u0442\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442",ten:"\u0421\u0442\u0435\u043F\u0435\u043D \u043D\u0430 \u0434\u0435\u0441\u0435\u0442",degrees:"\u0421\u0442\u0435\u043F\u0435\u043D\u0438. \u041F\u0440\u0435\u0444\u0440\u043B\u0438 \u043D\u0430 \u0440\u0430\u0434\u0438\u0458\u0430\u043D\u0438",radians:"\u0420\u0430\u0434\u0438\u0458\u0430\u043D\u0438. \u041F\u0440\u0435\u0444\u0440\u043B\u0438 \u043D\u0430 \u0441\u0442\u0435\u043F\u0435\u043D\u0438",syntax:"\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u0442\u0435 \u0433\u043E \u0438\u0437\u0440\u0430\u0437\u043E\u0442",division:"\u0414\u0435\u043B\u0435\u045A\u0435 \u0441\u043E \u043D\u0443\u043B\u0430",domain:"\u041D\u0435\u0434\u0435\u0444\u0438\u043D\u0438\u0440\u0430\u043D\u043E",range:"\u0411\u0440\u043E\u0458\u043E\u0442 \u0435 \u043D\u0430\u0434\u0432\u043E\u0440 \u043E\u0434 \u043F\u043E\u0434\u0434\u0440\u0436\u0430\u043D\u0438\u043E\u0442 \u043E\u043F\u0441\u0435\u0433",converter:"\u041A\u043E\u043D\u0432\u0435\u0440\u0442\u043E\u0440 \u043D\u0430 \u0435\u0434\u0438\u043D\u0438\u0446\u0438",quantity:"\u041A\u043E\u043B\u0438\u0447\u0438\u043D\u0430",length:"\u0414\u043E\u043B\u0436\u0438\u043D\u0430",area:"\u041F\u043E\u0432\u0440\u0448\u0438\u043D\u0430",volume:"\u0412\u043E\u043B\u0443\u043C\u0435\u043D",mass:"\u041C\u0430\u0441\u0430",time:"\u0412\u0440\u0435\u043C\u0435",temperature:"\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0412\u0440\u0435\u0434\u043D\u043E\u0441\u0442",from:"\u041E\u0434",to:"\u0414\u043E",swap:"\u0417\u0430\u043C\u0435\u043D\u0438 \u0435\u0434\u0438\u043D\u0438\u0446\u0438",useResult:"\u041A\u043E\u0440\u0438\u0441\u0442\u0438 \u0432\u043E \u043A\u0430\u043B\u043A\u0443\u043B\u0430\u0442\u043E\u0440",mode:"\u0420\u0435\u0436\u0438\u043C",convert:"\u041F\u0440\u0435\u0442\u0432\u043E\u0440\u0438"},bs:{calculator:"Kalkulator",level:"Nivo kalkulatora",basic:"Osnovni",extended:"Pro\u0161ireni",scientific:"Nau\u010Dni",clear:"Obri\u0161i sve",backspace:"Obri\u0161i posljednji znak",equals:"Izra\u010Dunaj",percent:"Procenat",divide:"Podijeli",multiply:"Pomno\u017Ei",minus:"Minus",plus:"Plus",decimal:"Decimalni separator",open:"Otvori zagradu",close:"Zatvori zagradu",square:"Kvadrat",root:"Kvadratni korijen",power:"Stepen",reciprocal:"Recipro\u010Dna vrijednost",absolute:"Apsolutna vrijednost",ten:"Stepen broja deset",degrees:"Stepeni. Prebaci na radijane",radians:"Radijani. Prebaci na stepene",syntax:"Provjeri izraz",division:"Dijeljenje nulom",domain:"Nedefinisano",range:"Broj izvan podr\u017Eanog raspona",converter:"Pretvara\u010D jedinica",quantity:"Veli\u010Dina",length:"Du\u017Eina",area:"Povr\u0161ina",volume:"Zapremina",mass:"Masa",time:"Vrijeme",temperature:"Temperatura",value:"Vrijednost",from:"Od",to:"Do",swap:"Zamijeni jedinice",useResult:"Koristi u kalkulatoru",mode:"Re\u017Eim",convert:"Pretvori"},cnr:{calculator:"Kalkulator",level:"Nivo kalkulatora",basic:"Osnovni",extended:"Pro\u0161ireni",scientific:"Nau\u010Dni",clear:"Obri\u0161i sve",backspace:"Obri\u0161i posljednji znak",equals:"Izra\u010Dunaj",percent:"Procenat",divide:"Podijeli",multiply:"Pomno\u017Ei",minus:"Minus",plus:"Plus",decimal:"Decimalni separator",open:"Otvori zagradu",close:"Zatvori zagradu",square:"Kvadrat",root:"Kvadratni korijen",power:"Stepen",reciprocal:"Recipro\u010Dna vrijednost",absolute:"Apsolutna vrijednost",ten:"Stepen broja deset",degrees:"Stepeni. Prebaci na radijane",radians:"Radijani. Prebaci na stepene",syntax:"Provjeri izraz",division:"Dijeljenje nulom",domain:"Nedefinisano",range:"Broj izvan podr\u017Eanog raspona",converter:"Pretvara\u010D jedinica",quantity:"Veli\u010Dina",length:"Du\u017Eina",area:"Povr\u0161ina",volume:"Zapremina",mass:"Masa",time:"Vrijeme",temperature:"Temperatura",value:"Vrijednost",from:"Od",to:"Do",swap:"Zamijeni jedinice",useResult:"Koristi u kalkulatoru",mode:"Re\u017Eim",convert:"Pretvori"},lb:{calculator:"Rechner",level:"Recherniveau",basic:"Basis",extended:"Erweidert",scientific:"W\xEBssenschaftlech",clear:"Alles l\xE4schen",backspace:"Leschte Charakter l\xE4schen",equals:"Rechnen",percent:"Prozent",divide:"Deelen",multiply:"Multipliz\xE9ieren",minus:"Minus",plus:"Plus",decimal:"Dezimalseparator",open:"Klammer op",close:"Klammer zou",square:"Quadrat",root:"Quadratwuerzel",power:"Potenz",reciprocal:"Kehrw\xE4ert",absolute:"Absolutw\xE4ert",ten:"Z\xE9ngerpotez",degrees:"Grad. Op Radiant wiesselen",radians:"Radiant. Op Grad wiesselen",syntax:"Ausdrock iwwerpr\xE9iwen",division:"Divisioun duerch Null",domain:"Net defin\xE9iert",range:"Zuel ausserhalb vum \xEBnnerst\xEBtzte Ber\xE4ich",converter:"Eenheets\xEBmrechner",quantity:"Quantit\xE9it",length:"L\xE4ngt",area:"Fl\xE4ch",volume:"Volume",mass:"Mass",time:"Z\xE4it",temperature:"Temperatur",value:"W\xE4ert",from:"Vun",to:"Op",swap:"Eenheeten tauschen",useResult:"Am Rechner benotzen",mode:"Modus",convert:"\xCBmrechnen"},be:{calculator:"\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u0430\u0440",level:"\u0423\u0437\u0440\u043E\u0432\u0435\u043D\u044C \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u0430\u0440\u0430",basic:"\u0411\u0430\u0437\u0430\u0432\u044B",extended:"\u041F\u0430\u0448\u044B\u0440\u0430\u043D\u044B",scientific:"\u041D\u0430\u0432\u0443\u043A\u043E\u0432\u044B",clear:"\u0410\u0447\u044B\u0441\u0446\u0456\u0446\u044C \u0443\u0441\u0451",backspace:"\u0412\u044B\u0434\u0430\u043B\u0456\u0446\u044C \u0430\u043F\u043E\u0448\u043D\u0456 \u0441\u0456\u043C\u0432\u0430\u043B",equals:"\u0412\u044B\u043B\u0456\u0447\u044B\u0446\u044C",percent:"\u041F\u0440\u0430\u0446\u044D\u043D\u0442",divide:"\u0414\u0437\u044F\u043B\u0435\u043D\u043D\u0435",multiply:"\u041C\u043D\u043E\u0436\u0430\u043D\u043D\u0435",minus:"\u0410\u0434\u043D\u0456\u043C\u0430\u043D\u043D\u0435",plus:"\u0421\u043A\u043B\u0430\u0434\u0430\u043D\u043D\u0435",decimal:"\u0414\u0437\u0435\u0441\u044F\u0442\u043A\u043E\u0432\u044B \u0440\u0430\u0437\u0434\u0437\u044F\u043B\u044F\u043B\u044C\u043D\u0456\u043A",open:"\u0410\u0434\u043A\u0440\u044B\u0446\u044C \u0434\u0443\u0436\u043A\u0443",close:"\u0417\u0430\u043A\u0440\u044B\u0446\u044C \u0434\u0443\u0436\u043A\u0443",square:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442",root:"\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u044B \u043A\u043E\u0440\u0430\u043D\u044C",power:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C",reciprocal:"\u0417\u0432\u0430\u0440\u043E\u0442\u043D\u0430\u044F \u0432\u0435\u043B\u0456\u0447\u044B\u043D\u044F",absolute:"\u0410\u0431\u0441\u0430\u043B\u044E\u0442\u043D\u0430\u0435 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435",ten:"\u0421\u0442\u0443\u043F\u0435\u043D\u044C \u0434\u0437\u0435\u0441\u044F\u0446\u0456",degrees:"\u0413\u0440\u0430\u0434\u0443\u0441\u044B. \u041F\u0435\u0440\u0430\u043A\u043B\u044E\u0447\u044B\u0446\u044C \u043D\u0430 \u0440\u0430\u0434\u044B\u044F\u043D\u044B",radians:"\u0420\u0430\u0434\u044B\u044F\u043D\u044B. \u041F\u0435\u0440\u0430\u043A\u043B\u044E\u0447\u044B\u0446\u044C \u043D\u0430 \u0433\u0440\u0430\u0434\u0443\u0441\u044B",syntax:"\u041F\u0440\u0430\u0432\u0435\u0440\u0446\u0435 \u0432\u044B\u0440\u0430\u0437",division:"\u0414\u0437\u044F\u043B\u0435\u043D\u043D\u0435 \u043D\u0430 \u043D\u0443\u043B\u044C",domain:"\u041D\u0435 \u0432\u044B\u0437\u043D\u0430\u0447\u0430\u043D\u0430",range:"\u041B\u0456\u043A \u043F\u0430-\u0437\u0430 \u043F\u0430\u0434\u0442\u0440\u044B\u043C\u043B\u0456\u0432\u0430\u0435\u043C\u044B\u043C \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D\u0430\u043C",converter:"\u041A\u0430\u043D\u0432\u0435\u0440\u0442\u0430\u0440 \u0430\u0434\u0437\u0456\u043D\u0430\u043A",quantity:"\u0412\u0435\u043B\u0456\u0447\u044B\u043D\u044F",length:"\u0414\u0430\u045E\u0436\u044B\u043D\u044F",area:"\u041F\u043B\u043E\u0448\u0447\u0430",volume:"\u0410\u0431\u2019\u0451\u043C",mass:"\u041C\u0430\u0441\u0430",time:"\u0427\u0430\u0441",temperature:"\u0422\u044D\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",value:"\u0417\u043D\u0430\u0447\u044D\u043D\u043D\u0435",from:"\u0417",to:"\u0414\u0430",swap:"\u041F\u0430\u043C\u044F\u043D\u044F\u0446\u044C \u0430\u0434\u0437\u0456\u043D\u043A\u0456",useResult:"\u0412\u044B\u043A\u0430\u0440\u044B\u0441\u0442\u0430\u0446\u044C \u0443 \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u0430\u0440\u044B",mode:"\u0420\u044D\u0436\u044B\u043C",convert:"\u041F\u0435\u0440\u0430\u045E\u0442\u0432\u0430\u0440\u044B\u0446\u044C"},ca:{calculator:"Calculadora",level:"Nivell de la calculadora",basic:"B\xE0sic",extended:"Ampliat",scientific:"Cient\xEDfic",clear:"Esborra-ho tot",backspace:"Suprimeix l'\xFAltim car\xE0cter",equals:"Calcula",percent:"Percentatge",divide:"Divideix",multiply:"Multiplica",minus:"Menys",plus:"M\xE9s",decimal:"Separador decimal",open:"Obre par\xE8ntesi",close:"Tanca par\xE8ntesi",square:"Quadrat",root:"Arrel quadrada",power:"Pot\xE8ncia",reciprocal:"Rec\xEDproc",absolute:"Valor absolut",ten:"Pot\xE8ncia de deu",degrees:"Graus. Canvia a radians",radians:"Radians. Canvia a graus",syntax:"Comprova l'expressi\xF3",division:"Divisi\xF3 per zero",domain:"Indefinit",range:"Nombre fora de l'interval adm\xE8s",converter:"Convertidor d'unitats",quantity:"Quantitat",length:"Longitud",area:"\xC0rea",volume:"Volum",mass:"Massa",time:"Temps",temperature:"Temperatura",value:"Valor",from:"De",to:"A",swap:"Canvia les unitats",useResult:"Utilitza a la calculadora",mode:"Mode",convert:"Converteix"},gl:{calculator:"Calculadora",level:"Nivel da calculadora",basic:"B\xE1sico",extended:"Ampliado",scientific:"Cient\xEDfico",clear:"Limpar todo",backspace:"Eliminar o \xFAltimo car\xE1cter",equals:"Calcular",percent:"Porcentaxe",divide:"Dividir",multiply:"Multiplicar",minus:"Menos",plus:"M\xE1is",decimal:"Separador decimal",open:"Abrir par\xE9ntese",close:"Pechar par\xE9ntese",square:"Cadrado",root:"Ra\xEDz cadrada",power:"Potencia",reciprocal:"Rec\xEDproco",absolute:"Valor absoluto",ten:"Potencia de dez",degrees:"Graos. Cambiar a radianes",radians:"Radianes. Cambiar a graos",syntax:"Comprobar a expresi\xF3n",division:"Divisi\xF3n por cero",domain:"Indefinido",range:"N\xFAmero f\xF3ra do intervalo admitido",converter:"Conversor de unidades",quantity:"Cantidade",length:"Lonxitude",area:"\xC1rea",volume:"Volume",mass:"Masa",time:"Tempo",temperature:"Temperatura",value:"Valor",from:"De",to:"A",swap:"Cambiar unidades",useResult:"Usar na calculadora",mode:"Modo",convert:"Converter"},ms:{calculator:"Kalkulator",level:"Aras kalkulator",basic:"Asas",extended:"Lanjutan",scientific:"Saintifik",clear:"Kosongkan semua",backspace:"Padam aksara terakhir",equals:"Kira",percent:"Peratus",divide:"Bahagi",multiply:"Darab",minus:"Tolak",plus:"Tambah",decimal:"Pemisah perpuluhan",open:"Buka kurungan",close:"Tutup kurungan",square:"Kuasa dua",root:"Punca kuasa dua",power:"Kuasa",reciprocal:"Salingan",absolute:"Nilai mutlak",ten:"Kuasa sepuluh",degrees:"Darjah. Tukar kepada radian",radians:"Radian. Tukar kepada darjah",syntax:"Semak ungkapan",division:"Pembahagian dengan sifar",domain:"Tidak tertakrif",range:"Nombor di luar julat yang disokong",converter:"Penukar unit",quantity:"Kuantiti",length:"Panjang",area:"Luas",volume:"Isi padu",mass:"Jisim",time:"Masa",temperature:"Suhu",value:"Nilai",from:"Daripada",to:"Kepada",swap:"Tukar kedudukan unit",useResult:"Guna dalam kalkulator",mode:"Mod",convert:"Tukar unit"},he:{calculator:"\u05DE\u05D7\u05E9\u05D1\u05D5\u05DF",level:"\u05E8\u05DE\u05EA \u05D4\u05DE\u05D7\u05E9\u05D1\u05D5\u05DF",basic:"\u05D1\u05E1\u05D9\u05E1\u05D9",extended:"\u05DE\u05D5\u05E8\u05D7\u05D1",scientific:"\u05DE\u05D3\u05E2\u05D9",clear:"\u05E0\u05E7\u05D4 \u05D4\u05DB\u05D5\u05DC",backspace:"\u05DE\u05D7\u05E7 \u05D0\u05EA \u05D4\u05EA\u05D5 \u05D4\u05D0\u05D7\u05E8\u05D5\u05DF",equals:"\u05D7\u05E9\u05D1",percent:"\u05D0\u05D7\u05D5\u05D6",divide:"\u05D7\u05DC\u05E7",multiply:"\u05DB\u05E4\u05D5\u05DC",minus:"\u05DE\u05D9\u05E0\u05D5\u05E1",plus:"\u05E4\u05DC\u05D5\u05E1",decimal:"\u05DE\u05E4\u05E8\u05D9\u05D3 \u05E2\u05E9\u05E8\u05D5\u05E0\u05D9",open:"\u05E4\u05EA\u05D7 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD",close:"\u05E1\u05D2\u05D5\u05E8 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD",square:"\u05D4\u05E2\u05DC\u05D4 \u05D1\u05E8\u05D9\u05D1\u05D5\u05E2",root:"\u05E9\u05D5\u05E8\u05E9 \u05E8\u05D9\u05D1\u05D5\u05E2\u05D9",power:"\u05D7\u05D6\u05E7\u05D4",reciprocal:"\u05D4\u05D5\u05E4\u05DB\u05D9",absolute:"\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8",ten:"\u05D7\u05D6\u05E7\u05D4 \u05E9\u05DC \u05E2\u05E9\u05E8",degrees:"\u05DE\u05E2\u05DC\u05D5\u05EA. \u05E2\u05D1\u05D5\u05E8 \u05DC\u05E8\u05D3\u05D9\u05D0\u05E0\u05D9\u05DD",radians:"\u05E8\u05D3\u05D9\u05D0\u05E0\u05D9\u05DD. \u05E2\u05D1\u05D5\u05E8 \u05DC\u05DE\u05E2\u05DC\u05D5\u05EA",syntax:"\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05D1\u05D9\u05D8\u05D5\u05D9",division:"\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05D0\u05E4\u05E1",domain:"\u05DC\u05D0 \u05DE\u05D5\u05D2\u05D3\u05E8",range:"\u05D4\u05DE\u05E1\u05E4\u05E8 \u05DE\u05D7\u05D5\u05E5 \u05DC\u05D8\u05D5\u05D5\u05D7 \u05D4\u05E0\u05EA\u05DE\u05DA",converter:"\u05DE\u05DE\u05D9\u05E8 \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA",quantity:"\u05D2\u05D5\u05D3\u05DC",length:"\u05D0\u05D5\u05E8\u05DA",area:"\u05E9\u05D8\u05D7",volume:"\u05E0\u05E4\u05D7",mass:"\u05DE\u05E1\u05D4",time:"\u05D6\u05DE\u05DF",temperature:"\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4",value:"\u05E2\u05E8\u05DA",from:"\u05DE\u05BE",to:"\u05DC\u05BE",swap:"\u05D4\u05D7\u05DC\u05E3 \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA",useResult:"\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05DE\u05D7\u05E9\u05D1\u05D5\u05DF",mode:"\u05DE\u05E6\u05D1",convert:"\u05D4\u05DE\u05E8"}},O3=["en-US","en-GB","en-CA","en-AU","en-IN","fr","es","de-DE","de-AT","de-CH","pt-PT","pt-BR","ru","it","pl","zh-Hans","zh-Hant","hi","ar","bn","ur","id","fa","ja","te","tr","vi","ko","bg","hr","cs","da","nl","et","fi","el","hu","ga","lv","lt","mt","ro","sk","sl","sv","nb","nn","is","uk","sr","sq","mk","bs","cnr","lb","be","ca","gl","ms","he"],Ft="en-US",j3=O3.filter(e=>e!==Ft),T3={en:Ft,de:"de-DE",pt:"pt-BR",zh:"zh-Hans"},M3=new Set(["ar","fa","he","ur"]);function R3(e){return Wo(e,Ft,j3)}function bl(e){return M3.has(e)?"rtl":"ltr"}function Cl(e,t){return e[t]??e[Ft]}function yl(e,t){const u={_:e[Ft][t]};for(const[i,r]of Object.entries(e))u[i]=r[t];for(const[i,r]of Object.entries(T3))u[i]=Cl(e,r)[t];return u}var wl=new Map;function N3(e,t=e){const u=`${e}/${t}`,i=wl.get(u);if(i)return i;let r=[e];try{r=[...Intl.getCanonicalLocales(t.replaceAll("_","-")),e]}catch{}const a=new Intl.NumberFormat(r,{useGrouping:!1}),s=a.formatToParts(1.1).find(p=>p.type==="decimal")?.value??".",n=Array.from({length:10},(p,l)=>a.format(l)),o=new Map([[s,"."],["\u066B","."]]);for(const p of[n,Array.from("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"),Array.from("\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9")])p.forEach((l,m)=>o.set(l,String(m)));const c={decimal:s,digits:n,normalize:p=>Array.from(p,l=>o.get(l)??l).join("")};return wl.set(u,c),c}var L3=["basic","extended","scientific"].map(e=>({value:e,label:yl(ji,e)})),q3="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 3h7.3A1.5 1.5 0 0 1 15 4.5v7a1.5 1.5 0 0 1-1.5 1.5H6.2L1 8z"/><path d="m7.5 6 4 4m0-4-4 4"/></svg>'),V3=[{key:"clear",face:"AC",label:"clear",tone:"utility"},{key:"backspace",icon:q3,label:"backspace",tone:"utility"},{key:"%",label:"percent",tone:"utility"},{key:"/",face:"\xF7",label:"divide",tone:"operator"},{key:"7"},{key:"8"},{key:"9"},{key:"*",face:"\xD7",label:"multiply",tone:"operator"},{key:"4"},{key:"5"},{key:"6"},{key:"-",face:"\u2212",label:"minus",tone:"operator"},{key:"1"},{key:"2"},{key:"3"},{key:"+",label:"plus",tone:"operator"},{key:"0"},{key:".",label:"decimal"},{key:"=",label:"equals",tone:"equals"}],I3=[{key:"(",label:"open"},{key:")",label:"close"},{key:"square",face:"x\xB2",label:"square"},{key:"sqrt(",face:"\u221A",label:"root"},{key:"pi",face:"\u03C0"},{key:"^",face:"x\u02B8",label:"power"},{key:"inv(",face:"1/x",label:"reciprocal"},{key:"abs(",face:"|x|",label:"absolute"}],U3=[{key:"sin(",face:"sin"},{key:"cos(",face:"cos"},{key:"tan(",face:"tan"},{key:"e"},{key:"log(",face:"log"},{key:"ln(",face:"ln"},{key:"exp(",face:"e\u02E3"},{key:"pow10(",face:"10\u02E3",label:"ten"}],H3={Enter:"=",Escape:"clear",Delete:"clear",Backspace:"backspace",",":".","\u2212":"-","\xD7":"*","\xF7":"/",\u03C0:"pi"},W3={pi:"\u03C0",sqrt:"\u221A",pow10:"10^",inv:"1\xF7","*":"\xD7","/":"\xF7","-":"\u2212"},El,xl,Dl,Al,Bl,_l,kl,Fl,Ti,$l,P,Mi,Ri,Ni,Li,qi,Vi,Ii,Ui;$l=[ih("webwriter-applet-calculator")];var G=class extends(Ti=Hp(c0,{level:{type:"select",default:"basic",label:yl(ji,"level"),options:[...L3]}}),Fl=[j()],kl=[j()],_l=[j()],Bl=[j()],Al=[j()],Dl=[j()],xl=[j()],El=[X(".calculator")],Ti){constructor(){super(...arguments),we(this,Mi,N(P,8,this,gu)),N(P,11,this),we(this,Ri,N(P,12,this,"deg")),N(P,15,this),we(this,Ni,N(P,16,this,"calculate")),N(P,19,this),we(this,Li,N(P,20,this,"length")),N(P,23,this),we(this,qi,N(P,24,this,"cm")),N(P,27,this),we(this,Vi,N(P,28,this,"m")),N(P,31,this),we(this,Ii,N(P,32,this,"")),N(P,35,this),we(this,Ui,N(P,36,this,null)),N(P,39,this)}get locale(){return R3(this.lang)}get labels(){return Cl(ji,this.locale)}get numbers(){return N3(this.locale,this.lang)}get keys(){const e=this.level;return[...e==="basic"?[]:I3,...e==="scientific"?U3:[],...V3]}willUpdate(e){super.willUpdate(e),e.has("level")&&(this.calculation=gu,this.angle="deg")}updated(e){super.updated(e);for(const t of this.renderRoot.querySelectorAll(".line"))t.scrollLeft=t.scrollWidth}pretty(e){const t=e.replace(/pi|sqrt|pow10|inv|[*\/-]/g,r=>W3[r]),{decimal:u,digits:i}=this.numbers;return t.replace(/[0-9.]/g,r=>r==="."?u:i[Number(r)])}renderNumber(e){const[t,u]=e.split("e");return u===void 0?this.pretty(t):y`<span class="scientific-number">${this.pretty(t)} × 10<sup>${this.pretty(String(Number(u)))}</sup></span>`}press(e,t){this.calculation=vl(this.calculation,e,this.angle),t&&t.detail>0&&this.surface?.focus({preventScroll:!0})}keyDown(e){if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.key==="Enter"&&e.target!==this.surface)return;const t=this.numbers.normalize(e.key),u=H3[t]??t;this.keys.some(i=>i.key===u)&&(e.preventDefault(),e.stopPropagation(),this.press(u))}changeAngle(e){this.angle=this.angle==="deg"?"rad":"deg",this.calculation.result!==void 0&&(this.calculation=vl({expression:this.calculation.expression},"=",this.angle)),e.detail>0&&this.surface?.focus({preventScroll:!0})}renderKey(e){const t=e.face??this.pretty(e.key),u=e.label?this.labels[e.label]:t,i=e.icon?y`<sl-icon .src=${e.icon}></sl-icon>`:t;return y`<sl-button class="key ${e.tone??(e.key.length>1?"function":"")}" data-key=${e.key}
			type="button" size="small" variant=${e.tone==="equals"?"primary":"default"} title=${u}
			@click=${r=>this.press(e.key,r)}>
			${e.label?y`<span aria-hidden="true">${i}</span><span class="sr-only">${u}</span>`:i}
		</sl-button>`}renderConverter(){const e=this.locale,t=this.labels,u=gl(this.quantity),i=P3(this.numbers.normalize(this.amount),this.quantity,this.from,this.to),r=Uu(u,a=>a,a=>y`<sl-option value=${a}>${a}</sl-option>`);return y`<section class="converter" aria-label=${t.converter}>
			<sl-select size="small" hoist .value=${this.quantity} @sl-change=${a=>{this.quantity=a.currentTarget.value,[this.from,this.to]=gl(this.quantity)}}>
				${bu(t.quantity)}
				${Uu(S3,a=>`${e}:${a}`,a=>y`<sl-option value=${a}>${t[a]}</sl-option>`)}</sl-select>
			<sl-input size="small" inputmode="decimal" .value=${this.amount} @sl-input=${a=>{this.amount=a.currentTarget.value}}>
				${bu(t.value)}
			</sl-input>
			<div class="unit-pair">
				<sl-select size="small" hoist .value=${this.from}
					@sl-change=${a=>this.from=a.currentTarget.value}>
					${bu(t.from)}${r}</sl-select>
				<sl-button type="button" size="small" aria-label=${t.swap}
					@click=${()=>{[this.from,this.to]=[this.to,this.from]}}>⇄</sl-button>
				<sl-select size="small" hoist .value=${this.to}
					@sl-change=${a=>this.to=a.currentTarget.value}>
					${bu(t.to)}${r}</sl-select>
			</div>
			<output class="conversion-result" dir="ltr" aria-live="polite">${i===void 0?"\u2014":y`${this.renderNumber(pl(i))} ${this.to}`}</output>
			${i===void 0?A:y`<sl-button type="button" size="small" @click=${()=>{this.calculation={expression:"",result:i},this.mode="calculate",this.updateComplete.then(()=>this.surface?.focus({preventScroll:!0}))}}>${t.useResult}</sl-button>`}
		</section>`}render(){const e=(t,u)=>y`
			<sl-button type="button" size="small" variant=${this.mode===t?"primary":"default"}
				aria-pressed=${this.mode===t} @click=${()=>{this.mode=t}}>${u}</sl-button>`;return y`<div class="applet" lang=${this.locale} dir=${bl(this.locale)} contenteditable="false" data-ww-capture-selection="false">
			<sl-button-group class="mode" label=${this.labels.mode}>
				${e("calculate",this.labels.equals)}
				${e("convert",this.labels.convert)}
			</sl-button-group>
			${this.mode==="calculate"?this.renderCalculator():this.renderConverter()}
		</div>`}renderCalculator(){const{expression:e,result:t,error:u}=this.calculation,i=u?this.pretty(e):t===void 0||!e?"":`${this.pretty(e)} =`,r=t===void 0?void 0:pl(t),a=u?this.labels[u]:this.pretty(r??(e||"0")),s=this.angle==="deg"?this.labels.degrees:this.labels.radians;return y`
			<section class="calculator" tabindex="0" aria-label=${this.labels.calculator}
				data-ww-capture-selection="false" @keydown=${this.keyDown}>
				<div class="display" dir="ltr">
					<div class="display-top">
						${this.level==="scientific"?y`<sl-button class="angle" type="button" size="small" pill title=${s} @click=${this.changeAngle}>
							<span aria-hidden="true">${this.angle.toUpperCase()}</span><span class="sr-only">${s}</span>
						</sl-button>`:A}
						<span class="line tape" title=${i}>${i}</span>
					</div>
					<output class="line answer ${u?"error":""}" dir=${u?bl(this.locale):"ltr"} aria-live="polite" title=${a}>
						${r===void 0?a:this.renderNumber(r)}</output>
				</div>
				<div class="keys" dir="ltr">${this.keys.map(n=>this.renderKey(n))}</div>
			</section>
		`}};P=Rl(Ti),Mi=new WeakMap,Ri=new WeakMap,Ni=new WeakMap,Li=new WeakMap,qi=new WeakMap,Vi=new WeakMap,Ii=new WeakMap,Ui=new WeakMap,pe(P,4,"calculation",Fl,G,Mi),pe(P,4,"angle",kl,G,Ri),pe(P,4,"mode",_l,G,Ni),pe(P,4,"quantity",Bl,G,Li),pe(P,4,"from",Al,G,qi),pe(P,4,"to",Dl,G,Vi),pe(P,4,"amount",xl,G,Ii),pe(P,4,"surface",El,G,Ui),G=pe(P,0,"WebwriterAppletCalculator",$l,G),Zi(G,"scopedElements",{"sl-button":S,"sl-button-group":At,"sl-icon":W,"sl-spinner":ci,"sl-input":B,"sl-select":k,"sl-option":J,"sl-tag":Be}),Zi(G,"styles",[z3,$3,V`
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
	`]),N(P,1,G);export{G as WebwriterAppletCalculator};/*! Bundled license information:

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
lit-html/static.js:
lit-html/directives/live.js:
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
