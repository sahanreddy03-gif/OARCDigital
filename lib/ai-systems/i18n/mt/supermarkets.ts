import type { AiSystemContent } from "@/lib/ai-systems/types";

// Maltese twin of lib/ai-systems/supermarkets.ts (/mt/ai/supermarkets).
// Same structure, same numbers, same icons, same source links.
const supermarkets: AiSystemContent = {
  slug: "supermarkets",
  name: "Supermarkits u ħwienet kbar",
  barLabel: "AI għall-ħwienet",
  business: "supermarkit",
  metaTitle: "Sistema tal-AI għas-Supermarkits f'Malta | OARC Digital",
  metaDescription:
    "Sistema tal-AI għas-supermarkit, il-mall jew il-katina tiegħek f'Malta. Fornituri, stokk, prezzijiet, kompetituri, ordnijiet online u marketing. Tiddeċiedi int.",
  updated: "2026-11-30",
  serviceType: "Sistema tal-AI u awtomazzjoni għas-supermarkits, l-ipermarkits, il-malls u l-katini tal-ħwienet",
  schemaDescription:
    "Sistema tal-AI mibnija madwar kull supermarkit, ipermarkit, shopping mall u katina tal-ħwienet f'Malta. Twieġeb lill-klijenti 24/7 bit-telefon u bil-messaġġi, tieħu ħsieb l-ordnijiet online u l-ħinijiet tal-kunsinna, issegwi l-prezzijiet tal-kompetituri fuq l-ixkafef kuljum, taqra l-ittri tal-prezzijiet tal-fornituri, tabbozza l-ordnijiet tax-xiri qabel ma jitbattlu l-ixkafef, tiċċekkja kull fattura tal-fornitur mal-ordni u mal-kunsinna, tnaqqas il-ħela fl-ikel frisk u fil-prodotti qrib l-iskadenza, tmexxi l-offerti tal-ġimgħa u l-fuljett, tieħu ħsieb is-social media u r-reklami tal-prodotti, u żżomm il-kontijiet, l-istokk u l-karti f'ordni. Il-buyers u l-maniġers jiddeċiedu kull prezz, promozzjoni, ftehim ma' fornitur u rifużjoni. Imwaqqfa u mmexxija mit-tim ta' OARC Digital f'Malta.",
  hub: {
    title: "Supermarkits u ħwienet kbar",
    body: "Xkafef mimlija, prezzijiet kompetittivi u kull klijent jieħu tweġiba. Fornituri, stokk, ordnijiet online u marketing f'sistema waħda. Jiddeċiedu l-buyers tiegħek.",
    gain: "Supermarkits, ipermarkits, malls u katini tal-moda",
  },

  lightAreas: true,

  hero: {
    pill: "Inwaqqfuha għalik fi 72 siegħa",
    kicker: "Fl-aħħar, għandek",
    h1Before: "Sistema waħda sħiħa tal-AI mibnija madwar",
    h1Highlight: "is-supermarkit tiegħek.",
    sub: "Aġenti tal-intelliġenza artifiċjali (AI), imħarrġin fuq il-ħwienet tiegħek, iwieġbu lil kull klijent, jieħdu ħsieb kull ordni online u jitkellmu mal-fornituri tiegħek. Is-sistema tara l-prezzijiet tal-kompetituri kull filgħodu, tordna qabel ma jitbattlu l-ixkafef, tiċċekkja kull fattura u tmexxi l-offerti, ir-reklami u s-social media tiegħek. Id-deċiżjonijiet li jgħoddu jibqgħu f'idejn il-buyers tiegħek.",
    primaryCta: "Ħu x-xahar b'xejn tiegħek",
    secondaryCta: "Ibbukkja telefonata ta' konsultazzjoni",
    note: "L-ewwel xahar b'xejn. Il-marketing inkluż għal żmien limitat. Imwaqqfa u mmexxija mit-tim ta' OARC f'Malta.",
  },

  film: {
    title: "Ara żieda fil-prezz ta' fornitur wieħed, mill-ittra sal-iva tiegħek",
    scenes: [
      {
        clock: "It-Tnejn · 07:10",
        caption: "Fornitur jibgħat email b'żieda fil-prezz fuq 42 prodott qabel ma jasal il-buyer tiegħek.",
        result: "Moqri u mqabbel fi ftit minuti",
        visual: {
          type: "chat",
          initials: "MV",
          name: "Mark V. · fornitur tal-prodotti tal-ħalib",
          origin: "Email · lista ġdida tal-prezzijiet mehmuża",
          status: "Moqri",
          messages: [
            { from: "in", text: "Bonġu. Mill-1 ta' Marzu l-prezzijiet tal-lista tagħna jogħlew fuq 42 prodott. Il-fajl il-ġdid tal-prezzijiet mehmuż.", time: "07:10" },
            { from: "out", text: "Bonġu Mark, grazzi. Il-fajl wasalna. Il-buyer tagħna jwieġbek sal-Ħamis.", time: "07:11" },
            { from: "in", text: "Grazzi. Lesti nitkellmu wkoll dwar appoġġ għall-promozzjonijiet ta' Marzu.", time: "07:15" },
          ],
          done: { before: "42 prodott imqabbla mal-istokk tiegħek · ", strong: "4 żbalji misjuba fil-fajl tal-prezzijiet", after: " · mgħoddija lill-buyer tiegħek" },
        },
      },
      {
        clock: "It-Tnejn · 07:40",
        caption: "Tiċċekkja kull prodott mal-marġini tiegħek u mal-prezzijiet ta' erba' kompetituri fuq l-ixkafef.",
        result: "Tweġiba ċara għal kull prodott",
        visual: {
          type: "rows",
          title: "Żieda fil-prezz · fornitur tal-ħalib · 42 prodott",
          hint: "Iċċekkjati ma' 4 kompetituri u mal-marġini tiegħek",
          action: "tag",
          rows: [
            { badge: "30", title: "Fil-livell tas-suq", detail: "Il-kompetituri diġà għollew. Il-marġini tiegħek jibqgħu sodi b'bidla żgħira fil-prezz fuq l-ixkaffa.", tag: "Suġġeriment: iva" },
            { badge: "8", top: true, title: "Il-kompetituri għadhom orħos", detail: "Il-butir ta' 250g jinbiegħ orħos fi 3 ħwienet tal-kompetituri. Ta' min tinnegozja.", tag: "Innegozja" },
            { badge: "4", title: "Żbalji fil-fajl tal-prezzijiet", detail: "Daqs tal-pakkett ħażin fuq 2 prodotti, prezz qadim fuq 2. Il-fornitur intalab jirranġahom.", tag: "Mitlub" },
          ],
        },
      },
      {
        clock: "Il-Ħamis · 09:30",
        caption: "Jiddeċiedi l-buyer tiegħek. Imbagħad isegwu t-tweġiba, it-tikketti u l-websajt.",
        result: "Xejn ma jinbidel mingħajr l-iva tiegħek",
        visual: {
          type: "timeline",
          title: "Żieda fil-prezz tal-ħalib · 42 prodott",
          subtitle: "Prezzijiet ġodda mill-1 ta' Marzu",
          steps: [
            { when: "09:30", title: "Jiddeċiedi l-buyer tiegħek", detail: "Iva fuq 30 prodott, kontro-offerta fuq 8, u talba għal appoġġ għall-promozzjonijiet ta' Marzu.", key: true, tag: "Approvata mill-buyer tiegħek" },
            { when: "09:31", title: "Tweġiba mibgħuta lill-fornitur", detail: "It-tweġiba tal-buyer tiegħek, prodott b'prodott, f'email waħda ċara." },
            { when: "1 ta' Marzu", title: "Jinbidlu t-tikketti u l-prezzijiet online", detail: "Tikketti ġodda tal-ixkafef għal kull ħanut. Il-websajt u l-app aġġornati dakinhar filgħodu." },
          ],
        },
      },
    ],
  },

  dashboard: {
    title: "Kull ħanut fuq skrin wieħed.",
    body: "Kull filgħodu: xkafef vojta, ordnijiet online, problemi mal-fornituri, bidliet fil-prezzijiet tal-kompetituri u x'qed jistenna l-iva tiegħek.",
    org: "Is-Supermarkit Tiegħek",
    search: "Staqsi kwalunkwe ħaġa… “Liema prodotti spiċċaw fi tmiem il-ġimgħa li għadda?”",
    initials: "DG",
    nav: [
      { label: "Illum" }, { label: "Ħwienet" }, { label: "Stokk", badge: "14" }, { label: "Fornituri" },
      { label: "Prezzijiet" }, { label: "Offerti" }, { label: "Ordnijiet online" }, { label: "Klijenti" }, { label: "Rapporti" },
    ],
    greeting: "Bonġu, Daniel",
    status: "Qed taħdem · 212-il messaġġ tal-klijenti mwieġeb matul il-lejl",
    kpis: [
      { label: "Xkafef vojta misjuba dalgħodu", value: "14", note: "9 mimlija qabel l-10:00" },
      { label: "Ordnijiet online illum", value: "186", note: "6 bidliet fil-ħin tal-kunsinna solvuti" },
      { label: "Fatturi tal-fornituri ċċekkjati", value: "63", note: "4 ma jaqblux mal-kunsinna", alert: true },
      { label: "Prodotti bi prezz ogħla mill-kompetituri", value: "11", note: "Suġġerimenti lesti għall-buyer tiegħek" },
    ],
    todoTitle: "Jeħtieġu lilek illum",
    todos: [
      { initials: "PR", title: "Żieda fil-prezz tal-ħalib · 42 prodott", detail: "30 jidhru ġusti, 8 ta' min tinnegozjahom, 4 żbalji fil-fajl.", tag: "Approva", on: true },
      { initials: "IN", title: "Fattura b'3 kaxxi neqsin · distributur tax-xorb", detail: "Iċċarġjati 40 kaxxa, waslu 37. Nota ta' kreditu abbozzata.", tag: "Iċċekkja" },
      { initials: "FR", title: "Jogurts li jiskadu l-Ġimgħa · 3 ħwienet", detail: "320 jogurt. Issuġġerit tnaqqis fil-prezz mill-Erbgħa.", tag: "Iddeċiedi" },
      { initials: "LF", title: "Il-fuljett tal-ġimgħa d-dieħla · 48 offerta", detail: "Id-disinn, il-posts għas-social media u r-reklami lesti għall-iva tiegħek.", tag: "Irrevedi" },
    ],
    chartTitle: "Il-bejgħ ta' din il-ġimgħa, il-ħwienet kollha",
    bars: [
      { label: "Tne", h: 58 }, { label: "Tli", h: 52 }, { label: "Erb", h: 61 }, { label: "Ħam", h: 70 },
      { label: "Ġim", h: 92 }, { label: "Sib", h: 100 }, { label: "Ħad", h: 74 },
    ],
    chartFoot: { label: "Ordnijiet online mwieġba u kkunsinnati fil-ħin", value: "98%" },
    chatFloat: {
      channel: "WhatsApp · ordni online",
      time: "21:14",
      incoming: "Hello, tistgħu tmexxu l-kunsinna ta' għada għal wara s-sitta? Għadni x-xogħol.",
      reply: "L-ebda problema. L-ordni tiegħek issa tasal għada bejn is-18:00 u l-20:00.",
      receipt: "Imwieġba f'20 sekonda · ħin mibdul",
    },
    alertFloat: {
      label: "Għassa tal-prezzijiet · issa",
      title: "Kompetitur naqqas iż-żejt taż-żebbuġa ta' 1L bi 12%",
      detail: "Il-prezz tiegħek issa huwa l-ogħla minn 4. Suġġeriment lest għall-buyer tiegħek.",
      tag: "Iċċekkja",
    },
  },

  worksWith: ["Il-kaxxa tiegħek (POS)", "Is-sistema tal-istokk u l-ERP tiegħek", "Is-software tal-kontabilità tiegħek", "Il-ħanut online u l-app tiegħek", "WhatsApp", "Telefonati", "Instagram, Facebook u TikTok", "Excel u email"],

  pillars: {
    label: "Mibnija madwar il-ħwienet tiegħek",
    title: "Il-ħwienet tiegħek. Il-fornituri tiegħek. Il-prezzijiet tiegħek.",
    items: [
      { icon: "store", title: "Kull ħanut u kull prodott f'post wieħed", body: "Stokk, bejgħ, prezzijiet, fornituri u ordnijiet online, f'kull fergħa u fil-maħżen. Stampa waħda, u hija tiegħek." },
      { icon: "link", title: "Taħdem mas-sistemi li għandek", body: "Tikkonnettja mal-kaxxa, mas-sistema tal-istokk, mal-kontabilità u mal-ħanut online tiegħek. Xejn ġdid x'jitgħallmu l-ħaddiema tiegħek." },
      { icon: "shield", title: "Ir-regoli tiegħek, dejjem", body: "Taħdem mir-regoli tal-prezzijiet, mit-termini tal-fornituri u mill-politika tar-rifużjonijiet tiegħek. Kull ħaġa barra minnhom tmur għand persuna." },
    ],
  },

  agents: {
    label: "It-tim tal-AI tiegħek",
    title: "Tliet aġenti tal-AI. Imħarrġin fuq il-ħwienet tiegħek. Jiċċettjaw u jċemplu.",
    intro: "Iwieġbu lill-klijenti, jitkellmu mal-fornituri u jmexxu s-social media tiegħek. Kull wieħed jaf il-ħwienet, il-prodotti, il-prezzijiet u r-regoli tiegħek.",
    note: "Iwieġbu, isegwu, jabbozzaw u jippowstjaw. Qatt ma jiffissaw prezz, jiffirmaw ftehim ma' fornitur jew japprovaw rifużjoni barra mir-regoli tiegħek. Persuna tista' tieħu f'idejha kwalunkwe chat jew telefonata.",
    items: [
      {
        name: "Aġent tal-klijenti",
        title: "Iwieġeb lil kull klijent.",
        points: [
          "Iwieġeb it-telefonati u l-messaġġi fuq WhatsApp, Instagram, il-websajt u l-app f'sekondi, lejl u nhar.",
          "Jaf x'hemm fl-istokk f'kull ħanut, il-ħinijiet tal-ftuħ, l-offerti u l-punti tal-loyalty.",
          "Jieħu ħsieb l-ordnijiet online: ħinijiet tal-kunsinna, fejn waslet l-ordni, sostituzzjonijiet, prodotti neqsin u prodotti rritornati, skont ir-regoli tiegħek.",
        ],
        channels: ["Telefonati bil-vuċi", "WhatsApp", "Websajt u app", "Instagram"],
        result: "L-ebda klijent ma jibqa' jistenna fuq il-linja",
      },
      {
        name: "Aġent tal-fornituri",
        title: "Iżomm il-merkanzija dieħla.",
        points: [
          "Jibgħat l-ordnijiet tax-xiri li japprova l-buyer tiegħek, u jikkonferma d-dati tal-kunsinna mal-fornituri u d-distributuri.",
          "Isegwi l-kunsinni tard bl-email u bit-telefon, u jgħarraf lill-ħanut qabel ma titbattal l-ixkaffa.",
          "Jaqra l-ittri tal-prezzijiet u l-fatturi, jindika kull ħaġa li ma taqbilx u jabbozza n-nota ta' kreditu.",
        ],
        channels: ["Email", "Telefonati bil-vuċi", "WhatsApp", "Portali tal-fornituri"],
        result: "Inqas xkafef vojta, inqas żbalji fil-fatturi",
      },
      {
        name: "Aġent tal-marketing",
        title: "Ibigħ dak li hemm fuq l-ixkafef tiegħek.",
        points: [
          "Jibdel l-offerti tal-ġimgħa tiegħek f'posts, stories, reels u reklami tal-prodotti, lesti għall-iva tiegħek.",
          "Iwieġeb il-kummenti u l-messaġġi fuq il-paġni tiegħek, bil-vuċi tiegħek.",
          "Jibgħat offerti tal-loyalty lill-klijenti li qablu, mibnija fuq dak li fil-fatt jixtru.",
        ],
        channels: ["Instagram", "Facebook", "TikTok", "WhatsApp"],
        result: "Offerti li jarawhom qabel ma joħorġu mid-dar",
      },
    ],
  },

  jobs: {
    label: "Dak kollu li tagħmel",
    title: "Sistema waħda. Wieħed u għoxrin xogħol, mill-fornitur sal-bieb tal-klijent.",
    items: [
      { icon: "search", title: "Issegwi l-prezzijiet tal-kompetituri kuljum", body: "Il-prezzijiet fuq l-ixkafef u online tal-ħwienet li tikkompeti magħhom, prodott b'prodott. Tara min bidel, b'kemm u fejn int ogħla.", gain: "Tkun l-ewwel li tisma' bi gwerra tal-prezzijiet" },
      { icon: "cart", title: "Tordna qabel ma titbattal l-ixkaffa", body: "Tbassar kull prodott mill-bejgħ tiegħek, mill-istaġun, mill-btajjel, mill-festi u mit-temp, u tabbozza l-ordnijiet tax-xiri għall-buyer tiegħek.", gain: "Xkafef mimlija s-Sibt filgħodu" },
      { icon: "receipt", title: "Tiċċekkja kull fattura tal-fornitur", body: "Kull fattura titqabbel mal-ordni u ma' dak li fil-fatt wasal. Kaxxi neqsin, prezzijiet ħżiena u krediti neqsin jiġu indikati.", gain: "Ma tħallasx għal merkanzija li qatt ma rċevejt" },
      { icon: "chat", title: "Twieġeb lil kull klijent, 24/7", body: "Telefonati, WhatsApp, Instagram, il-websajt u l-app tiegħek. Stokk, ħinijiet, offerti u punti tal-loyalty, bil-lingwa tal-klijent.", gain: "L-ebda kju fuq il-linja tat-telefon" },
      { icon: "truck", title: "Tieħu ħsieb l-ordnijiet online u l-kunsinni", body: "Ħinijiet tal-kunsinna, “fejn waslet l-ordni tiegħi”, sostituzzjonijiet għal prodotti neqsin u prodotti rritornati, kollox skont ir-regoli tiegħek.", gain: "Inqas telefonati rrabjati dwar il-kunsinni" },
      { icon: "tag", title: "Tissuġġerixxi prezzijiet u tnaqqis", body: "Mill-marġini tiegħek, mill-prezzijiet tal-kompetituri u mil-livelli tal-istokk. Il-buyer tiegħek japprova, imbagħad isegwu t-tikketti u l-prezzijiet online.", gain: "Prezzijiet kompetittivi mingħajr ma jitilfu l-marġini" },
      { icon: "file", title: "Taqra kull ittra tal-prezzijiet tal-fornituri", body: "Tqabbel il-listi l-ġodda tal-prezzijiet mal-prodotti tiegħek, issib l-iżbalji fil-fajl u turik liema żidiet taċċetta u liema tikkontesta.", gain: "Kull żieda fil-prezz iċċekkjata, mhux mgħoddija bl-addoċċ" },
      { icon: "network", title: "Issegwi l-fornituri u d-distributuri", body: "Tikkonferma d-dati tal-kunsinna, issegwi t-trakkijiet tard bl-email u bit-telefon u tgħarraf lill-ħanut fil-ħin.", gain: "L-ebda xkaffa vojta b'sorpriża" },
      { icon: "package", title: "Iżżomm l-istokk korrett f'kull ħanut", body: "L-istokk tal-ħwienet, tal-maħżen u online f'veduta waħda. Tissuġġerixxi trasferimenti bejn il-fergħat qabel ma terġa' tordna.", gain: "Inqas stokk wieqaf fil-post il-ħażin" },
      { icon: "clock", title: "Tnaqqas il-ħela fl-ikel frisk u fil-prodotti qrib l-iskadenza", body: "Tinduna bil-prodotti qrib id-data tagħhom fil-ħin biex tnaqqsilhom il-prezz, tmexxihom jew tippjana donazzjoni.", gain: "Inqas ikel fiż-żibel" },
      { icon: "image", title: "Tibni l-offerti tal-ġimgħa u l-fuljett", body: "Mill-offerti li japprovaw il-buyers tiegħek: id-disinn tal-fuljett, it-tabelli tal-ixkafef, il-websajt, l-app u l-posts għas-social media, kollox minn lista waħda.", gain: "Lista waħda ta' offerti, kullimkien f'daqqa" },
      { icon: "megaphone", title: "Tmexxi reklami tal-prodotti fuq Meta u Google", body: "Reklami għall-offerti u għall-aqwa prodotti tiegħek, immirati lejn klijenti qrib il-ħwienet tiegħek. Inklużi b'xejn għal żmien limitat.", gain: "Aktar klijenti jidħlu mill-bieb" },
      { icon: "users", title: "Tieħu ħsieb is-social media tiegħek", body: "Tippjana, tikteb u ttella' posts fuq Instagram, Facebook u TikTok, u twieġeb il-kummenti bil-vuċi tiegħek. Inkluż b'xejn għal żmien limitat.", gain: "Il-paġni tiegħek attivi, mingħajr ma tgħabbi lit-tim" },
      { icon: "repeat", title: "Tmexxi l-loyalty u offerti personali", body: "Offerti mibnija fuq dak li fil-fatt jixtri kull klijent. Biss lill-klijenti li qablu, u tweġiba waħda twaqqafhom.", gain: "Klijenti regolari li jerġgħu jiġu kull ġimgħa" },
      { icon: "card", title: "Iżżomm il-kontijiet u l-fatturazzjoni f'ordni", body: "Tqabbel id-dħul tal-kaxxa mal-bank, tħejji l-ħlasijiet lill-fornituri għall-approvazzjoni tiegħek u tlesti ċ-ċifri tal-VAT għall-accountant tiegħek.", gain: "Tmiem ix-xahar mingħajr sahriet sa tard" },
      { icon: "calendar", title: "Tissuġġerixxi r-rosters tal-ħaddiema", body: "Minn kemm tistenna nies f'kull ħanut, siegħa b'siegħa, biex il-kaxxi u l-ixkafef ikunu koperti meta jiġu l-klijenti.", gain: "Il-ħaddiema t-tajbin fil-ħinijiet l-aktar għaddejjin" },
      { icon: "eye", title: "Tinduna b'dak li jonqos mill-firxa tiegħek", body: "Prodotti ġodda mill-fornituri, dak li għadhom kif nedew il-kompetituri u dak li jitolbu l-klijenti u int m'għandekx.", gain: "Iġġibu qabel ma jmorru x'imkien ieħor" },
      { icon: "pen", title: "Twieġeb kull reċensjoni u lment", body: "Tirringrazzja lill-klijenti kuntenti b'isimhom. L-ilmenti jmorru l-ewwel għand il-maniġer tiegħek, bi tweġiba kalma abbozzata.", gain: "L-ebda lment ma jibqa' mingħajr tweġiba" },
      { icon: "trending", title: "Tgħin lil kull ħanut jinstab fuq Google u fit-tweġibiet tal-AI", body: "Il-ħinijiet, il-ħinijiet tal-btajjel u l-offerti korretti fuq il-profil ta' Google ta' kull ħanut, flimkien mas-SEO u max-xogħol li jgħin lil ChatGPT u Gemini jirrakkomandawk.", gain: "Il-klijenti fil-qrib isibu lilek l-ewwel" },
      { icon: "folder", title: "Iżżomm għajnejha fuq id-dati tal-karti tiegħek", body: "Liċenzji, verifiki tas-sigurtà tal-ikel, assigurazzjoni, kontrolli tat-tagħmir u kuntratti mal-fornituri. It-tfakkiriet jibdew ġimgħat qabel.", gain: "L-ebda data ma tgħaddi mingħajr ma tinduna" },
      { icon: "sun", title: "Tinforma lil kull maniġer tal-ħanut kull filgħodu", body: "Il-bejgħ tal-bieraħ, il-kunsinni tal-lum, l-ixkafef vojta, il-prodotti qrib l-iskadenza u x'jeħtieġ l-iva.", gain: "Kull ħanut jibda l-ġurnata jaf kollox" },
    ],
  },

  spotlights: [
    {
      label: "Prezzijiet tal-kompetituri",
      title: "Il-prezz ta' kull kompetitur, iċċekkjat qabel ma tiftaħ.",
      points: [
        "Taqra l-prezzijiet fuq l-ixkafef u online tal-ħwienet li tagħżel int, kuljum.",
        "Tara fejn int ogħla, fejn int orħos u min għadu kif bidel.",
        "Tissuġġerixxi prezz. Jiddeċiedi l-buyer tiegħek, u t-tikketti u l-websajt isegwu.",
      ],
      visual: {
        type: "rows",
        title: "Għassa tal-prezzijiet · dalgħodu",
        hint: "Il-prezz tiegħek kontra 4 kompetituri",
        action: "tag",
        rows: [
          { badge: "+12%", top: true, title: "Żejt taż-żebbuġa 1L · int l-ogħla", detail: "Kompetitur naqqsu matul il-lejl. Il-marġini tiegħek iħalluk tnaqqas inqas.", tag: "Jiddeċiedi l-buyer" },
          { badge: "−6%", title: "Ħrieqi, pakkett jumbo · int l-orħos", detail: "Hemm lok li żżomm il-prezz u minflok iżżid offerta tal-loyalty.", tag: "Suġġeriment lest" },
          { badge: "Ġdid", title: "Kompetitur nieda ħalib tal-ħafur bil-marka tiegħu", detail: "Bi prezz inqas mill-marka ewlenija. Tnejn mill-fornituri tiegħek jagħmlu wieħed.", tag: "Innotat" },
          { badge: "=", title: "Ħobż, ħalib u bajd · fil-livell", detail: "Il-prodotti ta' kuljum tiegħek jaqblu mal-prezzijiet tas-suq f'kull ħanut.", tag: "L-ebda azzjoni" },
        ],
      },
    },
    {
      label: "Fornituri",
      title: "Trakk tard, solvut qabel ma jgħajjat ħadd.",
      points: [
        "Tikkonferma kull kunsinna l-ġurnata ta' qabel u ssegwi kull ma jkun tard.",
        "Jekk kunsinna tiddewwem, il-maniġer tal-ħanut ikun l-ewwel li jsir jaf, b'soluzzjoni lesta.",
        "Kunsinni nieqsa u prezzijiet ħżiena fuq il-fattura jsiru talba għal nota ta' kreditu.",
      ],
      visual: {
        type: "timeline",
        title: "Kunsinna tax-xorb ħafif · 3 ħwienet",
        subtitle: "Mistennija l-Ġimgħa fis-06:00",
        steps: [
          { when: "Ħam 14:00", title: "Kunsinna kkonfermata", detail: "Id-distributur jikkonferma 40 kaxxa għall-Ġimgħa fis-06:00." },
          { when: "Ġim 06:30", title: "It-trakk ma waslx", detail: "L-aġent tal-fornituri jċempel lid-distributur. Ħin ġdid: 09:00." },
          { when: "Ġim 06:32", title: "Il-ħwienet mgħarrfa", detail: "Żewġ ħwienet jirċievu kaxxi mill-maħżen biex ikopru l-filgħodu.", key: true, tag: "L-ixkaffa baqgħet mimlija" },
          { when: "Ġim 09:10", title: "Ikkunsinnati, 37 kaxxa", detail: "Nieqsa 3 kaxxi. Talba għal nota ta' kreditu abbozzata għall-iva tiegħek." },
        ],
      },
    },
    {
      label: "Ordnijiet online",
      title: "Kull ordni online f'idejn tajba, fi kwalunkwe ħin.",
      points: [
        "Il-klijenti jbiddlu l-ħin tal-kunsinna, jistaqsu fejn waslet l-ordni u japprovaw sostituzzjonijiet fuq WhatsApp jew bit-telefon.",
        "Prodott nieqes jissolva skont ir-regoli tiegħek, u kull ħaġa akbar tmur għand persuna.",
        "Ix-xufiera tiegħek u dawk li jippreparaw l-ordnijiet jirċievu l-bidliet fl-istess minuta.",
      ],
      visual: {
        type: "chat",
        initials: "RC",
        name: "Rachel C.",
        origin: "WhatsApp · ordni online",
        status: "Solvuta",
        messages: [
          { from: "out", text: "Hello Rachel, l-ordni tiegħek tasal illum bejn l-16:00 u t-18:00. Spiċċalna l-ħalib skimmed ta' 2L. Jaqbillek 2 ta' 1L minflok?", time: "13:05" },
          { from: "in", text: "Iva, tajjeb. Tistgħu żżidu ħobża kannella?", time: "13:07" },
          { from: "out", text: "Miżjuda. It-total il-ġdid jidher fuq l-irċevuta li nibagħtu mal-ordni. Narawk wara l-erbgħa.", time: "13:07" },
        ],
        slots: ["Sostituzzjoni approvata", "Ħobż miżjud"],
        done: { before: "Sostituzzjoni approvata mill-klijent · ", strong: "prodott miżjud qabel il-preparazzjoni", after: " · ix-xufier aġġornat" },
      },
    },
    {
      label: "Ikel frisk",
      title: "Prodotti qrib l-iskadenza, misjuba fil-ħin biex jinbiegħu, mhux biex jintremew.",
      points: [
        "Taqra l-istokk u d-dati tiegħek u ssib dak li mhux se jinbiegħ fil-ħin.",
        "Tissuġġerixxi tnaqqis fil-prezz, trasferiment lejn ħanut aktar mimli nies jew donazzjoni, kmieni biżżejjed biex jaħdem.",
        "Jiddeċiedi l-maniġer tiegħek. It-tikketti u l-post tal-offerta jsegwu.",
      ],
      visual: {
        type: "rows",
        title: "Qrib l-iskadenza · it-3 ijiem li ġejjin",
        hint: "Il-ħwienet kollha u l-maħżen",
        action: "tag",
        rows: [
          { badge: "Ġim", top: true, title: "Jogurts · 320 fi 3 ħwienet", detail: "Naqqas il-prezz mill-Erbgħa, qabel id-data tal-Ġimgħa.", tag: "Jiddeċiedi l-maniġer" },
          { badge: "Ħam", title: "Boroż tal-insalata · ħanut tal-Mosta", detail: "Il-bejgħ aktar bil-mod din il-ġimgħa. Mexxi 40 borża lejn il-ħanut ta' Paola.", tag: "Trasferiment issuġġerit" },
          { badge: "Sib", title: "Forn · tmiem il-ġurnata", detail: "L-istess xejra bħal tmiem il-ġimgħa li għadda. Offerta fis-18:00 fuq l-app.", tag: "Offerta abbozzata" },
          { badge: "Ħad", title: "Ikliet lesti mkessħin · 60 trej", detail: "Il-bank tal-ikel li taħdem miegħu jista' jiġborhom is-Sibt.", tag: "Donazzjoni ppjanata" },
        ],
      },
    },
    {
      label: "Staqsi kwalunkwe ħaġa",
      title: "Staqsiha bħalma tistaqsi lill-aqwa buyer tiegħek.",
      points: [
        "Ikteb jew għid mistoqsija bi kliem sempliċi. It-tweġiba tiġi mill-bejgħ, l-istokk, il-fatturi u l-prezzijiet tiegħek stess.",
        "L-ebda spreadsheet x'tfittex fih. L-ebda stennija għal rapport.",
      ],
      visual: {
        type: "ask",
        questions: [
          { q: "Liema prodotti spiċċaw fi tmiem il-ġimgħa li għadda?", summary: "Spiċċaw 23 prodott. L-agħar kienu x-xorb ħafif u l-ħobż.", rows: [["Xorb ħafif 1.5L", "Spiċċa fi 3 ħwienet · is-Sibt 15:00"], ["Ħobż kannella", "Spiċċa f'2 ħwienet · il-Ħadd 10:00"], ["Faħam", "Spiċċa f'4 ħwienet · tmiem il-ġimgħa sħun"], ["+ 20 prodott ieħor", "Ara kollox"]] },
          { q: "X'għollew il-fornituri dan ix-xahar?", summary: "6 fornituri għollew il-prezzijiet fuq 118-il prodott.", rows: [["Prodotti tal-ħalib", "42 prodott · 30 aċċettati"], ["Kafè", "18-il prodott · +7% medja"], ["Prodotti tat-tindif", "31 prodott · qed jiġu nnegozjati"], ["+ 3 fornituri oħra", "Ara kollox"]] },
          { q: "Fejn aħna ogħla mill-kompetituri?", summary: "11-il prodott għandhom prezz ogħla mill-4 kompetituri kollha.", rows: [["Żejt taż-żebbuġa 1L", "L-ogħla bi 12%"], ["Trab tal-ħasil 3kg", "L-ogħla bi 8%"], ["Tonn, pakkett ta' 3", "L-ogħla b'5%"], ["+ 8 prodotti oħra", "Ara kollox"]] },
          { q: "Kif marru l-offerti tal-ġimgħa li għaddiet?", summary: "Saru 48 offerta. 9 qabżu l-mira, 6 ma laħquhiex.", rows: [["L-aqwa offerta", "Għaġin 2 għal 1 · 3 darbiet il-bejgħ normali"], ["L-agħar offerta", "Pizza friża · l-ebda żieda"], ["Klijenti ġodda", "410 żjara għall-ewwel darba mir-reklami"], ["Dehriet tal-fuljett", "Websajt, app u social media"]] },
        ],
      },
    },
  ],

  areas: {
    label: "Kull tip ta' ħanut kbir",
    title: "Mill-ipermarkit sal-mall.",
    intro: "Kull ħanut kbir jiddependi mill-fornituri, mill-istokk, mill-prezzijiet u mill-klijenti. Is-sistema ssegwi, tiċċekkja u twieġeb. In-nies tiegħek imexxu l-ħanut.",
    colA: "In-negozju tiegħek",
    colB: "Is-sistema tagħmel",
    colC: "It-tim tiegħek jagħmel",
    items: [
      { name: "Supermarkits u ipermarkits", system: "Tbassar u tabbozza l-ordnijiet, issegwi l-prezzijiet tal-kompetituri, tiċċekkja l-fatturi, tnaqqas il-ħela fil-prodotti qrib l-iskadenza u twieġeb lil kull klijent.", you: "Jixtri tajjeb, imexxi l-ħwienet u jiddeċiedi l-prezzijiet." },
      { name: "Gruppi ta' supermarkits", system: "Tpoġġi kull fergħa fuq skrin wieħed, tmexxi l-istokk bejn il-ħwienet u turik liema fergħa għandha bżonn għajnuna llum.", you: "Jiddeċiedi fejn imorru n-nies, l-istokk u l-flus." },
      { name: "Xiri tal-ikel online u kunsinni", system: "Tieħu ħsieb il-ħinijiet tal-kunsinna, is-sostituzzjonijiet, il-prodotti neqsin u “fejn waslet l-ordni tiegħi”, u żżomm aġġornati lil min jipprepara l-ordnijiet u lix-xufiera.", you: "Jipprepara, jippakkja u jikkunsinna." },
      { name: "Cash & carry u bejgħ bl-ingrossa", system: "Tieħu l-ordnijiet tan-negozji fuq WhatsApp u bit-telefon, issegwi l-ħlasijiet u żżomm korretti l-listi tal-prezzijiet għan-negozji.", you: "Jieħu ħsieb il-klijenti l-kbar." },
      { name: "Shopping malls", system: "Twieġeb lill-viżitaturi dwar il-ħwienet, il-ħinijiet, il-parkeġġ u l-avvenimenti, iżżomm lill-kerrejja infurmati, tieħu ħsieb it-talbiet għall-kiri u tmexxi s-social media tal-mall.", you: "Jimla l-unitajiet u jmexxi ċ-ċentru." },
      { name: "Katini tal-moda u tal-ħwejjeġ", system: "Issib id-daqsijiet fil-ħwienet kollha, tieħu ħsieb ir-ritorni u l-bdil, tippjana t-tnaqqis fil-prezzijiet u ttella' kull kollezzjoni ġdida.", you: "Jagħżel il-firxa u jlibbes il-vetrini." },
      { name: "Department stores, ħwienet tad-dar u tal-elettronika", system: "Twieġeb mistoqsijiet dwar il-prodotti u l-istokk, tibbukkja l-kunsinni u l-installazzjonijiet, u ssegwi l-każijiet tal-garanzija u tat-tiswija.", you: "Ibigħ, jagħti parir u jagħlaq il-bejgħ il-kbir." },
    ],
  },

  wins: {
    label: "Il-klijenti tiegħek iħossuha l-ewwel",
    title: "Jirbħu huma, tirbaħ int.",
    items: [
      { title: "L-ixkaffa mimlija.", body: "Dak li ġew għalih ikun hemm is-Sibt filgħodu. Ma jsuqux sas-supermarkit li jmiss biex isibuh." },
      { title: "Tweġiba, mhux mużika tal-istennija.", body: "Fejn waslet l-ordni tiegħi, għandkomx dan fl-istokk, se tiftħu nhar il-festa. Jieħdu tweġiba vera f'sekondi." },
      { title: "Prezz ġust, u jafu.", body: "Il-prezzijiet tiegħek jibqgħu kompetittivi mas-suq, u l-offerti tiegħek jaslulhom qabel ma jiddeċiedu fejn se jixtru." },
    ],
  },

  live: {
    label: "Kif tibda",
    h2Before: "Inwaqqfuha għalik fi",
    h2Em: "72 siegħa.",
    body: "Niġu aħna, inqabbdu l-linji tat-telefon, il-messaġġi, il-kaxxa u d-data tal-istokk tiegħek, u nwaqqfu l-ewwel parti. Xejn ġdid x'jitgħallmu l-ħaddiema tiegħek.",
    steps: [
      { when: "Illum", title: "Telefonata ta' konsultazzjoni", body: "Dwar il-ħwienet tiegħek, il-fornituri tiegħek u fejn qed jintilfu l-ħin u l-flus." },
      { when: "72 siegħa", title: "L-ewwel sistema tiegħek tkun live", body: "Ġeneralment: kull klijent jieħu tweġiba, u l-prezzijiet tal-kompetituri jiġu ċċekkjati kull filgħodu." },
      { when: "Ġimgħa 2", title: "Il-fornituri u l-istokk imqabbda", body: "L-ordnijiet, il-fatturi, il-listi tal-prezzijiet u l-istokk ta' kull ħanut f'post wieħed." },
      { when: "Kull ġimgħa", title: "Tikber miegħek", body: "Titgħallem dwar il-ħwienet tiegħek, u x-xogħol li jmiss jibda jaħdem." },
    ],
  },

  ways: {
    label: "Ibda minn fejn trid",
    title: "Xogħol wieħed jew in-negozju kollu. Tagħżel int.",
    items: [
      { title: "Solvi xogħol wieħed", body: "Agħżel il-ħaġa li qed tiswik l-aktar u nawtomatizzaw dik biss.", example: "Eżempju: iċċekkja kull fattura tal-fornitur mal-kunsinna." },
      { title: "Aqbad ma' dak li tuża", body: "Żomm il-kaxxa, is-sistema tal-istokk, il-kontabilità u l-ħanut online tiegħek. Aħna naqbdu magħhom.", example: "Eżempju: il-prezzijiet tal-kompetituri jidhru ħdejn tiegħek kull filgħodu." },
      { title: "Is-sistema sħiħa", body: "Dak kollu li hawn f'din il-paġna, mibni madwar il-ħwienet tiegħek, imfassal għalik, u nieħdu ħsiebu aħna.", example: "Eżempju: fornituri, stokk, prezzijiet, klijenti u marketing f'post wieħed." },
      { title: "Għadek m'intix ċert?", body: "Ħafna sidien mhumiex. Inħarsu lejn il-ġimgħa tiegħek u nuruk fejn qed imorru l-flus u s-sigħat.", example: "Telefonata ta' konsultazzjoni b'xejn." },
    ],
  },

  offer: {
    label: "Offerta għal żmien limitat",
    title: "L-ewwel xahar tiegħek b'xejn. Il-marketing inkluż.",
    body: "Inwaqqfuha fi 72 siegħa u nmexxuha miegħek għal xahar. Għal żmien limitat, inmexxu magħha wkoll is-social media u r-reklami tal-prodotti tiegħek, mingħajr ebda spiża żejda. L-ewwel tara r-riżultati fil-ħwienet tiegħek stess.",
    cta: "Ħu x-xahar b'xejn tiegħek",
    secondaryCta: "Ibbukkja telefonata ta' konsultazzjoni",
    listLabel: "X'tieħu",
    items: [
      { strong: "L-ewwel xahar b'xejn.", rest: "Araha taħdem mal-ħwienet, il-fornituri u l-klijenti tiegħek stess qabel tiddeċiedi." },
      { strong: "Il-marketing u s-social media inklużi.", rest: "Għal żmien limitat, mingħajr ebda spiża żejda. Il-baġit tar-reklami li tħallas lil Meta jew Google jibqa' tiegħek." },
      { strong: "Imwaqqfa għalik fi 72 siegħa.", rest: "Inqabbdu t-telefon, il-messaġġi, il-kaxxa u d-data tal-istokk tiegħek. Int ma tibdel xejn." },
      { strong: "Is-sistema hija tiegħek.", rest: "Mibnija madwar il-ħwienet tiegħek, bil-prezzijiet, il-fornituri u r-regoli tiegħek." },
      { strong: "Immexxija minna.", rest: "Infassluha għalik, nieħdu ħsiebha u ntejbuha kull ġimgħa." },
    ],
  },

  calc: {
    label: "In-numri tiegħek",
    title: "Kemm jiswewlek l-ixkafef vojta.",
    mode: "percent",
    inputs: [
      { label: "Klijenti fil-ġimgħa, il-ħwienet kollha", value: 30000 },
      { label: "Klijenti li jsibu xkaffa vojta (%)", value: 5, max: 100 },
      { label: "Bejgħ mitluf kull darba (€)", value: 3 },
    ],
    out1: "Klijenti fil-ġimgħa li jsibu xkaffa vojta",
    out2: "Bejgħ li jista' joħroġ mill-bieb kull ġimgħa",
    footnote: "Mhux kull klijent li jsib xkaffa vojta jitlaq mingħajr ma jixtri, mela ibdel in-numri biex jaqblu mal-ħwienet tiegħek.",
  },

  trust: {
    label: "Tibqa' fit-tmun int",
    title: "Is-sistema tiċċekkja. Int tiddeċiedi.",
    items: [
      { icon: "scale", title: "Persuna tiddeċiedi dak li jgħodd", body: "Il-prezzijiet, il-promozzjonijiet, il-ftehimiet mal-fornituri, il-ħlasijiet u r-rifużjonijiet barra mir-regoli tiegħek jibqgħu f'idejn il-buyers u l-maniġers tiegħek." },
      { icon: "receipt", title: "Il-kaxxa tiegħek tibqa' tiegħek", body: "Taqra r-rapporti tal-kaxxa u tal-istokk tiegħek. Qatt ma toħroġ irċevuti fiskali u qatt ma tibdel prezz fuq il-kaxxa mingħajr l-approvazzjoni tiegħek." },
      { icon: "lock", title: "Id-data hija tiegħek", body: "In-negozju tiegħek ikollu s-sistema privata tiegħu. Id-data tal-klijenti u tal-fornituri tintuża biss għalik u tiġi ttrattata skont il-GDPR. Jekk titlaq, teħodha miegħek." },
      { icon: "users", title: "Tim f'Malta", body: "It-tim ta' OARC f'Birkirkara jwaqqafha, jgħallimha l-ħwienet u r-regoli tiegħek, u jwieġeb it-telefon." },
    ],
  },

  facts: {
    label: "Għaliex issa",
    title: "Marġini dojoq. Kull xkaffa vojta tgħodd.",
    items: [
      { n: "7.2%", l: "Tal-bejgħ bl-imnut madwar id-dinja ntilef fl-2023 minħabba xkafef vojta u stokk żejjed flimkien, skont stima tal-IHL Group.", src: { label: "Studju tal-IHL Group, permezz ta' Retail TouchPoints", href: "https://www.retailtouchpoints.com/features/industry-insights/ihl-study-inventory-distortion-will-cost-retailers-1-77-trillion-in-2023" } },
      { n: "8%", l: "Tal-ikel kollu moħli fl-UE fl-2024 inħela fil-bejgħ bl-imnut u fid-distribuzzjoni, madwar 10 kg għal kull persuna.", src: { label: "Eurostat: stimi tal-ħela tal-ikel", href: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Food_waste_and_food_waste_prevention_-_estimates" } },
      { n: "20%", l: "Tal-kumpaniji fl-UE b'10 ħaddiema jew aktar użaw l-AI fl-2025, minn 13.5% sena qabel.", src: { label: "Eurostat, Diċembru 2025", href: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2" } },
    ],
  },

  faq: [
    { q: "X'inhi, eżattament?", a: "Sistema waħda tal-AI mibnija madwar is-supermarkit, il-mall jew il-katina tal-ħwienet tiegħek. Twieġeb lill-klijenti, tieħu ħsieb l-ordnijiet online, issegwi l-prezzijiet tal-kompetituri, tbassar u tabbozza l-ordnijiet, tiċċekkja l-fatturi tal-fornituri, tnaqqas il-ħela fil-prodotti qrib l-iskadenza, tmexxi l-offerti, is-social media u r-reklami tal-prodotti tiegħek, u żżomm il-kontijiet u l-karti f'ordni. It-tim ta' OARC f'Malta jwaqqafha u jmexxiha miegħek." },
    { q: "Tibdel il-prezzijiet tagħna waħedha?", a: "Le. Tissuġġerixxi prezzijiet u tnaqqis mill-marġini tiegħek, mill-prezzijiet tal-kompetituri u mill-istokk. Il-buyer jew il-maniġer tiegħek japprova kull bidla. Imbagħad biss jinbidlu t-tikketti u l-prezzijiet online." },
    { q: "Kif issegwi l-prezzijiet tal-kompetituri?", a: "Taqra l-prezzijiet pubbliċi tal-ħwienet li tagħżel int, fuq il-websajts, l-apps u l-fuljetti tagħhom, u t-tim tagħna jista' jżid kontrolli fuq l-ixkafef fil-ħanut. Tara r-riżultati ħdejn il-prezzijiet tiegħek kull filgħodu." },
    { q: "Taħdem mal-kaxxa, mas-sistema tal-istokk u mal-kontabilità tagħna?", a: "Iva. Inqabbduha mas-software tal-kaxxa, tal-istokk, tal-kontabilità u tal-ħanut online li diġà tuża. Jekk ma teżistix konnessjoni, nibnu waħda. Taqra r-rapporti tal-kaxxa tiegħek u qatt ma toħroġ irċevuti fiskali. Dak jibqa' xogħol il-kaxxa tiegħek." },
    { q: "Tista' titkellem mal-fornituri u mad-distributuri tagħna?", a: "Iva. L-aġent tal-fornituri jibgħat l-ordnijiet li japprova l-buyer tiegħek, jikkonferma d-dati tal-kunsinna, isegwi l-kunsinni tard bl-email u bit-telefon, jaqra l-ittri tal-prezzijiet u jindika meta l-fatturi ma jaqblux. Il-ftehimiet u l-ħlasijiet jibqgħu f'idejn it-tim tiegħek." },
    { q: "Tieħu ħsieb l-ordnijiet online u l-mistoqsijiet dwar il-kunsinna?", a: "Iva. Il-klijenti jistgħu jbiddlu l-ħin tal-kunsinna, jistaqsu fejn waslet l-ordni, japprovaw sostituzzjonijiet u jirrappurtaw prodotti neqsin fuq WhatsApp, bit-telefon jew fuq il-websajt tiegħek. Kull ħaġa barra mir-regoli tiegħek tmur għand persuna, u x-xufiera tiegħek u dawk li jippreparaw l-ordnijiet jiġu aġġornati fl-istess minuta." },
    { q: "L-aġenti tal-AI jagħmlu telefonati?", a: "Iva. Aġent bil-vuċi jwieġeb il-linji tat-telefon tiegħek, iċempel lill-klijenti dwar l-ordnijiet tagħhom u jċempel lill-fornituri dwar kunsinni tard. Kulħadd jista' jitlob li jkellem persuna, u persuna tista' tieħu f'idejha kwalunkwe telefonata." },
    { q: "X'jinkludi l-marketing b'xejn?", a: "Għal żmien limitat, inmexxu s-social media u r-reklami tal-prodotti tiegħek mas-sistema mingħajr ebda spiża żejda: posts, stories, reels, offerti u reklami fuq Instagram, Facebook, TikTok u Google. Il-baġit tar-reklami li tħallas lil Meta jew Google mhuwiex inkluż u jibqa' fil-kont tiegħek." },
    { q: "Se tieħu post il-ħaddiema tagħna?", a: "Le. Tieħu f'idejha l-iċċekkjar, is-segwitu, it-tweġibiet u l-amministrazzjoni, biex il-buyers tiegħek jixtru, il-maniġers tiegħek jimmaniġġjaw u l-ħaddiema tiegħek jieħdu ħsieb il-klijenti fil-ħanut." },
    { q: "Taħdem għal diversi ħwienet jew għal mall sħiħ?", a: "Iva. Tpoġġi kull fergħa fuq skrin wieħed u tmexxi l-istokk bejniethom. Mall ikollu s-setup tiegħu: mistoqsijiet tal-viżitaturi, aġġornamenti għall-kerrejja, talbiet għall-kiri u s-social media tal-mall." },
    { q: "Id-data tal-klijenti tinżamm privata?", a: "Iva. In-negozju tiegħek għandu s-sistema privata tiegħu. Id-data tal-klijenti tintuża biss għalik u tiġi ttrattata skont il-GDPR. Il-klijenti jirċievu offerti biss jekk qablu, u kulħadd jista' jwaqqafhom bi tweġiba waħda." },
    { q: "Tista' tagħmel ħaġa waħda biss?", a: "Iva. Tista' tibda b'xogħol wieħed, bħal li tiċċekkja kull fattura tal-fornitur jew li ssegwi l-prezzijiet tal-kompetituri, u żżid li jmiss meta l-ewwel wieħed ikun ħallas għalih innifsu." },
    { q: "Kemm iddum biex tibda taħdem?", a: "Inwaqqfu l-ewwel sistema tiegħek fi 72 siegħa, ġeneralment biex twieġeb lil kull klijent u tiċċekkja l-prezzijiet tal-kompetituri. Il-fornituri, l-istokk u l-bqija jitqabbdu fil-ġimgħat ta' wara." },
    { q: "Kemm tiswa?", a: "Bħalissa l-ewwel xahar huwa b'xejn, u l-marketing huwa inkluż għal żmien limitat. Wara jiddependi minn kemm għandek ħwienet u minn dak li tixgħel. Staqsina u nagħtuk prezz għan-negozju tiegħek." },
  ],

  cta: {
    titleBefore: "Xkafef mimlija. Prezzijiet kompetittivi. Kull klijent imwieġeb.",
    titleEm: "Minn din il-ġimgħa.",
    body: "Ħu l-ewwel xahar b'xejn tiegħek, bil-marketing inkluż għal żmien limitat. Inwaqqfuha għalik fi 72 siegħa.",
    button: "Ħu x-xahar b'xejn tiegħek",
    secondary: "Ibbukkja telefonata ta' konsultazzjoni",
  },

  sources: [
    { label: "Studju tal-IHL Group dwar l-istokk żbilanċjat (Retail TouchPoints)", href: "https://www.retailtouchpoints.com/features/industry-insights/ihl-study-inventory-distortion-will-cost-retailers-1-77-trillion-in-2023" },
    { label: "Eurostat: il-ħela tal-ikel u kif tiġi evitata, stimi", href: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Food_waste_and_food_waste_prevention_-_estimates" },
    { label: "Eurostat: l-użu tal-AI fil-kumpaniji, 2025", href: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2" },
  ],
  related: [
    { label: "AI għar-ristoranti", href: "/ai/restaurants" },
    { label: "AI għall-amministrazzjoni tan-negozju", href: "/ai/business-admin" },
    { label: "Bejgħ permezz tal-chat", href: "/services/conversational-commerce" },
    { label: "Websajts tal-e-commerce", href: "/services/ecommerce-development" },
  ],
  disclaimer: "OARC Digital · Malta. OARC Digital mhijiex konsulent legali, tat-taxxa jew tas-sigurtà tal-ikel. L-ismijiet, il-prezzijiet u ċ-ċifri fuq l-iskrins huma minn kont demo.",
};

export default supermarkets;
