const RECIPES = {
  "ceaun-gulas": {
    yield: "1 porție (480g) / Rețetă bază 4 porții",
    prepTime: "35 min",
    cookTime: "5 ore",
    totalTime: "5 ore 35 min",
    methodDetail: "Fierbere lentă în ceaun de fontă pe arzător cu butelie (ardei copți pe grătarul cu lemne)",
    temperature: "Flacără mică constantă pe arzător (~90–95°C în lichid)",
    ingredients: [
      { item: "Pulpă de vită Black Angus (tăiată cuburi de 3 cm)", qty: "900 g" },
      { item: "Ceapă galbenă tocată solzișori", qty: "450 g" },
      { item: "Cartofi albi făinoși (cuburi)", qty: "500 g" },
      { item: "Ardei kapia copți pe grătar cu jar și curățați", qty: "250 g" },
      { item: "Untură de porc sau ulei de floarea-soarelui", qty: "60 g" },
      { item: "Pastă de roșii concentrată", qty: "40 g" },
      { item: "Boia dulce afumată de calitate", qty: "20 g (2 linguri)" },
      { item: "Boia iute (opțional)", qty: "4 g (1 linguriță)" },
      { item: "Chimen măcinat și semințe întregi", qty: "8 g" },
      { item: "Usturoi zdrobit", qty: "25 g (5 căței)" },
      { item: "Supă concentrată de oase de vită", qty: "1.8 l" },
      { item: "Sare grunjoasă și piper negru proaspăt măcinat", qty: "după gust (aprox. 18 g sare)" },
      { item: "Găluște de casă (1 ou, 80 g făină, 15 g unt, sare)", qty: "180 g" }
    ],
    steps: [
      {
        title: "Aprinderea arzătorului și baza de ceapă",
        time: "25 min",
        desc: "Reglează arzătorul cu butelie la flacără medie-mică sub ceaunul de fontă (coace separat ardeii kapia pe grătarul cu jar de lemne). Încinge untura și călește ceapa cu un praf de sare timp de 20–25 de minute, amestecând constant, până devine aurie și dulce."
      },
      {
        title: "Rumenirea cărnii și activarea boielei",
        time: "15 min",
        desc: "Redu flacăra arzătorului la minimum, adaugă boiaua dulce afumată, boiaua iute, chimenul și pasta de roșii; amestecă 30 de secunde fără să arzi boiaua. Pune cuburile de vită și rumenește-le pe toate părțile 10–12 minute la flacără medie."
      },
      {
        title: "Fierberea lentă la ceaun (Low Simmer)",
        time: "4 ore",
        desc: "Toarnă supa caldă de oase cât să acopere carnea, adaugă usturoiul și lasă ceaunul la flacără mică pe arzător, acoperit parțial. Completează cu puțină supă caldă la nevoie, amestecând din oră în oră până când vita se desface ușor la furculiță."
      },
      {
        title: "Cartofii, ardeiul copt pe grătar și găluștele",
        time: "45 min",
        desc: "Adaugă cartofii cuburi și ardeii kapia copți pe grătar, tăiați fâșii. Fierbe încă 30 de minute până se îngroașă sosul natural din amidon. În ultimele 12 minute, rupe cu lingurița aluatul de găluște direct în sosul care clocotește ușor."
      },
      {
        title: "Odihna și servirea",
        time: "10 min",
        desc: "Oprește arzătorul și lasă gulașul să se așeze 10 minute înainte de servire. Se servește fierbinte în bol de lut, cu pâine pe vatră."
      }
    ],
    tip: "Secretul gustului bogat este să nu grăbești călirea cepei și să reduci flacăra arzătorului la minimum înainte să pui boiaua – boiaua arsă devine amară, iar ardeii copți pe grătar aduc nota autentică de fum."
  },

  "ceaun-mistret": {
    yield: "1 porție (450g) / Rețetă bază 4 porții",
    prepTime: "12 ore (marinare) + 30 min",
    cookTime: "3 ore 30 min",
    totalTime: "16 ore",
    methodDetail: "Marinare la rece + fierbere lentă în ceaun pe arzător cu butelie și vin roșu",
    temperature: "Flacără mică constantă pe arzător (~90°C în lichid)",
    ingredients: [
      { item: "Pulpă și spată de mistreț (cuburi de 3–4 cm)", qty: "1 kg" },
      { item: "Hribi de pădure proaspeți sau rehidratați", qty: "300 g" },
      { item: "Vin roșu sec Fetească Neagră (pentru marinat + gătit)", qty: "600 ml" },
      { item: "Ceapă roșie și albă", qty: "300 g" },
      { item: "Morcov și rădăcină de țelină (cuburi mici)", qty: "200 g" },
      { item: "Boabe de ienupăr zdrobite, dafin și cimbru uscat", qty: "6 boabe / 2 foi / 10 g" },
      { item: "Untură de porc sau ulei de măsline", qty: "50 g" },
      { item: "Supă de vânat sau vită", qty: "700 ml" },
      { item: "Usturoi copt și zdrobit", qty: "20 g" },
      { item: "Mămăligă cremoasă și brânză de burduf (pentru servire)", qty: "600 g + 160 g" },
      { item: "Sare și piper negru măcinat", qty: "16 g / 5 g" }
    ],
    steps: [
      {
        title: "Marinarea cărnii de mistreț",
        time: "12 ore (peste noapte)",
        desc: "Așază cuburile de mistreț într-un vas cu 400 ml Fetească Neagră, morcovul, țelina, boabele de ienupăr, dafinul și cimbrul. Acoperă și lasă la frigider 12 ore. Scoate carnea și tamponeaz-o bine cu șervete."
      },
      {
        title: "Sigilarea cărnii și sotarea legumelor",
        time: "25 min",
        desc: "Încinge untura în ceaunul de fontă pe arzător și rumenește mistrețul în două tranșe pentru o crustă intensă. Scoate carnea, apoi călește ceapa și legumele din marinadă 12 minute."
      },
      {
        title: "Deglazarea și fierberea lentă",
        time: "2 ore 45 min",
        desc: "Pune carnea înapoi, toarnă restul de 200 ml vin roșu, lasă alcoolul să se evapore 5 minute, apoi adaugă supa caldă. Fierbe acoperit la flacără foarte mică pe arzător până când carnea este extrem de fragedă."
      },
      {
        title: "Sotarea hribilor și finisarea sosului",
        time: "20 min",
        desc: "Cu 20 de minute înainte de final, sotează separat hribii în puțin unt cu usturoi, apoi adaugă-i în ceaun. Lasă descoperit 15 minute ca sosul de vin să scadă și să devină lucios."
      },
      {
        title: "Servirea",
        time: "5 min",
        desc: "Servește tocănița fierbinte alături de mămăligă cremoasă la ceaun și fulgi generoși de brânză de burduf."
      }
    ],
    tip: "Adăugarea hribilor abia în ultimele 20 de minute păstrează textura fermă a ciupercilor și aroma intensă de pădure."
  },

  "ceaun-fasole": {
    yield: "1 porție (520g) / Rețetă bază 6 porții",
    prepTime: "12 ore (hidratare) + 20 min",
    cookTime: "3 ore",
    totalTime: "15 ore 20 min",
    methodDetail: "Fierbere înceată în ceaun pe arzător cu butelie + afumătură din smoker",
    temperature: "Flacără mică pe arzător (~92°C, fierbere blândă)",
    ingredients: [
      { item: "Fasole boabe mare albă (uscată)", qty: "800 g" },
      { item: "Costiță de porc afumată în smoker la fag", qty: "500 g" },
      { item: "Cârnați semiafumați de porc ușor picanți", qty: "450 g" },
      { item: "Ceapă galbenă tocată mărunt", qty: "400 g" },
      { item: "Morcov dat pe răzătoare", qty: "150 g" },
      { item: "Pastă de roșii și ardei kapia", qty: "120 g" },
      { item: "Cimbru proaspăt, foi de dafin și boia dulce", qty: "2 crenguțe / 3 foi / 15 g" },
      { item: "Usturoi zdrobit", qty: "20 g" },
      { item: "Pâini rotunde coapte pe vatră (bol de servire)", qty: "6 buc" },
      { item: "Sare și piper negru", qty: "după gust (15 g sare)" }
    ],
    steps: [
      {
        title: "Hidratarea și prima fierbere a fasolei",
        time: "12 ore + 25 min",
        desc: "Lasă fasolea în apă rece peste noapte. Clătește-o, pune-o în ceaun cu apă rece proaspătă pe arzător, fierbe 15 minute și aruncă prima apă."
      },
      {
        title: "Fierberea cu afumătura din smoker",
        time: "1 oră 50 min",
        desc: "Pune apă caldă curată peste fasole, adaugă costița afumată în smoker tăiată bucăți și foile de dafin. Fierbe domol pe arzătorul dat la mic până când boabele devin cremoase în interior, dar își păstrează coaja."
      },
      {
        title: "Rântașul de legume și cârnații",
        time: "45 min",
        desc: "Într-o tigaie de fontă pe plita cu lemne sau arzător, călește ceapa, morcovul și cârnații feliați gros; adaugă pasta de roșii și boiaua dulce. Toarnă amestecul în ceaun împreună cu cimbrul și usturoiul și mai fierbe 35–40 de minute până scade sosul."
      },
      {
        title: "Servirea în pâine rumenită pe plită",
        time: "5 min",
        desc: "Scobește miezul pâinilor, rumenește ușor interiorul pe plita cu lemne și umple-le cu fasolea fierbinte cu afumătură și cârnați."
      }
    ],
    tip: "Nu adăuga sarea și pasta de roșii de la început — aciditatea și sarea întăresc coaja fasolei și prelungesc fierberea."
  },

  "ceaun-saramura": {
    yield: "1 porție (450g) / Rețetă bază 4 porții",
    prepTime: "20 min",
    cookTime: "1 oră 15 min",
    totalTime: "1 oră 35 min",
    methodDetail: "Coacere pe grătar cu jar de lemne + infuzare în saramură la ceaun pe arzător + mămăligă pe plită cu lemne",
    temperature: "Grătar pe jar (~230°C), apoi ceaun pe arzător la 85°C",
    ingredients: [
      { item: "Pulpe și piept cu os de pui de curte", qty: "1.4 kg" },
      { item: "Roșii coapte de grădină", qty: "600 g" },
      { item: "Ardei capia și ardei gras", qty: "400 g" },
      { item: "Ardei iute proaspăt", qty: "2 buc (20 g)" },
      { item: "Usturoi românesc zdrobit", qty: "35 g" },
      { item: "Leuștean verde proaspăt tocat", qty: "1 legătură (30 g)" },
      { item: "Apă fierbinte sau supă ușoară de pui", qty: "1.2 l" },
      { item: "Sare grunjoasă și piper boabe", qty: "22 g / 5 g" },
      { item: "Mămăligă rumenită pe plita cu lemne (servire)", qty: "600 g" }
    ],
    steps: [
      {
        title: "Coacerea cărnii și legumelor pe grătarul cu jar",
        time: "35 min",
        desc: "Unge puiul de curte cu puțin ulei și sare grunjoasă, apoi frige-l pe grătarul cu jar de lemne timp de 30–35 de minute până când pielea devine crocantă și ușor afumată. Coace alături pe grătar roșiile, ardeii capia și ardeii iuți."
      },
      {
        title: "Prepararea saramurii în ceaun pe arzător",
        time: "20 min",
        desc: "Curăță ardeii și roșiile de coaja arsă, toacă-le grosier și pune-le în ceaunul de pe arzător cu apa fierbinte, sarea grunjoasă și boabele de piper. Dă în clocot 15 minute pentru a elibera aroma de fum."
      },
      {
        title: "Infuzarea puiului cu usturoi și leuștean",
        time: "20 min",
        desc: "Așază bucățile de pui fript în saramura fierbinte, oprește arzătorul de sub ceaun, adaugă usturoiul zdrobit și leușteanul proaspăt și lasă să se întrepătrundă 15–20 de minute."
      },
      {
        title: "Servirea",
        time: "5 min",
        desc: "Servește fierbinte cu felii de mămăligă rumenită pe plita încinsă cu lemne."
      }
    ],
    tip: "Usturoiul și leușteanul se pun abia după ce oprești arzătorul de sub ceaun, ca să rămână parfumate și proaspete."
  },

  "ceaun-iahnie-miel": {
    yield: "1 porție (460g) / Rețetă bază 4 porții",
    prepTime: "30 min",
    cookTime: "4 ore",
    totalTime: "4 ore 30 min",
    methodDetail: "Fierbere îndelungată la ceaun pe arzător cu butelie + ardei copți pe grătarul cu lemne",
    temperature: "Flacără mică constantă pe arzător (90°C)",
    ingredients: [
      { item: "Spată de miel cu os tăiată mare", qty: "1.2 kg" },
      { item: "Roșii coapte decojite și tocate", qty: "500 g" },
      { item: "Ardei kapia copți pe grătarul cu lemne", qty: "300 g" },
      { item: "Ceapă galbenă și ceapă verde", qty: "300 g" },
      { item: "Vin alb sec", qty: "250 ml" },
      { item: "Rozmarin proaspăt și cimbru", qty: "3 crenguțe / 10 g" },
      { item: "Usturoi tânăr", qty: "30 g" },
      { item: "Ulei de floarea-soarelui sau untură", qty: "50 g" },
      { item: "Supă de legume sau oase", qty: "600 ml" },
      { item: "Sare și piper negru măcinat", qty: "18 g / 5 g" }
    ],
    steps: [
      {
        title: "Rumenirea spatei de miel",
        time: "20 min",
        desc: "Usucă bine bucățile de miel, condimentează-le cu sare și piper și rumenește-le energic în ceaunul încins pe arzător până prind o crustă aurie."
      },
      {
        title: "Călirea bazei aromatice și deglazarea",
        time: "15 min",
        desc: "Adaugă ceapa și usturoiul peste carne, călește 8 minute, apoi stinge totul cu vinul alb sec și crenguțele de rozmarin."
      },
      {
        title: "Gătirea domoală de 3 ore și jumătate",
        time: "3 ore 30 min",
        desc: "Pune roșiile tocate și supa caldă, acoperă ceaunul și gătește la flacără mică pe arzător 3,5 ore până când carnea cade de pe os."
      },
      {
        title: "Ardeii copți pe grătar și reducerea sosului",
        time: "25 min",
        desc: "Încorporează ardeii kapia copți pe grătarul cu lemne, tăiați fâșii, și lasă ceaunul descoperit ultimele 20 de minute ca sosul să capete consistență catifelată."
      }
    ],
    tip: "Tăierea spatei în bucăți mari cu os păstrează suculența cărnii și îmbogățește natural sosul cu colagen."
  },

  "smoker-brisket": {
    yield: "1 porție (300g) / Rețetă bază 1 piept întreg (~4.5 kg crud)",
    prepTime: "45 min (fasonare + rub)",
    cookTime: "14 ore (afumare) + 2 ore (odihnă)",
    totalTime: "16 ore 45 min",
    methodDetail: "Smoker Offset Low & Slow pe lemn de stejar uscat",
    temperature: "115°C în cameră / 94°C temperatură internă carne",
    ingredients: [
      { item: "Piept întreg de vită Black Angus (Point + Flat)", qty: "4.5 kg" },
      { item: "Piper negru măcinat grosier (16 mesh)", qty: "75 g" },
      { item: "Sare de mare grunjoasă (Kosher)", qty: "75 g" },
      { item: "Usturoi granulat (opțional, accent)", qty: "15 g" },
      { item: "Muștar galben clasic (liant subțire)", qty: "40 g" },
      { item: "Sev/seu de vită topit (pentru împachetare)", qty: "100 g" },
      { item: "Apă cu oțet de mere (1:1 pentru pulverizare)", qty: "300 ml" }
    ],
    steps: [
      {
        title: "Fasonarea și aplicarea rub-ului Texas",
        time: "45 min",
        desc: "Curăță excesul de grăsime tare, lăsând un strat uniform de ~6 mm pentru protecție. Unge subțire cu muștar și presară uniform amestecul 50/50 de sare grunjoasă și piper negru măcinat mare."
      },
      {
        title: "Afumarea lentă în smoker la 115°C",
        time: "8–9 ore",
        desc: "Așază brisket-ul în smoker-ul încălzit cu lemn de stejar uscat la 115°C. După primele 3 ore, pulverizează zonele uscate din oră în oră până se formează crusta neagră (bark) și temperatura internă atinge ~74°C."
      },
      {
        title: "Împachetarea în hârtie de măcelar (Texas Crutch)",
        time: "5 ore",
        desc: "Stropește brisket-ul cu seu topit de vită și împachetează-l strâns în hârtie roz de măcelar. Continuă gătirea la 115–120°C până când sonda trece prin carne ca prin unt (~93–95°C intern)."
      },
      {
        title: "Odihna termică (Resting)",
        time: "2 ore",
        desc: "Menține brisket-ul împachetat într-o cutie termoizolantă la ~65°C timp de minimum 2 ore pentru redistribuirea sucurilor."
      },
      {
        title: "Felierea la comandă",
        time: "5 min",
        desc: "Taie felii de 5–6 mm contra fibrei (separând flat-ul de point-ul mai marmorat) chiar înainte de servire."
      }
    ],
    tip: "Nu te ghida exclusiv după ceas — brisket-ul este gata când sonda intră fără nicio rezistență în partea cea mai groasă a flat-ului."
  },

  "smoker-coaste": {
    yield: "1 porție (550g) / Rețetă bază 2 scări St. Louis",
    prepTime: "30 min",
    cookTime: "6 ore",
    totalTime: "6 ore 30 min",
    methodDetail: "Metoda 3-2-1 adaptată în Smoker Offset pe lemn de cireș",
    temperature: "115°C în smoker",
    ingredients: [
      { item: "Coaste de porc fasonate stil St. Louis", qty: "2.2 kg (2 scări)" },
      { item: "Zahăr brun brunat, boia dulce afumată, sare, piper, praf de ceapă", qty: "110 g amestec rub" },
      { item: "Unt nesărat", qty: "80 g" },
      { item: "Miere polifloră", qty: "70 g" },
      { item: "Suc natural de mere", qty: "120 ml" },
      { item: "Sos BBQ artizanal cu bourbon, miere și muștar Dijon", qty: "220 g" }
    ],
    steps: [
      {
        title: "Curățarea membranei și condimentarea",
        time: "30 min",
        desc: "Îndepărtează membrana subțire de pe spatele coastelor pentru o textură fragedă. Presară generos rub-ul pe bază de boia și zahăr brun pe ambele fețe."
      },
      {
        title: "Prima etapă: Afumare directă pe lemn de cireș",
        time: "3 ore",
        desc: "Pune coastele în smoker la 115°C cu lemn de cireș, cu partea cu carne în sus. Pulverizează cu suc de mere la fiecare 60 de minute."
      },
      {
        title: "A doua etapă: Frăgezirea în folie",
        time: "2 ore",
        desc: "Împachetează fiecare scară în folie dublă cu unt, miere polifloră și puțin suc de mere. Coace încă 2 ore până când carnea se retrage 1 cm de pe capetele oaselor."
      },
      {
        title: "A treia etapă: Glazurarea cu bourbon",
        time: "45–60 min",
        desc: "Scoate coastele din folie, unge-le cu sosul artizanal de bourbon, miere și muștar și pune-le înapoi în smoker 45 de minute până când glazura se caramelizează lipicios."
      }
    ],
    tip: "Coastele perfecte nu trebuie să cadă complet de pe os la atingere, ci să lase o urmă curată de mușcătură."
  },

  "smoker-pulled-pork": {
    yield: "1 porție (380g) / Rețetă bază 1 ceafă întreagă (~3.2 kg)",
    prepTime: "30 min",
    cookTime: "12 ore + 1 oră odihnă",
    totalTime: "13 ore 30 min",
    methodDetail: "Afumare lentă 12 ore la lemn de fag + asamblare burger brioche",
    temperature: "115°C smoker / 95°C temperatură internă",
    ingredients: [
      { item: "Ceafă de porc întreagă cu grăsime marmorată", qty: "3.2 kg" },
      { item: "Rub aromat (boia dulce, sare, piper, usturoi, chimen, zahăr brun)", qty: "120 g" },
      { item: "Oțet de mere + suc de mere (spritz)", qty: "250 ml" },
      { item: "Chifle Brioche artizanale prăjite în unt", qty: "8 buc" },
      { item: "Salată Coleslaw crocantă (varză albă/roșie, morcov, dressing)", qty: "640 g" },
      { item: "Castraveți murați în saramură feliați", qty: "240 g" },
      { item: "Sos BBQ de casă", qty: "280 g" }
    ],
    steps: [
      {
        title: "Condimentarea cefei de porc",
        time: "30 min",
        desc: "Masează ceafa cu rub-ul aromat din belșug pe toate părțile și las-o 20 de minute la temperatura camerei să se prindă condimentele."
      },
      {
        title: "Afumarea lungă la lemn de fag",
        time: "7 ore",
        desc: "Așază ceafa în smoker la 115°C. Afumă 7 ore până atinge 72–74°C intern și prinde o crustă închisă, aromată."
      },
      {
        title: "Finalizarea în tavă acoperită",
        time: "5 ore",
        desc: "Transferă carnea în tavă cu 100 ml suc de mere, acoperă etanș și continuă gătirea până la 95°C intern."
      },
      {
        title: "Odihna și destrămarea (Pulling)",
        time: "1 oră + 10 min",
        desc: "Lasă carnea 60 de minute să se odihnească, apoi trage-o fâșii și amestec-o cu sucurile lăsate în tavă și 2 linguri de sos BBQ."
      },
      {
        title: "Asamblarea în chiflă brioche",
        time: "5 min",
        desc: "Rumenește interiorul chiflei brioche, pune salată coleslaw crocantă, o porție generoasă de pulled pork cald, castraveți murați și sos BBQ."
      }
    ],
    tip: "Păstrează sucul rămas în tavă după gătire — amestecat cu carnea trasă fâșii, face diferența dintre un pulled pork bun și unul suculent."
  },

  "smoker-pastrama": {
    yield: "1 porție (350g) / Rețetă bază 4 porții",
    prepTime: "72 ore (maturare condimentată)",
    cookTime: "3 ore 15 min",
    totalTime: "75 ore 15 min",
    methodDetail: "Maturare 72h + smoker cu lemne + finisare rapidă pe grătar cu jar sau plită cu lemne",
    temperature: "105°C în smoker, apoi 240°C pe grătarul cu lemne",
    ingredients: [
      { item: "Pulpă și fleică de oaie tânără dezosată", qty: "1.6 kg" },
      { item: "Vin alb sec", qty: "300 ml" },
      { item: "Usturoi zdrobit", qty: "60 g" },
      { item: "Cimbru uscat, boia dulce, coriandru zdrobit", qty: "20 g / 25 g / 10 g" },
      { item: "Sare grunjoasă neiodată și piper negru", qty: "35 g / 12 g" },
      { item: "Mămăligă caldă și mujdei de usturoi copt (servire)", qty: "600 g + 160 g" }
    ],
    steps: [
      {
        title: "Maturarea timp de 72 de ore",
        time: "72 ore",
        desc: "Frecăm carnea de oaie cu amestecul de usturoi, cimbru, boia, coriandru, sare și piper. O așezăm în vas cu vinul alb și o întoarcem zilnic timp de 3 zile la rece."
      },
      {
        title: "Afumarea la cald în smoker",
        time: "3 ore",
        desc: "Scurgem carnea, o ștergem ușor și o afumăm la 105°C pe lemn de fag și cireș timp de 3 ore până devine fragedă și parfumată."
      },
      {
        title: "Tragerea scurtă pe grătar sau plită cu lemne",
        time: "10–15 min",
        desc: "Chiar înainte de servire, feliem gros și tragem pastrama 4–5 minute pe grătarul cu jar încins (sau pe plita cu lemne) pentru a topi grăsimea și a rumeni marginile."
      },
      {
        title: "Servirea",
        time: "5 min",
        desc: "Servită fierbinte pe fund de lemn cu mămăligă și mujdei cremos de usturoi copt."
      }
    ],
    tip: "Combinarea afumării blânde din smoker cu cele 4 minute finale pe grătarul încins topește grăsimea de oaie și elimină orice gust greu."
  },

  "smoker-pulpa-porc": {
    yield: "1 pulpă întreagă (~2.4 kg gătită — 3–4 persoane)",
    prepTime: "24 ore (saramură + pregătire)",
    cookTime: "7 ore 40 min (4h afumătoare + 3h 40m cuptor)",
    totalTime: "31 ore 40 min",
    methodDetail: "Saramură 24h + afumare la cald pe lemn de cireș și fag + coacere lentă în cuptor cu vin alb și rumenire crocantă",
    temperature: "115°C afumătoare → 155°C cuptor acoperit (88–90°C intern) → 220°C rumenire",
    ingredients: [
      { item: "Pulpă întreagă de porc cu os și șorici", qty: "3.2 kg (crud)" },
      { item: "Apă rece filtrată (pentru saramură 5%)", qty: "3 l" },
      { item: "Sare grunjoasă neiodată", qty: "150 g" },
      { item: "Zahăr brun", qty: "60 g" },
      { item: "Boabe de piper negru, ienibahar, coriandru și foi de dafin", qty: "12 g / 8 g / 8 g / 4 foi" },
      { item: "Usturoi românesc (zdrobit + 2 căpățâni tăiate pentru tavă)", qty: "70 g" },
      { item: "Boia dulce afumată, cimbru uscat și piper proaspăt măcinat", qty: "20 g / 10 g / 10 g" },
      { item: "Muștar clasic (liant subțire pentru condimente)", qty: "40 g" },
      { item: "Vin alb sec și supă caldă de oase", qty: "250 ml + 250 ml" },
      { item: "Ceapă galbenă rondele și morcov", qty: "250 g + 150 g" },
      { item: "Unt rece 82% (pentru finisarea sosului din tavă)", qty: "30 g" }
    ],
    steps: [
      {
        title: "Saramura aromată de 24 de ore",
        time: "24 ore",
        desc: "Dizolvă sarea grunjoasă și zahărul brun în 500 ml apă caldă împreună cu boabele de piper, ienibaharul, coriandrul și dafinul, apoi completează cu 2.5 l apă rece. Scufundă pulpa întreagă în saramura complet răcită și păstreaz-o la frigider (2–4°C) timp de 24 de ore."
      },
      {
        title: "Uscarea, crestarea și aplicarea condimentelor",
        time: "30 min",
        desc: "Scoate pulpa și tamponeaz-o foarte bine cu șervete. Crestează șoriciul în romburi (fără a tăia în carne), unge suprafața subțire cu muștar și masează uniform cu boiaua afumată, cimbrul, piperul măcinat și jumătate din usturoiul zdrobit."
      },
      {
        title: "Afumarea lentă la lemn de cireș și fag",
        time: "4 ore",
        desc: "Preîncălzește afumătoarea la 115°C folosind lemn de cireș combinat cu fag. Afumă pulpa 4 ore până capătă o culoare mahon intensă, o aromă curată de fum și atinge ~65–68°C la interior."
      },
      {
        title: "Coacerea lentă la cuptor în vin alb și legume",
        time: "3 ore 15 min",
        desc: "Așază într-o tavă adâncă ceapa rondele, morcovul și căpățânile de usturoi tăiate pe jumătate, toarnă vinul alb și supa de oase, apoi pune pulpa afumată deasupra. Acoperă tava etanș cu capac sau folie dublă și coace la 155°C timp de 3 ore – 3 ore și 15 minute, până la 88–90°C temperatură internă."
      },
      {
        title: "Rumenirea șoriciului și reducerea sosului",
        time: "25 min",
        desc: "Îndepărtează folia, ridică cuptorul la 220°C, stropește pulpa cu sosul din tavă și rumenește 20–25 de minute până când șoriciul devine auriu și crocant. Strecoară zeama din tavă, fierbe-o 5 minute să scadă și încorporează untul rece pentru un sos lucios."
      },
      {
        title: "Odihna și servirea",
        time: "20 min",
        desc: "Lasă pulpa să se odihnească 15–20 de minute pe fund de lemn înainte de tăiere, apoi servește cu sosul din tavă, cartofi copți pe plita cu lemne și murături asortate."
      }
    ],
    tip: "Combinarea celor 4 ore în afumătoare cu coacerea lentă acoperită la cuptor păstrează pulpa (o carne mai slabă decât ceafa) extrem de suculentă în interior, în timp ce aburul de vin alb topește colagenul de lângă os."
  },

  "smoker-platou": {
    yield: "1 platou (1.4 kg) — 2–3 persoane",
    prepTime: "1 oră (pregătire combinată)",
    cookTime: "Până la 14 ore (tranșe paralele)",
    totalTime: "14 ore",
    methodDetail: "Asamblare live din smoker-ul offset + grătar cu jar și plită cu lemne",
    temperature: "115°C smoker (carne) / 220°C grătar și plită cu lemne (cartofi & cârnați)",
    ingredients: [
      { item: "Brisket de vită Black Angus afumat 14h (feliat)", qty: "350 g" },
      { item: "Coaste de porc St. Louis glazurate cu bourbon", qty: "400 g" },
      { item: "Pulled Pork 12h la lemn de fag", qty: "250 g" },
      { item: "Cârnați afumați de casă fripți pe grătarul cu jar", qty: "200 g" },
      { item: "Cartofi copți pe plita cu lemne cu unt și verdeață", qty: "300 g" },
      { item: "Murături de casă asortate (gogonele, castraveți)", qty: "200 g" },
      { item: "Trio de sosuri artizanale (BBQ Bourbon, Hrean, Mujdei copt)", qty: "150 g" }
    ],
    steps: [
      {
        title: "Pregătirea cărnurilor din smoker",
        time: "6–14 ore",
        desc: "Fiecare piesă de carne își urmează propriul ciclu în smoker: brisket-ul 14 ore pe stejar, pulled pork-ul 12 ore pe fag și coastele 6 ore pe cireș."
      },
      {
        title: "Coacerea cartofilor pe plită și a cârnaților pe grătar",
        time: "35 min",
        desc: "Cu 35 de minute înainte de servire, coacem cartofii pe plita cu lemne și rumenim cârnații de casă pe grătarul cu jar."
      },
      {
        title: "Felierea și montajul pe planșetă",
        time: "8 min",
        desc: "Brisket-ul și coastele se taie calde direct la planșetă, se așază alături de pulled pork, cârnați, cartofi zdrobiți cu unt, murături și cele 3 sosuri artizanale."
      }
    ],
    tip: "Începeți platoul cu brisket-ul cât timp e fierbinte și suculent — este piesa care își pierde cel mai repede umiditatea după tăiere."
  },

  "ciolan-crocant": {
    yield: "1 ciolan (~950g)",
    prepTime: "24 ore (saramură aromată)",
    cookTime: "3 ore 45 min",
    totalTime: "27 ore 45 min",
    methodDetail: "Saramură cu usturoi și ierburi + gătire lentă acoperită + rumenire la temperatură înaltă pentru șorici crocant",
    temperature: "155°C gătire lentă, apoi 230°C rumenire crocantă",
    ingredients: [
      { item: "Ciolan de porc întreg cu os și șorici", qty: "1.25 kg (crud)" },
      { item: "Apă rece filtrată (pentru saramură 5%)", qty: "2 l" },
      { item: "Sare grunjoasă neiodată", qty: "100 g" },
      { item: "Usturoi zdrobit, cimbru, foi de dafin și piper boabe", qty: "35 g / 3 crenguțe / 3 foi / 8 g" },
      { item: "Bere blondă sau supă de oase (pentru tavă)", qty: "300 ml" },
      { item: "Ulei neutru și sare fină (pentru șorici)", qty: "15 ml / 5 g" }
    ],
    steps: [
      {
        title: "Saramura și uscarea șoriciului",
        time: "24 ore",
        desc: "Ține ciolanul 24 de ore la rece în saramura cu usturoi, cimbru, dafin și piper boabe. Scoate-l, tamponează-l foarte bine și lasă-l descoperit la frigider 2–3 ore ca șoriciul să se usuce."
      },
      {
        title: "Gătirea lentă până la frăgezire",
        time: "3 ore",
        desc: "Așază ciolanul într-o tavă adâncă cu berea sau supa caldă, acoperă etanș și gătește la 155°C timp de 3 ore până când carnea se desprinde ușor de pe os."
      },
      {
        title: "Rumenirea pentru crustă crocantă",
        time: "45 min",
        desc: "Descoperă tava, unge ușor șoriciul cu ulei și presară sare fină, apoi rumenește la 230°C până când șoriciul devine auriu, bășicat și crocant."
      },
      {
        title: "Odihna și servirea",
        time: "10 min",
        desc: "Lasă ciolanul 10 minute să se așeze, apoi servește-l fierbinte pe tocător de lemn."
      }
    ],
    tip: "Șoriciul bine uscat înainte de rumenire și temperaturile ridicate din ultimele 45 de minute garantează o crustă crocantă fără să usuce carnea."
  },

  "ciolan-paine-bere": {
    yield: "1 ciolan în pâine (~1.2 kg)",
    prepTime: "20 min (pregătire bere și pâine)",
    cookTime: "3 ore 15 min",
    totalTime: "3 ore 35 min",
    methodDetail: "Fierbere domoală în bere în ceaun pe arzător + rumenire scurtă + servire în pâine de casă cu mujdei opțional",
    temperature: "Fierbere blândă (~95°C) în bere, apoi 210°C rumenire scurtă (20m)",
    ingredients: [
      { item: "Ciolan de porc întreg cu os și șorici", qty: "1.35 kg (crud)" },
      { item: "Bere blondă nefiltrată sau arămie (pentru fiert)", qty: "1.5 l" },
      { item: "Apă (completare cât să acopere ciolanul)", qty: "500 ml" },
      { item: "Ceapă galbenă tăiată în sferturi și morcov", qty: "200 g / 120 g" },
      { item: "Usturoi zdrobit (pentru fiert) + căței pentru mujdei", qty: "40 g + 45 g" },
      { item: "Ienibahar, piper boabe, foi de dafin, cimbru", qty: "8 g / 8 g / 4 foi" },
      { item: "Sare grunjoasă neiodată", qty: "30 g" },
      { item: "Pâine rotundă de casă cu coajă crocantă (bol)", qty: "1 buc (~650 g)" },
      { item: "Mujdei de usturoi de casă (servit separat, opțional)", qty: "70 g" }
    ],
    steps: [
      {
        title: "Fierberea domoală în bere",
        time: "2 ore 45 min",
        desc: "Așază ciolanul în ceaun pe arzător și acoperă-l cu berea, apa, ceapa, morcovul, usturoiul zdrobit, ienibaharul, piperul, dafinul, cimbrul și sarea. Fierbe la foc mic fără clocot violent 2 ore și 45 de minute până când carnea devine foarte fragedă."
      },
      {
        title: "Reducția sosului și rumenirea scurtă",
        time: "25 min",
        desc: "Scoate ciolanul și rumenește-l 20 de minute la 210°C doar cât să prindă luciu auriu. Strecoară o parte din zeama de bere și las-o pe foc 10 minute să se concentreze."
      },
      {
        title: "Pregătirea pâinii de casă și a mujdeiului",
        time: "10 min",
        desc: "Taie un capac din pâinea rotundă, scobește miezul și rumenește interiorul 3 minute pe plita cu lemne. Prepară separat mujdeiul din usturoi frecat cu sare grunjoasă, ulei și puțină apă rece sau smântână."
      },
      {
        title: "Montarea și servirea (cu sau fără mujdei)",
        time: "5 min",
        desc: "Stropește interiorul pâinii cu câteva linguri de sos cald de bere, așază ciolanul întreg în pâine și adu la masă cu bolul de mujdei de usturoi alături, la alegere."
      }
    ],
    tip: "Fierberea blândă în bere frăgezește colagenul fără a întări carnea, iar pâinea rumenită pe plită rămâne fermă și absoarbe sosul aromat de bere și usturoi."
  },

  "ciolan-bere": {
    yield: "1 ciolan (~950g)",
    prepTime: "48 ore (saramură)",
    cookTime: "5 ore 45 min",
    totalTime: "53 ore 45 min",
    methodDetail: "Afumare la fag + glazurare repetată cu reducție de bere neagră Stout",
    temperature: "115°C afumare (5h), apoi 200°C glazurare (45m)",
    ingredients: [
      { item: "Ciolan de porc afumat și pre-gătit din saramură", qty: "1.25 kg (crud)" },
      { item: "Bere neagră artizanală Stout", qty: "330 ml" },
      { item: "Miere de salcâm", qty: "75 g" },
      { item: "Cimbru proaspăt și boabe de muștar", qty: "3 crenguțe / 10 g" },
      { item: "Oțet balsamic sau de mere", qty: "15 ml" },
      { item: "Piure de cartofi cu usturoi copt și unt (servire)", qty: "260 g" }
    ],
    steps: [
      {
        title: "Marinarea și afumarea de bază",
        time: "48h + 5 ore",
        desc: "După marinarea de 48 de ore în saramură, ciolanul se afumă 5 ore la lemn de fag la 115°C."
      },
      {
        title: "Reducția de Stout cu miere",
        time: "20 min",
        desc: "Fierbe berea neagră Stout cu cimbrul, boabele de muștar și oțetul până scade la jumătate. Ia de pe foc și încorporează mierea de salcâm până obții un sirop lucios."
      },
      {
        title: "Glazurarea în 3 straturi",
        time: "45 min",
        desc: "Ridică temperatura la 200°C și pensulează ciolanul din 15 în 15 minute cu reducția de bere neagră și miere până când formează o crustă mahon caramelizată."
      },
      {
        title: "Servirea",
        time: "5 min",
        desc: "Servește fierbinte peste un pat cremos de piure de cartofi cu usturoi copt și unt."
      }
    ],
    tip: "Mierea se adaugă după ce berea a scăzut, iar temperatura la glazurare nu depășește 200°C, ca zaharurile să caramelizeze fără să se ardă."
  },

  "ciolan-fasole": {
    yield: "1 porție (~1.2 kg total)",
    prepTime: "48h (ciolan) + 12h (fasole)",
    cookTime: "6 ore (în paralel)",
    totalTime: "54 ore",
    methodDetail: "Smoker offset + cuptor pentru ciolan + ceaun de fontă pe arzător cu butelie pentru fasole",
    temperature: "115°C smoker / flacără mică pe arzător la ceaun",
    ingredients: [
      { item: "Ciolan de porc afumat 6h și rumenit (dezosat parțial, felii groase)", qty: "650 g gătit" },
      { item: "Fasole boabe fiartă la ceaun pe arzător cu cimbru și boia", qty: "450 g" },
      { item: "Ceapă roșie murată rapid în oțet de vin", qty: "70 g" },
      { item: "Ardei iute copt pe grătarul cu lemne", qty: "1 buc (30 g)" },
      { item: "Ulei aromat cu boia afumată", qty: "15 ml" }
    ],
    steps: [
      {
        title: "Pregătirea ciolanului afumat",
        time: "6 ore",
        desc: "Ciolanul marinat 48h se afumă la cald pe lemn de fag 5 ore și se rumenește 45 de minute la cuptor pentru crustă crocantă."
      },
      {
        title: "Gătirea fasolei la ceaun pe arzător",
        time: "2 ore 45 min",
        desc: "În paralel, fasolea hidratată fierbe încet în ceaunul de pe arzător cu ceapă călită, pastă de roșii, cimbru și puțină zeamă afumată."
      },
      {
        title: "Felierea și asamblarea haiducească",
        time: "5 min",
        desc: "Așază fasolea fierbinte într-un vas adânc de fontă sau lut, taie ciolanul felii groase cu șorici crocant deasupra și decorează cu ceapă roșie murată și ardei iute copt pe grătar."
      }
    ],
    tip: "Ceapa roșie murată taie din bogăția grăsimii și echilibrează perfect textura cremoasă a fasolei la ceaun."
  },

  "ciolan-iute": {
    yield: "1 ciolan (~1.0 kg)",
    prepTime: "48 ore (saramură picantă)",
    cookTime: "6 ore",
    totalTime: "54 ore",
    methodDetail: "Saramură cu chili + afumare la fag + crustă crocantă de boia și piper",
    temperature: "115°C smoker / 230°C finisare crocantă",
    ingredients: [
      { item: "Ciolan de porc întreg cu șorici", qty: "1.3 kg (crud)" },
      { item: "Boia afumată dulce și iute", qty: "20 g + 10 g" },
      { item: "Fulgi de chili zdrobiți și piper negru proaspăt", qty: "12 g + 10 g" },
      { item: "Saramură 5% cu usturoi și foi de dafin", qty: "2 l" },
      { item: "Cartofi zdrobiți pe plita cu lemne cu verdeață (servire)", qty: "250 g" },
      { item: "Sos răcoritor de iaurt gras, castraveți și mărar", qty: "100 g" }
    ],
    steps: [
      {
        title: "Saramura și afumarea",
        time: "48h + 5 ore 15 min",
        desc: "Ciolanul stă 48h în saramură condimentată cu usturoi și chili, apoi se afumă la lemn de fag la 115°C timp de 5 ore și 15 minute."
      },
      {
        title: "Crusta „Jar Iute”",
        time: "45 min",
        desc: "Unge ciolanul cu puțin ulei, masează-l cu amestecul de boia afumată, fulgi de chili și piper negru măcinat și rumenește-l la cuptor la 230°C până devine crocant fără a arde condimentele."
      },
      {
        title: "Sosul răcoritor și servirea",
        time: "10 min",
        desc: "Amestecă iaurtul gras cu mărar tocat, coajă de lămâie și un praf de sare. Servește ciolanul fierbinte alături de cartofii zdrobiți pe plita cu lemne și sosul rece."
      }
    ],
    tip: "Aplică amestecul de boia și chili în ultimele 25 de minute de rumenire, nu la început, ca boiaua să rămână vibrantă și aromată."
  },

  "garn-cartofi": {
    yield: "1 porție (250g) / Rețetă bază 4 porții",
    prepTime: "10 min",
    cookTime: "45 min",
    totalTime: "55 min",
    methodDetail: "Coacere pe plita cu lemne (în fontă sau folie) cu unt și usturoi copt",
    temperature: "Plită cu lemne ~220°C",
    ingredients: [
      { item: "Cartofi noi sau cartofi roșii fermi", qty: "1 kg" },
      { item: "Unt gras 82% la temperatura camerei", qty: "80 g" },
      { item: "Usturoi copt zdrobit", qty: "20 g" },
      { item: "Pătrunjel și cepșoară tocate fin", qty: "25 g" },
      { item: "Sare afumată de mare și piper", qty: "12 g / 3 g" }
    ],
    steps: [
      {
        title: "Pregătirea cartofilor",
        time: "10 min",
        desc: "Spală cartofii foarte bine cu coajă cu tot, înțeapă-i cu furculița și freacă-i cu puțin ulei și sare."
      },
      {
        title: "Coacerea pe plita cu lemne",
        time: "40 min",
        desc: "Așază cartofii în tigaia de fontă sau în folie groasă pe plita încinsă cu lemne și coace-i 35–40 de minute, întorcându-i periodic, până intră ușor cuțitul."
      },
      {
        title: "Zdrobirea cu unt aromatizat",
        time: "5 min",
        desc: "Sparge ușor fiecare cartof cu palma sau fundul unui pahar direct pe plită și unge-l generos cu untul frecat cu usturoi copt, verdeață și sare afumată."
      }
    ],
    tip: "Cartofii sparți la cald pe plita cu lemne absorb untul aromatizat instantaneu și prind o crustă aurie crocantă pe partea de contact."
  },

  "garn-varza": {
    yield: "1 porție (280g) / Rețetă bază 4 porții",
    prepTime: "15 min",
    cookTime: "1 oră 30 min",
    totalTime: "1 oră 45 min",
    methodDetail: "Călire înceată în ceaun de fontă pe arzător cu butelie",
    temperature: "Flacără mică constantă pe arzător",
    ingredients: [
      { item: "Varză murată la butoi, tocată fideluță", qty: "1.2 kg" },
      { item: "Afumătură de porc din smoker tocată cubulețe (șorici/costiță)", qty: "180 g" },
      { item: "Ceapă galbenă tocată fin", qty: "200 g" },
      { item: "Untură de porc", qty: "40 g" },
      { item: "Boia dulce, cimbru uscat și foi de dafin", qty: "10 g / 6 g / 3 foi" },
      { item: "Piper negru măcinat", qty: "4 g" }
    ],
    steps: [
      {
        title: "Desărarea verzei",
        time: "15 min",
        desc: "Gustă varza murată și, dacă este foarte sărată, clătește-o scurt în apă rece și stoarce-o bine în mâini."
      },
      {
        title: "Rumenește afumătura și ceapa",
        time: "15 min",
        desc: "În ceaunul încins pe arzător cu untură, rumenește cubulețele de afumătură din smoker, apoi călește ceapa până devine sticloasă."
      },
      {
        title: "Călirea leneșă",
        time: "1 oră 15 min",
        desc: "Adaugă varza, boiaua dulce, cimbrul, dafinul și piperul. Gătește încet la flacără mică pe arzător, amestecând la fiecare 15 minute, până când varza devine aurie, dulceagă și ușor caramelizată pe fund."
      }
    ],
    tip: "Cu cât este amestecată mai rar spre final, cu atât varza prinde acele note ușor caramelizate pe fundul ceaunului de fontă."
  },

  "garn-mamaliga": {
    yield: "1 porție (300g) / Rețetă bază 4 porții",
    prepTime: "5 min",
    cookTime: "30 min",
    totalTime: "35 min",
    methodDetail: "Fierbere tradițională în ceaun de fontă pe arzător cu butelie",
    temperature: "Flacără mică constantă pe arzător",
    ingredients: [
      { item: "Mălai de moară cu bob mediu", qty: "300 g" },
      { item: "Apă rece", qty: "1.1 l" },
      { item: "Unt 82% grăsime", qty: "60 g" },
      { item: "Brânză veche de burduf în coajă de brad", qty: "180 g" },
      { item: "Sare grunjoasă", qty: "14 g" }
    ],
    steps: [
      {
        title: "Încălzirea apei și turnarea în ploaie",
        time: "10 min",
        desc: "Pune apa cu sarea în ceaunul de pe arzător. Când începe să clocotească ușor, toarnă mălaiul în ploaie, amestecând energic cu telul ca să nu facă cocoloașe."
      },
      {
        title: "Fierberea domoală",
        time: "20 min",
        desc: "Dă arzătorul la minimum și fierbe 20 de minute, amestecând regulat cu lingura de lemn până când mălaiul este complet fiert și cremos."
      },
      {
        title: "Încorporarea untului și a burdufului",
        time: "5 min",
        desc: "Oprește arzătorul, încorporează untul rece tăiat cuburi și 2/3 din brânza de burduf. Presară restul de brânză deasupra la servire."
      }
    ],
    tip: "Proporția de ~3.6:1 apă la mălai garantează o mămăligă cremoasă, ideală lângă tocănițe și pastramă."
  },

  "garn-muraturi": {
    yield: "1 porție (250g) / Șarjă cămară 5 kg",
    prepTime: "45 min",
    cookTime: "14–21 zile fermentare naturală",
    totalTime: "3 săptămâni",
    methodDetail: "Fermentare lactică în saramură rece de izvor (fără oțet)",
    temperature: "18–20°C primele 5 zile, apoi 8–10°C în beci",
    ingredients: [
      { item: "Gogonele verzi tari", qty: "1.5 kg" },
      { item: "Castraveți cornișon de grădină", qty: "1.5 kg" },
      { item: "Conopidă desfăcută buchețele și varză roșie", qty: "1.2 kg" },
      { item: "Morcov, țelină rădăcină, hrean și usturoi", qty: "400 g" },
      { item: "Mărar uscat (tije cu floare) și cimbru", qty: "3 legături" },
      { item: "Saramură 3.5% (35 g sare grunjoasă neiodată / 1 l apă)", qty: "3.5 l" },
      { item: "Boabe de muștar și piper negru", qty: "20 g / 15 g" }
    ],
    steps: [
      {
        title: "Așezarea legumelor în borcane",
        time: "30 min",
        desc: "Spală legumele în apă rece, așază pe fundul vasului tije de mărar și felii de hrean, apoi îndeasă strâns gogonelele, castraveții, conopida, morcovul și varza roșie."
      },
      {
        title: "Prepararea și turnarea saramurii",
        time: "15 min",
        desc: "Dizolvă sarea grunjoasă neiodată în apă rece, adaugă boabele de muștar și piper și toarnă peste legume până le acoperă complet."
      },
      {
        title: "Fermentarea lactică și păstrarea",
        time: "21 zile",
        desc: "Lasă vasul 5 zile la ~19°C (pritocind lichidul de două ori), apoi mută-l în beci rece la 8–10°C încă 2 săptămâni până devin crocante și acrișoare natural."
      }
    ],
    tip: "Rădăcina de hrean păstrează castraveții și gogonelele tari și crocante toată iarna."
  },

  "garn-sosuri": {
    yield: "1 trio (150g — 3 × 50g)",
    prepTime: "20 min",
    cookTime: "25 min (sos BBQ)",
    totalTime: "45 min",
    methodDetail: "Reducție pe foc (BBQ Bourbon) + emulsie rece (Hrean & Mujdei copt)",
    temperature: "Fierbere blândă (BBQ) / Preparare la rece",
    ingredients: [
      { item: "Sos BBQ Bourbon: ketchup artizanal, bourbon, zahăr brun, melasă, oțet mere, boia afumată", qty: "200 g bază (50 g/porție)" },
      { item: "Cremă de hrean: hrean proaspăt ras, smântână fermentată 25%, suc lămâie, sare", qty: "200 g bază (50 g/porție)" },
      { item: "Mujdei de usturoi copt: 2 căpățâni usturoi coapte pe plita cu lemne, ulei, sare, puțină apă minerală", qty: "200 g bază (50 g/porție)" }
    ],
    steps: [
      {
        title: "Sosul BBQ Bourbon afumat",
        time: "25 min",
        desc: "Fierbe la foc mic ketchup-ul cu zahărul brun, melasa, oțetul de mere, boiaua afumată și un strop de bourbon timp de 25 de minute până se îngroașă și devine lucios."
      },
      {
        title: "Crema de hrean cu smântână",
        time: "10 min",
        desc: "Rade fin hreanul proaspăt, stropește-l imediat cu suc de lămâie ca să rămână alb și iute, apoi încorporează smântâna grasă și un praf de sare."
      },
      {
        title: "Mujdeiul de usturoi copt",
        time: "30 min coacere + 5 min frecare",
        desc: "Coace căpățânile întregi de usturoi în folie pe plita cu lemne sau la marginea grătarului 30 de minute. Stoarce miezul dulce și freacă-l cu sare și ulei în fir subțire până devine o cremă fină."
      }
    ],
    tip: "Usturoiul copt oferă o dulceață caramelizată fără iuțeala agresivă a usturoiului crud."
  },

  "drink-amber": {
    yield: "1 halbă (500 ml) / Șarjă microberărie 500 l",
    prepTime: "6 ore (zi de brasaj)",
    cookTime: "21 zile (fermentare + maturare la rece)",
    totalTime: "3 săptămâni",
    methodDetail: "Brasaj artizanal nepasteurizat și nefiltrat — Amber Ale",
    temperature: "67°C zaharificare / 19°C fermentare / 2°C maturare",
    ingredients: [
      { item: "Malț Pale Ale + malț Caramel / Munich + malț ușor afumat pe fag", qty: "85% / 12% / 3%" },
      { item: "Hamei aromatic echilibrat (East Kent Goldings & Cascade)", qty: "2.5 g / l" },
      { item: "Apă filtrată cu profil echilibrat", qty: "500 l" },
      { item: "Drojdie de fermentație superioară (Ale)", qty: "11 g / 20 l" }
    ],
    steps: [
      {
        title: "Zaharificarea și fierberea mustului",
        time: "4 ore",
        desc: "Malțurile zdrobite se infuzează la 67°C timp de 60 de minute pentru un corp plin, dulceag-caramelizat, apoi mustul se fierbe 60 de minute cu două tranșe de hamei."
      },
      {
        title: "Fermentarea primară",
        time: "7 zile",
        desc: "Mustul răcit la 19°C este inoculat cu drojdie Ale și fermentează controlat timp de o săptămână."
      },
      {
        title: "Maturarea la rece și servirea",
        time: "14 zile",
        desc: "Berea se maturează 14 zile la 2°C pentru clarificare naturală, fără pasteurizare, și se servește la 6–8°C lângă ciolan și coaste."
      }
    ],
    tip: "Nota subtilă de malț caramel și fum de fag face pereche ideală cu șoriciul crocant al ciolanului."
  },

  "drink-stout": {
    yield: "1 halbă (500 ml) / Șarjă microberărie 500 l",
    prepTime: "6 ore (zi de brasaj)",
    cookTime: "28 zile (fermentare + maturare)",
    totalTime: "4 săptămâni",
    methodDetail: "Brasaj artizanal cu malțuri prăjite — Dry/Oatmeal Stout",
    temperature: "68°C zaharificare / 19°C fermentare / 3°C maturare",
    ingredients: [
      { item: "Malț de bază Pale + fulgi de ovăz pentru cremozitate", qty: "78% + 8%" },
      { item: "Orz prăjit (Roasted Barley) și malț Chocolate", qty: "14%" },
      { item: "Hamei englezesc pentru amăreală fină", qty: "2 g / l" },
      { item: "Drojdie Ale și apă bogată în carbonați", qty: "după rețetă" }
    ],
    steps: [
      {
        title: "Infuzia și extragerea notelor de cafea",
        time: "4 ore",
        desc: "Malțurile prăjite și fulgii de ovăz se infuzează la 68°C, obținând un must negru opac, catifelat, cu arome intense de espresso și cacao."
      },
      {
        title: "Fermentarea și maturarea",
        time: "28 zile",
        desc: "Fermentează 7–10 zile la 19°C, apoi se odihnește la rece 3 săptămâni pentru a rotunji amăreala de malț prăjit."
      },
      {
        title: "Servirea",
        time: "2 min",
        desc: "Se toarnă la 8–10°C cu guler dens cremos; excelentă atât la pahar lângă brisket, cât și în reducția pentru ciolanul glazurat."
      }
    ],
    tip: "Nu o servi foarte rece — la 8–10°C aromele de ciocolată neagră și malț prăjit se deschid complet."
  },

  "drink-limonada": {
    yield: "1 pahar mare (450 ml)",
    prepTime: "10 min",
    cookTime: "0 min (preparare la rece)",
    totalTime: "10 min",
    methodDetail: "Presare la rece + infuzie ușoară de rozmarin",
    temperature: "Servire la 4–6°C cu gheață",
    ingredients: [
      { item: "Suc proaspăt de lămâie stoarsă pe loc", qty: "65 ml" },
      { item: "Nectar de cătină presată la rece", qty: "45 ml" },
      { item: "Miere polifloră crudă", qty: "35 g" },
      { item: "Crenguță de rozmarin proaspăt (zdrobită ușor)", qty: "1 buc" },
      { item: "Apă plată sau minerală rece", qty: "280 ml" },
      { item: "Cuburi de gheață și felie de lămâie", qty: "100 g" }
    ],
    steps: [
      {
        title: "Dizolvarea mierii",
        time: "3 min",
        desc: "Amestecă mierea polifloră cu sucul proaspăt de lămâie și 40 ml apă la temperatura camerei până se dizolvă complet."
      },
      {
        title: "Activarea rozmarinului și cătina",
        time: "3 min",
        desc: "Bate ușor în palmă crenguța de rozmarin pentru a elibera uleiurile esențiale, pune-o în pahar cu gheața și toarnă nectarul de cătină."
      },
      {
        title: "Completarea și servirea",
        time: "2 min",
        desc: "Adaugă amestecul de lămâie cu miere, completează cu apă rece plată sau carbogazoasă și amestecă delicat."
      }
    ],
    tip: "Cătina presată la rece este bogată în vitamina C și taie perfect senzația de sațietate după o masă copioasă de afumături."
  },

  "drink-feteasca": {
    yield: "1 pahar (150 ml)",
    prepTime: "30 min (aerare/decantare)",
    cookTime: "12 luni maturare în barrique de stejar românesc",
    totalTime: "12 luni + 30 min aerare",
    methodDetail: "Vinificare tradițională cu macerare pe boștină + baricare în stejar",
    temperature: "Servire la 16–18°C",
    ingredients: [
      { item: "Struguri Fetească Neagră culeși la supramaturare (Dealu Mare)", qty: "100% soi pur" },
      { item: "Fermentare cu drojdii selecționate pe boștină", qty: "18 zile" },
      { item: "Maturare în butoi de stejar românesc (barrique)", qty: "12 luni" }
    ],
    steps: [
      {
        title: "Macerarea și fermentarea",
        time: "18 zile",
        desc: "Mustul fermentează pe pielițe 18 zile cu scufundări zilnice ale căciulii pentru extragerea culorii rubinii adânci și a taninurilor catifelate."
      },
      {
        title: "Baricarea în stejar",
        time: "12 luni",
        desc: "Vinul se maturează un an în butoaie de stejar românesc mediu prăjit, căpătând note de prune uscate, piper negru și fum fin."
      },
      {
        title: "Aerarea și servirea la masă",
        time: "30 min",
        desc: "Sticla se deschide și se aerează 30 de minute înainte de turnare, la temperatura ideală de 16–18°C, în pahar mare de vin roșu."
      }
    ],
    tip: "Notele naturale de prună afumată ale Feteștii Negre rezonează extraordinar cu tocănița de mistreț și brisket-ul de vită."
  }
};
