var sl=Object.create,Oe=Object.defineProperty,al=Object.getOwnPropertyDescriptor,nl=Object.getOwnPropertyNames,kr=(e,t)=>(t=Symbol[e])?t:Symbol.for("Symbol."+e),oe=e=>{throw TypeError(e)},Dr=(e,t,r)=>t in e?Oe(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,Br=(e,t)=>Oe(e,"name",{value:t,configurable:!0}),f=(e,t)=>function(){return e&&(t=(0,e[nl(e)[0]])(e=0)),t},p=(e,t)=>{for(var r in t)Oe(e,r,{get:t[r],enumerable:!0})},ol=e=>[,,,sl(e?.[kr("metadata")]??null)],Sr=["class","method","getter","setter","accessor","field","value","get","set"],ge=e=>e!==void 0&&typeof e!="function"?oe("Function expected"):e,ul=(e,t,r,i,s)=>({kind:Sr[e],name:t,metadata:i,addInitializer:a=>r._?oe("Already initialized"):s.push(ge(a||null))}),ll=(e,t)=>Dr(t,kr("metadata"),e[3]),j=(e,t,r,i)=>{for(var s=0,a=e[t>>1],n=a&&a.length;s<n;s++)t&1?a[s].call(r):i=a[s].call(r,i);return i},U=(e,t,r,i,s,a)=>{var n,o,u,d,v,l=t&7,h=!!(t&8),c=!!(t&16),g=l>3?e.length+1:l?h?1:2:0,y=Sr[l+5],E=l>3&&(e[g-1]=[]),_=e[g]||(e[g]=[]),$=l&&(!c&&!h&&(s=s.prototype),l<5&&(l>3||!c)&&al(l<4?s:{get[r](){return Pr(this,a)},set[r](S){return Or(this,a,S)}},r));l?c&&l<4&&Br(a,(l>2?"set ":l>1?"get ":"")+r):Br(s,r);for(var T=i.length-1;T>=0;T--)d=ul(l,r,u={},e[3],_),l&&(d.static=h,d.private=c,v=d.access={has:c?S=>dl(s,S):S=>r in S},l^3&&(v.get=c?S=>(l^1?Pr:cl)(S,s,l^4?a:$.get):S=>S[r]),l>2&&(v.set=c?(S,z)=>Or(S,s,z,l^4?a:$.set):(S,z)=>S[r]=z)),o=(0,i[T])(l?l<4?c?a:$[y]:l>4?void 0:{get:$.get,set:$.set}:s,d),u._=1,l^4||o===void 0?ge(o)&&(l>4?E.unshift(o):l?c?a=o:$[y]=o:s=o):typeof o!="object"||o===null?oe("Object expected"):(ge(n=o.get)&&($.get=n),ge(n=o.set)&&($.set=n),ge(n=o.init)&&E.unshift(n));return l||ll(e,s),$&&Oe(s,r,$),c?l^4?a:$:s},jr=(e,t,r)=>Dr(e,typeof t!="symbol"?t+"":t,r),pt=(e,t,r)=>t.has(e)||oe("Cannot "+r),dl=(e,t)=>Object(t)!==t?oe('Cannot use the "in" operator on this value'):e.has(t),Pr=(e,t,r)=>(pt(e,t,"read from private field"),r?r.call(e):t.get(e)),J=(e,t,r)=>t.has(e)?oe("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),Or=(e,t,r,i)=>(pt(e,t,"write to private field"),i?i.call(e,r):t.set(e,r),r),cl=(e,t,r)=>(pt(e,t,"access private method"),r),Fr={};p(Fr,{default:()=>Nr});var Nr,hl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Nr={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Tr={};p(Tr,{default:()=>Mr});var Mr,pl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){Mr={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),zr={};p(zr,{default:()=>Lr});var Lr,fl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/am.js"(){Lr={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),Wr={};p(Wr,{default:()=>Rr});var Rr,vl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ar.js"(){Rr={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),Ir={};p(Ir,{default:()=>Ur});var Ur,gl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/az.js"(){Ur={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),Vr={};p(Vr,{default:()=>qr});var qr,ml=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/be.js"(){qr={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Hr={};p(Hr,{default:()=>Gr});var Gr,bl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/bg.js"(){Gr={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Kr={};p(Kr,{default:()=>Jr});var Jr,wl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/bn.js"(){Jr={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),Zr={};p(Zr,{default:()=>Xr});var Xr,yl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/bs.js"(){Xr={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Qr={};p(Qr,{default:()=>Yr});var Yr,_l=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ca.js"(){Yr={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),ei={};p(ei,{default:()=>ti});var ti,Cl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){ti={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),ri={};p(ri,{default:()=>ii});var ii,El=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ckb.js"(){ii={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),si={};p(si,{default:()=>ai});var ai,Al=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){ai={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),ni={};p(ni,{default:()=>oi});var oi,xl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/cs.js"(){oi={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),ui={};p(ui,{default:()=>li});var li,$l=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/cy.js"(){li={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),di={};p(di,{default:()=>ci});var ci,kl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/da.js"(){ci={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),hi={};p(hi,{default:()=>pi});var pi,Dl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/de.js"(){pi={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),fi={};p(fi,{default:()=>vi});var vi,Bl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/dv.js"(){vi={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),gi={};p(gi,{default:()=>mi});var mi,Sl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/el.js"(){mi={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),bi={};p(bi,{default:()=>wi});var wi,jl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/es.js"(){wi={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),yi={};p(yi,{default:()=>_i});var _i,Pl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/et.js"(){_i={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),Ci={};p(Ci,{default:()=>Ei});var Ei,Ol=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/eu.js"(){Ei={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),Ai={};p(Ai,{default:()=>xi});var xi,Fl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/fa.js"(){xi={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),$i={};p($i,{default:()=>ki});var ki,Nl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/fi.js"(){ki={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Di={};p(Di,{default:()=>Bi});var Bi,Tl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/fil.js"(){Bi={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),Si={};p(Si,{default:()=>ji});var ji,Ml=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/fr.js"(){ji={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),Pi={};p(Pi,{default:()=>Oi});var Oi,zl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ga.js"(){Oi={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Fi={};p(Fi,{default:()=>Ni});var Ni,Ll=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/gl.js"(){Ni={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Ti={};p(Ti,{default:()=>Mi});var Mi,Wl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/gu.js"(){Mi={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),zi={};p(zi,{default:()=>Li});var Li,Rl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ha.js"(){Li={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),Wi={};p(Wi,{default:()=>Ri});var Ri,Il=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/he.js"(){Ri={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),Ii={};p(Ii,{default:()=>Ui});var Ui,Ul=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/hi.js"(){Ui={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),Vi={};p(Vi,{default:()=>qi});var qi,Vl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/hr.js"(){qi={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Hi={};p(Hi,{default:()=>Gi});var Gi,ql=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/hu.js"(){Gi={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),Ki={};p(Ki,{default:()=>Ji});var Ji,Hl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/hy.js"(){Ji={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),Zi={};p(Zi,{default:()=>Xi});var Xi,Gl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/id.js"(){Xi={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),Qi={};p(Qi,{default:()=>Yi});var Yi,Kl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/is.js"(){Yi={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),es={};p(es,{default:()=>ts});var ts,Jl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/it.js"(){ts={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),rs={};p(rs,{default:()=>is});var is,Zl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ja.js"(){is={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),ss={};p(ss,{default:()=>as});var as,Xl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/jv.js"(){as={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),ns={};p(ns,{default:()=>os});var os,Ql=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ka.js"(){os={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),us={};p(us,{default:()=>ls});var ls,Yl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/kk.js"(){ls={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),ds={};p(ds,{default:()=>cs});var cs,ed=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/km.js"(){cs={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),hs={};p(hs,{default:()=>ps});var ps,td=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/kn.js"(){ps={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),fs={};p(fs,{default:()=>vs});var vs,rd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ko.js"(){vs={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),gs={};p(gs,{default:()=>ms});var ms,id=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ku.js"(){ms={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),bs={};p(bs,{default:()=>ws});var ws,sd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){ws={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),ys={};p(ys,{default:()=>_s});var _s,ad=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){_s={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),Cs={};p(Cs,{default:()=>Es});var Es,nd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ky.js"(){Es={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),As={};p(As,{default:()=>xs});var xs,od=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/la.js"(){xs={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),$s={};p($s,{default:()=>ks});var ks,ud=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/lb.js"(){ks={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),Ds={};p(Ds,{default:()=>Bs});var Bs,ld=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/lo.js"(){Bs={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),Ss={};p(Ss,{default:()=>js});var js,dd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/lt.js"(){js={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),Ps={};p(Ps,{default:()=>Os});var Os,cd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/lv.js"(){Os={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),Fs={};p(Fs,{default:()=>Ns});var Ns,hd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/mk.js"(){Ns={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ts={};p(Ts,{default:()=>Ms});var Ms,pd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ml.js"(){Ms={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),zs={};p(zs,{default:()=>Ls});var Ls,fd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/mn.js"(){Ls={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),Ws={};p(Ws,{default:()=>Rs});var Rs,vd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/mr.js"(){Rs={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),Is={};p(Is,{default:()=>Us});var Us,gd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ms.js"(){Us={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),Vs={};p(Vs,{default:()=>qs});var qs,md=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/mt.js"(){qs={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),Hs={};p(Hs,{default:()=>Gs});var Gs,bd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/my.js"(){Gs={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),Ks={};p(Ks,{default:()=>Js});var Js,wd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/nb.js"(){Js={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Zs={};p(Zs,{default:()=>Xs});var Xs,yd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ne.js"(){Xs={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),Qs={};p(Qs,{default:()=>Ys});var Ys,_d=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/nl.js"(){Ys={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),ea={};p(ea,{default:()=>ta});var ta,Cd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/nn.js"(){ta={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),ra={};p(ra,{default:()=>ia});var ia,Ed=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/no.js"(){ia={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),sa={};p(sa,{default:()=>aa});var aa,Ad=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/om.js"(){aa={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),na={};p(na,{default:()=>oa});var oa,xd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/or.js"(){oa={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),ua={};p(ua,{default:()=>la});var la,$d=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pa.js"(){la={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),da={};p(da,{default:()=>ca});var ca,kd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pl.js"(){ca={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),ha={};p(ha,{default:()=>pa});var pa,Dd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ps.js"(){pa={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),fa={};p(fa,{default:()=>va});var va,Bd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pt.js"(){va={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),ga={};p(ga,{default:()=>ma});var ma,Sd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){ma={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),ba={};p(ba,{default:()=>wa});var wa,jd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){wa={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),ya={};p(ya,{default:()=>_a});var _a,Pd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ro.js"(){_a={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),Ca={};p(Ca,{default:()=>Ea});var Ea,Od=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ru.js"(){Ea={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Aa={};p(Aa,{default:()=>xa});var xa,Fd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/si.js"(){xa={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),$a={};p($a,{default:()=>ka});var ka,Nd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sk.js"(){ka={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),Da={};p(Da,{default:()=>Ba});var Ba,Td=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sl.js"(){Ba={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),Sa={};p(Sa,{default:()=>ja});var ja,Md=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/so.js"(){ja={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),Pa={};p(Pa,{default:()=>Oa});var Oa,zd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sq.js"(){Oa={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Fa={};p(Fa,{default:()=>Na});var Na,Ld=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr.js"(){Na={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ta={};p(Ta,{default:()=>Ma});var Ma,Wd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){Ma={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),za={};p(za,{default:()=>La});var La,Rd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){La={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),Wa={};p(Wa,{default:()=>Ra});var Ra,Id=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){Ra={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Ia={};p(Ia,{default:()=>Ua});var Ua,Ud=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){Ua={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Va={};p(Va,{default:()=>qa});var qa,Vd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sv.js"(){qa={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),Ha={};p(Ha,{default:()=>Ga});var Ga,qd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sw.js"(){Ga={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),Ka={};p(Ka,{default:()=>Ja});var Ja,Hd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ta.js"(){Ja={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),Za={};p(Za,{default:()=>Xa});var Xa,Gd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/te.js"(){Xa={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),Qa={};p(Qa,{default:()=>Ya});var Ya,Kd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/tg.js"(){Ya={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),en={};p(en,{default:()=>tn});var tn,Jd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/th.js"(){tn={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),rn={};p(rn,{default:()=>sn});var sn,Zd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ti.js"(){sn={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),an={};p(an,{default:()=>nn});var nn,Xd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/tk.js"(){nn={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),on={};p(on,{default:()=>un});var un,Qd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/tpi.js"(){un={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),ln={};p(ln,{default:()=>dn});var dn,Yd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/tr.js"(){dn={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),cn={};p(cn,{default:()=>hn});var hn,ec=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/uk.js"(){hn={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),pn={};p(pn,{default:()=>fn});var fn,tc=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ur.js"(){fn={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),vn={};p(vn,{default:()=>gn});var gn,rc=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/uz.js"(){gn={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),mn={};p(mn,{default:()=>bn});var bn,ic=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/vi.js"(){bn={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),wn={};p(wn,{default:()=>yn});var yn,sc=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){yn={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),_n={};p(_n,{default:()=>Cn});var Cn,ac=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){Cn={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),En={};p(En,{default:()=>An});var An,nc=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/zh.js"(){An={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),xn={};p(xn,{default:()=>$n});var $n,oc=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){$n={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),kn={};p(kn,{default:()=>Dn});var Dn,uc=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){Dn={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Fe=globalThis,ft=Fe.ShadowRoot&&(Fe.ShadyCSS===void 0||Fe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,vt=Symbol(),Bn=new WeakMap,Sn=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==vt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(ft&&e===void 0){const r=t!==void 0&&t.length===1;r&&(e=Bn.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Bn.set(t,e))}return e}toString(){return this.cssText}},lc=e=>new Sn(typeof e=="string"?e:e+"",void 0,vt),R=(e,...t)=>{const r=e.length===1?e[0]:t.reduce((i,s,a)=>i+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[a+1],e[0]);return new Sn(r,e,vt)},jn=(e,t)=>{if(ft)e.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of t){const i=document.createElement("style"),s=Fe.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=r.cssText,e.appendChild(i)}},Pn=ft?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let r="";for(const i of t.cssRules)r+=i.cssText;return lc(r)})(e):e,{is:dc,defineProperty:cc,getOwnPropertyDescriptor:hc,getOwnPropertyNames:pc,getOwnPropertySymbols:fc,getPrototypeOf:vc}=Object,Ne=globalThis,On=Ne.trustedTypes,gc=On?On.emptyScript:"",mc=Ne.reactiveElementPolyfillSupport,me=(e,t)=>e,Te={toAttribute(e,t){switch(t){case Boolean:e=e?gc:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},gt=(e,t)=>!dc(e,t),Fn={attribute:!0,type:String,converter:Te,reflect:!1,useDefault:!1,hasChanged:gt};Symbol.metadata??=Symbol("metadata"),Ne.litPropertyMetadata??=new WeakMap;var ue=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Fn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const r=Symbol(),i=this.getPropertyDescriptor(e,r,t);i!==void 0&&cc(this.prototype,e,i)}}static getPropertyDescriptor(e,t,r){const{get:i,set:s}=hc(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:i,set(a){const n=i?.call(this);s?.call(this,a),this.requestUpdate(e,n,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Fn}static _$Ei(){if(this.hasOwnProperty(me("elementProperties")))return;const e=vc(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(me("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(me("properties"))){const t=this.properties,r=[...pc(t),...fc(t)];for(const i of r)this.createProperty(i,t[i])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[r,i]of t)this.elementProperties.set(r,i)}this._$Eh=new Map;for(const[t,r]of this.elementProperties){const i=this._$Eu(t,r);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const r=new Set(e.flat(1/0).reverse());for(const i of r)t.unshift(Pn(i))}else e!==void 0&&t.push(Pn(e));return t}static _$Eu(e,t){const r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return jn(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){const r=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,r);if(i!==void 0&&r.reflect===!0){const s=(r.converter?.toAttribute!==void 0?r.converter:Te).toAttribute(t,r.type);this._$Em=e,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(e,t){const r=this.constructor,i=r._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const s=r.getPropertyOptions(i),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Te;this._$Em=i;const n=a.fromAttribute(t,s.type);this[i]=n??this._$Ej?.get(i)??n,this._$Em=null}}requestUpdate(e,t,r,i=!1,s){if(e!==void 0){const a=this.constructor;if(i===!1&&(s=this[e]),r??=a.getPropertyOptions(e),!((r.hasChanged??gt)(s,t)||r.useDefault&&r.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:i,wrapped:s},a){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),s!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[i,s]of r){const{wrapped:a}=s,n=this[i];a!==!0||this._$AL.has(i)||n===void 0||this.C(i,void 0,s,n)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};ue.elementStyles=[],ue.shadowRootOptions={mode:"open"},ue[me("elementProperties")]=new Map,ue[me("finalized")]=new Map,mc?.({ReactiveElement:ue}),(Ne.reactiveElementVersions??=[]).push("2.1.2");var mt=globalThis,Nn=e=>e,Me=mt.trustedTypes,Tn=Me?Me.createPolicy("lit-html",{createHTML:e=>e}):void 0,bt="$lit$",V=`lit$${Math.random().toFixed(9).slice(2)}$`,wt="?"+V,bc=`<${wt}>`,X=document,be=()=>X.createComment(""),we=e=>e===null||typeof e!="object"&&typeof e!="function",yt=Array.isArray,Mn=e=>yt(e)||typeof e?.[Symbol.iterator]=="function",_t=`[ 	
\f\r]`,ye=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,zn=/-->/g,Ln=/>/g,Q=RegExp(`>|${_t}(?:([^\\s"'>=/]+)(${_t}*=${_t}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Wn=/'/g,Rn=/"/g,In=/^(?:script|style|textarea|title)$/i,Ct=e=>(t,...r)=>({_$litType$:e,strings:t,values:r}),m=Ct(1),Un=Ct(2),wc=Ct(3),M=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Vn=new WeakMap,Y=X.createTreeWalker(X,129);function qn(e,t){if(!yt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Tn!==void 0?Tn.createHTML(t):t}var Hn=(e,t)=>{const r=e.length-1,i=[];let s,a=t===2?"<svg>":t===3?"<math>":"",n=ye;for(let o=0;o<r;o++){const u=e[o];let d,v,l=-1,h=0;for(;h<u.length&&(n.lastIndex=h,v=n.exec(u),v!==null);)h=n.lastIndex,n===ye?v[1]==="!--"?n=zn:v[1]!==void 0?n=Ln:v[2]!==void 0?(In.test(v[2])&&(s=RegExp("</"+v[2],"g")),n=Q):v[3]!==void 0&&(n=Q):n===Q?v[0]===">"?(n=s??ye,l=-1):v[1]===void 0?l=-2:(l=n.lastIndex-v[2].length,d=v[1],n=v[3]===void 0?Q:v[3]==='"'?Rn:Wn):n===Rn||n===Wn?n=Q:n===zn||n===Ln?n=ye:(n=Q,s=void 0);const c=n===Q&&e[o+1].startsWith("/>")?" ":"";a+=n===ye?u+bc:l>=0?(i.push(d),u.slice(0,l)+bt+u.slice(l)+V+c):u+V+(l===-2?o:c)}return[qn(e,a+(e[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},Et=class tl{constructor({strings:t,_$litType$:r},i){let s;this.parts=[];let a=0,n=0;const o=t.length-1,u=this.parts,[d,v]=Hn(t,r);if(this.el=tl.createElement(d,i),Y.currentNode=this.el.content,r===2||r===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(s=Y.nextNode())!==null&&u.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(const l of s.getAttributeNames())if(l.endsWith(bt)){const h=v[n++],c=s.getAttribute(l).split(V),g=/([.?@])?(.*)/.exec(h);u.push({type:1,index:a,name:g[2],strings:c,ctor:g[1]==="."?Kn:g[1]==="?"?Jn:g[1]==="@"?Zn:_e}),s.removeAttribute(l)}else l.startsWith(V)&&(u.push({type:6,index:a}),s.removeAttribute(l));if(In.test(s.tagName)){const l=s.textContent.split(V),h=l.length-1;if(h>0){s.textContent=Me?Me.emptyScript:"";for(let c=0;c<h;c++)s.append(l[c],be()),Y.nextNode(),u.push({type:2,index:++a});s.append(l[h],be())}}}else if(s.nodeType===8)if(s.data===wt)u.push({type:2,index:a});else{let l=-1;for(;(l=s.data.indexOf(V,l+1))!==-1;)u.push({type:7,index:a}),l+=V.length-1}a++}}static createElement(t,r){const i=X.createElement("template");return i.innerHTML=t,i}};function ee(e,t,r=e,i){if(t===M)return t;let s=i!==void 0?r._$Co?.[i]:r._$Cl;const a=we(t)?void 0:t._$litDirective$;return s?.constructor!==a&&(s?._$AO?.(!1),a===void 0?s=void 0:(s=new a(e),s._$AT(e,r,i)),i!==void 0?(r._$Co??=[])[i]=s:r._$Cl=s),s!==void 0&&(t=ee(e,s._$AS(e,t.values),s,i)),t}var Gn=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:r}=this._$AD,i=(e?.creationScope??X).importNode(t,!0);Y.currentNode=i;let s=Y.nextNode(),a=0,n=0,o=r[0];for(;o!==void 0;){if(a===o.index){let u;o.type===2?u=new ze(s,s.nextSibling,this,e):o.type===1?u=new o.ctor(s,o.name,o.strings,this,e):o.type===6&&(u=new Xn(s,this,e)),this._$AV.push(u),o=r[++n]}a!==o?.index&&(s=Y.nextNode(),a++)}return Y.currentNode=X,i}p(e){let t=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},ze=class rl{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,r,i,s){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&t?.nodeType===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=ee(this,t,r),we(t)?t===b||t==null||t===""?(this._$AH!==b&&this._$AR(),this._$AH=b):t!==this._$AH&&t!==M&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Mn(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==b&&we(this._$AH)?this._$AA.nextSibling.data=t:this.T(X.createTextNode(t)),this._$AH=t}$(t){const{values:r,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=Et.createElement(qn(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(r);else{const a=new Gn(s,this),n=a.u(this.options);a.p(r),this.T(n),this._$AH=a}}_$AC(t){let r=Vn.get(t.strings);return r===void 0&&Vn.set(t.strings,r=new Et(t)),r}k(t){yt(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let i,s=0;for(const a of t)s===r.length?r.push(i=new rl(this.O(be()),this.O(be()),this,this.options)):i=r[s],i._$AI(a),s++;s<r.length&&(this._$AR(i&&i._$AB.nextSibling,s),r.length=s)}_$AR(t=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);t!==this._$AB;){const i=Nn(t).nextSibling;Nn(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},_e=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,i,s){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=b}_$AI(e,t=this,r,i){const s=this.strings;let a=!1;if(s===void 0)e=ee(this,e,t,0),a=!we(e)||e!==this._$AH&&e!==M,a&&(this._$AH=e);else{const n=e;let o,u;for(e=s[0],o=0;o<s.length-1;o++)u=ee(this,n[r+o],t,o),u===M&&(u=this._$AH[o]),a||=!we(u)||u!==this._$AH[o],u===b?e=b:e!==b&&(e+=(u??"")+s[o+1]),this._$AH[o]=u}a&&!i&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Kn=class extends _e{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}},Jn=class extends _e{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}},Zn=class extends _e{constructor(e,t,r,i,s){super(e,t,r,i,s),this.type=5}_$AI(e,t=this){if((e=ee(this,e,t,0)??b)===M)return;const r=this._$AH,i=e===b&&r!==b||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,s=e!==b&&(r===b||i);i&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Xn=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){ee(this,e)}},yc={M:bt,P:V,A:wt,C:1,L:Hn,R:Gn,D:Mn,V:ee,I:ze,H:_e,N:Jn,U:Zn,B:Kn,F:Xn},_c=mt.litHtmlPolyfillSupport;_c?.(Et,ze),(mt.litHtmlVersions??=[]).push("3.3.3");var Cc=(e,t,r)=>{const i=r?.renderBefore??t;let s=i._$litPart$;if(s===void 0){const a=r?.renderBefore??null;i._$litPart$=s=new ze(t.insertBefore(be(),a),a,void 0,r??{})}return s._$AI(e),s},At=globalThis,te=class extends ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Cc(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return M}};te._$litElement$=!0,te.finalized=!0,At.litElementHydrateSupport?.({LitElement:te});var Ec=At.litElementPolyfillSupport;Ec?.({LitElement:te}),(At.litElementVersions??=[]).push("4.2.2");function Qn(e,t){return Object.is(e,t)}var B=null,Ce=!1,Le=1,We=Symbol("SIGNAL");function le(e){const t=B;return B=e,t}function Ac(){return B}function xc(){return Ce}var xt={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Re(e){if(Ce)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(B===null)return;B.consumerOnSignalRead(e);const t=B.nextProducerIndex++;if(de(B),t<B.producerNode.length&&B.producerNode[t]!==e&&$t(B)){const r=B.producerNode[t];Ie(r,B.producerIndexOfThis[t])}B.producerNode[t]!==e&&(B.producerNode[t]=e,B.producerIndexOfThis[t]=$t(B)?to(e,B,t):0),B.producerLastReadVersion[t]=e.version}function $c(){Le++}function Yn(e){if(!(!e.dirty&&e.lastCleanEpoch===Le)){if(!e.producerMustRecompute(e)&&!jc(e)){e.dirty=!1,e.lastCleanEpoch=Le;return}e.producerRecomputeValue(e),e.dirty=!1,e.lastCleanEpoch=Le}}function eo(e){if(e.liveConsumerNode===void 0)return;const t=Ce;Ce=!0;try{for(const r of e.liveConsumerNode)r.dirty||Dc(r)}finally{Ce=t}}function kc(){return B?.consumerAllowSignalWrites!==!1}function Dc(e){e.dirty=!0,eo(e),e.consumerMarkedDirty?.call(e.wrapper??e)}function Bc(e){return e&&(e.nextProducerIndex=0),le(e)}function Sc(e,t){if(le(t),!(!e||e.producerNode===void 0||e.producerIndexOfThis===void 0||e.producerLastReadVersion===void 0)){if($t(e))for(let r=e.nextProducerIndex;r<e.producerNode.length;r++)Ie(e.producerNode[r],e.producerIndexOfThis[r]);for(;e.producerNode.length>e.nextProducerIndex;)e.producerNode.pop(),e.producerLastReadVersion.pop(),e.producerIndexOfThis.pop()}}function jc(e){de(e);for(let t=0;t<e.producerNode.length;t++){const r=e.producerNode[t],i=e.producerLastReadVersion[t];if(i!==r.version||(Yn(r),i!==r.version))return!0}return!1}function to(e,t,r){if(kt(e),de(e),e.liveConsumerNode.length===0){e.watched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)e.producerIndexOfThis[i]=to(e.producerNode[i],e,i)}return e.liveConsumerIndexOfThis.push(r),e.liveConsumerNode.push(t)-1}function Ie(e,t){if(kt(e),de(e),typeof ngDevMode<"u"&&ngDevMode&&t>=e.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${t} is out of bounds of ${e.liveConsumerNode.length} consumers)`);if(e.liveConsumerNode.length===1){e.unwatched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)Ie(e.producerNode[i],e.producerIndexOfThis[i])}const r=e.liveConsumerNode.length-1;if(e.liveConsumerNode[t]=e.liveConsumerNode[r],e.liveConsumerIndexOfThis[t]=e.liveConsumerIndexOfThis[r],e.liveConsumerNode.length--,e.liveConsumerIndexOfThis.length--,t<e.liveConsumerNode.length){const i=e.liveConsumerIndexOfThis[t],s=e.liveConsumerNode[t];de(s),s.producerIndexOfThis[i]=t}}function $t(e){return e.consumerIsAlwaysLive||(e?.liveConsumerNode?.length??0)>0}function de(e){e.producerNode??=[],e.producerIndexOfThis??=[],e.producerLastReadVersion??=[]}function kt(e){e.liveConsumerNode??=[],e.liveConsumerIndexOfThis??=[]}function ro(e){if(Yn(e),Re(e),e.value===St)throw e.error;return e.value}function Pc(e){const t=Object.create(Oc);t.computation=e;const r=()=>ro(t);return r[We]=t,r}var Dt=Symbol("UNSET"),Bt=Symbol("COMPUTING"),St=Symbol("ERRORED"),Oc={...xt,value:Dt,dirty:!0,error:null,equal:Qn,producerMustRecompute(e){return e.value===Dt||e.value===Bt},producerRecomputeValue(e){if(e.value===Bt)throw new Error("Detected cycle in computations.");const t=e.value;e.value=Bt;const r=Bc(e);let i,s=!1;try{i=e.computation.call(e.wrapper),s=t!==Dt&&t!==St&&e.equal.call(e.wrapper,t,i)}catch(a){i=St,e.error=a}finally{Sc(e,r)}if(s){e.value=t;return}e.value=i,e.version++}};function Fc(){throw new Error}var Nc=Fc;function Tc(){Nc()}function Mc(e){const t=Object.create(Wc);t.value=e;const r=()=>(Re(t),t.value);return r[We]=t,r}function zc(){return Re(this),this.value}function Lc(e,t){kc()||Tc(),e.equal.call(e.wrapper,e.value,t)||(e.value=t,Rc(e))}var Wc={...xt,equal:Qn,value:void 0};function Rc(e){e.version++,$c(),eo(e)}var P=Symbol("node"),D;(e=>{class t{[P];#e(){}static{e.isState=s=>typeof s=="object"&&#e in s}constructor(s,a={}){const o=Mc(s)[We];if(this[P]=o,o.wrapper=this,a){const u=a.equals;u&&(o.equal=u),o.watched=a[e.subtle.watched],o.unwatched=a[e.subtle.unwatched]}}get(){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return zc.call(this[P])}set(s){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(xc())throw new Error("Writes to signals not permitted during Watcher callback");const a=this[P];Lc(a,s)}}e.State=t;class r{[P];#e(){}static{e.isComputed=s=>typeof s=="object"&&#e in s}constructor(s,a){const o=Pc(s)[We];if(o.consumerAllowSignalWrites=!0,this[P]=o,o.wrapper=this,a){const u=a.equals;u&&(o.equal=u),o.watched=a[e.subtle.watched],o.unwatched=a[e.subtle.unwatched]}}get(){if(!(0,e.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return ro(this[P])}}e.Computed=r,(i=>{function s(l){let h,c=null;try{c=le(null),h=l()}finally{le(c)}return h}i.untrack=s;function a(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return l[P].producerNode?.map(h=>h.wrapper)??[]}i.introspectSources=a;function n(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called introspectSinks without a Signal argument");return l[P].liveConsumerNode?.map(h=>h.wrapper)??[]}i.introspectSinks=n;function o(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called hasSinks without a Signal argument");const h=l[P].liveConsumerNode;return h?h.length>0:!1}i.hasSinks=o;function u(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called hasSources without a Computed or Watcher argument");const h=l[P].producerNode;return h?h.length>0:!1}i.hasSources=u;class d{[P];#e(){}static{e.isWatcher=h=>#e in h}constructor(h){let c=Object.create(xt);c.wrapper=this,c.consumerMarkedDirty=h,c.consumerIsAlwaysLive=!0,c.consumerAllowSignalWrites=!1,c.producerNode=[],this[P]=c}#t(h){for(const c of h)if(!(0,e.isComputed)(c)&&!(0,e.isState)(c))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...h){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(h);const c=this[P];c.dirty=!1;const g=le(c);for(const y of h)Re(y[P]);le(g)}unwatch(...h){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(h);const c=this[P];de(c);for(let g=c.producerNode.length-1;g>=0;g--)if(h.includes(c.producerNode[g].wrapper)){Ie(c.producerNode[g],c.producerIndexOfThis[g]);const y=c.producerNode.length-1;if(c.producerNode[g]=c.producerNode[y],c.producerIndexOfThis[g]=c.producerIndexOfThis[y],c.producerNode.length--,c.producerIndexOfThis.length--,c.nextProducerIndex--,g<c.producerNode.length){const E=c.producerIndexOfThis[g],_=c.producerNode[g];kt(_),_.liveConsumerIndexOfThis[E]=g}}}getPending(){if(!(0,e.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[P].producerNode.filter(c=>c.dirty).map(c=>c.wrapper)}}i.Watcher=d;function v(){return Ac()?.wrapper}i.currentComputed=v,i.watched=Symbol("watched"),i.unwatched=Symbol("unwatched")})(e.subtle||(e.subtle={}))})(D||(D={}));var jt=!1,io=new D.subtle.Watcher(()=>{jt||(jt=!0,queueMicrotask(()=>{jt=!1;for(const e of io.getPending())e.get();io.watch()}))}),Ic=Symbol("SignalWatcherBrand"),Uc=new FinalizationRegistry(e=>{e.unwatch(...D.subtle.introspectSources(e))}),so=new WeakMap;function Vc(e){return e[Ic]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),e):class extends e{constructor(){super(...arguments),this._$St=new Map,this._$So=new D.State(0),this._$Si=!1}_$Sl(){var t,r;const i=[],s=[];this._$St.forEach((n,o)=>{(n?.beforeUpdate?i:s).push(o)});const a=(t=this.h)===null||t===void 0?void 0:t.getPending().filter(n=>n!==this._$Su&&!this._$St.has(n));i.forEach(n=>n.get()),(r=this._$Su)===null||r===void 0||r.get(),a.forEach(n=>n.get()),s.forEach(n=>n.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new D.Computed(()=>{this._$So.get(),super.performUpdate()});const t=this.h=new D.subtle.Watcher(function(){const r=so.get(this);r!==void 0&&(r._$Si===!1&&(new Set(this.getPending()).has(r._$Su)?r.requestUpdate():r._$Sv()),this.watch())});so.set(t,this),Uc.register(this,t),t.watch(this._$Su),t.watch(...Array.from(this._$St).map(([r])=>r))}_$Sp(){if(this.h===void 0)return;let t=!1;this.h.unwatch(...D.subtle.introspectSources(this.h).filter(r=>{var i;const s=((i=this._$St.get(r))===null||i===void 0?void 0:i.manualDispose)!==!0;return s&&this._$St.delete(r),t||(t=!s),s})),t||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(t,r){var i;this._$S_();const s=new D.Computed(()=>{t()});return this.h.watch(s),this._$St.set(s,r),(i=r?.beforeUpdate)!==null&&i!==void 0&&i?D.subtle.untrack(()=>s.get()):this.updateComplete.then(()=>D.subtle.untrack(()=>s.get())),()=>{this._$St.delete(s),this.h.unwatch(s),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var q={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ue=e=>(...t)=>({_$litDirective$:e,values:t}),Ve=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,r){this._$Ct=e,this._$AM=t,this._$Ci=r}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:qc}=yc,ao=e=>e,Hc=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,no=e=>e.strings===void 0,oo=()=>document.createComment(""),Ee=(e,t,r)=>{const i=e._$AA.parentNode,s=t===void 0?e._$AB:t._$AA;if(r===void 0){const a=i.insertBefore(oo(),s),n=i.insertBefore(oo(),s);r=new qc(a,n,e,e.options)}else{const a=r._$AB.nextSibling,n=r._$AM,o=n!==e;if(o){let u;r._$AQ?.(e),r._$AM=e,r._$AP!==void 0&&(u=e._$AU)!==n._$AU&&r._$AP(u)}if(a!==s||o){let u=r._$AA;for(;u!==a;){const d=ao(u).nextSibling;ao(i).insertBefore(u,s),u=d}}}return r},re=(e,t,r=e)=>(e._$AI(t,r),e),Gc={},uo=(e,t=Gc)=>e._$AH=t,Kc=e=>e._$AH,Pt=e=>{e._$AR(),e._$AA.remove()},Ae=(e,t)=>{const r=e._$AN;if(r===void 0)return!1;for(const i of r)i._$AO?.(t,!1),Ae(i,t);return!0},qe=e=>{let t,r;do{if((t=e._$AM)===void 0)break;r=t._$AN,r.delete(e),e=t}while(r?.size===0)},lo=e=>{for(let t;t=e._$AM;e=t){let r=t._$AN;if(r===void 0)t._$AN=r=new Set;else if(r.has(e))break;r.add(e),Xc(t)}};function Jc(e){this._$AN!==void 0?(qe(this),this._$AM=e,lo(this)):this._$AM=e}function Zc(e,t=!1,r=0){const i=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(t)if(Array.isArray(i))for(let a=r;a<i.length;a++)Ae(i[a],!1),qe(i[a]);else i!=null&&(Ae(i,!1),qe(i));else Ae(this,e)}var Xc=e=>{e.type==q.CHILD&&(e._$AP??=Zc,e._$AQ??=Jc)},Qc=class extends Ve{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,r){super._$AT(e,t,r),lo(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Ae(this,e),qe(this))}setValue(e){if(no(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},Ot=!1,Ft=new D.subtle.Watcher(async()=>{Ot||(Ot=!0,queueMicrotask(()=>{Ot=!1;for(const e of Ft.getPending())e.get();Ft.watch()}))}),Yc=class extends Qc{_$S_(){var e,t;this._$Sm===void 0&&(this._$Sj=new D.Computed(()=>{var r;const i=(r=this._$SW)===null||r===void 0?void 0:r.get();return this.setValue(i),i}),this._$Sm=(t=(e=this._$Sk)===null||e===void 0?void 0:e.h)!==null&&t!==void 0?t:Ft,this._$Sm.watch(this._$Sj),D.subtle.untrack(()=>{var r;return(r=this._$Sj)===null||r===void 0?void 0:r.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(e){return D.subtle.untrack(()=>e.get())}update(e,[t]){var r,i;return(r=this._$Sk)!==null&&r!==void 0||(this._$Sk=(i=e.options)===null||i===void 0?void 0:i.host),t!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=t,this._$S_(),D.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},e0=Ue(Yc),co=e=>(t,...r)=>e(t,...r.map(i=>i instanceof D.State||i instanceof D.Computed?e0(i):i)),dp=co(m),cp=co(Un),hp=D.State,pp=D.Computed;function ho(e,t){return new Promise(r=>{let i=!1;const s=n=>{i||(i=!0,r(n))},a=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:t?.media,accept:t?.accept,resolve:s}});e.dispatchEvent(a),a.defaultPrevented||s(null)})}var He=e=>typeof e=="number"&&Number.isFinite(e),Ge=e=>typeof e=="string",po=e=>typeof e=="boolean",fo=e=>Array.isArray(e)&&e.every(He),vo=e=>{if(!e||typeof e!="object")return!1;const{columns:t,rows:r}=e;return Array.isArray(t)&&t.every(Ge)&&Array.isArray(r)&&r.every(i=>Array.isArray(i)&&i.every(s=>s===null||Ge(s)||He(s)))},go={number:He,string:Ge,boolean:po,series:fo,table:vo};function t0(e,t){return Object.hasOwn(go,e)&&go[e](t)}function r0(e,t){const{accepts:r}=e;return!Array.isArray(r)||!r.length?!0:typeof t=="string"&&r.includes(t)}var mo=["label","description","placeholder","confirm","disabledReason"],bo=["hidden","disabled","readOnly"],i0={hidden:!1,disabled:!0,readOnly:!0},wo=["options","children"];function Nt(e){if(!e||typeof e!="object")return!1;const t=e;return mo.some(r=>typeof t[r]=="function")||bo.some(r=>typeof t[r]=="function")||wo.some(r=>Array.isArray(t[r])&&t[r].some(Nt))}function yo(e,t){if(!Nt(t))return t;const r={...t};for(const i of mo)if(typeof r[i]=="function")try{r[i]=r[i](e)}catch{r[i]=void 0}for(const i of bo)if(typeof r[i]=="function"){let s;try{s=r[i](e)}catch{s=i0[i]}r[i]=s===void 0?void 0:!!s}for(const i of wo)Array.isArray(r[i])&&(r[i]=r[i].map(s=>yo(e,s)));return r}function _o(e){return!!e&&typeof e=="object"&&Object.values(e).some(Nt)}function Ke(e,t){return _o(t)?Object.fromEntries(Object.entries(t).map(([r,i])=>[r,yo(e,i)])):t}var s0=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Tt(e){const t=e.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(t)&&!s0.has(t)}var Je=new WeakMap,Co=["datapending","datachange","dataerror","datarelease"],Eo=["contenteditable","lang","shared","id","standalone"];function Mt(e){for(let t=e;t;){const r=t.closest("[lang]");if(r)return r.getAttribute("lang")??"";const i=t.getRootNode();t=i instanceof ShadowRoot?i.host:null}return""}var a0=class{constructor(e,t={}){this.host=e,this.callbacks=t}#e;#t;#r;#a=new Set;#o;get lang(){return this.callbacks.language?.()??Mt(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(e){e===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",e)}getSnapshot=()=>{const e=this.dataBlock,t=this.#o,r=Object.fromEntries((this.callbacks.attributes?.()??[]).map(a=>[a,this.host.getAttribute(a)])),i=t&&Object.keys(r).length===Object.keys(t.attributes).length&&Object.entries(r).every(([a,n])=>t.attributes[a]===n),s={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:i?t.attributes:Object.freeze(r),data:e?.textContent??null,dataType:this.#m(e),dataBlock:e,dataSlot:e?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#E(e),dataError:this.#p};return t&&Object.entries(s).every(([a,n])=>t[a]===n)?t:this.#o=Object.freeze(s)};subscribe=e=>(this.#a.add(e),()=>{this.#a.delete(e)});#i(e,t){this.callbacks.update?.(e,t),this.#a.forEach(r=>r())}attributeChanged(e,t,r){t!==r&&(e==="lang"||e==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(e)&&this.#i(e,t)):e==="shared"||e==="id"?(this.#d=null,this.host.isConnected?this.#g():this.callbacks.attributes?.().includes(e)&&this.#i(e,t)):this.#i(e,t))}contextChanged(){const e=this.lang,t=this.editable;if(e!==this.#t){const r=this.#t;this.#t=e,this.#i("lang",r)}if(t!==this.#r){const r=this.#r;this.#r=t,this.#i("editable",r)}}get dataBlock(){const e=Array.from(this.host.children).filter(t=>t.namespaceURI==="http://www.w3.org/1999/xhtml"&&t.localName==="script"&&Tt(t.type)&&!t.hasAttribute("src"));return e.find(t=>this.#s(t))??e[0]??null}#s(e){return!!e&&e.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(e.type)}#n(e){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),e?.type,e?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(t=>t.nodeType===7&&t.nodeName==="ww-grouping").map(t=>t.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#m(this.dataBlock)}#m(e){return e?.type??this.host.constructor.dataType}#u;#f;#d=null;#C;#c=!1;#v;#h="local";#l=!1;#b;#p=null;get dataReady(){return this.#E(this.dataBlock)}#E(e){if(!this.host.isConnected)return!1;if(!this.#s(e))return!0;const t=this.#n(e);return e===this.#u&&this.#f===t&&(!this.#c||e===this.#d&&this.#C===t)}#y(e=this.dataBlock){return{block:e,mode:this.#h}}#g(){if(!(!this.host.isConnected||this.#l)){this.#l=!0;try{const e=this.dataBlock,t=this.#n(e);if(e!==this.#u||t!==this.#f){if(this.#u=e,this.#f=t,this.#d=null,this.#p=null,this.#c=!1,this.#h="local",this.#s(e)){const r=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,i=new r("datarequest",{bubbles:!0,cancelable:!0});e.dispatchEvent(i)||(this.#c=!0)}this.#c||this.#w("local")}else!this.#c&&this.data!==this.#v&&this.#w("local");this.#i("data")}finally{this.#l=!1}}}#w(e){this.#h=e,this.#d=this.dataBlock,this.#C=this.#n(this.#d),this.#v=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#y()),this.#i("data")}#A=e=>{const t=this.dataBlock;if(!this.host.isConnected||!t||e.target!==t||!this.#s(t))return;if(e.type==="datarelease"){this.#u=void 0,this.#g();return}const r=e.detail;this.#c=!0,this.#u=t,this.#f=this.#n(t),r?.mode?this.#h=r.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),e.type==="datachange"?this.#w(this.#h):(e.type==="datapending"?(this.#d=null,this.#p=null,this.callbacks.dataPending?.(this.#y(t))):(this.#p=new Error(r?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#y(t))),this.#i("data"))};setData(e,t,r={}){if(!Tt(e))throw new TypeError(`'${e}' is not a data block type`);if(Object.keys(r).some(n=>n.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#g();const i=this.dataBlock;if(i&&this.#c&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const s=e==="application/json"?t.replace(/</g,"\\u003c"):t;if(/<\/script[\s/>]/i.test(s))throw new TypeError("Data blocks cannot contain a closing script tag");const a=i??this.host.ownerDocument.createElement("script");for(const[n,o]of Object.entries(r))a.setAttribute(n,o);a.type=e,a.textContent=s,i||this.host.append(a),this.#i("data")}connect(){const{host:e}=this;if(this.#e)return;const t=this.#e=e.ownerDocument,r=t.defaultView?.MutationObserver??MutationObserver;let i=Je.get(t);if(!i){const a=new Set,n=new r(()=>a.forEach(o=>o.contextChanged()));n.observe(t.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),i={runtimes:a,observer:n},Je.set(t,i)}i.runtimes.add(this),this.#t=void 0,this.contextChanged();const s=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const a of Co)s.addEventListener.call(e,a,this.#A);this.#b=new r(()=>this.#g()),this.#b.observe(e,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#u=void 0,this.#g()}disconnect(){const e=this.#e;if(!e)return;this.#e=void 0,this.#b?.disconnect(),this.#b=void 0;const t=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const i of Co)t.removeEventListener.call(this.host,i,this.#A);this.#d=null;const r=Je.get(e);r?.runtimes.delete(this),r&&!r.runtimes.size&&(r.observer.disconnect(),Je.delete(e))}},Ao=Ue(class extends Ve{constructor(e){if(super(e),e.type!==q.PROPERTY&&e.type!==q.ATTRIBUTE&&e.type!==q.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!no(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===M||t===b)return t;const r=e.element,i=e.name;if(e.type===q.PROPERTY){if(t===r[i])return M}else if(e.type===q.BOOLEAN_ATTRIBUTE){if(!!t===r.hasAttribute(i))return M}else if(e.type===q.ATTRIBUTE&&r.getAttribute(i)===t+"")return M;return uo(e),t}}),xo=(e,t,r)=>{const i=new Map;for(let s=t;s<=r;s++)i.set(e[s],s);return i},n0=Ue(class extends Ve{constructor(e){if(super(e),e.type!==q.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,r){let i;r===void 0?r=t:t!==void 0&&(i=t);const s=[],a=[];let n=0;for(const o of e)s[n]=i?i(o,n):n,a[n]=r(o,n),n++;return{values:a,keys:s}}render(e,t,r){return this.dt(e,t,r).values}update(e,[t,r,i]){const s=Kc(e),{values:a,keys:n}=this.dt(t,r,i);if(!Array.isArray(s))return this.ut=n,a;const o=this.ut??=[],u=[];let d,v,l=0,h=s.length-1,c=0,g=a.length-1;for(;l<=h&&c<=g;)if(s[l]===null)l++;else if(s[h]===null)h--;else if(o[l]===n[c])u[c]=re(s[l],a[c]),l++,c++;else if(o[h]===n[g])u[g]=re(s[h],a[g]),h--,g--;else if(o[l]===n[g])u[g]=re(s[l],a[g]),Ee(e,u[g+1],s[l]),l++,g--;else if(o[h]===n[c])u[c]=re(s[h],a[c]),Ee(e,s[l],s[h]),h--,c++;else if(d===void 0&&(d=xo(n,c,g),v=xo(o,l,h)),d.has(o[l]))if(d.has(o[h])){const y=v.get(n[c]),E=y!==void 0?s[y]:null;if(E===null){const _=Ee(e,s[l]);re(_,a[c]),u[c]=_}else u[c]=re(E,a[c]),Ee(e,s[l],E),s[y]=null;c++}else Pt(s[h]),h--;else Pt(s[l]),l++;for(;c<=g;){const y=Ee(e,u[g+1]);re(y,a[c]),u[c++]=y}for(;l<=h;){const y=s[l++];y!==null&&Pt(y)}return this.ut=n,uo(e,u),M}}),$o={};p($o,{compatibleControl:()=>Oo,formatWidgetDuration:()=>Do,isRecord:()=>F,isWidgetFileFormat:()=>d0,localizedText:()=>No,matchesWidgetFileFormat:()=>c0,parseWidgetDuration:()=>Bo,readWidgetOption:()=>m0,validWidgetOptionValue:()=>b0,widgetActionRows:()=>y0,widgetActionState:()=>f0,widgetConversionMethod:()=>_0,widgetDeclarations:()=>g0,widgetOptionAttribute:()=>jo,widgetOptionAttributeValue:()=>v0,widgetOptionControls:()=>o0,widgetOptionDeclaration:()=>To,widgetOptionGroupState:()=>h0,widgetOptionState:()=>Fo,widgetOptionType:()=>So,widgetOptionTypes:()=>ko,widgetOptionValue:()=>pe,widgetReferenceOption:()=>w0,widgetTreeLeaves:()=>Ze});var ko=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],o0=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],u0=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,l0=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function d0(e){return typeof e=="string"&&(u0.test(e)||l0.test(e))}function c0(e,t){const r=t.toLowerCase();return r.startsWith(".")?e.name.toLowerCase().endsWith(r):e.type.split(";",1)[0].trim().toLowerCase()===r}function Do(e){if(!Number.isFinite(e)||e<0)return"";const[t,r=""]=e.toFixed(9).split("."),i=Number(t),s=Math.floor(i/3600),a=Math.floor(i/60)%60,n=r.replace(/0+$/,"");return`${s?`${s}:${String(a).padStart(2,"0")}`:a}:${String(i%60).padStart(2,"0")}${n?`.${n}`:""}`}function Bo(e){const t=e.trim().split(":");if(t.length>3||!t.every((s,a)=>(a===t.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(s)))return;const r=t.map(Number);if(r.slice(1).some(s=>s>=60))return;const i=r.reduce((s,a)=>s*60+a,0);return Number.isFinite(i)?i:void 0}var F=e=>!!e&&typeof e=="object"&&!Array.isArray(e),ce=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,he=e=>typeof e=="string"?e:void 0,O=(e,t)=>{if(typeof e=="string")return e;if(!F(e))return;const r=Object.entries(e).filter(i=>typeof i[1]=="string");return No(Object.fromEntries(r),t)},zt=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,t=>t.toUpperCase());function So(e){return e===Boolean?"boolean":e===Number?"number":e===Array?"array":e===Object?"object":e===String||e===void 0?"string":ko.includes(e)?e:"string"}function jo(e,t){return t.attribute===!1?null:typeof t.attribute=="string"?t.attribute:e.toLowerCase()}function pe(e,t=0){return e==null||t>8?null:typeof e=="string"||typeof e=="boolean"?e:typeof e=="number"?Number.isFinite(e)?e:null:Array.isArray(e)?e.slice(0,1e3).map(r=>pe(r,t+1)):F(e)&&Object.getPrototypeOf(e)===Object.prototype||F(e)&&Object.getPrototypeOf(e)===null?Object.fromEntries(Object.entries(e).slice(0,1e3).map(([r,i])=>[r,pe(i,t+1)])):null}var Po=(e,t)=>({...e.hidden===!0?{hidden:!0}:{},...e.disabled===!0?{disabled:!0}:{},...O(e.disabledReason,t)?{disabledReason:O(e.disabledReason,t)}:{}});function h0(e,t,r){const i=F(t)?t:{};return{name:e,label:O(i.label,r)??zt(e),...O(i.description,r)?{description:O(i.description,r)}:{},...i.collapsible===!0?{collapsible:!0}:{},...i.collapsed===!0?{collapsed:!0}:{},...i.advanced===!0?{advanced:!0}:{}}}var Oo=(e,t,r)=>e==="boolean"?t==="checkbox"||t==="switch":e==="string"?t==="language":e==="number"?t==="input"||t==="range"||t==="duration":e==="select"?t==="select"||r===!0&&t==="tree"||!r&&(t==="radio"||t==="segmented"):!1;function p0(e,t){const r=new Set;let i=1e3;const s=(a,n=0)=>n>8?[]:a.slice(0,Math.max(0,i)).flatMap(o=>{if(i--<=0||!F(o))return[];const u=O(o.label,t)??he(o.value)??"Group",d=O(o.description,t),v={label:u,...d?{description:d}:{}};if(Array.isArray(o.children)){const l=s(o.children,n+1);return l.length?[{...v,children:l}]:[]}return typeof o.value!="string"||r.has(o.value)?[]:(r.add(o.value),[{...v,value:o.value}])});return s(e)}function Ze(e){return e.flatMap(t=>t.children?Ze(t.children):typeof t.value=="string"?[{value:t.value,label:t.label,...t.description?{description:t.description}:{}}]:[])}function Fo(e,t,r,i){const s=F(t)?t:{},a=So(s.type),n=a==="select"&&s.multiple===!0&&s.control==="tree"?p0(Array.isArray(s.options)?s.options:[],i):void 0,o=n?Ze(n):Array.isArray(s.options)?s.options.flatMap(d=>F(d)&&typeof d.value=="string"?[{value:d.value,label:O(d.label,i)??d.value,...O(d.description,i)?{description:O(d.description,i)}:{}}]:[]):void 0,u={...Po(s,i),name:e,type:a,label:O(s.label,i)??zt(e),attribute:jo(e,s),value:pe(r),...a==="boolean"&&s.attribute!==!1&&s.inverted===!0?{inverted:!0}:{},description:O(s.description,i),placeholder:O(s.placeholder,i),multiline:s.multiline===!0||void 0,min:ce(s.min),max:ce(s.max),step:ce(s.step),pattern:he(s.pattern),minlength:ce(s.minlength),maxlength:ce(s.maxlength),swatches:Array.isArray(s.swatches)?s.swatches.filter(d=>typeof d=="string"):void 0,media:a==="media"&&(s.media==="image"||s.media==="audio"||s.media==="video")?s.media:void 0,accept:a==="media"?he(s.accept):void 0,multiple:s.multiple===!0||void 0,choices:o,tree:n,selector:a==="reference"?he(s.selector):void 0,excludeSelf:a==="reference"&&typeof s.excludeSelf=="boolean"?s.excludeSelf:void 0,group:he(s.group),control:Oo(a,s.control,s.multiple)?s.control:void 0,unit:he(s.unit),steps:a==="number"&&Array.isArray(s.steps)?[...new Set(s.steps.filter(d=>ce(d)!==void 0))].sort((d,v)=>d-v):void 0,readOnly:s.readOnly===!0||void 0};return Object.fromEntries(Object.entries(u).filter(([,d])=>d!==void 0))}function f0(e,t,r){const i=F(t)?t:{},s=O(i.description,r);return{name:e,label:O(i.label,r)??zt(e),...s?{description:s}:{},...Po(i,r),...typeof i.group=="string"?{group:i.group}:{},...typeof i.buttonGroup=="string"?{buttonGroup:i.buttonGroup}:{},...typeof i.icon=="string"?{icon:i.icon}:{},...i.intent==="default"||i.intent==="danger"?{intent:i.intent}:{},...O(i.confirm,r)?{confirm:O(i.confirm,r)}:{},...F(i.input)&&i.input.type==="file"?{input:{type:"file",...typeof i.input.accept=="string"?{accept:i.input.accept}:{},...i.input.multiple===!0?{multiple:!0}:{}}}:{}}}function v0(e,t,r=!1,i=!1){return e==="boolean"?t===!i?"":null:t===null||t===""?null:e==="object"||e==="array"||e==="select"&&r?JSON.stringify(t):String(t)}function No(e,t){if(typeof e=="string")return e;if(!e)return;const r=t.toLowerCase(),i=Object.keys(e).find(n=>n.toLowerCase()===r),s=r.split("-")[0],a=Object.keys(e).find(n=>n.toLowerCase()===s);return i&&e[i]||a&&e[a]||e._}function g0(e,t){const r=i=>{try{const s=e[i],a=F(s)?s:e.constructor[i];return F(a)?i==="convertFrom"||i==="convertTo"?a:Ke(e,a)??{}:{}}catch{return{}}};return t==="options"?{...r("dynamicOptions"),...r(t)}:r(t)}function To(e,t,r){if(!F(r)||typeof r.attribute=="string"||r.attribute===!1)return r;let i;try{i=e.constructor.elementProperties}catch{return r}const s=i instanceof Map?i.get(t):void 0;return F(s)?typeof s.attribute=="string"||s.attribute===!1?{...r,attribute:s.attribute}:s.state===!0?{...r,attribute:!1}:r:r}function m0(e,t,r,i){const s=To(e,t,r);let a=null;try{a=e[t]}catch{}const n=Fo(t,s,a,i);if(n.inverted&&n.attribute!==null)return{...n,value:!e.hasAttribute(n.attribute)};if(a!==void 0||n.attribute===null)return n;const o=e.getAttribute(n.attribute),u=n.type==="boolean"?o!==null:n.type==="number"&&o!==null?Number(o):o;return{...n,value:pe(u)}}function b0(e,t,r){if(t===null||t==="")return!0;if(e.type==="boolean")return typeof t=="boolean";if(e.type==="number")return typeof t=="number"&&Number.isFinite(t)&&(e.control!=="duration"||t>=0)&&(e.min===void 0||t>=e.min)&&(e.max===void 0||t<=e.max)&&(!e.steps?.length||e.steps.includes(t))&&(e.control!=="duration"||!e.step||e.step<=0||Math.abs((t-(e.min??0))/e.step-Math.round((t-(e.min??0))/e.step))<1e-7);if(e.type==="reference")return typeof t=="string"&&!!e.choices?.some(i=>i.value===t);if(e.type==="select"){let i=null;if(e.control==="tree")try{i=r[e.name]}catch{return!1}const s=a=>typeof a=="string"&&(e.control==="tree"?!!e.choices?.some(n=>n.value===a)||Array.isArray(i)&&i.includes(a):!e.choices?.length||e.choices.some(n=>n.value===a));return e.multiple?Array.isArray(t)&&t.every(s):s(t)}return!0}function w0(e,t,r,i,s=r){if(t.type!=="reference")return t;const a=new Map;s.querySelectorAll("[id]").forEach(n=>{n.id&&a.set(n.id,(a.get(n.id)??0)+1)});try{const n=Array.from(r.querySelectorAll(t.selector??"*")).flatMap(o=>{if(!i(o)||!o.id||a.get(o.id)!==1||t.excludeSelf!==!1&&o===e)return[];const u=o.getAttribute("aria-label")||o.getAttribute("title")||o.localName;return[{value:o.id,label:`${u} #${o.id}`}]});return{...t,choices:n,...typeof t.value=="string"&&t.value&&!n.some(o=>o.value===t.value)?{referenceMissing:!0}:{}}}catch{return{...t,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function y0(e){const t=[];for(const r of e){const i=t.at(-1);r.buttonGroup&&i?.[0].buttonGroup===r.buttonGroup?i.push(r):t.push([r])}return t}function _0(e,t){try{const r=typeof t=="string"?e[t]:t;return typeof r=="function"?r:void 0}catch{return}}var C0=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],E0=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),Mo=e=>e.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function zo(e){try{return new Intl.Locale(e).language}catch{return""}}function A0(e){const t=new Intl.DisplayNames([e],{type:"language",fallback:"none"});return t.resolvedOptions().locale.split("-")[0]===e.split("-")[0]?t.of(e):void 0}var Xe=[...C0].sort((e,t)=>e.name.localeCompare(t.name,"en",{sensitivity:"base"})).map(({code:e,name:t})=>{const r=A0(e),i=r&&Mo(r)!==Mo(t)&&!e.startsWith("en-")?`${t} (${r})`:t;return{value:e,label:i,description:e}}),x0=new Map(Xe.map(e=>[e.value,zo(e.value)]));function $0(e=globalThis.navigator?.languages??[]){const t=new Set(e.map(zo)),r=[],i=[];for(const s of Xe)(t.has(x0.get(s.value))?r:i).push(s);return!r.length||!i.length?Xe:[...r,{...i[0],dividerBefore:!0},...i.slice(1)]}function k0(e){const t=Xe.find(r=>r.value.toLowerCase()===e.toLowerCase());if(t)return t.label;try{return E0.of(e)??e}catch{return e}}var D0=globalThis.HTMLElement??class{},B0=class il extends D0{static observedAttributes=["label","value","placeholder","disabled"];#e;#t;#r;#a=new Map;constructor(){super();const t=this.attachShadow({mode:"open",delegatesFocus:!0}),r=this.ownerDocument,i=r.createElement("style");i.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#e=r.createElement("select"),this.#e.setAttribute("part","control"),this.#t=r.createElement("option"),this.#t.value="",this.#r=r.createElement("option"),this.#e.append(this.#t);for(const{value:s,label:a}of $0(r.defaultView?.navigator.languages)){const n=r.createElement("option");n.value=s,n.textContent=a,this.#a.set(s.toLowerCase(),s),this.#e.append(n)}this.#e.addEventListener("change",s=>{s.stopPropagation(),!this.disabled&&(this.value=this.#e.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),t.append(i,this.#e)}get label(){return this.getAttribute("label")??"Language"}set label(t){this.setAttribute("label",t)}get value(){return this.getAttribute("value")??""}set value(t){t?this.setAttribute("value",t):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(t){t===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",t)}get disabled(){return this.hasAttribute("disabled")}set disabled(t){this.toggleAttribute("disabled",t)}connectedCallback(){for(const t of il.observedAttributes){if(!Object.hasOwn(this,t))continue;const r=Reflect.get(this,t);Reflect.deleteProperty(this,t),Reflect.set(this,t,r)}this.#e.setAttribute("aria-label",this.label),this.#e.disabled=this.disabled,this.#t.textContent=this.placeholder,this.#o()}attributeChangedCallback(t,r,i){r!==i&&(t==="value"?this.#o():t==="label"?this.#e.setAttribute("aria-label",this.label):t==="disabled"?this.#e.disabled=this.disabled:t==="placeholder"&&(this.#t.textContent=this.placeholder))}#o(){const t=this.value,r=this.#a.get(t.toLowerCase());t&&!r?(this.#r.value=t,this.#r.textContent=k0(t),this.#t.after(this.#r)):this.#r.remove(),this.#e.value=r??t}};function S0(){const e=globalThis.customElements;e&&!e.get("ww-language-picker")&&e.define("ww-language-picker",B0)}var Lo=R`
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

`;function j0(e,t){if(e.type==="boolean")return t.checked;if(e.type==="select"&&e.multiple)return Array.from(t.selectedOptions,r=>r.value);if(e.type==="number"){if(!t.value.trim())return null;if(e.control!=="duration")return Number(t.value);const r=Bo(t.value),i=e.step&&e.step>0?(r-(e.min??0))/e.step:0;if(r===void 0||e.min!==void 0&&r<e.min||e.max!==void 0&&r>e.max||Math.abs(i-Math.round(i))>1e-7){t.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),t.reportValidity();return}return r}if(e.type==="object"||e.type==="array"){if(!t.value.trim())return null;try{return pe(JSON.parse(t.value))}catch{t.setCustomValidity("Enter valid JSON"),t.reportValidity();return}}return t.value}function Wo(e,t,r="",i){if(e.hidden)return b;const s=!!(e.disabled||e.readOnly),a=h=>{s||t(e.name,h)},n=h=>{if(s)return;const c=h.currentTarget;if("setCustomValidity"in c&&c.setCustomValidity(""),"checkValidity"in c&&!c.checkValidity()){c.reportValidity();return}const g=j0(e,c);g!==void 0&&a(g)},o=m`${e.description?m`<span class="develop-field-help">${e.description}</span>`:b}
    ${e.disabledReason&&s?m`<span class="develop-field-help">${e.disabledReason}</span>`:b}`,u=e.unit?m`<span class="widget-option-unit">${e.unit}</span>`:b,d=i?.label??m`<span class="develop-field-label" id=${`widget-${r}${e.name}`}>${e.label}</span>`;if(e.type==="boolean")return m`
    <label class="develop-field widget-option-checkbox" title=${e.disabledReason??e.description??""}>
      <input type="checkbox" class=${e.control==="switch"?"editor-switch":b} role=${e.control==="switch"?"switch":b}
        .checked=${e.value===!0} ?disabled=${s} @change=${n} />
      <span class="develop-field-label">${e.label}</span>${u}
    </label>${o}
  `;const v=e.value===null?"":typeof e.value=="object"?JSON.stringify(e.value,void 0,2):String(e.value);if(e.type==="select"&&e.control==="tree"){const h=new Set(Array.isArray(e.value)?e.value.filter(E=>typeof E=="string"):[]),c=(E,_)=>{const $=new Set(h);for(const T of E)_?$.add(T):$.delete(T);a([...$])},g=(E,_,$)=>{const T=Ze(E).map(z=>z.value),S=T.filter(z=>h.has(z)).length;return m`<label><input type="checkbox" data-tree-group=${$??b} ?data-tree-select-all=${$===void 0}
        .checked=${T.length>0&&S===T.length} .indeterminate=${S>0&&S<T.length}
        ?disabled=${s||!T.length} @click=${z=>z.stopPropagation()}
        @change=${z=>c(T,z.currentTarget.checked)} />${_}</label>`},y=E=>m`<ul>${E.map(_=>m`<li>
      ${_.children?m`<details><summary>${g(_.children,_.label,_.label)}</summary>
        ${y(_.children)}</details>`:m`<label title=${_.description??""}>
        <input type="checkbox" data-value=${_.value} .checked=${h.has(_.value)} ?disabled=${s}
          @change=${$=>c([_.value],$.currentTarget.checked)} />${_.label}</label>`}
    </li>`)}</ul>`;return m`<div class="develop-field widget-option-field">${d}
      <div class="widget-option-tree" role="group" aria-label=${e.label}>
        ${g(e.tree??[],"Select all")}${y(e.tree??[])}
      </div>${o}</div>`}if(e.type==="select"&&(e.control==="radio"||e.control==="segmented")){const h=`widget-${r}${e.name}`;return m`<div class="develop-field widget-option-field">
      ${d}
      <div class=${e.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${e.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,e.choices?.length??1))}`:b}
        role="group" aria-labelledby=${h}>
        ${(e.choices??[]).map(c=>e.control==="radio"?m`
          <label><input type="radio" name=${h} value=${c.value} .checked=${e.value===c.value}
            ?disabled=${s} @change=${()=>a(c.value)} />${c.label}</label>`:m`
          <button type="button" aria-pressed=${e.value===c.value} title=${c.description??c.label}
            ?disabled=${s} @click=${()=>a(c.value)}>${c.label}</button>`)}
      </div>${u}${o}
    </div>`}let l;if(e.type==="number"&&e.control==="duration")l=m`<input type="text" data-duration aria-label=${e.label} inputmode="decimal" .value=${typeof e.value=="number"?Do(e.value):""}
      placeholder=${e.placeholder??"m:ss"} min=${e.min??0} max=${e.max??b} step=${e.step??b}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${n} />`;else if(e.type==="reference"||e.type==="select"){const h=e.choices??[],c=!!(v&&!h.some(g=>g.value===v));l=i?m`<style-combobox .label=${e.label} .editable=${!1} .disabled=${s}
      .multiple=${!!e.multiple} .values=${Array.isArray(e.value)?e.value.map(String):[]}
      .value=${v} .placeholder=${e.placeholder??"Default"}
      .options=${[...e.multiple?[]:[{value:"",label:"Default"}],...!e.multiple&&c?[{value:v,label:e.type==="reference"?`Missing reference: #${v}`:v,disabled:e.type==="reference"}]:[],...h]}
      @combobox-change=${g=>{if(g.stopPropagation(),e.type==="reference"&&g.detail.value&&!h.some(E=>E.value===g.detail.value))return;const y=g.detail.values??[];e.multiple?a(h.length?y.filter(E=>h.some(_=>_.value===E)):y):a(g.detail.value||null)}}></style-combobox>`:m`<select aria-label=${e.label} ?multiple=${e.multiple} ?disabled=${s} @change=${n}>
      ${e.multiple?b:m`<option value="" .selected=${!v}>${e.placeholder??"Default"}</option>`}
      ${!e.multiple&&c?m`<option .value=${v} .selected=${!0} ?disabled=${e.type==="reference"}>${e.type==="reference"?`Missing reference: #${v}`:v}</option>`:b}
      ${h.map(g=>m`<option .value=${g.value}
        .selected=${Array.isArray(e.value)?e.value.includes(g.value):g.value===v}>${g.label}</option>`)}
    </select>`}else if(e.type==="number"&&e.control==="range"){const h=[...new Set(e.steps??[])].sort((y,E)=>y-E).filter(y=>(e.min===void 0||y>=e.min)&&(e.max===void 0||y<=e.max)),c=h.length>0,g=typeof e.value=="number"?e.value:e.min??h[0]??0;l=m`<input type="range" aria-label=${e.label} min=${c?0:e.min??0} max=${c?h.length-1:e.max??100}
      step=${c?1:e.step??1} .value=${String(c?Math.max(0,h.indexOf(g)):g)}
      aria-valuetext=${`${v}${e.unit?` ${e.unit}`:""}`} ?disabled=${s}
      @input=${y=>{const E=y.currentTarget;a(c?h[Number(E.value)]:Number(E.value))}} /><output>${v}</output>`}else if(i&&e.type==="number"&&e.control!=="input"){const h=e.steps?.length?e.steps:[e.min??0,(e.min??0)+(e.step??1),e.max??(e.min??0)+10*(e.step??1)],c=[...new Set(h)].filter(g=>(e.min===void 0||g>=e.min)&&(e.max===void 0||g<=e.max));l=m`<style-combobox .showValue=${!0} .label=${`${e.label}${e.unit?` (${e.unit})`:""}`} .value=${v}
      .unit=${e.unit??""} .disabled=${s} .placeholder=${e.placeholder??"Default"}
      .options=${c.map((g,y)=>({value:String(g),label:e.steps?.length?"Value":["Low","Medium","High"][y]}))}
      @combobox-change=${g=>{g.stopPropagation();const y=g.detail.value.trim(),E=Number(y),_=document.createElement("input");if(_.type="number",_.required=!0,e.min!==void 0&&(_.min=String(e.min)),e.max!==void 0&&(_.max=String(e.max)),_.step=e.step===void 0?"any":String(e.step),_.value=y,!y||Number.isFinite(E)&&_.checkValidity()&&(!e.steps?.length||e.steps.includes(E)))a(y?E:null);else{const $=g.currentTarget;$.value=v,$.close(!0)}}}></style-combobox>`}else e.type==="color"?l=i?m`<ribbon-combobox variant="color" .name=${`widget-${r}${e.name}`} .label=${e.label}
      .value=${i.safeColor(v)} .swatches=${e.swatches??[]} .disabled=${s}
      @ribbon-combobox-change=${h=>{h.stopPropagation(),a(h.detail.value||null)}}></ribbon-combobox>`:m`<input type="color" aria-label=${e.label} .value=${v}
      ?disabled=${s} @change=${n} />
      ${e.swatches?.length?m`<select aria-label=${`${e.label} presets`} ?disabled=${s} @change=${n}>
        <option value="" .selected=${!e.swatches.includes(v)}>Custom</option>
        ${e.swatches.map(h=>m`<option .value=${h} .selected=${h===v}>${h}</option>`)}
      </select>`:b}`:e.type==="media"?l=m`<div class="widget-option-media">
      <input type="url" aria-label=${e.label} .value=${v} placeholder=${e.placeholder??"https://\u2026"}
        ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${n} />
      <button type="button" class="widget-option-media-pick" ?disabled=${s}
        @click=${async h=>{const c=h.currentTarget,g=i?.pickMedia?await i.pickMedia(e):await ho(c,{media:e.media,accept:e.accept});g!==null&&!s&&a(g)}}>Choose…</button>
      ${v&&!s?m`<button type="button" class="widget-option-media-clear" @click=${()=>a(null)}>Clear</button>`:b}
    </div>`:e.type==="object"||e.type==="array"?l=m`<textarea data-json aria-label=${e.label} spellcheck="false" .value=${v} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${n}></textarea>`:e.type==="string"&&e.control==="language"?(S0(),l=m`<ww-language-picker .label=${e.label} .value=${v} .placeholder=${e.placeholder} .disabled=${s}
      @change=${h=>a(h.currentTarget.value||null)}></ww-language-picker>`):e.type==="string"&&e.multiline?l=m`<textarea aria-label=${e.label} .value=${v} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      minlength=${e.minlength??b} maxlength=${e.maxlength??b} @change=${n}></textarea>`:l=m`<input type=${e.type==="string"?"text":e.type} aria-label=${e.label} .value=${v} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      min=${e.min??b} max=${e.max??b} step=${e.step??(!i&&e.type==="number"?"any":b)}
      pattern=${e.pattern??b} minlength=${e.minlength??b} maxlength=${e.maxlength??b}
      @change=${n} />`;return m`<div class="develop-field widget-option-field">${d}
    <span class="widget-option-value">${l}${i&&e.type==="number"&&!e.control?b:u}</span>${o}</div>`}function Ro(e,t,r,i,s){const a=e.filter(d=>!d.hidden),n=t.filter(d=>!d.hidden);if(!a.length&&!n.length)return b;const o=d=>m`
    ${a.filter(v=>(v.group||void 0)===d).map(i)}
    ${s(n.filter(v=>(v.group||void 0)===d))}`,u=[...r];for(const d of[...a,...n])d.group&&!u.some(v=>v.name===d.group)&&u.push({name:d.group,label:d.group});return m`<div class="widget-options">${o()}
    ${n0(u.filter(d=>[...a,...n].some(v=>v.group===d.name)),d=>d.name,d=>m`
      <section class="widget-option-group" data-group=${d.name}>
        ${d.collapsible||d.advanced?m`<details .open=${!d.collapsed&&!d.advanced}>
          <summary>${d.label}</summary>
          ${d.description?m`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${o(d.name)}</div>
        </details>`:m`<strong>${d.label}</strong>
          ${d.description?m`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${o(d.name)}</div>`}
      </section>`)}
  </div>`}var Io=Object.defineProperty,P0=Object.getOwnPropertyDescriptor,O0=Object.getOwnPropertyNames,F0=Object.prototype.hasOwnProperty,N0=(e,t)=>{for(var r in t)Io(e,r,{get:t[r],enumerable:!0})},Uo=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of O0(t))!F0.call(e,s)&&s!==r&&Io(e,s,{get:()=>t[s],enumerable:!(i=P0(t,s))||i.enumerable});return e},Vo=(e,t,r)=>(Uo(e,t,"default"),r&&Uo(r,t,"default")),qo={};N0(qo,{BrowserWidgetResultStorage:()=>Go,HttpWidgetResultStorage:()=>Jo,LitElementWw:()=>tu,WidgetDrawer:()=>z0,WidgetResultConflict:()=>fe,effectAccepts:()=>r0,hasShape:()=>t0,isBoolean:()=>po,isDataBlockType:()=>Tt,isNumber:()=>He,isSeries:()=>fo,isString:()=>Ge,isTable:()=>vo,renderWidgetOptionField:()=>Wo,renderWidgetOptions:()=>Ro,requestMedia:()=>ho,resolveDeclarations:()=>Ke,widgetOptionControlStyles:()=>Lo,widgetResultEndpoint:()=>Lt});var k={};Vo(k,$o);var fe=class extends Error{constructor(){super("A newer result is already saved.")}};function Qe(e){return e==="application/json"||e==="application/xml"}function Ho(e){if(e.type==="application/json")e.text.trim()&&JSON.parse(e.text);else{if(/<\/script[\s/>]/i.test(e.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(e.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var Go=class{constructor(e,t){this.storage=e,this.key=t}async load(e){e.throwIfAborted();const t=this.storage.getItem(this.key);if(t===null)return null;const r=JSON.parse(t);if(!Qe(r?.type)||typeof r.text!="string")throw new Error("The browser result is invalid.");return{type:r.type,text:r.text,revision:t}}async save(e,t,r){if(r.throwIfAborted(),this.storage.getItem(this.key)!==t)throw new fe;const i=JSON.stringify(e);return this.storage.setItem(this.key,i),i}};function Lt(e,t){const r=new URL(e,t);if(!["http:","https:"].includes(r.protocol)||r.username||r.password||r.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return r}function Ko(e){const t=e.headers.get("ETag");return t&&/^"[!#-~\u0080-\u00ff]*"$/.test(t)?t:null}var Jo=class{constructor(e,t=globalThis.fetch.bind(globalThis)){this.request=t,this.endpoint=Lt(e.href,e.href)}endpoint;fetch(e,t){return this.request(this.endpoint.href,{...e,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([t,AbortSignal.timeout(15e3)])})}async load(e){const t=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},e);if(t.status===404)return null;if(t.status!==200)throw new Error(`Could not load the remote result (HTTP ${t.status}).`);const r=t.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!Qe(r))throw new Error("The endpoint must return a JSON or XML result.");const i=Ko(t);if(!i)throw new Error("The endpoint must return a strong ETag.");return{type:r,text:await t.text(),revision:i}}async save(e,t,r){const i=await this.fetch({method:"PUT",headers:{"Content-Type":e.type,...t===null?{"If-None-Match":"*"}:{"If-Match":t}},body:e.text},r);if(i.status===412)throw new fe;if(![200,201,204].includes(i.status))throw new Error(`Could not save the remote result (HTTP ${i.status}).`);const s=Ko(i);if(s)return s;const a=await this.load(r);if(a?.type===e.type&&a.text===e.text)return a.revision;throw new fe}};function T0(e){const t=[];for(let a=e;a;){const n=a.getRootNode();if(a.id&&Array.from(n.querySelectorAll("[id]")).filter(o=>o.id===a.id).length===1)t.unshift(`#${a.id}`);else{const o=a.parentNode?.children;t.unshift(`${a.localName}:${o?Array.from(o).indexOf(a):0}`)}a.parentElement&&!t[0].startsWith("#")?a=a.parentElement:a="host"in n?n.host:null}const{origin:r,pathname:i,search:s}=new URL(e.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([r,i,s,t])}`}function Zo(e){return Array.from(e.children).find(t=>t.localName==="script"&&t.namespaceURI==="http://www.w3.org/1999/xhtml"&&t.getAttribute("slot")==="data"&&Qe(t.getAttribute("type"))&&!t.hasAttribute("src"))}var M0=class{constructor(e,t,r,i,s){this.block=e,this.type=t,this.defaults=r,this.storage=i,this.update=s,this.widget=e.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=e.textContent??"",e.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&Zo(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=e=>{e.target!==this.block||e.defaultPrevented||(e.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(e,t={}){this.block.dispatchEvent(new CustomEvent(e,{bubbles:!0,detail:{mode:"local",...t}}))}report(e,t){this.status={state:e,message:t},this.update(this.status),e==="loading"&&this.notify("datapending"),(e==="saving"||e==="saved"||e==="error"||e==="conflict")&&this.notify("datapersistence",{state:e==="saving"?"pending":e==="saved"?"saved":"error",message:t})}fail(e){if(this.controller.signal.aborted)return;const t=e instanceof Error?e.message:String(e);this.ready||this.notify("dataerror",{message:t}),this.report(e instanceof fe?"conflict":"error",t)}async load(){const e=this.controller.signal;this.report("loading");try{const t=await this.storage.load(e);if(e.aborted||!this.current)return;if(t&&t.type!==this.type)throw new Error("The saved result uses a different format.");t&&Ho(t),this.revision=t?.revision??null;const r=t?.text??this.defaults;this.saved=this.type==="application/json"?r.replace(/</g,"\\u003c"):r;const i=this.block.textContent!==this.loadBase;!i&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),t&&i&&this.dirty?this.fail(new fe):(this.report(t?"saved":"ready"),this.flush())}catch(t){this.fail(t)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const e=this.block.textContent??"";e!==this.observed&&(this.observed=e,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const e=this.controller.signal;this.saving=!0;try{for(;!e.aborted&&this.current&&this.dirty;){const t={type:this.type,text:this.block.textContent??""};Ho(t),this.report("saving");const r=await this.storage.save(t,this.revision,e);if(e.aborted||!this.current)return;this.revision=r,this.saved=t.text}!e.aborted&&this.status.state==="saving"&&this.report("saved")}catch(t){this.fail(t)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},Xo=new WeakMap,Qo={kind:"browser"},z0=class extends te{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[Lo,R`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(e){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(t=>{const r=this.target;t.some(({target:i})=>i===r||i.parentNode===r||this.binding?.block.contains(i))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),e.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=e=>{e.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(e=this.target){return!!e&&e===this.target&&this.isConnected&&e.isConnected&&e.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const e=this.ownerDocument.defaultView?.localStorage;if(!e)throw new Error("Browser storage is unavailable.");return e}endpoint(e){if(!e.trim())throw new Error("Enter a storage endpoint.");return Lt(e.trim(),this.ownerDocument.baseURI).href}sync(){const e=this.target;if(!this.active(e)){this.setting!==void 0&&this.reset();return}const t=e.getAttribute("standalone").trim(),r=e.id;if(t!==this.setting||r!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=t,this.identity=r,this.key=T0(e);let a=null;try{a=this.browserStorage().getItem(this.preferenceKey)}catch{}const n=a??t;this.draftKind=n?"http":"browser",this.draftUrl=n||t;try{this.destination=n?{kind:"http",url:this.endpoint(n)}:Qo,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const i=Zo(e),s=i?.type;if(this.binding&&(this.binding.block!==i||this.binding.type!==s)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!i||!Qe(s)){this.defaults=void 0;return}if(this.defaults?.block!==i||this.defaults.type!==s){const a=Xo.get(i),n=a?.type===s?a:{type:s,text:i.textContent??""};Xo.set(i,n),this.defaults={block:i,...n}}!this.binding&&this.destination&&!this.status&&this.bind(i,s),this.binding?.changed()}bind(e,t){if(!(!this.destination||!this.defaults||!this.key))try{const r=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new Go(this.browserStorage(),this.key):new Jo(new URL(this.destination.url)));this.binding=new M0(e,t,this.defaults.text,r,i=>{this.status=i,this.requestUpdate()})}catch(r){this.status={state:"error",message:this.message(r)},e.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=e=>{e.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(Qo)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=e=>{e.preventDefault();const t=e.currentTarget.querySelector("#storage-url");if(!t)return;let r;try{r=this.endpoint(t.value)}catch(i){t.setCustomValidity(this.message(i)),t.reportValidity();return}this.switchStorage({kind:"http",url:r})&&(this.draftUrl=r),this.requestUpdate()};switchStorage(e){if(this.status?.state==="saving")return!1;if(e.kind===this.destination?.kind&&(e.kind==="browser"||this.destination.kind==="http"&&this.destination.url===e.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=e;try{this.browserStorage().setItem(this.preferenceKey,e.kind==="http"?e.url:"")}catch{}return this.sync(),!0}message(e){const t=e instanceof Error?e.message:String(e??"");return t.trim()?t:"The action could not be completed."}confirm(e){return this.ownerDocument.defaultView?.confirm?.(e)===!0}locale(e){return e.closest("[lang]")?.getAttribute("lang")??e.ownerDocument.documentElement.lang??"en"}option(e,t,r){const i=(0,k.readWidgetOption)(e,t,r,this.locale(e));return(0,k.widgetReferenceOption)(e,i,e.getRootNode(),s=>s.namespaceURI==="http://www.w3.org/1999/xhtml"&&s.localName.includes("-")&&s.matches(":defined"))}setOption=(e,t)=>{const r=this.target;if(!this.active(r))return;const i=(0,k.widgetDeclarations)(r,"options");if(!Object.hasOwn(i,e))return;const s=this.option(r,e,i[e]);if(s.hidden||s.disabled||s.readOnly||!(0,k.validWidgetOptionValue)(s,t,r)){this.requestUpdate();return}try{if(s.attribute===null)r[e]=t;else{const a=s.attribute.toLowerCase();if(a.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(a))throw new TypeError(`The ${a} attribute cannot be set as an option.`);const n=(0,k.widgetOptionAttributeValue)(s.type,t,s.multiple,s.inverted);if(n===null)r.removeAttribute(s.attribute);else{const o=n.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(a)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(o))throw new TypeError("The option contains an unsafe URL.");r.setAttribute(s.attribute,n)}}this.actionError=void 0}catch(a){this.actionError={name:"",message:this.message(a)}}this.requestUpdate()};action(e,t){const r=(0,k.widgetDeclarations)(e,"actions"),i=Object.hasOwn(r,t)?(0,k.widgetConversionMethod)(e,t):void 0;return i?{method:i,state:(0,k.widgetActionState)(t,r[t],this.locale(e))}:void 0}async run(e,t){if(this.running)return;const r=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await t()}catch(i){this.running===r&&(this.actionError={name:e,message:this.message(i)})}finally{this.running===r&&(this.running=void 0,this.requestUpdate())}}invoke=e=>{const t=this.target;if(!this.active(t)||this.running||this.fileSelection)return;const r=this.action(t,e);if(!r||r.state.hidden||r.state.disabled||r.state.confirm&&!this.confirm(r.state.confirm))return;const i=async s=>{const a=this.action(t,e);!this.active(t)||a?.method!==r.method||a.state.hidden||a.state.disabled||a.state.confirm!==r.state.confirm||JSON.stringify(a.state.input)!==JSON.stringify(r.state.input)||s&&!a.state.input?.multiple&&s.length!==1||await this.run(e,async()=>{s?await r.method.call(t,s):await r.method.call(t)})};r.state.input?this.pick({accept:r.state.input.accept??"",multiple:r.state.input.multiple,select:i}):i()};pick(e){const t=this.renderRoot.querySelector("input[type=file]");t.accept=e.accept,t.multiple=e.multiple===!0,t.value="",this.fileSelection=e;try{t.click()}catch(r){this.fileSelection=void 0,this.actionError={name:"",message:this.message(r)}}this.requestUpdate()}filePicked=e=>{const t=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!t||e.type==="cancel")return;const r=Array.from(e.currentTarget.files??[]);r.length&&t.select(r)};formats(e,t){return Object.entries((0,k.widgetDeclarations)(e,t)).filter(([r,i])=>(0,k.isWidgetFileFormat)(r)&&(0,k.widgetConversionMethod)(e,i)).map(([r])=>r)}convert(e,t,r){if(!this.active(e)||this.running||this.fileSelection)return;const i=()=>{const n=(0,k.widgetDeclarations)(e,t);return Object.hasOwn(n,r)?(0,k.widgetConversionMethod)(e,n[r]):void 0},s=i();if(!s)return;const a=async n=>this.run(`${t}:${r}`,async()=>{if(!this.active(e)||i()!==s)return;const o=n?.[0];if(t==="convertFrom"&&(!o||!(0,k.matchesWidgetFileFormat)(o,r)))throw new TypeError(`Choose a ${r} file to import.`);const u=o?e.outerHTML:null,d=await(o?s.call(e,o):s.call(e));if(!(!this.active(e)||i()!==s)){if(d===null||d===!1){if(o)throw new Error("The file could not be imported into the selected widget.");return}if(u!==null&&u!==e.outerHTML)throw new Error("The widget changed before the file could be imported.");if(o){if(typeof d!="function")throw new TypeError("A file importer must return a function that applies the imported content.");d.call(e)}else{const v=e.ownerDocument.defaultView;if(!(d instanceof v.File)||!d.name||!(0,k.matchesWidgetFileFormat)(d,r))throw new TypeError(`The widget must return a ${r} file.`);const l=v.URL.createObjectURL(d),h=e.ownerDocument.createElement("a");h.href=l,h.download=d.name,h.click(),v.setTimeout(()=>v.URL.revokeObjectURL(l),1e3)}}});t==="convertFrom"?this.pick({accept:r,select:a}):a()}renderActions(e){const t=r=>m`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${r.intent??b}
        ?disabled=${r.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(r.name)}>${r.label}</button>
      ${r.description?m`<span class="develop-field-help">${r.description}</span>`:b}
      ${r.disabled&&r.disabledReason?m`<span class="develop-field-help">${r.disabledReason}</span>`:b}
      ${this.actionError?.name===r.name?m`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:b}
    </div>`;return m`<div class="widget-actions">${(0,k.widgetActionRows)(e).map(r=>r.length===1?t(r[0]):m`<div class="choice-group widget-action-group" role="group">${r.map(t)}</div>`)}</div>`}renderConversions(e){const t=this.formats(e,"convertFrom"),r=this.formats(e,"convertTo");if(!t.length&&!r.length)return b;const i=(s,a,n)=>s.map(o=>m`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(e,a,o)}>${n} ${o}</button>
    `);return m`<div class="conversion-group" role="group" aria-label="Import and export">
      ${i(t,"convertFrom","Import")}${i(r,"convertTo","Export")}
    </div>`}renderStorage(){const e=this.status?.state==="saving";return m`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${Ao(this.draftKind)} ?disabled=${e} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?m`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${Ao(this.draftUrl)} @input=${t=>{const r=t.currentTarget;r.setCustomValidity(""),this.draftUrl=r.value}}>
        <button type="submit" ?disabled=${e}>Apply</button>
      </div>`:b}
    </form>`}render(){const e=this.target;if(!this.active(e))return b;const t=Object.entries((0,k.widgetDeclarations)(e,"options")).map(([n,o])=>this.option(e,n,o)),r=Object.keys((0,k.widgetDeclarations)(e,"actions")).flatMap(n=>{const o=this.action(e,n);return o?[o.state]:[]}),i=Object.entries((0,k.widgetDeclarations)(e,"optionGroups")).map(([n,o])=>(0,k.widgetOptionGroupState)(n,o,this.locale(e))),s=Ro(t,r,i,n=>Wo(n,this.setOption),n=>this.renderActions(n)),a=this.renderConversions(e);return s===b&&a===b&&!this.defaults?b:m`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${s}${a}
        ${this.running?m`<span role="status">Working…</span>`:b}
        ${this.actionError&&!r.some(n=>n.name===this.actionError?.name)?m`<p class="error" role="alert">${this.actionError.message}</p>`:b}
        ${this.defaults?this.renderStorage():b}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};Vo(qo,k);var Yo=new WeakMap,eu=new WeakMap;function L0(e){const t=e.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(t?.hostname??""))return;const r=e.constructor;let i=eu.get(r);i||eu.set(r,i=new Set);const s=e,a=n=>{if(!n||typeof n!="object")return!1;const o=Object.getPrototypeOf(n);return o===Object.prototype||o===null};for(const n of["permissions","options","actions","data","localize"]){if(i.has(n))continue;let o;try{const u=s[n];o=n==="data"?!Object.hasOwn(e,n):u===void 0||(n==="localize"?typeof u?.getLocale=="function"&&typeof u?.setLocale=="function":a(u)&&Object.values(u).every(a))}catch{o=!1}o||(i.add(n),console.warn(`<${e.localName}> uses "${n}" for a value that conflicts with the WebWriter widget API.`))}}var tu=class extends Vc(te){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const e=this.constructor;for(const t of["options","actions","permissions","optionGroups"])t in this||!_o(e[t])||Object.defineProperty(this,t,{configurable:!0,get:()=>Ke(this,e[t]),set:r=>Object.defineProperty(this,t,{value:r,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const e=this.constructor;let t=Yo.get(e);if(!t){t=new CustomElementRegistry;for(const[r,i]of Object.entries(e.scopedElements))t.define(r,i);Yo.set(e,t)}return t}createRenderRoot(){const e=this.constructor,t=this.registry,r=this.shadowRoot??this.attachShadow({...e.shadowRootOptions,customElementRegistry:t});jn(r,e.elementStyles),this.renderOptions.renderBefore??=r.firstChild;const i=r.customElementRegistry;return this.renderOptions.creationScope={importNode:(s,a)=>this.ownerDocument.importNode(s,{customElementRegistry:i,selfOnly:!a})},r}get editable(){return this.isContentEditable}get standalone(){return this.#e.standalone}set standalone(e){this.#e.standalone=e}get lang(){return Mt(this)}set lang(e){e==null?this.removeAttribute("lang"):this.setAttribute("lang",e)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...Eo])]}attributeChangedCallback(e,t,r){super.attributeChangedCallback(e,t,r),Eo.includes(e)&&this.#e.attributeChanged(e,t,r)}#e=new a0(this,{language:()=>this.lang,editable:()=>this.editable,update:(e,t)=>{if(this.requestUpdate(e,t),e==="lang"&&this.isConnected&&this.localize){const r=i=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:i}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),r)}catch(i){r(i)}}},dataPending:e=>this.dataPending(e),dataChanged:(e,t)=>this.dataChanged(e,t),dataError:(e,t)=>this.dataError(e,t)});get widgetRuntime(){return this.#e}languageChanged(){this.#e.contextChanged()}get data(){return this.#e.data}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#e.dataType}get dataReady(){return this.#e.dataReady}dataPending(e){}dataChanged(e,t){}dataError(e,t){}setData(e,t,r={}){this.#e.setData(e,t,r)}#t=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),L0(this),this.renderRoot.addEventListener("slotchange",this.#t),this.#e.connect()}disconnectedCallback(){this.#e.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#t),super.disconnectedCallback()}},W0=["permissions","options","actions","data","localize"];function ru(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var iu=new WeakMap;function ie(e,t,r){if(!ru())return;const i=iu.get(e)??iu.set(e,new Set).get(e);i.has(t)||(i.add(t),console.warn(r))}function R0(e,t){if(ru())for(const r of W0){let i;try{i=e[r]}catch{continue}i===t&&ie(e.constructor,`member:${r}`,`<${e.localName}>: the public member "${r}" holds a module controller. The editor reads "${r}" as a declaration, so store the controller in a private field (#${r}).`)}}function I0(e,t,r){const i=new AbortController,s=new AbortController,a=new MutationObserver(()=>o()),n=()=>{a.disconnect(),s.abort()},o=()=>s.signal.aborted?!i.signal.aborted:t()?!0:(n(),i.abort(),!1);if(r?.aborted)n();else{for(let u=e;u;){a.observe(u,{attributes:!0});const d=u.getRootNode();u=d instanceof ShadowRoot?d.host:null}r?.addEventListener("abort",n,{once:!0,signal:s.signal}),o()}return{signal:i.signal,check:o}}var su=class{constructor(e,t={}){this.host=e,this.#e=t.root??(()=>e.shadowRoot)}#e;#t=null;#r=new Set;#a=new Set;get root(){const e=this.#e();if(!e)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return e}get connected(){return this.#t!==null}connect(){this.#t||(this.#t=new AbortController,R0(this.host,this),this.onConnect())}disconnect(){const e=this.#t;e&&(this.#t=null,e.abort())}refresh(){if(this.#t){for(const e of[...this.#a])e.check();this.onRefresh()}}subscribe(e){return this.#r.add(e),()=>this.#r.delete(e)}onConnect(){}onRefresh(){}get signal(){if(!this.#t)throw new Error(`${this.constructor.name} is not connected`);return this.#t.signal}listen(e,t,r,i={}){e.addEventListener(t,r,{...i,signal:this.signal})}cleanup(e){this.signal.addEventListener("abort",e,{once:!0})}notify(){for(const e of[...this.#r])e()}whileAllowed(e,t){const r=t?AbortSignal.any([t,this.signal]):this.signal,i=I0(this.host,e,r);if(!r.aborted&&!i.signal.aborted){this.#a.add(i);const s=()=>this.#a.delete(i);r.addEventListener("abort",s,{once:!0}),i.signal.addEventListener("abort",s,{once:!0})}return i.signal}},U0={no:"nb",nb:"no"},V0={cnr:"sr-ME"},Wt=e=>e.trim().replace(/_/g,"-").toLowerCase();function Rt(e,t,r){if(!e)return;const i=[];for(let n=e;n;n=n.includes("-")?n.slice(0,n.lastIndexOf("-")):"")i.push(n);const s=i[i.length-1];for(const n of i)if(n!==s||n===e){const o=t.get(n);if(o)return o}for(const n of i){const o=r?.get(n),u=o&&Rt(Wt(o),t,null);if(u)return u}const a=[s];try{const n=new Intl.Locale(e).maximize(),o=n.script==="Aran"?"Arab":n.script,u=t.get(`${n.language}-${o}`.toLowerCase())??t.get(`${n.language}-${n.region}`.toLowerCase());if(u)return u;n.language!==s&&a.push(n.language)}catch{}for(const n of a){const o=t.get(n);if(o)return o}for(const n of a)for(const[o,u]of t)if(o.startsWith(`${n}-`))return u}function q0(e,t,r,i={}){const s=new Map([t,...r].map(l=>[l.toLowerCase(),l])),a=new Map(Object.entries({...V0,...i}).map(([l,h])=>[Wt(l),h])),n=Wt(e),o=Rt(n,s,a);if(o)return o;const[u,...d]=n.split("-"),v=U0[u];return v&&Rt([v,...d].join("-"),s,a)||t}var It="en";function H0(e,t={}){const r={},i=new Map,s=new Map;for(const[a,n]of Object.entries(t))typeof n=="function"?i.set(a,n):r[a]=n;return{defaults:e,locales:Object.keys(t),catalogs:r,load(a){if(Object.hasOwn(r,a))return Promise.resolve(r[a]);const n=i.get(a);if(!n)return Promise.resolve(void 0);let o=s.get(a);return o||(o=new Promise(d=>d(n())).then(d=>r[a]=d.default).finally(()=>s.delete(a)),s.set(a,o)),o}}}function G0(e){for(let t=e;t;){const r=t.widgetRuntime,i=r?r.lang:Mt(t);if(i||t.closest("[lang]"))return i;const s=t.getRootNode();t=s instanceof ShadowRoot?s.host:null}return""}function K0(e,t){return q0(t,It,e.locales)}function J0(e,t,r){return{...e.defaults,...e.catalogs[t],...typeof r=="function"?r():r}}var Ye=new WeakMap;function Z0(e,t){let r=Ye.get(e);if(!r){const a=new Set,n=new MutationObserver(()=>{for(const o of[...a])o()});n.observe(e,{attributes:!0,attributeFilter:["lang"],subtree:!0}),Ye.set(e,r={observer:n,listeners:a})}const{observer:i,listeners:s}=r;return s.add(t),()=>{s.delete(t),!(s.size>0||Ye.get(e)!==r)&&(i.disconnect(),Ye.delete(e))}}function au(e,t){const r=[];for(let i=e;i;){const s=i.widgetRuntime,a=i.getRootNode();s&&r.push(s.subscribe(t)),(!s||a instanceof ShadowRoot)&&r.push(Z0(a,t)),i=a instanceof ShadowRoot?a.host:null}return()=>r.forEach(i=>i())}var X0=class{#e;#t;#r;#a=null;#o=null;#i=new Set;#s;constructor(e,t,r){this.#e=e,this.#t=t,this.#r=r}get language(){return G0(this.#e)}get locale(){const e=this.language;return this.#a?.language!==e&&(this.#a={language:e,locale:K0(this.#t,e)}),this.#a.locale}get loaded(){const e=this.locale;return e===It||Object.hasOwn(this.#t.catalogs,e)}get current(){const e=this.locale,t=this.#t.catalogs[e];if(t||this.#n(e),this.#o?.locale===e&&this.#o.catalog===t)return this.#o.table;const r=J0(this.#t,e,this.#r);return typeof this.#r!="function"&&(this.#o={locale:e,catalog:t,table:r}),r}follow(e){const t=()=>`${this.locale} ${this.loaded}`;let r=t();const i=()=>{this.#n(this.locale);const o=t();o!==r&&(r=o,e())},s=au(this.#e,i),a=()=>{this.#s=void 0,i()},n=this.#e.ownerDocument.defaultView;return n?.addEventListener("online",a),this.#i.add(i),this.#s=void 0,this.#n(this.locale),()=>{this.#i.delete(i),n?.removeEventListener("online",a),s()}}#n(e){e===this.#s||e===It||Object.hasOwn(this.#t.catalogs,e)||(this.#s=e,this.#t.load(e).then(()=>[...this.#i].forEach(t=>t()),t=>{const r={locale:e,error:t};this.#e.dispatchEvent(new CustomEvent("localizationerror",{detail:r,bubbles:!0,composed:!0}))}))}},Q0={"af-NA":()=>Promise.resolve().then(()=>(hl(),Fr)),"af-ZA":()=>Promise.resolve().then(()=>(pl(),Tr)),am:()=>Promise.resolve().then(()=>(fl(),zr)),ar:()=>Promise.resolve().then(()=>(vl(),Wr)),az:()=>Promise.resolve().then(()=>(gl(),Ir)),be:()=>Promise.resolve().then(()=>(ml(),Vr)),bg:()=>Promise.resolve().then(()=>(bl(),Hr)),bn:()=>Promise.resolve().then(()=>(wl(),Kr)),bs:()=>Promise.resolve().then(()=>(yl(),Zr)),ca:()=>Promise.resolve().then(()=>(_l(),Qr)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(Cl(),ei)),ckb:()=>Promise.resolve().then(()=>(El(),ri)),"ckb-Arab":()=>Promise.resolve().then(()=>(Al(),si)),cs:()=>Promise.resolve().then(()=>(xl(),ni)),cy:()=>Promise.resolve().then(()=>($l(),ui)),da:()=>Promise.resolve().then(()=>(kl(),di)),de:()=>Promise.resolve().then(()=>(Dl(),hi)),dv:()=>Promise.resolve().then(()=>(Bl(),fi)),el:()=>Promise.resolve().then(()=>(Sl(),gi)),es:()=>Promise.resolve().then(()=>(jl(),bi)),et:()=>Promise.resolve().then(()=>(Pl(),yi)),eu:()=>Promise.resolve().then(()=>(Ol(),Ci)),fa:()=>Promise.resolve().then(()=>(Fl(),Ai)),fi:()=>Promise.resolve().then(()=>(Nl(),$i)),fil:()=>Promise.resolve().then(()=>(Tl(),Di)),fr:()=>Promise.resolve().then(()=>(Ml(),Si)),ga:()=>Promise.resolve().then(()=>(zl(),Pi)),gl:()=>Promise.resolve().then(()=>(Ll(),Fi)),gu:()=>Promise.resolve().then(()=>(Wl(),Ti)),ha:()=>Promise.resolve().then(()=>(Rl(),zi)),he:()=>Promise.resolve().then(()=>(Il(),Wi)),hi:()=>Promise.resolve().then(()=>(Ul(),Ii)),hr:()=>Promise.resolve().then(()=>(Vl(),Vi)),hu:()=>Promise.resolve().then(()=>(ql(),Hi)),hy:()=>Promise.resolve().then(()=>(Hl(),Ki)),id:()=>Promise.resolve().then(()=>(Gl(),Zi)),is:()=>Promise.resolve().then(()=>(Kl(),Qi)),it:()=>Promise.resolve().then(()=>(Jl(),es)),ja:()=>Promise.resolve().then(()=>(Zl(),rs)),jv:()=>Promise.resolve().then(()=>(Xl(),ss)),ka:()=>Promise.resolve().then(()=>(Ql(),ns)),kk:()=>Promise.resolve().then(()=>(Yl(),us)),km:()=>Promise.resolve().then(()=>(ed(),ds)),kn:()=>Promise.resolve().then(()=>(td(),hs)),ko:()=>Promise.resolve().then(()=>(rd(),fs)),ku:()=>Promise.resolve().then(()=>(id(),gs)),"ku-Arab":()=>Promise.resolve().then(()=>(sd(),bs)),"ku-Latn":()=>Promise.resolve().then(()=>(ad(),ys)),ky:()=>Promise.resolve().then(()=>(nd(),Cs)),la:()=>Promise.resolve().then(()=>(od(),As)),lb:()=>Promise.resolve().then(()=>(ud(),$s)),lo:()=>Promise.resolve().then(()=>(ld(),Ds)),lt:()=>Promise.resolve().then(()=>(dd(),Ss)),lv:()=>Promise.resolve().then(()=>(cd(),Ps)),mk:()=>Promise.resolve().then(()=>(hd(),Fs)),ml:()=>Promise.resolve().then(()=>(pd(),Ts)),mn:()=>Promise.resolve().then(()=>(fd(),zs)),mr:()=>Promise.resolve().then(()=>(vd(),Ws)),ms:()=>Promise.resolve().then(()=>(gd(),Is)),mt:()=>Promise.resolve().then(()=>(md(),Vs)),my:()=>Promise.resolve().then(()=>(bd(),Hs)),nb:()=>Promise.resolve().then(()=>(wd(),Ks)),ne:()=>Promise.resolve().then(()=>(yd(),Zs)),nl:()=>Promise.resolve().then(()=>(_d(),Qs)),nn:()=>Promise.resolve().then(()=>(Cd(),ea)),no:()=>Promise.resolve().then(()=>(Ed(),ra)),om:()=>Promise.resolve().then(()=>(Ad(),sa)),or:()=>Promise.resolve().then(()=>(xd(),na)),pa:()=>Promise.resolve().then(()=>($d(),ua)),pl:()=>Promise.resolve().then(()=>(kd(),da)),ps:()=>Promise.resolve().then(()=>(Dd(),ha)),pt:()=>Promise.resolve().then(()=>(Bd(),fa)),"pt-BR":()=>Promise.resolve().then(()=>(Sd(),ga)),"pt-PT":()=>Promise.resolve().then(()=>(jd(),ba)),ro:()=>Promise.resolve().then(()=>(Pd(),ya)),ru:()=>Promise.resolve().then(()=>(Od(),Ca)),si:()=>Promise.resolve().then(()=>(Fd(),Aa)),sk:()=>Promise.resolve().then(()=>(Nd(),$a)),sl:()=>Promise.resolve().then(()=>(Td(),Da)),so:()=>Promise.resolve().then(()=>(Md(),Sa)),sq:()=>Promise.resolve().then(()=>(zd(),Pa)),sr:()=>Promise.resolve().then(()=>(Ld(),Fa)),"sr-Cyrl":()=>Promise.resolve().then(()=>(Wd(),Ta)),"sr-Latn":()=>Promise.resolve().then(()=>(Rd(),za)),"sr-ME":()=>Promise.resolve().then(()=>(Id(),Wa)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(Ud(),Ia)),sv:()=>Promise.resolve().then(()=>(Vd(),Va)),sw:()=>Promise.resolve().then(()=>(qd(),Ha)),ta:()=>Promise.resolve().then(()=>(Hd(),Ka)),te:()=>Promise.resolve().then(()=>(Gd(),Za)),tg:()=>Promise.resolve().then(()=>(Kd(),Qa)),th:()=>Promise.resolve().then(()=>(Jd(),en)),ti:()=>Promise.resolve().then(()=>(Zd(),rn)),tk:()=>Promise.resolve().then(()=>(Xd(),an)),tpi:()=>Promise.resolve().then(()=>(Qd(),on)),tr:()=>Promise.resolve().then(()=>(Yd(),ln)),uk:()=>Promise.resolve().then(()=>(ec(),cn)),ur:()=>Promise.resolve().then(()=>(tc(),pn)),uz:()=>Promise.resolve().then(()=>(rc(),vn)),vi:()=>Promise.resolve().then(()=>(ic(),mn)),"yue-Hans":()=>Promise.resolve().then(()=>(sc(),wn)),"yue-Hant":()=>Promise.resolve().then(()=>(ac(),_n)),zh:()=>Promise.resolve().then(()=>(nc(),En)),"zh-Hans":()=>Promise.resolve().then(()=>(oc(),xn)),"zh-Hant":()=>Promise.resolve().then(()=>(uc(),kn))},Y0=H0({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},Q0);function eh(e,t){const r=new CSSStyleSheet;return r.replaceSync(t),e.adoptedStyleSheets=[r,...e.adoptedStyleSheets],Object.assign(()=>{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(s=>s!==r)},{sheet:r})}var nu="ww-permissionsrequest";function et(e){if(!e||typeof e!="object")return!1;const t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}function th(e){let t=e;for(let r=t.getRootNode();r instanceof ShadowRoot;r=t.getRootNode())t=r.host;return t}function Ut(e){let t;const r={provide:i=>t=i};return e.dispatchEvent(new CustomEvent(nu,{detail:r,bubbles:!0,composed:!0})),t}function rh(e,t){return(Ut(e)??new ih(th(e))).can(t)}var ih=class extends su{#e;#t={editing:!1,granted:[]};#r;#a=null;#o="";constructor(e,t={}){super(e,t),this.#e=t}get names(){const e=Object.keys(this.#s);return e.includes("edit")?(ie(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),e.filter(t=>t!=="edit")):e}attributeOf(e){const t=this.#e.attribute?.(e);if(t)return t;const r=this.#s[e];if(et(r)&&typeof r.attribute=="string")return r.attribute;const i=this.host.constructor.elementProperties,s=i instanceof Map?i.get(e):void 0,a=et(s)?s.attribute:void 0;return typeof a=="string"?a:e.toLowerCase()}get editing(){return this.#e.editing?this.#e.editing():this.#r?this.#r.editing:this.#i?.editable??this.host.isContentEditable}can(e){return this.editing?!0:e==="edit"?!1:this.names.includes(e)?this.host.hasAttribute(this.attributeOf(e)):this.#r?.can(e)??!1}getSnapshot(){return this.#t}onConnect(){this.#r=this.#e.editing?void 0:Ut(this.host),this.#r&&this.cleanup(this.#r.subscribe(()=>this.#n(!0))),this.listen(this.host,nu,t=>{t.target===this.host&&(t.stopPropagation(),t.detail.provide(this))}),this.cleanup(eh(this.root,"[data-ww-can][hidden] { display: none !important; }"));const e=this.#i;e&&this.cleanup(e.subscribe(()=>this.#n())),this.#a=new MutationObserver(()=>this.#n()),this.cleanup(()=>{this.#a?.disconnect(),this.#a=null,this.#o="",this.#r=void 0}),this.#n()}onRefresh(){this.#n()}get#i(){return this.host.widgetRuntime}get#s(){const e=this.host,t=e.permissions;if(et(t))return t;const r=e.constructor.permissions;return et(r)?r:{}}#n(e=!1){const t=this.names,r=["contenteditable",...t.map(o=>this.attributeOf(o))];this.#a&&r.join()!==this.#o&&(this.#o=r.join(),this.#a.observe(this.host,{attributeFilter:r}));const i=this.editing,s=t.filter(o=>this.host.hasAttribute(this.attributeOf(o))),a=this.#t,n=e||i!==a.editing||s.join()!==a.granted.join();n&&(this.#t={editing:i,granted:s});for(const o of this.root.querySelectorAll("[data-ww-can]")){const u=this.can(o.dataset.wwCan);o.dataset.wwCanMode==="disable"?o.inert===u&&(o.inert=!u):!!o.hidden===u&&(o.hidden=!u)}n&&this.notify()}},tt=new WeakMap;function Vt(e,t,r){e.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0,detail:r}))}function sh(e){const t=[];for(let r=e;r;)r=r instanceof ShadowRoot?r.host:r.parentNode,r&&t.push(r);return t}function ou(e,t){if(tt.get(e)!==t)return;tt.delete(e),t.watch?.disconnect();const r=e.isConnected?void 0:t.path.find(i=>i.isConnected);Vt(e,"ww-transactionend"),r&&Vt(r,"ww-transactionend",{host:e})}function ah(e,t){if(!(t.watch||!e.isConnected)){t.watch=new MutationObserver(()=>{e.isConnected||ou(e,t)});for(const r of t.path)(r.nodeType===Node.DOCUMENT_NODE||r.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&t.watch.observe(r,{childList:!0,subtree:!0})}}function uu(e,t){let r=tt.get(e);r?r.depth++:(r={depth:1,path:sh(e)},tt.set(e,r),Vt(e,"ww-transactionstart"));const i=r,s=()=>{--i.depth===0&&ou(e,i)};let a;try{a=t()}catch(n){throw s(),n}return a instanceof Promise?(ah(e,i),a.finally(s)):(s(),a)}var nh=["label","description","placeholder"],qt=e=>typeof e.label=="function"||typeof e.description=="function"||!!e.children?.some(qt);function H(e){const{type:t}=e;return t===Boolean||t==="boolean"?"boolean":t===Number||t==="number"?"number":t==="select"&&e.multiple===!0?"list":"string"}var oh=Object.freeze([]);function se(e){const t=H(e);return e.default===void 0?t==="boolean"?!1:t==="list"?oh:void 0:Gt(e,e.default)?.value??e.default}var Ht=e=>H(e)==="boolean"&&e.default===!0;function rt(e,t){const r=e.replace(/[A-Z]/g,i=>`-${i.toLowerCase()}`);return t.attribute??(Ht(t)?`no-${r}`:r)}function it(e){const t=r=>r.flatMap(i=>i.children?t(i.children):i.value===void 0?[]:[i]);return t(e.options??[])}function st(e,t){return typeof e!="object"||typeof t!="object"?e===t:e.length===t.length&&e.every((r,i)=>r===t[i])}var lu=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,du=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,cu={date:new RegExp(`^${lu}$`),time:new RegExp(`^${du}$`),"datetime-local":new RegExp(`^${lu}T${du}$`),color:/^#[0-9a-f]{6}$/};function uh(e,t){const{type:r,pattern:i,minlength:s,maxlength:a}=e;if(typeof r=="string"&&cu[r]&&!cu[r].test(t)||s!==void 0&&t.length<s||a!==void 0&&t.length>a)return!1;if(r==="select"){const n=it(e);if(n.length&&!n.some(o=>o.value===t))return!1}if(i===void 0)return!0;try{return new RegExp(`^(?:${i})$`,"v").test(t)}catch{return!0}}function lh(e,t){const{steps:r,control:i}=e,s=e.min??(i==="duration"?0:-1/0),a=Math.min(Math.max(t,s),e.max??1/0);return r?.length?r.reduce((n,o)=>Math.abs(o-a)<Math.abs(n-a)?o:n):a}function Gt(e,t){switch(H(e)){case"boolean":return typeof t=="boolean"?{value:t}:null;case"number":{const r=typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):NaN;return Number.isFinite(r)?{value:lh(e,r)}:null}case"list":{if(!Array.isArray(t)||!t.every(s=>typeof s=="string"))return null;const r=it(e).map(s=>s.value);if(r.length&&!t.every(s=>r.includes(s)))return null;const i=r.length?r.filter(s=>t.includes(s)):[...new Set(t)];return{value:Object.freeze(i)}}default:{if(typeof t!="string"&&typeof t!="number")return null;const r=e.type==="color"?String(t).toLowerCase():String(t);return uh(e,r)?{value:r}:null}}}var Kt=e=>e==null||e==="";function at(e,t,r=se(e)){if(Kt(t))return se(e);const i=Gt(e,t);return i?i.value:r}function hu(e,t){const r=H(e);if(r==="boolean")return t!==null!==Ht(e);if(r!=="list"||Kt(t))return at(e,t);let i;try{i=JSON.parse(t)}catch{return se(e)}if(!Array.isArray(i))return se(e);const s=it(e).map(a=>a.value);return at(e,i.filter(a=>typeof a=="string"&&(!s.length||s.includes(a))))}function pu(e,t){const r=at(e,t);return r===void 0||st(r,se(e))?null:typeof r=="boolean"?"":typeof r=="object"?JSON.stringify(r):String(r)}function nt(e,t){if(typeof e!="object")return e;const r=Object.keys(e),i=a=>r.find(n=>n.toLowerCase()===a),s=i(t.toLowerCase())??i(t.toLowerCase().split("-")[0])??"_";return e[s]??e._}function fu(e){if(!Number.isFinite(e)||e<0)return"";const[t,r=""]=e.toFixed(3).split("."),i=Number(t),s=Math.floor(i/3600),a=Math.floor(i/60)%60,n=r.replace(/0+$/,"");return`${s?`${s}:${String(a).padStart(2,"0")}`:String(a)}:${String(i%60).padStart(2,"0")}${n?`.${n}`:""}`}function dh(e){const t=e.trim().split(":"),r=(s,a)=>(a===t.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(s);if(t.length>3||!t.every(r))return;const i=t.map(Number);if(!i.slice(1).some(s=>s>=60))return i.reduce((s,a)=>s*60+a,0)}var ch=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,vu=/^(text|search|url|tel|email|password|textarea)$/,Jt=e=>e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement,Zt=(e,t)=>t.control==="duration"&&vu.test(e.type),Xt=(e,t)=>e.type==="range"&&!!t.steps?.length,hh=(e,t)=>e.type==="radio"||e.type==="checkbox"&&t!=="boolean";function xe(e,t,r){e.getAttribute(t)!==r&&e.setAttribute(t,r)}function ph(e,t,r,i){const s=H(t);if(e instanceof HTMLSelectElement&&s==="list")return{value:[...e.selectedOptions].map(n=>n.value)};if(e.type==="checkbox"){const n=e;if(s==="boolean")return{value:n.checked};if(s!=="list")return n.checked?{value:n.value}:{value:null};const o=(Array.isArray(r)?r:[]).filter(u=>u!==n.value);return{value:n.checked?[...o,n.value]:o}}if(e.type==="radio")return e.checked?{value:e.value}:void 0;if(s==="list")return;if(s!=="number")return{value:e.value};if(e.value.trim()==="")return i?{value:null}:void 0;if(Xt(e,t))return{value:t.steps[Number(e.value)]};const a=Zt(e,t)?dh(e.value):Number(e.value);return a===void 0||Number.isNaN(a)?void 0:{value:a}}function gu(e,t,r){const i=H(t),s=Array.isArray(r)?r:[];if(e instanceof HTMLSelectElement&&i==="list")for(const a of e.options)a.selected=s.includes(a.value);else if(e.type==="checkbox"||e.type==="radio"){const a=e;a.checked=i==="boolean"?r===!0:i==="list"?s.includes(a.value):a.value===String(r??"")}else{let a=String(r??"");typeof r=="number"&&Xt(e,t)?a=String(t.steps.indexOf(r)):typeof r=="number"&&Zt(e,t)&&(a=fu(r)),e.value!==a&&(e.value=a)}}function fh(e){if(e.hasAttribute("aria-labelledby"))return!0;for(const t of e.labels??[]){const r=t.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let i=r.nextNode();i;i=r.nextNode())if(!e.contains(i)&&i.nodeValue?.trim())return!0}return!1}var vh=new Set([Object,Array,"object","array"]),gh=class extends su{#e;#t;#r={values:{},disabled:{}};#a="";#o=new Map;#i=new WeakMap;#s=null;#n=new Map;#m=!1;constructor(e,t={}){super(e,t),this.#e=t,this.#t=new X0(e,Y0,t.messages)}get declarations(){return this.#e.declarations??this.host.constructor.settings??{}}get language(){return this.#t.language}get(e){const t=this.declarations[e];if(!t)return;const r=this.host.getAttribute(rt(e,t)),i=this.#o.get(e);if(i&&i.text===r)return i.value;const s=hu(t,r);return this.#o.set(e,{text:r,value:s}),s}set(e,t){const r=this.declarations[e];if(!r)return!1;const i=Kt(t)?{value:se(r)}:Gt(r,t);if(!i)return!1;if(st(i.value,this.get(e)))return!0;const s=rt(e,r),a=pu(r,i.value),{rendered:n}=this.#e;return uu(this.host,()=>(a===null?this.host.removeAttribute(s):this.host.setAttribute(s,a),n?.())),!0}disabledOf(e){const t=this.declarations[e]?.disabled;return t?.(this.host)||!1}labelOf(e,t){const r=this.declarations[e];if(t===void 0)return nt(this.#u(r?.label),this.language)??e;const i=r?it(r).find(s=>s.value===t):void 0;return nt(this.#u(i?.label),this.language)??t}#u(e){return typeof e=="function"?e(this.host):e}#f(e){return e.some(qt)?e.map(({label:t,description:r,children:i,...s})=>({...s,...t===void 0?{}:{label:this.#u(t)},...r===void 0?{}:{description:this.#u(r)},...i?{children:this.#f(i)}:{}})):e}#d(e){const t=nh.filter(i=>typeof e[i]=="function").map(i=>[i,this.#u(e[i])]),r=e.options?.some(qt)?[["options",this.#f(e.options)]]:[];return Object.fromEntries([...t,...r])}editorOptions(){const e=this.#e.negativeBooleans==="property",t=Object.entries(this.declarations).map(([r,i])=>{const{default:s,disabled:a,...n}=i,o=this.disabledOf(r),u=rt(r,i),d=Ht(i)?e?{attribute:!1}:{attribute:u,inverted:!0}:{attribute:u},v=o?o===!0?{disabled:!0}:{disabled:!0,disabledReason:o}:{};return[r,{...n,...this.#d(i),...d,...v}]});return Object.fromEntries(t)}defineProperties(e=this.host){for(const t of Object.keys(this.declarations))Object.defineProperty(e,t,{get:()=>this.get(t),set:r=>void this.set(t,r),configurable:!0,enumerable:!0})}getSnapshot(){return this.#r}onConnect(){this.#C();const e=new MutationObserver(()=>this.#v());e.observe(this.host,{attributes:!0}),this.cleanup(()=>e.disconnect()),this.cleanup(au(this.host,()=>this.#v())),this.cleanup(this.#t.follow(()=>this.#v())),this.listen(this.root,"input",t=>this.#w(t,!1)),this.listen(this.root,"change",t=>this.#w(t,!0)),this.listen(this.root,"focusout",t=>{this.#s&&t.target===this.#s.control&&this.#x(this.#s.control)}),this.cleanup(()=>{this.#_();for(const t of this.#n.values())t.remove();this.#n.clear(),this.#o.clear(),this.#m=!1}),this.#a=this.#c(),this.#v()}onRefresh(){this.#v()}#C(){const{host:e}=this,t=e.constructor,r=e.optionGroups??t.optionGroups??{};for(const[i,s]of Object.entries(this.declarations)){const a=Object.getOwnPropertyDescriptor(e,i);a&&"value"in a&&ie(t,`setting-shadowed:${i}`,`<${e.localName}>: a class field named "${i}" shadows the setting of that name. Remove the field; the setting provides the property.`),vh.has(s.type)&&ie(t,`setting-type:${i}`,`<${e.localName}>: the setting "${i}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),s.group!==void 0&&!Object.hasOwn(r,s.group)&&ie(t,`setting-group:${s.group}`,`<${e.localName}>: the setting "${i}" names the group "${s.group}", which is not declared in static optionGroups.`)}}#c(){const e=Object.entries(this.declarations);return JSON.stringify([this.language,e.map(([t])=>this.disabledOf(t)),e.map(([,t])=>this.#d(t))])}#v(){const e=Object.keys(this.declarations),t=Object.fromEntries(e.map(u=>[u,this.get(u)])),r=Object.fromEntries(e.map(u=>[u,this.disabledOf(u)]).filter(([,u])=>u)),i=this.#r,s=!e.every(u=>u in i.values&&st(t[u],i.values[u]))||JSON.stringify(r)!==JSON.stringify(i.disabled);s&&(this.#r={values:t,disabled:r});const a=this.#c();a!==this.#a&&(this.#a=a,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:n}=this;for(const u of n.querySelectorAll("[data-ww-setting-label]"))this.#b(u);const o=[...n.querySelectorAll("[data-ww-setting]")].filter(Jt);for(const u of o)this.#p(u,!1);this.#h(o),s&&this.notify()}#h(e){this.#m||!e.some(t=>t.closest("[data-ww-can]"))||(this.#m=!0,!Ut(this.host)&&ie(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#l(e,t,r){const i=this.#i.get(e)?.get(t),s=e.getAttribute(t);if(s!==null&&s!==i)return;if(r===null){s!==null&&e.removeAttribute(t),this.#i.get(e)?.delete(t);return}xe(e,t,r),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set(t,r)}#b(e){const[t,r]=e.dataset.wwSettingLabel.split("=",2);if(!this.declarations[t])return;const i=this.#i.get(e)?.get("text");if(e.childNodes.length&&e.textContent!==i)return;const s=this.labelOf(t,r);e.textContent!==s&&(e.textContent=s),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("text",s)}#p(e,t){const r=e.dataset.wwSetting,i=this.declarations[r];if(!i){ie(this.host.constructor,`setting-unknown:${r}`,`<${this.host.localName}>: data-ww-setting="${r}" names no declared setting.`);return}const s=H(i);this.#E(e,i,s),e instanceof HTMLSelectElement&&this.#y(e,i),e.type==="color"&&this.#g(e,r,i),!t&&ch.test(e.type)&&this.root.activeElement===e||(gu(e,i,this.get(r)),e.setCustomValidity(""));const n=this.disabledOf(r);e.disabled!==!!n&&(e.disabled=!!n);const o=n&&n!==!0?nt(n,this.language)??null:null;this.#l(e,"aria-description",o),this.#l(e,"title",o);const u=fh(e)?null:hh(e,s)?this.labelOf(r,e.value):this.labelOf(r);this.#l(e,"aria-label",u)}#E(e,t,r){if(r==="number"&&(e.type==="number"||e.type==="range")){const{steps:i}=t,s=Xt(e,t),a=s?{min:0,max:i.length-1,step:1}:{min:t.min,max:t.max,step:t.step};for(const[u,d]of Object.entries(a))d!==void 0&&xe(e,u,String(d));if(a.step===void 0&&this.#l(e,"step","any"),e.type!=="range")return;const n=this.get(e.dataset.wwSetting),o=typeof n!="number"?null:t.control==="duration"?fu(n):t.unit?`${n} ${t.unit}`:s?String(n):null;this.#l(e,"aria-valuetext",o)}else if(r==="string"&&vu.test(e.type)){const{pattern:i,minlength:s,maxlength:a}=t;i!==void 0&&e.localName==="input"&&xe(e,"pattern",i),s!==void 0&&xe(e,"minlength",String(s)),a!==void 0&&xe(e,"maxlength",String(a))}}#y(e,t){if([...e.children].some(l=>!l.hasAttribute("data-ww-choice")))return;const{language:r}=this,i=l=>nt(l.label,r)??l.value??"",s=t.unit?` ${t.unit}`:"",a=H(t)==="number"?(t.steps??[]).map(l=>({value:String(l),label:`${l}${s}`})):this.#f(t.options??[]),n=l=>l.children?l.children.flatMap(n):l.value===void 0?[]:[l],o=JSON.stringify([r,a]);if(this.#i.get(e)?.get("choices")===o&&e.options.length===a.flatMap(n).length)return;const u=e.ownerDocument,d=l=>{const h=u.createElement("option");return h.setAttribute("data-ww-choice",""),h.value=l.value,h.textContent=i(l),h};e.replaceChildren(...a.flatMap(l=>{if(!l.children)return l.value===void 0?[]:[d(l)];const h=u.createElement("optgroup");return h.setAttribute("data-ww-choice",""),h.label=i(l),h.append(...n(l).map(d)),[h]})),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("choices",o)}#g(e,t,r){const i=r.swatches??[],s=`ww-swatches-${t}`,a=e.getAttribute("list");if(a!==null&&a!==this.#i.get(e)?.get("list"))return;let n=this.#n.get(t);if(!i.length){n?.remove(),this.#n.delete(t),this.#l(e,"list",null);return}n||(n=e.ownerDocument.createElement("datalist"),n.id=s,n.setAttribute("data-ww-swatches",""),this.#n.set(t,n)),[...n.options].map(o=>o.value).join()!==i.join()&&n.replaceChildren(...i.map(o=>{const u=e.ownerDocument.createElement("option");return u.value=o,u})),n.parentNode!==this.root&&this.root.append(n),this.#l(e,"list",s)}#w(e,t){const r=e.target.closest?.("[data-ww-setting]");if(!Jt(r))return;const i=r.dataset.wwSetting,s=this.declarations[i];if(!s)return;const a=r.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(i)||a&&!rh(this.host,a)){this.#s?.control===r&&this.#_(),gu(r,s,this.get(i));return}const n=ph(r,s,this.get(i),t);if(n){this.#A(r);const o=this.set(i,n.value);r.setCustomValidity(o?"":this.#t.current.invalid)}else H(s)==="number"&&r.value.trim()!==""&&Zt(r,s)&&r.setCustomValidity(this.#t.current.invalidDuration);t&&this.#x(r)}#A(e){if(this.#s&&this.#s.control!==e&&this.#_(),!this.#s){let t;uu(this.host,()=>new Promise(r=>t=r)),this.#s={control:e,close:t,timer:void 0}}clearTimeout(this.#s.timer),this.#s.timer=setTimeout(()=>this.#_(),this.#e.entryTimeout??5e3)}#x(e){this.#_();const t=e.dataset.wwSetting;for(const r of this.root.querySelectorAll("[data-ww-setting]"))Jt(r)&&r.dataset.wwSetting===t&&this.#p(r,!0)}#_(){const e=this.#s;if(!e)return;this.#s=null,clearTimeout(e.timer);const t=this.connected?this.#e.rendered?.():void 0;t?t.then(e.close,e.close):e.close()}},Qt=new WeakMap,mu=new WeakSet;function mh(e,t,r){const i={attribute:rt(t,r),reflect:!0,noAccessor:!0,converter:{fromAttribute:s=>hu(r,s),toAttribute:s=>pu(r,s)}};e.createProperty(t,i),Object.defineProperty(e.prototype,t,{get(){const s=Qt.get(this);return s&&t in s?s[t]:se(r)},set(s){const a=this[t],n=at(r,s,a);if(st(n,a))return;const o=Qt.get(this)??Qt.set(this,{}).get(this);o[t]=n,this.requestUpdate(t,a)},configurable:!0,enumerable:!0})}function bh(e,t,r={}){class i extends e{static settings=t;static finalize(){if(!mu.has(this)){mu.add(this);const a=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[n,o]of Object.entries(a??{}))mh(this,n,o)}e.finalize.call(this)}settingsCore=new gh(this,{...r,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...a){super(...a);const n=this.constructor;for(const u of Object.keys(n.settings??{}))this.requestUpdate(u,void 0,{...n.getPropertyOptions(u),reflect:!1});const o=this.settingsCore;this.addController({hostConnected:()=>o.connect(),hostDisconnected:()=>o.disconnect(),hostUpdated:()=>o.refresh()})}get options(){return{...Ke(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return i}var wh=R`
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
`,Yt=new Set,ve=new Map,G,er="ltr",tr="en",bu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(bu){const e=new MutationObserver(yu);er=document.documentElement.dir||"ltr",tr=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function wu(...e){e.map(t=>{const r=t.$code.toLowerCase();ve.has(r)?ve.set(r,Object.assign(Object.assign({},ve.get(r)),t)):ve.set(r,t),G||(G=t)}),yu()}function yu(){bu&&(er=document.documentElement.dir||"ltr",tr=document.documentElement.lang||navigator.language),[...Yt.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var yh=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Yt.add(this.host)}hostDisconnected(){Yt.delete(this.host)}dir(){return`${this.host.dir||er}`.toLowerCase()}lang(){const e=`${this.host.lang||tr}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return G?G.$code.toLowerCase():"en"}}getTranslationData(e){var t,r;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const s=i.language.toLowerCase(),a=(r=(t=i.region)===null||t===void 0?void 0:t.toLowerCase())!==null&&r!==void 0?r:"",n=ve.get(`${s}-${a}`),o=ve.get(s);return{locale:i,language:s,region:a,primary:n,secondary:o}}exists(e,t){var r;const{primary:i,secondary:s}=this.getTranslationData((r=t.lang)!==null&&r!==void 0?r:this.lang());return t=Object.assign({includeFallback:!1},t),!!(i&&i[e]||s&&s[e]||t.includeFallback&&G&&G[e])}term(e,...t){const{primary:r,secondary:i}=this.getTranslationData(this.lang());let s;if(r&&r[e])s=r[e];else if(i&&i[e])s=i[e];else if(G&&G[e])s=G[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof s=="function"?s(...t):s}date(e,t){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),t).format(e)}number(e,t){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),t).format(e)}relativeTime(e,t,r){return new Intl.RelativeTimeFormat(this.lang(),r).format(e,t)}},_u={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:e=>`Slide ${e}`,toggleColorFormat:"Toggle color format"};wu(_u);var _h=_u,Cu=class extends yh{};wu(_h);var ot=R`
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
`,Eu=Object.defineProperty,Ch=Object.defineProperties,Eh=Object.getOwnPropertyDescriptor,Ah=Object.getOwnPropertyDescriptors,Au=Object.getOwnPropertySymbols,xh=Object.prototype.hasOwnProperty,$h=Object.prototype.propertyIsEnumerable,xu=e=>{throw TypeError(e)},$u=(e,t,r)=>t in e?Eu(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,$e=(e,t)=>{for(var r in t||(t={}))xh.call(t,r)&&$u(e,r,t[r]);if(Au)for(var r of Au(t))$h.call(t,r)&&$u(e,r,t[r]);return e},ku=(e,t)=>Ch(e,Ah(t)),w=(e,t,r,i)=>{for(var s=i>1?void 0:i?Eh(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(s=(i?n(t,r,s):n(s))||s);return i&&s&&Eu(t,r,s),s},Du=(e,t,r)=>t.has(e)||xu("Cannot "+r),kh=(e,t,r)=>(Du(e,t,"read from private field"),r?r.call(e):t.get(e)),Dh=(e,t,r)=>t.has(e)?xu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),Bh=(e,t,r,i)=>(Du(e,t,"write to private field"),i?i.call(e,r):t.set(e,r),r),Sh=e=>(t,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},jh={attribute:!0,type:String,converter:Te,reflect:!1,hasChanged:gt},Ph=(e=jh,t,r)=>{const{kind:i,metadata:s}=r;let a=globalThis.litPropertyMetadata.get(s);if(a===void 0&&globalThis.litPropertyMetadata.set(s,a=new Map),i==="setter"&&((e=Object.create(e)).wrapped=!0),a.set(r.name,e),i==="accessor"){const{name:n}=r;return{set(o){const u=t.get.call(this);t.set.call(this,o),this.requestUpdate(n,u,e,!0,o)},init(o){return o!==void 0&&this.C(n,void 0,e,o),o}}}if(i==="setter"){const{name:n}=r;return function(o){const u=this[n];t.call(this,o),this.requestUpdate(n,u,e,!0,o)}}throw Error("Unsupported decorator location: "+i)};function C(e){return(t,r)=>typeof r=="object"?Ph(e,t,r):((i,s,a)=>{const n=s.hasOwnProperty(a);return s.constructor.createProperty(a,i),n?Object.getOwnPropertyDescriptor(s,a):void 0})(e,t,r)}function L(e){return C({...e,state:!0,attribute:!1})}var Bu=(e,t,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,r),r);function rr(e,t){return(r,i,s)=>{const a=n=>n.renderRoot?.querySelector(e)??null;if(t){const{get:n,set:o}=typeof i=="object"?r:s??(()=>{const u=Symbol();return{get(){return this[u]},set(d){this[u]=d}}})();return Bu(r,i,{get(){let u=n.call(this);return u===void 0&&(u=a(this),(u!==null||this.hasUpdated)&&o.call(this,u)),u}})}return Bu(r,i,{get(){return a(this)}})}}var ut,Z=class extends te{constructor(){super(),Dh(this,ut,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){const r=new CustomEvent(e,$e({bubbles:!0,cancelable:!1,composed:!0,detail:{}},t));return this.dispatchEvent(r),r}static define(e,t=this,r={}){const i=customElements.get(e);if(!i){try{customElements.define(e,t,r)}catch{customElements.define(e,class extends t{},r)}return}let s=" (unknown version)",a=s;"version"in t&&t.version&&(s=" v"+t.version),"version"in i&&i.version&&(a=" v"+i.version),!(s&&a&&s===a)&&console.warn(`Attempted to register <${e}>${s}, but <${e}>${a} has already been registered.`)}attributeChangedCallback(e,t,r){kh(this,ut)||(this.constructor.elementProperties.forEach((i,s)=>{i.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),Bh(this,ut,!0)),super.attributeChangedCallback(e,t,r)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,r)=>{e.has(r)&&this[r]==null&&(this[r]=t)})}};ut=new WeakMap,Z.version="2.20.1",Z.dependencies={},w([C()],Z.prototype,"dir",2),w([C()],Z.prototype,"lang",2);var ir=class extends Z{constructor(){super(...arguments),this.localize=new Cu(this)}render(){return m`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};ir.styles=[ot,wh];var ke=new WeakMap,De=new WeakMap,Be=new WeakMap,sr=new WeakSet,lt=new WeakMap,Oh=class{constructor(e,t){this.handleFormData=r=>{const i=this.options.disabled(this.host),s=this.options.name(this.host),a=this.options.value(this.host),n=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!i&&!n&&typeof s=="string"&&s.length>0&&typeof a<"u"&&(Array.isArray(a)?a.forEach(o=>{r.formData.append(s,o.toString())}):r.formData.append(s,a.toString()))},this.handleFormSubmit=r=>{var i;const s=this.options.disabled(this.host),a=this.options.reportValidity;this.form&&!this.form.noValidate&&((i=ke.get(this.form))==null||i.forEach(n=>{this.setUserInteracted(n,!0)})),this.form&&!this.form.noValidate&&!s&&!a(this.host)&&(r.preventDefault(),r.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),lt.set(this.host,[])},this.handleInteraction=r=>{const i=lt.get(this.host);i.includes(r.type)||i.push(r.type),i.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const r=this.form.querySelectorAll("*");for(const i of r)if(typeof i.checkValidity=="function"&&!i.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const r=this.form.querySelectorAll("*");for(const i of r)if(typeof i.reportValidity=="function"&&!i.reportValidity())return!1}return!0},(this.host=e).addController(this),this.options=$e({form:r=>{const i=r.form;if(i){const a=r.getRootNode().querySelector(`#${i}`);if(a)return a}return r.closest("form")},name:r=>r.name,value:r=>r.value,defaultValue:r=>r.defaultValue,disabled:r=>{var i;return(i=r.disabled)!=null?i:!1},reportValidity:r=>typeof r.reportValidity=="function"?r.reportValidity():!0,checkValidity:r=>typeof r.checkValidity=="function"?r.checkValidity():!0,setValue:(r,i)=>r.value=i,assumeInteractionOn:["sl-input"]},t)}hostConnected(){const e=this.options.form(this.host);e&&this.attachForm(e),lt.set(this.host,[]),this.options.assumeInteractionOn.forEach(t=>{this.host.addEventListener(t,this.handleInteraction)})}hostDisconnected(){this.detachForm(),lt.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){const e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,ke.has(this.form)?ke.get(this.form).add(this.host):ke.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),De.has(this.form)||(De.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Be.has(this.form)||(Be.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const e=ke.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),De.has(this.form)&&(this.form.reportValidity=De.get(this.form),De.delete(this.form)),Be.has(this.form)&&(this.form.checkValidity=Be.get(this.form),Be.delete(this.form)),this.form=void 0))}setUserInteracted(e,t){t?sr.add(e):sr.delete(e),e.requestUpdate()}doAction(e,t){if(this.form){const r=document.createElement("button");r.type=e,r.style.position="absolute",r.style.width="0",r.style.height="0",r.style.clipPath="inset(50%)",r.style.overflow="hidden",r.style.whiteSpace="nowrap",t&&(r.name=t.name,r.value=t.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(i=>{t.hasAttribute(i)&&r.setAttribute(i,t.getAttribute(i))})),this.form.append(r),r.click(),r.remove()}}getForm(){var e;return(e=this.form)!=null?e:null}reset(e){this.doAction("reset",e)}submit(e){this.doAction("submit",e)}setValidity(e){const t=this.host,r=!!sr.has(t),i=!!t.required;t.toggleAttribute("data-required",i),t.toggleAttribute("data-optional",!i),t.toggleAttribute("data-invalid",!e),t.toggleAttribute("data-valid",e),t.toggleAttribute("data-user-invalid",!e&&r),t.toggleAttribute("data-user-valid",e&&r)}updateValidity(){const e=this.host;this.setValidity(e.validity.valid)}emitInvalidEvent(e){const t=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});e||t.preventDefault(),this.host.dispatchEvent(t)||e?.preventDefault()}},ar=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),fp=Object.freeze(ku($e({},ar),{valid:!1,valueMissing:!0})),vp=Object.freeze(ku($e({},ar),{valid:!1,customError:!0})),Fh=R`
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
`,Nh=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=r=>{const i=r.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===e.ELEMENT_NODE){const t=e;if(t.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},nr="";function Su(e){nr=e}function Th(e=""){if(!nr){const t=[...document.getElementsByTagName("script")],r=t.find(i=>i.hasAttribute("data-shoelace"));if(r)Su(r.getAttribute("data-shoelace"));else{const i=t.find(a=>/shoelace(\.min)?\.js($|\?)/.test(a.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(a.src));let s="";i&&(s=i.getAttribute("src")),Su(s.split("/").slice(0,-1).join("/"))}}return nr.replace(/\/$/,"")+(e?`/${e.replace(/^\//,"")}`:"")}var Mh={name:"default",resolver:e=>Th(`assets/icons/${e}.svg`)},zh=Mh,ju={caret:`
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
  `},Lh={name:"system",resolver:e=>e in ju?`data:image/svg+xml,${encodeURIComponent(ju[e])}`:""},Wh=Lh,Rh=[zh,Wh],or=[];function Ih(e){or.push(e)}function Uh(e){or=or.filter(t=>t!==e)}function Pu(e){return Rh.find(t=>t.name===e)}var Vh=R`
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
`;function ur(e,t){const r=$e({waitUntilFirstUpdate:!1},t);return(i,s)=>{const{update:a}=i,n=Array.isArray(e)?e:[e];i.update=function(o){n.forEach(u=>{const d=u;if(o.has(d)){const v=o.get(d),l=this[d];v!==l&&(!r.waitUntilFirstUpdate||this.hasUpdated)&&this[s](v,l)}}),a.call(this,o)}}}var Se=Symbol(),dt=Symbol(),lr,dr=new Map,I=class extends Z{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(e,t){var r;let i;if(t?.spriteSheet)return this.svg=m`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(i=await fetch(e,{mode:"cors"}),!i.ok)return i.status===410?Se:dt}catch{return dt}try{const s=document.createElement("div");s.innerHTML=await i.text();const a=s.firstElementChild;if(((r=a?.tagName)==null?void 0:r.toLowerCase())!=="svg")return Se;lr||(lr=new DOMParser);const o=lr.parseFromString(a.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):Se}catch{return Se}}connectedCallback(){super.connectedCallback(),Ih(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Uh(this)}getIconSource(){const e=Pu(this.library);return this.name&&e?{url:e.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var e;const{url:t,fromLibrary:r}=this.getIconSource(),i=r?Pu(this.library):void 0;if(!t){this.svg=null;return}let s=dr.get(t);if(s||(s=this.resolveIcon(t,i),dr.set(t,s)),!this.initialRender)return;const a=await s;if(a===dt&&dr.delete(t),t===this.getIconSource().url){if(Hc(a)){if(this.svg=a,i){await this.updateComplete;const n=this.shadowRoot.querySelector("[part='svg']");typeof i.mutator=="function"&&n&&i.mutator(n)}return}switch(a){case dt:case Se:this.svg=null,this.emit("sl-error");break;default:this.svg=a.cloneNode(!0),(e=i?.mutator)==null||e.call(i,this.svg),this.emit("sl-load")}}}render(){return this.svg}};I.styles=[ot,Vh],w([L()],I.prototype,"svg",2),w([C({reflect:!0})],I.prototype,"name",2),w([C()],I.prototype,"src",2),w([C()],I.prototype,"label",2),w([C({reflect:!0})],I.prototype,"library",2),w([ur("label")],I.prototype,"handleLabelChange",1),w([ur(["name","src","library"])],I.prototype,"setIcon",1);var qh=Ue(class extends Ve{constructor(e){if(super(e),e.type!==q.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in t)t[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(t)}const r=e.element.classList;for(const i of this.st)i in t||(r.remove(i),this.st.delete(i));for(const i in t){const s=!!t[i];s===this.st.has(i)||this.nt?.has(i)||(s?(r.add(i),this.st.add(i)):(r.remove(i),this.st.delete(i)))}return M}}),Ou=Symbol.for(""),Hh=e=>{if(e?.r===Ou)return e?._$litStatic$},Fu=(e,...t)=>({_$litStatic$:t.reduce((r,i,s)=>r+(a=>{if(a._$litStatic$!==void 0)return a._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${a}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+e[s+1],e[0]),r:Ou}),Nu=new Map,cr=e=>(t,...r)=>{const i=r.length;let s,a;const n=[],o=[];let u,d=0,v=!1;for(;d<i;){for(u=t[d];d<i&&(a=r[d],(s=Hh(a))!==void 0);)u+=s+t[++d],v=!0;d!==i&&o.push(a),n.push(u),d++}if(d===i&&n.push(t[i]),v){const l=n.join("$$lit$$");(t=Nu.get(l))===void 0&&(n.raw=n,Nu.set(l,t=n)),r=o}return e(t,...r)},hr=cr(m),gp=cr(Un),mp=cr(wc),K=e=>e??b,A=class extends Z{constructor(){super(...arguments),this.formControlController=new Oh(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new Nh(this,"[default]","prefix","suffix"),this.localize=new Cu(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:ar}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){const e=this.isLink(),t=e?Fu`a`:Fu`button`;return hr`
      <${t}
        part="base"
        class=${qh({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${K(e?void 0:this.disabled)}
        type=${K(e?void 0:this.type)}
        title=${this.title}
        name=${K(e?void 0:this.name)}
        value=${K(e?void 0:this.value)}
        href=${K(e&&!this.disabled?this.href:void 0)}
        target=${K(e?this.target:void 0)}
        download=${K(e?this.download:void 0)}
        rel=${K(e?this.rel:void 0)}
        role=${K(e?void 0:"button")}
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
      </${t}>
    `}};A.styles=[ot,Fh],A.dependencies={"sl-icon":I,"sl-spinner":ir},w([rr(".button")],A.prototype,"button",2),w([L()],A.prototype,"hasFocus",2),w([L()],A.prototype,"invalid",2),w([C()],A.prototype,"title",2),w([C({reflect:!0})],A.prototype,"variant",2),w([C({reflect:!0})],A.prototype,"size",2),w([C({type:Boolean,reflect:!0})],A.prototype,"caret",2),w([C({type:Boolean,reflect:!0})],A.prototype,"disabled",2),w([C({type:Boolean,reflect:!0})],A.prototype,"loading",2),w([C({type:Boolean,reflect:!0})],A.prototype,"outline",2),w([C({type:Boolean,reflect:!0})],A.prototype,"pill",2),w([C({type:Boolean,reflect:!0})],A.prototype,"circle",2),w([C()],A.prototype,"type",2),w([C()],A.prototype,"name",2),w([C()],A.prototype,"value",2),w([C()],A.prototype,"href",2),w([C()],A.prototype,"target",2),w([C()],A.prototype,"rel",2),w([C()],A.prototype,"download",2),w([C()],A.prototype,"form",2),w([C({attribute:"formaction"})],A.prototype,"formAction",2),w([C({attribute:"formenctype"})],A.prototype,"formEnctype",2),w([C({attribute:"formmethod"})],A.prototype,"formMethod",2),w([C({attribute:"formnovalidate",type:Boolean})],A.prototype,"formNoValidate",2),w([C({attribute:"formtarget"})],A.prototype,"formTarget",2),w([ur("disabled",{waitUntilFirstUpdate:!0})],A.prototype,"handleDisabledChange",1);var Gh=R`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,je=class extends Z{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(e){const t=Pe(e.target);t?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(e){const t=Pe(e.target);t?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(e){const t=Pe(e.target);t?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(e){const t=Pe(e.target);t?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const e=[...this.defaultSlot.assignedElements({flatten:!0})];e.forEach(t=>{const r=e.indexOf(t),i=Pe(t);i&&(i.toggleAttribute("data-sl-button-group__button",!0),i.toggleAttribute("data-sl-button-group__button--first",r===0),i.toggleAttribute("data-sl-button-group__button--inner",r>0&&r<e.length-1),i.toggleAttribute("data-sl-button-group__button--last",r===e.length-1),i.toggleAttribute("data-sl-button-group__button--radio",i.tagName.toLowerCase()==="sl-radio-button"))})}render(){return m`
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
    `}};je.styles=[ot,Gh],w([rr("slot")],je.prototype,"defaultSlot",2),w([L()],je.prototype,"disableRole",2),w([C()],je.prototype,"label",2);function Pe(e){var t;const r="sl-button, sl-radio-button";return(t=e.closest(r))!=null?t:e.querySelector(r)}var W=class extends Error{constructor(e){super(e),this.code=e}},pr=/\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[a-z][a-z0-9]*|[+*/^%()-])/iy,Tu={sqrt:Math.sqrt,abs:Math.abs,inv:e=>zu(1,e),sin:(e,t)=>vr(Math.sin,e,t),cos:(e,t)=>vr(Math.cos,e,t),tan:(e,t)=>{const r=Mu(e,t);if(Math.abs(Math.cos(r))<1e-15)throw new W("domain");return vr(Math.tan,e,t)},log:Math.log10,ln:Math.log,exp:Math.exp,pow10:e=>10**e},fr=256;function Mu(e,t){return t==="deg"?e%360*(Math.PI/180):e}function vr(e,t,r){const i=e(Mu(t,r));return r==="deg"&&t%90===0?Math.round(i):i}function ae(e){if(Number.isNaN(e))throw new W("domain");if(!Number.isFinite(e))throw new W("range");return e}function zu(e,t){if(t===0)throw new W("division");return e/t}function Kh(e){if(e.length>fr)throw new W("range");const t=[],r=e.trim();for(pr.lastIndex=0;pr.lastIndex<r.length;){const i=pr.exec(r);if(!i)throw new W("syntax");t.push(i[1].toLowerCase())}return t}var Jh=class{constructor(e,t){this.tokens=e,this.unit=t}index=0;parse(){const e=this.sum();if(this.index!==this.tokens.length)throw new W("syntax");return e}consume(e){return this.tokens[this.index]!==e?!1:(this.index+=1,!0)}sum(){let e=this.product();for(;;)if(this.consume("+"))e=ae(e+this.product());else if(this.consume("-"))e=ae(e-this.product());else return e}product(){let e=this.unary();for(;;)if(this.consume("*"))e=ae(e*this.unary());else if(this.consume("/"))e=ae(zu(e,this.unary()));else return e}unary(){if(this.consume("+"))return this.unary();if(this.consume("-"))return-this.unary();const e=this.percent();return this.consume("^")?ae(e**this.unary()):e}percent(){let e=this.atom();for(;this.consume("%");)e/=100;return e}group(){const e=this.sum();if(!this.consume(")"))throw new W("syntax");return e}atom(){if(this.consume("("))return this.group();const e=this.tokens[this.index++];if(e==="pi")return Math.PI;if(e==="e")return Math.E;if(e&&/^[.\d]/.test(e))return ae(Number(e));if(e&&Object.hasOwn(Tu,e)&&this.consume("(")){const t=Tu[e],r=this.group();if((e==="ln"||e==="log")&&r<=0)throw new W("domain");return ae(t(r,this.unit))}throw new W("syntax")}};function Zh(e,t="deg"){return new Jh(Kh(e),t).parse()}function Lu(e){const t=Number(e.toPrecision(15));return(Number.isFinite(t)?t:e).toString()}var ct={expression:""},ne=/(?:[\d.%)]|pi|e)$/,Wu=/(?:[)%]|pi|e)$/,Ru=/^[+*/^-]$/,Xh=/(?:\d+(?:\.\d*)?|\.\d+)$/;function Iu(e){return(e.match(/\(/g)?.length??0)-(e.match(/\)/g)?.length??0)}function gr(e){return e+")".repeat(Math.max(0,Iu(e)))}function mr(e,t){if(!e)return ct;const r=gr(e);try{return{expression:r,result:Zh(r,t)}}catch(i){if(i instanceof W)return{expression:e,error:i.code};throw i}}function Qh(e,t){if(ne.test(e)||t==="-"&&e!=="-"&&!/[+*/^-]-$/.test(e))return e+t;const r=e.replace(/[+*/^-]+$/,"");return ne.test(r)?r+t:e}function Yh(e,t){if(t===")")return Iu(e)>0&&ne.test(e)?e+t:e;if(t==="."){if(Wu.test(e))return e+"*0.";const s=e.match(Xh)?.[0];return s?.includes(".")?e:e+(s?".":"0.")}const i=(t==="pi"||t==="e"||t==="("?ne:Wu).test(e)?"*":"";return e+i+t}function Uu(e,t,r){const{expression:i}=e,s=e.result?.toString();if(t==="clear")return ct;if(t==="backspace")return{expression:i.replace(/(?:[a-z][a-z0-9]*\(|pi|.)$/,"")};if(t==="=")return s===void 0?mr(i,r):e;if(t==="square"){const d=s??i;return ne.test(d)?mr(`(${gr(d)})^2`,r):e}if(t.endsWith("(")&&t!=="("){const d=t.slice(0,-1);return s!==void 0||ne.test(i)?mr(`${d}(${gr(s??i)})`,r):i.length+t.length<=fr?{expression:i+t}:e}const a=Ru.test(t)||t==="%",n=s===void 0?i:a?s:"",o=t==="^"&&s?.startsWith("-")?`(${n})`:n,u=Ru.test(t)?Qh(o,t):t==="%"?ne.test(o)?o+t:o:Yh(o,t);return u.length<=fr?{expression:u}:e}var ep=R`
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
`,ht={length:[["mm",.001],["cm",.01],["m",1],["km",1e3],["in",.0254],["ft",.3048],["mi",1609.344],["pm",1e-12],["\xC5",1e-10]],area:[["mm\xB2",1e-6],["cm\xB2",1e-4],["m\xB2",1],["ha",1e4],["km\xB2",1e6]],volume:[["\xB5L",1e-6],["mL",.001],["L",1],["cm\xB3",.001],["m\xB3",1e3]],mass:[["mg",1e-6],["g",.001],["kg",1],["t",1e3],["lb",.45359237]],time:[["ms",.001],["s",1],["min",60],["h",3600],["d",86400]],temperature:[["\xB0C",1,-273.15],["K",1],["\xB0F",5/9,-459.67]]},tp=Object.keys(ht);function Vu(e){return ht[e].map(([t])=>t)}function rp(e,t,r,i){const s=e.trim().replace(",",".");if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s))return;const a=ht[t].find(([c])=>c===r),n=ht[t].find(([c])=>c===i);if(!a||!n)return;const o=Number(s),[,u,d=0]=a,[,v,l=0]=n,h=r===i?o:(o-d)*u/v+l;return Number.isFinite(h)?h:void 0}var ip=R`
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
`,sp=[{value:"basic",label:{_:"Basic",de:"Grundrechenarten","de-DE":"Grundrechenarten"}},{value:"extended",label:{_:"Extended",de:"Erweitert","de-DE":"Erweitert"}},{value:"scientific",label:{_:"Scientific",de:"Wissenschaftlich","de-DE":"Wissenschaftlich"}}],qu={de:{calculator:"Taschenrechner",clear:"Alles l\xF6schen",backspace:"Letztes Zeichen l\xF6schen",equals:"Berechnen",percent:"Prozent",divide:"Geteilt",multiply:"Mal",minus:"Minus",plus:"Plus",decimal:"Dezimalkomma",open:"Klammer auf",close:"Klammer zu",square:"Quadrieren",root:"Quadratwurzel",power:"Potenz",reciprocal:"Kehrwert",absolute:"Betrag",ten:"Zehnerpotenz",degrees:"Grad. Zum Bogenma\xDF wechseln",radians:"Bogenma\xDF. Zu Grad wechseln",syntax:"Eingabe pr\xFCfen",division:"Division durch null",domain:"Nicht definiert",range:"Zahl au\xDFerhalb des Wertebereichs"},en:{calculator:"Calculator",clear:"Clear all",backspace:"Delete last character",equals:"Calculate",percent:"Percent",divide:"Divide",multiply:"Multiply",minus:"Minus",plus:"Plus",decimal:"Decimal point",open:"Open parenthesis",close:"Close parenthesis",square:"Square",root:"Square root",power:"Power",reciprocal:"Reciprocal",absolute:"Absolute value",ten:"Power of ten",degrees:"Degrees. Switch to radians",radians:"Radians. Switch to degrees",syntax:"Check the expression",division:"Division by zero",domain:"Undefined",range:"Number outside the supported range"}},ap=[{key:"clear",face:"AC",label:"clear",tone:"utility"},{key:"backspace",face:"\u232B",label:"backspace",tone:"utility"},{key:"%",label:"percent",tone:"utility"},{key:"/",face:"\xF7",label:"divide",tone:"operator"},{key:"7"},{key:"8"},{key:"9"},{key:"*",face:"\xD7",label:"multiply",tone:"operator"},{key:"4"},{key:"5"},{key:"6"},{key:"-",face:"\u2212",label:"minus",tone:"operator"},{key:"1"},{key:"2"},{key:"3"},{key:"+",label:"plus",tone:"operator"},{key:"0"},{key:".",label:"decimal"},{key:"=",label:"equals",tone:"equals"}],np=[{key:"(",label:"open"},{key:")",label:"close"},{key:"square",face:"x\xB2",label:"square"},{key:"sqrt(",face:"\u221A",label:"root"},{key:"pi",face:"\u03C0"},{key:"^",face:"x\u02B8",label:"power"},{key:"inv(",face:"1/x",label:"reciprocal"},{key:"abs(",face:"|x|",label:"absolute"}],op=[{key:"sin(",face:"sin"},{key:"cos(",face:"cos"},{key:"tan(",face:"tan"},{key:"e"},{key:"log(",face:"log"},{key:"ln(",face:"ln"},{key:"exp(",face:"e\u02E3"},{key:"pow10(",face:"10\u02E3",label:"ten"}],up={Enter:"=",Escape:"clear",Delete:"clear",Backspace:"backspace",",":".","\u2212":"-","\xD7":"*","\xF7":"/",\u03C0:"pi"},lp={pi:"\u03C0",sqrt:"\u221A",pow10:"10^",inv:"1\xF7","*":"\xD7","/":"\xF7","-":"\u2212"},Hu,Gu,Ku,Ju,Zu,Xu,Qu,Yu,br,el,x,wr,yr,_r,Cr,Er,Ar,xr,$r;el=[Sh("webwriter-applet-calculator")];var N=class extends(br=bh(tu,{level:{type:"select",default:"basic",label:{_:"Calculator level",de:"Schwierigkeitsstufe","de-DE":"Schwierigkeitsstufe"},options:[...sp]}}),Yu=[L()],Qu=[L()],Xu=[L()],Zu=[L()],Ju=[L()],Ku=[L()],Gu=[L()],Hu=[rr(".calculator")],br){constructor(){super(...arguments),J(this,wr,j(x,8,this,ct)),j(x,11,this),J(this,yr,j(x,12,this,"deg")),j(x,15,this),J(this,_r,j(x,16,this,"calculate")),j(x,19,this),J(this,Cr,j(x,20,this,"length")),j(x,23,this),J(this,Er,j(x,24,this,"cm")),j(x,27,this),J(this,Ar,j(x,28,this,"m")),j(x,31,this),J(this,xr,j(x,32,this,"")),j(x,35,this),J(this,$r,j(x,36,this,null)),j(x,39,this)}get german(){return this.lang.toLowerCase().startsWith("de")}get labels(){return this.german?qu.de:qu.en}get keys(){const e=this.level;return[...e==="basic"?[]:np,...e==="scientific"?op:[],...ap]}willUpdate(e){super.willUpdate(e),e.has("level")&&(this.calculation=ct,this.angle="deg")}updated(e){super.updated(e);for(const t of this.renderRoot.querySelectorAll(".line"))t.scrollLeft=t.scrollWidth}pretty(e){const t=e.replace(/pi|sqrt|pow10|inv|[*\/-]/g,r=>lp[r]);return this.german?t.replace(/\./g,","):t}press(e,t){this.calculation=Uu(this.calculation,e,this.angle),t&&t.detail>0&&this.surface?.focus({preventScroll:!0})}keyDown(e){if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.key==="Enter"&&e.target!==this.surface)return;const t=up[e.key]??e.key;this.keys.some(r=>r.key===t)&&(e.preventDefault(),e.stopPropagation(),this.press(t))}changeAngle(e){this.angle=this.angle==="deg"?"rad":"deg",this.calculation.result!==void 0&&(this.calculation=Uu({expression:this.calculation.expression},"=",this.angle)),e.detail>0&&this.surface?.focus({preventScroll:!0})}renderKey(e){const t=e.face??(e.key==="."&&this.german?",":e.key),r=e.label?this.labels[e.label]:t;return m`<sl-button class="key ${e.tone??(e.key.length>1?"function":"")}" data-key=${e.key}
			type="button" size="small" variant=${e.tone==="equals"?"primary":"default"} title=${r}
			@click=${i=>this.press(e.key,i)}>
			${e.label?m`<span aria-hidden="true">${t}</span><span class="sr-only">${r}</span>`:t}
		</sl-button>`}renderConverter(){const e=this.german,t=e?["L\xE4nge","Fl\xE4che","Volumen","Masse","Zeit","Temperatur"]:["Length","Area","Volume","Mass","Time","Temperature"],r=Vu(this.quantity),i=rp(this.amount,this.quantity,this.from,this.to),s=a=>r.map(n=>m`<option value=${n} ?selected=${n===a}>${n}</option>`);return m`<section class="converter" aria-label=${e?"Einheitenumrechner":"Unit converter"}>
			<label>${e?"Gr\xF6\xDFe":"Quantity"} <select .value=${this.quantity} @change=${a=>{this.quantity=a.target.value,[this.from,this.to]=Vu(this.quantity)}}>${tp.map((a,n)=>m`<option value=${a} ?selected=${a===this.quantity}>${t[n]}</option>`)}</select></label>
			<label>${e?"Wert":"Value"} <input inputmode="decimal" .value=${this.amount} @input=${a=>{this.amount=a.target.value}}></label>
			<div class="unit-pair">
				<label>${e?"Von":"From"} <select .value=${this.from} @change=${a=>this.from=a.target.value}>${s(this.from)}</select></label>
				<sl-button type="button" size="small" aria-label=${e?"Einheiten tauschen":"Swap units"}
					@click=${()=>{[this.from,this.to]=[this.to,this.from]}}>⇄</sl-button>
				<label>${e?"Nach":"To"} <select .value=${this.to} @change=${a=>this.to=a.target.value}>${s(this.to)}</select></label>
			</div>
			<output class="conversion-result" aria-live="polite">${i===void 0?"\u2014":`${this.pretty(Lu(i))} ${this.to}`}</output>
			${i===void 0?b:m`<sl-button type="button" size="small" @click=${()=>{this.calculation={expression:"",result:i},this.mode="calculate",this.updateComplete.then(()=>this.surface?.focus({preventScroll:!0}))}}>${e?"Im Rechner verwenden":"Use in calculator"}</sl-button>`}
		</section>`}render(){const e=(t,r)=>m`
			<sl-button type="button" size="small" variant=${this.mode===t?"primary":"default"}
				aria-pressed=${this.mode===t} @click=${()=>{this.mode=t}}>${r}</sl-button>`;return m`<div class="applet" contenteditable="false" data-ww-capture-selection="false">
			<sl-button-group class="mode" label=${this.german?"Modus":"Mode"}>
				${e("calculate",this.german?"Rechnen":"Calculate")}
				${e("convert",this.german?"Umrechnen":"Convert")}
			</sl-button-group>
			${this.mode==="calculate"?this.renderCalculator():this.renderConverter()}
		</div>`}renderCalculator(){const{expression:e,result:t,error:r}=this.calculation,i=r?this.pretty(e):t===void 0||!e?"":`${this.pretty(e)} =`,s=r?this.labels[r]:this.pretty(t===void 0?e||"0":Lu(t)),a=this.angle==="deg"?this.labels.degrees:this.labels.radians;return m`
			<section class="calculator" tabindex="0" aria-label=${this.labels.calculator} lang=${this.german?"de":"en"}
				data-ww-capture-selection="false" @keydown=${this.keyDown}>
				<div class="display" dir="ltr">
					<div class="display-top">
						${this.level==="scientific"?m`<sl-button class="angle" type="button" size="small" pill title=${a} @click=${this.changeAngle}>
							<span aria-hidden="true">${this.angle.toUpperCase()}</span><span class="sr-only">${a}</span>
						</sl-button>`:b}
						<span class="line tape" title=${i}>${i}</span>
					</div>
					<output class="line answer ${r?"error":""}" aria-live="polite" title=${s}>${s}</output>
				</div>
				<div class="keys" dir="ltr">${this.keys.map(n=>this.renderKey(n))}</div>
			</section>
		`}};x=ol(br),wr=new WeakMap,yr=new WeakMap,_r=new WeakMap,Cr=new WeakMap,Er=new WeakMap,Ar=new WeakMap,xr=new WeakMap,$r=new WeakMap,U(x,4,"calculation",Yu,N,wr),U(x,4,"angle",Qu,N,yr),U(x,4,"mode",Xu,N,_r),U(x,4,"quantity",Zu,N,Cr),U(x,4,"from",Ju,N,Er),U(x,4,"to",Ku,N,Ar),U(x,4,"amount",Gu,N,xr),U(x,4,"surface",Hu,N,$r),N=U(x,0,"WebwriterAppletCalculator",el,N),jr(N,"scopedElements",{"sl-button":A,"sl-button-group":je,"sl-icon":I,"sl-spinner":ir}),jr(N,"styles",[ip,ep,R`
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
	`]),j(x,1,N);export{N as WebwriterAppletCalculator};/*! Bundled license information:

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
