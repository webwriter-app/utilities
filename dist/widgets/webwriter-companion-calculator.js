var Wu=Object.create,Be=Object.defineProperty,Vu=Object.getOwnPropertyDescriptor,qu=Object.getOwnPropertyNames,br=(e,t)=>(t=Symbol[e])?t:Symbol.for("Symbol."+e),se=e=>{throw TypeError(e)},wr=(e,t,r)=>t in e?Be(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,yr=(e,t)=>Be(e,"name",{value:t,configurable:!0}),f=(e,t)=>function(){return e&&(t=(0,e[qu(e)[0]])(e=0)),t},p=(e,t)=>{for(var r in t)Be(e,r,{get:t[r],enumerable:!0})},Hu=e=>[,,,Wu(e?.[br("metadata")]??null)],_r=["class","method","getter","setter","accessor","field","value","get","set"],pe=e=>e!==void 0&&typeof e!="function"?se("Function expected"):e,Gu=(e,t,r,i,s)=>({kind:_r[e],name:t,metadata:i,addInitializer:n=>r._?se("Already initialized"):s.push(pe(n||null))}),Ku=(e,t)=>wr(t,br("metadata"),e[3]),q=(e,t,r,i)=>{for(var s=0,n=e[t>>1],a=n&&n.length;s<a;s++)t&1?n[s].call(r):i=n[s].call(r,i);return i},Se=(e,t,r,i,s,n)=>{var a,o,u,d,v,l=t&7,h=!!(t&8),c=!!(t&16),g=l>3?e.length+1:l?h?1:2:0,w=_r[l+5],C=l>3&&(e[g-1]=[]),_=e[g]||(e[g]=[]),x=l&&(!c&&!h&&(s=s.prototype),l<5&&(l>3||!c)&&Vu(l<4?s:{get[r](){return Er(this,n)},set[r](B){return Ar(this,n,B)}},r));l?c&&l<4&&yr(n,(l>2?"set ":l>1?"get ":"")+r):yr(s,r);for(var P=i.length-1;P>=0;P--)d=Gu(l,r,u={},e[3],_),l&&(d.static=h,d.private=c,v=d.access={has:c?B=>Ju(s,B):B=>r in B},l^3&&(v.get=c?B=>(l^1?Er:Zu)(B,s,l^4?n:x.get):B=>B[r]),l>2&&(v.set=c?(B,N)=>Ar(B,s,N,l^4?n:x.set):(B,N)=>B[r]=N)),o=(0,i[P])(l?l<4?c?n:x[w]:l>4?void 0:{get:x.get,set:x.set}:s,d),u._=1,l^4||o===void 0?pe(o)&&(l>4?C.unshift(o):l?c?n=o:x[w]=o:s=o):typeof o!="object"||o===null?se("Object expected"):(pe(a=o.get)&&(x.get=a),pe(a=o.set)&&(x.set=a),pe(a=o.init)&&C.unshift(a));return l||Ku(e,s),x&&Be(s,r,x),c?l^4?n:x:s},Cr=(e,t,r)=>wr(e,typeof t!="symbol"?t+"":t,r),ut=(e,t,r)=>t.has(e)||se("Cannot "+r),Ju=(e,t)=>Object(t)!==t?se('Cannot use the "in" operator on this value'):e.has(t),Er=(e,t,r)=>(ut(e,t,"read from private field"),r?r.call(e):t.get(e)),lt=(e,t,r)=>t.has(e)?se("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),Ar=(e,t,r,i)=>(ut(e,t,"write to private field"),i?i.call(e,r):t.set(e,r),r),Zu=(e,t,r)=>(ut(e,t,"access private method"),r),xr={};p(xr,{default:()=>$r});var $r,Xu=f({"node_modules/@webwriter/widget/messages/settings/af-NA.js"(){$r={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Dr={};p(Dr,{default:()=>kr});var kr,Qu=f({"node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){kr={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Br={};p(Br,{default:()=>Sr});var Sr,Yu=f({"node_modules/@webwriter/widget/messages/settings/am.js"(){Sr={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),Or={};p(Or,{default:()=>jr});var jr,el=f({"node_modules/@webwriter/widget/messages/settings/ar.js"(){jr={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),Pr={};p(Pr,{default:()=>Fr});var Fr,tl=f({"node_modules/@webwriter/widget/messages/settings/az.js"(){Fr={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),Tr={};p(Tr,{default:()=>Nr});var Nr,rl=f({"node_modules/@webwriter/widget/messages/settings/be.js"(){Nr={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Mr={};p(Mr,{default:()=>Lr});var Lr,il=f({"node_modules/@webwriter/widget/messages/settings/bg.js"(){Lr={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),zr={};p(zr,{default:()=>Rr});var Rr,sl=f({"node_modules/@webwriter/widget/messages/settings/bn.js"(){Rr={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),Ir={};p(Ir,{default:()=>Ur});var Ur,nl=f({"node_modules/@webwriter/widget/messages/settings/bs.js"(){Ur={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Wr={};p(Wr,{default:()=>Vr});var Vr,al=f({"node_modules/@webwriter/widget/messages/settings/ca.js"(){Vr={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),qr={};p(qr,{default:()=>Hr});var Hr,ol=f({"node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){Hr={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),Gr={};p(Gr,{default:()=>Kr});var Kr,ul=f({"node_modules/@webwriter/widget/messages/settings/ckb.js"(){Kr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Jr={};p(Jr,{default:()=>Zr});var Zr,ll=f({"node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){Zr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Xr={};p(Xr,{default:()=>Qr});var Qr,dl=f({"node_modules/@webwriter/widget/messages/settings/cs.js"(){Qr={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),Yr={};p(Yr,{default:()=>ei});var ei,cl=f({"node_modules/@webwriter/widget/messages/settings/cy.js"(){ei={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),ti={};p(ti,{default:()=>ri});var ri,hl=f({"node_modules/@webwriter/widget/messages/settings/da.js"(){ri={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),ii={};p(ii,{default:()=>si});var si,pl=f({"node_modules/@webwriter/widget/messages/settings/de.js"(){si={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),ni={};p(ni,{default:()=>ai});var ai,fl=f({"node_modules/@webwriter/widget/messages/settings/dv.js"(){ai={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),oi={};p(oi,{default:()=>ui});var ui,vl=f({"node_modules/@webwriter/widget/messages/settings/el.js"(){ui={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),li={};p(li,{default:()=>di});var di,gl=f({"node_modules/@webwriter/widget/messages/settings/es.js"(){di={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),ci={};p(ci,{default:()=>hi});var hi,ml=f({"node_modules/@webwriter/widget/messages/settings/et.js"(){hi={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),pi={};p(pi,{default:()=>fi});var fi,bl=f({"node_modules/@webwriter/widget/messages/settings/eu.js"(){fi={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),vi={};p(vi,{default:()=>gi});var gi,wl=f({"node_modules/@webwriter/widget/messages/settings/fa.js"(){gi={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),mi={};p(mi,{default:()=>bi});var bi,yl=f({"node_modules/@webwriter/widget/messages/settings/fi.js"(){bi={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),wi={};p(wi,{default:()=>yi});var yi,_l=f({"node_modules/@webwriter/widget/messages/settings/fil.js"(){yi={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),_i={};p(_i,{default:()=>Ci});var Ci,Cl=f({"node_modules/@webwriter/widget/messages/settings/fr.js"(){Ci={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),Ei={};p(Ei,{default:()=>Ai});var Ai,El=f({"node_modules/@webwriter/widget/messages/settings/ga.js"(){Ai={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),xi={};p(xi,{default:()=>$i});var $i,Al=f({"node_modules/@webwriter/widget/messages/settings/gl.js"(){$i={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Di={};p(Di,{default:()=>ki});var ki,xl=f({"node_modules/@webwriter/widget/messages/settings/gu.js"(){ki={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),Bi={};p(Bi,{default:()=>Si});var Si,$l=f({"node_modules/@webwriter/widget/messages/settings/ha.js"(){Si={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),Oi={};p(Oi,{default:()=>ji});var ji,Dl=f({"node_modules/@webwriter/widget/messages/settings/he.js"(){ji={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),Pi={};p(Pi,{default:()=>Fi});var Fi,kl=f({"node_modules/@webwriter/widget/messages/settings/hi.js"(){Fi={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),Ti={};p(Ti,{default:()=>Ni});var Ni,Bl=f({"node_modules/@webwriter/widget/messages/settings/hr.js"(){Ni={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Mi={};p(Mi,{default:()=>Li});var Li,Sl=f({"node_modules/@webwriter/widget/messages/settings/hu.js"(){Li={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),zi={};p(zi,{default:()=>Ri});var Ri,Ol=f({"node_modules/@webwriter/widget/messages/settings/hy.js"(){Ri={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),Ii={};p(Ii,{default:()=>Ui});var Ui,jl=f({"node_modules/@webwriter/widget/messages/settings/id.js"(){Ui={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),Wi={};p(Wi,{default:()=>Vi});var Vi,Pl=f({"node_modules/@webwriter/widget/messages/settings/is.js"(){Vi={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),qi={};p(qi,{default:()=>Hi});var Hi,Fl=f({"node_modules/@webwriter/widget/messages/settings/it.js"(){Hi={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),Gi={};p(Gi,{default:()=>Ki});var Ki,Tl=f({"node_modules/@webwriter/widget/messages/settings/ja.js"(){Ki={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),Ji={};p(Ji,{default:()=>Zi});var Zi,Nl=f({"node_modules/@webwriter/widget/messages/settings/jv.js"(){Zi={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),Xi={};p(Xi,{default:()=>Qi});var Qi,Ml=f({"node_modules/@webwriter/widget/messages/settings/ka.js"(){Qi={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),Yi={};p(Yi,{default:()=>es});var es,Ll=f({"node_modules/@webwriter/widget/messages/settings/kk.js"(){es={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),ts={};p(ts,{default:()=>rs});var rs,zl=f({"node_modules/@webwriter/widget/messages/settings/km.js"(){rs={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),is={};p(is,{default:()=>ss});var ss,Rl=f({"node_modules/@webwriter/widget/messages/settings/kn.js"(){ss={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),ns={};p(ns,{default:()=>as});var as,Il=f({"node_modules/@webwriter/widget/messages/settings/ko.js"(){as={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),os={};p(os,{default:()=>us});var us,Ul=f({"node_modules/@webwriter/widget/messages/settings/ku.js"(){us={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),ls={};p(ls,{default:()=>ds});var ds,Wl=f({"node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){ds={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),cs={};p(cs,{default:()=>hs});var hs,Vl=f({"node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){hs={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),ps={};p(ps,{default:()=>fs});var fs,ql=f({"node_modules/@webwriter/widget/messages/settings/ky.js"(){fs={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),vs={};p(vs,{default:()=>gs});var gs,Hl=f({"node_modules/@webwriter/widget/messages/settings/la.js"(){gs={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),ms={};p(ms,{default:()=>bs});var bs,Gl=f({"node_modules/@webwriter/widget/messages/settings/lb.js"(){bs={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),ws={};p(ws,{default:()=>ys});var ys,Kl=f({"node_modules/@webwriter/widget/messages/settings/lo.js"(){ys={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),_s={};p(_s,{default:()=>Cs});var Cs,Jl=f({"node_modules/@webwriter/widget/messages/settings/lt.js"(){Cs={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),Es={};p(Es,{default:()=>As});var As,Zl=f({"node_modules/@webwriter/widget/messages/settings/lv.js"(){As={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),xs={};p(xs,{default:()=>$s});var $s,Xl=f({"node_modules/@webwriter/widget/messages/settings/mk.js"(){$s={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ds={};p(Ds,{default:()=>ks});var ks,Ql=f({"node_modules/@webwriter/widget/messages/settings/ml.js"(){ks={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),Bs={};p(Bs,{default:()=>Ss});var Ss,Yl=f({"node_modules/@webwriter/widget/messages/settings/mn.js"(){Ss={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),Os={};p(Os,{default:()=>js});var js,ed=f({"node_modules/@webwriter/widget/messages/settings/mr.js"(){js={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),Ps={};p(Ps,{default:()=>Fs});var Fs,td=f({"node_modules/@webwriter/widget/messages/settings/ms.js"(){Fs={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),Ts={};p(Ts,{default:()=>Ns});var Ns,rd=f({"node_modules/@webwriter/widget/messages/settings/mt.js"(){Ns={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),Ms={};p(Ms,{default:()=>Ls});var Ls,id=f({"node_modules/@webwriter/widget/messages/settings/my.js"(){Ls={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),zs={};p(zs,{default:()=>Rs});var Rs,sd=f({"node_modules/@webwriter/widget/messages/settings/nb.js"(){Rs={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Is={};p(Is,{default:()=>Us});var Us,nd=f({"node_modules/@webwriter/widget/messages/settings/ne.js"(){Us={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),Ws={};p(Ws,{default:()=>Vs});var Vs,ad=f({"node_modules/@webwriter/widget/messages/settings/nl.js"(){Vs={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),qs={};p(qs,{default:()=>Hs});var Hs,od=f({"node_modules/@webwriter/widget/messages/settings/nn.js"(){Hs={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),Gs={};p(Gs,{default:()=>Ks});var Ks,ud=f({"node_modules/@webwriter/widget/messages/settings/no.js"(){Ks={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Js={};p(Js,{default:()=>Zs});var Zs,ld=f({"node_modules/@webwriter/widget/messages/settings/om.js"(){Zs={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),Xs={};p(Xs,{default:()=>Qs});var Qs,dd=f({"node_modules/@webwriter/widget/messages/settings/or.js"(){Qs={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),Ys={};p(Ys,{default:()=>en});var en,cd=f({"node_modules/@webwriter/widget/messages/settings/pa.js"(){en={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),tn={};p(tn,{default:()=>rn});var rn,hd=f({"node_modules/@webwriter/widget/messages/settings/pl.js"(){rn={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),sn={};p(sn,{default:()=>nn});var nn,pd=f({"node_modules/@webwriter/widget/messages/settings/ps.js"(){nn={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),an={};p(an,{default:()=>on});var on,fd=f({"node_modules/@webwriter/widget/messages/settings/pt.js"(){on={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),un={};p(un,{default:()=>ln});var ln,vd=f({"node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){ln={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),dn={};p(dn,{default:()=>cn});var cn,gd=f({"node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){cn={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),hn={};p(hn,{default:()=>pn});var pn,md=f({"node_modules/@webwriter/widget/messages/settings/ro.js"(){pn={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),fn={};p(fn,{default:()=>vn});var vn,bd=f({"node_modules/@webwriter/widget/messages/settings/ru.js"(){vn={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),gn={};p(gn,{default:()=>mn});var mn,wd=f({"node_modules/@webwriter/widget/messages/settings/si.js"(){mn={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),bn={};p(bn,{default:()=>wn});var wn,yd=f({"node_modules/@webwriter/widget/messages/settings/sk.js"(){wn={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),yn={};p(yn,{default:()=>_n});var _n,_d=f({"node_modules/@webwriter/widget/messages/settings/sl.js"(){_n={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),Cn={};p(Cn,{default:()=>En});var En,Cd=f({"node_modules/@webwriter/widget/messages/settings/so.js"(){En={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),An={};p(An,{default:()=>xn});var xn,Ed=f({"node_modules/@webwriter/widget/messages/settings/sq.js"(){xn={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),$n={};p($n,{default:()=>Dn});var Dn,Ad=f({"node_modules/@webwriter/widget/messages/settings/sr.js"(){Dn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),kn={};p(kn,{default:()=>Bn});var Bn,xd=f({"node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){Bn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Sn={};p(Sn,{default:()=>On});var On,$d=f({"node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){On={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),jn={};p(jn,{default:()=>Pn});var Pn,Dd=f({"node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){Pn={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Fn={};p(Fn,{default:()=>Tn});var Tn,kd=f({"node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){Tn={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Nn={};p(Nn,{default:()=>Mn});var Mn,Bd=f({"node_modules/@webwriter/widget/messages/settings/sv.js"(){Mn={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),Ln={};p(Ln,{default:()=>zn});var zn,Sd=f({"node_modules/@webwriter/widget/messages/settings/sw.js"(){zn={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),Rn={};p(Rn,{default:()=>In});var In,Od=f({"node_modules/@webwriter/widget/messages/settings/ta.js"(){In={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),Un={};p(Un,{default:()=>Wn});var Wn,jd=f({"node_modules/@webwriter/widget/messages/settings/te.js"(){Wn={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),Vn={};p(Vn,{default:()=>qn});var qn,Pd=f({"node_modules/@webwriter/widget/messages/settings/tg.js"(){qn={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),Hn={};p(Hn,{default:()=>Gn});var Gn,Fd=f({"node_modules/@webwriter/widget/messages/settings/th.js"(){Gn={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),Kn={};p(Kn,{default:()=>Jn});var Jn,Td=f({"node_modules/@webwriter/widget/messages/settings/ti.js"(){Jn={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),Zn={};p(Zn,{default:()=>Xn});var Xn,Nd=f({"node_modules/@webwriter/widget/messages/settings/tk.js"(){Xn={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),Qn={};p(Qn,{default:()=>Yn});var Yn,Md=f({"node_modules/@webwriter/widget/messages/settings/tpi.js"(){Yn={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),ea={};p(ea,{default:()=>ta});var ta,Ld=f({"node_modules/@webwriter/widget/messages/settings/tr.js"(){ta={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),ra={};p(ra,{default:()=>ia});var ia,zd=f({"node_modules/@webwriter/widget/messages/settings/uk.js"(){ia={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),sa={};p(sa,{default:()=>na});var na,Rd=f({"node_modules/@webwriter/widget/messages/settings/ur.js"(){na={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),aa={};p(aa,{default:()=>oa});var oa,Id=f({"node_modules/@webwriter/widget/messages/settings/uz.js"(){oa={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),ua={};p(ua,{default:()=>la});var la,Ud=f({"node_modules/@webwriter/widget/messages/settings/vi.js"(){la={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),da={};p(da,{default:()=>ca});var ca,Wd=f({"node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){ca={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),ha={};p(ha,{default:()=>pa});var pa,Vd=f({"node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){pa={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),fa={};p(fa,{default:()=>va});var va,qd=f({"node_modules/@webwriter/widget/messages/settings/zh.js"(){va={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),ga={};p(ga,{default:()=>ma});var ma,Hd=f({"node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){ma={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),ba={};p(ba,{default:()=>wa});var wa,Gd=f({"node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){wa={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Oe=globalThis,dt=Oe.ShadowRoot&&(Oe.ShadyCSS===void 0||Oe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ct=Symbol(),ya=new WeakMap,_a=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==ct)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(dt&&e===void 0){const r=t!==void 0&&t.length===1;r&&(e=ya.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&ya.set(t,e))}return e}toString(){return this.cssText}},Kd=e=>new _a(typeof e=="string"?e:e+"",void 0,ct),H=(e,...t)=>{const r=e.length===1?e[0]:t.reduce((i,s,n)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[n+1],e[0]);return new _a(r,e,ct)},Ca=(e,t)=>{if(dt)e.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of t){const i=document.createElement("style"),s=Oe.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=r.cssText,e.appendChild(i)}},Ea=dt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let r="";for(const i of t.cssRules)r+=i.cssText;return Kd(r)})(e):e,{is:Jd,defineProperty:Zd,getOwnPropertyDescriptor:Xd,getOwnPropertyNames:Qd,getOwnPropertySymbols:Yd,getPrototypeOf:ec}=Object,je=globalThis,Aa=je.trustedTypes,tc=Aa?Aa.emptyScript:"",rc=je.reactiveElementPolyfillSupport,fe=(e,t)=>e,Pe={toAttribute(e,t){switch(t){case Boolean:e=e?tc:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},ht=(e,t)=>!Jd(e,t),xa={attribute:!0,type:String,converter:Pe,reflect:!1,useDefault:!1,hasChanged:ht};Symbol.metadata??=Symbol("metadata"),je.litPropertyMetadata??=new WeakMap;var ne=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=xa){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const r=Symbol(),i=this.getPropertyDescriptor(e,r,t);i!==void 0&&Zd(this.prototype,e,i)}}static getPropertyDescriptor(e,t,r){const{get:i,set:s}=Xd(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){const a=i?.call(this);s?.call(this,n),this.requestUpdate(e,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??xa}static _$Ei(){if(this.hasOwnProperty(fe("elementProperties")))return;const e=ec(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(fe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(fe("properties"))){const t=this.properties,r=[...Qd(t),...Yd(t)];for(const i of r)this.createProperty(i,t[i])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[r,i]of t)this.elementProperties.set(r,i)}this._$Eh=new Map;for(const[t,r]of this.elementProperties){const i=this._$Eu(t,r);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const r=new Set(e.flat(1/0).reverse());for(const i of r)t.unshift(Ea(i))}else e!==void 0&&t.push(Ea(e));return t}static _$Eu(e,t){const r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ca(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){const r=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,r);if(i!==void 0&&r.reflect===!0){const s=(r.converter?.toAttribute!==void 0?r.converter:Pe).toAttribute(t,r.type);this._$Em=e,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(e,t){const r=this.constructor,i=r._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const s=r.getPropertyOptions(i),n=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Pe;this._$Em=i;const a=n.fromAttribute(t,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,t,r,i=!1,s){if(e!==void 0){const n=this.constructor;if(i===!1&&(s=this[e]),r??=n.getPropertyOptions(e),!((r.hasChanged??ht)(s,t)||r.useDefault&&r.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:i,wrapped:s},n){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),s!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[i,s]of r){const{wrapped:n}=s,a=this[i];n!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};ne.elementStyles=[],ne.shadowRootOptions={mode:"open"},ne[fe("elementProperties")]=new Map,ne[fe("finalized")]=new Map,rc?.({ReactiveElement:ne}),(je.reactiveElementVersions??=[]).push("2.1.2");var pt=globalThis,$a=e=>e,Fe=pt.trustedTypes,Da=Fe?Fe.createPolicy("lit-html",{createHTML:e=>e}):void 0,ft="$lit$",z=`lit$${Math.random().toFixed(9).slice(2)}$`,vt="?"+z,ic=`<${vt}>`,G=document,ve=()=>G.createComment(""),ge=e=>e===null||typeof e!="object"&&typeof e!="function",gt=Array.isArray,ka=e=>gt(e)||typeof e?.[Symbol.iterator]=="function",mt=`[ 	
\f\r]`,me=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ba=/-->/g,Sa=/>/g,K=RegExp(`>|${mt}(?:([^\\s"'>=/]+)(${mt}*=${mt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Oa=/'/g,ja=/"/g,Pa=/^(?:script|style|textarea|title)$/i,bt=e=>(t,...r)=>({_$litType$:e,strings:t,values:r}),m=bt(1),Fa=bt(2),sc=bt(3),F=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Ta=new WeakMap,J=G.createTreeWalker(G,129);function Na(e,t){if(!gt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Da!==void 0?Da.createHTML(t):t}var Ma=(e,t)=>{const r=e.length-1,i=[];let s,n=t===2?"<svg>":t===3?"<math>":"",a=me;for(let o=0;o<r;o++){const u=e[o];let d,v,l=-1,h=0;for(;h<u.length&&(a.lastIndex=h,v=a.exec(u),v!==null);)h=a.lastIndex,a===me?v[1]==="!--"?a=Ba:v[1]!==void 0?a=Sa:v[2]!==void 0?(Pa.test(v[2])&&(s=RegExp("</"+v[2],"g")),a=K):v[3]!==void 0&&(a=K):a===K?v[0]===">"?(a=s??me,l=-1):v[1]===void 0?l=-2:(l=a.lastIndex-v[2].length,d=v[1],a=v[3]===void 0?K:v[3]==='"'?ja:Oa):a===ja||a===Oa?a=K:a===Ba||a===Sa?a=me:(a=K,s=void 0);const c=a===K&&e[o+1].startsWith("/>")?" ":"";n+=a===me?u+ic:l>=0?(i.push(d),u.slice(0,l)+ft+u.slice(l)+z+c):u+z+(l===-2?o:c)}return[Na(e,n+(e[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},wt=class Ru{constructor({strings:t,_$litType$:r},i){let s;this.parts=[];let n=0,a=0;const o=t.length-1,u=this.parts,[d,v]=Ma(t,r);if(this.el=Ru.createElement(d,i),J.currentNode=this.el.content,r===2||r===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(s=J.nextNode())!==null&&u.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(const l of s.getAttributeNames())if(l.endsWith(ft)){const h=v[a++],c=s.getAttribute(l).split(z),g=/([.?@])?(.*)/.exec(h);u.push({type:1,index:n,name:g[2],strings:c,ctor:g[1]==="."?za:g[1]==="?"?Ra:g[1]==="@"?Ia:be}),s.removeAttribute(l)}else l.startsWith(z)&&(u.push({type:6,index:n}),s.removeAttribute(l));if(Pa.test(s.tagName)){const l=s.textContent.split(z),h=l.length-1;if(h>0){s.textContent=Fe?Fe.emptyScript:"";for(let c=0;c<h;c++)s.append(l[c],ve()),J.nextNode(),u.push({type:2,index:++n});s.append(l[h],ve())}}}else if(s.nodeType===8)if(s.data===vt)u.push({type:2,index:n});else{let l=-1;for(;(l=s.data.indexOf(z,l+1))!==-1;)u.push({type:7,index:n}),l+=z.length-1}n++}}static createElement(t,r){const i=G.createElement("template");return i.innerHTML=t,i}};function Z(e,t,r=e,i){if(t===F)return t;let s=i!==void 0?r._$Co?.[i]:r._$Cl;const n=ge(t)?void 0:t._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(e),s._$AT(e,r,i)),i!==void 0?(r._$Co??=[])[i]=s:r._$Cl=s),s!==void 0&&(t=Z(e,s._$AS(e,t.values),s,i)),t}var La=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:r}=this._$AD,i=(e?.creationScope??G).importNode(t,!0);J.currentNode=i;let s=J.nextNode(),n=0,a=0,o=r[0];for(;o!==void 0;){if(n===o.index){let u;o.type===2?u=new Te(s,s.nextSibling,this,e):o.type===1?u=new o.ctor(s,o.name,o.strings,this,e):o.type===6&&(u=new Ua(s,this,e)),this._$AV.push(u),o=r[++a]}n!==o?.index&&(s=J.nextNode(),n++)}return J.currentNode=G,i}p(e){let t=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},Te=class Iu{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,r,i,s){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&t?.nodeType===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=Z(this,t,r),ge(t)?t===b||t==null||t===""?(this._$AH!==b&&this._$AR(),this._$AH=b):t!==this._$AH&&t!==F&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ka(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==b&&ge(this._$AH)?this._$AA.nextSibling.data=t:this.T(G.createTextNode(t)),this._$AH=t}$(t){const{values:r,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=wt.createElement(Na(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(r);else{const n=new La(s,this),a=n.u(this.options);n.p(r),this.T(a),this._$AH=n}}_$AC(t){let r=Ta.get(t.strings);return r===void 0&&Ta.set(t.strings,r=new wt(t)),r}k(t){gt(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let i,s=0;for(const n of t)s===r.length?r.push(i=new Iu(this.O(ve()),this.O(ve()),this,this.options)):i=r[s],i._$AI(n),s++;s<r.length&&(this._$AR(i&&i._$AB.nextSibling,s),r.length=s)}_$AR(t=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);t!==this._$AB;){const i=$a(t).nextSibling;$a(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},be=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,i,s){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=b}_$AI(e,t=this,r,i){const s=this.strings;let n=!1;if(s===void 0)e=Z(this,e,t,0),n=!ge(e)||e!==this._$AH&&e!==F,n&&(this._$AH=e);else{const a=e;let o,u;for(e=s[0],o=0;o<s.length-1;o++)u=Z(this,a[r+o],t,o),u===F&&(u=this._$AH[o]),n||=!ge(u)||u!==this._$AH[o],u===b?e=b:e!==b&&(e+=(u??"")+s[o+1]),this._$AH[o]=u}n&&!i&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},za=class extends be{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}},Ra=class extends be{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}},Ia=class extends be{constructor(e,t,r,i,s){super(e,t,r,i,s),this.type=5}_$AI(e,t=this){if((e=Z(this,e,t,0)??b)===F)return;const r=this._$AH,i=e===b&&r!==b||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,s=e!==b&&(r===b||i);i&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ua=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){Z(this,e)}},nc={M:ft,P:z,A:vt,C:1,L:Ma,R:La,D:ka,V:Z,I:Te,H:be,N:Ra,U:Ia,B:za,F:Ua},ac=pt.litHtmlPolyfillSupport;ac?.(wt,Te),(pt.litHtmlVersions??=[]).push("3.3.3");var oc=(e,t,r)=>{const i=r?.renderBefore??t;let s=i._$litPart$;if(s===void 0){const n=r?.renderBefore??null;i._$litPart$=s=new Te(t.insertBefore(ve(),n),n,void 0,r??{})}return s._$AI(e),s},yt=globalThis,X=class extends ne{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=oc(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}};X._$litElement$=!0,X.finalized=!0,yt.litElementHydrateSupport?.({LitElement:X});var uc=yt.litElementPolyfillSupport;uc?.({LitElement:X}),(yt.litElementVersions??=[]).push("4.2.2");function Wa(e,t){return Object.is(e,t)}var k=null,we=!1,Ne=1,Me=Symbol("SIGNAL");function ae(e){const t=k;return k=e,t}function lc(){return k}function dc(){return we}var _t={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Le(e){if(we)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(k===null)return;k.consumerOnSignalRead(e);const t=k.nextProducerIndex++;if(oe(k),t<k.producerNode.length&&k.producerNode[t]!==e&&Ct(k)){const r=k.producerNode[t];ze(r,k.producerIndexOfThis[t])}k.producerNode[t]!==e&&(k.producerNode[t]=e,k.producerIndexOfThis[t]=Ct(k)?Ha(e,k,t):0),k.producerLastReadVersion[t]=e.version}function cc(){Ne++}function Va(e){if(!(!e.dirty&&e.lastCleanEpoch===Ne)){if(!e.producerMustRecompute(e)&&!gc(e)){e.dirty=!1,e.lastCleanEpoch=Ne;return}e.producerRecomputeValue(e),e.dirty=!1,e.lastCleanEpoch=Ne}}function qa(e){if(e.liveConsumerNode===void 0)return;const t=we;we=!0;try{for(const r of e.liveConsumerNode)r.dirty||pc(r)}finally{we=t}}function hc(){return k?.consumerAllowSignalWrites!==!1}function pc(e){e.dirty=!0,qa(e),e.consumerMarkedDirty?.call(e.wrapper??e)}function fc(e){return e&&(e.nextProducerIndex=0),ae(e)}function vc(e,t){if(ae(t),!(!e||e.producerNode===void 0||e.producerIndexOfThis===void 0||e.producerLastReadVersion===void 0)){if(Ct(e))for(let r=e.nextProducerIndex;r<e.producerNode.length;r++)ze(e.producerNode[r],e.producerIndexOfThis[r]);for(;e.producerNode.length>e.nextProducerIndex;)e.producerNode.pop(),e.producerLastReadVersion.pop(),e.producerIndexOfThis.pop()}}function gc(e){oe(e);for(let t=0;t<e.producerNode.length;t++){const r=e.producerNode[t],i=e.producerLastReadVersion[t];if(i!==r.version||(Va(r),i!==r.version))return!0}return!1}function Ha(e,t,r){if(Et(e),oe(e),e.liveConsumerNode.length===0){e.watched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)e.producerIndexOfThis[i]=Ha(e.producerNode[i],e,i)}return e.liveConsumerIndexOfThis.push(r),e.liveConsumerNode.push(t)-1}function ze(e,t){if(Et(e),oe(e),typeof ngDevMode<"u"&&ngDevMode&&t>=e.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${t} is out of bounds of ${e.liveConsumerNode.length} consumers)`);if(e.liveConsumerNode.length===1){e.unwatched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)ze(e.producerNode[i],e.producerIndexOfThis[i])}const r=e.liveConsumerNode.length-1;if(e.liveConsumerNode[t]=e.liveConsumerNode[r],e.liveConsumerIndexOfThis[t]=e.liveConsumerIndexOfThis[r],e.liveConsumerNode.length--,e.liveConsumerIndexOfThis.length--,t<e.liveConsumerNode.length){const i=e.liveConsumerIndexOfThis[t],s=e.liveConsumerNode[t];oe(s),s.producerIndexOfThis[i]=t}}function Ct(e){return e.consumerIsAlwaysLive||(e?.liveConsumerNode?.length??0)>0}function oe(e){e.producerNode??=[],e.producerIndexOfThis??=[],e.producerLastReadVersion??=[]}function Et(e){e.liveConsumerNode??=[],e.liveConsumerIndexOfThis??=[]}function Ga(e){if(Va(e),Le(e),e.value===$t)throw e.error;return e.value}function mc(e){const t=Object.create(bc);t.computation=e;const r=()=>Ga(t);return r[Me]=t,r}var At=Symbol("UNSET"),xt=Symbol("COMPUTING"),$t=Symbol("ERRORED"),bc={..._t,value:At,dirty:!0,error:null,equal:Wa,producerMustRecompute(e){return e.value===At||e.value===xt},producerRecomputeValue(e){if(e.value===xt)throw new Error("Detected cycle in computations.");const t=e.value;e.value=xt;const r=fc(e);let i,s=!1;try{i=e.computation.call(e.wrapper),s=t!==At&&t!==$t&&e.equal.call(e.wrapper,t,i)}catch(n){i=$t,e.error=n}finally{vc(e,r)}if(s){e.value=t;return}e.value=i,e.version++}};function wc(){throw new Error}var yc=wc;function _c(){yc()}function Cc(e){const t=Object.create(xc);t.value=e;const r=()=>(Le(t),t.value);return r[Me]=t,r}function Ec(){return Le(this),this.value}function Ac(e,t){hc()||_c(),e.equal.call(e.wrapper,e.value,t)||(e.value=t,$c(e))}var xc={..._t,equal:Wa,value:void 0};function $c(e){e.version++,cc(),qa(e)}var S=Symbol("node"),D;(e=>{class t{[S];#e(){}static{e.isState=s=>typeof s=="object"&&#e in s}constructor(s,n={}){const o=Cc(s)[Me];if(this[S]=o,o.wrapper=this,n){const u=n.equals;u&&(o.equal=u),o.watched=n[e.subtle.watched],o.unwatched=n[e.subtle.unwatched]}}get(){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return Ec.call(this[S])}set(s){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(dc())throw new Error("Writes to signals not permitted during Watcher callback");const n=this[S];Ac(n,s)}}e.State=t;class r{[S];#e(){}static{e.isComputed=s=>typeof s=="object"&&#e in s}constructor(s,n){const o=mc(s)[Me];if(o.consumerAllowSignalWrites=!0,this[S]=o,o.wrapper=this,n){const u=n.equals;u&&(o.equal=u),o.watched=n[e.subtle.watched],o.unwatched=n[e.subtle.unwatched]}}get(){if(!(0,e.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return Ga(this[S])}}e.Computed=r,(i=>{function s(l){let h,c=null;try{c=ae(null),h=l()}finally{ae(c)}return h}i.untrack=s;function n(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return l[S].producerNode?.map(h=>h.wrapper)??[]}i.introspectSources=n;function a(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called introspectSinks without a Signal argument");return l[S].liveConsumerNode?.map(h=>h.wrapper)??[]}i.introspectSinks=a;function o(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called hasSinks without a Signal argument");const h=l[S].liveConsumerNode;return h?h.length>0:!1}i.hasSinks=o;function u(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called hasSources without a Computed or Watcher argument");const h=l[S].producerNode;return h?h.length>0:!1}i.hasSources=u;class d{[S];#e(){}static{e.isWatcher=h=>#e in h}constructor(h){let c=Object.create(_t);c.wrapper=this,c.consumerMarkedDirty=h,c.consumerIsAlwaysLive=!0,c.consumerAllowSignalWrites=!1,c.producerNode=[],this[S]=c}#t(h){for(const c of h)if(!(0,e.isComputed)(c)&&!(0,e.isState)(c))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...h){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(h);const c=this[S];c.dirty=!1;const g=ae(c);for(const w of h)Le(w[S]);ae(g)}unwatch(...h){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(h);const c=this[S];oe(c);for(let g=c.producerNode.length-1;g>=0;g--)if(h.includes(c.producerNode[g].wrapper)){ze(c.producerNode[g],c.producerIndexOfThis[g]);const w=c.producerNode.length-1;if(c.producerNode[g]=c.producerNode[w],c.producerIndexOfThis[g]=c.producerIndexOfThis[w],c.producerNode.length--,c.producerIndexOfThis.length--,c.nextProducerIndex--,g<c.producerNode.length){const C=c.producerIndexOfThis[g],_=c.producerNode[g];Et(_),_.liveConsumerIndexOfThis[C]=g}}}getPending(){if(!(0,e.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[S].producerNode.filter(c=>c.dirty).map(c=>c.wrapper)}}i.Watcher=d;function v(){return lc()?.wrapper}i.currentComputed=v,i.watched=Symbol("watched"),i.unwatched=Symbol("unwatched")})(e.subtle||(e.subtle={}))})(D||(D={}));var Dt=!1,Ka=new D.subtle.Watcher(()=>{Dt||(Dt=!0,queueMicrotask(()=>{Dt=!1;for(const e of Ka.getPending())e.get();Ka.watch()}))}),Dc=Symbol("SignalWatcherBrand"),kc=new FinalizationRegistry(e=>{e.unwatch(...D.subtle.introspectSources(e))}),Ja=new WeakMap;function Bc(e){return e[Dc]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),e):class extends e{constructor(){super(...arguments),this._$St=new Map,this._$So=new D.State(0),this._$Si=!1}_$Sl(){var t,r;const i=[],s=[];this._$St.forEach((a,o)=>{(a?.beforeUpdate?i:s).push(o)});const n=(t=this.h)===null||t===void 0?void 0:t.getPending().filter(a=>a!==this._$Su&&!this._$St.has(a));i.forEach(a=>a.get()),(r=this._$Su)===null||r===void 0||r.get(),n.forEach(a=>a.get()),s.forEach(a=>a.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new D.Computed(()=>{this._$So.get(),super.performUpdate()});const t=this.h=new D.subtle.Watcher(function(){const r=Ja.get(this);r!==void 0&&(r._$Si===!1&&(new Set(this.getPending()).has(r._$Su)?r.requestUpdate():r._$Sv()),this.watch())});Ja.set(t,this),kc.register(this,t),t.watch(this._$Su),t.watch(...Array.from(this._$St).map(([r])=>r))}_$Sp(){if(this.h===void 0)return;let t=!1;this.h.unwatch(...D.subtle.introspectSources(this.h).filter(r=>{var i;const s=((i=this._$St.get(r))===null||i===void 0?void 0:i.manualDispose)!==!0;return s&&this._$St.delete(r),t||(t=!s),s})),t||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(t,r){var i;this._$S_();const s=new D.Computed(()=>{t()});return this.h.watch(s),this._$St.set(s,r),(i=r?.beforeUpdate)!==null&&i!==void 0&&i?D.subtle.untrack(()=>s.get()):this.updateComplete.then(()=>D.subtle.untrack(()=>s.get())),()=>{this._$St.delete(s),this.h.unwatch(s),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var R={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Re=e=>(...t)=>({_$litDirective$:e,values:t}),Ie=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,r){this._$Ct=e,this._$AM=t,this._$Ci=r}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:Sc}=nc,Za=e=>e,Oc=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Xa=e=>e.strings===void 0,Qa=()=>document.createComment(""),ye=(e,t,r)=>{const i=e._$AA.parentNode,s=t===void 0?e._$AB:t._$AA;if(r===void 0){const n=i.insertBefore(Qa(),s),a=i.insertBefore(Qa(),s);r=new Sc(n,a,e,e.options)}else{const n=r._$AB.nextSibling,a=r._$AM,o=a!==e;if(o){let u;r._$AQ?.(e),r._$AM=e,r._$AP!==void 0&&(u=e._$AU)!==a._$AU&&r._$AP(u)}if(n!==s||o){let u=r._$AA;for(;u!==n;){const d=Za(u).nextSibling;Za(i).insertBefore(u,s),u=d}}}return r},Q=(e,t,r=e)=>(e._$AI(t,r),e),jc={},Ya=(e,t=jc)=>e._$AH=t,Pc=e=>e._$AH,kt=e=>{e._$AR(),e._$AA.remove()},_e=(e,t)=>{const r=e._$AN;if(r===void 0)return!1;for(const i of r)i._$AO?.(t,!1),_e(i,t);return!0},Ue=e=>{let t,r;do{if((t=e._$AM)===void 0)break;r=t._$AN,r.delete(e),e=t}while(r?.size===0)},eo=e=>{for(let t;t=e._$AM;e=t){let r=t._$AN;if(r===void 0)t._$AN=r=new Set;else if(r.has(e))break;r.add(e),Nc(t)}};function Fc(e){this._$AN!==void 0?(Ue(this),this._$AM=e,eo(this)):this._$AM=e}function Tc(e,t=!1,r=0){const i=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(t)if(Array.isArray(i))for(let n=r;n<i.length;n++)_e(i[n],!1),Ue(i[n]);else i!=null&&(_e(i,!1),Ue(i));else _e(this,e)}var Nc=e=>{e.type==R.CHILD&&(e._$AP??=Tc,e._$AQ??=Fc)},Mc=class extends Ie{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,r){super._$AT(e,t,r),eo(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(_e(this,e),Ue(this))}setValue(e){if(Xa(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},Bt=!1,St=new D.subtle.Watcher(async()=>{Bt||(Bt=!0,queueMicrotask(()=>{Bt=!1;for(const e of St.getPending())e.get();St.watch()}))}),Lc=class extends Mc{_$S_(){var e,t;this._$Sm===void 0&&(this._$Sj=new D.Computed(()=>{var r;const i=(r=this._$SW)===null||r===void 0?void 0:r.get();return this.setValue(i),i}),this._$Sm=(t=(e=this._$Sk)===null||e===void 0?void 0:e.h)!==null&&t!==void 0?t:St,this._$Sm.watch(this._$Sj),D.subtle.untrack(()=>{var r;return(r=this._$Sj)===null||r===void 0?void 0:r.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(e){return D.subtle.untrack(()=>e.get())}update(e,[t]){var r,i;return(r=this._$Sk)!==null&&r!==void 0||(this._$Sk=(i=e.options)===null||i===void 0?void 0:i.host),t!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=t,this._$S_(),D.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},zc=Re(Lc),to=e=>(t,...r)=>e(t,...r.map(i=>i instanceof D.State||i instanceof D.Computed?zc(i):i)),qh=to(m),Hh=to(Fa),Gh=D.State,Kh=D.Computed;function ro(e,t){return new Promise(r=>{let i=!1;const s=a=>{i||(i=!0,r(a))},n=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:t?.media,accept:t?.accept,resolve:s}});e.dispatchEvent(n),n.defaultPrevented||s(null)})}var We=e=>typeof e=="number"&&Number.isFinite(e),Ve=e=>typeof e=="string",io=e=>typeof e=="boolean",so=e=>Array.isArray(e)&&e.every(We),no=e=>{if(!e||typeof e!="object")return!1;const{columns:t,rows:r}=e;return Array.isArray(t)&&t.every(Ve)&&Array.isArray(r)&&r.every(i=>Array.isArray(i)&&i.every(s=>s===null||Ve(s)||We(s)))},ao={number:We,string:Ve,boolean:io,series:so,table:no};function Rc(e,t){return Object.hasOwn(ao,e)&&ao[e](t)}function Ic(e,t){const{accepts:r}=e;return!Array.isArray(r)||!r.length?!0:typeof t=="string"&&r.includes(t)}var oo=["label","description","placeholder","confirm","disabledReason"],uo=["hidden","disabled","readOnly"],Uc={hidden:!1,disabled:!0,readOnly:!0},lo=["options","children"];function Ot(e){if(!e||typeof e!="object")return!1;const t=e;return oo.some(r=>typeof t[r]=="function")||uo.some(r=>typeof t[r]=="function")||lo.some(r=>Array.isArray(t[r])&&t[r].some(Ot))}function co(e,t){if(!Ot(t))return t;const r={...t};for(const i of oo)if(typeof r[i]=="function")try{r[i]=r[i](e)}catch{r[i]=void 0}for(const i of uo)if(typeof r[i]=="function"){let s;try{s=r[i](e)}catch{s=Uc[i]}r[i]=s===void 0?void 0:!!s}for(const i of lo)Array.isArray(r[i])&&(r[i]=r[i].map(s=>co(e,s)));return r}function ho(e){return!!e&&typeof e=="object"&&Object.values(e).some(Ot)}function qe(e,t){return ho(t)?Object.fromEntries(Object.entries(t).map(([r,i])=>[r,co(e,i)])):t}var Wc=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function jt(e){const t=e.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(t)&&!Wc.has(t)}var He=new WeakMap,po=["datapending","datachange","dataerror","datarelease"],fo=["contenteditable","lang","shared","id","standalone"];function Pt(e){for(let t=e;t;){const r=t.closest("[lang]");if(r)return r.getAttribute("lang")??"";const i=t.getRootNode();t=i instanceof ShadowRoot?i.host:null}return""}var Vc=class{constructor(e,t={}){this.host=e,this.callbacks=t}#e;#t;#r;#n=new Set;#o;get lang(){return this.callbacks.language?.()??Pt(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(e){e===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",e)}getSnapshot=()=>{const e=this.dataBlock,t=this.#o,r=Object.fromEntries((this.callbacks.attributes?.()??[]).map(n=>[n,this.host.getAttribute(n)])),i=t&&Object.keys(r).length===Object.keys(t.attributes).length&&Object.entries(r).every(([n,a])=>t.attributes[n]===a),s={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:i?t.attributes:Object.freeze(r),data:e?.textContent??null,dataType:this.#m(e),dataBlock:e,dataSlot:e?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#E(e),dataError:this.#p};return t&&Object.entries(s).every(([n,a])=>t[n]===a)?t:this.#o=Object.freeze(s)};subscribe=e=>(this.#n.add(e),()=>{this.#n.delete(e)});#i(e,t){this.callbacks.update?.(e,t),this.#n.forEach(r=>r())}attributeChanged(e,t,r){t!==r&&(e==="lang"||e==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(e)&&this.#i(e,t)):e==="shared"||e==="id"?(this.#d=null,this.host.isConnected?this.#g():this.callbacks.attributes?.().includes(e)&&this.#i(e,t)):this.#i(e,t))}contextChanged(){const e=this.lang,t=this.editable;if(e!==this.#t){const r=this.#t;this.#t=e,this.#i("lang",r)}if(t!==this.#r){const r=this.#r;this.#r=t,this.#i("editable",r)}}get dataBlock(){const e=Array.from(this.host.children).filter(t=>t.namespaceURI==="http://www.w3.org/1999/xhtml"&&t.localName==="script"&&jt(t.type)&&!t.hasAttribute("src"));return e.find(t=>this.#s(t))??e[0]??null}#s(e){return!!e&&e.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(e.type)}#a(e){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),e?.type,e?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(t=>t.nodeType===7&&t.nodeName==="ww-grouping").map(t=>t.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#m(this.dataBlock)}#m(e){return e?.type??this.host.constructor.dataType}#u;#f;#d=null;#C;#c=!1;#v;#h="local";#l=!1;#b;#p=null;get dataReady(){return this.#E(this.dataBlock)}#E(e){if(!this.host.isConnected)return!1;if(!this.#s(e))return!0;const t=this.#a(e);return e===this.#u&&this.#f===t&&(!this.#c||e===this.#d&&this.#C===t)}#y(e=this.dataBlock){return{block:e,mode:this.#h}}#g(){if(!(!this.host.isConnected||this.#l)){this.#l=!0;try{const e=this.dataBlock,t=this.#a(e);if(e!==this.#u||t!==this.#f){if(this.#u=e,this.#f=t,this.#d=null,this.#p=null,this.#c=!1,this.#h="local",this.#s(e)){const r=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,i=new r("datarequest",{bubbles:!0,cancelable:!0});e.dispatchEvent(i)||(this.#c=!0)}this.#c||this.#w("local")}else!this.#c&&this.data!==this.#v&&this.#w("local");this.#i("data")}finally{this.#l=!1}}}#w(e){this.#h=e,this.#d=this.dataBlock,this.#C=this.#a(this.#d),this.#v=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#y()),this.#i("data")}#A=e=>{const t=this.dataBlock;if(!this.host.isConnected||!t||e.target!==t||!this.#s(t))return;if(e.type==="datarelease"){this.#u=void 0,this.#g();return}const r=e.detail;this.#c=!0,this.#u=t,this.#f=this.#a(t),r?.mode?this.#h=r.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),e.type==="datachange"?this.#w(this.#h):(e.type==="datapending"?(this.#d=null,this.#p=null,this.callbacks.dataPending?.(this.#y(t))):(this.#p=new Error(r?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#y(t))),this.#i("data"))};setData(e,t,r={}){if(!jt(e))throw new TypeError(`'${e}' is not a data block type`);if(Object.keys(r).some(a=>a.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#g();const i=this.dataBlock;if(i&&this.#c&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const s=e==="application/json"?t.replace(/</g,"\\u003c"):t;if(/<\/script[\s/>]/i.test(s))throw new TypeError("Data blocks cannot contain a closing script tag");const n=i??this.host.ownerDocument.createElement("script");for(const[a,o]of Object.entries(r))n.setAttribute(a,o);n.type=e,n.textContent=s,i||this.host.append(n),this.#i("data")}connect(){const{host:e}=this;if(this.#e)return;const t=this.#e=e.ownerDocument,r=t.defaultView?.MutationObserver??MutationObserver;let i=He.get(t);if(!i){const n=new Set,a=new r(()=>n.forEach(o=>o.contextChanged()));a.observe(t.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),i={runtimes:n,observer:a},He.set(t,i)}i.runtimes.add(this),this.#t=void 0,this.contextChanged();const s=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const n of po)s.addEventListener.call(e,n,this.#A);this.#b=new r(()=>this.#g()),this.#b.observe(e,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#u=void 0,this.#g()}disconnect(){const e=this.#e;if(!e)return;this.#e=void 0,this.#b?.disconnect(),this.#b=void 0;const t=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const i of po)t.removeEventListener.call(this.host,i,this.#A);this.#d=null;const r=He.get(e);r?.runtimes.delete(this),r&&!r.runtimes.size&&(r.observer.disconnect(),He.delete(e))}},vo=Re(class extends Ie{constructor(e){if(super(e),e.type!==R.PROPERTY&&e.type!==R.ATTRIBUTE&&e.type!==R.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Xa(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===F||t===b)return t;const r=e.element,i=e.name;if(e.type===R.PROPERTY){if(t===r[i])return F}else if(e.type===R.BOOLEAN_ATTRIBUTE){if(!!t===r.hasAttribute(i))return F}else if(e.type===R.ATTRIBUTE&&r.getAttribute(i)===t+"")return F;return Ya(e),t}}),go=(e,t,r)=>{const i=new Map;for(let s=t;s<=r;s++)i.set(e[s],s);return i},qc=Re(class extends Ie{constructor(e){if(super(e),e.type!==R.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,r){let i;r===void 0?r=t:t!==void 0&&(i=t);const s=[],n=[];let a=0;for(const o of e)s[a]=i?i(o,a):a,n[a]=r(o,a),a++;return{values:n,keys:s}}render(e,t,r){return this.dt(e,t,r).values}update(e,[t,r,i]){const s=Pc(e),{values:n,keys:a}=this.dt(t,r,i);if(!Array.isArray(s))return this.ut=a,n;const o=this.ut??=[],u=[];let d,v,l=0,h=s.length-1,c=0,g=n.length-1;for(;l<=h&&c<=g;)if(s[l]===null)l++;else if(s[h]===null)h--;else if(o[l]===a[c])u[c]=Q(s[l],n[c]),l++,c++;else if(o[h]===a[g])u[g]=Q(s[h],n[g]),h--,g--;else if(o[l]===a[g])u[g]=Q(s[l],n[g]),ye(e,u[g+1],s[l]),l++,g--;else if(o[h]===a[c])u[c]=Q(s[h],n[c]),ye(e,s[l],s[h]),h--,c++;else if(d===void 0&&(d=go(a,c,g),v=go(o,l,h)),d.has(o[l]))if(d.has(o[h])){const w=v.get(a[c]),C=w!==void 0?s[w]:null;if(C===null){const _=ye(e,s[l]);Q(_,n[c]),u[c]=_}else u[c]=Q(C,n[c]),ye(e,s[l],C),s[w]=null;c++}else kt(s[h]),h--;else kt(s[l]),l++;for(;c<=g;){const w=ye(e,u[g+1]);Q(w,n[c]),u[c++]=w}for(;l<=h;){const w=s[l++];w!==null&&kt(w)}return this.ut=a,Ya(e,u),F}}),mo={};p(mo,{compatibleControl:()=>Ao,formatWidgetDuration:()=>wo,isRecord:()=>j,isWidgetFileFormat:()=>Jc,localizedText:()=>$o,matchesWidgetFileFormat:()=>Zc,parseWidgetDuration:()=>yo,readWidgetOption:()=>r0,validWidgetOptionValue:()=>i0,widgetActionRows:()=>n0,widgetActionState:()=>Yc,widgetConversionMethod:()=>a0,widgetDeclarations:()=>t0,widgetOptionAttribute:()=>Co,widgetOptionAttributeValue:()=>e0,widgetOptionControls:()=>Hc,widgetOptionDeclaration:()=>Do,widgetOptionGroupState:()=>Xc,widgetOptionState:()=>xo,widgetOptionType:()=>_o,widgetOptionTypes:()=>bo,widgetOptionValue:()=>de,widgetReferenceOption:()=>s0,widgetTreeLeaves:()=>Ge});var bo=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],Hc=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],Gc=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,Kc=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function Jc(e){return typeof e=="string"&&(Gc.test(e)||Kc.test(e))}function Zc(e,t){const r=t.toLowerCase();return r.startsWith(".")?e.name.toLowerCase().endsWith(r):e.type.split(";",1)[0].trim().toLowerCase()===r}function wo(e){if(!Number.isFinite(e)||e<0)return"";const[t,r=""]=e.toFixed(9).split("."),i=Number(t),s=Math.floor(i/3600),n=Math.floor(i/60)%60,a=r.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:n}:${String(i%60).padStart(2,"0")}${a?`.${a}`:""}`}function yo(e){const t=e.trim().split(":");if(t.length>3||!t.every((s,n)=>(n===t.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(s)))return;const r=t.map(Number);if(r.slice(1).some(s=>s>=60))return;const i=r.reduce((s,n)=>s*60+n,0);return Number.isFinite(i)?i:void 0}var j=e=>!!e&&typeof e=="object"&&!Array.isArray(e),ue=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,le=e=>typeof e=="string"?e:void 0,O=(e,t)=>{if(typeof e=="string")return e;if(!j(e))return;const r=Object.entries(e).filter(i=>typeof i[1]=="string");return $o(Object.fromEntries(r),t)},Ft=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,t=>t.toUpperCase());function _o(e){return e===Boolean?"boolean":e===Number?"number":e===Array?"array":e===Object?"object":e===String||e===void 0?"string":bo.includes(e)?e:"string"}function Co(e,t){return t.attribute===!1?null:typeof t.attribute=="string"?t.attribute:e.toLowerCase()}function de(e,t=0){return e==null||t>8?null:typeof e=="string"||typeof e=="boolean"?e:typeof e=="number"?Number.isFinite(e)?e:null:Array.isArray(e)?e.slice(0,1e3).map(r=>de(r,t+1)):j(e)&&Object.getPrototypeOf(e)===Object.prototype||j(e)&&Object.getPrototypeOf(e)===null?Object.fromEntries(Object.entries(e).slice(0,1e3).map(([r,i])=>[r,de(i,t+1)])):null}var Eo=(e,t)=>({...e.hidden===!0?{hidden:!0}:{},...e.disabled===!0?{disabled:!0}:{},...O(e.disabledReason,t)?{disabledReason:O(e.disabledReason,t)}:{}});function Xc(e,t,r){const i=j(t)?t:{};return{name:e,label:O(i.label,r)??Ft(e),...O(i.description,r)?{description:O(i.description,r)}:{},...i.collapsible===!0?{collapsible:!0}:{},...i.collapsed===!0?{collapsed:!0}:{},...i.advanced===!0?{advanced:!0}:{}}}var Ao=(e,t,r)=>e==="boolean"?t==="checkbox"||t==="switch":e==="string"?t==="language":e==="number"?t==="input"||t==="range"||t==="duration":e==="select"?t==="select"||r===!0&&t==="tree"||!r&&(t==="radio"||t==="segmented"):!1;function Qc(e,t){const r=new Set;let i=1e3;const s=(n,a=0)=>a>8?[]:n.slice(0,Math.max(0,i)).flatMap(o=>{if(i--<=0||!j(o))return[];const u=O(o.label,t)??le(o.value)??"Group",d=O(o.description,t),v={label:u,...d?{description:d}:{}};if(Array.isArray(o.children)){const l=s(o.children,a+1);return l.length?[{...v,children:l}]:[]}return typeof o.value!="string"||r.has(o.value)?[]:(r.add(o.value),[{...v,value:o.value}])});return s(e)}function Ge(e){return e.flatMap(t=>t.children?Ge(t.children):typeof t.value=="string"?[{value:t.value,label:t.label,...t.description?{description:t.description}:{}}]:[])}function xo(e,t,r,i){const s=j(t)?t:{},n=_o(s.type),a=n==="select"&&s.multiple===!0&&s.control==="tree"?Qc(Array.isArray(s.options)?s.options:[],i):void 0,o=a?Ge(a):Array.isArray(s.options)?s.options.flatMap(d=>j(d)&&typeof d.value=="string"?[{value:d.value,label:O(d.label,i)??d.value,...O(d.description,i)?{description:O(d.description,i)}:{}}]:[]):void 0,u={...Eo(s,i),name:e,type:n,label:O(s.label,i)??Ft(e),attribute:Co(e,s),value:de(r),...n==="boolean"&&s.attribute!==!1&&s.inverted===!0?{inverted:!0}:{},description:O(s.description,i),placeholder:O(s.placeholder,i),multiline:s.multiline===!0||void 0,min:ue(s.min),max:ue(s.max),step:ue(s.step),pattern:le(s.pattern),minlength:ue(s.minlength),maxlength:ue(s.maxlength),swatches:Array.isArray(s.swatches)?s.swatches.filter(d=>typeof d=="string"):void 0,media:n==="media"&&(s.media==="image"||s.media==="audio"||s.media==="video")?s.media:void 0,accept:n==="media"?le(s.accept):void 0,multiple:s.multiple===!0||void 0,choices:o,tree:a,selector:n==="reference"?le(s.selector):void 0,excludeSelf:n==="reference"&&typeof s.excludeSelf=="boolean"?s.excludeSelf:void 0,group:le(s.group),control:Ao(n,s.control,s.multiple)?s.control:void 0,unit:le(s.unit),steps:n==="number"&&Array.isArray(s.steps)?[...new Set(s.steps.filter(d=>ue(d)!==void 0))].sort((d,v)=>d-v):void 0,readOnly:s.readOnly===!0||void 0};return Object.fromEntries(Object.entries(u).filter(([,d])=>d!==void 0))}function Yc(e,t,r){const i=j(t)?t:{},s=O(i.description,r);return{name:e,label:O(i.label,r)??Ft(e),...s?{description:s}:{},...Eo(i,r),...typeof i.group=="string"?{group:i.group}:{},...typeof i.buttonGroup=="string"?{buttonGroup:i.buttonGroup}:{},...typeof i.icon=="string"?{icon:i.icon}:{},...i.intent==="default"||i.intent==="danger"?{intent:i.intent}:{},...O(i.confirm,r)?{confirm:O(i.confirm,r)}:{},...j(i.input)&&i.input.type==="file"?{input:{type:"file",...typeof i.input.accept=="string"?{accept:i.input.accept}:{},...i.input.multiple===!0?{multiple:!0}:{}}}:{}}}function e0(e,t,r=!1,i=!1){return e==="boolean"?t===!i?"":null:t===null||t===""?null:e==="object"||e==="array"||e==="select"&&r?JSON.stringify(t):String(t)}function $o(e,t){if(typeof e=="string")return e;if(!e)return;const r=t.toLowerCase(),i=Object.keys(e).find(a=>a.toLowerCase()===r),s=r.split("-")[0],n=Object.keys(e).find(a=>a.toLowerCase()===s);return i&&e[i]||n&&e[n]||e._}function t0(e,t){const r=i=>{try{const s=e[i],n=j(s)?s:e.constructor[i];return j(n)?i==="convertFrom"||i==="convertTo"?n:qe(e,n)??{}:{}}catch{return{}}};return t==="options"?{...r("dynamicOptions"),...r(t)}:r(t)}function Do(e,t,r){if(!j(r)||typeof r.attribute=="string"||r.attribute===!1)return r;let i;try{i=e.constructor.elementProperties}catch{return r}const s=i instanceof Map?i.get(t):void 0;return j(s)?typeof s.attribute=="string"||s.attribute===!1?{...r,attribute:s.attribute}:s.state===!0?{...r,attribute:!1}:r:r}function r0(e,t,r,i){const s=Do(e,t,r);let n=null;try{n=e[t]}catch{}const a=xo(t,s,n,i);if(a.inverted&&a.attribute!==null)return{...a,value:!e.hasAttribute(a.attribute)};if(n!==void 0||a.attribute===null)return a;const o=e.getAttribute(a.attribute),u=a.type==="boolean"?o!==null:a.type==="number"&&o!==null?Number(o):o;return{...a,value:de(u)}}function i0(e,t,r){if(t===null||t==="")return!0;if(e.type==="boolean")return typeof t=="boolean";if(e.type==="number")return typeof t=="number"&&Number.isFinite(t)&&(e.control!=="duration"||t>=0)&&(e.min===void 0||t>=e.min)&&(e.max===void 0||t<=e.max)&&(!e.steps?.length||e.steps.includes(t))&&(e.control!=="duration"||!e.step||e.step<=0||Math.abs((t-(e.min??0))/e.step-Math.round((t-(e.min??0))/e.step))<1e-7);if(e.type==="reference")return typeof t=="string"&&!!e.choices?.some(i=>i.value===t);if(e.type==="select"){let i=null;if(e.control==="tree")try{i=r[e.name]}catch{return!1}const s=n=>typeof n=="string"&&(e.control==="tree"?!!e.choices?.some(a=>a.value===n)||Array.isArray(i)&&i.includes(n):!e.choices?.length||e.choices.some(a=>a.value===n));return e.multiple?Array.isArray(t)&&t.every(s):s(t)}return!0}function s0(e,t,r,i,s=r){if(t.type!=="reference")return t;const n=new Map;s.querySelectorAll("[id]").forEach(a=>{a.id&&n.set(a.id,(n.get(a.id)??0)+1)});try{const a=Array.from(r.querySelectorAll(t.selector??"*")).flatMap(o=>{if(!i(o)||!o.id||n.get(o.id)!==1||t.excludeSelf!==!1&&o===e)return[];const u=o.getAttribute("aria-label")||o.getAttribute("title")||o.localName;return[{value:o.id,label:`${u} #${o.id}`}]});return{...t,choices:a,...typeof t.value=="string"&&t.value&&!a.some(o=>o.value===t.value)?{referenceMissing:!0}:{}}}catch{return{...t,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function n0(e){const t=[];for(const r of e){const i=t.at(-1);r.buttonGroup&&i?.[0].buttonGroup===r.buttonGroup?i.push(r):t.push([r])}return t}function a0(e,t){try{const r=typeof t=="string"?e[t]:t;return typeof r=="function"?r:void 0}catch{return}}var o0=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],u0=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),ko=e=>e.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function Bo(e){try{return new Intl.Locale(e).language}catch{return""}}function l0(e){const t=new Intl.DisplayNames([e],{type:"language",fallback:"none"});return t.resolvedOptions().locale.split("-")[0]===e.split("-")[0]?t.of(e):void 0}var Ke=[...o0].sort((e,t)=>e.name.localeCompare(t.name,"en",{sensitivity:"base"})).map(({code:e,name:t})=>{const r=l0(e),i=r&&ko(r)!==ko(t)&&!e.startsWith("en-")?`${t} (${r})`:t;return{value:e,label:i,description:e}}),d0=new Map(Ke.map(e=>[e.value,Bo(e.value)]));function c0(e=globalThis.navigator?.languages??[]){const t=new Set(e.map(Bo)),r=[],i=[];for(const s of Ke)(t.has(d0.get(s.value))?r:i).push(s);return!r.length||!i.length?Ke:[...r,{...i[0],dividerBefore:!0},...i.slice(1)]}function h0(e){const t=Ke.find(r=>r.value.toLowerCase()===e.toLowerCase());if(t)return t.label;try{return u0.of(e)??e}catch{return e}}var p0=globalThis.HTMLElement??class{},f0=class Uu extends p0{static observedAttributes=["label","value","placeholder","disabled"];#e;#t;#r;#n=new Map;constructor(){super();const t=this.attachShadow({mode:"open",delegatesFocus:!0}),r=this.ownerDocument,i=r.createElement("style");i.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#e=r.createElement("select"),this.#e.setAttribute("part","control"),this.#t=r.createElement("option"),this.#t.value="",this.#r=r.createElement("option"),this.#e.append(this.#t);for(const{value:s,label:n}of c0(r.defaultView?.navigator.languages)){const a=r.createElement("option");a.value=s,a.textContent=n,this.#n.set(s.toLowerCase(),s),this.#e.append(a)}this.#e.addEventListener("change",s=>{s.stopPropagation(),!this.disabled&&(this.value=this.#e.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),t.append(i,this.#e)}get label(){return this.getAttribute("label")??"Language"}set label(t){this.setAttribute("label",t)}get value(){return this.getAttribute("value")??""}set value(t){t?this.setAttribute("value",t):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(t){t===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",t)}get disabled(){return this.hasAttribute("disabled")}set disabled(t){this.toggleAttribute("disabled",t)}connectedCallback(){for(const t of Uu.observedAttributes){if(!Object.hasOwn(this,t))continue;const r=Reflect.get(this,t);Reflect.deleteProperty(this,t),Reflect.set(this,t,r)}this.#e.setAttribute("aria-label",this.label),this.#e.disabled=this.disabled,this.#t.textContent=this.placeholder,this.#o()}attributeChangedCallback(t,r,i){r!==i&&(t==="value"?this.#o():t==="label"?this.#e.setAttribute("aria-label",this.label):t==="disabled"?this.#e.disabled=this.disabled:t==="placeholder"&&(this.#t.textContent=this.placeholder))}#o(){const t=this.value,r=this.#n.get(t.toLowerCase());t&&!r?(this.#r.value=t,this.#r.textContent=h0(t),this.#t.after(this.#r)):this.#r.remove(),this.#e.value=r??t}};function v0(){const e=globalThis.customElements;e&&!e.get("ww-language-picker")&&e.define("ww-language-picker",f0)}var So=H`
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

`;function g0(e,t){if(e.type==="boolean")return t.checked;if(e.type==="select"&&e.multiple)return Array.from(t.selectedOptions,r=>r.value);if(e.type==="number"){if(!t.value.trim())return null;if(e.control!=="duration")return Number(t.value);const r=yo(t.value),i=e.step&&e.step>0?(r-(e.min??0))/e.step:0;if(r===void 0||e.min!==void 0&&r<e.min||e.max!==void 0&&r>e.max||Math.abs(i-Math.round(i))>1e-7){t.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),t.reportValidity();return}return r}if(e.type==="object"||e.type==="array"){if(!t.value.trim())return null;try{return de(JSON.parse(t.value))}catch{t.setCustomValidity("Enter valid JSON"),t.reportValidity();return}}return t.value}function Oo(e,t,r="",i){if(e.hidden)return b;const s=!!(e.disabled||e.readOnly),n=h=>{s||t(e.name,h)},a=h=>{if(s)return;const c=h.currentTarget;if("setCustomValidity"in c&&c.setCustomValidity(""),"checkValidity"in c&&!c.checkValidity()){c.reportValidity();return}const g=g0(e,c);g!==void 0&&n(g)},o=m`${e.description?m`<span class="develop-field-help">${e.description}</span>`:b}
    ${e.disabledReason&&s?m`<span class="develop-field-help">${e.disabledReason}</span>`:b}`,u=e.unit?m`<span class="widget-option-unit">${e.unit}</span>`:b,d=i?.label??m`<span class="develop-field-label" id=${`widget-${r}${e.name}`}>${e.label}</span>`;if(e.type==="boolean")return m`
    <label class="develop-field widget-option-checkbox" title=${e.disabledReason??e.description??""}>
      <input type="checkbox" class=${e.control==="switch"?"editor-switch":b} role=${e.control==="switch"?"switch":b}
        .checked=${e.value===!0} ?disabled=${s} @change=${a} />
      <span class="develop-field-label">${e.label}</span>${u}
    </label>${o}
  `;const v=e.value===null?"":typeof e.value=="object"?JSON.stringify(e.value,void 0,2):String(e.value);if(e.type==="select"&&e.control==="tree"){const h=new Set(Array.isArray(e.value)?e.value.filter(C=>typeof C=="string"):[]),c=(C,_)=>{const x=new Set(h);for(const P of C)_?x.add(P):x.delete(P);n([...x])},g=(C,_,x)=>{const P=Ge(C).map(N=>N.value),B=P.filter(N=>h.has(N)).length;return m`<label><input type="checkbox" data-tree-group=${x??b} ?data-tree-select-all=${x===void 0}
        .checked=${P.length>0&&B===P.length} .indeterminate=${B>0&&B<P.length}
        ?disabled=${s||!P.length} @click=${N=>N.stopPropagation()}
        @change=${N=>c(P,N.currentTarget.checked)} />${_}</label>`},w=C=>m`<ul>${C.map(_=>m`<li>
      ${_.children?m`<details><summary>${g(_.children,_.label,_.label)}</summary>
        ${w(_.children)}</details>`:m`<label title=${_.description??""}>
        <input type="checkbox" data-value=${_.value} .checked=${h.has(_.value)} ?disabled=${s}
          @change=${x=>c([_.value],x.currentTarget.checked)} />${_.label}</label>`}
    </li>`)}</ul>`;return m`<div class="develop-field widget-option-field">${d}
      <div class="widget-option-tree" role="group" aria-label=${e.label}>
        ${g(e.tree??[],"Select all")}${w(e.tree??[])}
      </div>${o}</div>`}if(e.type==="select"&&(e.control==="radio"||e.control==="segmented")){const h=`widget-${r}${e.name}`;return m`<div class="develop-field widget-option-field">
      ${d}
      <div class=${e.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${e.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,e.choices?.length??1))}`:b}
        role="group" aria-labelledby=${h}>
        ${(e.choices??[]).map(c=>e.control==="radio"?m`
          <label><input type="radio" name=${h} value=${c.value} .checked=${e.value===c.value}
            ?disabled=${s} @change=${()=>n(c.value)} />${c.label}</label>`:m`
          <button type="button" aria-pressed=${e.value===c.value} title=${c.description??c.label}
            ?disabled=${s} @click=${()=>n(c.value)}>${c.label}</button>`)}
      </div>${u}${o}
    </div>`}let l;if(e.type==="number"&&e.control==="duration")l=m`<input type="text" data-duration aria-label=${e.label} inputmode="decimal" .value=${typeof e.value=="number"?wo(e.value):""}
      placeholder=${e.placeholder??"m:ss"} min=${e.min??0} max=${e.max??b} step=${e.step??b}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${a} />`;else if(e.type==="reference"||e.type==="select"){const h=e.choices??[],c=!!(v&&!h.some(g=>g.value===v));l=i?m`<style-combobox .label=${e.label} .editable=${!1} .disabled=${s}
      .multiple=${!!e.multiple} .values=${Array.isArray(e.value)?e.value.map(String):[]}
      .value=${v} .placeholder=${e.placeholder??"Default"}
      .options=${[...e.multiple?[]:[{value:"",label:"Default"}],...!e.multiple&&c?[{value:v,label:e.type==="reference"?`Missing reference: #${v}`:v,disabled:e.type==="reference"}]:[],...h]}
      @combobox-change=${g=>{if(g.stopPropagation(),e.type==="reference"&&g.detail.value&&!h.some(C=>C.value===g.detail.value))return;const w=g.detail.values??[];e.multiple?n(h.length?w.filter(C=>h.some(_=>_.value===C)):w):n(g.detail.value||null)}}></style-combobox>`:m`<select aria-label=${e.label} ?multiple=${e.multiple} ?disabled=${s} @change=${a}>
      ${e.multiple?b:m`<option value="" .selected=${!v}>${e.placeholder??"Default"}</option>`}
      ${!e.multiple&&c?m`<option .value=${v} .selected=${!0} ?disabled=${e.type==="reference"}>${e.type==="reference"?`Missing reference: #${v}`:v}</option>`:b}
      ${h.map(g=>m`<option .value=${g.value}
        .selected=${Array.isArray(e.value)?e.value.includes(g.value):g.value===v}>${g.label}</option>`)}
    </select>`}else if(e.type==="number"&&e.control==="range"){const h=[...new Set(e.steps??[])].sort((w,C)=>w-C).filter(w=>(e.min===void 0||w>=e.min)&&(e.max===void 0||w<=e.max)),c=h.length>0,g=typeof e.value=="number"?e.value:e.min??h[0]??0;l=m`<input type="range" aria-label=${e.label} min=${c?0:e.min??0} max=${c?h.length-1:e.max??100}
      step=${c?1:e.step??1} .value=${String(c?Math.max(0,h.indexOf(g)):g)}
      aria-valuetext=${`${v}${e.unit?` ${e.unit}`:""}`} ?disabled=${s}
      @input=${w=>{const C=w.currentTarget;n(c?h[Number(C.value)]:Number(C.value))}} /><output>${v}</output>`}else if(i&&e.type==="number"&&e.control!=="input"){const h=e.steps?.length?e.steps:[e.min??0,(e.min??0)+(e.step??1),e.max??(e.min??0)+10*(e.step??1)],c=[...new Set(h)].filter(g=>(e.min===void 0||g>=e.min)&&(e.max===void 0||g<=e.max));l=m`<style-combobox .showValue=${!0} .label=${`${e.label}${e.unit?` (${e.unit})`:""}`} .value=${v}
      .unit=${e.unit??""} .disabled=${s} .placeholder=${e.placeholder??"Default"}
      .options=${c.map((g,w)=>({value:String(g),label:e.steps?.length?"Value":["Low","Medium","High"][w]}))}
      @combobox-change=${g=>{g.stopPropagation();const w=g.detail.value.trim(),C=Number(w),_=document.createElement("input");if(_.type="number",_.required=!0,e.min!==void 0&&(_.min=String(e.min)),e.max!==void 0&&(_.max=String(e.max)),_.step=e.step===void 0?"any":String(e.step),_.value=w,!w||Number.isFinite(C)&&_.checkValidity()&&(!e.steps?.length||e.steps.includes(C)))n(w?C:null);else{const x=g.currentTarget;x.value=v,x.close(!0)}}}></style-combobox>`}else e.type==="color"?l=i?m`<ribbon-combobox variant="color" .name=${`widget-${r}${e.name}`} .label=${e.label}
      .value=${i.safeColor(v)} .swatches=${e.swatches??[]} .disabled=${s}
      @ribbon-combobox-change=${h=>{h.stopPropagation(),n(h.detail.value||null)}}></ribbon-combobox>`:m`<input type="color" aria-label=${e.label} .value=${v}
      ?disabled=${s} @change=${a} />
      ${e.swatches?.length?m`<select aria-label=${`${e.label} presets`} ?disabled=${s} @change=${a}>
        <option value="" .selected=${!e.swatches.includes(v)}>Custom</option>
        ${e.swatches.map(h=>m`<option .value=${h} .selected=${h===v}>${h}</option>`)}
      </select>`:b}`:e.type==="media"?l=m`<div class="widget-option-media">
      <input type="url" aria-label=${e.label} .value=${v} placeholder=${e.placeholder??"https://\u2026"}
        ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${a} />
      <button type="button" class="widget-option-media-pick" ?disabled=${s}
        @click=${async h=>{const c=h.currentTarget,g=i?.pickMedia?await i.pickMedia(e):await ro(c,{media:e.media,accept:e.accept});g!==null&&!s&&n(g)}}>Choose…</button>
      ${v&&!s?m`<button type="button" class="widget-option-media-clear" @click=${()=>n(null)}>Clear</button>`:b}
    </div>`:e.type==="object"||e.type==="array"?l=m`<textarea data-json aria-label=${e.label} spellcheck="false" .value=${v} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${a}></textarea>`:e.type==="string"&&e.control==="language"?(v0(),l=m`<ww-language-picker .label=${e.label} .value=${v} .placeholder=${e.placeholder} .disabled=${s}
      @change=${h=>n(h.currentTarget.value||null)}></ww-language-picker>`):e.type==="string"&&e.multiline?l=m`<textarea aria-label=${e.label} .value=${v} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      minlength=${e.minlength??b} maxlength=${e.maxlength??b} @change=${a}></textarea>`:l=m`<input type=${e.type==="string"?"text":e.type} aria-label=${e.label} .value=${v} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      min=${e.min??b} max=${e.max??b} step=${e.step??(!i&&e.type==="number"?"any":b)}
      pattern=${e.pattern??b} minlength=${e.minlength??b} maxlength=${e.maxlength??b}
      @change=${a} />`;return m`<div class="develop-field widget-option-field">${d}
    <span class="widget-option-value">${l}${i&&e.type==="number"&&!e.control?b:u}</span>${o}</div>`}function jo(e,t,r,i,s){const n=e.filter(d=>!d.hidden),a=t.filter(d=>!d.hidden);if(!n.length&&!a.length)return b;const o=d=>m`
    ${n.filter(v=>(v.group||void 0)===d).map(i)}
    ${s(a.filter(v=>(v.group||void 0)===d))}`,u=[...r];for(const d of[...n,...a])d.group&&!u.some(v=>v.name===d.group)&&u.push({name:d.group,label:d.group});return m`<div class="widget-options">${o()}
    ${qc(u.filter(d=>[...n,...a].some(v=>v.group===d.name)),d=>d.name,d=>m`
      <section class="widget-option-group" data-group=${d.name}>
        ${d.collapsible||d.advanced?m`<details .open=${!d.collapsed&&!d.advanced}>
          <summary>${d.label}</summary>
          ${d.description?m`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${o(d.name)}</div>
        </details>`:m`<strong>${d.label}</strong>
          ${d.description?m`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${o(d.name)}</div>`}
      </section>`)}
  </div>`}var Po=Object.defineProperty,m0=Object.getOwnPropertyDescriptor,b0=Object.getOwnPropertyNames,w0=Object.prototype.hasOwnProperty,y0=(e,t)=>{for(var r in t)Po(e,r,{get:t[r],enumerable:!0})},Fo=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of b0(t))!w0.call(e,s)&&s!==r&&Po(e,s,{get:()=>t[s],enumerable:!(i=m0(t,s))||i.enumerable});return e},To=(e,t,r)=>(Fo(e,t,"default"),r&&Fo(r,t,"default")),No={};y0(No,{BrowserWidgetResultStorage:()=>Lo,HttpWidgetResultStorage:()=>Ro,LitElementWw:()=>Ho,WidgetDrawer:()=>E0,WidgetResultConflict:()=>ce,effectAccepts:()=>Ic,hasShape:()=>Rc,isBoolean:()=>io,isDataBlockType:()=>jt,isNumber:()=>We,isSeries:()=>so,isString:()=>Ve,isTable:()=>no,renderWidgetOptionField:()=>Oo,renderWidgetOptions:()=>jo,requestMedia:()=>ro,resolveDeclarations:()=>qe,widgetOptionControlStyles:()=>So,widgetResultEndpoint:()=>Tt});var $={};To($,mo);var ce=class extends Error{constructor(){super("A newer result is already saved.")}};function Je(e){return e==="application/json"||e==="application/xml"}function Mo(e){if(e.type==="application/json")e.text.trim()&&JSON.parse(e.text);else{if(/<\/script[\s/>]/i.test(e.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(e.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var Lo=class{constructor(e,t){this.storage=e,this.key=t}async load(e){e.throwIfAborted();const t=this.storage.getItem(this.key);if(t===null)return null;const r=JSON.parse(t);if(!Je(r?.type)||typeof r.text!="string")throw new Error("The browser result is invalid.");return{type:r.type,text:r.text,revision:t}}async save(e,t,r){if(r.throwIfAborted(),this.storage.getItem(this.key)!==t)throw new ce;const i=JSON.stringify(e);return this.storage.setItem(this.key,i),i}};function Tt(e,t){const r=new URL(e,t);if(!["http:","https:"].includes(r.protocol)||r.username||r.password||r.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return r}function zo(e){const t=e.headers.get("ETag");return t&&/^"[!#-~\u0080-\u00ff]*"$/.test(t)?t:null}var Ro=class{constructor(e,t=globalThis.fetch.bind(globalThis)){this.request=t,this.endpoint=Tt(e.href,e.href)}endpoint;fetch(e,t){return this.request(this.endpoint.href,{...e,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([t,AbortSignal.timeout(15e3)])})}async load(e){const t=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},e);if(t.status===404)return null;if(t.status!==200)throw new Error(`Could not load the remote result (HTTP ${t.status}).`);const r=t.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!Je(r))throw new Error("The endpoint must return a JSON or XML result.");const i=zo(t);if(!i)throw new Error("The endpoint must return a strong ETag.");return{type:r,text:await t.text(),revision:i}}async save(e,t,r){const i=await this.fetch({method:"PUT",headers:{"Content-Type":e.type,...t===null?{"If-None-Match":"*"}:{"If-Match":t}},body:e.text},r);if(i.status===412)throw new ce;if(![200,201,204].includes(i.status))throw new Error(`Could not save the remote result (HTTP ${i.status}).`);const s=zo(i);if(s)return s;const n=await this.load(r);if(n?.type===e.type&&n.text===e.text)return n.revision;throw new ce}};function _0(e){const t=[];for(let n=e;n;){const a=n.getRootNode();if(n.id&&Array.from(a.querySelectorAll("[id]")).filter(o=>o.id===n.id).length===1)t.unshift(`#${n.id}`);else{const o=n.parentNode?.children;t.unshift(`${n.localName}:${o?Array.from(o).indexOf(n):0}`)}n.parentElement&&!t[0].startsWith("#")?n=n.parentElement:n="host"in a?a.host:null}const{origin:r,pathname:i,search:s}=new URL(e.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([r,i,s,t])}`}function Io(e){return Array.from(e.children).find(t=>t.localName==="script"&&t.namespaceURI==="http://www.w3.org/1999/xhtml"&&t.getAttribute("slot")==="data"&&Je(t.getAttribute("type"))&&!t.hasAttribute("src"))}var C0=class{constructor(e,t,r,i,s){this.block=e,this.type=t,this.defaults=r,this.storage=i,this.update=s,this.widget=e.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=e.textContent??"",e.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&Io(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=e=>{e.target!==this.block||e.defaultPrevented||(e.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(e,t={}){this.block.dispatchEvent(new CustomEvent(e,{bubbles:!0,detail:{mode:"local",...t}}))}report(e,t){this.status={state:e,message:t},this.update(this.status),e==="loading"&&this.notify("datapending"),(e==="saving"||e==="saved"||e==="error"||e==="conflict")&&this.notify("datapersistence",{state:e==="saving"?"pending":e==="saved"?"saved":"error",message:t})}fail(e){if(this.controller.signal.aborted)return;const t=e instanceof Error?e.message:String(e);this.ready||this.notify("dataerror",{message:t}),this.report(e instanceof ce?"conflict":"error",t)}async load(){const e=this.controller.signal;this.report("loading");try{const t=await this.storage.load(e);if(e.aborted||!this.current)return;if(t&&t.type!==this.type)throw new Error("The saved result uses a different format.");t&&Mo(t),this.revision=t?.revision??null;const r=t?.text??this.defaults;this.saved=this.type==="application/json"?r.replace(/</g,"\\u003c"):r;const i=this.block.textContent!==this.loadBase;!i&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),t&&i&&this.dirty?this.fail(new ce):(this.report(t?"saved":"ready"),this.flush())}catch(t){this.fail(t)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const e=this.block.textContent??"";e!==this.observed&&(this.observed=e,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const e=this.controller.signal;this.saving=!0;try{for(;!e.aborted&&this.current&&this.dirty;){const t={type:this.type,text:this.block.textContent??""};Mo(t),this.report("saving");const r=await this.storage.save(t,this.revision,e);if(e.aborted||!this.current)return;this.revision=r,this.saved=t.text}!e.aborted&&this.status.state==="saving"&&this.report("saved")}catch(t){this.fail(t)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},Uo=new WeakMap,Wo={kind:"browser"},E0=class extends X{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[So,H`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(e){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(t=>{const r=this.target;t.some(({target:i})=>i===r||i.parentNode===r||this.binding?.block.contains(i))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),e.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=e=>{e.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(e=this.target){return!!e&&e===this.target&&this.isConnected&&e.isConnected&&e.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const e=this.ownerDocument.defaultView?.localStorage;if(!e)throw new Error("Browser storage is unavailable.");return e}endpoint(e){if(!e.trim())throw new Error("Enter a storage endpoint.");return Tt(e.trim(),this.ownerDocument.baseURI).href}sync(){const e=this.target;if(!this.active(e)){this.setting!==void 0&&this.reset();return}const t=e.getAttribute("standalone").trim(),r=e.id;if(t!==this.setting||r!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=t,this.identity=r,this.key=_0(e);let n=null;try{n=this.browserStorage().getItem(this.preferenceKey)}catch{}const a=n??t;this.draftKind=a?"http":"browser",this.draftUrl=a||t;try{this.destination=a?{kind:"http",url:this.endpoint(a)}:Wo,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const i=Io(e),s=i?.type;if(this.binding&&(this.binding.block!==i||this.binding.type!==s)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!i||!Je(s)){this.defaults=void 0;return}if(this.defaults?.block!==i||this.defaults.type!==s){const n=Uo.get(i),a=n?.type===s?n:{type:s,text:i.textContent??""};Uo.set(i,a),this.defaults={block:i,...a}}!this.binding&&this.destination&&!this.status&&this.bind(i,s),this.binding?.changed()}bind(e,t){if(!(!this.destination||!this.defaults||!this.key))try{const r=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new Lo(this.browserStorage(),this.key):new Ro(new URL(this.destination.url)));this.binding=new C0(e,t,this.defaults.text,r,i=>{this.status=i,this.requestUpdate()})}catch(r){this.status={state:"error",message:this.message(r)},e.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=e=>{e.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(Wo)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=e=>{e.preventDefault();const t=e.currentTarget.querySelector("#storage-url");if(!t)return;let r;try{r=this.endpoint(t.value)}catch(i){t.setCustomValidity(this.message(i)),t.reportValidity();return}this.switchStorage({kind:"http",url:r})&&(this.draftUrl=r),this.requestUpdate()};switchStorage(e){if(this.status?.state==="saving")return!1;if(e.kind===this.destination?.kind&&(e.kind==="browser"||this.destination.kind==="http"&&this.destination.url===e.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=e;try{this.browserStorage().setItem(this.preferenceKey,e.kind==="http"?e.url:"")}catch{}return this.sync(),!0}message(e){const t=e instanceof Error?e.message:String(e??"");return t.trim()?t:"The action could not be completed."}confirm(e){return this.ownerDocument.defaultView?.confirm?.(e)===!0}locale(e){return e.closest("[lang]")?.getAttribute("lang")??e.ownerDocument.documentElement.lang??"en"}option(e,t,r){const i=(0,$.readWidgetOption)(e,t,r,this.locale(e));return(0,$.widgetReferenceOption)(e,i,e.getRootNode(),s=>s.namespaceURI==="http://www.w3.org/1999/xhtml"&&s.localName.includes("-")&&s.matches(":defined"))}setOption=(e,t)=>{const r=this.target;if(!this.active(r))return;const i=(0,$.widgetDeclarations)(r,"options");if(!Object.hasOwn(i,e))return;const s=this.option(r,e,i[e]);if(s.hidden||s.disabled||s.readOnly||!(0,$.validWidgetOptionValue)(s,t,r)){this.requestUpdate();return}try{if(s.attribute===null)r[e]=t;else{const n=s.attribute.toLowerCase();if(n.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(n))throw new TypeError(`The ${n} attribute cannot be set as an option.`);const a=(0,$.widgetOptionAttributeValue)(s.type,t,s.multiple,s.inverted);if(a===null)r.removeAttribute(s.attribute);else{const o=a.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(n)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(o))throw new TypeError("The option contains an unsafe URL.");r.setAttribute(s.attribute,a)}}this.actionError=void 0}catch(n){this.actionError={name:"",message:this.message(n)}}this.requestUpdate()};action(e,t){const r=(0,$.widgetDeclarations)(e,"actions"),i=Object.hasOwn(r,t)?(0,$.widgetConversionMethod)(e,t):void 0;return i?{method:i,state:(0,$.widgetActionState)(t,r[t],this.locale(e))}:void 0}async run(e,t){if(this.running)return;const r=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await t()}catch(i){this.running===r&&(this.actionError={name:e,message:this.message(i)})}finally{this.running===r&&(this.running=void 0,this.requestUpdate())}}invoke=e=>{const t=this.target;if(!this.active(t)||this.running||this.fileSelection)return;const r=this.action(t,e);if(!r||r.state.hidden||r.state.disabled||r.state.confirm&&!this.confirm(r.state.confirm))return;const i=async s=>{const n=this.action(t,e);!this.active(t)||n?.method!==r.method||n.state.hidden||n.state.disabled||n.state.confirm!==r.state.confirm||JSON.stringify(n.state.input)!==JSON.stringify(r.state.input)||s&&!n.state.input?.multiple&&s.length!==1||await this.run(e,async()=>{s?await r.method.call(t,s):await r.method.call(t)})};r.state.input?this.pick({accept:r.state.input.accept??"",multiple:r.state.input.multiple,select:i}):i()};pick(e){const t=this.renderRoot.querySelector("input[type=file]");t.accept=e.accept,t.multiple=e.multiple===!0,t.value="",this.fileSelection=e;try{t.click()}catch(r){this.fileSelection=void 0,this.actionError={name:"",message:this.message(r)}}this.requestUpdate()}filePicked=e=>{const t=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!t||e.type==="cancel")return;const r=Array.from(e.currentTarget.files??[]);r.length&&t.select(r)};formats(e,t){return Object.entries((0,$.widgetDeclarations)(e,t)).filter(([r,i])=>(0,$.isWidgetFileFormat)(r)&&(0,$.widgetConversionMethod)(e,i)).map(([r])=>r)}convert(e,t,r){if(!this.active(e)||this.running||this.fileSelection)return;const i=()=>{const a=(0,$.widgetDeclarations)(e,t);return Object.hasOwn(a,r)?(0,$.widgetConversionMethod)(e,a[r]):void 0},s=i();if(!s)return;const n=async a=>this.run(`${t}:${r}`,async()=>{if(!this.active(e)||i()!==s)return;const o=a?.[0];if(t==="convertFrom"&&(!o||!(0,$.matchesWidgetFileFormat)(o,r)))throw new TypeError(`Choose a ${r} file to import.`);const u=o?e.outerHTML:null,d=await(o?s.call(e,o):s.call(e));if(!(!this.active(e)||i()!==s)){if(d===null||d===!1){if(o)throw new Error("The file could not be imported into the selected widget.");return}if(u!==null&&u!==e.outerHTML)throw new Error("The widget changed before the file could be imported.");if(o){if(typeof d!="function")throw new TypeError("A file importer must return a function that applies the imported content.");d.call(e)}else{const v=e.ownerDocument.defaultView;if(!(d instanceof v.File)||!d.name||!(0,$.matchesWidgetFileFormat)(d,r))throw new TypeError(`The widget must return a ${r} file.`);const l=v.URL.createObjectURL(d),h=e.ownerDocument.createElement("a");h.href=l,h.download=d.name,h.click(),v.setTimeout(()=>v.URL.revokeObjectURL(l),1e3)}}});t==="convertFrom"?this.pick({accept:r,select:n}):n()}renderActions(e){const t=r=>m`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${r.intent??b}
        ?disabled=${r.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(r.name)}>${r.label}</button>
      ${r.description?m`<span class="develop-field-help">${r.description}</span>`:b}
      ${r.disabled&&r.disabledReason?m`<span class="develop-field-help">${r.disabledReason}</span>`:b}
      ${this.actionError?.name===r.name?m`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:b}
    </div>`;return m`<div class="widget-actions">${(0,$.widgetActionRows)(e).map(r=>r.length===1?t(r[0]):m`<div class="choice-group widget-action-group" role="group">${r.map(t)}</div>`)}</div>`}renderConversions(e){const t=this.formats(e,"convertFrom"),r=this.formats(e,"convertTo");if(!t.length&&!r.length)return b;const i=(s,n,a)=>s.map(o=>m`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(e,n,o)}>${a} ${o}</button>
    `);return m`<div class="conversion-group" role="group" aria-label="Import and export">
      ${i(t,"convertFrom","Import")}${i(r,"convertTo","Export")}
    </div>`}renderStorage(){const e=this.status?.state==="saving";return m`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${vo(this.draftKind)} ?disabled=${e} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?m`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${vo(this.draftUrl)} @input=${t=>{const r=t.currentTarget;r.setCustomValidity(""),this.draftUrl=r.value}}>
        <button type="submit" ?disabled=${e}>Apply</button>
      </div>`:b}
    </form>`}render(){const e=this.target;if(!this.active(e))return b;const t=Object.entries((0,$.widgetDeclarations)(e,"options")).map(([a,o])=>this.option(e,a,o)),r=Object.keys((0,$.widgetDeclarations)(e,"actions")).flatMap(a=>{const o=this.action(e,a);return o?[o.state]:[]}),i=Object.entries((0,$.widgetDeclarations)(e,"optionGroups")).map(([a,o])=>(0,$.widgetOptionGroupState)(a,o,this.locale(e))),s=jo(t,r,i,a=>Oo(a,this.setOption),a=>this.renderActions(a)),n=this.renderConversions(e);return s===b&&n===b&&!this.defaults?b:m`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${s}${n}
        ${this.running?m`<span role="status">Working…</span>`:b}
        ${this.actionError&&!r.some(a=>a.name===this.actionError?.name)?m`<p class="error" role="alert">${this.actionError.message}</p>`:b}
        ${this.defaults?this.renderStorage():b}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};To(No,$);var Vo=new WeakMap,qo=new WeakMap;function A0(e){const t=e.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(t?.hostname??""))return;const r=e.constructor;let i=qo.get(r);i||qo.set(r,i=new Set);const s=e,n=a=>{if(!a||typeof a!="object")return!1;const o=Object.getPrototypeOf(a);return o===Object.prototype||o===null};for(const a of["permissions","options","actions","data","localize"]){if(i.has(a))continue;let o;try{const u=s[a];o=a==="data"?!Object.hasOwn(e,a):u===void 0||(a==="localize"?typeof u?.getLocale=="function"&&typeof u?.setLocale=="function":n(u)&&Object.values(u).every(n))}catch{o=!1}o||(i.add(a),console.warn(`<${e.localName}> uses "${a}" for a value that conflicts with the WebWriter widget API.`))}}var Ho=class extends Bc(X){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const e=this.constructor;for(const t of["options","actions","permissions","optionGroups"])t in this||!ho(e[t])||Object.defineProperty(this,t,{configurable:!0,get:()=>qe(this,e[t]),set:r=>Object.defineProperty(this,t,{value:r,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const e=this.constructor;let t=Vo.get(e);if(!t){t=new CustomElementRegistry;for(const[r,i]of Object.entries(e.scopedElements))t.define(r,i);Vo.set(e,t)}return t}createRenderRoot(){const e=this.constructor,t=this.registry,r=this.shadowRoot??this.attachShadow({...e.shadowRootOptions,customElementRegistry:t});Ca(r,e.elementStyles),this.renderOptions.renderBefore??=r.firstChild;const i=r.customElementRegistry;return this.renderOptions.creationScope={importNode:(s,n)=>this.ownerDocument.importNode(s,{customElementRegistry:i,selfOnly:!n})},r}get editable(){return this.isContentEditable}get standalone(){return this.#e.standalone}set standalone(e){this.#e.standalone=e}get lang(){return Pt(this)}set lang(e){e==null?this.removeAttribute("lang"):this.setAttribute("lang",e)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...fo])]}attributeChangedCallback(e,t,r){super.attributeChangedCallback(e,t,r),fo.includes(e)&&this.#e.attributeChanged(e,t,r)}#e=new Vc(this,{language:()=>this.lang,editable:()=>this.editable,update:(e,t)=>{if(this.requestUpdate(e,t),e==="lang"&&this.isConnected&&this.localize){const r=i=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:i}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),r)}catch(i){r(i)}}},dataPending:e=>this.dataPending(e),dataChanged:(e,t)=>this.dataChanged(e,t),dataError:(e,t)=>this.dataError(e,t)});get widgetRuntime(){return this.#e}languageChanged(){this.#e.contextChanged()}get data(){return this.#e.data}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#e.dataType}get dataReady(){return this.#e.dataReady}dataPending(e){}dataChanged(e,t){}dataError(e,t){}setData(e,t,r={}){this.#e.setData(e,t,r)}#t=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),A0(this),this.renderRoot.addEventListener("slotchange",this.#t),this.#e.connect()}disconnectedCallback(){this.#e.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#t),super.disconnectedCallback()}},x0=["permissions","options","actions","data","localize"];function Go(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var Ko=new WeakMap;function Y(e,t,r){if(!Go())return;const i=Ko.get(e)??Ko.set(e,new Set).get(e);i.has(t)||(i.add(t),console.warn(r))}function $0(e,t){if(Go())for(const r of x0){let i;try{i=e[r]}catch{continue}i===t&&Y(e.constructor,`member:${r}`,`<${e.localName}>: the public member "${r}" holds a module controller. The editor reads "${r}" as a declaration, so store the controller in a private field (#${r}).`)}}function D0(e,t,r){const i=new AbortController,s=new AbortController,n=new MutationObserver(()=>o()),a=()=>{n.disconnect(),s.abort()},o=()=>s.signal.aborted?!i.signal.aborted:t()?!0:(a(),i.abort(),!1);if(r?.aborted)a();else{for(let u=e;u;){n.observe(u,{attributes:!0});const d=u.getRootNode();u=d instanceof ShadowRoot?d.host:null}r?.addEventListener("abort",a,{once:!0,signal:s.signal}),o()}return{signal:i.signal,check:o}}var Jo=class{constructor(e,t={}){this.host=e,this.#e=t.root??(()=>e.shadowRoot)}#e;#t=null;#r=new Set;#n=new Set;get root(){const e=this.#e();if(!e)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return e}get connected(){return this.#t!==null}connect(){this.#t||(this.#t=new AbortController,$0(this.host,this),this.onConnect())}disconnect(){const e=this.#t;e&&(this.#t=null,e.abort())}refresh(){if(this.#t){for(const e of[...this.#n])e.check();this.onRefresh()}}subscribe(e){return this.#r.add(e),()=>this.#r.delete(e)}onConnect(){}onRefresh(){}get signal(){if(!this.#t)throw new Error(`${this.constructor.name} is not connected`);return this.#t.signal}listen(e,t,r,i={}){e.addEventListener(t,r,{...i,signal:this.signal})}cleanup(e){this.signal.addEventListener("abort",e,{once:!0})}notify(){for(const e of[...this.#r])e()}whileAllowed(e,t){const r=t?AbortSignal.any([t,this.signal]):this.signal,i=D0(this.host,e,r);if(!r.aborted&&!i.signal.aborted){this.#n.add(i);const s=()=>this.#n.delete(i);r.addEventListener("abort",s,{once:!0}),i.signal.addEventListener("abort",s,{once:!0})}return i.signal}},k0={no:"nb",nb:"no"},B0={cnr:"sr-ME"},Nt=e=>e.trim().replace(/_/g,"-").toLowerCase();function Mt(e,t,r){if(!e)return;const i=[];for(let a=e;a;a=a.includes("-")?a.slice(0,a.lastIndexOf("-")):"")i.push(a);const s=i[i.length-1];for(const a of i)if(a!==s||a===e){const o=t.get(a);if(o)return o}for(const a of i){const o=r?.get(a),u=o&&Mt(Nt(o),t,null);if(u)return u}const n=[s];try{const a=new Intl.Locale(e).maximize(),o=a.script==="Aran"?"Arab":a.script,u=t.get(`${a.language}-${o}`.toLowerCase())??t.get(`${a.language}-${a.region}`.toLowerCase());if(u)return u;a.language!==s&&n.push(a.language)}catch{}for(const a of n){const o=t.get(a);if(o)return o}for(const a of n)for(const[o,u]of t)if(o.startsWith(`${a}-`))return u}function S0(e,t,r,i={}){const s=new Map([t,...r].map(l=>[l.toLowerCase(),l])),n=new Map(Object.entries({...B0,...i}).map(([l,h])=>[Nt(l),h])),a=Nt(e),o=Mt(a,s,n);if(o)return o;const[u,...d]=a.split("-"),v=k0[u];return v&&Mt([v,...d].join("-"),s,n)||t}var Lt="en";function O0(e,t={}){const r={},i=new Map,s=new Map;for(const[n,a]of Object.entries(t))typeof a=="function"?i.set(n,a):r[n]=a;return{defaults:e,locales:Object.keys(t),catalogs:r,load(n){if(Object.hasOwn(r,n))return Promise.resolve(r[n]);const a=i.get(n);if(!a)return Promise.resolve(void 0);let o=s.get(n);return o||(o=new Promise(d=>d(a())).then(d=>r[n]=d.default).finally(()=>s.delete(n)),s.set(n,o)),o}}}function j0(e){for(let t=e;t;){const r=t.widgetRuntime,i=r?r.lang:Pt(t);if(i||t.closest("[lang]"))return i;const s=t.getRootNode();t=s instanceof ShadowRoot?s.host:null}return""}function P0(e,t){return S0(t,Lt,e.locales)}function F0(e,t,r){return{...e.defaults,...e.catalogs[t],...typeof r=="function"?r():r}}var Ze=new WeakMap;function T0(e,t){let r=Ze.get(e);if(!r){const n=new Set,a=new MutationObserver(()=>{for(const o of[...n])o()});a.observe(e,{attributes:!0,attributeFilter:["lang"],subtree:!0}),Ze.set(e,r={observer:a,listeners:n})}const{observer:i,listeners:s}=r;return s.add(t),()=>{s.delete(t),!(s.size>0||Ze.get(e)!==r)&&(i.disconnect(),Ze.delete(e))}}function Zo(e,t){const r=[];for(let i=e;i;){const s=i.widgetRuntime,n=i.getRootNode();s&&r.push(s.subscribe(t)),(!s||n instanceof ShadowRoot)&&r.push(T0(n,t)),i=n instanceof ShadowRoot?n.host:null}return()=>r.forEach(i=>i())}var N0=class{#e;#t;#r;#n=null;#o=null;#i=new Set;#s;constructor(e,t,r){this.#e=e,this.#t=t,this.#r=r}get language(){return j0(this.#e)}get locale(){const e=this.language;return this.#n?.language!==e&&(this.#n={language:e,locale:P0(this.#t,e)}),this.#n.locale}get loaded(){const e=this.locale;return e===Lt||Object.hasOwn(this.#t.catalogs,e)}get current(){const e=this.locale,t=this.#t.catalogs[e];if(t||this.#a(e),this.#o?.locale===e&&this.#o.catalog===t)return this.#o.table;const r=F0(this.#t,e,this.#r);return typeof this.#r!="function"&&(this.#o={locale:e,catalog:t,table:r}),r}follow(e){const t=()=>`${this.locale} ${this.loaded}`;let r=t();const i=()=>{this.#a(this.locale);const o=t();o!==r&&(r=o,e())},s=Zo(this.#e,i),n=()=>{this.#s=void 0,i()},a=this.#e.ownerDocument.defaultView;return a?.addEventListener("online",n),this.#i.add(i),this.#s=void 0,this.#a(this.locale),()=>{this.#i.delete(i),a?.removeEventListener("online",n),s()}}#a(e){e===this.#s||e===Lt||Object.hasOwn(this.#t.catalogs,e)||(this.#s=e,this.#t.load(e).then(()=>[...this.#i].forEach(t=>t()),t=>{const r={locale:e,error:t};this.#e.dispatchEvent(new CustomEvent("localizationerror",{detail:r,bubbles:!0,composed:!0}))}))}},M0={"af-NA":()=>Promise.resolve().then(()=>(Xu(),xr)),"af-ZA":()=>Promise.resolve().then(()=>(Qu(),Dr)),am:()=>Promise.resolve().then(()=>(Yu(),Br)),ar:()=>Promise.resolve().then(()=>(el(),Or)),az:()=>Promise.resolve().then(()=>(tl(),Pr)),be:()=>Promise.resolve().then(()=>(rl(),Tr)),bg:()=>Promise.resolve().then(()=>(il(),Mr)),bn:()=>Promise.resolve().then(()=>(sl(),zr)),bs:()=>Promise.resolve().then(()=>(nl(),Ir)),ca:()=>Promise.resolve().then(()=>(al(),Wr)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(ol(),qr)),ckb:()=>Promise.resolve().then(()=>(ul(),Gr)),"ckb-Arab":()=>Promise.resolve().then(()=>(ll(),Jr)),cs:()=>Promise.resolve().then(()=>(dl(),Xr)),cy:()=>Promise.resolve().then(()=>(cl(),Yr)),da:()=>Promise.resolve().then(()=>(hl(),ti)),de:()=>Promise.resolve().then(()=>(pl(),ii)),dv:()=>Promise.resolve().then(()=>(fl(),ni)),el:()=>Promise.resolve().then(()=>(vl(),oi)),es:()=>Promise.resolve().then(()=>(gl(),li)),et:()=>Promise.resolve().then(()=>(ml(),ci)),eu:()=>Promise.resolve().then(()=>(bl(),pi)),fa:()=>Promise.resolve().then(()=>(wl(),vi)),fi:()=>Promise.resolve().then(()=>(yl(),mi)),fil:()=>Promise.resolve().then(()=>(_l(),wi)),fr:()=>Promise.resolve().then(()=>(Cl(),_i)),ga:()=>Promise.resolve().then(()=>(El(),Ei)),gl:()=>Promise.resolve().then(()=>(Al(),xi)),gu:()=>Promise.resolve().then(()=>(xl(),Di)),ha:()=>Promise.resolve().then(()=>($l(),Bi)),he:()=>Promise.resolve().then(()=>(Dl(),Oi)),hi:()=>Promise.resolve().then(()=>(kl(),Pi)),hr:()=>Promise.resolve().then(()=>(Bl(),Ti)),hu:()=>Promise.resolve().then(()=>(Sl(),Mi)),hy:()=>Promise.resolve().then(()=>(Ol(),zi)),id:()=>Promise.resolve().then(()=>(jl(),Ii)),is:()=>Promise.resolve().then(()=>(Pl(),Wi)),it:()=>Promise.resolve().then(()=>(Fl(),qi)),ja:()=>Promise.resolve().then(()=>(Tl(),Gi)),jv:()=>Promise.resolve().then(()=>(Nl(),Ji)),ka:()=>Promise.resolve().then(()=>(Ml(),Xi)),kk:()=>Promise.resolve().then(()=>(Ll(),Yi)),km:()=>Promise.resolve().then(()=>(zl(),ts)),kn:()=>Promise.resolve().then(()=>(Rl(),is)),ko:()=>Promise.resolve().then(()=>(Il(),ns)),ku:()=>Promise.resolve().then(()=>(Ul(),os)),"ku-Arab":()=>Promise.resolve().then(()=>(Wl(),ls)),"ku-Latn":()=>Promise.resolve().then(()=>(Vl(),cs)),ky:()=>Promise.resolve().then(()=>(ql(),ps)),la:()=>Promise.resolve().then(()=>(Hl(),vs)),lb:()=>Promise.resolve().then(()=>(Gl(),ms)),lo:()=>Promise.resolve().then(()=>(Kl(),ws)),lt:()=>Promise.resolve().then(()=>(Jl(),_s)),lv:()=>Promise.resolve().then(()=>(Zl(),Es)),mk:()=>Promise.resolve().then(()=>(Xl(),xs)),ml:()=>Promise.resolve().then(()=>(Ql(),Ds)),mn:()=>Promise.resolve().then(()=>(Yl(),Bs)),mr:()=>Promise.resolve().then(()=>(ed(),Os)),ms:()=>Promise.resolve().then(()=>(td(),Ps)),mt:()=>Promise.resolve().then(()=>(rd(),Ts)),my:()=>Promise.resolve().then(()=>(id(),Ms)),nb:()=>Promise.resolve().then(()=>(sd(),zs)),ne:()=>Promise.resolve().then(()=>(nd(),Is)),nl:()=>Promise.resolve().then(()=>(ad(),Ws)),nn:()=>Promise.resolve().then(()=>(od(),qs)),no:()=>Promise.resolve().then(()=>(ud(),Gs)),om:()=>Promise.resolve().then(()=>(ld(),Js)),or:()=>Promise.resolve().then(()=>(dd(),Xs)),pa:()=>Promise.resolve().then(()=>(cd(),Ys)),pl:()=>Promise.resolve().then(()=>(hd(),tn)),ps:()=>Promise.resolve().then(()=>(pd(),sn)),pt:()=>Promise.resolve().then(()=>(fd(),an)),"pt-BR":()=>Promise.resolve().then(()=>(vd(),un)),"pt-PT":()=>Promise.resolve().then(()=>(gd(),dn)),ro:()=>Promise.resolve().then(()=>(md(),hn)),ru:()=>Promise.resolve().then(()=>(bd(),fn)),si:()=>Promise.resolve().then(()=>(wd(),gn)),sk:()=>Promise.resolve().then(()=>(yd(),bn)),sl:()=>Promise.resolve().then(()=>(_d(),yn)),so:()=>Promise.resolve().then(()=>(Cd(),Cn)),sq:()=>Promise.resolve().then(()=>(Ed(),An)),sr:()=>Promise.resolve().then(()=>(Ad(),$n)),"sr-Cyrl":()=>Promise.resolve().then(()=>(xd(),kn)),"sr-Latn":()=>Promise.resolve().then(()=>($d(),Sn)),"sr-ME":()=>Promise.resolve().then(()=>(Dd(),jn)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(kd(),Fn)),sv:()=>Promise.resolve().then(()=>(Bd(),Nn)),sw:()=>Promise.resolve().then(()=>(Sd(),Ln)),ta:()=>Promise.resolve().then(()=>(Od(),Rn)),te:()=>Promise.resolve().then(()=>(jd(),Un)),tg:()=>Promise.resolve().then(()=>(Pd(),Vn)),th:()=>Promise.resolve().then(()=>(Fd(),Hn)),ti:()=>Promise.resolve().then(()=>(Td(),Kn)),tk:()=>Promise.resolve().then(()=>(Nd(),Zn)),tpi:()=>Promise.resolve().then(()=>(Md(),Qn)),tr:()=>Promise.resolve().then(()=>(Ld(),ea)),uk:()=>Promise.resolve().then(()=>(zd(),ra)),ur:()=>Promise.resolve().then(()=>(Rd(),sa)),uz:()=>Promise.resolve().then(()=>(Id(),aa)),vi:()=>Promise.resolve().then(()=>(Ud(),ua)),"yue-Hans":()=>Promise.resolve().then(()=>(Wd(),da)),"yue-Hant":()=>Promise.resolve().then(()=>(Vd(),ha)),zh:()=>Promise.resolve().then(()=>(qd(),fa)),"zh-Hans":()=>Promise.resolve().then(()=>(Hd(),ga)),"zh-Hant":()=>Promise.resolve().then(()=>(Gd(),ba))},L0=O0({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},M0);function z0(e,t){const r=new CSSStyleSheet;return r.replaceSync(t),e.adoptedStyleSheets=[r,...e.adoptedStyleSheets],Object.assign(()=>{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(s=>s!==r)},{sheet:r})}var Xo="ww-permissionsrequest";function Xe(e){if(!e||typeof e!="object")return!1;const t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}function R0(e){let t=e;for(let r=t.getRootNode();r instanceof ShadowRoot;r=t.getRootNode())t=r.host;return t}function zt(e){let t;const r={provide:i=>t=i};return e.dispatchEvent(new CustomEvent(Xo,{detail:r,bubbles:!0,composed:!0})),t}function I0(e,t){return(zt(e)??new U0(R0(e))).can(t)}var U0=class extends Jo{#e;#t={editing:!1,granted:[]};#r;#n=null;#o="";constructor(e,t={}){super(e,t),this.#e=t}get names(){const e=Object.keys(this.#s);return e.includes("edit")?(Y(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),e.filter(t=>t!=="edit")):e}attributeOf(e){const t=this.#e.attribute?.(e);if(t)return t;const r=this.#s[e];if(Xe(r)&&typeof r.attribute=="string")return r.attribute;const i=this.host.constructor.elementProperties,s=i instanceof Map?i.get(e):void 0,n=Xe(s)?s.attribute:void 0;return typeof n=="string"?n:e.toLowerCase()}get editing(){return this.#e.editing?this.#e.editing():this.#r?this.#r.editing:this.#i?.editable??this.host.isContentEditable}can(e){return this.editing?!0:e==="edit"?!1:this.names.includes(e)?this.host.hasAttribute(this.attributeOf(e)):this.#r?.can(e)??!1}getSnapshot(){return this.#t}onConnect(){this.#r=this.#e.editing?void 0:zt(this.host),this.#r&&this.cleanup(this.#r.subscribe(()=>this.#a(!0))),this.listen(this.host,Xo,t=>{t.target===this.host&&(t.stopPropagation(),t.detail.provide(this))}),this.cleanup(z0(this.root,"[data-ww-can][hidden] { display: none !important; }"));const e=this.#i;e&&this.cleanup(e.subscribe(()=>this.#a())),this.#n=new MutationObserver(()=>this.#a()),this.cleanup(()=>{this.#n?.disconnect(),this.#n=null,this.#o="",this.#r=void 0}),this.#a()}onRefresh(){this.#a()}get#i(){return this.host.widgetRuntime}get#s(){const e=this.host,t=e.permissions;if(Xe(t))return t;const r=e.constructor.permissions;return Xe(r)?r:{}}#a(e=!1){const t=this.names,r=["contenteditable",...t.map(o=>this.attributeOf(o))];this.#n&&r.join()!==this.#o&&(this.#o=r.join(),this.#n.observe(this.host,{attributeFilter:r}));const i=this.editing,s=t.filter(o=>this.host.hasAttribute(this.attributeOf(o))),n=this.#t,a=e||i!==n.editing||s.join()!==n.granted.join();a&&(this.#t={editing:i,granted:s});for(const o of this.root.querySelectorAll("[data-ww-can]")){const u=this.can(o.dataset.wwCan);o.dataset.wwCanMode==="disable"?o.inert===u&&(o.inert=!u):!!o.hidden===u&&(o.hidden=!u)}a&&this.notify()}},Qe=new WeakMap;function Rt(e,t,r){e.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0,detail:r}))}function W0(e){const t=[];for(let r=e;r;)r=r instanceof ShadowRoot?r.host:r.parentNode,r&&t.push(r);return t}function Qo(e,t){if(Qe.get(e)!==t)return;Qe.delete(e),t.watch?.disconnect();const r=e.isConnected?void 0:t.path.find(i=>i.isConnected);Rt(e,"ww-transactionend"),r&&Rt(r,"ww-transactionend",{host:e})}function V0(e,t){if(!(t.watch||!e.isConnected)){t.watch=new MutationObserver(()=>{e.isConnected||Qo(e,t)});for(const r of t.path)(r.nodeType===Node.DOCUMENT_NODE||r.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&t.watch.observe(r,{childList:!0,subtree:!0})}}function Yo(e,t){let r=Qe.get(e);r?r.depth++:(r={depth:1,path:W0(e)},Qe.set(e,r),Rt(e,"ww-transactionstart"));const i=r,s=()=>{--i.depth===0&&Qo(e,i)};let n;try{n=t()}catch(a){throw s(),a}return n instanceof Promise?(V0(e,i),n.finally(s)):(s(),n)}var q0=["label","description","placeholder"],It=e=>typeof e.label=="function"||typeof e.description=="function"||!!e.children?.some(It);function I(e){const{type:t}=e;return t===Boolean||t==="boolean"?"boolean":t===Number||t==="number"?"number":t==="select"&&e.multiple===!0?"list":"string"}var H0=Object.freeze([]);function ee(e){const t=I(e);return e.default===void 0?t==="boolean"?!1:t==="list"?H0:void 0:Wt(e,e.default)?.value??e.default}var Ut=e=>I(e)==="boolean"&&e.default===!0;function Ye(e,t){const r=e.replace(/[A-Z]/g,i=>`-${i.toLowerCase()}`);return t.attribute??(Ut(t)?`no-${r}`:r)}function et(e){const t=r=>r.flatMap(i=>i.children?t(i.children):i.value===void 0?[]:[i]);return t(e.options??[])}function tt(e,t){return typeof e!="object"||typeof t!="object"?e===t:e.length===t.length&&e.every((r,i)=>r===t[i])}var eu=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,tu=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,ru={date:new RegExp(`^${eu}$`),time:new RegExp(`^${tu}$`),"datetime-local":new RegExp(`^${eu}T${tu}$`),color:/^#[0-9a-f]{6}$/};function G0(e,t){const{type:r,pattern:i,minlength:s,maxlength:n}=e;if(typeof r=="string"&&ru[r]&&!ru[r].test(t)||s!==void 0&&t.length<s||n!==void 0&&t.length>n)return!1;if(r==="select"){const a=et(e);if(a.length&&!a.some(o=>o.value===t))return!1}if(i===void 0)return!0;try{return new RegExp(`^(?:${i})$`,"v").test(t)}catch{return!0}}function K0(e,t){const{steps:r,control:i}=e,s=e.min??(i==="duration"?0:-1/0),n=Math.min(Math.max(t,s),e.max??1/0);return r?.length?r.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a):n}function Wt(e,t){switch(I(e)){case"boolean":return typeof t=="boolean"?{value:t}:null;case"number":{const r=typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):NaN;return Number.isFinite(r)?{value:K0(e,r)}:null}case"list":{if(!Array.isArray(t)||!t.every(s=>typeof s=="string"))return null;const r=et(e).map(s=>s.value);if(r.length&&!t.every(s=>r.includes(s)))return null;const i=r.length?r.filter(s=>t.includes(s)):[...new Set(t)];return{value:Object.freeze(i)}}default:{if(typeof t!="string"&&typeof t!="number")return null;const r=e.type==="color"?String(t).toLowerCase():String(t);return G0(e,r)?{value:r}:null}}}var Vt=e=>e==null||e==="";function rt(e,t,r=ee(e)){if(Vt(t))return ee(e);const i=Wt(e,t);return i?i.value:r}function iu(e,t){const r=I(e);if(r==="boolean")return t!==null!==Ut(e);if(r!=="list"||Vt(t))return rt(e,t);let i;try{i=JSON.parse(t)}catch{return ee(e)}if(!Array.isArray(i))return ee(e);const s=et(e).map(n=>n.value);return rt(e,i.filter(n=>typeof n=="string"&&(!s.length||s.includes(n))))}function su(e,t){const r=rt(e,t);return r===void 0||tt(r,ee(e))?null:typeof r=="boolean"?"":typeof r=="object"?JSON.stringify(r):String(r)}function it(e,t){if(typeof e!="object")return e;const r=Object.keys(e),i=n=>r.find(a=>a.toLowerCase()===n),s=i(t.toLowerCase())??i(t.toLowerCase().split("-")[0])??"_";return e[s]??e._}function nu(e){if(!Number.isFinite(e)||e<0)return"";const[t,r=""]=e.toFixed(3).split("."),i=Number(t),s=Math.floor(i/3600),n=Math.floor(i/60)%60,a=r.replace(/0+$/,"");return`${s?`${s}:${String(n).padStart(2,"0")}`:String(n)}:${String(i%60).padStart(2,"0")}${a?`.${a}`:""}`}function J0(e){const t=e.trim().split(":"),r=(s,n)=>(n===t.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(s);if(t.length>3||!t.every(r))return;const i=t.map(Number);if(!i.slice(1).some(s=>s>=60))return i.reduce((s,n)=>s*60+n,0)}var Z0=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,au=/^(text|search|url|tel|email|password|textarea)$/,qt=e=>e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement,Ht=(e,t)=>t.control==="duration"&&au.test(e.type),Gt=(e,t)=>e.type==="range"&&!!t.steps?.length,X0=(e,t)=>e.type==="radio"||e.type==="checkbox"&&t!=="boolean";function Ce(e,t,r){e.getAttribute(t)!==r&&e.setAttribute(t,r)}function Q0(e,t,r,i){const s=I(t);if(e instanceof HTMLSelectElement&&s==="list")return{value:[...e.selectedOptions].map(a=>a.value)};if(e.type==="checkbox"){const a=e;if(s==="boolean")return{value:a.checked};if(s!=="list")return a.checked?{value:a.value}:{value:null};const o=(Array.isArray(r)?r:[]).filter(u=>u!==a.value);return{value:a.checked?[...o,a.value]:o}}if(e.type==="radio")return e.checked?{value:e.value}:void 0;if(s==="list")return;if(s!=="number")return{value:e.value};if(e.value.trim()==="")return i?{value:null}:void 0;if(Gt(e,t))return{value:t.steps[Number(e.value)]};const n=Ht(e,t)?J0(e.value):Number(e.value);return n===void 0||Number.isNaN(n)?void 0:{value:n}}function ou(e,t,r){const i=I(t),s=Array.isArray(r)?r:[];if(e instanceof HTMLSelectElement&&i==="list")for(const n of e.options)n.selected=s.includes(n.value);else if(e.type==="checkbox"||e.type==="radio"){const n=e;n.checked=i==="boolean"?r===!0:i==="list"?s.includes(n.value):n.value===String(r??"")}else{let n=String(r??"");typeof r=="number"&&Gt(e,t)?n=String(t.steps.indexOf(r)):typeof r=="number"&&Ht(e,t)&&(n=nu(r)),e.value!==n&&(e.value=n)}}function Y0(e){if(e.hasAttribute("aria-labelledby"))return!0;for(const t of e.labels??[]){const r=t.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let i=r.nextNode();i;i=r.nextNode())if(!e.contains(i)&&i.nodeValue?.trim())return!0}return!1}var eh=new Set([Object,Array,"object","array"]),th=class extends Jo{#e;#t;#r={values:{},disabled:{}};#n="";#o=new Map;#i=new WeakMap;#s=null;#a=new Map;#m=!1;constructor(e,t={}){super(e,t),this.#e=t,this.#t=new N0(e,L0,t.messages)}get declarations(){return this.#e.declarations??this.host.constructor.settings??{}}get language(){return this.#t.language}get(e){const t=this.declarations[e];if(!t)return;const r=this.host.getAttribute(Ye(e,t)),i=this.#o.get(e);if(i&&i.text===r)return i.value;const s=iu(t,r);return this.#o.set(e,{text:r,value:s}),s}set(e,t){const r=this.declarations[e];if(!r)return!1;const i=Vt(t)?{value:ee(r)}:Wt(r,t);if(!i)return!1;if(tt(i.value,this.get(e)))return!0;const s=Ye(e,r),n=su(r,i.value),{rendered:a}=this.#e;return Yo(this.host,()=>(n===null?this.host.removeAttribute(s):this.host.setAttribute(s,n),a?.())),!0}disabledOf(e){const t=this.declarations[e]?.disabled;return t?.(this.host)||!1}labelOf(e,t){const r=this.declarations[e];if(t===void 0)return it(this.#u(r?.label),this.language)??e;const i=r?et(r).find(s=>s.value===t):void 0;return it(this.#u(i?.label),this.language)??t}#u(e){return typeof e=="function"?e(this.host):e}#f(e){return e.some(It)?e.map(({label:t,description:r,children:i,...s})=>({...s,...t===void 0?{}:{label:this.#u(t)},...r===void 0?{}:{description:this.#u(r)},...i?{children:this.#f(i)}:{}})):e}#d(e){const t=q0.filter(i=>typeof e[i]=="function").map(i=>[i,this.#u(e[i])]),r=e.options?.some(It)?[["options",this.#f(e.options)]]:[];return Object.fromEntries([...t,...r])}editorOptions(){const e=this.#e.negativeBooleans==="property",t=Object.entries(this.declarations).map(([r,i])=>{const{default:s,disabled:n,...a}=i,o=this.disabledOf(r),u=Ye(r,i),d=Ut(i)?e?{attribute:!1}:{attribute:u,inverted:!0}:{attribute:u},v=o?o===!0?{disabled:!0}:{disabled:!0,disabledReason:o}:{};return[r,{...a,...this.#d(i),...d,...v}]});return Object.fromEntries(t)}defineProperties(e=this.host){for(const t of Object.keys(this.declarations))Object.defineProperty(e,t,{get:()=>this.get(t),set:r=>void this.set(t,r),configurable:!0,enumerable:!0})}getSnapshot(){return this.#r}onConnect(){this.#C();const e=new MutationObserver(()=>this.#v());e.observe(this.host,{attributes:!0}),this.cleanup(()=>e.disconnect()),this.cleanup(Zo(this.host,()=>this.#v())),this.cleanup(this.#t.follow(()=>this.#v())),this.listen(this.root,"input",t=>this.#w(t,!1)),this.listen(this.root,"change",t=>this.#w(t,!0)),this.listen(this.root,"focusout",t=>{this.#s&&t.target===this.#s.control&&this.#x(this.#s.control)}),this.cleanup(()=>{this.#_();for(const t of this.#a.values())t.remove();this.#a.clear(),this.#o.clear(),this.#m=!1}),this.#n=this.#c(),this.#v()}onRefresh(){this.#v()}#C(){const{host:e}=this,t=e.constructor,r=e.optionGroups??t.optionGroups??{};for(const[i,s]of Object.entries(this.declarations)){const n=Object.getOwnPropertyDescriptor(e,i);n&&"value"in n&&Y(t,`setting-shadowed:${i}`,`<${e.localName}>: a class field named "${i}" shadows the setting of that name. Remove the field; the setting provides the property.`),eh.has(s.type)&&Y(t,`setting-type:${i}`,`<${e.localName}>: the setting "${i}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),s.group!==void 0&&!Object.hasOwn(r,s.group)&&Y(t,`setting-group:${s.group}`,`<${e.localName}>: the setting "${i}" names the group "${s.group}", which is not declared in static optionGroups.`)}}#c(){const e=Object.entries(this.declarations);return JSON.stringify([this.language,e.map(([t])=>this.disabledOf(t)),e.map(([,t])=>this.#d(t))])}#v(){const e=Object.keys(this.declarations),t=Object.fromEntries(e.map(u=>[u,this.get(u)])),r=Object.fromEntries(e.map(u=>[u,this.disabledOf(u)]).filter(([,u])=>u)),i=this.#r,s=!e.every(u=>u in i.values&&tt(t[u],i.values[u]))||JSON.stringify(r)!==JSON.stringify(i.disabled);s&&(this.#r={values:t,disabled:r});const n=this.#c();n!==this.#n&&(this.#n=n,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:a}=this;for(const u of a.querySelectorAll("[data-ww-setting-label]"))this.#b(u);const o=[...a.querySelectorAll("[data-ww-setting]")].filter(qt);for(const u of o)this.#p(u,!1);this.#h(o),s&&this.notify()}#h(e){this.#m||!e.some(t=>t.closest("[data-ww-can]"))||(this.#m=!0,!zt(this.host)&&Y(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#l(e,t,r){const i=this.#i.get(e)?.get(t),s=e.getAttribute(t);if(s!==null&&s!==i)return;if(r===null){s!==null&&e.removeAttribute(t),this.#i.get(e)?.delete(t);return}Ce(e,t,r),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set(t,r)}#b(e){const[t,r]=e.dataset.wwSettingLabel.split("=",2);if(!this.declarations[t])return;const i=this.#i.get(e)?.get("text");if(e.childNodes.length&&e.textContent!==i)return;const s=this.labelOf(t,r);e.textContent!==s&&(e.textContent=s),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("text",s)}#p(e,t){const r=e.dataset.wwSetting,i=this.declarations[r];if(!i){Y(this.host.constructor,`setting-unknown:${r}`,`<${this.host.localName}>: data-ww-setting="${r}" names no declared setting.`);return}const s=I(i);this.#E(e,i,s),e instanceof HTMLSelectElement&&this.#y(e,i),e.type==="color"&&this.#g(e,r,i),!t&&Z0.test(e.type)&&this.root.activeElement===e||(ou(e,i,this.get(r)),e.setCustomValidity(""));const a=this.disabledOf(r);e.disabled!==!!a&&(e.disabled=!!a);const o=a&&a!==!0?it(a,this.language)??null:null;this.#l(e,"aria-description",o),this.#l(e,"title",o);const u=Y0(e)?null:X0(e,s)?this.labelOf(r,e.value):this.labelOf(r);this.#l(e,"aria-label",u)}#E(e,t,r){if(r==="number"&&(e.type==="number"||e.type==="range")){const{steps:i}=t,s=Gt(e,t),n=s?{min:0,max:i.length-1,step:1}:{min:t.min,max:t.max,step:t.step};for(const[u,d]of Object.entries(n))d!==void 0&&Ce(e,u,String(d));if(n.step===void 0&&this.#l(e,"step","any"),e.type!=="range")return;const a=this.get(e.dataset.wwSetting),o=typeof a!="number"?null:t.control==="duration"?nu(a):t.unit?`${a} ${t.unit}`:s?String(a):null;this.#l(e,"aria-valuetext",o)}else if(r==="string"&&au.test(e.type)){const{pattern:i,minlength:s,maxlength:n}=t;i!==void 0&&e.localName==="input"&&Ce(e,"pattern",i),s!==void 0&&Ce(e,"minlength",String(s)),n!==void 0&&Ce(e,"maxlength",String(n))}}#y(e,t){if([...e.children].some(l=>!l.hasAttribute("data-ww-choice")))return;const{language:r}=this,i=l=>it(l.label,r)??l.value??"",s=t.unit?` ${t.unit}`:"",n=I(t)==="number"?(t.steps??[]).map(l=>({value:String(l),label:`${l}${s}`})):this.#f(t.options??[]),a=l=>l.children?l.children.flatMap(a):l.value===void 0?[]:[l],o=JSON.stringify([r,n]);if(this.#i.get(e)?.get("choices")===o&&e.options.length===n.flatMap(a).length)return;const u=e.ownerDocument,d=l=>{const h=u.createElement("option");return h.setAttribute("data-ww-choice",""),h.value=l.value,h.textContent=i(l),h};e.replaceChildren(...n.flatMap(l=>{if(!l.children)return l.value===void 0?[]:[d(l)];const h=u.createElement("optgroup");return h.setAttribute("data-ww-choice",""),h.label=i(l),h.append(...a(l).map(d)),[h]})),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("choices",o)}#g(e,t,r){const i=r.swatches??[],s=`ww-swatches-${t}`,n=e.getAttribute("list");if(n!==null&&n!==this.#i.get(e)?.get("list"))return;let a=this.#a.get(t);if(!i.length){a?.remove(),this.#a.delete(t),this.#l(e,"list",null);return}a||(a=e.ownerDocument.createElement("datalist"),a.id=s,a.setAttribute("data-ww-swatches",""),this.#a.set(t,a)),[...a.options].map(o=>o.value).join()!==i.join()&&a.replaceChildren(...i.map(o=>{const u=e.ownerDocument.createElement("option");return u.value=o,u})),a.parentNode!==this.root&&this.root.append(a),this.#l(e,"list",s)}#w(e,t){const r=e.target.closest?.("[data-ww-setting]");if(!qt(r))return;const i=r.dataset.wwSetting,s=this.declarations[i];if(!s)return;const n=r.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(i)||n&&!I0(this.host,n)){this.#s?.control===r&&this.#_(),ou(r,s,this.get(i));return}const a=Q0(r,s,this.get(i),t);if(a){this.#A(r);const o=this.set(i,a.value);r.setCustomValidity(o?"":this.#t.current.invalid)}else I(s)==="number"&&r.value.trim()!==""&&Ht(r,s)&&r.setCustomValidity(this.#t.current.invalidDuration);t&&this.#x(r)}#A(e){if(this.#s&&this.#s.control!==e&&this.#_(),!this.#s){let t;Yo(this.host,()=>new Promise(r=>t=r)),this.#s={control:e,close:t,timer:void 0}}clearTimeout(this.#s.timer),this.#s.timer=setTimeout(()=>this.#_(),this.#e.entryTimeout??5e3)}#x(e){this.#_();const t=e.dataset.wwSetting;for(const r of this.root.querySelectorAll("[data-ww-setting]"))qt(r)&&r.dataset.wwSetting===t&&this.#p(r,!0)}#_(){const e=this.#s;if(!e)return;this.#s=null,clearTimeout(e.timer);const t=this.connected?this.#e.rendered?.():void 0;t?t.then(e.close,e.close):e.close()}},Kt=new WeakMap,uu=new WeakSet;function rh(e,t,r){const i={attribute:Ye(t,r),reflect:!0,noAccessor:!0,converter:{fromAttribute:s=>iu(r,s),toAttribute:s=>su(r,s)}};e.createProperty(t,i),Object.defineProperty(e.prototype,t,{get(){const s=Kt.get(this);return s&&t in s?s[t]:ee(r)},set(s){const n=this[t],a=rt(r,s,n);if(tt(a,n))return;const o=Kt.get(this)??Kt.set(this,{}).get(this);o[t]=a,this.requestUpdate(t,n)},configurable:!0,enumerable:!0})}function ih(e,t,r={}){class i extends e{static settings=t;static finalize(){if(!uu.has(this)){uu.add(this);const n=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[a,o]of Object.entries(n??{}))rh(this,a,o)}e.finalize.call(this)}settingsCore=new th(this,{...r,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...n){super(...n);const a=this.constructor;for(const u of Object.keys(a.settings??{}))this.requestUpdate(u,void 0,{...a.getPropertyOptions(u),reflect:!1});const o=this.settingsCore;this.addController({hostConnected:()=>o.connect(),hostDisconnected:()=>o.disconnect(),hostUpdated:()=>o.refresh()})}get options(){return{...qe(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return i}var sh=H`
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
`,Jt=new Set,he=new Map,U,Zt="ltr",Xt="en",lu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(lu){const e=new MutationObserver(cu);Zt=document.documentElement.dir||"ltr",Xt=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function du(...e){e.map(t=>{const r=t.$code.toLowerCase();he.has(r)?he.set(r,Object.assign(Object.assign({},he.get(r)),t)):he.set(r,t),U||(U=t)}),cu()}function cu(){lu&&(Zt=document.documentElement.dir||"ltr",Xt=document.documentElement.lang||navigator.language),[...Jt.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var nh=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Jt.add(this.host)}hostDisconnected(){Jt.delete(this.host)}dir(){return`${this.host.dir||Zt}`.toLowerCase()}lang(){const e=`${this.host.lang||Xt}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return U?U.$code.toLowerCase():"en"}}getTranslationData(e){var t,r;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const s=i.language.toLowerCase(),n=(r=(t=i.region)===null||t===void 0?void 0:t.toLowerCase())!==null&&r!==void 0?r:"",a=he.get(`${s}-${n}`),o=he.get(s);return{locale:i,language:s,region:n,primary:a,secondary:o}}exists(e,t){var r;const{primary:i,secondary:s}=this.getTranslationData((r=t.lang)!==null&&r!==void 0?r:this.lang());return t=Object.assign({includeFallback:!1},t),!!(i&&i[e]||s&&s[e]||t.includeFallback&&U&&U[e])}term(e,...t){const{primary:r,secondary:i}=this.getTranslationData(this.lang());let s;if(r&&r[e])s=r[e];else if(i&&i[e])s=i[e];else if(U&&U[e])s=U[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof s=="function"?s(...t):s}date(e,t){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),t).format(e)}number(e,t){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),t).format(e)}relativeTime(e,t,r){return new Intl.RelativeTimeFormat(this.lang(),r).format(e,t)}},hu={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:e=>`Slide ${e}`,toggleColorFormat:"Toggle color format"};du(hu);var ah=hu,pu=class extends nh{};du(ah);var Qt=H`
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
`,fu=Object.defineProperty,oh=Object.defineProperties,uh=Object.getOwnPropertyDescriptor,lh=Object.getOwnPropertyDescriptors,vu=Object.getOwnPropertySymbols,dh=Object.prototype.hasOwnProperty,ch=Object.prototype.propertyIsEnumerable,gu=e=>{throw TypeError(e)},mu=(e,t,r)=>t in e?fu(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,Ee=(e,t)=>{for(var r in t||(t={}))dh.call(t,r)&&mu(e,r,t[r]);if(vu)for(var r of vu(t))ch.call(t,r)&&mu(e,r,t[r]);return e},bu=(e,t)=>oh(e,lh(t)),y=(e,t,r,i)=>{for(var s=i>1?void 0:i?uh(t,r):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(s=(i?a(t,r,s):a(s))||s);return i&&s&&fu(t,r,s),s},wu=(e,t,r)=>t.has(e)||gu("Cannot "+r),hh=(e,t,r)=>(wu(e,t,"read from private field"),r?r.call(e):t.get(e)),ph=(e,t,r)=>t.has(e)?gu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),fh=(e,t,r,i)=>(wu(e,t,"write to private field"),i?i.call(e,r):t.set(e,r),r),vh=e=>(t,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},gh={attribute:!0,type:String,converter:Pe,reflect:!1,hasChanged:ht},mh=(e=gh,t,r)=>{const{kind:i,metadata:s}=r;let n=globalThis.litPropertyMetadata.get(s);if(n===void 0&&globalThis.litPropertyMetadata.set(s,n=new Map),i==="setter"&&((e=Object.create(e)).wrapped=!0),n.set(r.name,e),i==="accessor"){const{name:a}=r;return{set(o){const u=t.get.call(this);t.set.call(this,o),this.requestUpdate(a,u,e,!0,o)},init(o){return o!==void 0&&this.C(a,void 0,e,o),o}}}if(i==="setter"){const{name:a}=r;return function(o){const u=this[a];t.call(this,o),this.requestUpdate(a,u,e,!0,o)}}throw Error("Unsupported decorator location: "+i)};function E(e){return(t,r)=>typeof r=="object"?mh(e,t,r):((i,s,n)=>{const a=s.hasOwnProperty(n);return s.constructor.createProperty(n,i),a?Object.getOwnPropertyDescriptor(s,n):void 0})(e,t,r)}function Ae(e){return E({...e,state:!0,attribute:!1})}var yu=(e,t,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,r),r);function _u(e,t){return(r,i,s)=>{const n=a=>a.renderRoot?.querySelector(e)??null;if(t){const{get:a,set:o}=typeof i=="object"?r:s??(()=>{const u=Symbol();return{get(){return this[u]},set(d){this[u]=d}}})();return yu(r,i,{get(){let u=a.call(this);return u===void 0&&(u=n(this),(u!==null||this.hasUpdated)&&o.call(this,u)),u}})}return yu(r,i,{get(){return n(this)}})}}var st,te=class extends X{constructor(){super(),ph(this,st,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){const r=new CustomEvent(e,Ee({bubbles:!0,cancelable:!1,composed:!0,detail:{}},t));return this.dispatchEvent(r),r}static define(e,t=this,r={}){const i=customElements.get(e);if(!i){try{customElements.define(e,t,r)}catch{customElements.define(e,class extends t{},r)}return}let s=" (unknown version)",n=s;"version"in t&&t.version&&(s=" v"+t.version),"version"in i&&i.version&&(n=" v"+i.version),!(s&&n&&s===n)&&console.warn(`Attempted to register <${e}>${s}, but <${e}>${n} has already been registered.`)}attributeChangedCallback(e,t,r){hh(this,st)||(this.constructor.elementProperties.forEach((i,s)=>{i.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),fh(this,st,!0)),super.attributeChangedCallback(e,t,r)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,r)=>{e.has(r)&&this[r]==null&&(this[r]=t)})}};st=new WeakMap,te.version="2.20.1",te.dependencies={},y([E()],te.prototype,"dir",2),y([E()],te.prototype,"lang",2);var Yt=class extends te{constructor(){super(...arguments),this.localize=new pu(this)}render(){return m`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};Yt.styles=[Qt,sh];var xe=new WeakMap,$e=new WeakMap,De=new WeakMap,er=new WeakSet,nt=new WeakMap,bh=class{constructor(e,t){this.handleFormData=r=>{const i=this.options.disabled(this.host),s=this.options.name(this.host),n=this.options.value(this.host),a=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!i&&!a&&typeof s=="string"&&s.length>0&&typeof n<"u"&&(Array.isArray(n)?n.forEach(o=>{r.formData.append(s,o.toString())}):r.formData.append(s,n.toString()))},this.handleFormSubmit=r=>{var i;const s=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&((i=xe.get(this.form))==null||i.forEach(a=>{this.setUserInteracted(a,!0)})),this.form&&!this.form.noValidate&&!s&&!n(this.host)&&(r.preventDefault(),r.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),nt.set(this.host,[])},this.handleInteraction=r=>{const i=nt.get(this.host);i.includes(r.type)||i.push(r.type),i.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const r=this.form.querySelectorAll("*");for(const i of r)if(typeof i.checkValidity=="function"&&!i.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const r=this.form.querySelectorAll("*");for(const i of r)if(typeof i.reportValidity=="function"&&!i.reportValidity())return!1}return!0},(this.host=e).addController(this),this.options=Ee({form:r=>{const i=r.form;if(i){const n=r.getRootNode().querySelector(`#${i}`);if(n)return n}return r.closest("form")},name:r=>r.name,value:r=>r.value,defaultValue:r=>r.defaultValue,disabled:r=>{var i;return(i=r.disabled)!=null?i:!1},reportValidity:r=>typeof r.reportValidity=="function"?r.reportValidity():!0,checkValidity:r=>typeof r.checkValidity=="function"?r.checkValidity():!0,setValue:(r,i)=>r.value=i,assumeInteractionOn:["sl-input"]},t)}hostConnected(){const e=this.options.form(this.host);e&&this.attachForm(e),nt.set(this.host,[]),this.options.assumeInteractionOn.forEach(t=>{this.host.addEventListener(t,this.handleInteraction)})}hostDisconnected(){this.detachForm(),nt.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){const e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,xe.has(this.form)?xe.get(this.form).add(this.host):xe.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),$e.has(this.form)||($e.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),De.has(this.form)||(De.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const e=xe.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),$e.has(this.form)&&(this.form.reportValidity=$e.get(this.form),$e.delete(this.form)),De.has(this.form)&&(this.form.checkValidity=De.get(this.form),De.delete(this.form)),this.form=void 0))}setUserInteracted(e,t){t?er.add(e):er.delete(e),e.requestUpdate()}doAction(e,t){if(this.form){const r=document.createElement("button");r.type=e,r.style.position="absolute",r.style.width="0",r.style.height="0",r.style.clipPath="inset(50%)",r.style.overflow="hidden",r.style.whiteSpace="nowrap",t&&(r.name=t.name,r.value=t.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(i=>{t.hasAttribute(i)&&r.setAttribute(i,t.getAttribute(i))})),this.form.append(r),r.click(),r.remove()}}getForm(){var e;return(e=this.form)!=null?e:null}reset(e){this.doAction("reset",e)}submit(e){this.doAction("submit",e)}setValidity(e){const t=this.host,r=!!er.has(t),i=!!t.required;t.toggleAttribute("data-required",i),t.toggleAttribute("data-optional",!i),t.toggleAttribute("data-invalid",!e),t.toggleAttribute("data-valid",e),t.toggleAttribute("data-user-invalid",!e&&r),t.toggleAttribute("data-user-valid",e&&r)}updateValidity(){const e=this.host;this.setValidity(e.validity.valid)}emitInvalidEvent(e){const t=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});e||t.preventDefault(),this.host.dispatchEvent(t)||e?.preventDefault()}},tr=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),Jh=Object.freeze(bu(Ee({},tr),{valid:!1,valueMissing:!0})),Zh=Object.freeze(bu(Ee({},tr),{valid:!1,customError:!0})),wh=H`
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
`,yh=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=r=>{const i=r.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===e.ELEMENT_NODE){const t=e;if(t.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},rr="";function Cu(e){rr=e}function _h(e=""){if(!rr){const t=[...document.getElementsByTagName("script")],r=t.find(i=>i.hasAttribute("data-shoelace"));if(r)Cu(r.getAttribute("data-shoelace"));else{const i=t.find(n=>/shoelace(\.min)?\.js($|\?)/.test(n.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(n.src));let s="";i&&(s=i.getAttribute("src")),Cu(s.split("/").slice(0,-1).join("/"))}}return rr.replace(/\/$/,"")+(e?`/${e.replace(/^\//,"")}`:"")}var Ch={name:"default",resolver:e=>_h(`assets/icons/${e}.svg`)},Eh=Ch,Eu={caret:`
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
  `},Ah={name:"system",resolver:e=>e in Eu?`data:image/svg+xml,${encodeURIComponent(Eu[e])}`:""},xh=Ah,$h=[Eh,xh],ir=[];function Dh(e){ir.push(e)}function kh(e){ir=ir.filter(t=>t!==e)}function Au(e){return $h.find(t=>t.name===e)}var Bh=H`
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
`;function sr(e,t){const r=Ee({waitUntilFirstUpdate:!1},t);return(i,s)=>{const{update:n}=i,a=Array.isArray(e)?e:[e];i.update=function(o){a.forEach(u=>{const d=u;if(o.has(d)){const v=o.get(d),l=this[d];v!==l&&(!r.waitUntilFirstUpdate||this.hasUpdated)&&this[s](v,l)}}),n.call(this,o)}}}var ke=Symbol(),at=Symbol(),nr,ar=new Map,L=class extends te{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(e,t){var r;let i;if(t?.spriteSheet)return this.svg=m`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(i=await fetch(e,{mode:"cors"}),!i.ok)return i.status===410?ke:at}catch{return at}try{const s=document.createElement("div");s.innerHTML=await i.text();const n=s.firstElementChild;if(((r=n?.tagName)==null?void 0:r.toLowerCase())!=="svg")return ke;nr||(nr=new DOMParser);const o=nr.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):ke}catch{return ke}}connectedCallback(){super.connectedCallback(),Dh(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),kh(this)}getIconSource(){const e=Au(this.library);return this.name&&e?{url:e.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var e;const{url:t,fromLibrary:r}=this.getIconSource(),i=r?Au(this.library):void 0;if(!t){this.svg=null;return}let s=ar.get(t);if(s||(s=this.resolveIcon(t,i),ar.set(t,s)),!this.initialRender)return;const n=await s;if(n===at&&ar.delete(t),t===this.getIconSource().url){if(Oc(n)){if(this.svg=n,i){await this.updateComplete;const a=this.shadowRoot.querySelector("[part='svg']");typeof i.mutator=="function"&&a&&i.mutator(a)}return}switch(n){case at:case ke:this.svg=null,this.emit("sl-error");break;default:this.svg=n.cloneNode(!0),(e=i?.mutator)==null||e.call(i,this.svg),this.emit("sl-load")}}}render(){return this.svg}};L.styles=[Qt,Bh],y([Ae()],L.prototype,"svg",2),y([E({reflect:!0})],L.prototype,"name",2),y([E()],L.prototype,"src",2),y([E()],L.prototype,"label",2),y([E({reflect:!0})],L.prototype,"library",2),y([sr("label")],L.prototype,"handleLabelChange",1),y([sr(["name","src","library"])],L.prototype,"setIcon",1);var Sh=Re(class extends Ie{constructor(e){if(super(e),e.type!==R.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in t)t[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(t)}const r=e.element.classList;for(const i of this.st)i in t||(r.remove(i),this.st.delete(i));for(const i in t){const s=!!t[i];s===this.st.has(i)||this.nt?.has(i)||(s?(r.add(i),this.st.add(i)):(r.remove(i),this.st.delete(i)))}return F}}),xu=Symbol.for(""),Oh=e=>{if(e?.r===xu)return e?._$litStatic$},$u=(e,...t)=>({_$litStatic$:t.reduce((r,i,s)=>r+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+e[s+1],e[0]),r:xu}),Du=new Map,or=e=>(t,...r)=>{const i=r.length;let s,n;const a=[],o=[];let u,d=0,v=!1;for(;d<i;){for(u=t[d];d<i&&(n=r[d],(s=Oh(n))!==void 0);)u+=s+t[++d],v=!0;d!==i&&o.push(n),a.push(u),d++}if(d===i&&a.push(t[i]),v){const l=a.join("$$lit$$");(t=Du.get(l))===void 0&&(a.raw=a,Du.set(l,t=a)),r=o}return e(t,...r)},ur=or(m),Xh=or(Fa),Qh=or(sc),W=e=>e??b,A=class extends te{constructor(){super(...arguments),this.formControlController=new bh(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new yh(this,"[default]","prefix","suffix"),this.localize=new pu(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:tr}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){const e=this.isLink(),t=e?$u`a`:$u`button`;return ur`
      <${t}
        part="base"
        class=${Sh({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${W(e?void 0:this.disabled)}
        type=${W(e?void 0:this.type)}
        title=${this.title}
        name=${W(e?void 0:this.name)}
        value=${W(e?void 0:this.value)}
        href=${W(e&&!this.disabled?this.href:void 0)}
        target=${W(e?this.target:void 0)}
        download=${W(e?this.download:void 0)}
        rel=${W(e?this.rel:void 0)}
        role=${W(e?void 0:"button")}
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
        ${this.caret?ur` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?ur`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${t}>
    `}};A.styles=[Qt,wh],A.dependencies={"sl-icon":L,"sl-spinner":Yt},y([_u(".button")],A.prototype,"button",2),y([Ae()],A.prototype,"hasFocus",2),y([Ae()],A.prototype,"invalid",2),y([E()],A.prototype,"title",2),y([E({reflect:!0})],A.prototype,"variant",2),y([E({reflect:!0})],A.prototype,"size",2),y([E({type:Boolean,reflect:!0})],A.prototype,"caret",2),y([E({type:Boolean,reflect:!0})],A.prototype,"disabled",2),y([E({type:Boolean,reflect:!0})],A.prototype,"loading",2),y([E({type:Boolean,reflect:!0})],A.prototype,"outline",2),y([E({type:Boolean,reflect:!0})],A.prototype,"pill",2),y([E({type:Boolean,reflect:!0})],A.prototype,"circle",2),y([E()],A.prototype,"type",2),y([E()],A.prototype,"name",2),y([E()],A.prototype,"value",2),y([E()],A.prototype,"href",2),y([E()],A.prototype,"target",2),y([E()],A.prototype,"rel",2),y([E()],A.prototype,"download",2),y([E()],A.prototype,"form",2),y([E({attribute:"formaction"})],A.prototype,"formAction",2),y([E({attribute:"formenctype"})],A.prototype,"formEnctype",2),y([E({attribute:"formmethod"})],A.prototype,"formMethod",2),y([E({attribute:"formnovalidate",type:Boolean})],A.prototype,"formNoValidate",2),y([E({attribute:"formtarget"})],A.prototype,"formTarget",2),y([sr("disabled",{waitUntilFirstUpdate:!0})],A.prototype,"handleDisabledChange",1);var M=class extends Error{constructor(e){super(e),this.code=e}},lr=/\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[a-z][a-z0-9]*|[+*/^%()-])/iy,ku={sqrt:Math.sqrt,abs:Math.abs,inv:e=>Su(1,e),sin:(e,t)=>cr(Math.sin,e,t),cos:(e,t)=>cr(Math.cos,e,t),tan:(e,t)=>{const r=Bu(e,t);if(Math.abs(Math.cos(r))<1e-15)throw new M("domain");return cr(Math.tan,e,t)},log:Math.log10,ln:Math.log,exp:Math.exp,pow10:e=>10**e},dr=256;function Bu(e,t){return t==="deg"?e%360*(Math.PI/180):e}function cr(e,t,r){const i=e(Bu(t,r));return r==="deg"&&t%90===0?Math.round(i):i}function re(e){if(Number.isNaN(e))throw new M("domain");if(!Number.isFinite(e))throw new M("range");return e}function Su(e,t){if(t===0)throw new M("division");return e/t}function jh(e){if(e.length>dr)throw new M("range");const t=[],r=e.trim();for(lr.lastIndex=0;lr.lastIndex<r.length;){const i=lr.exec(r);if(!i)throw new M("syntax");t.push(i[1].toLowerCase())}return t}var Ph=class{constructor(e,t){this.tokens=e,this.unit=t}index=0;parse(){const e=this.sum();if(this.index!==this.tokens.length)throw new M("syntax");return e}consume(e){return this.tokens[this.index]!==e?!1:(this.index+=1,!0)}sum(){let e=this.product();for(;;)if(this.consume("+"))e=re(e+this.product());else if(this.consume("-"))e=re(e-this.product());else return e}product(){let e=this.unary();for(;;)if(this.consume("*"))e=re(e*this.unary());else if(this.consume("/"))e=re(Su(e,this.unary()));else return e}unary(){if(this.consume("+"))return this.unary();if(this.consume("-"))return-this.unary();const e=this.percent();return this.consume("^")?re(e**this.unary()):e}percent(){let e=this.atom();for(;this.consume("%");)e/=100;return e}group(){const e=this.sum();if(!this.consume(")"))throw new M("syntax");return e}atom(){if(this.consume("("))return this.group();const e=this.tokens[this.index++];if(e==="pi")return Math.PI;if(e==="e")return Math.E;if(e&&/^[.\d]/.test(e))return re(Number(e));if(e&&Object.hasOwn(ku,e)&&this.consume("(")){const t=ku[e],r=this.group();if((e==="ln"||e==="log")&&r<=0)throw new M("domain");return re(t(r,this.unit))}throw new M("syntax")}};function Fh(e,t="deg"){return new Ph(jh(e),t).parse()}function Th(e){const t=Number(e.toPrecision(15));return(Number.isFinite(t)?t:e).toString()}var ot={expression:""},ie=/(?:[\d.%)]|pi|e)$/,Ou=/(?:[)%]|pi|e)$/,ju=/^[+*/^-]$/,Nh=/(?:\d+(?:\.\d*)?|\.\d+)$/;function Pu(e){return(e.match(/\(/g)?.length??0)-(e.match(/\)/g)?.length??0)}function hr(e){return e+")".repeat(Math.max(0,Pu(e)))}function pr(e,t){if(!e)return ot;const r=hr(e);try{return{expression:r,result:Fh(r,t)}}catch(i){if(i instanceof M)return{expression:e,error:i.code};throw i}}function Mh(e,t){if(ie.test(e)||t==="-"&&e!=="-"&&!/[+*/^-]-$/.test(e))return e+t;const r=e.replace(/[+*/^-]+$/,"");return ie.test(r)?r+t:e}function Lh(e,t){if(t===")")return Pu(e)>0&&ie.test(e)?e+t:e;if(t==="."){if(Ou.test(e))return e+"*0.";const s=e.match(Nh)?.[0];return s?.includes(".")?e:e+(s?".":"0.")}const i=(t==="pi"||t==="e"||t==="("?ie:Ou).test(e)?"*":"";return e+i+t}function Fu(e,t,r){const{expression:i}=e,s=e.result?.toString();if(t==="clear")return ot;if(t==="backspace")return{expression:i.replace(/(?:[a-z][a-z0-9]*\(|pi|.)$/,"")};if(t==="=")return s===void 0?pr(i,r):e;if(t==="square"){const d=s??i;return ie.test(d)?pr(`(${hr(d)})^2`,r):e}if(t.endsWith("(")&&t!=="("){const d=t.slice(0,-1);return s!==void 0||ie.test(i)?pr(`${d}(${hr(s??i)})`,r):i.length+t.length<=dr?{expression:i+t}:e}const n=ju.test(t)||t==="%",a=s===void 0?i:n?s:"",o=t==="^"&&s?.startsWith("-")?`(${a})`:a,u=ju.test(t)?Mh(o,t):t==="%"?ie.test(o)?o+t:o:Lh(o,t);return u.length<=dr?{expression:u}:e}var zh=[{value:"basic",label:{_:"Basic",de:"Grundrechenarten","de-DE":"Grundrechenarten"}},{value:"extended",label:{_:"Extended",de:"Erweitert","de-DE":"Erweitert"}},{value:"scientific",label:{_:"Scientific",de:"Wissenschaftlich","de-DE":"Wissenschaftlich"}}],Tu={de:{calculator:"Taschenrechner",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Geteilt",multiply:"Mal",minus:"Minus",plus:"Plus",decimal:"Dezimalkomma",open:"Klammer auf",close:"Klammer zu",square:"Quadrieren",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Betrag",ten:"Zehnerpotenz",degrees:"Grad. Zum Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Eingabe pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des Wertebereichs"},en:{calculator:"Calculator",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal point",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range"}},Rh=[{key:"clear",face:"AC",label:"clear",tone:"utility"},{key:"backspace",face:"\u232B",label:"backspace",tone:"utility"},{key:"%",label:"percent",tone:"utility"},{key:"/",face:"\xF7",label:"divide",tone:"operator"},{key:"7"},{key:"8"},{key:"9"},{key:"*",face:"\xD7",label:"multiply",tone:"operator"},{key:"4"},{key:"5"},{key:"6"},{key:"-",face:"\u2212",label:"minus",tone:"operator"},{key:"1"},{key:"2"},{key:"3"},{key:"+",label:"plus",tone:"operator"},{key:"0"},{key:".",label:"decimal"},{key:"=",label:"equals",tone:"equals"}],Ih=[{key:"(",label:"open"},{key:")",label:"close"},{key:"square",face:"x\xB2",label:"square"},{key:"sqrt(",face:"\u221A",label:"root"},{key:"pi",face:"\u03C0"},{key:"^",face:"x\u02B8",label:"power"},{key:"inv(",face:"1/x",label:"reciprocal"},{key:"abs(",face:"|x|",label:"absolute"}],Uh=[{key:"sin(",face:"sin"},{key:"cos(",face:"cos"},{key:"tan(",face:"tan"},{key:"e"},{key:"log(",face:"log"},{key:"ln(",face:"ln"},{key:"exp(",face:"e\u02E3"},{key:"pow10(",face:"10\u02E3",label:"ten"}],Wh={Enter:"=",Escape:"clear",Delete:"clear",Backspace:"backspace",",":".","\u2212":"-","\xD7":"*","\xF7":"/",\u03C0:"pi"},Vh={pi:"\u03C0",sqrt:"\u221A",pow10:"10^",inv:"1\xF7","*":"\xD7","/":"\xF7","-":"\u2212"},Nu,Mu,Lu,fr,zu,T,vr,gr,mr;zu=[vh("webwriter-companion-calculator")];var V=class extends(fr=ih(Ho,{level:{type:"select",default:"basic",label:{_:"Calculator level",de:"Schwierigkeitsstufe","de-DE":"Schwierigkeitsstufe"},options:[...zh]}}),Lu=[Ae()],Mu=[Ae()],Nu=[_u(".calculator")],fr){constructor(){super(...arguments),lt(this,vr,q(T,8,this,ot)),q(T,11,this),lt(this,gr,q(T,12,this,"deg")),q(T,15,this),lt(this,mr,q(T,16,this,null)),q(T,19,this)}get german(){return this.lang.toLowerCase().startsWith("de")}get labels(){return this.german?Tu.de:Tu.en}get keys(){const e=this.level;return[...e==="basic"?[]:Ih,...e==="scientific"?Uh:[],...Rh]}willUpdate(e){super.willUpdate(e),e.has("level")&&(this.calculation=ot,this.angle="deg")}updated(e){super.updated(e);for(const t of this.renderRoot.querySelectorAll(".line"))t.scrollLeft=t.scrollWidth}pretty(e){const t=e.replace(/pi|sqrt|pow10|inv|[*\/-]/g,r=>Vh[r]);return this.german?t.replace(/\./g,","):t}press(e,t){this.calculation=Fu(this.calculation,e,this.angle),t&&t.detail>0&&this.surface?.focus({preventScroll:!0})}keyDown(e){if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.key==="Enter"&&e.target!==this.surface)return;const t=Wh[e.key]??e.key;this.keys.some(r=>r.key===t)&&(e.preventDefault(),e.stopPropagation(),this.press(t))}changeAngle(e){this.angle=this.angle==="deg"?"rad":"deg",this.calculation.result!==void 0&&(this.calculation=Fu({expression:this.calculation.expression},"=",this.angle)),e.detail>0&&this.surface?.focus({preventScroll:!0})}renderKey(e){const t=e.face??(e.key==="."&&this.german?",":e.key),r=e.label?this.labels[e.label]:t;return m`<sl-button class="key ${e.tone??(e.key.length>1?"function":"")}" data-key=${e.key}
			type="button" size="small" variant=${e.tone==="equals"?"primary":"default"} title=${r}
			@click=${i=>this.press(e.key,i)}>
			${e.label?m`<span aria-hidden="true">${t}</span><span class="sr-only">${r}</span>`:t}
		</sl-button>`}render(){const{expression:e,result:t,error:r}=this.calculation,i=r?this.pretty(e):t===void 0?"":`${this.pretty(e)} =`,s=r?this.labels[r]:this.pretty(t===void 0?e||"0":Th(t)),n=this.angle==="deg"?this.labels.degrees:this.labels.radians;return m`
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
		`}};T=Hu(fr),vr=new WeakMap,gr=new WeakMap,mr=new WeakMap,Se(T,4,"calculation",Lu,V,vr),Se(T,4,"angle",Mu,V,gr),Se(T,4,"surface",Nu,V,mr),V=Se(T,0,"WebwriterCompanionCalculator",zu,V),Cr(V,"scopedElements",{"sl-button":A,"sl-icon":L,"sl-spinner":Yt}),Cr(V,"styles",H`
		:host {
			--calculator-border: var(--sl-color-neutral-300, #d6dae0);
			--calculator-accent: #087db6;
			--sl-color-primary-500: #2198d0;
			--sl-color-primary-600: var(--calculator-accent);
			--sl-color-primary-700: #076898;
			display: flex;
			box-sizing: border-box;
			inline-size: 236px;
			max-inline-size: 100%;
			min-inline-size: min(166px, 100%);
			min-block-size: 212px;
			resize: both;
			overflow: auto;
			scrollbar-width: thin;
			border: 1px solid var(--calculator-border);
			border-radius: 6px;
			box-shadow: 0 1px 4px #202e3d1c;
			background: #f8f9fa;
			color: var(--sl-color-neutral-900, #202835);
			font: 0.875rem/1.25 system-ui, sans-serif;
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
			outline: 2px solid var(--calculator-accent);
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
			border: 1px solid var(--calculator-border);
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
		.sr-only {
			position: absolute;
			inline-size: 1px;
			block-size: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	`),q(T,1,V);export{V as WebwriterCompanionCalculator};/*! Bundled license information:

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
