var Vu=Object.create,Oe=Object.defineProperty,Hu=Object.getOwnPropertyDescriptor,qu=Object.getOwnPropertyNames,Cr=(e,t)=>(t=Symbol[e])?t:Symbol.for("Symbol."+e),se=e=>{throw TypeError(e)},Er=(e,t,r)=>t in e?Oe(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,Ar=(e,t)=>Oe(e,"name",{value:t,configurable:!0}),f=(e,t)=>function(){return e&&(t=(0,e[qu(e)[0]])(e=0)),t},p=(e,t)=>{for(var r in t)Oe(e,r,{get:t[r],enumerable:!0})},Gu=e=>[,,,Vu(e?.[Cr("metadata")]??null)],xr=["class","method","getter","setter","accessor","field","value","get","set"],ge=e=>e!==void 0&&typeof e!="function"?se("Function expected"):e,Ku=(e,t,r,i,s)=>({kind:xr[e],name:t,metadata:i,addInitializer:o=>r._?se("Already initialized"):s.push(ge(o||null))}),Ju=(e,t)=>Er(t,Cr("metadata"),e[3]),B=(e,t,r,i)=>{for(var s=0,o=e[t>>1],a=o&&o.length;s<a;s++)t&1?o[s].call(r):i=o[s].call(r,i);return i},z=(e,t,r,i,s,o)=>{var a,n,u,d,g,l=t&7,c=!!(t&8),h=!!(t&16),m=l>3?e.length+1:l?c?1:2:0,y=xr[l+5],A=l>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),$=l&&(!h&&!c&&(s=s.prototype),l<5&&(l>3||!h)&&Hu(l<4?s:{get[r](){return $r(this,o)},set[r](j){return kr(this,o,j)}},r));l?h&&l<4&&Ar(o,(l>2?"set ":l>1?"get ":"")+r):Ar(s,r);for(var T=i.length-1;T>=0;T--)d=Ku(l,r,u={},e[3],_),l&&(d.static=c,d.private=h,g=d.access={has:h?j=>Zu(s,j):j=>r in j},l^3&&(g.get=h?j=>(l^1?$r:Xu)(j,s,l^4?o:$.get):j=>j[r]),l>2&&(g.set=h?(j,L)=>kr(j,s,L,l^4?o:$.set):(j,L)=>j[r]=L)),n=(0,i[T])(l?l<4?h?o:$[y]:l>4?void 0:{get:$.get,set:$.set}:s,d),u._=1,l^4||n===void 0?ge(n)&&(l>4?A.unshift(n):l?h?o=n:$[y]=n:s=n):typeof n!="object"||n===null?se("Object expected"):(ge(a=n.get)&&($.get=a),ge(a=n.set)&&($.set=a),ge(a=n.init)&&A.unshift(a));return l||Ju(e,s),$&&Oe(s,r,$),h?l^4?o:$:s},ve=(e,t,r)=>Er(e,typeof t!="symbol"?t+"":t,r),pt=(e,t,r)=>t.has(e)||se("Cannot "+r),Zu=(e,t)=>Object(t)!==t?se('Cannot use the "in" operator on this value'):e.has(t),$r=(e,t,r)=>(pt(e,t,"read from private field"),r?r.call(e):t.get(e)),I=(e,t,r)=>t.has(e)?se("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),kr=(e,t,r,i)=>(pt(e,t,"write to private field"),i?i.call(e,r):t.set(e,r),r),Xu=(e,t,r)=>(pt(e,t,"access private method"),r),Dr={};p(Dr,{default:()=>Br});var Br,Yu=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/af-NA.js"(){Br={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Sr={};p(Sr,{default:()=>jr});var jr,Qu=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/af-ZA.js"(){jr={invalid:"Hierdie waarde word nie hier toegelaat nie.",invalidDuration:"Voer 'n tydsduur in, byvoorbeeld 1:30 of 90."}}}),Pr={};p(Pr,{default:()=>Or});var Or,el=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/am.js"(){Or={invalid:"\u12ED\u1205 \u12CB\u130B \u12A5\u12DA\u1205 \u12A0\u12ED\u1348\u1240\u12F5\u121D\u1362",invalidDuration:"\u1246\u12ED\u1273 \u12EB\u1235\u1308\u1261\u1363 \u1208\u121D\u1233\u120C 1:30 \u12C8\u12ED\u121D 90\u1362"}}}),Fr={};p(Fr,{default:()=>Nr});var Nr,tl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ar.js"(){Nr={invalid:"\u0647\u0630\u0647 \u0627\u0644\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0647\u0646\u0627.",invalidDuration:"\u0623\u062F\u062E\u0644 \u0645\u062F\u0629\u060C \u0645\u062B\u0644 1:30 \u0623\u0648 90."}}}),Tr={};p(Tr,{default:()=>Mr});var Mr,rl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/az.js"(){Mr={invalid:"Bu d\u0259y\u0259r\u0259 burada icaz\u0259 verilmir.",invalidDuration:"M\xFCdd\u0259t daxil edin, m\u0259s\u0259l\u0259n, 1:30 v\u0259 ya 90."}}}),Lr={};p(Lr,{default:()=>zr});var zr,il=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/be.js"(){zr={invalid:"\u0413\u044D\u0442\u0430 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u0442\u0443\u0442 \u043D\u0435\u0434\u0430\u043F\u0443\u0448\u0447\u0430\u043B\u044C\u043D\u0430\u0435.",invalidDuration:"\u0423\u0432\u044F\u0434\u0437\u0456\u0446\u0435 \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C, \u043D\u0430\u043F\u0440\u044B\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),Wr={};p(Wr,{default:()=>Rr});var Rr,sl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/bg.js"(){Rr={invalid:"\u0422\u0430\u0437\u0438 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A.",invalidDuration:"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ir={};p(Ir,{default:()=>Ur});var Ur,ol=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/bn.js"(){Ur={invalid:"\u098F\u0987 \u09AE\u09BE\u09A8 \u098F\u0996\u09BE\u09A8\u09C7 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964",invalidDuration:"\u098F\u0995\u099F\u09BF \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8, \u09AF\u09C7\u09AE\u09A8 1:30 \u09AC\u09BE 90\u0964"}}}),Vr={};p(Vr,{default:()=>Hr});var Hr,al=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/bs.js"(){Hr={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),qr={};p(qr,{default:()=>Gr});var Gr,nl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ca.js"(){Gr={invalid:"Aquest valor no es permet aqu\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),Kr={};p(Kr,{default:()=>Jr});var Jr,ul=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ca-ES-valencia.js"(){Jr={invalid:"Este valor no es permet ac\xED.",invalidDuration:"Introdu\xEFu una durada, per exemple 1:30 o 90."}}}),Zr={};p(Zr,{default:()=>Xr});var Xr,ll=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ckb.js"(){Xr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),Yr={};p(Yr,{default:()=>Qr});var Qr,dl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ckb-Arab.js"(){Qr={invalid:"\u0626\u06D5\u0645 \u0646\u0631\u062E\u06D5 \u0644\u06CE\u0631\u06D5 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648 \u0646\u06CC\u06CC\u06D5.",invalidDuration:"\u0645\u0627\u0648\u06D5\u06CC\u06D5\u06A9 \u0628\u0646\u0648\u0648\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),ei={};p(ei,{default:()=>ti});var ti,cl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/cs.js"(){ti={invalid:"Tato hodnota zde nen\xED povolena.",invalidDuration:"Zadejte dobu trv\xE1n\xED, nap\u0159\xEDklad 1:30 nebo 90."}}}),ri={};p(ri,{default:()=>ii});var ii,hl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/cy.js"(){ii={invalid:"Ni chaniateir y gwerth hwn yma.",invalidDuration:"Rhowch hyd, er enghraifft 1:30 neu 90."}}}),si={};p(si,{default:()=>oi});var oi,pl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/da.js"(){oi={invalid:"Denne v\xE6rdi er ikke tilladt her.",invalidDuration:"Angiv en varighed, for eksempel 1:30 eller 90."}}}),ai={};p(ai,{default:()=>ni});var ni,fl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/de.js"(){ni={invalid:"Dieser Wert ist hier nicht erlaubt.",invalidDuration:"Bitte eine Dauer eingeben, zum Beispiel 1:30 oder 90."}}}),ui={};p(ui,{default:()=>li});var li,gl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/dv.js"(){li={invalid:"\u0789\u07A8 \u0787\u07A6\u078E\u07AA \u0789\u07A8\u078C\u07A6\u0782\u07AA\u078E\u07A6\u0787\u07A8 \u0780\u07AA\u0787\u07B0\u078B\u07A6 \u0782\u07AA\u0788\u07AC\u0787\u07AC\u0788\u07AC.",invalidDuration:"\u0789\u07AA\u0787\u07B0\u078B\u07A6\u078C\u07AC\u0787\u07B0 \u078D\u07A8\u0794\u07AA\u0787\u07B0\u0788\u07A7\u060C \u0789\u07A8\u0790\u07A7\u078D\u07A6\u0786\u07A6\u0781\u07B0 1:30 \u0782\u07AA\u0788\u07A6\u078C\u07A6 90."}}}),di={};p(di,{default:()=>ci});var ci,vl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/el.js"(){ci={invalid:"\u0391\u03C5\u03C4\u03AE \u03B7 \u03C4\u03B9\u03BC\u03AE \u03B4\u03B5\u03BD \u03B5\u03C0\u03B9\u03C4\u03C1\u03AD\u03C0\u03B5\u03C4\u03B1\u03B9 \u03B5\u03B4\u03CE.",invalidDuration:"\u0395\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1, \u03B3\u03B9\u03B1 \u03C0\u03B1\u03C1\u03AC\u03B4\u03B5\u03B9\u03B3\u03BC\u03B1 1:30 \u03AE 90."}}}),hi={};p(hi,{default:()=>pi});var pi,ml=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/es.js"(){pi={invalid:"Este valor no est\xE1 permitido aqu\xED.",invalidDuration:"Introduce una duraci\xF3n, por ejemplo 1:30 o 90."}}}),fi={};p(fi,{default:()=>gi});var gi,bl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/et.js"(){gi={invalid:"See v\xE4\xE4rtus pole siin lubatud.",invalidDuration:"Sisesta kestus, n\xE4iteks 1:30 v\xF5i 90."}}}),vi={};p(vi,{default:()=>mi});var mi,wl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/eu.js"(){mi={invalid:"Balio hau ez dago onartuta hemen.",invalidDuration:"Idatzi iraupen bat, adibidez 1:30 edo 90."}}}),bi={};p(bi,{default:()=>wi});var wi,yl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/fa.js"(){wi={invalid:"\u0627\u06CC\u0646 \u0645\u0642\u062F\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646\u062C\u0627 \u0645\u062C\u0627\u0632 \u0646\u06CC\u0633\u062A.",invalidDuration:"\u06CC\u06A9 \u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90."}}}),yi={};p(yi,{default:()=>_i});var _i,_l=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/fi.js"(){_i={invalid:"T\xE4m\xE4 arvo ei ole sallittu t\xE4\xE4ll\xE4.",invalidDuration:"Anna kesto, esimerkiksi 1:30 tai 90."}}}),Ci={};p(Ci,{default:()=>Ei});var Ei,Cl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/fil.js"(){Ei={invalid:"Hindi pinapayagan dito ang value na ito.",invalidDuration:"Maglagay ng tagal, halimbawa 1:30 o 90."}}}),Ai={};p(Ai,{default:()=>xi});var xi,El=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/fr.js"(){xi={invalid:"Cette valeur n\u2019est pas autoris\xE9e ici.",invalidDuration:"Saisissez une dur\xE9e, par exemple 1:30 ou 90."}}}),$i={};p($i,{default:()=>ki});var ki,Al=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ga.js"(){ki={invalid:"N\xEDl an luach seo ceadaithe anseo.",invalidDuration:"Cuir isteach fad ama, mar shampla 1:30 n\xF3 90."}}}),Di={};p(Di,{default:()=>Bi});var Bi,xl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/gl.js"(){Bi={invalid:"Este valor non est\xE1 permitido aqu\xED.",invalidDuration:"Introduce unha duraci\xF3n, por exemplo 1:30 ou 90."}}}),Si={};p(Si,{default:()=>ji});var ji,$l=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/gu.js"(){ji={invalid:"\u0A86 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0A85\u0AB9\u0AC0\u0A82 \u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0AA5\u0AC0.",invalidDuration:"\u0AB8\u0AAE\u0AAF\u0A97\u0ABE\u0AB3\u0ACB \u0AA6\u0ABE\u0A96\u0AB2 \u0A95\u0AB0\u0ACB, \u0A9C\u0AC7\u0AAE \u0A95\u0AC7 1:30 \u0A85\u0AA5\u0AB5\u0ABE 90."}}}),Pi={};p(Pi,{default:()=>Oi});var Oi,kl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ha.js"(){Oi={invalid:"Ba a yarda da wannan \u0199ima a nan ba.",invalidDuration:"Shigar da tsawon lokaci, misali 1:30 ko 90."}}}),Fi={};p(Fi,{default:()=>Ni});var Ni,Dl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/he.js"(){Ni={invalid:"\u05E2\u05E8\u05DA \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05DE\u05D5\u05EA\u05E8 \u05DB\u05D0\u05DF.",invalidDuration:"\u05D9\u05E9 \u05DC\u05D4\u05D6\u05D9\u05DF \u05DE\u05E9\u05DA, \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4 1:30 \u05D0\u05D5 90."}}}),Ti={};p(Ti,{default:()=>Mi});var Mi,Bl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/hi.js"(){Mi={invalid:"\u092F\u0939 \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u092E\u093E\u0928\u094D\u092F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",invalidDuration:"\u0915\u094B\u0908 \u0905\u0935\u0927\u093F \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902, \u091C\u0948\u0938\u0947 1:30 \u092F\u093E 90\u0964"}}}),Li={};p(Li,{default:()=>zi});var zi,Sl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/hr.js"(){zi={invalid:"Ova vrijednost ovdje nije dopu\u0161tena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Wi={};p(Wi,{default:()=>Ri});var Ri,jl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/hu.js"(){Ri={invalid:"Ez az \xE9rt\xE9k itt nem enged\xE9lyezett.",invalidDuration:"Adjon meg id\u0151tartamot, p\xE9ld\xE1ul 1:30 vagy 90."}}}),Ii={};p(Ii,{default:()=>Ui});var Ui,Pl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/hy.js"(){Ui={invalid:"\u0531\u0575\u057D \u0561\u0580\u056A\u0565\u0584\u0576 \u0561\u0575\u057D\u057F\u0565\u0572 \u0569\u0578\u0582\u0575\u056C\u0561\u057F\u0580\u057E\u0561\u056E \u0579\u0567\u0589",invalidDuration:"\u0544\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0565\u0584 \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576, \u0585\u0580\u056B\u0576\u0561\u056F\u055D 1:30 \u056F\u0561\u0574 90\u0589"}}}),Vi={};p(Vi,{default:()=>Hi});var Hi,Ol=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/id.js"(){Hi={invalid:"Nilai ini tidak diizinkan di sini.",invalidDuration:"Masukkan durasi, misalnya 1:30 atau 90."}}}),qi={};p(qi,{default:()=>Gi});var Gi,Fl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/is.js"(){Gi={invalid:"\xDEetta gildi er ekki leyft h\xE9r.",invalidDuration:"Sl\xE1\xF0u inn t\xEDmalengd, til d\xE6mis 1:30 e\xF0a 90."}}}),Ki={};p(Ki,{default:()=>Ji});var Ji,Nl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/it.js"(){Ji={invalid:"Questo valore non \xE8 consentito qui.",invalidDuration:"Inserisci una durata, ad esempio 1:30 o 90."}}}),Zi={};p(Zi,{default:()=>Xi});var Xi,Tl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ja.js"(){Xi={invalid:"\u3053\u306E\u5024\u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",invalidDuration:"\u6642\u9593\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u4F8B:1:30 \u307E\u305F\u306F 90"}}}),Yi={};p(Yi,{default:()=>Qi});var Qi,Ml=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/jv.js"(){Qi={invalid:"Nilai iki ora diidini ing kene.",invalidDuration:"Lebokna durasi, tuladhane 1:30 utawa 90."}}}),es={};p(es,{default:()=>ts});var ts,Ll=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ka.js"(){ts={invalid:"\u10D4\u10E1 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 \u10D0\u10E5 \u10D3\u10D0\u10E8\u10D5\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D0\u10E0 \u10D0\u10E0\u10D8\u10E1.",invalidDuration:"\u10E8\u10D4\u10D8\u10E7\u10D5\u10D0\u10DC\u10D4\u10D7 \u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0, \u10DB\u10D0\u10D2\u10D0\u10DA\u10D8\u10D7\u10D0\u10D3, 1:30 \u10D0\u10DC 90."}}}),rs={};p(rs,{default:()=>is});var is,zl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/kk.js"(){is={invalid:"\u0411\u04B1\u043B \u043C\u04D9\u043D\u0433\u0435 \u043C\u04B1\u043D\u0434\u0430 \u0440\u04B1\u049B\u0441\u0430\u0442 \u0436\u043E\u049B.",invalidDuration:"\u04B0\u0437\u0430\u049B\u0442\u044B\u049B\u0442\u044B \u0435\u043D\u0433\u0456\u0437\u0456\u04A3\u0456\u0437, \u043C\u044B\u0441\u0430\u043B\u044B, 1:30 \u043D\u0435\u043C\u0435\u0441\u0435 90."}}}),ss={};p(ss,{default:()=>os});var os,Wl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/km.js"(){os={invalid:"\u1798\u17B7\u1793\u17A2\u1793\u17BB\u1789\u17D2\u1789\u17B6\u178F\u17B1\u17D2\u1799\u1794\u17D2\u179A\u17BE\u178F\u1798\u17D2\u179B\u17C3\u1793\u17C1\u17C7\u1793\u17C5\u1791\u17B8\u1793\u17C1\u17C7\u1791\u17C1\u17D4",invalidDuration:"\u179F\u17BC\u1798\u1794\u1789\u17D2\u1785\u17BC\u179B\u179A\u1799\u17C8\u1796\u17C1\u179B \u17A7\u1791\u17B6\u17A0\u179A\u178E\u17CD 1:30 \u17AC 90\u17D4"}}}),as={};p(as,{default:()=>ns});var ns,Rl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/kn.js"(){ns={invalid:"\u0C88 \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF \u0C87\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CA8\u0CC1\u0CAE\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CB2\u0CCD\u0CB2.",invalidDuration:"\u0C85\u0CB5\u0CA7\u0CBF\u0CAF\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CAE\u0CC2\u0CA6\u0CBF\u0CB8\u0CBF, \u0C89\u0CA6\u0CBE\u0CB9\u0CB0\u0CA3\u0CC6\u0C97\u0CC6 1:30 \u0C85\u0CA5\u0CB5\u0CBE 90."}}}),us={};p(us,{default:()=>ls});var ls,Il=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ko.js"(){ls={invalid:"\uC774 \uAC12\uC740 \uC5EC\uAE30\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",invalidDuration:"\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uC138\uC694. \uC608: 1:30 \uB610\uB294 90"}}}),ds={};p(ds,{default:()=>cs});var cs,Ul=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ku.js"(){cs={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),hs={};p(hs,{default:()=>ps});var ps,Vl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ku-Arab.js"(){ps={invalid:"\u06A4\u06CE \u0628\u0647\u0627\u06CC\u06CE \u0644 \u06A4\u06CE\u0631\u06CE \u0645\u0641\u0627 \u0646\u06CC\u0646\u06D5.",invalidDuration:"\u062F\u06D5\u0645\u06D5\u06A9\u06CC \u0628\u0646\u06A4\u06CC\u0633\u0646\u060C \u0628\u06C6 \u0646\u0645\u0648\u0648\u0646\u06D5 1:30 \u06CC\u0627\u0646 90."}}}),fs={};p(fs,{default:()=>gs});var gs,Hl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ku-Latn.js"(){gs={invalid:"Ev nirx li vir nay\xEA pejirandin.",invalidDuration:"Demek\xEA biniv\xEEsin, m\xEEnak 1:30 an j\xEE 90."}}}),vs={};p(vs,{default:()=>ms});var ms,ql=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ky.js"(){ms={invalid:"\u0411\u0443\u043B \u043C\u0430\u0430\u043D\u0438\u0433\u0435 \u0431\u0443\u043B \u0436\u0435\u0440\u0434\u0435 \u0443\u0440\u0443\u043A\u0441\u0430\u0442 \u0436\u043E\u043A.",invalidDuration:"\u0423\u0437\u0430\u043A\u0442\u044B\u043A\u0442\u044B \u043A\u0438\u0440\u0433\u0438\u0437\u0438\u04A3\u0438\u0437, \u043C\u0438\u0441\u0430\u043B\u044B, 1:30 \u0436\u0435 90."}}}),bs={};p(bs,{default:()=>ws});var ws,Gl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/la.js"(){ws={invalid:"Hic valor hic non licet.",invalidDuration:"Insere tempus, exempli gratia 1:30 vel 90."}}}),ys={};p(ys,{default:()=>_s});var _s,Kl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/lb.js"(){_s={invalid:"D\xEBse W\xE4ert ass hei net erlaabt.",invalidDuration:"Gitt eng Dauer an, zum Beispill 1:30 oder 90."}}}),Cs={};p(Cs,{default:()=>Es});var Es,Jl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/lo.js"(){Es={invalid:"\u0E9A\u0ECD\u0EC8\u0EAD\u0EB0\u0E99\u0EB8\u0E8D\u0EB2\u0E94\u0EC3\u0EAB\u0EC9\u0EC3\u0E8A\u0EC9\u0E84\u0EC8\u0EB2\u0E99\u0EB5\u0EC9\u0EA2\u0EB9\u0EC8\u0E9A\u0EC8\u0EAD\u0E99\u0E99\u0EB5\u0EC9.",invalidDuration:"\u0E81\u0EB0\u0EA5\u0EB8\u0E99\u0EB2\u0E9B\u0EC9\u0EAD\u0E99\u0EC4\u0EA5\u0E8D\u0EB0\u0EC0\u0EA7\u0EA5\u0EB2, \u0E95\u0EBB\u0EA7\u0EA2\u0EC8\u0EB2\u0E87 1:30 \u0EAB\u0EBC\u0EB7 90."}}}),As={};p(As,{default:()=>xs});var xs,Zl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/lt.js"(){xs={invalid:"\u0160i reik\u0161m\u0117 \u010Dia neleid\u017Eiama.",invalidDuration:"\u012Eveskite trukm\u0119, pavyzd\u017Eiui, 1:30 arba 90."}}}),$s={};p($s,{default:()=>ks});var ks,Xl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/lv.js"(){ks={invalid:"\u0160\u012B v\u0113rt\u012Bba \u0161eit nav at\u013Cauta.",invalidDuration:"Ievadiet ilgumu, piem\u0113ram, 1:30 vai 90."}}}),Ds={};p(Ds,{default:()=>Bs});var Bs,Yl=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/mk.js"(){Bs={invalid:"\u041E\u0432\u0430\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043D\u0435 \u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0435\u043D\u0430 \u0442\u0443\u043A\u0430.",invalidDuration:"\u0412\u043D\u0435\u0441\u0435\u0442\u0435 \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Ss={};p(Ss,{default:()=>js});var js,Ql=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ml.js"(){js={invalid:"\u0D08 \u0D2E\u0D42\u0D32\u0D4D\u0D2F\u0D02 \u0D07\u0D35\u0D3F\u0D1F\u0D46 \u0D05\u0D28\u0D41\u0D35\u0D26\u0D28\u0D40\u0D2F\u0D2E\u0D32\u0D4D\u0D32.",invalidDuration:"\u0D26\u0D48\u0D7C\u0D18\u0D4D\u0D2F\u0D02 \u0D28\u0D7D\u0D15\u0D41\u0D15, \u0D09\u0D26\u0D3E\u0D39\u0D30\u0D23\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D4D 1:30 \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D 90."}}}),Ps={};p(Ps,{default:()=>Os});var Os,ed=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/mn.js"(){Os={invalid:"\u042D\u043D\u044D \u0443\u0442\u0433\u0430 \u044D\u043D\u0434 \u0437\u04E9\u0432\u0448\u04E9\u04E9\u0440\u04E9\u0433\u0434\u04E9\u0445\u0433\u04AF\u0439.",invalidDuration:"\u04AE\u0440\u0433\u044D\u043B\u0436\u043B\u044D\u0445 \u0445\u0443\u0433\u0430\u0446\u0430\u0430\u0433 \u043E\u0440\u0443\u0443\u043B\u043D\u0430 \u0443\u0443, \u0436\u0438\u0448\u044D\u044D \u043D\u044C 1:30 \u044D\u0441\u0432\u044D\u043B 90."}}}),Fs={};p(Fs,{default:()=>Ns});var Ns,td=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/mr.js"(){Ns={invalid:"\u0939\u0947 \u092E\u0942\u0932\u094D\u092F \u092F\u0947\u0925\u0947 \u0938\u094D\u0935\u0940\u0915\u093E\u0930\u0932\u0947 \u091C\u093E\u0924 \u0928\u093E\u0939\u0940.",invalidDuration:"\u0915\u093E\u0932\u093E\u0935\u0927\u0940 \u0932\u093F\u0939\u093E, \u0909\u0926\u093E\u0939\u0930\u0923\u093E\u0930\u094D\u0925 1:30 \u0915\u093F\u0902\u0935\u093E 90."}}}),Ts={};p(Ts,{default:()=>Ms});var Ms,rd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ms.js"(){Ms={invalid:"Nilai ini tidak dibenarkan di sini.",invalidDuration:"Masukkan tempoh, contohnya 1:30 atau 90."}}}),Ls={};p(Ls,{default:()=>zs});var zs,id=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/mt.js"(){zs={invalid:"Dan il-valur mhuwiex permess hawn.",invalidDuration:"Da\u0127\u0127al tul ta' \u017Cmien, pere\u017Cempju 1:30 jew 90."}}}),Ws={};p(Ws,{default:()=>Rs});var Rs,sd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/my.js"(){Rs={invalid:"\u1024\u1010\u1014\u103A\u1016\u102D\u102F\u1038\u1000\u102D\u102F \u1024\u1014\u1031\u101B\u102C\u1010\u103D\u1004\u103A \u1001\u103D\u1004\u1037\u103A\u1019\u1015\u103C\u102F\u1015\u102B\u104B",invalidDuration:"\u1000\u103C\u102C\u1001\u103B\u102D\u1014\u103A\u1000\u102D\u102F \u1011\u100A\u1037\u103A\u1015\u102B\u104A \u1025\u1015\u1019\u102C 1:30 \u101E\u102D\u102F\u1037\u1019\u101F\u102F\u1010\u103A 90\u104B"}}}),Is={};p(Is,{default:()=>Us});var Us,od=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/nb.js"(){Us={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Vs={};p(Vs,{default:()=>Hs});var Hs,ad=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ne.js"(){Hs={invalid:"\u092F\u094B \u092E\u093E\u0928 \u092F\u0939\u093E\u0901 \u0905\u0928\u0941\u092E\u0924\u093F \u091B\u0948\u0928\u0964",invalidDuration:"\u0905\u0935\u0927\u093F \u0932\u0947\u0916\u094D\u0928\u0941\u0939\u094B\u0938\u094D, \u091C\u0938\u094D\u0924\u0948 1:30 \u0935\u093E 90\u0964"}}}),qs={};p(qs,{default:()=>Gs});var Gs,nd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/nl.js"(){Gs={invalid:"Deze waarde is hier niet toegestaan.",invalidDuration:"Voer een duur in, bijvoorbeeld 1:30 of 90."}}}),Ks={};p(Ks,{default:()=>Js});var Js,ud=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/nn.js"(){Js={invalid:"Denne verdien er ikkje tillaten her.",invalidDuration:"Skriv inn ei varigheit, til d\xF8mes 1:30 eller 90."}}}),Zs={};p(Zs,{default:()=>Xs});var Xs,ld=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/no.js"(){Xs={invalid:"Denne verdien er ikke tillatt her.",invalidDuration:"Skriv inn en varighet, for eksempel 1:30 eller 90."}}}),Ys={};p(Ys,{default:()=>Qs});var Qs,dd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/om.js"(){Qs={invalid:"Gatiin kun asitti hin hayyamamu.",invalidDuration:"Yeroo seeni, fakkeenyaaf 1:30 yookaan 90."}}}),eo={};p(eo,{default:()=>to});var to,cd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/or.js"(){to={invalid:"\u0B0F\u0B39\u0B3F \u0B2E\u0B42\u0B32\u0B4D\u0B5F \u0B0F\u0B20\u0B3E\u0B30\u0B47 \u0B05\u0B28\u0B41\u0B2E\u0B4B\u0B26\u0B3F\u0B24 \u0B28\u0B41\u0B39\u0B47\u0B01\u0964",invalidDuration:"\u0B0F\u0B15 \u0B05\u0B2C\u0B27\u0B3F \u0B32\u0B47\u0B16\u0B28\u0B4D\u0B24\u0B41, \u0B09\u0B26\u0B3E\u0B39\u0B30\u0B23 \u0B38\u0B4D\u0B71\u0B30\u0B42\u0B2A 1:30 \u0B15\u0B3F\u0B2E\u0B4D\u0B2C\u0B3E 90\u0964"}}}),ro={};p(ro,{default:()=>io});var io,hd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pa.js"(){io={invalid:"\u0A07\u0A39 \u0A2E\u0A41\u0A71\u0A32 \u0A07\u0A71\u0A25\u0A47 \u0A2E\u0A28\u0A1C\u0A3C\u0A42\u0A30 \u0A28\u0A39\u0A40\u0A02 \u0A39\u0A48\u0964",invalidDuration:"\u0A2E\u0A3F\u0A06\u0A26 \u0A26\u0A3E\u0A16\u0A32 \u0A15\u0A30\u0A4B, \u0A1C\u0A3F\u0A35\u0A47\u0A02 1:30 \u0A1C\u0A3E\u0A02 90\u0964"}}}),so={};p(so,{default:()=>oo});var oo,pd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pl.js"(){oo={invalid:"Ta warto\u015B\u0107 jest tutaj niedozwolona.",invalidDuration:"Podaj czas trwania, na przyk\u0142ad 1:30 lub 90."}}}),ao={};p(ao,{default:()=>no});var no,fd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ps.js"(){no={invalid:"\u062F\u0627 \u0627\u0631\u0632\u069A\u062A \u062F\u0644\u062A\u0647 \u0627\u062C\u0627\u0632\u0647 \u0646\u0644\u0631\u064A.",invalidDuration:"\u06CC\u0648 \u0645\u0648\u062F\u0647 \u0648\u0644\u06CC\u06A9\u0626\u060C \u062F \u0628\u06D0\u0644\u06AB\u06D0 \u067E\u0647 \u062A\u0648\u06AB\u0647 1:30 \u06CC\u0627 90."}}}),uo={};p(uo,{default:()=>lo});var lo,gd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pt.js"(){lo={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),co={};p(co,{default:()=>ho});var ho,vd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pt-BR.js"(){ho={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Informe uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),po={};p(po,{default:()=>fo});var fo,md=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/pt-PT.js"(){fo={invalid:"Este valor n\xE3o \xE9 permitido aqui.",invalidDuration:"Introduza uma dura\xE7\xE3o, por exemplo 1:30 ou 90."}}}),go={};p(go,{default:()=>vo});var vo,bd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ro.js"(){vo={invalid:"Aceast\u0103 valoare nu este permis\u0103 aici.",invalidDuration:"Introduce\u021Bi o durat\u0103, de exemplu 1:30 sau 90."}}}),mo={};p(mo,{default:()=>bo});var bo,wd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ru.js"(){bo={invalid:"\u042D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E.",invalidDuration:"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),wo={};p(wo,{default:()=>yo});var yo,yd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/si.js"(){yo={invalid:"\u0DB8\u0DD9\u0DB8 \u0D85\u0D9C\u0DBA \u0DB8\u0DD9\u0DC4\u0DD2 \u0D85\u0DC0\u0DC3\u0DBB \u0DB1\u0DD0\u0DAD.",invalidDuration:"\u0D9A\u0DCF\u0DBD \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 1:30 \u0DC4\u0DDD 90."}}}),_o={};p(_o,{default:()=>Co});var Co,_d=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sk.js"(){Co={invalid:"T\xE1to hodnota tu nie je povolen\xE1.",invalidDuration:"Zadajte trvanie, napr\xEDklad 1:30 alebo 90."}}}),Eo={};p(Eo,{default:()=>Ao});var Ao,Cd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sl.js"(){Ao={invalid:"Ta vrednost tu ni dovoljena.",invalidDuration:"Vnesite trajanje, na primer 1:30 ali 90."}}}),xo={};p(xo,{default:()=>$o});var $o,Ed=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/so.js"(){$o={invalid:"Qiimahan halkan lama oggola.",invalidDuration:"Geli muddo, tusaale ahaan 1:30 ama 90."}}}),ko={};p(ko,{default:()=>Do});var Do,Ad=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sq.js"(){Do={invalid:"Kjo vler\xEB nuk lejohet k\xEBtu.",invalidDuration:"Shkruani nj\xEB koh\xEBzgjatje, p\xEBr shembull 1:30 ose 90."}}}),Bo={};p(Bo,{default:()=>So});var So,xd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr.js"(){So={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),jo={};p(jo,{default:()=>Po});var Po,$d=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr-Cyrl.js"(){Po={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),Oo={};p(Oo,{default:()=>Fo});var Fo,kd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr-Latn.js"(){Fo={invalid:"Ova vrednost ovde nije dozvoljena.",invalidDuration:"Unesite trajanje, na primer 1:30 ili 90."}}}),No={};p(No,{default:()=>To});var To,Dd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr-ME.js"(){To={invalid:"Ova vrijednost ovdje nije dozvoljena.",invalidDuration:"Unesite trajanje, na primjer 1:30 ili 90."}}}),Mo={};p(Mo,{default:()=>Lo});var Lo,Bd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sr-ijekavsk.js"(){Lo={invalid:"\u041E\u0432\u0430 \u0432\u0440\u0438\u0458\u0435\u0434\u043D\u043E\u0441\u0442 \u043E\u0432\u0434\u0458\u0435 \u043D\u0438\u0458\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0435\u043D\u0430.",invalidDuration:"\u0423\u043D\u0435\u0441\u0438\u0442\u0435 \u0442\u0440\u0430\u0458\u0430\u045A\u0435, \u043D\u0430 \u043F\u0440\u0438\u043C\u0458\u0435\u0440 1:30 \u0438\u043B\u0438 90."}}}),zo={};p(zo,{default:()=>Wo});var Wo,Sd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sv.js"(){Wo={invalid:"Det h\xE4r v\xE4rdet \xE4r inte till\xE5tet h\xE4r.",invalidDuration:"Ange en varaktighet, till exempel 1:30 eller 90."}}}),Ro={};p(Ro,{default:()=>Io});var Io,jd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/sw.js"(){Io={invalid:"Thamani hii hairuhusiwi hapa.",invalidDuration:"Weka muda, kwa mfano 1:30 au 90."}}}),Uo={};p(Uo,{default:()=>Vo});var Vo,Pd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ta.js"(){Vo={invalid:"\u0B87\u0BA8\u0BCD\u0BA4 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B87\u0B99\u0BCD\u0B95\u0BC7 \u0B85\u0BA9\u0BC1\u0BAE\u0BA4\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BBE\u0BA4\u0BC1.",invalidDuration:"\u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC8 \u0B89\u0BB3\u0BCD\u0BB3\u0BBF\u0B9F\u0BB5\u0BC1\u0BAE\u0BCD, \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BBE\u0B95 1:30 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 90."}}}),Ho={};p(Ho,{default:()=>qo});var qo,Od=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/te.js"(){qo={invalid:"\u0C08 \u0C35\u0C3F\u0C32\u0C41\u0C35 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C05\u0C28\u0C41\u0C2E\u0C24\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C26\u0C41.",invalidDuration:"\u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C28\u0C3F \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F, \u0C09\u0C26\u0C3E\u0C39\u0C30\u0C23\u0C15\u0C41 1:30 \u0C32\u0C47\u0C26\u0C3E 90."}}}),Go={};p(Go,{default:()=>Ko});var Ko,Fd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/tg.js"(){Ko={invalid:"\u0418\u043D \u049B\u0438\u043C\u043C\u0430\u0442 \u0434\u0430\u0440 \u0438\u043D \u04B7\u043E \u0438\u04B7\u043E\u0437\u0430\u0442 \u0434\u043E\u0434\u0430 \u043D\u0430\u043C\u0435\u0448\u0430\u0432\u0430\u0434.",invalidDuration:"\u0414\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0440\u043E \u0432\u043E\u0440\u0438\u0434 \u043A\u0443\u043D\u0435\u0434, \u043C\u0430\u0441\u0430\u043B\u0430\u043D, 1:30 \u0451 90."}}}),Jo={};p(Jo,{default:()=>Zo});var Zo,Nd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/th.js"(){Zo={invalid:"\u0E44\u0E21\u0E48\u0E2D\u0E19\u0E38\u0E0D\u0E32\u0E15\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E04\u0E48\u0E32\u0E19\u0E35\u0E49\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48",invalidDuration:"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E1B\u0E49\u0E2D\u0E19\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 \u0E40\u0E0A\u0E48\u0E19 1:30 \u0E2B\u0E23\u0E37\u0E2D 90"}}}),Xo={};p(Xo,{default:()=>Yo});var Yo,Td=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ti.js"(){Yo={invalid:"\u12A5\u12DA \u12CB\u130B \u12A3\u1265\u12DA \u12A3\u12ED\u134D\u1240\u12F5\u1295\u1362",invalidDuration:"\u12DD\u1338\u1295\u1210 \u130A\u12DC \u12A3\u12A5\u1275\u12C9\u1363 \u1295\u12A3\u1265\u1290\u1275 1:30 \u12C8\u12ED 90\u1362"}}}),Qo={};p(Qo,{default:()=>ea});var ea,Md=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/tk.js"(){ea={invalid:"Bu bahany\u0148 bu \xFDerde ulanylmagyna rugsat \xFDok.",invalidDuration:"Dowamlylygy girizi\u0148, meselem, 1:30 \xFDa-da 90."}}}),ta={};p(ta,{default:()=>ra});var ra,Ld=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/tpi.js"(){ra={invalid:"Dispela i no inap long hia.",invalidDuration:"Putim hamas taim, olsem 1:30 o 90."}}}),ia={};p(ia,{default:()=>sa});var sa,zd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/tr.js"(){sa={invalid:"Bu de\u011Fere burada izin verilmiyor.",invalidDuration:"Bir s\xFCre girin, \xF6rne\u011Fin 1:30 veya 90."}}}),oa={};p(oa,{default:()=>aa});var aa,Wd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/uk.js"(){aa={invalid:"\u0426\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0442\u0443\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0435.",invalidDuration:"\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C, \u043D\u0430\u043F\u0440\u0438\u043A\u043B\u0430\u0434 1:30 \u0430\u0431\u043E 90."}}}),na={};p(na,{default:()=>ua});var ua,Rd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/ur.js"(){ua={invalid:"\u06CC\u06C1 \u0642\u062F\u0631 \u06CC\u06C1\u0627\u06BA \u0642\u0627\u0628\u0644\u0650 \u0642\u0628\u0648\u0644 \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4",invalidDuration:"\u062F\u0648\u0631\u0627\u0646\u06CC\u06C1 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u060C \u0645\u062B\u0644\u0627\u064B 1:30 \u06CC\u0627 90\u06D4"}}}),la={};p(la,{default:()=>da});var da,Id=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/uz.js"(){da={invalid:"Bu qiymatga bu yerda ruxsat yo\u2018q.",invalidDuration:"Davomiylikni kiriting, masalan, 1:30 yoki 90."}}}),ca={};p(ca,{default:()=>ha});var ha,Ud=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/vi.js"(){ha={invalid:"Gi\xE1 tr\u1ECB n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p \u1EDF \u0111\xE2y.",invalidDuration:"H\xE3y nh\u1EADp kho\u1EA3ng th\u1EDDi gian, v\xED d\u1EE5 1:30 ho\u1EB7c 90."}}}),pa={};p(pa,{default:()=>fa});var fa,Vd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/yue-Hans.js"(){fa={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u4E2A\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),ga={};p(ga,{default:()=>va});var va,Hd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/yue-Hant.js"(){va={invalid:"\u5462\u5EA6\u5514\u51C6\u7528\u5462\u500B\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9577\uFF0C\u4F8B\u5982 1:30 \u6216\u8005 90\u3002"}}}),ma={};p(ma,{default:()=>ba});var ba,qd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/zh.js"(){ba={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),wa={};p(wa,{default:()=>ya});var ya,Gd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/zh-Hans.js"(){ya={invalid:"\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u8BE5\u503C\u3002",invalidDuration:"\u8BF7\u8F93\u5165\u65F6\u957F\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),_a={};p(_a,{default:()=>Ca});var Ca,Kd=f({"../../../home/user/Code/Web_Projekte/webwriter/calculator/node_modules/@webwriter/widget/messages/settings/zh-Hant.js"(){Ca={invalid:"\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u8A72\u503C\u3002",invalidDuration:"\u8ACB\u8F38\u5165\u6642\u9593\u9577\u5EA6\uFF0C\u4F8B\u5982 1:30 \u6216 90\u3002"}}}),Fe=globalThis,ft=Fe.ShadowRoot&&(Fe.ShadyCSS===void 0||Fe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,gt=Symbol(),Ea=new WeakMap,Aa=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==gt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(ft&&e===void 0){const r=t!==void 0&&t.length===1;r&&(e=Ea.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Ea.set(t,e))}return e}toString(){return this.cssText}},Jd=e=>new Aa(typeof e=="string"?e:e+"",void 0,gt),W=(e,...t)=>{const r=e.length===1?e[0]:t.reduce((i,s,o)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[o+1],e[0]);return new Aa(r,e,gt)},xa=(e,t)=>{if(ft)e.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of t){const i=document.createElement("style"),s=Fe.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=r.cssText,e.appendChild(i)}},$a=ft?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let r="";for(const i of t.cssRules)r+=i.cssText;return Jd(r)})(e):e,{is:Zd,defineProperty:Xd,getOwnPropertyDescriptor:Yd,getOwnPropertyNames:Qd,getOwnPropertySymbols:ec,getPrototypeOf:tc}=Object,Ne=globalThis,ka=Ne.trustedTypes,rc=ka?ka.emptyScript:"",ic=Ne.reactiveElementPolyfillSupport,me=(e,t)=>e,Te={toAttribute(e,t){switch(t){case Boolean:e=e?rc:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch{r=null}}return r}},vt=(e,t)=>!Zd(e,t),Da={attribute:!0,type:String,converter:Te,reflect:!1,useDefault:!1,hasChanged:vt};Symbol.metadata??=Symbol("metadata"),Ne.litPropertyMetadata??=new WeakMap;var oe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Da){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const r=Symbol(),i=this.getPropertyDescriptor(e,r,t);i!==void 0&&Xd(this.prototype,e,i)}}static getPropertyDescriptor(e,t,r){const{get:i,set:s}=Yd(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:i,set(o){const a=i?.call(this);s?.call(this,o),this.requestUpdate(e,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Da}static _$Ei(){if(this.hasOwnProperty(me("elementProperties")))return;const e=tc(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(me("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(me("properties"))){const t=this.properties,r=[...Qd(t),...ec(t)];for(const i of r)this.createProperty(i,t[i])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[r,i]of t)this.elementProperties.set(r,i)}this._$Eh=new Map;for(const[t,r]of this.elementProperties){const i=this._$Eu(t,r);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const r=new Set(e.flat(1/0).reverse());for(const i of r)t.unshift($a(i))}else e!==void 0&&t.push($a(e));return t}static _$Eu(e,t){const r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xa(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){const r=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,r);if(i!==void 0&&r.reflect===!0){const s=(r.converter?.toAttribute!==void 0?r.converter:Te).toAttribute(t,r.type);this._$Em=e,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(e,t){const r=this.constructor,i=r._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const s=r.getPropertyOptions(i),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Te;this._$Em=i;const a=o.fromAttribute(t,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,t,r,i=!1,s){if(e!==void 0){const o=this.constructor;if(i===!1&&(s=this[e]),r??=o.getPropertyOptions(e),!((r.hasChanged??vt)(s,t)||r.useDefault&&r.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:i,wrapped:s},o){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),s!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[i,s]of r){const{wrapped:o}=s,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};oe.elementStyles=[],oe.shadowRootOptions={mode:"open"},oe[me("elementProperties")]=new Map,oe[me("finalized")]=new Map,ic?.({ReactiveElement:oe}),(Ne.reactiveElementVersions??=[]).push("2.1.2");var mt=globalThis,Ba=e=>e,Me=mt.trustedTypes,Sa=Me?Me.createPolicy("lit-html",{createHTML:e=>e}):void 0,bt="$lit$",U=`lit$${Math.random().toFixed(9).slice(2)}$`,wt="?"+U,sc=`<${wt}>`,Z=document,be=()=>Z.createComment(""),we=e=>e===null||typeof e!="object"&&typeof e!="function",yt=Array.isArray,ja=e=>yt(e)||typeof e?.[Symbol.iterator]=="function",_t=`[ 	
\f\r]`,ye=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Pa=/-->/g,Oa=/>/g,X=RegExp(`>|${_t}(?:([^\\s"'>=/]+)(${_t}*=${_t}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Fa=/'/g,Na=/"/g,Ta=/^(?:script|style|textarea|title)$/i,Ct=e=>(t,...r)=>({_$litType$:e,strings:t,values:r}),v=Ct(1),Le=Ct(2),oc=Ct(3),M=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Ma=new WeakMap,Y=Z.createTreeWalker(Z,129);function La(e,t){if(!yt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Sa!==void 0?Sa.createHTML(t):t}var za=(e,t)=>{const r=e.length-1,i=[];let s,o=t===2?"<svg>":t===3?"<math>":"",a=ye;for(let n=0;n<r;n++){const u=e[n];let d,g,l=-1,c=0;for(;c<u.length&&(a.lastIndex=c,g=a.exec(u),g!==null);)c=a.lastIndex,a===ye?g[1]==="!--"?a=Pa:g[1]!==void 0?a=Oa:g[2]!==void 0?(Ta.test(g[2])&&(s=RegExp("</"+g[2],"g")),a=X):g[3]!==void 0&&(a=X):a===X?g[0]===">"?(a=s??ye,l=-1):g[1]===void 0?l=-2:(l=a.lastIndex-g[2].length,d=g[1],a=g[3]===void 0?X:g[3]==='"'?Na:Fa):a===Na||a===Fa?a=X:a===Pa||a===Oa?a=ye:(a=X,s=void 0);const h=a===X&&e[n+1].startsWith("/>")?" ":"";o+=a===ye?u+sc:l>=0?(i.push(d),u.slice(0,l)+bt+u.slice(l)+U+h):u+U+(l===-2?n:h)}return[La(e,o+(e[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},Et=class Wu{constructor({strings:t,_$litType$:r},i){let s;this.parts=[];let o=0,a=0;const n=t.length-1,u=this.parts,[d,g]=za(t,r);if(this.el=Wu.createElement(d,i),Y.currentNode=this.el.content,r===2||r===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(s=Y.nextNode())!==null&&u.length<n;){if(s.nodeType===1){if(s.hasAttributes())for(const l of s.getAttributeNames())if(l.endsWith(bt)){const c=g[a++],h=s.getAttribute(l).split(U),m=/([.?@])?(.*)/.exec(c);u.push({type:1,index:o,name:m[2],strings:h,ctor:m[1]==="."?Ra:m[1]==="?"?Ia:m[1]==="@"?Ua:_e}),s.removeAttribute(l)}else l.startsWith(U)&&(u.push({type:6,index:o}),s.removeAttribute(l));if(Ta.test(s.tagName)){const l=s.textContent.split(U),c=l.length-1;if(c>0){s.textContent=Me?Me.emptyScript:"";for(let h=0;h<c;h++)s.append(l[h],be()),Y.nextNode(),u.push({type:2,index:++o});s.append(l[c],be())}}}else if(s.nodeType===8)if(s.data===wt)u.push({type:2,index:o});else{let l=-1;for(;(l=s.data.indexOf(U,l+1))!==-1;)u.push({type:7,index:o}),l+=U.length-1}o++}}static createElement(t,r){const i=Z.createElement("template");return i.innerHTML=t,i}};function Q(e,t,r=e,i){if(t===M)return t;let s=i!==void 0?r._$Co?.[i]:r._$Cl;const o=we(t)?void 0:t._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),o===void 0?s=void 0:(s=new o(e),s._$AT(e,r,i)),i!==void 0?(r._$Co??=[])[i]=s:r._$Cl=s),s!==void 0&&(t=Q(e,s._$AS(e,t.values),s,i)),t}var Wa=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:r}=this._$AD,i=(e?.creationScope??Z).importNode(t,!0);Y.currentNode=i;let s=Y.nextNode(),o=0,a=0,n=r[0];for(;n!==void 0;){if(o===n.index){let u;n.type===2?u=new ze(s,s.nextSibling,this,e):n.type===1?u=new n.ctor(s,n.name,n.strings,this,e):n.type===6&&(u=new Va(s,this,e)),this._$AV.push(u),n=r[++a]}o!==n?.index&&(s=Y.nextNode(),o++)}return Y.currentNode=Z,i}p(e){let t=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},ze=class Ru{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,r,i,s){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&t?.nodeType===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=Q(this,t,r),we(t)?t===b||t==null||t===""?(this._$AH!==b&&this._$AR(),this._$AH=b):t!==this._$AH&&t!==M&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):ja(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==b&&we(this._$AH)?this._$AA.nextSibling.data=t:this.T(Z.createTextNode(t)),this._$AH=t}$(t){const{values:r,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=Et.createElement(La(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(r);else{const o=new Wa(s,this),a=o.u(this.options);o.p(r),this.T(a),this._$AH=o}}_$AC(t){let r=Ma.get(t.strings);return r===void 0&&Ma.set(t.strings,r=new Et(t)),r}k(t){yt(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let i,s=0;for(const o of t)s===r.length?r.push(i=new Ru(this.O(be()),this.O(be()),this,this.options)):i=r[s],i._$AI(o),s++;s<r.length&&(this._$AR(i&&i._$AB.nextSibling,s),r.length=s)}_$AR(t=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);t!==this._$AB;){const i=Ba(t).nextSibling;Ba(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},_e=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,i,s){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=b}_$AI(e,t=this,r,i){const s=this.strings;let o=!1;if(s===void 0)e=Q(this,e,t,0),o=!we(e)||e!==this._$AH&&e!==M,o&&(this._$AH=e);else{const a=e;let n,u;for(e=s[0],n=0;n<s.length-1;n++)u=Q(this,a[r+n],t,n),u===M&&(u=this._$AH[n]),o||=!we(u)||u!==this._$AH[n],u===b?e=b:e!==b&&(e+=(u??"")+s[n+1]),this._$AH[n]=u}o&&!i&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ra=class extends _e{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}},Ia=class extends _e{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}},Ua=class extends _e{constructor(e,t,r,i,s){super(e,t,r,i,s),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??b)===M)return;const r=this._$AH,i=e===b&&r!==b||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,s=e!==b&&(r===b||i);i&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Va=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}},ac={M:bt,P:U,A:wt,C:1,L:za,R:Wa,D:ja,V:Q,I:ze,H:_e,N:Ia,U:Ua,B:Ra,F:Va},nc=mt.litHtmlPolyfillSupport;nc?.(Et,ze),(mt.litHtmlVersions??=[]).push("3.3.3");var uc=(e,t,r)=>{const i=r?.renderBefore??t;let s=i._$litPart$;if(s===void 0){const o=r?.renderBefore??null;i._$litPart$=s=new ze(t.insertBefore(be(),o),o,void 0,r??{})}return s._$AI(e),s},At=globalThis,ee=class extends oe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=uc(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return M}};ee._$litElement$=!0,ee.finalized=!0,At.litElementHydrateSupport?.({LitElement:ee});var lc=At.litElementPolyfillSupport;lc?.({LitElement:ee}),(At.litElementVersions??=[]).push("4.2.2");function Ha(e,t){return Object.is(e,t)}var S=null,Ce=!1,We=1,Re=Symbol("SIGNAL");function ae(e){const t=S;return S=e,t}function dc(){return S}function cc(){return Ce}var xt={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Ie(e){if(Ce)throw new Error(typeof ngDevMode<"u"&&ngDevMode?"Assertion error: signal read during notification phase":"");if(S===null)return;S.consumerOnSignalRead(e);const t=S.nextProducerIndex++;if(ne(S),t<S.producerNode.length&&S.producerNode[t]!==e&&$t(S)){const r=S.producerNode[t];Ue(r,S.producerIndexOfThis[t])}S.producerNode[t]!==e&&(S.producerNode[t]=e,S.producerIndexOfThis[t]=$t(S)?Ka(e,S,t):0),S.producerLastReadVersion[t]=e.version}function hc(){We++}function qa(e){if(!(!e.dirty&&e.lastCleanEpoch===We)){if(!e.producerMustRecompute(e)&&!mc(e)){e.dirty=!1,e.lastCleanEpoch=We;return}e.producerRecomputeValue(e),e.dirty=!1,e.lastCleanEpoch=We}}function Ga(e){if(e.liveConsumerNode===void 0)return;const t=Ce;Ce=!0;try{for(const r of e.liveConsumerNode)r.dirty||fc(r)}finally{Ce=t}}function pc(){return S?.consumerAllowSignalWrites!==!1}function fc(e){e.dirty=!0,Ga(e),e.consumerMarkedDirty?.call(e.wrapper??e)}function gc(e){return e&&(e.nextProducerIndex=0),ae(e)}function vc(e,t){if(ae(t),!(!e||e.producerNode===void 0||e.producerIndexOfThis===void 0||e.producerLastReadVersion===void 0)){if($t(e))for(let r=e.nextProducerIndex;r<e.producerNode.length;r++)Ue(e.producerNode[r],e.producerIndexOfThis[r]);for(;e.producerNode.length>e.nextProducerIndex;)e.producerNode.pop(),e.producerLastReadVersion.pop(),e.producerIndexOfThis.pop()}}function mc(e){ne(e);for(let t=0;t<e.producerNode.length;t++){const r=e.producerNode[t],i=e.producerLastReadVersion[t];if(i!==r.version||(qa(r),i!==r.version))return!0}return!1}function Ka(e,t,r){if(kt(e),ne(e),e.liveConsumerNode.length===0){e.watched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)e.producerIndexOfThis[i]=Ka(e.producerNode[i],e,i)}return e.liveConsumerIndexOfThis.push(r),e.liveConsumerNode.push(t)-1}function Ue(e,t){if(kt(e),ne(e),typeof ngDevMode<"u"&&ngDevMode&&t>=e.liveConsumerNode.length)throw new Error(`Assertion error: active consumer index ${t} is out of bounds of ${e.liveConsumerNode.length} consumers)`);if(e.liveConsumerNode.length===1){e.unwatched?.call(e.wrapper);for(let i=0;i<e.producerNode.length;i++)Ue(e.producerNode[i],e.producerIndexOfThis[i])}const r=e.liveConsumerNode.length-1;if(e.liveConsumerNode[t]=e.liveConsumerNode[r],e.liveConsumerIndexOfThis[t]=e.liveConsumerIndexOfThis[r],e.liveConsumerNode.length--,e.liveConsumerIndexOfThis.length--,t<e.liveConsumerNode.length){const i=e.liveConsumerIndexOfThis[t],s=e.liveConsumerNode[t];ne(s),s.producerIndexOfThis[i]=t}}function $t(e){return e.consumerIsAlwaysLive||(e?.liveConsumerNode?.length??0)>0}function ne(e){e.producerNode??=[],e.producerIndexOfThis??=[],e.producerLastReadVersion??=[]}function kt(e){e.liveConsumerNode??=[],e.liveConsumerIndexOfThis??=[]}function Ja(e){if(qa(e),Ie(e),e.value===St)throw e.error;return e.value}function bc(e){const t=Object.create(wc);t.computation=e;const r=()=>Ja(t);return r[Re]=t,r}var Dt=Symbol("UNSET"),Bt=Symbol("COMPUTING"),St=Symbol("ERRORED"),wc={...xt,value:Dt,dirty:!0,error:null,equal:Ha,producerMustRecompute(e){return e.value===Dt||e.value===Bt},producerRecomputeValue(e){if(e.value===Bt)throw new Error("Detected cycle in computations.");const t=e.value;e.value=Bt;const r=gc(e);let i,s=!1;try{i=e.computation.call(e.wrapper),s=t!==Dt&&t!==St&&e.equal.call(e.wrapper,t,i)}catch(o){i=St,e.error=o}finally{vc(e,r)}if(s){e.value=t;return}e.value=i,e.version++}};function yc(){throw new Error}var _c=yc;function Cc(){_c()}function Ec(e){const t=Object.create($c);t.value=e;const r=()=>(Ie(t),t.value);return r[Re]=t,r}function Ac(){return Ie(this),this.value}function xc(e,t){pc()||Cc(),e.equal.call(e.wrapper,e.value,t)||(e.value=t,kc(e))}var $c={...xt,equal:Ha,value:void 0};function kc(e){e.version++,hc(),Ga(e)}var P=Symbol("node"),D;(e=>{class t{[P];#e(){}static{e.isState=s=>typeof s=="object"&&#e in s}constructor(s,o={}){const n=Ec(s)[Re];if(this[P]=n,n.wrapper=this,o){const u=o.equals;u&&(n.equal=u),n.watched=o[e.subtle.watched],n.unwatched=o[e.subtle.unwatched]}}get(){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.get");return Ac.call(this[P])}set(s){if(!(0,e.isState)(this))throw new TypeError("Wrong receiver type for Signal.State.prototype.set");if(cc())throw new Error("Writes to signals not permitted during Watcher callback");const o=this[P];xc(o,s)}}e.State=t;class r{[P];#e(){}static{e.isComputed=s=>typeof s=="object"&&#e in s}constructor(s,o){const n=bc(s)[Re];if(n.consumerAllowSignalWrites=!0,this[P]=n,n.wrapper=this,o){const u=o.equals;u&&(n.equal=u),n.watched=o[e.subtle.watched],n.unwatched=o[e.subtle.unwatched]}}get(){if(!(0,e.isComputed)(this))throw new TypeError("Wrong receiver type for Signal.Computed.prototype.get");return Ja(this[P])}}e.Computed=r,(i=>{function s(l){let c,h=null;try{h=ae(null),c=l()}finally{ae(h)}return c}i.untrack=s;function o(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called introspectSources without a Computed or Watcher argument");return l[P].producerNode?.map(c=>c.wrapper)??[]}i.introspectSources=o;function a(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called introspectSinks without a Signal argument");return l[P].liveConsumerNode?.map(c=>c.wrapper)??[]}i.introspectSinks=a;function n(l){if(!(0,e.isComputed)(l)&&!(0,e.isState)(l))throw new TypeError("Called hasSinks without a Signal argument");const c=l[P].liveConsumerNode;return c?c.length>0:!1}i.hasSinks=n;function u(l){if(!(0,e.isComputed)(l)&&!(0,e.isWatcher)(l))throw new TypeError("Called hasSources without a Computed or Watcher argument");const c=l[P].producerNode;return c?c.length>0:!1}i.hasSources=u;class d{[P];#e(){}static{e.isWatcher=c=>#e in c}constructor(c){let h=Object.create(xt);h.wrapper=this,h.consumerMarkedDirty=c,h.consumerIsAlwaysLive=!0,h.consumerAllowSignalWrites=!1,h.producerNode=[],this[P]=h}#t(c){for(const h of c)if(!(0,e.isComputed)(h)&&!(0,e.isState)(h))throw new TypeError("Called watch/unwatch without a Computed or State argument")}watch(...c){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(c);const h=this[P];h.dirty=!1;const m=ae(h);for(const y of c)Ie(y[P]);ae(m)}unwatch(...c){if(!(0,e.isWatcher)(this))throw new TypeError("Called unwatch without Watcher receiver");this.#t(c);const h=this[P];ne(h);for(let m=h.producerNode.length-1;m>=0;m--)if(c.includes(h.producerNode[m].wrapper)){Ue(h.producerNode[m],h.producerIndexOfThis[m]);const y=h.producerNode.length-1;if(h.producerNode[m]=h.producerNode[y],h.producerIndexOfThis[m]=h.producerIndexOfThis[y],h.producerNode.length--,h.producerIndexOfThis.length--,h.nextProducerIndex--,m<h.producerNode.length){const A=h.producerIndexOfThis[m],_=h.producerNode[m];kt(_),_.liveConsumerIndexOfThis[A]=m}}}getPending(){if(!(0,e.isWatcher)(this))throw new TypeError("Called getPending without Watcher receiver");return this[P].producerNode.filter(h=>h.dirty).map(h=>h.wrapper)}}i.Watcher=d;function g(){return dc()?.wrapper}i.currentComputed=g,i.watched=Symbol("watched"),i.unwatched=Symbol("unwatched")})(e.subtle||(e.subtle={}))})(D||(D={}));var jt=!1,Za=new D.subtle.Watcher(()=>{jt||(jt=!0,queueMicrotask(()=>{jt=!1;for(const e of Za.getPending())e.get();Za.watch()}))}),Dc=Symbol("SignalWatcherBrand"),Bc=new FinalizationRegistry(e=>{e.unwatch(...D.subtle.introspectSources(e))}),Xa=new WeakMap;function Sc(e){return e[Dc]===!0?(console.warn("SignalWatcher should not be applied to the same class more than once."),e):class extends e{constructor(){super(...arguments),this._$St=new Map,this._$So=new D.State(0),this._$Si=!1}_$Sl(){var t,r;const i=[],s=[];this._$St.forEach((a,n)=>{(a?.beforeUpdate?i:s).push(n)});const o=(t=this.h)===null||t===void 0?void 0:t.getPending().filter(a=>a!==this._$Su&&!this._$St.has(a));i.forEach(a=>a.get()),(r=this._$Su)===null||r===void 0||r.get(),o.forEach(a=>a.get()),s.forEach(a=>a.get())}_$Sv(){this.isUpdatePending||queueMicrotask(()=>{this.isUpdatePending||this._$Sl()})}_$S_(){if(this.h!==void 0)return;this._$Su=new D.Computed(()=>{this._$So.get(),super.performUpdate()});const t=this.h=new D.subtle.Watcher(function(){const r=Xa.get(this);r!==void 0&&(r._$Si===!1&&(new Set(this.getPending()).has(r._$Su)?r.requestUpdate():r._$Sv()),this.watch())});Xa.set(t,this),Bc.register(this,t),t.watch(this._$Su),t.watch(...Array.from(this._$St).map(([r])=>r))}_$Sp(){if(this.h===void 0)return;let t=!1;this.h.unwatch(...D.subtle.introspectSources(this.h).filter(r=>{var i;const s=((i=this._$St.get(r))===null||i===void 0?void 0:i.manualDispose)!==!0;return s&&this._$St.delete(r),t||(t=!s),s})),t||(this._$Su=void 0,this.h=void 0,this._$St.clear())}updateEffect(t,r){var i;this._$S_();const s=new D.Computed(()=>{t()});return this.h.watch(s),this._$St.set(s,r),(i=r?.beforeUpdate)!==null&&i!==void 0&&i?D.subtle.untrack(()=>s.get()):this.updateComplete.then(()=>D.subtle.untrack(()=>s.get())),()=>{this._$St.delete(s),this.h.unwatch(s),this.isConnected===!1&&this._$Sp()}}performUpdate(){this.isUpdatePending&&(this._$S_(),this._$Si=!0,this._$So.set(this._$So.get()+1),this._$Si=!1,this._$Sl())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected===!1&&this._$Sp()})}}}var V={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ve=e=>(...t)=>({_$litDirective$:e,values:t}),He=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,r){this._$Ct=e,this._$AM=t,this._$Ci=r}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:jc}=ac,Ya=e=>e,Pc=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Qa=e=>e.strings===void 0,en=()=>document.createComment(""),Ee=(e,t,r)=>{const i=e._$AA.parentNode,s=t===void 0?e._$AB:t._$AA;if(r===void 0){const o=i.insertBefore(en(),s),a=i.insertBefore(en(),s);r=new jc(o,a,e,e.options)}else{const o=r._$AB.nextSibling,a=r._$AM,n=a!==e;if(n){let u;r._$AQ?.(e),r._$AM=e,r._$AP!==void 0&&(u=e._$AU)!==a._$AU&&r._$AP(u)}if(o!==s||n){let u=r._$AA;for(;u!==o;){const d=Ya(u).nextSibling;Ya(i).insertBefore(u,s),u=d}}}return r},te=(e,t,r=e)=>(e._$AI(t,r),e),Oc={},tn=(e,t=Oc)=>e._$AH=t,Fc=e=>e._$AH,Pt=e=>{e._$AR(),e._$AA.remove()},Ae=(e,t)=>{const r=e._$AN;if(r===void 0)return!1;for(const i of r)i._$AO?.(t,!1),Ae(i,t);return!0},qe=e=>{let t,r;do{if((t=e._$AM)===void 0)break;r=t._$AN,r.delete(e),e=t}while(r?.size===0)},rn=e=>{for(let t;t=e._$AM;e=t){let r=t._$AN;if(r===void 0)t._$AN=r=new Set;else if(r.has(e))break;r.add(e),Mc(t)}};function Nc(e){this._$AN!==void 0?(qe(this),this._$AM=e,rn(this)):this._$AM=e}function Tc(e,t=!1,r=0){const i=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(t)if(Array.isArray(i))for(let o=r;o<i.length;o++)Ae(i[o],!1),qe(i[o]);else i!=null&&(Ae(i,!1),qe(i));else Ae(this,e)}var Mc=e=>{e.type==V.CHILD&&(e._$AP??=Tc,e._$AQ??=Nc)},Lc=class extends He{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,r){super._$AT(e,t,r),rn(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Ae(this,e),qe(this))}setValue(e){if(Qa(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},Ot=!1,Ft=new D.subtle.Watcher(async()=>{Ot||(Ot=!0,queueMicrotask(()=>{Ot=!1;for(const e of Ft.getPending())e.get();Ft.watch()}))}),zc=class extends Lc{_$S_(){var e,t;this._$Sm===void 0&&(this._$Sj=new D.Computed(()=>{var r;const i=(r=this._$SW)===null||r===void 0?void 0:r.get();return this.setValue(i),i}),this._$Sm=(t=(e=this._$Sk)===null||e===void 0?void 0:e.h)!==null&&t!==void 0?t:Ft,this._$Sm.watch(this._$Sj),D.subtle.untrack(()=>{var r;return(r=this._$Sj)===null||r===void 0?void 0:r.get()}))}_$Sp(){this._$Sm!==void 0&&(this._$Sm.unwatch(this._$SW),this._$Sm=void 0)}render(e){return D.subtle.untrack(()=>e.get())}update(e,[t]){var r,i;return(r=this._$Sk)!==null&&r!==void 0||(this._$Sk=(i=e.options)===null||i===void 0?void 0:i.host),t!==this._$SW&&this._$SW!==void 0&&this._$Sp(),this._$SW=t,this._$S_(),D.subtle.untrack(()=>this._$SW.get())}disconnected(){this._$Sp()}reconnected(){this._$S_()}},Wc=Ve(zc),sn=e=>(t,...r)=>e(t,...r.map(i=>i instanceof D.State||i instanceof D.Computed?Wc(i):i)),Wh=sn(v),Rh=sn(Le),Ih=D.State,Uh=D.Computed;function on(e,t){return new Promise(r=>{let i=!1;const s=a=>{i||(i=!0,r(a))},o=new CustomEvent("ww-request-media",{bubbles:!0,composed:!0,cancelable:!0,detail:{media:t?.media,accept:t?.accept,resolve:s}});e.dispatchEvent(o),o.defaultPrevented||s(null)})}var Ge=e=>typeof e=="number"&&Number.isFinite(e),Ke=e=>typeof e=="string",an=e=>typeof e=="boolean",nn=e=>Array.isArray(e)&&e.every(Ge),un=e=>{if(!e||typeof e!="object")return!1;const{columns:t,rows:r}=e;return Array.isArray(t)&&t.every(Ke)&&Array.isArray(r)&&r.every(i=>Array.isArray(i)&&i.every(s=>s===null||Ke(s)||Ge(s)))},ln={number:Ge,string:Ke,boolean:an,series:nn,table:un};function Rc(e,t){return Object.hasOwn(ln,e)&&ln[e](t)}function Ic(e,t){const{accepts:r}=e;return!Array.isArray(r)||!r.length?!0:typeof t=="string"&&r.includes(t)}var dn=["label","description","placeholder","confirm","disabledReason"],cn=["hidden","disabled","readOnly"],Uc={hidden:!1,disabled:!0,readOnly:!0},hn=["options","children"];function Nt(e){if(!e||typeof e!="object")return!1;const t=e;return dn.some(r=>typeof t[r]=="function")||cn.some(r=>typeof t[r]=="function")||hn.some(r=>Array.isArray(t[r])&&t[r].some(Nt))}function pn(e,t){if(!Nt(t))return t;const r={...t};for(const i of dn)if(typeof r[i]=="function")try{r[i]=r[i](e)}catch{r[i]=void 0}for(const i of cn)if(typeof r[i]=="function"){let s;try{s=r[i](e)}catch{s=Uc[i]}r[i]=s===void 0?void 0:!!s}for(const i of hn)Array.isArray(r[i])&&(r[i]=r[i].map(s=>pn(e,s)));return r}function fn(e){return!!e&&typeof e=="object"&&Object.values(e).some(Nt)}function Je(e,t){return fn(t)?Object.fromEntries(Object.entries(t).map(([r,i])=>[r,pn(e,i)])):t}var Vc=new Set(["application/ecmascript","application/javascript","application/x-ecmascript","application/x-javascript","text/ecmascript","text/javascript","text/javascript1.0","text/javascript1.1","text/javascript1.2","text/javascript1.3","text/javascript1.4","text/javascript1.5","text/jscript","text/livescript","text/x-ecmascript","text/x-javascript"]);function Tt(e){const t=e.split(";")[0].trim().toLowerCase();return/^[^\s/]+\/[^\s/]+$/.test(t)&&!Vc.has(t)}var Ze=new WeakMap,gn=["datapending","datachange","dataerror","datarelease"],vn=["contenteditable","lang","shared","id","standalone"];function Mt(e){for(let t=e;t;){const r=t.closest("[lang]");if(r)return r.getAttribute("lang")??"";const i=t.getRootNode();t=i instanceof ShadowRoot?i.host:null}return""}var Hc=class{constructor(e,t={}){this.host=e,this.callbacks=t}#e;#t;#r;#o=new Set;#n;get lang(){return this.callbacks.language?.()??Mt(this.host)}get editable(){return this.callbacks.editable?.()??this.host.isContentEditable}get standalone(){return this.host.getAttribute("standalone")}set standalone(e){e===null?this.host.removeAttribute("standalone"):this.host.setAttribute("standalone",e)}getSnapshot=()=>{const e=this.dataBlock,t=this.#n,r=Object.fromEntries((this.callbacks.attributes?.()??[]).map(o=>[o,this.host.getAttribute(o)])),i=t&&Object.keys(r).length===Object.keys(t.attributes).length&&Object.entries(r).every(([o,a])=>t.attributes[o]===a),s={editable:this.editable,lang:this.lang,standalone:this.standalone,attributes:i?t.attributes:Object.freeze(r),data:e?.textContent??null,dataType:this.#m(e),dataBlock:e,dataSlot:e?.getAttribute("slot")??null,dataMode:this.#h,dataReady:this.#E(e),dataError:this.#p};return t&&Object.entries(s).every(([o,a])=>t[o]===a)?t:this.#n=Object.freeze(s)};subscribe=e=>(this.#o.add(e),()=>{this.#o.delete(e)});#i(e,t){this.callbacks.update?.(e,t),this.#o.forEach(r=>r())}attributeChanged(e,t,r){t!==r&&(e==="lang"||e==="contenteditable"?(this.contextChanged(),this.callbacks.attributes?.().includes(e)&&this.#i(e,t)):e==="shared"||e==="id"?(this.#d=null,this.host.isConnected?this.#v():this.callbacks.attributes?.().includes(e)&&this.#i(e,t)):this.#i(e,t))}contextChanged(){const e=this.lang,t=this.editable;if(e!==this.#t){const r=this.#t;this.#t=e,this.#i("lang",r)}if(t!==this.#r){const r=this.#r;this.#r=t,this.#i("editable",r)}}get dataBlock(){const e=Array.from(this.host.children).filter(t=>t.namespaceURI==="http://www.w3.org/1999/xhtml"&&t.localName==="script"&&Tt(t.type)&&!t.hasAttribute("src"));return e.find(t=>this.#s(t))??e[0]??null}#s(e){return!!e&&e.getAttribute("slot")==="data"&&["application/json","application/xml"].includes(e.type)}#a(e){return JSON.stringify([this.host.ownerDocument.documentElement.id,this.host.id,this.host.getAttribute("shared"),e?.type,e?.getAttribute("slot"),...Array.from(this.host.childNodes).filter(t=>t.nodeType===7&&t.nodeName==="ww-grouping").map(t=>t.nodeValue)])}get data(){return this.dataBlock?.textContent??null}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#m(this.dataBlock)}#m(e){return e?.type??this.host.constructor.dataType}#u;#f;#d=null;#C;#c=!1;#g;#h="local";#l=!1;#b;#p=null;get dataReady(){return this.#E(this.dataBlock)}#E(e){if(!this.host.isConnected)return!1;if(!this.#s(e))return!0;const t=this.#a(e);return e===this.#u&&this.#f===t&&(!this.#c||e===this.#d&&this.#C===t)}#y(e=this.dataBlock){return{block:e,mode:this.#h}}#v(){if(!(!this.host.isConnected||this.#l)){this.#l=!0;try{const e=this.dataBlock,t=this.#a(e);if(e!==this.#u||t!==this.#f){if(this.#u=e,this.#f=t,this.#d=null,this.#p=null,this.#c=!1,this.#h="local",this.#s(e)){const r=this.host.ownerDocument.defaultView?.CustomEvent??CustomEvent,i=new r("datarequest",{bubbles:!0,cancelable:!0});e.dispatchEvent(i)||(this.#c=!0)}this.#c||this.#w("local")}else!this.#c&&this.data!==this.#g&&this.#w("local");this.#i("data")}finally{this.#l=!1}}}#w(e){this.#h=e,this.#d=this.dataBlock,this.#C=this.#a(this.#d),this.#g=this.data,this.#p=null,this.callbacks.dataChanged?.(this.data,this.#y()),this.#i("data")}#A=e=>{const t=this.dataBlock;if(!this.host.isConnected||!t||e.target!==t||!this.#s(t))return;if(e.type==="datarelease"){this.#u=void 0,this.#v();return}const r=e.detail;this.#c=!0,this.#u=t,this.#f=this.#a(t),r?.mode?this.#h=r.mode:this.#h==="local"&&(this.#h=this.host.hasAttribute("shared")?this.host.getAttribute("shared")==="group"?"group":"all":"individual"),e.type==="datachange"?this.#w(this.#h):(e.type==="datapending"?(this.#d=null,this.#p=null,this.callbacks.dataPending?.(this.#y(t))):(this.#p=new Error(r?.message??"Widget data is unavailable"),this.callbacks.dataError?.(this.#p,this.#y(t))),this.#i("data"))};setData(e,t,r={}){if(!Tt(e))throw new TypeError(`'${e}' is not a data block type`);if(Object.keys(r).some(a=>a.toLowerCase()==="src"))throw new TypeError("Data blocks cannot have src");this.#v();const i=this.dataBlock;if(i&&this.#c&&!this.dataReady)throw new DOMException("Wait for the current data scope to become ready","InvalidStateError");const s=e==="application/json"?t.replace(/</g,"\\u003c"):t;if(/<\/script[\s/>]/i.test(s))throw new TypeError("Data blocks cannot contain a closing script tag");const o=i??this.host.ownerDocument.createElement("script");for(const[a,n]of Object.entries(r))o.setAttribute(a,n);o.type=e,o.textContent=s,i||this.host.append(o),this.#i("data")}connect(){const{host:e}=this;if(this.#e)return;const t=this.#e=e.ownerDocument,r=t.defaultView?.MutationObserver??MutationObserver;let i=Ze.get(t);if(!i){const o=new Set,a=new r(()=>o.forEach(n=>n.contextChanged()));a.observe(t.documentElement,{attributes:!0,attributeFilter:["lang","contenteditable"],subtree:!0}),i={runtimes:o,observer:a},Ze.set(t,i)}i.runtimes.add(this),this.#t=void 0,this.contextChanged();const s=t.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const o of gn)s.addEventListener.call(e,o,this.#A);this.#b=new r(()=>this.#v()),this.#b.observe(e,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["type","src","slot"]}),this.#u=void 0,this.#v()}disconnect(){const e=this.#e;if(!e)return;this.#e=void 0,this.#b?.disconnect(),this.#b=void 0;const t=e.defaultView?.EventTarget.prototype??EventTarget.prototype;for(const i of gn)t.removeEventListener.call(this.host,i,this.#A);this.#d=null;const r=Ze.get(e);r?.runtimes.delete(this),r&&!r.runtimes.size&&(r.observer.disconnect(),Ze.delete(e))}},ue=Ve(class extends He{constructor(e){if(super(e),e.type!==V.PROPERTY&&e.type!==V.ATTRIBUTE&&e.type!==V.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Qa(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===M||t===b)return t;const r=e.element,i=e.name;if(e.type===V.PROPERTY){if(t===r[i])return M}else if(e.type===V.BOOLEAN_ATTRIBUTE){if(!!t===r.hasAttribute(i))return M}else if(e.type===V.ATTRIBUTE&&r.getAttribute(i)===t+"")return M;return tn(e),t}}),mn=(e,t,r)=>{const i=new Map;for(let s=t;s<=r;s++)i.set(e[s],s);return i},Lt=Ve(class extends He{constructor(e){if(super(e),e.type!==V.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,r){let i;r===void 0?r=t:t!==void 0&&(i=t);const s=[],o=[];let a=0;for(const n of e)s[a]=i?i(n,a):a,o[a]=r(n,a),a++;return{values:o,keys:s}}render(e,t,r){return this.dt(e,t,r).values}update(e,[t,r,i]){const s=Fc(e),{values:o,keys:a}=this.dt(t,r,i);if(!Array.isArray(s))return this.ut=a,o;const n=this.ut??=[],u=[];let d,g,l=0,c=s.length-1,h=0,m=o.length-1;for(;l<=c&&h<=m;)if(s[l]===null)l++;else if(s[c]===null)c--;else if(n[l]===a[h])u[h]=te(s[l],o[h]),l++,h++;else if(n[c]===a[m])u[m]=te(s[c],o[m]),c--,m--;else if(n[l]===a[m])u[m]=te(s[l],o[m]),Ee(e,u[m+1],s[l]),l++,m--;else if(n[c]===a[h])u[h]=te(s[c],o[h]),Ee(e,s[l],s[c]),c--,h++;else if(d===void 0&&(d=mn(a,h,m),g=mn(n,l,c)),d.has(n[l]))if(d.has(n[c])){const y=g.get(a[h]),A=y!==void 0?s[y]:null;if(A===null){const _=Ee(e,s[l]);te(_,o[h]),u[h]=_}else u[h]=te(A,o[h]),Ee(e,s[l],A),s[y]=null;h++}else Pt(s[c]),c--;else Pt(s[l]),l++;for(;h<=m;){const y=Ee(e,u[m+1]);te(y,o[h]),u[h++]=y}for(;l<=c;){const y=s[l++];y!==null&&Pt(y)}return this.ut=a,tn(e,u),M}}),bn={};p(bn,{compatibleControl:()=>xn,formatWidgetDuration:()=>yn,isRecord:()=>N,isWidgetFileFormat:()=>Jc,localizedText:()=>kn,matchesWidgetFileFormat:()=>Zc,parseWidgetDuration:()=>_n,readWidgetOption:()=>r0,validWidgetOptionValue:()=>i0,widgetActionRows:()=>o0,widgetActionState:()=>Qc,widgetConversionMethod:()=>a0,widgetDeclarations:()=>t0,widgetOptionAttribute:()=>En,widgetOptionAttributeValue:()=>e0,widgetOptionControls:()=>qc,widgetOptionDeclaration:()=>Dn,widgetOptionGroupState:()=>Xc,widgetOptionState:()=>$n,widgetOptionType:()=>Cn,widgetOptionTypes:()=>wn,widgetOptionValue:()=>ce,widgetReferenceOption:()=>s0,widgetTreeLeaves:()=>Xe});var wn=["boolean","string","number","date","datetime-local","email","password","tel","time","url","object","array","color","media","select","reference"],qc=["input","range","duration","language","checkbox","switch","select","radio","segmented","tree"],Gc=/^\.[a-z0-9][a-z0-9_-]*(?:\.[a-z0-9][a-z0-9_-]*)*$/i,Kc=/^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;function Jc(e){return typeof e=="string"&&(Gc.test(e)||Kc.test(e))}function Zc(e,t){const r=t.toLowerCase();return r.startsWith(".")?e.name.toLowerCase().endsWith(r):e.type.split(";",1)[0].trim().toLowerCase()===r}function yn(e){if(!Number.isFinite(e)||e<0)return"";const[t,r=""]=e.toFixed(9).split("."),i=Number(t),s=Math.floor(i/3600),o=Math.floor(i/60)%60,a=r.replace(/0+$/,"");return`${s?`${s}:${String(o).padStart(2,"0")}`:o}:${String(i%60).padStart(2,"0")}${a?`.${a}`:""}`}function _n(e){const t=e.trim().split(":");if(t.length>3||!t.every((s,o)=>(o===t.length-1?/^\d+(?:\.\d+)?$/:/^\d+$/).test(s)))return;const r=t.map(Number);if(r.slice(1).some(s=>s>=60))return;const i=r.reduce((s,o)=>s*60+o,0);return Number.isFinite(i)?i:void 0}var N=e=>!!e&&typeof e=="object"&&!Array.isArray(e),le=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0,de=e=>typeof e=="string"?e:void 0,O=(e,t)=>{if(typeof e=="string")return e;if(!N(e))return;const r=Object.entries(e).filter(i=>typeof i[1]=="string");return kn(Object.fromEntries(r),t)},zt=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replaceAll(/[-_]+/g," ").replace(/^\w/,t=>t.toUpperCase());function Cn(e){return e===Boolean?"boolean":e===Number?"number":e===Array?"array":e===Object?"object":e===String||e===void 0?"string":wn.includes(e)?e:"string"}function En(e,t){return t.attribute===!1?null:typeof t.attribute=="string"?t.attribute:e.toLowerCase()}function ce(e,t=0){return e==null||t>8?null:typeof e=="string"||typeof e=="boolean"?e:typeof e=="number"?Number.isFinite(e)?e:null:Array.isArray(e)?e.slice(0,1e3).map(r=>ce(r,t+1)):N(e)&&Object.getPrototypeOf(e)===Object.prototype||N(e)&&Object.getPrototypeOf(e)===null?Object.fromEntries(Object.entries(e).slice(0,1e3).map(([r,i])=>[r,ce(i,t+1)])):null}var An=(e,t)=>({...e.hidden===!0?{hidden:!0}:{},...e.disabled===!0?{disabled:!0}:{},...O(e.disabledReason,t)?{disabledReason:O(e.disabledReason,t)}:{}});function Xc(e,t,r){const i=N(t)?t:{};return{name:e,label:O(i.label,r)??zt(e),...O(i.description,r)?{description:O(i.description,r)}:{},...i.collapsible===!0?{collapsible:!0}:{},...i.collapsed===!0?{collapsed:!0}:{},...i.advanced===!0?{advanced:!0}:{}}}var xn=(e,t,r)=>e==="boolean"?t==="checkbox"||t==="switch":e==="string"?t==="language":e==="number"?t==="input"||t==="range"||t==="duration":e==="select"?t==="select"||r===!0&&t==="tree"||!r&&(t==="radio"||t==="segmented"):!1;function Yc(e,t){const r=new Set;let i=1e3;const s=(o,a=0)=>a>8?[]:o.slice(0,Math.max(0,i)).flatMap(n=>{if(i--<=0||!N(n))return[];const u=O(n.label,t)??de(n.value)??"Group",d=O(n.description,t),g={label:u,...d?{description:d}:{}};if(Array.isArray(n.children)){const l=s(n.children,a+1);return l.length?[{...g,children:l}]:[]}return typeof n.value!="string"||r.has(n.value)?[]:(r.add(n.value),[{...g,value:n.value}])});return s(e)}function Xe(e){return e.flatMap(t=>t.children?Xe(t.children):typeof t.value=="string"?[{value:t.value,label:t.label,...t.description?{description:t.description}:{}}]:[])}function $n(e,t,r,i){const s=N(t)?t:{},o=Cn(s.type),a=o==="select"&&s.multiple===!0&&s.control==="tree"?Yc(Array.isArray(s.options)?s.options:[],i):void 0,n=a?Xe(a):Array.isArray(s.options)?s.options.flatMap(d=>N(d)&&typeof d.value=="string"?[{value:d.value,label:O(d.label,i)??d.value,...O(d.description,i)?{description:O(d.description,i)}:{}}]:[]):void 0,u={...An(s,i),name:e,type:o,label:O(s.label,i)??zt(e),attribute:En(e,s),value:ce(r),...o==="boolean"&&s.attribute!==!1&&s.inverted===!0?{inverted:!0}:{},description:O(s.description,i),placeholder:O(s.placeholder,i),multiline:s.multiline===!0||void 0,min:le(s.min),max:le(s.max),step:le(s.step),pattern:de(s.pattern),minlength:le(s.minlength),maxlength:le(s.maxlength),swatches:Array.isArray(s.swatches)?s.swatches.filter(d=>typeof d=="string"):void 0,media:o==="media"&&(s.media==="image"||s.media==="audio"||s.media==="video")?s.media:void 0,accept:o==="media"?de(s.accept):void 0,multiple:s.multiple===!0||void 0,choices:n,tree:a,selector:o==="reference"?de(s.selector):void 0,excludeSelf:o==="reference"&&typeof s.excludeSelf=="boolean"?s.excludeSelf:void 0,group:de(s.group),control:xn(o,s.control,s.multiple)?s.control:void 0,unit:de(s.unit),steps:o==="number"&&Array.isArray(s.steps)?[...new Set(s.steps.filter(d=>le(d)!==void 0))].sort((d,g)=>d-g):void 0,readOnly:s.readOnly===!0||void 0};return Object.fromEntries(Object.entries(u).filter(([,d])=>d!==void 0))}function Qc(e,t,r){const i=N(t)?t:{},s=O(i.description,r);return{name:e,label:O(i.label,r)??zt(e),...s?{description:s}:{},...An(i,r),...typeof i.group=="string"?{group:i.group}:{},...typeof i.buttonGroup=="string"?{buttonGroup:i.buttonGroup}:{},...typeof i.icon=="string"?{icon:i.icon}:{},...i.intent==="default"||i.intent==="danger"?{intent:i.intent}:{},...O(i.confirm,r)?{confirm:O(i.confirm,r)}:{},...N(i.input)&&i.input.type==="file"?{input:{type:"file",...typeof i.input.accept=="string"?{accept:i.input.accept}:{},...i.input.multiple===!0?{multiple:!0}:{}}}:{}}}function e0(e,t,r=!1,i=!1){return e==="boolean"?t===!i?"":null:t===null||t===""?null:e==="object"||e==="array"||e==="select"&&r?JSON.stringify(t):String(t)}function kn(e,t){if(typeof e=="string")return e;if(!e)return;const r=t.toLowerCase(),i=Object.keys(e).find(a=>a.toLowerCase()===r),s=r.split("-")[0],o=Object.keys(e).find(a=>a.toLowerCase()===s);return i&&e[i]||o&&e[o]||e._}function t0(e,t){const r=i=>{try{const s=e[i],o=N(s)?s:e.constructor[i];return N(o)?i==="convertFrom"||i==="convertTo"?o:Je(e,o)??{}:{}}catch{return{}}};return t==="options"?{...r("dynamicOptions"),...r(t)}:r(t)}function Dn(e,t,r){if(!N(r)||typeof r.attribute=="string"||r.attribute===!1)return r;let i;try{i=e.constructor.elementProperties}catch{return r}const s=i instanceof Map?i.get(t):void 0;return N(s)?typeof s.attribute=="string"||s.attribute===!1?{...r,attribute:s.attribute}:s.state===!0?{...r,attribute:!1}:r:r}function r0(e,t,r,i){const s=Dn(e,t,r);let o=null;try{o=e[t]}catch{}const a=$n(t,s,o,i);if(a.inverted&&a.attribute!==null)return{...a,value:!e.hasAttribute(a.attribute)};if(o!==void 0||a.attribute===null)return a;const n=e.getAttribute(a.attribute),u=a.type==="boolean"?n!==null:a.type==="number"&&n!==null?Number(n):n;return{...a,value:ce(u)}}function i0(e,t,r){if(t===null||t==="")return!0;if(e.type==="boolean")return typeof t=="boolean";if(e.type==="number")return typeof t=="number"&&Number.isFinite(t)&&(e.control!=="duration"||t>=0)&&(e.min===void 0||t>=e.min)&&(e.max===void 0||t<=e.max)&&(!e.steps?.length||e.steps.includes(t))&&(e.control!=="duration"||!e.step||e.step<=0||Math.abs((t-(e.min??0))/e.step-Math.round((t-(e.min??0))/e.step))<1e-7);if(e.type==="reference")return typeof t=="string"&&!!e.choices?.some(i=>i.value===t);if(e.type==="select"){let i=null;if(e.control==="tree")try{i=r[e.name]}catch{return!1}const s=o=>typeof o=="string"&&(e.control==="tree"?!!e.choices?.some(a=>a.value===o)||Array.isArray(i)&&i.includes(o):!e.choices?.length||e.choices.some(a=>a.value===o));return e.multiple?Array.isArray(t)&&t.every(s):s(t)}return!0}function s0(e,t,r,i,s=r){if(t.type!=="reference")return t;const o=new Map;s.querySelectorAll("[id]").forEach(a=>{a.id&&o.set(a.id,(o.get(a.id)??0)+1)});try{const a=Array.from(r.querySelectorAll(t.selector??"*")).flatMap(n=>{if(!i(n)||!n.id||o.get(n.id)!==1||t.excludeSelf!==!1&&n===e)return[];const u=n.getAttribute("aria-label")||n.getAttribute("title")||n.localName;return[{value:n.id,label:`${u} #${n.id}`}]});return{...t,choices:a,...typeof t.value=="string"&&t.value&&!a.some(n=>n.value===t.value)?{referenceMissing:!0}:{}}}catch{return{...t,choices:[],disabled:!0,disabledReason:"Invalid reference selector"}}}function o0(e){const t=[];for(const r of e){const i=t.at(-1);r.buttonGroup&&i?.[0].buttonGroup===r.buttonGroup?i.push(r):t.push([r])}return t}function a0(e,t){try{const r=typeof t=="string"?e[t]:t;return typeof r=="function"?r:void 0}catch{return}}var n0=[{code:"en-US",name:"English (US)"},{code:"en-GB",name:"English (UK)"},{code:"en-CA",name:"English (Canada)"},{code:"en-AU",name:"English (Australia)"},{code:"en-IN",name:"English (India)"},{code:"ar",name:"Arabic"},{code:"bg",name:"Bulgarian"},{code:"cs",name:"Czech"},{code:"da",name:"Danish"},{code:"nl",name:"Dutch"},{code:"et",name:"Estonian"},{code:"fi",name:"Finnish"},{code:"el",name:"Greek"},{code:"hu",name:"Hungarian"},{code:"ga",name:"Irish"},{code:"it",name:"Italian"},{code:"lv",name:"Latvian"},{code:"lt",name:"Lithuanian"},{code:"mt",name:"Maltese"},{code:"pl",name:"Polish"},{code:"ro",name:"Romanian"},{code:"ru",name:"Russian"},{code:"sk",name:"Slovak"},{code:"sl",name:"Slovenian"},{code:"sv",name:"Swedish"},{code:"tr",name:"Turkish"},{code:"uk",name:"Ukrainian"},{code:"sq",name:"Albanian"},{code:"mk",name:"Macedonian"},{code:"is",name:"Icelandic"},{code:"eu",name:"Basque"},{code:"gl",name:"Galician"},{code:"cy",name:"Welsh"},{code:"lb",name:"Luxembourgish"},{code:"he",name:"Hebrew"},{code:"be",name:"Belarusian"},{code:"la",name:"Latin"},{code:"hr",name:"Croatian"},{code:"sr-Cyrl",name:"Serbian (Cyrillic)"},{code:"sr-Latn",name:"Serbian (Latin)"},{code:"bs",name:"Bosnian"},{code:"cnr",name:"Montenegrin"},{code:"nb",name:"Norwegian Bokm\xE5l"},{code:"nn",name:"Norwegian Nynorsk"},{code:"ca",name:"Catalan"},{code:"pt-PT",name:"Portuguese (Portugal)"},{code:"pt-BR",name:"Portuguese (Brazil)"},{code:"de-DE",name:"German (Germany)"},{code:"de-AT",name:"German (Austria)"},{code:"de-CH",name:"German (Switzerland)"},{code:"fr-FR",name:"French (France)"},{code:"fr-CA",name:"French (Canada)"},{code:"fr-BE",name:"French (Belgium)"},{code:"fr-CH",name:"French (Switzerland)"},{code:"es-ES",name:"Spanish (Spain)"},{code:"es-419",name:"Spanish (Latin America)"},{code:"zh-Hans",name:"Chinese (Simplified)"},{code:"zh-Hant",name:"Chinese (Traditional)"},{code:"ko",name:"Korean"},{code:"ja",name:"Japanese"},{code:"fa-IR",name:"Persian (Iran)"},{code:"fa-AF",name:"Dari"},{code:"ps",name:"Pashto"},{code:"hi",name:"Hindi"},{code:"id",name:"Indonesian"},{code:"ms",name:"Malay"},{code:"jv",name:"Javanese"},{code:"tl",name:"Tagalog"},{code:"mn",name:"Mongolian"},{code:"bn-BD",name:"Bangla (Bangladesh)"},{code:"bn-IN",name:"Bangla (India)"},{code:"pa-Guru",name:"Punjabi (Gurmukhi)"},{code:"pa-Arab",name:"Punjabi (Arabic)"},{code:"gu",name:"Gujarati"},{code:"mr",name:"Marathi"},{code:"te",name:"Telugu"},{code:"ur",name:"Urdu"},{code:"kn",name:"Kannada"},{code:"or",name:"Odia"},{code:"ne",name:"Nepali"},{code:"si",name:"Sinhala"},{code:"ta",name:"Tamil"},{code:"ml",name:"Malayalam"},{code:"my",name:"Burmese"},{code:"th",name:"Thai"},{code:"lo",name:"Lao"},{code:"vi",name:"Vietnamese"},{code:"km",name:"Khmer"},{code:"kk-Cyrl",name:"Kazakh (Cyrillic)"},{code:"kk-Latn",name:"Kazakh (Latin)"},{code:"ky",name:"Kyrgyz"},{code:"uz-Latn",name:"Uzbek (Latin)"},{code:"uz-Cyrl",name:"Uzbek (Cyrillic)"},{code:"tg",name:"Tajik"},{code:"tk",name:"Turkmen"},{code:"dv",name:"Divehi"},{code:"ka",name:"Georgian"},{code:"hy",name:"Armenian"},{code:"hyw",name:"Western Armenian"},{code:"az-Latn",name:"Azerbaijani (Latin)"},{code:"tpi",name:"Tok Pisin"}],u0=new Intl.DisplayNames(["en"],{type:"language",fallback:"none"}),Bn=e=>e.toLocaleLowerCase("en").replaceAll(/[^\p{L}\p{N}]+/gu,"");function Sn(e){try{return new Intl.Locale(e).language}catch{return""}}function l0(e){const t=new Intl.DisplayNames([e],{type:"language",fallback:"none"});return t.resolvedOptions().locale.split("-")[0]===e.split("-")[0]?t.of(e):void 0}var Ye=[...n0].sort((e,t)=>e.name.localeCompare(t.name,"en",{sensitivity:"base"})).map(({code:e,name:t})=>{const r=l0(e),i=r&&Bn(r)!==Bn(t)&&!e.startsWith("en-")?`${t} (${r})`:t;return{value:e,label:i,description:e}}),d0=new Map(Ye.map(e=>[e.value,Sn(e.value)]));function c0(e=globalThis.navigator?.languages??[]){const t=new Set(e.map(Sn)),r=[],i=[];for(const s of Ye)(t.has(d0.get(s.value))?r:i).push(s);return!r.length||!i.length?Ye:[...r,{...i[0],dividerBefore:!0},...i.slice(1)]}function h0(e){const t=Ye.find(r=>r.value.toLowerCase()===e.toLowerCase());if(t)return t.label;try{return u0.of(e)??e}catch{return e}}var p0=globalThis.HTMLElement??class{},f0=class Iu extends p0{static observedAttributes=["label","value","placeholder","disabled"];#e;#t;#r;#o=new Map;constructor(){super();const t=this.attachShadow({mode:"open",delegatesFocus:!0}),r=this.ownerDocument,i=r.createElement("style");i.textContent=`
      :host {display: inline-block; max-inline-size: 100%;}
      :host([hidden]) {display: none;}
      select {box-sizing: border-box; max-inline-size: 100%; font: inherit;}
    `,this.#e=r.createElement("select"),this.#e.setAttribute("part","control"),this.#t=r.createElement("option"),this.#t.value="",this.#r=r.createElement("option"),this.#e.append(this.#t);for(const{value:s,label:o}of c0(r.defaultView?.navigator.languages)){const a=r.createElement("option");a.value=s,a.textContent=o,this.#o.set(s.toLowerCase(),s),this.#e.append(a)}this.#e.addEventListener("change",s=>{s.stopPropagation(),!this.disabled&&(this.value=this.#e.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),t.append(i,this.#e)}get label(){return this.getAttribute("label")??"Language"}set label(t){this.setAttribute("label",t)}get value(){return this.getAttribute("value")??""}set value(t){t?this.setAttribute("value",t):this.removeAttribute("value")}get placeholder(){return this.getAttribute("placeholder")??"Inherit language"}set placeholder(t){t===void 0?this.removeAttribute("placeholder"):this.setAttribute("placeholder",t)}get disabled(){return this.hasAttribute("disabled")}set disabled(t){this.toggleAttribute("disabled",t)}connectedCallback(){for(const t of Iu.observedAttributes){if(!Object.hasOwn(this,t))continue;const r=Reflect.get(this,t);Reflect.deleteProperty(this,t),Reflect.set(this,t,r)}this.#e.setAttribute("aria-label",this.label),this.#e.disabled=this.disabled,this.#t.textContent=this.placeholder,this.#n()}attributeChangedCallback(t,r,i){r!==i&&(t==="value"?this.#n():t==="label"?this.#e.setAttribute("aria-label",this.label):t==="disabled"?this.#e.disabled=this.disabled:t==="placeholder"&&(this.#t.textContent=this.placeholder))}#n(){const t=this.value,r=this.#o.get(t.toLowerCase());t&&!r?(this.#r.value=t,this.#r.textContent=h0(t),this.#t.after(this.#r)):this.#r.remove(),this.#e.value=r??t}};function g0(){const e=globalThis.customElements;e&&!e.get("ww-language-picker")&&e.define("ww-language-picker",f0)}var jn=W`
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

`;function v0(e,t){if(e.type==="boolean")return t.checked;if(e.type==="select"&&e.multiple)return Array.from(t.selectedOptions,r=>r.value);if(e.type==="number"){if(!t.value.trim())return null;if(e.control!=="duration")return Number(t.value);const r=_n(t.value),i=e.step&&e.step>0?(r-(e.min??0))/e.step:0;if(r===void 0||e.min!==void 0&&r<e.min||e.max!==void 0&&r>e.max||Math.abs(i-Math.round(i))>1e-7){t.setCustomValidity("Enter a duration in seconds, m:ss, or h:mm:ss within the allowed range and step"),t.reportValidity();return}return r}if(e.type==="object"||e.type==="array"){if(!t.value.trim())return null;try{return ce(JSON.parse(t.value))}catch{t.setCustomValidity("Enter valid JSON"),t.reportValidity();return}}return t.value}function Pn(e,t,r="",i){if(e.hidden)return b;const s=!!(e.disabled||e.readOnly),o=c=>{s||t(e.name,c)},a=c=>{if(s)return;const h=c.currentTarget;if("setCustomValidity"in h&&h.setCustomValidity(""),"checkValidity"in h&&!h.checkValidity()){h.reportValidity();return}const m=v0(e,h);m!==void 0&&o(m)},n=v`${e.description?v`<span class="develop-field-help">${e.description}</span>`:b}
    ${e.disabledReason&&s?v`<span class="develop-field-help">${e.disabledReason}</span>`:b}`,u=e.unit?v`<span class="widget-option-unit">${e.unit}</span>`:b,d=i?.label??v`<span class="develop-field-label" id=${`widget-${r}${e.name}`}>${e.label}</span>`;if(e.type==="boolean")return v`
    <label class="develop-field widget-option-checkbox" title=${e.disabledReason??e.description??""}>
      <input type="checkbox" class=${e.control==="switch"?"editor-switch":b} role=${e.control==="switch"?"switch":b}
        .checked=${e.value===!0} ?disabled=${s} @change=${a} />
      <span class="develop-field-label">${e.label}</span>${u}
    </label>${n}
  `;const g=e.value===null?"":typeof e.value=="object"?JSON.stringify(e.value,void 0,2):String(e.value);if(e.type==="select"&&e.control==="tree"){const c=new Set(Array.isArray(e.value)?e.value.filter(A=>typeof A=="string"):[]),h=(A,_)=>{const $=new Set(c);for(const T of A)_?$.add(T):$.delete(T);o([...$])},m=(A,_,$)=>{const T=Xe(A).map(L=>L.value),j=T.filter(L=>c.has(L)).length;return v`<label><input type="checkbox" data-tree-group=${$??b} ?data-tree-select-all=${$===void 0}
        .checked=${T.length>0&&j===T.length} .indeterminate=${j>0&&j<T.length}
        ?disabled=${s||!T.length} @click=${L=>L.stopPropagation()}
        @change=${L=>h(T,L.currentTarget.checked)} />${_}</label>`},y=A=>v`<ul>${A.map(_=>v`<li>
      ${_.children?v`<details><summary>${m(_.children,_.label,_.label)}</summary>
        ${y(_.children)}</details>`:v`<label title=${_.description??""}>
        <input type="checkbox" data-value=${_.value} .checked=${c.has(_.value)} ?disabled=${s}
          @change=${$=>h([_.value],$.currentTarget.checked)} />${_.label}</label>`}
    </li>`)}</ul>`;return v`<div class="develop-field widget-option-field">${d}
      <div class="widget-option-tree" role="group" aria-label=${e.label}>
        ${m(e.tree??[],"Select all")}${y(e.tree??[])}
      </div>${n}</div>`}if(e.type==="select"&&(e.control==="radio"||e.control==="segmented")){const c=`widget-${r}${e.name}`;return v`<div class="develop-field widget-option-field">
      ${d}
      <div class=${e.control==="segmented"?"choice-group widget-option-segmented":"widget-option-radios"}
        style=${e.control==="segmented"?`--choice-columns: ${Math.max(1,Math.min(4,e.choices?.length??1))}`:b}
        role="group" aria-labelledby=${c}>
        ${(e.choices??[]).map(h=>e.control==="radio"?v`
          <label><input type="radio" name=${c} value=${h.value} .checked=${e.value===h.value}
            ?disabled=${s} @change=${()=>o(h.value)} />${h.label}</label>`:v`
          <button type="button" aria-pressed=${e.value===h.value} title=${h.description??h.label}
            ?disabled=${s} @click=${()=>o(h.value)}>${h.label}</button>`)}
      </div>${u}${n}
    </div>`}let l;if(e.type==="number"&&e.control==="duration")l=v`<input type="text" data-duration aria-label=${e.label} inputmode="decimal" .value=${typeof e.value=="number"?yn(e.value):""}
      placeholder=${e.placeholder??"m:ss"} min=${e.min??0} max=${e.max??b} step=${e.step??b}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${a} />`;else if(e.type==="reference"||e.type==="select"){const c=e.choices??[],h=!!(g&&!c.some(m=>m.value===g));l=i?v`<style-combobox .label=${e.label} .editable=${!1} .disabled=${s}
      .multiple=${!!e.multiple} .values=${Array.isArray(e.value)?e.value.map(String):[]}
      .value=${g} .placeholder=${e.placeholder??"Default"}
      .options=${[...e.multiple?[]:[{value:"",label:"Default"}],...!e.multiple&&h?[{value:g,label:e.type==="reference"?`Missing reference: #${g}`:g,disabled:e.type==="reference"}]:[],...c]}
      @combobox-change=${m=>{if(m.stopPropagation(),e.type==="reference"&&m.detail.value&&!c.some(A=>A.value===m.detail.value))return;const y=m.detail.values??[];e.multiple?o(c.length?y.filter(A=>c.some(_=>_.value===A)):y):o(m.detail.value||null)}}></style-combobox>`:v`<select aria-label=${e.label} ?multiple=${e.multiple} ?disabled=${s} @change=${a}>
      ${e.multiple?b:v`<option value="" .selected=${!g}>${e.placeholder??"Default"}</option>`}
      ${!e.multiple&&h?v`<option .value=${g} .selected=${!0} ?disabled=${e.type==="reference"}>${e.type==="reference"?`Missing reference: #${g}`:g}</option>`:b}
      ${c.map(m=>v`<option .value=${m.value}
        .selected=${Array.isArray(e.value)?e.value.includes(m.value):m.value===g}>${m.label}</option>`)}
    </select>`}else if(e.type==="number"&&e.control==="range"){const c=[...new Set(e.steps??[])].sort((y,A)=>y-A).filter(y=>(e.min===void 0||y>=e.min)&&(e.max===void 0||y<=e.max)),h=c.length>0,m=typeof e.value=="number"?e.value:e.min??c[0]??0;l=v`<input type="range" aria-label=${e.label} min=${h?0:e.min??0} max=${h?c.length-1:e.max??100}
      step=${h?1:e.step??1} .value=${String(h?Math.max(0,c.indexOf(m)):m)}
      aria-valuetext=${`${g}${e.unit?` ${e.unit}`:""}`} ?disabled=${s}
      @input=${y=>{const A=y.currentTarget;o(h?c[Number(A.value)]:Number(A.value))}} /><output>${g}</output>`}else if(i&&e.type==="number"&&e.control!=="input"){const c=e.steps?.length?e.steps:[e.min??0,(e.min??0)+(e.step??1),e.max??(e.min??0)+10*(e.step??1)],h=[...new Set(c)].filter(m=>(e.min===void 0||m>=e.min)&&(e.max===void 0||m<=e.max));l=v`<style-combobox .showValue=${!0} .label=${`${e.label}${e.unit?` (${e.unit})`:""}`} .value=${g}
      .unit=${e.unit??""} .disabled=${s} .placeholder=${e.placeholder??"Default"}
      .options=${h.map((m,y)=>({value:String(m),label:e.steps?.length?"Value":["Low","Medium","High"][y]}))}
      @combobox-change=${m=>{m.stopPropagation();const y=m.detail.value.trim(),A=Number(y),_=document.createElement("input");if(_.type="number",_.required=!0,e.min!==void 0&&(_.min=String(e.min)),e.max!==void 0&&(_.max=String(e.max)),_.step=e.step===void 0?"any":String(e.step),_.value=y,!y||Number.isFinite(A)&&_.checkValidity()&&(!e.steps?.length||e.steps.includes(A)))o(y?A:null);else{const $=m.currentTarget;$.value=g,$.close(!0)}}}></style-combobox>`}else e.type==="color"?l=i?v`<ribbon-combobox variant="color" .name=${`widget-${r}${e.name}`} .label=${e.label}
      .value=${i.safeColor(g)} .swatches=${e.swatches??[]} .disabled=${s}
      @ribbon-combobox-change=${c=>{c.stopPropagation(),o(c.detail.value||null)}}></ribbon-combobox>`:v`<input type="color" aria-label=${e.label} .value=${g}
      ?disabled=${s} @change=${a} />
      ${e.swatches?.length?v`<select aria-label=${`${e.label} presets`} ?disabled=${s} @change=${a}>
        <option value="" .selected=${!e.swatches.includes(g)}>Custom</option>
        ${e.swatches.map(c=>v`<option .value=${c} .selected=${c===g}>${c}</option>`)}
      </select>`:b}`:e.type==="media"?l=v`<div class="widget-option-media">
      <input type="url" aria-label=${e.label} .value=${g} placeholder=${e.placeholder??"https://\u2026"}
        ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${a} />
      <button type="button" class="widget-option-media-pick" ?disabled=${s}
        @click=${async c=>{const h=c.currentTarget,m=i?.pickMedia?await i.pickMedia(e):await on(h,{media:e.media,accept:e.accept});m!==null&&!s&&o(m)}}>Choose…</button>
      ${g&&!s?v`<button type="button" class="widget-option-media-clear" @click=${()=>o(null)}>Clear</button>`:b}
    </div>`:e.type==="object"||e.type==="array"?l=v`<textarea data-json aria-label=${e.label} spellcheck="false" .value=${g} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly} @change=${a}></textarea>`:e.type==="string"&&e.control==="language"?(g0(),l=v`<ww-language-picker .label=${e.label} .value=${g} .placeholder=${e.placeholder} .disabled=${s}
      @change=${c=>o(c.currentTarget.value||null)}></ww-language-picker>`):e.type==="string"&&e.multiline?l=v`<textarea aria-label=${e.label} .value=${g} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      minlength=${e.minlength??b} maxlength=${e.maxlength??b} @change=${a}></textarea>`:l=v`<input type=${e.type==="string"?"text":e.type} aria-label=${e.label} .value=${g} placeholder=${e.placeholder??""}
      ?disabled=${e.disabled} ?readonly=${e.readOnly}
      min=${e.min??b} max=${e.max??b} step=${e.step??(!i&&e.type==="number"?"any":b)}
      pattern=${e.pattern??b} minlength=${e.minlength??b} maxlength=${e.maxlength??b}
      @change=${a} />`;return v`<div class="develop-field widget-option-field">${d}
    <span class="widget-option-value">${l}${i&&e.type==="number"&&!e.control?b:u}</span>${n}</div>`}function On(e,t,r,i,s){const o=e.filter(d=>!d.hidden),a=t.filter(d=>!d.hidden);if(!o.length&&!a.length)return b;const n=d=>v`
    ${o.filter(g=>(g.group||void 0)===d).map(i)}
    ${s(a.filter(g=>(g.group||void 0)===d))}`,u=[...r];for(const d of[...o,...a])d.group&&!u.some(g=>g.name===d.group)&&u.push({name:d.group,label:d.group});return v`<div class="widget-options">${n()}
    ${Lt(u.filter(d=>[...o,...a].some(g=>g.group===d.name)),d=>d.name,d=>v`
      <section class="widget-option-group" data-group=${d.name}>
        ${d.collapsible||d.advanced?v`<details .open=${!d.collapsed&&!d.advanced}>
          <summary>${d.label}</summary>
          ${d.description?v`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${n(d.name)}</div>
        </details>`:v`<strong>${d.label}</strong>
          ${d.description?v`<p class="develop-field-help">${d.description}</p>`:b}
          <div class="widget-option-group-fields">${n(d.name)}</div>`}
      </section>`)}
  </div>`}var Fn=Object.defineProperty,m0=Object.getOwnPropertyDescriptor,b0=Object.getOwnPropertyNames,w0=Object.prototype.hasOwnProperty,y0=(e,t)=>{for(var r in t)Fn(e,r,{get:t[r],enumerable:!0})},Nn=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of b0(t))!w0.call(e,s)&&s!==r&&Fn(e,s,{get:()=>t[s],enumerable:!(i=m0(t,s))||i.enumerable});return e},Tn=(e,t,r)=>(Nn(e,t,"default"),r&&Nn(r,t,"default")),Mn={};y0(Mn,{BrowserWidgetResultStorage:()=>zn,HttpWidgetResultStorage:()=>Rn,LitElementWw:()=>Gn,WidgetDrawer:()=>E0,WidgetResultConflict:()=>he,effectAccepts:()=>Ic,hasShape:()=>Rc,isBoolean:()=>an,isDataBlockType:()=>Tt,isNumber:()=>Ge,isSeries:()=>nn,isString:()=>Ke,isTable:()=>un,renderWidgetOptionField:()=>Pn,renderWidgetOptions:()=>On,requestMedia:()=>on,resolveDeclarations:()=>Je,widgetOptionControlStyles:()=>jn,widgetResultEndpoint:()=>Wt});var k={};Tn(k,bn);var he=class extends Error{constructor(){super("A newer result is already saved.")}};function Qe(e){return e==="application/json"||e==="application/xml"}function Ln(e){if(e.type==="application/json")e.text.trim()&&JSON.parse(e.text);else{if(/<\/script[\s/>]/i.test(e.text))throw new Error("XML results cannot contain a closing script tag.");if(new DOMParser().parseFromString(e.text,"application/xml").getElementsByTagNameNS("http://www.mozilla.org/newlayout/xml/parsererror.xml","parsererror").length)throw new Error("The widget result must contain valid XML.")}}var zn=class{constructor(e,t){this.storage=e,this.key=t}async load(e){e.throwIfAborted();const t=this.storage.getItem(this.key);if(t===null)return null;const r=JSON.parse(t);if(!Qe(r?.type)||typeof r.text!="string")throw new Error("The browser result is invalid.");return{type:r.type,text:r.text,revision:t}}async save(e,t,r){if(r.throwIfAborted(),this.storage.getItem(this.key)!==t)throw new he;const i=JSON.stringify(e);return this.storage.setItem(this.key,i),i}};function Wt(e,t){const r=new URL(e,t);if(!["http:","https:"].includes(r.protocol)||r.username||r.password||r.hash)throw new Error("Enter an HTTP or HTTPS endpoint without credentials or a fragment.");return r}function Wn(e){const t=e.headers.get("ETag");return t&&/^"[!#-~\u0080-\u00ff]*"$/.test(t)?t:null}var Rn=class{constructor(e,t=globalThis.fetch.bind(globalThis)){this.request=t,this.endpoint=Wt(e.href,e.href)}endpoint;fetch(e,t){return this.request(this.endpoint.href,{...e,cache:"no-store",credentials:"same-origin",redirect:"error",signal:AbortSignal.any([t,AbortSignal.timeout(15e3)])})}async load(e){const t=await this.fetch({method:"GET",headers:{Accept:"application/json, application/xml"}},e);if(t.status===404)return null;if(t.status!==200)throw new Error(`Could not load the remote result (HTTP ${t.status}).`);const r=t.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();if(!Qe(r))throw new Error("The endpoint must return a JSON or XML result.");const i=Wn(t);if(!i)throw new Error("The endpoint must return a strong ETag.");return{type:r,text:await t.text(),revision:i}}async save(e,t,r){const i=await this.fetch({method:"PUT",headers:{"Content-Type":e.type,...t===null?{"If-None-Match":"*"}:{"If-Match":t}},body:e.text},r);if(i.status===412)throw new he;if(![200,201,204].includes(i.status))throw new Error(`Could not save the remote result (HTTP ${i.status}).`);const s=Wn(i);if(s)return s;const o=await this.load(r);if(o?.type===e.type&&o.text===e.text)return o.revision;throw new he}};function _0(e){const t=[];for(let o=e;o;){const a=o.getRootNode();if(o.id&&Array.from(a.querySelectorAll("[id]")).filter(n=>n.id===o.id).length===1)t.unshift(`#${o.id}`);else{const n=o.parentNode?.children;t.unshift(`${o.localName}:${n?Array.from(n).indexOf(o):0}`)}o.parentElement&&!t[0].startsWith("#")?o=o.parentElement:o="host"in a?a.host:null}const{origin:r,pathname:i,search:s}=new URL(e.ownerDocument.URL);return`webwriter:widget-result:${JSON.stringify([r,i,s,t])}`}function In(e){return Array.from(e.children).find(t=>t.localName==="script"&&t.namespaceURI==="http://www.w3.org/1999/xhtml"&&t.getAttribute("slot")==="data"&&Qe(t.getAttribute("type"))&&!t.hasAttribute("src"))}var C0=class{constructor(e,t,r,i,s){this.block=e,this.type=t,this.defaults=r,this.storage=i,this.update=s,this.widget=e.parentElement,this.setting=this.widget.getAttribute("standalone")?.trim()??null,this.loadBase=this.observed=this.saved=e.textContent??"",e.addEventListener("datarequest",this.request,{signal:this.controller.signal}),this.load()}controller=new AbortController;revision=null;loadBase;observed;saved;ready=!1;saving=!1;status={state:"loading"};widget;setting;get current(){return this.widget.isConnected&&(this.widget.getAttribute("standalone")?.trim()??null)===this.setting&&In(this.widget)===this.block&&this.block.type===this.type}get dirty(){return this.block.textContent!==(this.ready?this.saved:this.loadBase)}request=e=>{e.target!==this.block||e.defaultPrevented||(e.preventDefault(),this.notify(this.ready?"datachange":"datapending"))};notify(e,t={}){this.block.dispatchEvent(new CustomEvent(e,{bubbles:!0,detail:{mode:"local",...t}}))}report(e,t){this.status={state:e,message:t},this.update(this.status),e==="loading"&&this.notify("datapending"),(e==="saving"||e==="saved"||e==="error"||e==="conflict")&&this.notify("datapersistence",{state:e==="saving"?"pending":e==="saved"?"saved":"error",message:t})}fail(e){if(this.controller.signal.aborted)return;const t=e instanceof Error?e.message:String(e);this.ready||this.notify("dataerror",{message:t}),this.report(e instanceof he?"conflict":"error",t)}async load(){const e=this.controller.signal;this.report("loading");try{const t=await this.storage.load(e);if(e.aborted||!this.current)return;if(t&&t.type!==this.type)throw new Error("The saved result uses a different format.");t&&Ln(t),this.revision=t?.revision??null;const r=t?.text??this.defaults;this.saved=this.type==="application/json"?r.replace(/</g,"\\u003c"):r;const i=this.block.textContent!==this.loadBase;!i&&this.block.textContent!==this.saved&&(this.block.textContent=this.saved),this.observed=this.block.textContent??"",this.ready=!0,this.notify("datachange"),t&&i&&this.dirty?this.fail(new he):(this.report(t?"saved":"ready"),this.flush())}catch(t){this.fail(t)}}changed(){if(!this.ready||this.controller.signal.aborted)return;const e=this.block.textContent??"";e!==this.observed&&(this.observed=e,this.notify("datachange"),this.status.state==="error"&&this.report("ready"),this.flush())}retry(){this.status.state==="error"&&(this.ready?(this.report("ready"),this.flush()):this.load())}async flush(){if(!this.ready||this.saving||this.status.state==="conflict"||this.status.state==="error")return;const e=this.controller.signal;this.saving=!0;try{for(;!e.aborted&&this.current&&this.dirty;){const t={type:this.type,text:this.block.textContent??""};Ln(t),this.report("saving");const r=await this.storage.save(t,this.revision,e);if(e.aborted||!this.current)return;this.revision=r,this.saved=t.text}!e.aborted&&this.status.state==="saving"&&this.report("saved")}catch(t){this.fail(t)}finally{this.saving=!1}}destroy(){this.controller.abort(),this.notify("datarelease")}},Un=new WeakMap,Vn={kind:"browser"},E0=class extends ee{static properties={widget:{attribute:!1},storageFor:{attribute:!1}};static styles=[jn,W`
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
  `];target;observer;setting;identity;key;destination;draftKind="browser";draftUrl="";binding;defaults;status;running;actionError;fileSelection;connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.detach(),super.disconnectedCallback()}willUpdate(e){this.isConnected&&this.target!==this.widget&&(this.detach(),this.target=this.widget,this.target&&(this.target.addEventListener("optionschange",this.optionsChanged),this.observer=new MutationObserver(t=>{const r=this.target;t.some(({target:i})=>i===r||i.parentNode===r||this.binding?.block.contains(i))&&(this.sync(),this.requestUpdate())}),this.observer.observe(this.target,{attributes:!0,characterData:!0,childList:!0,subtree:!0}))),e.has("storageFor")&&this.binding&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),this.sync()}optionsChanged=e=>{e.target===this.target&&this.requestUpdate()};detach(){this.observer?.disconnect(),this.observer=void 0,this.target?.removeEventListener("optionschange",this.optionsChanged),this.target=void 0,this.reset()}reset(){this.binding?.destroy(),this.binding=void 0,this.defaults=void 0,this.status=void 0,this.running=void 0,this.fileSelection=void 0,this.actionError=void 0,this.setting=void 0,this.key=void 0,this.destination=void 0}active(e=this.target){return!!e&&e===this.target&&this.isConnected&&e.isConnected&&e.hasAttribute("standalone")}get preferenceKey(){return`${this.key}:destination:${this.setting}`}browserStorage(){const e=this.ownerDocument.defaultView?.localStorage;if(!e)throw new Error("Browser storage is unavailable.");return e}endpoint(e){if(!e.trim())throw new Error("Enter a storage endpoint.");return Wt(e.trim(),this.ownerDocument.baseURI).href}sync(){const e=this.target;if(!this.active(e)){this.setting!==void 0&&this.reset();return}const t=e.getAttribute("standalone").trim(),r=e.id;if(t!==this.setting||r!==this.identity){this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.setting=t,this.identity=r,this.key=_0(e);let o=null;try{o=this.browserStorage().getItem(this.preferenceKey)}catch{}const a=o??t;this.draftKind=a?"http":"browser",this.draftUrl=a||t;try{this.destination=a?{kind:"http",url:this.endpoint(a)}:Vn,this.destination.kind==="http"&&(this.draftUrl=this.destination.url)}catch{this.destination=void 0}}const i=In(e),s=i?.type;if(this.binding&&(this.binding.block!==i||this.binding.type!==s)&&(this.binding.destroy(),this.binding=void 0,this.status=void 0),!i||!Qe(s)){this.defaults=void 0;return}if(this.defaults?.block!==i||this.defaults.type!==s){const o=Un.get(i),a=o?.type===s?o:{type:s,text:i.textContent??""};Un.set(i,a),this.defaults={block:i,...a}}!this.binding&&this.destination&&!this.status&&this.bind(i,s),this.binding?.changed()}bind(e,t){if(!(!this.destination||!this.defaults||!this.key))try{const r=this.storageFor?.(this.destination,this.key)??(this.destination.kind==="browser"?new zn(this.browserStorage(),this.key):new Rn(new URL(this.destination.url)));this.binding=new C0(e,t,this.defaults.text,r,i=>{this.status=i,this.requestUpdate()})}catch(r){this.status={state:"error",message:this.message(r)},e.dispatchEvent(new CustomEvent("datapersistence",{bubbles:!0,detail:{state:"error",mode:"local",message:this.status.message}}))}}chooseStorage=e=>{e.currentTarget.value==="http"?this.draftKind="http":this.switchStorage(Vn)&&(this.draftKind="browser"),this.requestUpdate()};applyStorage=e=>{e.preventDefault();const t=e.currentTarget.querySelector("#storage-url");if(!t)return;let r;try{r=this.endpoint(t.value)}catch(i){t.setCustomValidity(this.message(i)),t.reportValidity();return}this.switchStorage({kind:"http",url:r})&&(this.draftUrl=r),this.requestUpdate()};switchStorage(e){if(this.status?.state==="saving")return!1;if(e.kind===this.destination?.kind&&(e.kind==="browser"||this.destination.kind==="http"&&this.destination.url===e.url))return this.status?.state==="error"&&(this.binding?this.binding.retry():(this.status=void 0,this.sync())),!0;if(this.binding?.dirty&&!this.confirm("Switch storage and discard the unsaved result?"))return!1;this.binding?.destroy(),this.binding=void 0,this.status=void 0,this.destination=e;try{this.browserStorage().setItem(this.preferenceKey,e.kind==="http"?e.url:"")}catch{}return this.sync(),!0}message(e){const t=e instanceof Error?e.message:String(e??"");return t.trim()?t:"The action could not be completed."}confirm(e){return this.ownerDocument.defaultView?.confirm?.(e)===!0}locale(e){return e.closest("[lang]")?.getAttribute("lang")??e.ownerDocument.documentElement.lang??"en"}option(e,t,r){const i=(0,k.readWidgetOption)(e,t,r,this.locale(e));return(0,k.widgetReferenceOption)(e,i,e.getRootNode(),s=>s.namespaceURI==="http://www.w3.org/1999/xhtml"&&s.localName.includes("-")&&s.matches(":defined"))}setOption=(e,t)=>{const r=this.target;if(!this.active(r))return;const i=(0,k.widgetDeclarations)(r,"options");if(!Object.hasOwn(i,e))return;const s=this.option(r,e,i[e]);if(s.hidden||s.disabled||s.readOnly||!(0,k.validWidgetOptionValue)(s,t,r)){this.requestUpdate();return}try{if(s.attribute===null)r[e]=t;else{const o=s.attribute.toLowerCase();if(o.startsWith("on")||["srcdoc","style","class","is","contenteditable","spellcheck","data-webwriter-editor-only","standalone"].includes(o))throw new TypeError(`The ${o} attribute cannot be set as an option.`);const a=(0,k.widgetOptionAttributeValue)(s.type,t,s.multiple,s.inverted);if(a===null)r.removeAttribute(s.attribute);else{const n=a.toLowerCase().replace(/[\u0000-\u0020]/g,"");if(["href","src","xlink:href","action","formaction","poster","cite","data"].includes(o)&&/^(?:javascript:|vbscript:|data:(?:text\/html|image\/svg\+xml))/.test(n))throw new TypeError("The option contains an unsafe URL.");r.setAttribute(s.attribute,a)}}this.actionError=void 0}catch(o){this.actionError={name:"",message:this.message(o)}}this.requestUpdate()};action(e,t){const r=(0,k.widgetDeclarations)(e,"actions"),i=Object.hasOwn(r,t)?(0,k.widgetConversionMethod)(e,t):void 0;return i?{method:i,state:(0,k.widgetActionState)(t,r[t],this.locale(e))}:void 0}async run(e,t){if(this.running)return;const r=this.running=Symbol();this.actionError=void 0,this.requestUpdate();try{await t()}catch(i){this.running===r&&(this.actionError={name:e,message:this.message(i)})}finally{this.running===r&&(this.running=void 0,this.requestUpdate())}}invoke=e=>{const t=this.target;if(!this.active(t)||this.running||this.fileSelection)return;const r=this.action(t,e);if(!r||r.state.hidden||r.state.disabled||r.state.confirm&&!this.confirm(r.state.confirm))return;const i=async s=>{const o=this.action(t,e);!this.active(t)||o?.method!==r.method||o.state.hidden||o.state.disabled||o.state.confirm!==r.state.confirm||JSON.stringify(o.state.input)!==JSON.stringify(r.state.input)||s&&!o.state.input?.multiple&&s.length!==1||await this.run(e,async()=>{s?await r.method.call(t,s):await r.method.call(t)})};r.state.input?this.pick({accept:r.state.input.accept??"",multiple:r.state.input.multiple,select:i}):i()};pick(e){const t=this.renderRoot.querySelector("input[type=file]");t.accept=e.accept,t.multiple=e.multiple===!0,t.value="",this.fileSelection=e;try{t.click()}catch(r){this.fileSelection=void 0,this.actionError={name:"",message:this.message(r)}}this.requestUpdate()}filePicked=e=>{const t=this.fileSelection;if(this.fileSelection=void 0,this.requestUpdate(),!t||e.type==="cancel")return;const r=Array.from(e.currentTarget.files??[]);r.length&&t.select(r)};formats(e,t){return Object.entries((0,k.widgetDeclarations)(e,t)).filter(([r,i])=>(0,k.isWidgetFileFormat)(r)&&(0,k.widgetConversionMethod)(e,i)).map(([r])=>r)}convert(e,t,r){if(!this.active(e)||this.running||this.fileSelection)return;const i=()=>{const a=(0,k.widgetDeclarations)(e,t);return Object.hasOwn(a,r)?(0,k.widgetConversionMethod)(e,a[r]):void 0},s=i();if(!s)return;const o=async a=>this.run(`${t}:${r}`,async()=>{if(!this.active(e)||i()!==s)return;const n=a?.[0];if(t==="convertFrom"&&(!n||!(0,k.matchesWidgetFileFormat)(n,r)))throw new TypeError(`Choose a ${r} file to import.`);const u=n?e.outerHTML:null,d=await(n?s.call(e,n):s.call(e));if(!(!this.active(e)||i()!==s)){if(d===null||d===!1){if(n)throw new Error("The file could not be imported into the selected widget.");return}if(u!==null&&u!==e.outerHTML)throw new Error("The widget changed before the file could be imported.");if(n){if(typeof d!="function")throw new TypeError("A file importer must return a function that applies the imported content.");d.call(e)}else{const g=e.ownerDocument.defaultView;if(!(d instanceof g.File)||!d.name||!(0,k.matchesWidgetFileFormat)(d,r))throw new TypeError(`The widget must return a ${r} file.`);const l=g.URL.createObjectURL(d),c=e.ownerDocument.createElement("a");c.href=l,c.download=d.name,c.click(),g.setTimeout(()=>g.URL.revokeObjectURL(l),1e3)}}});t==="convertFrom"?this.pick({accept:r,select:o}):o()}renderActions(e){const t=r=>v`<div class="widget-action-item">
      <button type="button" class="widget-action" data-intent=${r.intent??b}
        ?disabled=${r.disabled||this.running||this.fileSelection} @click=${()=>this.invoke(r.name)}>${r.label}</button>
      ${r.description?v`<span class="develop-field-help">${r.description}</span>`:b}
      ${r.disabled&&r.disabledReason?v`<span class="develop-field-help">${r.disabledReason}</span>`:b}
      ${this.actionError?.name===r.name?v`<span class="widget-action-error" role="alert">${this.actionError.message}</span>`:b}
    </div>`;return v`<div class="widget-actions">${(0,k.widgetActionRows)(e).map(r=>r.length===1?t(r[0]):v`<div class="choice-group widget-action-group" role="group">${r.map(t)}</div>`)}</div>`}renderConversions(e){const t=this.formats(e,"convertFrom"),r=this.formats(e,"convertTo");if(!t.length&&!r.length)return b;const i=(s,o,a)=>s.map(n=>v`
      <button type="button" ?disabled=${this.running||this.fileSelection}
        @click=${()=>this.convert(e,o,n)}>${a} ${n}</button>
    `);return v`<div class="conversion-group" role="group" aria-label="Import and export">
      ${i(t,"convertFrom","Import")}${i(r,"convertTo","Export")}
    </div>`}renderStorage(){const e=this.status?.state==="saving";return v`<form class="storage-controls" @submit=${this.applyStorage}>
      <label for="storage-kind">Autosave to</label>
      <select id="storage-kind" .value=${ue(this.draftKind)} ?disabled=${e} @change=${this.chooseStorage}>
        <option value="browser">This browser</option><option value="http">Remote endpoint</option>
      </select>
      ${this.draftKind==="http"?v`<div class="storage-endpoint">
        <input id="storage-url" type="text" inputmode="url" spellcheck="false" required
          aria-label="Endpoint URL" placeholder="Endpoint URL" .value=${ue(this.draftUrl)} @input=${t=>{const r=t.currentTarget;r.setCustomValidity(""),this.draftUrl=r.value}}>
        <button type="submit" ?disabled=${e}>Apply</button>
      </div>`:b}
    </form>`}render(){const e=this.target;if(!this.active(e))return b;const t=Object.entries((0,k.widgetDeclarations)(e,"options")).map(([a,n])=>this.option(e,a,n)),r=Object.keys((0,k.widgetDeclarations)(e,"actions")).flatMap(a=>{const n=this.action(e,a);return n?[n.state]:[]}),i=Object.entries((0,k.widgetDeclarations)(e,"optionGroups")).map(([a,n])=>(0,k.widgetOptionGroupState)(a,n,this.locale(e))),s=On(t,r,i,a=>Pn(a,this.setOption),a=>this.renderActions(a)),o=this.renderConversions(e);return s===b&&o===b&&!this.defaults?b:v`<details class="drawer" part="drawer">
      <summary part="summary">Widget settings</summary>
      <div class="contents">
        ${s}${o}
        ${this.running?v`<span role="status">Working…</span>`:b}
        ${this.actionError&&!r.some(a=>a.name===this.actionError?.name)?v`<p class="error" role="alert">${this.actionError.message}</p>`:b}
        ${this.defaults?this.renderStorage():b}
      </div>
    </details>
    <input type="file" hidden @change=${this.filePicked} @cancel=${this.filePicked}>`}};Tn(Mn,k);var Hn=new WeakMap,qn=new WeakMap;function A0(e){const t=e.ownerDocument.defaultView?.location;if(!("litIssuedWarnings"in globalThis)&&!["localhost","127.0.0.1","[::1]"].includes(t?.hostname??""))return;const r=e.constructor;let i=qn.get(r);i||qn.set(r,i=new Set);const s=e,o=a=>{if(!a||typeof a!="object")return!1;const n=Object.getPrototypeOf(a);return n===Object.prototype||n===null};for(const a of["permissions","options","actions","data","localize"]){if(i.has(a))continue;let n;try{const u=s[a];n=a==="data"?!Object.hasOwn(e,a):u===void 0||(a==="localize"?typeof u?.getLocale=="function"&&typeof u?.setLocale=="function":o(u)&&Object.values(u).every(o))}catch{n=!1}n||(i.add(a),console.warn(`<${e.localName}> uses "${a}" for a value that conflicts with the WebWriter widget API.`))}}var Gn=class extends Sc(ee){static scopedElements={};static options={};static actions={};static optionGroups={};static dataType=void 0;localize;constructor(){super();const e=this.constructor;for(const t of["options","actions","permissions","optionGroups"])t in this||!fn(e[t])||Object.defineProperty(this,t,{configurable:!0,get:()=>Je(this,e[t]),set:r=>Object.defineProperty(this,t,{value:r,writable:!0,configurable:!0,enumerable:!0})})}get registry(){const e=this.constructor;let t=Hn.get(e);if(!t){t=new CustomElementRegistry;for(const[r,i]of Object.entries(e.scopedElements))t.define(r,i);Hn.set(e,t)}return t}createRenderRoot(){const e=this.constructor,t=this.registry,r=this.shadowRoot??this.attachShadow({...e.shadowRootOptions,customElementRegistry:t});xa(r,e.elementStyles),this.renderOptions.renderBefore??=r.firstChild;const i=r.customElementRegistry;return this.renderOptions.creationScope={importNode:(s,o)=>this.ownerDocument.importNode(s,{customElementRegistry:i,selfOnly:!o})},r}get editable(){return this.isContentEditable}get standalone(){return this.#e.standalone}set standalone(e){this.#e.standalone=e}get lang(){return Mt(this)}set lang(e){e==null?this.removeAttribute("lang"):this.setAttribute("lang",e)}static get observedAttributes(){return[...new Set([...super.observedAttributes,...vn])]}attributeChangedCallback(e,t,r){super.attributeChangedCallback(e,t,r),vn.includes(e)&&this.#e.attributeChanged(e,t,r)}#e=new Hc(this,{language:()=>this.lang,editable:()=>this.editable,update:(e,t)=>{if(this.requestUpdate(e,t),e==="lang"&&this.isConnected&&this.localize){const r=i=>{this.dispatchEvent(new CustomEvent("localizationerror",{detail:{error:i}})),this.requestUpdate()};try{Promise.resolve(this.localize.setLocale(this.lang)).then(()=>this.requestUpdate(),r)}catch(i){r(i)}}},dataPending:e=>this.dataPending(e),dataChanged:(e,t)=>this.dataChanged(e,t),dataError:(e,t)=>this.dataError(e,t)});get widgetRuntime(){return this.#e}languageChanged(){this.#e.contextChanged()}get data(){return this.#e.data}set data(e){this.setData(this.dataType??"text/plain",e??"")}get dataType(){return this.#e.dataType}get dataReady(){return this.#e.dataReady}dataPending(e){}dataChanged(e,t){}dataError(e,t){}setData(e,t,r={}){this.#e.setData(e,t,r)}#t=()=>this.requestUpdate();connectedCallback(){super.connectedCallback(),A0(this),this.renderRoot.addEventListener("slotchange",this.#t),this.#e.connect()}disconnectedCallback(){this.#e.disconnect(),this.renderRoot?.removeEventListener("slotchange",this.#t),super.disconnectedCallback()}},x0=["permissions","options","actions","data","localize"];function Kn(){return"litIssuedWarnings"in globalThis||["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname??"")}var Jn=new WeakMap;function re(e,t,r){if(!Kn())return;const i=Jn.get(e)??Jn.set(e,new Set).get(e);i.has(t)||(i.add(t),console.warn(r))}function $0(e,t){if(Kn())for(const r of x0){let i;try{i=e[r]}catch{continue}i===t&&re(e.constructor,`member:${r}`,`<${e.localName}>: the public member "${r}" holds a module controller. The editor reads "${r}" as a declaration, so store the controller in a private field (#${r}).`)}}function k0(e,t,r){const i=new AbortController,s=new AbortController,o=new MutationObserver(()=>n()),a=()=>{o.disconnect(),s.abort()},n=()=>s.signal.aborted?!i.signal.aborted:t()?!0:(a(),i.abort(),!1);if(r?.aborted)a();else{for(let u=e;u;){o.observe(u,{attributes:!0});const d=u.getRootNode();u=d instanceof ShadowRoot?d.host:null}r?.addEventListener("abort",a,{once:!0,signal:s.signal}),n()}return{signal:i.signal,check:n}}var Zn=class{constructor(e,t={}){this.host=e,this.#e=t.root??(()=>e.shadowRoot)}#e;#t=null;#r=new Set;#o=new Set;get root(){const e=this.#e();if(!e)throw new Error(`${this.constructor.name}: <${this.host.localName}> has no shadow root yet`);return e}get connected(){return this.#t!==null}connect(){this.#t||(this.#t=new AbortController,$0(this.host,this),this.onConnect())}disconnect(){const e=this.#t;e&&(this.#t=null,e.abort())}refresh(){if(this.#t){for(const e of[...this.#o])e.check();this.onRefresh()}}subscribe(e){return this.#r.add(e),()=>this.#r.delete(e)}onConnect(){}onRefresh(){}get signal(){if(!this.#t)throw new Error(`${this.constructor.name} is not connected`);return this.#t.signal}listen(e,t,r,i={}){e.addEventListener(t,r,{...i,signal:this.signal})}cleanup(e){this.signal.addEventListener("abort",e,{once:!0})}notify(){for(const e of[...this.#r])e()}whileAllowed(e,t){const r=t?AbortSignal.any([t,this.signal]):this.signal,i=k0(this.host,e,r);if(!r.aborted&&!i.signal.aborted){this.#o.add(i);const s=()=>this.#o.delete(i);r.addEventListener("abort",s,{once:!0}),i.signal.addEventListener("abort",s,{once:!0})}return i.signal}},D0={no:"nb",nb:"no"},B0={cnr:"sr-ME"},Rt=e=>e.trim().replace(/_/g,"-").toLowerCase();function It(e,t,r){if(!e)return;const i=[];for(let a=e;a;a=a.includes("-")?a.slice(0,a.lastIndexOf("-")):"")i.push(a);const s=i[i.length-1];for(const a of i)if(a!==s||a===e){const n=t.get(a);if(n)return n}for(const a of i){const n=r?.get(a),u=n&&It(Rt(n),t,null);if(u)return u}const o=[s];try{const a=new Intl.Locale(e).maximize(),n=a.script==="Aran"?"Arab":a.script,u=t.get(`${a.language}-${n}`.toLowerCase())??t.get(`${a.language}-${a.region}`.toLowerCase());if(u)return u;a.language!==s&&o.push(a.language)}catch{}for(const a of o){const n=t.get(a);if(n)return n}for(const a of o)for(const[n,u]of t)if(n.startsWith(`${a}-`))return u}function S0(e,t,r,i={}){const s=new Map([t,...r].map(l=>[l.toLowerCase(),l])),o=new Map(Object.entries({...B0,...i}).map(([l,c])=>[Rt(l),c])),a=Rt(e),n=It(a,s,o);if(n)return n;const[u,...d]=a.split("-"),g=D0[u];return g&&It([g,...d].join("-"),s,o)||t}var Ut="en";function j0(e,t={}){const r={},i=new Map,s=new Map;for(const[o,a]of Object.entries(t))typeof a=="function"?i.set(o,a):r[o]=a;return{defaults:e,locales:Object.keys(t),catalogs:r,load(o){if(Object.hasOwn(r,o))return Promise.resolve(r[o]);const a=i.get(o);if(!a)return Promise.resolve(void 0);let n=s.get(o);return n||(n=new Promise(d=>d(a())).then(d=>r[o]=d.default).finally(()=>s.delete(o)),s.set(o,n)),n}}}function P0(e){for(let t=e;t;){const r=t.widgetRuntime,i=r?r.lang:Mt(t);if(i||t.closest("[lang]"))return i;const s=t.getRootNode();t=s instanceof ShadowRoot?s.host:null}return""}function O0(e,t){return S0(t,Ut,e.locales)}function F0(e,t,r){return{...e.defaults,...e.catalogs[t],...typeof r=="function"?r():r}}var et=new WeakMap;function N0(e,t){let r=et.get(e);if(!r){const o=new Set,a=new MutationObserver(()=>{for(const n of[...o])n()});a.observe(e,{attributes:!0,attributeFilter:["lang"],subtree:!0}),et.set(e,r={observer:a,listeners:o})}const{observer:i,listeners:s}=r;return s.add(t),()=>{s.delete(t),!(s.size>0||et.get(e)!==r)&&(i.disconnect(),et.delete(e))}}function Xn(e,t){const r=[];for(let i=e;i;){const s=i.widgetRuntime,o=i.getRootNode();s&&r.push(s.subscribe(t)),(!s||o instanceof ShadowRoot)&&r.push(N0(o,t)),i=o instanceof ShadowRoot?o.host:null}return()=>r.forEach(i=>i())}var T0=class{#e;#t;#r;#o=null;#n=null;#i=new Set;#s;constructor(e,t,r){this.#e=e,this.#t=t,this.#r=r}get language(){return P0(this.#e)}get locale(){const e=this.language;return this.#o?.language!==e&&(this.#o={language:e,locale:O0(this.#t,e)}),this.#o.locale}get loaded(){const e=this.locale;return e===Ut||Object.hasOwn(this.#t.catalogs,e)}get current(){const e=this.locale,t=this.#t.catalogs[e];if(t||this.#a(e),this.#n?.locale===e&&this.#n.catalog===t)return this.#n.table;const r=F0(this.#t,e,this.#r);return typeof this.#r!="function"&&(this.#n={locale:e,catalog:t,table:r}),r}follow(e){const t=()=>`${this.locale} ${this.loaded}`;let r=t();const i=()=>{this.#a(this.locale);const n=t();n!==r&&(r=n,e())},s=Xn(this.#e,i),o=()=>{this.#s=void 0,i()},a=this.#e.ownerDocument.defaultView;return a?.addEventListener("online",o),this.#i.add(i),this.#s=void 0,this.#a(this.locale),()=>{this.#i.delete(i),a?.removeEventListener("online",o),s()}}#a(e){e===this.#s||e===Ut||Object.hasOwn(this.#t.catalogs,e)||(this.#s=e,this.#t.load(e).then(()=>[...this.#i].forEach(t=>t()),t=>{const r={locale:e,error:t};this.#e.dispatchEvent(new CustomEvent("localizationerror",{detail:r,bubbles:!0,composed:!0}))}))}},M0={"af-NA":()=>Promise.resolve().then(()=>(Yu(),Dr)),"af-ZA":()=>Promise.resolve().then(()=>(Qu(),Sr)),am:()=>Promise.resolve().then(()=>(el(),Pr)),ar:()=>Promise.resolve().then(()=>(tl(),Fr)),az:()=>Promise.resolve().then(()=>(rl(),Tr)),be:()=>Promise.resolve().then(()=>(il(),Lr)),bg:()=>Promise.resolve().then(()=>(sl(),Wr)),bn:()=>Promise.resolve().then(()=>(ol(),Ir)),bs:()=>Promise.resolve().then(()=>(al(),Vr)),ca:()=>Promise.resolve().then(()=>(nl(),qr)),"ca-ES-valencia":()=>Promise.resolve().then(()=>(ul(),Kr)),ckb:()=>Promise.resolve().then(()=>(ll(),Zr)),"ckb-Arab":()=>Promise.resolve().then(()=>(dl(),Yr)),cs:()=>Promise.resolve().then(()=>(cl(),ei)),cy:()=>Promise.resolve().then(()=>(hl(),ri)),da:()=>Promise.resolve().then(()=>(pl(),si)),de:()=>Promise.resolve().then(()=>(fl(),ai)),dv:()=>Promise.resolve().then(()=>(gl(),ui)),el:()=>Promise.resolve().then(()=>(vl(),di)),es:()=>Promise.resolve().then(()=>(ml(),hi)),et:()=>Promise.resolve().then(()=>(bl(),fi)),eu:()=>Promise.resolve().then(()=>(wl(),vi)),fa:()=>Promise.resolve().then(()=>(yl(),bi)),fi:()=>Promise.resolve().then(()=>(_l(),yi)),fil:()=>Promise.resolve().then(()=>(Cl(),Ci)),fr:()=>Promise.resolve().then(()=>(El(),Ai)),ga:()=>Promise.resolve().then(()=>(Al(),$i)),gl:()=>Promise.resolve().then(()=>(xl(),Di)),gu:()=>Promise.resolve().then(()=>($l(),Si)),ha:()=>Promise.resolve().then(()=>(kl(),Pi)),he:()=>Promise.resolve().then(()=>(Dl(),Fi)),hi:()=>Promise.resolve().then(()=>(Bl(),Ti)),hr:()=>Promise.resolve().then(()=>(Sl(),Li)),hu:()=>Promise.resolve().then(()=>(jl(),Wi)),hy:()=>Promise.resolve().then(()=>(Pl(),Ii)),id:()=>Promise.resolve().then(()=>(Ol(),Vi)),is:()=>Promise.resolve().then(()=>(Fl(),qi)),it:()=>Promise.resolve().then(()=>(Nl(),Ki)),ja:()=>Promise.resolve().then(()=>(Tl(),Zi)),jv:()=>Promise.resolve().then(()=>(Ml(),Yi)),ka:()=>Promise.resolve().then(()=>(Ll(),es)),kk:()=>Promise.resolve().then(()=>(zl(),rs)),km:()=>Promise.resolve().then(()=>(Wl(),ss)),kn:()=>Promise.resolve().then(()=>(Rl(),as)),ko:()=>Promise.resolve().then(()=>(Il(),us)),ku:()=>Promise.resolve().then(()=>(Ul(),ds)),"ku-Arab":()=>Promise.resolve().then(()=>(Vl(),hs)),"ku-Latn":()=>Promise.resolve().then(()=>(Hl(),fs)),ky:()=>Promise.resolve().then(()=>(ql(),vs)),la:()=>Promise.resolve().then(()=>(Gl(),bs)),lb:()=>Promise.resolve().then(()=>(Kl(),ys)),lo:()=>Promise.resolve().then(()=>(Jl(),Cs)),lt:()=>Promise.resolve().then(()=>(Zl(),As)),lv:()=>Promise.resolve().then(()=>(Xl(),$s)),mk:()=>Promise.resolve().then(()=>(Yl(),Ds)),ml:()=>Promise.resolve().then(()=>(Ql(),Ss)),mn:()=>Promise.resolve().then(()=>(ed(),Ps)),mr:()=>Promise.resolve().then(()=>(td(),Fs)),ms:()=>Promise.resolve().then(()=>(rd(),Ts)),mt:()=>Promise.resolve().then(()=>(id(),Ls)),my:()=>Promise.resolve().then(()=>(sd(),Ws)),nb:()=>Promise.resolve().then(()=>(od(),Is)),ne:()=>Promise.resolve().then(()=>(ad(),Vs)),nl:()=>Promise.resolve().then(()=>(nd(),qs)),nn:()=>Promise.resolve().then(()=>(ud(),Ks)),no:()=>Promise.resolve().then(()=>(ld(),Zs)),om:()=>Promise.resolve().then(()=>(dd(),Ys)),or:()=>Promise.resolve().then(()=>(cd(),eo)),pa:()=>Promise.resolve().then(()=>(hd(),ro)),pl:()=>Promise.resolve().then(()=>(pd(),so)),ps:()=>Promise.resolve().then(()=>(fd(),ao)),pt:()=>Promise.resolve().then(()=>(gd(),uo)),"pt-BR":()=>Promise.resolve().then(()=>(vd(),co)),"pt-PT":()=>Promise.resolve().then(()=>(md(),po)),ro:()=>Promise.resolve().then(()=>(bd(),go)),ru:()=>Promise.resolve().then(()=>(wd(),mo)),si:()=>Promise.resolve().then(()=>(yd(),wo)),sk:()=>Promise.resolve().then(()=>(_d(),_o)),sl:()=>Promise.resolve().then(()=>(Cd(),Eo)),so:()=>Promise.resolve().then(()=>(Ed(),xo)),sq:()=>Promise.resolve().then(()=>(Ad(),ko)),sr:()=>Promise.resolve().then(()=>(xd(),Bo)),"sr-Cyrl":()=>Promise.resolve().then(()=>($d(),jo)),"sr-Latn":()=>Promise.resolve().then(()=>(kd(),Oo)),"sr-ME":()=>Promise.resolve().then(()=>(Dd(),No)),"sr-ijekavsk":()=>Promise.resolve().then(()=>(Bd(),Mo)),sv:()=>Promise.resolve().then(()=>(Sd(),zo)),sw:()=>Promise.resolve().then(()=>(jd(),Ro)),ta:()=>Promise.resolve().then(()=>(Pd(),Uo)),te:()=>Promise.resolve().then(()=>(Od(),Ho)),tg:()=>Promise.resolve().then(()=>(Fd(),Go)),th:()=>Promise.resolve().then(()=>(Nd(),Jo)),ti:()=>Promise.resolve().then(()=>(Td(),Xo)),tk:()=>Promise.resolve().then(()=>(Md(),Qo)),tpi:()=>Promise.resolve().then(()=>(Ld(),ta)),tr:()=>Promise.resolve().then(()=>(zd(),ia)),uk:()=>Promise.resolve().then(()=>(Wd(),oa)),ur:()=>Promise.resolve().then(()=>(Rd(),na)),uz:()=>Promise.resolve().then(()=>(Id(),la)),vi:()=>Promise.resolve().then(()=>(Ud(),ca)),"yue-Hans":()=>Promise.resolve().then(()=>(Vd(),pa)),"yue-Hant":()=>Promise.resolve().then(()=>(Hd(),ga)),zh:()=>Promise.resolve().then(()=>(qd(),ma)),"zh-Hans":()=>Promise.resolve().then(()=>(Gd(),wa)),"zh-Hant":()=>Promise.resolve().then(()=>(Kd(),_a))},L0=j0({invalid:"This value is not allowed here.",invalidDuration:"Enter a duration, for example 1:30 or 90."},M0);function z0(e,t){const r=new CSSStyleSheet;return r.replaceSync(t),e.adoptedStyleSheets=[r,...e.adoptedStyleSheets],Object.assign(()=>{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(s=>s!==r)},{sheet:r})}var Yn="ww-permissionsrequest";function tt(e){if(!e||typeof e!="object")return!1;const t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}function W0(e){let t=e;for(let r=t.getRootNode();r instanceof ShadowRoot;r=t.getRootNode())t=r.host;return t}function Vt(e){let t;const r={provide:i=>t=i};return e.dispatchEvent(new CustomEvent(Yn,{detail:r,bubbles:!0,composed:!0})),t}function R0(e,t){return(Vt(e)??new I0(W0(e))).can(t)}var I0=class extends Zn{#e;#t={editing:!1,granted:[]};#r;#o=null;#n="";constructor(e,t={}){super(e,t),this.#e=t}get names(){const e=Object.keys(this.#s);return e.includes("edit")?(re(this.host.constructor,"permission:edit",`<${this.host.localName}>: "edit" is reserved for author-only controls and cannot be the name of a permission.`),e.filter(t=>t!=="edit")):e}attributeOf(e){const t=this.#e.attribute?.(e);if(t)return t;const r=this.#s[e];if(tt(r)&&typeof r.attribute=="string")return r.attribute;const i=this.host.constructor.elementProperties,s=i instanceof Map?i.get(e):void 0,o=tt(s)?s.attribute:void 0;return typeof o=="string"?o:e.toLowerCase()}get editing(){return this.#e.editing?this.#e.editing():this.#r?this.#r.editing:this.#i?.editable??this.host.isContentEditable}can(e){return this.editing?!0:e==="edit"?!1:this.names.includes(e)?this.host.hasAttribute(this.attributeOf(e)):this.#r?.can(e)??!1}getSnapshot(){return this.#t}onConnect(){this.#r=this.#e.editing?void 0:Vt(this.host),this.#r&&this.cleanup(this.#r.subscribe(()=>this.#a(!0))),this.listen(this.host,Yn,t=>{t.target===this.host&&(t.stopPropagation(),t.detail.provide(this))}),this.cleanup(z0(this.root,"[data-ww-can][hidden] { display: none !important; }"));const e=this.#i;e&&this.cleanup(e.subscribe(()=>this.#a())),this.#o=new MutationObserver(()=>this.#a()),this.cleanup(()=>{this.#o?.disconnect(),this.#o=null,this.#n="",this.#r=void 0}),this.#a()}onRefresh(){this.#a()}get#i(){return this.host.widgetRuntime}get#s(){const e=this.host,t=e.permissions;if(tt(t))return t;const r=e.constructor.permissions;return tt(r)?r:{}}#a(e=!1){const t=this.names,r=["contenteditable",...t.map(n=>this.attributeOf(n))];this.#o&&r.join()!==this.#n&&(this.#n=r.join(),this.#o.observe(this.host,{attributeFilter:r}));const i=this.editing,s=t.filter(n=>this.host.hasAttribute(this.attributeOf(n))),o=this.#t,a=e||i!==o.editing||s.join()!==o.granted.join();a&&(this.#t={editing:i,granted:s});for(const n of this.root.querySelectorAll("[data-ww-can]")){const u=this.can(n.dataset.wwCan);n.dataset.wwCanMode==="disable"?n.inert===u&&(n.inert=!u):!!n.hidden===u&&(n.hidden=!u)}a&&this.notify()}},rt=new WeakMap;function Ht(e,t,r){e.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0,detail:r}))}function U0(e){const t=[];for(let r=e;r;)r=r instanceof ShadowRoot?r.host:r.parentNode,r&&t.push(r);return t}function Qn(e,t){if(rt.get(e)!==t)return;rt.delete(e),t.watch?.disconnect();const r=e.isConnected?void 0:t.path.find(i=>i.isConnected);Ht(e,"ww-transactionend"),r&&Ht(r,"ww-transactionend",{host:e})}function V0(e,t){if(!(t.watch||!e.isConnected)){t.watch=new MutationObserver(()=>{e.isConnected||Qn(e,t)});for(const r of t.path)(r.nodeType===Node.DOCUMENT_NODE||r.nodeType===Node.DOCUMENT_FRAGMENT_NODE)&&t.watch.observe(r,{childList:!0,subtree:!0})}}function eu(e,t){let r=rt.get(e);r?r.depth++:(r={depth:1,path:U0(e)},rt.set(e,r),Ht(e,"ww-transactionstart"));const i=r,s=()=>{--i.depth===0&&Qn(e,i)};let o;try{o=t()}catch(a){throw s(),a}return o instanceof Promise?(V0(e,i),o.finally(s)):(s(),o)}var H0=["label","description","placeholder"],qt=e=>typeof e.label=="function"||typeof e.description=="function"||!!e.children?.some(qt);function H(e){const{type:t}=e;return t===Boolean||t==="boolean"?"boolean":t===Number||t==="number"?"number":t==="select"&&e.multiple===!0?"list":"string"}var q0=Object.freeze([]);function ie(e){const t=H(e);return e.default===void 0?t==="boolean"?!1:t==="list"?q0:void 0:Kt(e,e.default)?.value??e.default}var Gt=e=>H(e)==="boolean"&&e.default===!0;function it(e,t){const r=e.replace(/[A-Z]/g,i=>`-${i.toLowerCase()}`);return t.attribute??(Gt(t)?`no-${r}`:r)}function st(e){const t=r=>r.flatMap(i=>i.children?t(i.children):i.value===void 0?[]:[i]);return t(e.options??[])}function ot(e,t){return typeof e!="object"||typeof t!="object"?e===t:e.length===t.length&&e.every((r,i)=>r===t[i])}var tu=String.raw`\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])`,ru=String.raw`([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?`,iu={date:new RegExp(`^${tu}$`),time:new RegExp(`^${ru}$`),"datetime-local":new RegExp(`^${tu}T${ru}$`),color:/^#[0-9a-f]{6}$/};function G0(e,t){const{type:r,pattern:i,minlength:s,maxlength:o}=e;if(typeof r=="string"&&iu[r]&&!iu[r].test(t)||s!==void 0&&t.length<s||o!==void 0&&t.length>o)return!1;if(r==="select"){const a=st(e);if(a.length&&!a.some(n=>n.value===t))return!1}if(i===void 0)return!0;try{return new RegExp(`^(?:${i})$`,"v").test(t)}catch{return!0}}function K0(e,t){const{steps:r,control:i}=e,s=e.min??(i==="duration"?0:-1/0),o=Math.min(Math.max(t,s),e.max??1/0);return r?.length?r.reduce((a,n)=>Math.abs(n-o)<Math.abs(a-o)?n:a):o}function Kt(e,t){switch(H(e)){case"boolean":return typeof t=="boolean"?{value:t}:null;case"number":{const r=typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):NaN;return Number.isFinite(r)?{value:K0(e,r)}:null}case"list":{if(!Array.isArray(t)||!t.every(s=>typeof s=="string"))return null;const r=st(e).map(s=>s.value);if(r.length&&!t.every(s=>r.includes(s)))return null;const i=r.length?r.filter(s=>t.includes(s)):[...new Set(t)];return{value:Object.freeze(i)}}default:{if(typeof t!="string"&&typeof t!="number")return null;const r=e.type==="color"?String(t).toLowerCase():String(t);return G0(e,r)?{value:r}:null}}}var Jt=e=>e==null||e==="";function at(e,t,r=ie(e)){if(Jt(t))return ie(e);const i=Kt(e,t);return i?i.value:r}function su(e,t){const r=H(e);if(r==="boolean")return t!==null!==Gt(e);if(r!=="list"||Jt(t))return at(e,t);let i;try{i=JSON.parse(t)}catch{return ie(e)}if(!Array.isArray(i))return ie(e);const s=st(e).map(o=>o.value);return at(e,i.filter(o=>typeof o=="string"&&(!s.length||s.includes(o))))}function ou(e,t){const r=at(e,t);return r===void 0||ot(r,ie(e))?null:typeof r=="boolean"?"":typeof r=="object"?JSON.stringify(r):String(r)}function nt(e,t){if(typeof e!="object")return e;const r=Object.keys(e),i=o=>r.find(a=>a.toLowerCase()===o),s=i(t.toLowerCase())??i(t.toLowerCase().split("-")[0])??"_";return e[s]??e._}function au(e){if(!Number.isFinite(e)||e<0)return"";const[t,r=""]=e.toFixed(3).split("."),i=Number(t),s=Math.floor(i/3600),o=Math.floor(i/60)%60,a=r.replace(/0+$/,"");return`${s?`${s}:${String(o).padStart(2,"0")}`:String(o)}:${String(i%60).padStart(2,"0")}${a?`.${a}`:""}`}function J0(e){const t=e.trim().split(":"),r=(s,o)=>(o===t.length-1?/^\d+(\.\d+)?$/:/^\d+$/).test(s);if(t.length>3||!t.every(r))return;const i=t.map(Number);if(!i.slice(1).some(s=>s>=60))return i.reduce((s,o)=>s*60+o,0)}var Z0=/^(text|search|url|tel|email|password|number|date|time|datetime-local|textarea)$/,nu=/^(text|search|url|tel|email|password|textarea)$/,Zt=e=>e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement,Xt=(e,t)=>t.control==="duration"&&nu.test(e.type),Yt=(e,t)=>e.type==="range"&&!!t.steps?.length,X0=(e,t)=>e.type==="radio"||e.type==="checkbox"&&t!=="boolean";function xe(e,t,r){e.getAttribute(t)!==r&&e.setAttribute(t,r)}function Y0(e,t,r,i){const s=H(t);if(e instanceof HTMLSelectElement&&s==="list")return{value:[...e.selectedOptions].map(a=>a.value)};if(e.type==="checkbox"){const a=e;if(s==="boolean")return{value:a.checked};if(s!=="list")return a.checked?{value:a.value}:{value:null};const n=(Array.isArray(r)?r:[]).filter(u=>u!==a.value);return{value:a.checked?[...n,a.value]:n}}if(e.type==="radio")return e.checked?{value:e.value}:void 0;if(s==="list")return;if(s!=="number")return{value:e.value};if(e.value.trim()==="")return i?{value:null}:void 0;if(Yt(e,t))return{value:t.steps[Number(e.value)]};const o=Xt(e,t)?J0(e.value):Number(e.value);return o===void 0||Number.isNaN(o)?void 0:{value:o}}function uu(e,t,r){const i=H(t),s=Array.isArray(r)?r:[];if(e instanceof HTMLSelectElement&&i==="list")for(const o of e.options)o.selected=s.includes(o.value);else if(e.type==="checkbox"||e.type==="radio"){const o=e;o.checked=i==="boolean"?r===!0:i==="list"?s.includes(o.value):o.value===String(r??"")}else{let o=String(r??"");typeof r=="number"&&Yt(e,t)?o=String(t.steps.indexOf(r)):typeof r=="number"&&Xt(e,t)&&(o=au(r)),e.value!==o&&(e.value=o)}}function Q0(e){if(e.hasAttribute("aria-labelledby"))return!0;for(const t of e.labels??[]){const r=t.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let i=r.nextNode();i;i=r.nextNode())if(!e.contains(i)&&i.nodeValue?.trim())return!0}return!1}var eh=new Set([Object,Array,"object","array"]),th=class extends Zn{#e;#t;#r={values:{},disabled:{}};#o="";#n=new Map;#i=new WeakMap;#s=null;#a=new Map;#m=!1;constructor(e,t={}){super(e,t),this.#e=t,this.#t=new T0(e,L0,t.messages)}get declarations(){return this.#e.declarations??this.host.constructor.settings??{}}get language(){return this.#t.language}get(e){const t=this.declarations[e];if(!t)return;const r=this.host.getAttribute(it(e,t)),i=this.#n.get(e);if(i&&i.text===r)return i.value;const s=su(t,r);return this.#n.set(e,{text:r,value:s}),s}set(e,t){const r=this.declarations[e];if(!r)return!1;const i=Jt(t)?{value:ie(r)}:Kt(r,t);if(!i)return!1;if(ot(i.value,this.get(e)))return!0;const s=it(e,r),o=ou(r,i.value),{rendered:a}=this.#e;return eu(this.host,()=>(o===null?this.host.removeAttribute(s):this.host.setAttribute(s,o),a?.())),!0}disabledOf(e){const t=this.declarations[e]?.disabled;return t?.(this.host)||!1}labelOf(e,t){const r=this.declarations[e];if(t===void 0)return nt(this.#u(r?.label),this.language)??e;const i=r?st(r).find(s=>s.value===t):void 0;return nt(this.#u(i?.label),this.language)??t}#u(e){return typeof e=="function"?e(this.host):e}#f(e){return e.some(qt)?e.map(({label:t,description:r,children:i,...s})=>({...s,...t===void 0?{}:{label:this.#u(t)},...r===void 0?{}:{description:this.#u(r)},...i?{children:this.#f(i)}:{}})):e}#d(e){const t=H0.filter(i=>typeof e[i]=="function").map(i=>[i,this.#u(e[i])]),r=e.options?.some(qt)?[["options",this.#f(e.options)]]:[];return Object.fromEntries([...t,...r])}editorOptions(){const e=this.#e.negativeBooleans==="property",t=Object.entries(this.declarations).map(([r,i])=>{const{default:s,disabled:o,...a}=i,n=this.disabledOf(r),u=it(r,i),d=Gt(i)?e?{attribute:!1}:{attribute:u,inverted:!0}:{attribute:u},g=n?n===!0?{disabled:!0}:{disabled:!0,disabledReason:n}:{};return[r,{...a,...this.#d(i),...d,...g}]});return Object.fromEntries(t)}defineProperties(e=this.host){for(const t of Object.keys(this.declarations))Object.defineProperty(e,t,{get:()=>this.get(t),set:r=>void this.set(t,r),configurable:!0,enumerable:!0})}getSnapshot(){return this.#r}onConnect(){this.#C();const e=new MutationObserver(()=>this.#g());e.observe(this.host,{attributes:!0}),this.cleanup(()=>e.disconnect()),this.cleanup(Xn(this.host,()=>this.#g())),this.cleanup(this.#t.follow(()=>this.#g())),this.listen(this.root,"input",t=>this.#w(t,!1)),this.listen(this.root,"change",t=>this.#w(t,!0)),this.listen(this.root,"focusout",t=>{this.#s&&t.target===this.#s.control&&this.#x(this.#s.control)}),this.cleanup(()=>{this.#_();for(const t of this.#a.values())t.remove();this.#a.clear(),this.#n.clear(),this.#m=!1}),this.#o=this.#c(),this.#g()}onRefresh(){this.#g()}#C(){const{host:e}=this,t=e.constructor,r=e.optionGroups??t.optionGroups??{};for(const[i,s]of Object.entries(this.declarations)){const o=Object.getOwnPropertyDescriptor(e,i);o&&"value"in o&&re(t,`setting-shadowed:${i}`,`<${e.localName}>: a class field named "${i}" shadows the setting of that name. Remove the field; the setting provides the property.`),eh.has(s.type)&&re(t,`setting-type:${i}`,`<${e.localName}>: the setting "${i}" is an object or an array. Structured content belongs in the data block or in child elements; the setting is treated as text.`),s.group!==void 0&&!Object.hasOwn(r,s.group)&&re(t,`setting-group:${s.group}`,`<${e.localName}>: the setting "${i}" names the group "${s.group}", which is not declared in static optionGroups.`)}}#c(){const e=Object.entries(this.declarations);return JSON.stringify([this.language,e.map(([t])=>this.disabledOf(t)),e.map(([,t])=>this.#d(t))])}#g(){const e=Object.keys(this.declarations),t=Object.fromEntries(e.map(u=>[u,this.get(u)])),r=Object.fromEntries(e.map(u=>[u,this.disabledOf(u)]).filter(([,u])=>u)),i=this.#r,s=!e.every(u=>u in i.values&&ot(t[u],i.values[u]))||JSON.stringify(r)!==JSON.stringify(i.disabled);s&&(this.#r={values:t,disabled:r});const o=this.#c();o!==this.#o&&(this.#o=o,this.host.dispatchEvent(new Event("optionschange",{bubbles:!0})));const{root:a}=this;for(const u of a.querySelectorAll("[data-ww-setting-label]"))this.#b(u);const n=[...a.querySelectorAll("[data-ww-setting]")].filter(Zt);for(const u of n)this.#p(u,!1);this.#h(n),s&&this.notify()}#h(e){this.#m||!e.some(t=>t.closest("[data-ww-can]"))||(this.#m=!0,!Vt(this.host)&&re(this.host.constructor,"setting-can",`<${this.host.localName}>: a bound control is marked data-ww-can, but the widget has no Permissions. The control refuses input a reader may not make, and stays visible. Add Permissions to hide it.`))}#l(e,t,r){const i=this.#i.get(e)?.get(t),s=e.getAttribute(t);if(s!==null&&s!==i)return;if(r===null){s!==null&&e.removeAttribute(t),this.#i.get(e)?.delete(t);return}xe(e,t,r),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set(t,r)}#b(e){const[t,r]=e.dataset.wwSettingLabel.split("=",2);if(!this.declarations[t])return;const i=this.#i.get(e)?.get("text");if(e.childNodes.length&&e.textContent!==i)return;const s=this.labelOf(t,r);e.textContent!==s&&(e.textContent=s),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("text",s)}#p(e,t){const r=e.dataset.wwSetting,i=this.declarations[r];if(!i){re(this.host.constructor,`setting-unknown:${r}`,`<${this.host.localName}>: data-ww-setting="${r}" names no declared setting.`);return}const s=H(i);this.#E(e,i,s),e instanceof HTMLSelectElement&&this.#y(e,i),e.type==="color"&&this.#v(e,r,i),!t&&Z0.test(e.type)&&this.root.activeElement===e||(uu(e,i,this.get(r)),e.setCustomValidity(""));const a=this.disabledOf(r);e.disabled!==!!a&&(e.disabled=!!a);const n=a&&a!==!0?nt(a,this.language)??null:null;this.#l(e,"aria-description",n),this.#l(e,"title",n);const u=Q0(e)?null:X0(e,s)?this.labelOf(r,e.value):this.labelOf(r);this.#l(e,"aria-label",u)}#E(e,t,r){if(r==="number"&&(e.type==="number"||e.type==="range")){const{steps:i}=t,s=Yt(e,t),o=s?{min:0,max:i.length-1,step:1}:{min:t.min,max:t.max,step:t.step};for(const[u,d]of Object.entries(o))d!==void 0&&xe(e,u,String(d));if(o.step===void 0&&this.#l(e,"step","any"),e.type!=="range")return;const a=this.get(e.dataset.wwSetting),n=typeof a!="number"?null:t.control==="duration"?au(a):t.unit?`${a} ${t.unit}`:s?String(a):null;this.#l(e,"aria-valuetext",n)}else if(r==="string"&&nu.test(e.type)){const{pattern:i,minlength:s,maxlength:o}=t;i!==void 0&&e.localName==="input"&&xe(e,"pattern",i),s!==void 0&&xe(e,"minlength",String(s)),o!==void 0&&xe(e,"maxlength",String(o))}}#y(e,t){if([...e.children].some(l=>!l.hasAttribute("data-ww-choice")))return;const{language:r}=this,i=l=>nt(l.label,r)??l.value??"",s=t.unit?` ${t.unit}`:"",o=H(t)==="number"?(t.steps??[]).map(l=>({value:String(l),label:`${l}${s}`})):this.#f(t.options??[]),a=l=>l.children?l.children.flatMap(a):l.value===void 0?[]:[l],n=JSON.stringify([r,o]);if(this.#i.get(e)?.get("choices")===n&&e.options.length===o.flatMap(a).length)return;const u=e.ownerDocument,d=l=>{const c=u.createElement("option");return c.setAttribute("data-ww-choice",""),c.value=l.value,c.textContent=i(l),c};e.replaceChildren(...o.flatMap(l=>{if(!l.children)return l.value===void 0?[]:[d(l)];const c=u.createElement("optgroup");return c.setAttribute("data-ww-choice",""),c.label=i(l),c.append(...a(l).map(d)),[c]})),(this.#i.get(e)??this.#i.set(e,new Map).get(e)).set("choices",n)}#v(e,t,r){const i=r.swatches??[],s=`ww-swatches-${t}`,o=e.getAttribute("list");if(o!==null&&o!==this.#i.get(e)?.get("list"))return;let a=this.#a.get(t);if(!i.length){a?.remove(),this.#a.delete(t),this.#l(e,"list",null);return}a||(a=e.ownerDocument.createElement("datalist"),a.id=s,a.setAttribute("data-ww-swatches",""),this.#a.set(t,a)),[...a.options].map(n=>n.value).join()!==i.join()&&a.replaceChildren(...i.map(n=>{const u=e.ownerDocument.createElement("option");return u.value=n,u})),a.parentNode!==this.root&&this.root.append(a),this.#l(e,"list",s)}#w(e,t){const r=e.target.closest?.("[data-ww-setting]");if(!Zt(r))return;const i=r.dataset.wwSetting,s=this.declarations[i];if(!s)return;const o=r.closest("[data-ww-can]")?.dataset.wwCan;if(this.disabledOf(i)||o&&!R0(this.host,o)){this.#s?.control===r&&this.#_(),uu(r,s,this.get(i));return}const a=Y0(r,s,this.get(i),t);if(a){this.#A(r);const n=this.set(i,a.value);r.setCustomValidity(n?"":this.#t.current.invalid)}else H(s)==="number"&&r.value.trim()!==""&&Xt(r,s)&&r.setCustomValidity(this.#t.current.invalidDuration);t&&this.#x(r)}#A(e){if(this.#s&&this.#s.control!==e&&this.#_(),!this.#s){let t;eu(this.host,()=>new Promise(r=>t=r)),this.#s={control:e,close:t,timer:void 0}}clearTimeout(this.#s.timer),this.#s.timer=setTimeout(()=>this.#_(),this.#e.entryTimeout??5e3)}#x(e){this.#_();const t=e.dataset.wwSetting;for(const r of this.root.querySelectorAll("[data-ww-setting]"))Zt(r)&&r.dataset.wwSetting===t&&this.#p(r,!0)}#_(){const e=this.#s;if(!e)return;this.#s=null,clearTimeout(e.timer);const t=this.connected?this.#e.rendered?.():void 0;t?t.then(e.close,e.close):e.close()}},Qt=new WeakMap,lu=new WeakSet;function rh(e,t,r){const i={attribute:it(t,r),reflect:!0,noAccessor:!0,converter:{fromAttribute:s=>su(r,s),toAttribute:s=>ou(r,s)}};e.createProperty(t,i),Object.defineProperty(e.prototype,t,{get(){const s=Qt.get(this);return s&&t in s?s[t]:ie(r)},set(s){const o=this[t],a=at(r,s,o);if(ot(a,o))return;const n=Qt.get(this)??Qt.set(this,{}).get(this);n[t]=a,this.requestUpdate(t,o)},configurable:!0,enumerable:!0})}function ih(e,t,r={}){class i extends e{static settings=t;static finalize(){if(!lu.has(this)){lu.add(this);const o=Object.hasOwn(this,"settings")?this.settings:void 0;for(const[a,n]of Object.entries(o??{}))rh(this,a,n)}e.finalize.call(this)}settingsCore=new th(this,{...r,root:()=>this.renderRoot,rendered:()=>this.updateComplete});constructor(...o){super(...o);const a=this.constructor;for(const u of Object.keys(a.settings??{}))this.requestUpdate(u,void 0,{...a.getPropertyOptions(u),reflect:!1});const n=this.settingsCore;this.addController({hostConnected:()=>n.connect(),hostDisconnected:()=>n.disconnect(),hostUpdated:()=>n.refresh()})}get options(){return{...Je(this,this.constructor.options),...this.settingsCore.editorOptions()}}}return i}var sh=W`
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
`,er=new Set,pe=new Map,q,tr="ltr",rr="en",du=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(du){const e=new MutationObserver(hu);tr=document.documentElement.dir||"ltr",rr=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function cu(...e){e.map(t=>{const r=t.$code.toLowerCase();pe.has(r)?pe.set(r,Object.assign(Object.assign({},pe.get(r)),t)):pe.set(r,t),q||(q=t)}),hu()}function hu(){du&&(tr=document.documentElement.dir||"ltr",rr=document.documentElement.lang||navigator.language),[...er.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var oh=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){er.add(this.host)}hostDisconnected(){er.delete(this.host)}dir(){return`${this.host.dir||tr}`.toLowerCase()}lang(){const e=`${this.host.lang||rr}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return q?q.$code.toLowerCase():"en"}}getTranslationData(e){var t,r;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const s=i.language.toLowerCase(),o=(r=(t=i.region)===null||t===void 0?void 0:t.toLowerCase())!==null&&r!==void 0?r:"",a=pe.get(`${s}-${o}`),n=pe.get(s);return{locale:i,language:s,region:o,primary:a,secondary:n}}exists(e,t){var r;const{primary:i,secondary:s}=this.getTranslationData((r=t.lang)!==null&&r!==void 0?r:this.lang());return t=Object.assign({includeFallback:!1},t),!!(i&&i[e]||s&&s[e]||t.includeFallback&&q&&q[e])}term(e,...t){const{primary:r,secondary:i}=this.getTranslationData(this.lang());let s;if(r&&r[e])s=r[e];else if(i&&i[e])s=i[e];else if(q&&q[e])s=q[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof s=="function"?s(...t):s}date(e,t){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),t).format(e)}number(e,t){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),t).format(e)}relativeTime(e,t,r){return new Intl.RelativeTimeFormat(this.lang(),r).format(e,t)}},pu={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:e=>`Slide ${e}`,toggleColorFormat:"Toggle color format"};cu(pu);var ah=pu,fu=class extends oh{};cu(ah);var ut=W`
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
`,gu=Object.defineProperty,nh=Object.defineProperties,uh=Object.getOwnPropertyDescriptor,lh=Object.getOwnPropertyDescriptors,vu=Object.getOwnPropertySymbols,dh=Object.prototype.hasOwnProperty,ch=Object.prototype.propertyIsEnumerable,mu=e=>{throw TypeError(e)},bu=(e,t,r)=>t in e?gu(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,$e=(e,t)=>{for(var r in t||(t={}))dh.call(t,r)&&bu(e,r,t[r]);if(vu)for(var r of vu(t))ch.call(t,r)&&bu(e,r,t[r]);return e},wu=(e,t)=>nh(e,lh(t)),w=(e,t,r,i)=>{for(var s=i>1?void 0:i?uh(t,r):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(s=(i?a(t,r,s):a(s))||s);return i&&s&&gu(t,r,s),s},yu=(e,t,r)=>t.has(e)||mu("Cannot "+r),hh=(e,t,r)=>(yu(e,t,"read from private field"),r?r.call(e):t.get(e)),ph=(e,t,r)=>t.has(e)?mu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),fh=(e,t,r,i)=>(yu(e,t,"write to private field"),i?i.call(e,r):t.set(e,r),r),gh=e=>(t,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},vh={attribute:!0,type:String,converter:Te,reflect:!1,hasChanged:vt},mh=(e=vh,t,r)=>{const{kind:i,metadata:s}=r;let o=globalThis.litPropertyMetadata.get(s);if(o===void 0&&globalThis.litPropertyMetadata.set(s,o=new Map),i==="setter"&&((e=Object.create(e)).wrapped=!0),o.set(r.name,e),i==="accessor"){const{name:a}=r;return{set(n){const u=t.get.call(this);t.set.call(this,n),this.requestUpdate(a,u,e,!0,n)},init(n){return n!==void 0&&this.C(a,void 0,e,n),n}}}if(i==="setter"){const{name:a}=r;return function(n){const u=this[a];t.call(this,n),this.requestUpdate(a,u,e,!0,n)}}throw Error("Unsupported decorator location: "+i)};function C(e){return(t,r)=>typeof r=="object"?mh(e,t,r):((i,s,o)=>{const a=s.hasOwnProperty(o);return s.constructor.createProperty(o,i),a?Object.getOwnPropertyDescriptor(s,o):void 0})(e,t,r)}function R(e){return C({...e,state:!0,attribute:!1})}var _u=(e,t,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,r),r);function lt(e,t){return(r,i,s)=>{const o=a=>a.renderRoot?.querySelector(e)??null;if(t){const{get:a,set:n}=typeof i=="object"?r:s??(()=>{const u=Symbol();return{get(){return this[u]},set(d){this[u]=d}}})();return _u(r,i,{get(){let u=a.call(this);return u===void 0&&(u=o(this),(u!==null||this.hasUpdated)&&n.call(this,u)),u}})}return _u(r,i,{get(){return o(this)}})}}var dt,J=class extends ee{constructor(){super(),ph(this,dt,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){const r=new CustomEvent(e,$e({bubbles:!0,cancelable:!1,composed:!0,detail:{}},t));return this.dispatchEvent(r),r}static define(e,t=this,r={}){const i=customElements.get(e);if(!i){try{customElements.define(e,t,r)}catch{customElements.define(e,class extends t{},r)}return}let s=" (unknown version)",o=s;"version"in t&&t.version&&(s=" v"+t.version),"version"in i&&i.version&&(o=" v"+i.version),!(s&&o&&s===o)&&console.warn(`Attempted to register <${e}>${s}, but <${e}>${o} has already been registered.`)}attributeChangedCallback(e,t,r){hh(this,dt)||(this.constructor.elementProperties.forEach((i,s)=>{i.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),fh(this,dt,!0)),super.attributeChangedCallback(e,t,r)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,r)=>{e.has(r)&&this[r]==null&&(this[r]=t)})}};dt=new WeakMap,J.version="2.20.1",J.dependencies={},w([C()],J.prototype,"dir",2),w([C()],J.prototype,"lang",2);var Cu=class extends J{constructor(){super(...arguments),this.localize=new fu(this)}render(){return v`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};Cu.styles=[ut,sh];var ke=new WeakMap,De=new WeakMap,Be=new WeakMap,ir=new WeakSet,ct=new WeakMap,bh=class{constructor(e,t){this.handleFormData=r=>{const i=this.options.disabled(this.host),s=this.options.name(this.host),o=this.options.value(this.host),a=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!i&&!a&&typeof s=="string"&&s.length>0&&typeof o<"u"&&(Array.isArray(o)?o.forEach(n=>{r.formData.append(s,n.toString())}):r.formData.append(s,o.toString()))},this.handleFormSubmit=r=>{var i;const s=this.options.disabled(this.host),o=this.options.reportValidity;this.form&&!this.form.noValidate&&((i=ke.get(this.form))==null||i.forEach(a=>{this.setUserInteracted(a,!0)})),this.form&&!this.form.noValidate&&!s&&!o(this.host)&&(r.preventDefault(),r.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),ct.set(this.host,[])},this.handleInteraction=r=>{const i=ct.get(this.host);i.includes(r.type)||i.push(r.type),i.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){const r=this.form.querySelectorAll("*");for(const i of r)if(typeof i.checkValidity=="function"&&!i.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){const r=this.form.querySelectorAll("*");for(const i of r)if(typeof i.reportValidity=="function"&&!i.reportValidity())return!1}return!0},(this.host=e).addController(this),this.options=$e({form:r=>{const i=r.form;if(i){const o=r.getRootNode().querySelector(`#${i}`);if(o)return o}return r.closest("form")},name:r=>r.name,value:r=>r.value,defaultValue:r=>r.defaultValue,disabled:r=>{var i;return(i=r.disabled)!=null?i:!1},reportValidity:r=>typeof r.reportValidity=="function"?r.reportValidity():!0,checkValidity:r=>typeof r.checkValidity=="function"?r.checkValidity():!0,setValue:(r,i)=>r.value=i,assumeInteractionOn:["sl-input"]},t)}hostConnected(){const e=this.options.form(this.host);e&&this.attachForm(e),ct.set(this.host,[]),this.options.assumeInteractionOn.forEach(t=>{this.host.addEventListener(t,this.handleInteraction)})}hostDisconnected(){this.detachForm(),ct.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){const e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,ke.has(this.form)?ke.get(this.form).add(this.host):ke.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),De.has(this.form)||(De.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Be.has(this.form)||(Be.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;const e=ke.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),De.has(this.form)&&(this.form.reportValidity=De.get(this.form),De.delete(this.form)),Be.has(this.form)&&(this.form.checkValidity=Be.get(this.form),Be.delete(this.form)),this.form=void 0))}setUserInteracted(e,t){t?ir.add(e):ir.delete(e),e.requestUpdate()}doAction(e,t){if(this.form){const r=document.createElement("button");r.type=e,r.style.position="absolute",r.style.width="0",r.style.height="0",r.style.clipPath="inset(50%)",r.style.overflow="hidden",r.style.whiteSpace="nowrap",t&&(r.name=t.name,r.value=t.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(i=>{t.hasAttribute(i)&&r.setAttribute(i,t.getAttribute(i))})),this.form.append(r),r.click(),r.remove()}}getForm(){var e;return(e=this.form)!=null?e:null}reset(e){this.doAction("reset",e)}submit(e){this.doAction("submit",e)}setValidity(e){const t=this.host,r=!!ir.has(t),i=!!t.required;t.toggleAttribute("data-required",i),t.toggleAttribute("data-optional",!i),t.toggleAttribute("data-invalid",!e),t.toggleAttribute("data-valid",e),t.toggleAttribute("data-user-invalid",!e&&r),t.toggleAttribute("data-user-valid",e&&r)}updateValidity(){const e=this.host;this.setValidity(e.validity.valid)}emitInvalidEvent(e){const t=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});e||t.preventDefault(),this.host.dispatchEvent(t)||e?.preventDefault()}},sr=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),Vh=Object.freeze(wu($e({},sr),{valid:!1,valueMissing:!0})),Hh=Object.freeze(wu($e({},sr),{valid:!1,customError:!0})),wh=W`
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
`,yh=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=r=>{const i=r.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===e.ELEMENT_NODE){const t=e;if(t.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}},or="";function Eu(e){or=e}function _h(e=""){if(!or){const t=[...document.getElementsByTagName("script")],r=t.find(i=>i.hasAttribute("data-shoelace"));if(r)Eu(r.getAttribute("data-shoelace"));else{const i=t.find(o=>/shoelace(\.min)?\.js($|\?)/.test(o.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(o.src));let s="";i&&(s=i.getAttribute("src")),Eu(s.split("/").slice(0,-1).join("/"))}}return or.replace(/\/$/,"")+(e?`/${e.replace(/^\//,"")}`:"")}var Ch={name:"default",resolver:e=>_h(`assets/icons/${e}.svg`)},Eh=Ch,Au={caret:`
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
  `},Ah={name:"system",resolver:e=>e in Au?`data:image/svg+xml,${encodeURIComponent(Au[e])}`:""},xh=Ah,$h=[Eh,xh],ar=[];function kh(e){ar.push(e)}function Dh(e){ar=ar.filter(t=>t!==e)}function xu(e){return $h.find(t=>t.name===e)}var Bh=W`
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
`;function nr(e,t){const r=$e({waitUntilFirstUpdate:!1},t);return(i,s)=>{const{update:o}=i,a=Array.isArray(e)?e:[e];i.update=function(n){a.forEach(u=>{const d=u;if(n.has(d)){const g=n.get(d),l=this[d];g!==l&&(!r.waitUntilFirstUpdate||this.hasUpdated)&&this[s](g,l)}}),o.call(this,n)}}}var Se=Symbol(),ht=Symbol(),ur,lr=new Map,G=class extends J{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(e,t){var r;let i;if(t?.spriteSheet)return this.svg=v`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(i=await fetch(e,{mode:"cors"}),!i.ok)return i.status===410?Se:ht}catch{return ht}try{const s=document.createElement("div");s.innerHTML=await i.text();const o=s.firstElementChild;if(((r=o?.tagName)==null?void 0:r.toLowerCase())!=="svg")return Se;ur||(ur=new DOMParser);const n=ur.parseFromString(o.outerHTML,"text/html").body.querySelector("svg");return n?(n.part.add("svg"),document.adoptNode(n)):Se}catch{return Se}}connectedCallback(){super.connectedCallback(),kh(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Dh(this)}getIconSource(){const e=xu(this.library);return this.name&&e?{url:e.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var e;const{url:t,fromLibrary:r}=this.getIconSource(),i=r?xu(this.library):void 0;if(!t){this.svg=null;return}let s=lr.get(t);if(s||(s=this.resolveIcon(t,i),lr.set(t,s)),!this.initialRender)return;const o=await s;if(o===ht&&lr.delete(t),t===this.getIconSource().url){if(Pc(o)){if(this.svg=o,i){await this.updateComplete;const a=this.shadowRoot.querySelector("[part='svg']");typeof i.mutator=="function"&&a&&i.mutator(a)}return}switch(o){case ht:case Se:this.svg=null,this.emit("sl-error");break;default:this.svg=o.cloneNode(!0),(e=i?.mutator)==null||e.call(i,this.svg),this.emit("sl-load")}}}render(){return this.svg}};G.styles=[ut,Bh],w([R()],G.prototype,"svg",2),w([C({reflect:!0})],G.prototype,"name",2),w([C()],G.prototype,"src",2),w([C()],G.prototype,"label",2),w([C({reflect:!0})],G.prototype,"library",2),w([nr("label")],G.prototype,"handleLabelChange",1),w([nr(["name","src","library"])],G.prototype,"setIcon",1);var Sh=Ve(class extends He{constructor(e){if(super(e),e.type!==V.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in t)t[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(t)}const r=e.element.classList;for(const i of this.st)i in t||(r.remove(i),this.st.delete(i));for(const i in t){const s=!!t[i];s===this.st.has(i)||this.nt?.has(i)||(s?(r.add(i),this.st.add(i)):(r.remove(i),this.st.delete(i)))}return M}}),$u=Symbol.for(""),jh=e=>{if(e?.r===$u)return e?._$litStatic$},ku=(e,...t)=>({_$litStatic$:t.reduce((r,i,s)=>r+(o=>{if(o._$litStatic$!==void 0)return o._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${o}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+e[s+1],e[0]),r:$u}),Du=new Map,dr=e=>(t,...r)=>{const i=r.length;let s,o;const a=[],n=[];let u,d=0,g=!1;for(;d<i;){for(u=t[d];d<i&&(o=r[d],(s=jh(o))!==void 0);)u+=s+t[++d],g=!0;d!==i&&n.push(o),a.push(u),d++}if(d===i&&a.push(t[i]),g){const l=a.join("$$lit$$");(t=Du.get(l))===void 0&&(a.raw=a,Du.set(l,t=a)),r=n}return e(t,...r)},cr=dr(v),qh=dr(Le),Gh=dr(oc),K=e=>e??b,x=class extends J{constructor(){super(...arguments),this.formControlController=new bh(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new yh(this,"[default]","prefix","suffix"),this.localize=new fu(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:sr}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){const e=this.isLink(),t=e?ku`a`:ku`button`;return cr`
      <${t}
        part="base"
        class=${Sh({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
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
        ${this.caret?cr` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?cr`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${t}>
    `}};x.styles=[ut,wh],x.dependencies={"sl-icon":G,"sl-spinner":Cu},w([lt(".button")],x.prototype,"button",2),w([R()],x.prototype,"hasFocus",2),w([R()],x.prototype,"invalid",2),w([C()],x.prototype,"title",2),w([C({reflect:!0})],x.prototype,"variant",2),w([C({reflect:!0})],x.prototype,"size",2),w([C({type:Boolean,reflect:!0})],x.prototype,"caret",2),w([C({type:Boolean,reflect:!0})],x.prototype,"disabled",2),w([C({type:Boolean,reflect:!0})],x.prototype,"loading",2),w([C({type:Boolean,reflect:!0})],x.prototype,"outline",2),w([C({type:Boolean,reflect:!0})],x.prototype,"pill",2),w([C({type:Boolean,reflect:!0})],x.prototype,"circle",2),w([C()],x.prototype,"type",2),w([C()],x.prototype,"name",2),w([C()],x.prototype,"value",2),w([C()],x.prototype,"href",2),w([C()],x.prototype,"target",2),w([C()],x.prototype,"rel",2),w([C()],x.prototype,"download",2),w([C()],x.prototype,"form",2),w([C({attribute:"formaction"})],x.prototype,"formAction",2),w([C({attribute:"formenctype"})],x.prototype,"formEnctype",2),w([C({attribute:"formmethod"})],x.prototype,"formMethod",2),w([C({attribute:"formnovalidate",type:Boolean})],x.prototype,"formNoValidate",2),w([C({attribute:"formtarget"})],x.prototype,"formTarget",2),w([nr("disabled",{waitUntilFirstUpdate:!0})],x.prototype,"handleDisabledChange",1);var Ph=W`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,je=class extends J{constructor(){super(...arguments),this.disableRole=!1,this.label=""}handleFocus(e){const t=Pe(e.target);t?.toggleAttribute("data-sl-button-group__button--focus",!0)}handleBlur(e){const t=Pe(e.target);t?.toggleAttribute("data-sl-button-group__button--focus",!1)}handleMouseOver(e){const t=Pe(e.target);t?.toggleAttribute("data-sl-button-group__button--hover",!0)}handleMouseOut(e){const t=Pe(e.target);t?.toggleAttribute("data-sl-button-group__button--hover",!1)}handleSlotChange(){const e=[...this.defaultSlot.assignedElements({flatten:!0})];e.forEach(t=>{const r=e.indexOf(t),i=Pe(t);i&&(i.toggleAttribute("data-sl-button-group__button",!0),i.toggleAttribute("data-sl-button-group__button--first",r===0),i.toggleAttribute("data-sl-button-group__button--inner",r>0&&r<e.length-1),i.toggleAttribute("data-sl-button-group__button--last",r===e.length-1),i.toggleAttribute("data-sl-button-group__button--radio",i.tagName.toLowerCase()==="sl-radio-button"))})}render(){return v`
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
    `}};je.styles=[ut,Ph],w([lt("slot")],je.prototype,"defaultSlot",2),w([R()],je.prototype,"disableRole",2),w([C()],je.prototype,"label",2);function Pe(e){var t;const r="sl-button, sl-radio-button";return(t=e.closest(r))!=null?t:e.querySelector(r)}var Oh=W`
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
`,Fh=W`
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
`,Nh=W`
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
`,fe={free:{name:["Freie Notizen","Free notes"],sections:[["Notizen","Notes"]]},experiment:{name:["Versuchsprotokoll","Experiment report"],sections:[["Fragestellung","Research question"],["Vermutung","Hypothesis"],["Aufbau und Durchf\xFChrung","Setup and procedure"],["Beobachtungen und Messwerte","Observations and measurements"],["Auswertung","Evaluation"]]},source:{name:["Quellenanalyse","Source analysis"],sections:[["Herkunft","Origin"],["Kernaussage","Main claim"],["Belege","Evidence"],["Einordnung","Context"]]},comparison:{name:["Vergleich","Comparison"],sections:[["Vergleichskriterien","Comparison criteria"],["Befunde zu A","Findings for A"],["Befunde zu B","Findings for B"],["Gemeinsamkeiten und Unterschiede","Similarities and differences"],["Fazit","Conclusion"]]},media:{name:["Text oder Medien erschlie\xDFen","Analyse text or media"],sections:[["Kernaussage","Main idea"],["Wichtige Stelle","Key passage"],["Eigene Erkl\xE4rung","My explanation"],["Offene Frage","Open question"]]},solution:{name:["L\xF6sungsweg dokumentieren","Document a solution"],sections:[["Gegeben und gesucht","Known and unknown"],["Ansatz","Method"],["Rechenweg oder Skizze","Calculation or sketch"],["Ergebnispr\xFCfung","Check the result"]]},reflection:{name:["Lernreflexion","Learning reflection"],sections:[["Das habe ich verstanden","What I understood"],["Hier bin ich unsicher","What I am unsure about"],["N\xE4chster Schritt","Next step"]]}},Th=Object.keys(fe).map(e=>{const[t,r]=fe[e].name;return{value:e,label:{_:r,de:t,"de-DE":t}}});function Mh(e,t,r){if(t)try{const{base:i,sections:s}=JSON.parse(t);if(i===e&&Array.isArray(s)&&s.length&&s.every(o=>o&&typeof o.id=="string"&&typeof o.title=="string"&&(o.prompt===void 0||typeof o.prompt=="string")&&(o.columns===void 0||Array.isArray(o.columns)&&o.columns.every(a=>typeof a=="string"))))return s}catch{}return(fe[e]??fe.free).sections.map((i,s)=>({id:`${e}-${s}`,title:i[r==="de"?0:1]}))}var Bu={text:"",strokes:[],rows:[]},Lh=Le`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
	<path d="M4 20l4.5-1 11-11-3.5-3.5-11 11L4 20zm10.5-14L18 9.5"/>
</svg>`,Su,ju,Pu,Ou,Fu,Nu,Tu,Mu,Lu,hr,zu,E,pr,fr,gr,vr,mr,br,wr,yr,_r;zu=[gh("webwriter-applet-notes")];var F=class Uu extends(hr=ih(Gn,{template:{type:"select",default:"free",label:{_:"Note template",de:"Notizvorlage"},options:Th}}),Lu=[C({attribute:"template-layout",reflect:!0})],Mu=[R()],Tu=[R()],Nu=[R()],Fu=[R()],Ou=[R()],Pu=[R()],ju=[lt(".drawer")],Su=[lt(".launch")],hr){constructor(){super(...arguments),I(this,pr,B(E,8,this,"")),B(E,11,this),I(this,fr,B(E,12,this,!1)),B(E,15,this),I(this,gr,B(E,16,this,!1)),B(E,19,this),I(this,vr,B(E,20,this,!1)),B(E,23,this),I(this,mr,B(E,24,this,[])),B(E,27,this),I(this,br,B(E,28,this,{})),B(E,31,this),I(this,wr,B(E,32,this,!1)),B(E,35,this),I(this,yr,B(E,36,this)),B(E,39,this),I(this,_r,B(E,40,this)),B(E,43,this),ve(this,"drawings",new Map),ve(this,"memory",new Map)}get locale(){return this.lang.toLowerCase().startsWith("de")?"de":"en"}text(t,r){return this.locale==="de"?t:r}get sections(){return Mh(this.template,this.templateLayout,this.locale)}get storageKey(){if(!this.id)return;const{origin:t,pathname:r,search:i}=this.ownerDocument.location??location;return Uu.storagePrefix+JSON.stringify([t,r,i,this.id,this.template])}willUpdate(t){if(super.willUpdate(t),!this.hasUpdated||t.has("template")){this.draft=this.memory.get(this.template)??{};const r=this.storageKey;if(this.saveUnavailable=!r,r)try{const i=this.ownerDocument.defaultView.localStorage.getItem(r);i&&(this.draft=JSON.parse(i))}catch{this.saveUnavailable=!0}this.drawings.clear(),this.configuring=!1}}write(t,r){const i={...this.draft,[t]:{...this.draft[t]??Bu,...r}};this.draft=i,this.memory.set(this.template,i);const s=this.storageKey;if(s)try{this.ownerDocument.defaultView.localStorage.setItem(s,JSON.stringify(i))}catch{this.saveUnavailable=!0}}toggleDrawer(t){t?(this.drawer.showPopover(),this.open=!0,this.drawer.querySelector("h2")?.focus()):(this.drawer.hidePopover(),this.open=!1,this.configuring=!1,this.launcher.focus())}startStroke(t,r){if(!this.ink||r.button!==0||this.drawings.has(t))return;r.currentTarget.setPointerCapture(r.pointerId),this.drawings.set(t,{pointer:r.pointerId,points:[]}),this.extendStroke(t,r)}extendStroke(t,r){const i=this.drawings.get(t);if(i?.pointer!==r.pointerId)return;const s=r.currentTarget,{left:o,top:a,width:n,height:u}=s.getBoundingClientRect();if(!n||!u)return;const d=r.getCoalescedEvents?.()??[];for(const g of d.length?d:[r]){const l=Math.max(0,Math.min(900,(g.clientX-o)/n*900)),c=Math.max(0,Math.min(240,(g.clientY-a)/u*240));i.points.push(`${l.toFixed(1)},${c.toFixed(1)}`)}s.querySelector(".preview")?.setAttribute("points",i.points.join(" "))}finishStroke(t,r){const i=this.drawings.get(t);if(i?.pointer!==r.pointerId||(r.type==="pointerup"&&this.extendStroke(t,r),this.drawings.delete(t),r.currentTarget.querySelector(".preview")?.removeAttribute("points"),r.type!=="pointerup"||!i.points.length))return;const o=i.points[0];if(i.points.every(a=>a===o)){const[a,n]=o.split(",").map(Number);i.points.push(`${a+.1},${n}`)}this.write(t,{strokes:[...this.draft[t]?.strokes??[],{points:i.points.join(" "),time:performance.timeOrigin+performance.now()}]})}get lastDrawn(){let t=-1/0,r;for(const i of this.sections){const s=this.draft[i.id]?.strokes.at(-1);s&&s.time>t&&(t=s.time,r=i.id)}return r}undoStroke(){const t=this.lastDrawn;t&&this.write(t,{strokes:this.draft[t].strokes.slice(0,-1)})}renderTable(t,r){const i=t.columns??[];return i.length?v`<div class="table-wrap"><table aria-label=${t.title}>
			<thead><tr>${i.map(s=>v`<th scope="col">${s}</th>`)}</tr></thead>
			<tbody>${r.map((s,o)=>v`<tr>${i.map((a,n)=>v`<td>
				<input aria-label=${`${a}, ${o+1}`} .value=${ue(s[n]??"")}
					@input=${u=>{const d=r.map(g=>[...g]);d[o][n]=u.target.value,this.write(t.id,{rows:d})}}>
			</td>`)}</tr>`)}</tbody>
		</table><sl-button size="small" type="button" @click=${()=>this.write(t.id,{rows:[...r,i.map(()=>"")]})}>
			${this.text("Messwert hinzuf\xFCgen","Add measurement")}</sl-button></div>`:b}renderSection(t){const r=this.draft[t.id]??Bu;return v`<section class="note">
			<h3>${t.title}</h3>
			${t.prompt?v`<p class="prompt">${t.prompt}</p>`:b}
			${!this.ink||r.text?v`<textarea aria-label=${t.title} .value=${ue(r.text)} ?readonly=${this.ink}
				@input=${i=>this.write(t.id,{text:i.target.value})}></textarea>`:b}
			${this.ink||r.strokes.length?v`<svg class=${this.ink?"ink active":"ink"}
				viewBox="0 0 900 240" preserveAspectRatio="none" role="img" aria-label=${this.text("Handschrift","Handwriting")}
				@pointerdown=${i=>this.startStroke(t.id,i)}
				@pointermove=${i=>this.extendStroke(t.id,i)}
				@pointerup=${i=>this.finishStroke(t.id,i)}
				@pointercancel=${i=>this.finishStroke(t.id,i)}
				@lostpointercapture=${i=>this.finishStroke(t.id,i)}>
				${r.strokes.map(i=>Le`<polyline points=${i.points}></polyline>`)}
				<polyline class="preview"></polyline>
			</svg>`:b}
			${this.renderTable(t,r.rows)}
		</section>`}updateLayout(t,r){this.layoutDraft=this.layoutDraft.map(i=>i.id===t?{...i,...r}:i)}moveSection(t,r){const i=[...this.layoutDraft];[i[t],i[t+r]]=[i[t+r],i[t]],this.layoutDraft=i}renderTemplateEditor(){return v`
			${Lt(this.layoutDraft,t=>t.id,(t,r)=>v`<section class="note">
				<label>${this.text("\xDCberschrift","Heading")} <input .value=${ue(t.title)} @input=${i=>this.updateLayout(t.id,{title:i.target.value})}></label>
				<label>${this.text("Leitfrage","Prompt")} <input .value=${ue(t.prompt??"")} @input=${i=>this.updateLayout(t.id,{prompt:i.target.value})}></label>
				<label>${this.text("Tabellenspalten (mit | trennen)","Table columns (separate with |)")}
					<input .value=${(t.columns??[]).join(" | ")} @change=${i=>this.updateLayout(t.id,{columns:i.target.value.split("|").map(s=>s.trim()).filter(Boolean)})}></label>
				<div class="row-actions">
					<sl-button size="small" type="button" aria-label=${this.text("Nach oben","Move up")} ?disabled=${r===0}
						@click=${()=>this.moveSection(r,-1)}>↑</sl-button>
					<sl-button size="small" type="button" aria-label=${this.text("Nach unten","Move down")} ?disabled=${r===this.layoutDraft.length-1}
						@click=${()=>this.moveSection(r,1)}>↓</sl-button>
					<sl-button size="small" type="button" ?disabled=${this.layoutDraft.length<=1}
						@click=${()=>this.layoutDraft=this.layoutDraft.filter(i=>i.id!==t.id)}>${this.text("Entfernen","Remove")}</sl-button>
				</div>
			</section>`)}
			<div class="row-actions">
				<sl-button size="small" type="button" @click=${()=>this.layoutDraft=[...this.layoutDraft,{id:crypto.randomUUID(),title:this.text("Neuer Abschnitt","New section")}]}>${this.text("Abschnitt hinzuf\xFCgen","Add section")}</sl-button>
				<sl-button size="small" type="button" variant="primary" ?disabled=${this.layoutDraft.some(t=>!t.title.trim())}
					@click=${()=>{this.templateLayout=JSON.stringify({base:this.template,sections:this.layoutDraft}),this.configuring=!1}}>${this.text("Vorlage speichern","Save template")}</sl-button>
			</div>`}render(){const t=(fe[this.template]??fe.free).name[this.locale==="de"?0:1],r=this.text("Notizen","Notes");return v`
			<sl-button class="launch" size="small" type="button" aria-label=${r} title=${r} aria-expanded=${this.open}
				@click=${()=>this.toggleDrawer(!0)}>${Lh}</sl-button>
			<aside class="drawer" popover="manual" role="region" aria-labelledby="drawer-title" contenteditable="false"
				data-ww-capture-selection="false" @keydown=${i=>{i.key==="Escape"&&(i.stopPropagation(),this.toggleDrawer(!1))}}>
				<header class="toolbar">
					<h2 id="drawer-title" tabindex="-1">${t}</h2>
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
					${this.configuring?this.renderTemplateEditor():Lt(this.sections,i=>i.id,i=>this.renderSection(i))}
					${this.saveUnavailable&&Object.keys(this.draft).length?v`<p class="status" role="status">${this.text("Notizen bleiben nur w\xE4hrend dieser Sitzung erhalten.","Notes are kept for this session only.")}</p>`:b}
				</div>
			</aside>`}};E=Gu(hr),pr=new WeakMap,fr=new WeakMap,gr=new WeakMap,vr=new WeakMap,mr=new WeakMap,br=new WeakMap,wr=new WeakMap,yr=new WeakMap,_r=new WeakMap,z(E,4,"templateLayout",Lu,F,pr),z(E,4,"open",Mu,F,fr),z(E,4,"ink",Tu,F,gr),z(E,4,"configuring",Nu,F,vr),z(E,4,"layoutDraft",Fu,F,mr),z(E,4,"draft",Ou,F,br),z(E,4,"saveUnavailable",Pu,F,wr),z(E,4,"drawer",ju,F,yr),z(E,4,"launcher",Su,F,_r),F=z(E,0,"WebwriterAppletNotes",zu,F),ve(F,"scopedElements",{"sl-button":x,"sl-button-group":je}),ve(F,"styles",[Oh,Fh,Nh]),ve(F,"storagePrefix","webwriter-applet-notes/v1/"),B(E,1,F);var zh=F;export{zh as WebwriterAppletNotes};/*! Bundled license information:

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
