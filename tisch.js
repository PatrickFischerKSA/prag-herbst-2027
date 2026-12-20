'use strict';
const stammtisch=(()=>{
 const topics={
 brexit:['Was ist der Brexit?',/brexit|grossbritannien|vereinigte[snm]? konigreich|briten|england|austritt|referendum/,
 'Beim Brexit … [Gläser klirren] … die Briten.',
 '«Brexit» heisst der Austritt des Vereinigten Königreichs aus der EU. 2016 stimmte eine knappe Mehrheit dafür. Am 31. Januar 2020 trat das Land aus. Bei Max reicht ein einziges Wort für diese ganze Geschichte.',
 'Einige wollten, dass das eigene Parlament wieder mehr entscheidet. Andere wollten die Einwanderung begrenzen. Und fast die Hälfte wollte bleiben. An diesem Tisch hätten wir uns wohl auch gestritten.',
 'Hör mal, wie oft heute Abend von Trennung die Rede ist. Erst Max und Julie. Und plötzlich ein ganzes Land, das gehen will. Ob der Erzähler die beiden Geschichten absichtlich so nah zusammenrückt?', 'eu','max'],
 havel:['Wer war Havel?',/havel|havla|havels|vaclav|dissident|charta|dramatiker/,
 'Václav Havel? Der hat doch … [der Zapfhahn zischt] … im Gefängnis.',
 'Václav Havel schrieb Theaterstücke und widersprach der kommunistischen Führung öffentlich. Dafür sass er im Gefängnis. 1989 wurde er Präsident der Tschechoslowakei, 1993 der erste Präsident der Tschechischen Republik.',
 'Als Havel 2011 starb, waren Max und Jaroslav traurig. Weshalb genau, sagen sie nicht. Vielleicht ist mit ihm auch ein Stück ihrer «tollen wilden Zeit» nach der Wende verschwunden.',
 'Havel war einer der ersten Sprecher der Charta 77. Diese Bürgerinitiative verlangte, dass der Staat die Menschenrechte einhielt, zu denen er sich selbst verpflichtet hatte. Stell dir vor, was so ein Satz damals kosten konnte.', 'wende','zeman'],
 zeman:['Wer ist Zeman?',/zeman|milos|milosh|direktwahl/,
 'Miloš Zeman? Die erste … [jemand ruft nach der Rechnung] … hier im Land.',
 'Miloš Zeman war von 2013 bis 2023 Präsident Tschechiens. Er wurde als Erster direkt von den Bürgerinnen und Bürgern ins Präsidentenamt gewählt. Davor war er schon Ministerpräsident gewesen.',
 'Warum die beiden so wütend waren? Der Erzähler nennt ihn «Populisten». Das ist sein Urteil. Was genau Zeman gesagt oder getan hat, erfahren wir an diesem Tisch nicht.',
 'Hör auf das kleine «uns». Diese beiden Männer mochten Havel und waren gegen Zeman. Am Nebentisch könnte jemand sitzen, der Zeman gerade gewählt hat.', 'pop','havel'],
 pop:['Was heisst hier Populist?',/populis|volksverfuhrer|elite/,
 '«Das Volk» … [ein Stuhl scharrt] … wer ist denn das?',
 'Ein Populist stellt gern ein angeblich einmütiges «Volk» einer abgehobenen «Elite» gegenüber. Stell dir vor, der Fingerlose sagt, er spreche für die ganze Kneipe. Würdest du ihm das abnehmen?',
 'Im Text nennt der Erzähler Zeman so. Das verrät uns viel über den Erzähler. Für ein eigenes Urteil über Zeman müssten wir uns auch seine Reden anhören.',
 'Schon Max und der Fingerlose sind sich uneinig, was Julie will. Und dann soll einer wissen, was ein ganzes Land will?', 'zeman','finger'],
 eu:['Was bringt die EU Tschechien?',/\beu\b|europ|tsch[e]?chien|tsch[e]?chisch|beitritt|freizugigkeit|binnenmarkt|brussel|mitglied/,
 'Seit dem ersten Mai … [Besteck fällt zu Boden] … kann Julie …',
 'Tschechien ist seit dem 1. Mai 2004 Mitglied der Europäischen Union. Tschechische Firmen können im gemeinsamen Binnenmarkt leichter Handel treiben. Menschen wie Julie können in anderen EU-Ländern arbeiten und wohnen. Und Tschechien entscheidet bei EU-Regeln mit.',
 'Für einen Betrieb hier kann Deutschland der nächste grosse Absatzmarkt sein. EU-Geld fliesst auch in Verkehrswege und Forschung. Dafür zahlt Tschechien Beiträge und trägt gemeinsame Regeln mit. Worüber man sich hier bis zum letzten Tram streiten kann.',
 'Und Julie? Die Freizügigkeit erleichtert ihr den Umzug nach Köln. Dass sie sich in Spanien verliebt, kann Brüssel schlecht beschlossen haben. Genau da wird der Fingerlose ziemlich kühn.', 'schuld','grenzen'],
 schuld:['Ist die EU schuld, dass Julie geht?',/schuld|ohne (die )?eu|eu.*julie|julie.*eu|eu.*(sch[e]?iss|max|fingerlos)|was hat das mit julie|warum.*(schimpft|flucht)/,
 'Der Fingerlose gibt … [eine Runde wird bestellt] … die Schuld.',
 'Der Fingerlose gibt der EU die Schuld. Er tut so, als hätte Julie ohne die Reise fünf Kinder mit Max bekommen. Woher will er das wissen? Julie hat von Freundschaft gesprochen.',
 'Reisen nach Spanien waren auch vor dem EU-Beitritt möglich. Was sich für Julie als EU-Bürgerin vereinfacht, ist etwa das Arbeiten in Deutschland. Wen sie liebt, bleibt ihre Sache.',
 'Max hört eine ganz andere Zumutung heraus. «Sie ist nicht meine Alte», sagt er. Zum ersten Mal an diesem Abend widerspricht er ganz entschieden.', 'eu','julie'],
 grenzen:['Und die Grenzen? Und der Euro?',/schengen|grenz|\beuro\b|wahrung|krone|passkontroll/,
 'Die Rechnung? In … [Münzen klimpern] … natürlich.',
 'In Prag zahlst du mit tschechischen Kronen. Tschechien gehört zur EU und hat eine eigene Währung. Und seit Dezember 2007 gehört es zum Schengen-Raum.',
 'Schengen bedeutet, dass an den Binnengrenzen normalerweise die Passkontrolle entfällt. Das Recht, in einem anderen EU-Land zu arbeiten, kommt aus der EU-Freizügigkeit.',
 'Nimm den Zug nach Deutschland. Dein Geld wechselt unterwegs die Währung, auch wenn am Grenzbahnhof niemand durch den Wagen geht.', 'eu','schuld'],
 wende:['Was war die Wende?',/wende|revolution|1989|kommunis|samten|regime|diktatur/,
 'Im November … [der Nebentisch lacht] … Schlüssel.',
 '1989 gingen in der Tschechoslowakei Menschen gegen die kommunistische Herrschaft auf die Strasse. Viele liessen ihre Schlüssel klingeln. Der weitgehend friedliche Umbruch heisst Samtene Revolution. Im Dezember wurde Havel Präsident.',
 'Die «wilde Zeit» ist eine Erinnerung der beiden. Sie erzählen dir, wie sich diese Jahre für sie anfühlten. Was für den einen Aufbruch war, konnte für die andere grosse Unsicherheit bedeuten.',
 'Und die Teilung des Landes kam erst später. Seit dem 1. Januar 1993 gibt es zwei Staaten, Tschechien und die Slowakei.', 'havel','teilung'],
 teilung:['Was wurde aus der Tschechoslowakei?',/tschechoslow|slowak|teilung|1993/,
 'Aus einem Land … [ein Krug knallt auf den Tisch] … zwei.',
 'Am 1. Januar 1993 entstanden aus der Tschechoslowakei zwei selbständige Staaten, Tschechien und die Slowakei. Prag blieb Hauptstadt, jetzt von Tschechien.',
 'Darum liest du bei Havel gleich zwei Präsidententitel. Er war der letzte Präsident der Tschechoslowakei und der erste der Tschechischen Republik.',
 'Die Teilung 1993 und das Ende der kommunistischen Herrschaft 1989 liegen ein paar Jahre auseinander. An diesem Tisch passt beides in einen einzigen Abend.', 'havel','wende'],
 trump:['Wieso fällt jetzt der Name Trump?',/trump|\busa\b|amerika/,
 'Trump? Gleich nach … [ein Glas zerbricht] … ja.',
 'Donald Trump gewann 2016 die US-Präsidentschaftswahl. Im selben Jahr stimmten die Briten über den Brexit ab. Hier poltern die beiden Ereignisse direkt hintereinander über den Tisch.',
 'Bei Havel und Zeman verrät der Erzähler seine Gefühle. Bei Trump steht nur die Wahl da. Was hast du beim Lesen selbst in diese Lücke gesetzt?',
 'Max hat eben noch versucht, die Biere zu zählen. Jetzt zählen sie Wahlen, Krisen, Abschiede. Eine seltsame Art, zwanzig Jahre Freundschaft zu messen.', 'brexit','zeit'],
 zeit:['Wie passen zwanzig Jahre in einen Abend?',/zwanzig|20 jah|geschichte|politik|wissenschaft|zeit(en)?\b|krisen|erleb|weltproblem|streit|versohn|aufzahlung/,
 'Tausend … [Gläser klirren] … oder fünftausend?',
 'Erst zählen die beiden die Biere. Dann zählen sie die Ereignisse, die sie an diesem Tisch besprochen haben. Komisch, ich weiss nach der ganzen Rechnerei noch immer nicht, wie viel sie getrunken haben. Aber ich weiss, wie lange die beiden schon befreundet sind.',
 'Dir fällt «Brexit» auf, mir fällt «wieder versöhnten» auf. Offenbar war es den beiden wichtiger, am nächsten Abend wieder hier zu sitzen, als den Streit zu gewinnen.',
 'Was nach diesem Abend kommt, wissen sie nicht. Da taucht der Bahnübergang wieder auf. Komm, wir schauen mal, wer da eigentlich wartet.', 'bahn','wende'],
 max:['Wie kann man sich vorher trennen?',/max|trenn|traurig|trauer|durst|einsam|allein|verliebt|liebeskummer|erste[srn]? (glas|satz)|beziehung|liebe\b/,
 'Max vermisst … [die Tür schlägt zu] … was es gar nie gab.',
 'Max hat sich schon einen Alltag mit Julie ausgemalt. Für ihn fällt mit ihrer Nachricht eine ganze Zukunft weg. Eine Trennung kann sich das schon nennen, finde ich. Frag Julie, und du bekommst wohl eine andere Antwort.',
 'Er sagt, dass er sich für sie freue. Vielleicht stimmt das sogar. Man kann jemandem sein Glück gönnen und dabei das eigene Glas ein bisschen zu fest halten.',
 'Achte auf sein «Ich bin gern allein». Kaum hat er es gesagt, erzählt er einem Freund haarklein, was er sich nachts anschaut. Allein sein und allein bleiben wollen sind zwei Paar Schuhe.', 'julie','bahn'],
 julie:['Was hat Julie eigentlich versprochen?',/juli[eay]|spanien|ingenieur|freundschaft|heirat|nachricht|druck|versproch|wirtschaftsfrau|projekt|freundin/,
 'Sie schrieb jeden Tag … [der Zapfhahn zischt] … ein Bier.',
 'Julie freut sich auf das nächste Bier mit Max. Das sagt sie ihm jeden Tag. Er hört darin vielleicht eine Liebeserklärung. Sie hat ihm vorher ausdrücklich von Freundschaft erzählt.',
 'Von Julie hören wir nur das, was Max hier wiedergibt. Ob sie wusste, wie sehr er hoffte? Dafür müsste sie selbst auf diesem Stuhl sitzen.',
 'Am Ende rechnet er damit, dass wenigstens das Bier ihr fehlen wird. Vielleicht war genau das gemeinsame Bier für beide das Schönste, bloss aus verschiedenen Gründen.', 'max','koln'],
 finger:['Wer ist der Fingerlose?',/finger|drei(tte)?r? stuhl|dritter stuhl|tanzen|gewalt|zahn|fass|seine alte|prugel|schlag(en)?\b/,
 'Drei Finger … [ein Fass rollt] … unten im Keller.',
 'Der Mann hat beim Heben eines Bierfasses drei Finger verloren. Seinen Namen erfahren wir nicht. Dafür hören wir sehr genau, wie er aus dem Liebeskummer eines anderen seine eigene politische Geschichte macht.',
 'Er redet über Julie, als gehörte sie Max. Max widerspricht. Und dann fragt ausgerechnet der Mann, der so genau weiss, was Frauen wollen, wer mit ihm tanzen will.',
 'Niemand steht auf. Jetzt sitzt auch er allein da. Ich finde, für einen Augenblick ist er Max ziemlich ähnlich.', 'schuld','max'],
 bahn:['Warum ausgerechnet Bahnübergänge?',/bahn|schrank|schlagbaum|zug|zuge|schweden|finnland|norweg|youtube|video|wart|titel|symbol|metapher|vergleich|deutung|botschaft|interpret|thema|worum|bedeutung des text/,
 'An der Schranke … [das Tram scheppert vorbei] … etwas passiert.',
 'An einem Bahnübergang weiss Max wenigstens, dass etwas passieren wird. Erst kommt der Zug, dann geht die Schranke hoch. Bei Julie weiss er nicht einmal, ob sie je zurückkommt. Vielleicht schaut er deshalb so gern hin.',
 'Später verteilt er die Rollen neu. Die Geschichte ist der Schnellzug. Sich und die anderen Tschechen setzt er in die wartenden Autos. Das ist Max’ Bild für ein Gefühl von Ohnmacht. Ob alle im Land das so sehen?',
 'Und während er behauptet, er warte bloss, sucht er auf YouTube ausgerechnet Spanien und Deutschland. Auf einmal schaut er Julie hinterher.', 'fisch','koln'],
 fisch:['Wieso sind wir die Fische?',/fisch|aquarium|schweig|theke|stille|stumm|glaswand/,
 '«Wir sind …» [ein Schnarchen] … da unten.',
 'Die Fische sehen die Männer an. Die Männer sehen die Fische an. Keiner sagt etwas. Dann macht Max mit «Wir sind die Fische» die Scheibe zwischen den beiden Seiten für einen Moment unsichtbar.',
 'Vielleicht meint er, dass sie alles sehen und nirgends eingreifen. Oder er geniesst es einfach, dass endlich jemand mit ihm schweigt.',
 'Der Fingerlose schläft, Einstein liest die Zeitung von gestern. Ausgerechnet jetzt, da man jedes Wort verstehen könnte, weiss keiner mehr etwas zu sagen.', 'bahn','einstein'],
 einstein:['Ist das der berühmte Einstein?',/einstein|physiker|zeitung|astronom|schnarch/,
 'Einstein? Der hat … [Papier raschelt] … hier gewohnt.',
 'Sie nennen einen Freund «Einstein». Er war tatsächlich Atomphysiker und hat eine Zeit lang in dieser Kneipe gewohnt. Wie er wirklich heisst, steht da nicht.',
 'Sogar dieser Physiker dürfte am Zusammenzählen ihrer Biere scheitern. So viel Wissenschaft muss am Stammtisch sein.',
 'Später liest Einstein die Zeitung von gestern, während sein Nachbar im Schlaf wie ein Astronom aussieht. Schon wieder zwei Männer, die in verschiedene Zeiten schauen.', 'zeit','fisch'],
 koln:['Warum fragt Max nach Kölsch?',/koln|kolsch|bier|ende\b|schluss|zuruck|vermiss|hoffnung|letzte[nr]? satz/,
 'Vielleicht vermisst sie … [der Wirt räumt ab] … unser Bier.',
 'Kölsch ist das Bier aus Köln, der Stadt, in die Julie zieht. Max traut sich kaum zu hoffen, dass sie ihn vermisst. Also schickt er das Prager Bier vor.',
 'Jaroslav behauptet nur, dass Max das Kölsch nicht schmecken würde. Hast du gemerkt, wie schnell Max daraus eine Vorhersage über Julies Geschmack macht?',
 'Ob sie zurückkehrt, bleibt offen. Ich würde den leeren Stuhl noch nicht wegräumen. Max jedenfalls hat es nicht eilig.', 'julie','zazrak'],
 autor:['Wer erzählt hier eigentlich?',/rudis|jaroslav|erzahler|perspektive|autor|ich.form|wer spricht|wahrheit|wirklich passiert/,
 'Ganz am Schluss … [jemand ruft einen Namen] … Jaroslav.',
 'Max nennt sein Gegenüber am Ende Jaroslav. So heisst auch der Autor Jaroslav Rudiš. Das lädt ein, die beiden zusammenzudenken. Was an dem Abend genau so passiert ist, verrät uns der Name allein nicht.',
 'Der Erzähler sagt uns, was er selbst denkt. Bei Max lässt er uns raten, ob der Durst oder die Trauer grösser ist. Über Julie erfahren wir noch weniger.',
 'Probier einmal, das Gespräch von Julies Stuhl aus zu hören. Nicht einmal ihre Nachricht aus Spanien lesen wir selbst. Max erzählt sie nach.', 'julie','ort'],
 ort:['Wo sitzen wir hier?',/wo sitzen|kneipe|prag|zizkov|auge|ort\b|schauplatz|weihnacht|wirt|laut|neben(tisch)?|wer bist|klara|pavel/,
 'Zum … [eine Flasche kippt um] … Auge!',
 '«U Vystřelenýho oka» heisst die Kneipe in Prag, in Žižkov. Auf Deutsch «Zum ausgeschossenen Auge». Wir zwei vom Nebentisch, Klára und Pavel, sind für dieses Gespräch dazuerfunden.',
 'Es ist kurz vor Weihnachten. Die beiden kommen schon seit zwanzig Jahren hierher. Was sie alles besprochen haben, würde an der Wand hinterm Tresen kaum Platz finden.',
 'Achte darauf, wann die Kneipe leer wird. Am Anfang drängt sich ein Dritter dazwischen, später sind sogar die Fische gute Gesprächspartner.', 'autor','fisch'],
 tajemstvi:['Was heisst tajemství?',/tajem|geheimnis|geheim\b/,
 'Tajem… [jemand dreht das Radio auf] … ství.',
 'Tajemství heisst «Geheimnis». Ob Julie je ahnte, was Max für sie empfand? Das bleibt wohl ihr Geheimnis. Sag mal ganz leise «tajemství».',
 'Du hörst drei Silben. Auf der ersten liegt der Akzent, das í ganz am Schluss ziehst du in die Länge.',
 '«To je tajemství.» Das ist ein Geheimnis. Wenn du das am Nebentisch sagst, wird es dort schlagartig still.', 'zazrak','julie'],
 zazrak:['Was heisst zázrak?',/zazra|wunder/,
 'Zá… [es klirrt] … zrak.',
 'Zázrak heisst «Wunder». Wenn Julie genau jetzt durch diese Tür käme, hätte Max ein Wort dafür. Versuch es mal mit einem langen á.',
 'Das z klingt wie ein stimmhaftes s, das r darf rollen. Hör noch einmal hin und sprich es in einem Zug.',
 '«To je zázrak!» Das ist ein Wunder! Und schon schaut Max zur Tür.', 'tajemstvi','koln']
 };
 const scenes=['max','julie','finger','bahn','zeit','fisch','koln'];
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ß','ss').replace(/[^a-z0-9]+/g,' ').trim();
 const welcome=[
 'Pavel rückt seinen Stuhl zur Seite. «Hast du die Frage von Max mitbekommen? Ich hab zuerst gedacht, ich hätte mich verhört.»',
 'Klára schiebt ihr Glas zur Seite. «Jeden Tag eine Nachricht aus Spanien. Ich hätte mir wohl auch Hoffnungen gemacht.»',
 '«Jetzt ist also Brüssel schuld?» Pavel schüttelt den Kopf. «Hast du gehört, was der da drüben gerade über Julie gesagt hat?»',
 'Klára hält dir ihr Handy hin. Eine rotweisse Schranke. «Seit fünf Minuten geht das so. Was sieht der bloss darin?»',
 '«Havel, Zeman, Brexit …» Pavel zählt an den Fingern ab. «Warte, ich hab zwischendrin ein paar Jahre verpasst.»',
 'Klára flüstert. «Vorhin mussten wir noch brüllen. Jetzt hörst du sogar die Pumpe im Aquarium.»',
 'Pavel schaut auf den Schaumrand im Glas. «Ich glaube, so viel ist in Köln noch nie vom Geschmack eines Biers abgehangen.»'
 ];
 const cuts=['Ein Tablett voller Gläser landet neben dir.','Jemand ruft quer durch den Raum.','Die Kaffeemühle springt an.','Am Tresen wird laut gelacht.'];
 const details={
 havel:[[/geboren|gestorben|tod|starb|lebte/,'Havel lebte von 1936 bis 2011. Er starb am 18. Dezember. Im Text bleibt von diesem Dezember ein einziges Wort hängen, «traurig».'],[/gefang|haft|eingesperrt|charta|verhaft/,5],[/trauer|traurig|rolle|bedeutet|warum|wieso/,4]],
 zeman:[[/populis|wut|wutend|warum|wieso|arger/,4],[/wann|amt|gewahlt|heute|noch prasident/,3]],
 brexit:[[/datum|wann|jahr/,3],[/warum|grund|wieso|weshalb/,4],[/folge|auswirkung|geandert/,'Seit dem Ende der Übergangszeit gilt die Freizügigkeit zwischen EU und Grossbritannien nicht mehr allgemein. Für einen neuen Job in London braucht man heute oft ein Visum. Und Julie? Die zieht nach Köln, also innerhalb der EU.'],[/text|max|julie|trennung|hier|stelle|kneipe|damit/,5]],
 eu:[[/wann|seit|beitritt|rolle/,3],[/wirtschaft|vorteil|nachteil|nutzt|finanz|handel|geld|kosten|export/,4],[/hier|stelle|damit|liebe|text|kneipe/,5]],
 julie:[[/wen|heirat|ingenieur|wohin|geht|zieht|verliebt|wer ist/,'Julie ist die Frau, mit der Max so viele Abende hier verbracht hat. In Spanien verliebt sie sich in einen deutschen Ingenieur aus ihrem Projekt. Sie will ihn heiraten und am 1. Januar nach Köln ziehen.']],
 max:[[/wer ist|wer war/,'Max sitzt mit seinem alten Freund Jaroslav in der Kneipe. Er hat sich in Julie verliebt und ihr nie deutlich gesagt, was er sich erhoffte. Jetzt versucht er, Jaroslav zu erklären, wie man jemanden verlieren kann, mit dem man nie zusammen war.'],[/warum.*(traur|trink)|wirklich|bier/,4]],
 bahn:[[/geschichte|tschech|symbol|metapher|vergleich|schlagbaum|titel|wir /,4],[/spanien|deutschland/,5]],
 finger:[[/tanz|julie|alte/,4]],
 wende:[[/wann|jahr/,3]]
 };
 function choose(q,previous,scene){
   const s=norm(q);
   if(/wo (steht|liest|finde)|welche.*(stelle|abschnitt|szene)|zeig.*text/.test(s)&&previous&&!/max|julie|brexit|havel|zeman/.test(s))return previous;
   if(/(wie hangen|unterschied|vergleich).*(beide|sie)/.test(s)&&['havel','zeman','vergleich'].includes(previous))return 'vergleich';
   if(/havel/.test(s)&&/zeman/.test(s))return 'vergleich';
   if(/geheimnis|tajem/.test(s))return 'tajemstvi';
   if(/wunder|zazra/.test(s))return 'zazrak';
   if(/populis/.test(s)&&!s.includes('zeman'))return 'pop';
   if(!/schuld|\beu\b/.test(s)&&/(julie|sie).*(geht|zieht|heirat|umzug)|warum.*(zieht|geht).*koln/.test(s))return 'julie';
   if(/wer (ist|war) (der )?fingerlose/.test(s))return 'finger';
   if(/wer (ist|war) (der )?erza[h]?ler|wer erzahlt/.test(s))return 'autor';
   if(/wer (ist|war) (denn )?julie/.test(s))return 'julie';
   if(/brexit|england|brit/.test(s))return 'brexit';
   if(/zeman/.test(s))return 'zeman';
   if(/havel/.test(s))return 'havel';
   if(/samten|wende|1989/.test(s))return 'wende';
   if(/tschechoslow|slowakei/.test(s))return 'teilung';
   if(topics.schuld[1].test(s))return 'schuld';
   if(topics.grenzen[1].test(s))return 'grenzen';
   if(/fisch|aquarium/.test(s))return 'fisch';
   if(/bahn|schrank|schlagbaum|warten|zug(e)?\b|schweden/.test(s)&&!/umzug/.test(s))return 'bahn';
   if(/kolsch|koln|bier.*(ende|vermiss)|am ende/.test(s))return 'koln';
   if(/fingerlos/.test(s))return 'finger';
   if(/julie.*(max|spanien)|max.*julie/.test(s))return 'julie';
   if(/wer (ist|war) max|trennung|getrennt/.test(s))return 'max';
   if(/\beu\b|europ/.test(s))return 'eu';
   if(/(er|sie|das|wann|wieso|warum|weshalb|was|und|wie|wo|mehr|weiter|nochmal|genauer|bitte|noch|dann|nochmals|nochmal|also)\b/.test(s.split(' ')[0])&&previous&&details[previous]?.some(([re])=>re.test(s))&&!/\b(max|julie|trump|einstein|populismus|politik|tschechien)\b/.test(s))return previous;
   if(/trump/.test(s))return 'trump';
   if(/einstein/.test(s))return 'einstein';
   for(const [id,t] of Object.entries(topics))if(t[1].test(s))return id;
   if(/^(warum|weshalb|wieso|und|wann|was dann|was genau|was hat|was bedeutet das|wie meinst|wie kommt|wer war er|wer ist er|mehr|genauer|erzahl|weiter|noch mal|nochmal|noch einmal|wie bitte|bitte|was meinst|aber|was ist damit|was heisst das|wozu|was passiert|wie geht|was sind die|inwiefern|was fur|wie hangen|was macht|konkret)\b/.test(s))return previous||scenes[scene];
 }
 topics.vergleich=['Was unterscheidet Havel und Zeman?',/havel.*zeman/,'Zwei Präsidenten … [der Tresen dröhnt] … zwei Gefühle.',
 'Havel kam als Schriftsteller und Regimegegner 1989 ins Präsidentenamt. Zeman war schon Regierungschef gewesen, bevor er 2013 die erste direkte Präsidentenwahl gewann.',
 'Max und Jaroslav erinnern sich an Havels Tod mit Trauer, an Zemans Wahl mit Wut. Zwei Ereignisse genügen ihnen, um sich zu erinnern, wie sie damals hier sassen.',
 'Beide Male steht da «uns». Offenbar waren sie sich ausgerechnet bei diesen beiden Politikern einmal einig.', 'havel','zeman'];
 function answer(id,q,last,step){
   const t=topics[id],s=norm(q);
   if(/wo (steht|liest|finde)|welche.*(stelle|abschnitt|szene)|zeig.*text/.test(s)){
     const p=({max:0,julie:1,finger:2,eu:2,schuld:2,grenzen:2,bahn:5,fisch:5,einstein:5,koln:6,ort:0,autor:6})[id]??4;
     return {line:'Blättere zu «'+data.titles[p]+'», dem '+(p+1)+'. Abschnitt. '+(p===4?'Dort zählt Max auf, was an diesem Tisch alles passiert ist.':p===2?'Hör hin, wie schnell der Fingerlose von Köln zu Brüssel kommt.':'Da würde ich noch einmal genauer hinhören.'),step:0}
   }
   const special=details[id]?.find(([re])=>re.test(s))?.[1];
   if(id==='eu'&&/was ist (eigentlich )?(die )?(eu|europaische union)\b/.test(s))return {line:'Die Europäische Union ist ein Zusammenschluss von 27 Staaten. Sie entscheiden in vielen Fragen gemeinsam, etwa beim Handel. Tschechien ist seit 2004 dabei. Für Julie ist spannend, was das für ihren Umzug bedeutet.',step:0};
   if(id==='brexit'&&/warum|wieso/.test(s)&&/hier|text|erwahnt|max|stelle/.test(s))return {line:t[5],step:2};
   if(id==='havel'&&/wann.*prasident/.test(s))return {line:'1989 wurde Havel Präsident der Tschechoslowakei. Von 1993 bis 2003 war er Präsident der Tschechischen Republik.',step:0};
   const index=typeof special==='number'?special:id===last?3+(step+1)%3:3;
   return {line:typeof special==='string'?special:t[index],step:index-3};
 }
 const el=id=>document.getElementById(id),dlg=el('tisch'),log=el('verlauf'),chips=el('fragen'),input=el('frage');
 let scene=-1,last='',step=-1,pending=null,count=0,noise=false,fade,clip,rec,stream,memo,limit,generation=0;
 const voice=kneipenStimmen({el,ask,roomTone,active:()=>dlg.open&&!!mode&&!req,freeAudio:()=>{
   if(clip){clip.pause();clip=null}
   if(rec?.state==='recording')rec.stop();
   roomTone()
 }});
 const word=id=>id==='tajemstvi'?'tajemství':'zázrak';
 const isWord=id=>Object.hasOwn(wortlaut,id);
 function node(tag,text,cls){const b=document.createElement(tag);b.textContent=text;if(cls)b.className=cls;return b}
 function action(parent,label,fn){const b=node('button',label);b.type='button';b.onclick=fn;parent.append(b);return b}
 function scroll(){log.scrollTop=log.scrollHeight}
 function say(who,line){
   const div=node('div','',who==='Du'?'ich':who?'gast':'regie');
   if(who)div.append(node('small',who));
   if(who==='Klára'||who==='Pavel')voice.attach(div,who,line);
   div.append(node('p',line));log.append(div);scroll();return div
 }
 function options(...ids){
   chips.replaceChildren();
   for(const id of new Set(ids))action(chips,topics[id][0],()=>ask(topics[id][0],id));
 }
 function roomTone(){
   clearTimeout(fade);
   el('gerausch').textContent=noise?'Lärm aus':'Lärm an';
   el('gerausch').setAttribute('aria-pressed',String(noise));
   if(noise&&dlg.open&&!stream&&!clip&&!voice.listening()&&!document.hidden){
     bed.volume=voice.speaking()?.055:scene>4?.08:.22;
     bed.play().catch(e=>{if(dlg.open&&noise&&!clip&&!stream&&!voice.listening()&&e.name!=='AbortError'){noise=false;roomTone()}});
   }else bed.pause()
 }
 function interrupt(){
   if(!noise||clip||stream||voice.listening()||document.hidden)return;
   bed.volume=scene>4?.32:.73;
   clearTimeout(fade);fade=setTimeout(()=>{if(dlg.open)roomTone()},1750);
 }
 function clearMic(){
   clearTimeout(limit);generation++;
   if(rec?.state==='recording')rec.stop();
   if(stream)stream.getTracks().forEach(t=>t.stop());
   rec=stream=null;
 }
 function silence(){
   clearMic();
   if(clip){clip.pause();clip=null}
   if(memo){URL.revokeObjectURL(memo);memo=null}
   roomTone()
 }
 function practice(id){
   silence();el('sprechprobe')?.remove();
   const area=node('div','','probe');area.id='sprechprobe';
   const title=node('strong',word(id));title.lang='cs';
   area.append(title,node('span',id==='tajemstvi'?'Geheimnis · ta-jem-ství · das í lang ziehen':'Wunder · zá-zrak · das á lang ziehen'));
   const info=node('p','Hör zu und sprich mir nach. Deine Aufnahme bleibt nur hier im Tab.');
   const controls=node('div','');area.append(controls,info);log.append(area);
   function play(src,after){
     voice.cancel();
     if(clip)clip.pause();
     const a=new Audio(src);clip=a;roomTone();
     function done(text){if(a===clip){clip=null;info.textContent=text;roomTone()}}
     a.onended=()=>done(after);
     a.play().catch(()=>done('Ton nicht verfügbar. Versuch es noch einmal.'))
   }
   const listen=action(controls,'▶ Anhören',()=>play(wortlaut[id],'Jetzt du! Sag «'+word(id)+'» laut nach.'));
   const record=action(controls,'● Nachsprechen',async()=>{
     if(rec?.state==='recording'){rec.stop();return}
     voice.cancel();silence();own.hidden=true;record.disabled=true;
     const ticket=generation;
     info.textContent='Mikrofon kurz erlauben. Du kannst auch einfach laut mitsprechen.';
     function reset(){listen.disabled=record.disabled=false;record.textContent='● Nachsprechen';clearMic();roomTone()}
     try{
       const live=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
       if(ticket!==generation||voice.listening()){record.disabled=false;live.getTracks().forEach(t=>t.stop());return}
       voice.cancel();stream=live;roomTone();const chunks=[],r=new MediaRecorder(stream);rec=r;
       r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
       r.onstop=()=>{
         if(ticket!==generation)return;
         reset();
         if(!chunks.length){info.textContent='Nichts zu hören. Versuch es noch einmal.';return}
         memo=URL.createObjectURL(new Blob(chunks,{type:r.mimeType||chunks[0].type}));
         own.hidden=false;info.textContent='Hör dir beide Stimmen an. Wo klingt der lange Vokal?';scroll()
       };
       r.onerror=()=>{if(ticket===generation){reset();info.textContent='Sprich einfach der Aufnahme nach.'}};
       r.start();record.textContent='■ Stopp';record.disabled=false;listen.disabled=true;
       info.textContent='Ich höre … Sag «'+word(id)+'»! (4 Sekunden)';
       limit=setTimeout(()=>{if(r.state==='recording')r.stop()},4000);
     }catch{if(ticket===generation){reset();info.textContent='Ohne Mikrofon geht es auch. Hör noch einmal hin und sprich laut mit.'}}
   });
   const own=action(controls,'▶ Meine Stimme',()=>play(memo,'Und jetzt noch einmal mit der tschechischen Stimme vergleichen.'));
   own.hidden=true;
   if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){record.hidden=true;info.textContent='Hör hin und sprich laut nach. Die Aufnahmefunktion ist hier nicht verfügbar.'}
   scroll();
 }
 function finish(){
   if(!pending)return;
   const {id,who,result}=pending;pending=null;last=id;step=result.step;
   roomTone();say(who,result.line);
   if(note&&isWord(id)){practice(id);noteOptions();return}
   const t=topics[id];options(t[6],t[7]);
   const b=action(chips,'Erzähl weiter …',()=>ask('Erzähl weiter …',id));chips.prepend(b);
   if(isWord(id))practice(id)
 }
 function localAsk(q,forced){
   q=q.trim();if(!q)return;
   if(rec?.state==='recording')rec.stop();
   const s=norm(q);input.value='';say('Du',q);
   if(pending){
     if(!forced&&(!s||/^(wie bitte|bitte|was$|ha$|wie$|lauter|noch ?mal|noch einmal|wiederhol|ich hab|ich versteh|entschuldigung|kannst du (das|es)|sprich lauter|was hast du|habe nichts|nicht verstanden)\b/.test(s))){finish();return}
     finish();
   }
   if(!forced&&/^(hallo|hi|ahoj|hoi|guten abend|prost|danke|dankeschon)\b/.test(s)&&s.split(' ').length<4){
     say('Klára',s.includes('dank')?'Gern. Rück ruhig noch ein Stück näher.':'Ahoj! Hier ist noch Platz. Was hast du drüben aufgeschnappt?');options(scenes[scene],'havel','brexit');return
   }
   const id=forced||choose(q,last,scene);
   if(!id){
     const terms=s.split(' ').filter(w=>w.length>=5&&!/^(warum|wieso|welche|dieser|diese|genau|meint|bedeutet|eigentlich|steht|erzahlt|meinst|bitte|wurde|etwas|einer|einen|immer|macht|sagen|kommt|davon|worum|glaubst|dieses|vielleicht|diesen|wissen|werde|waren|diesem|nicht|haben)$/.test(w));
     const found=data.paragraphs.map((p,i)=>({i,hit:terms.filter(w=>norm(p).split(' ').includes(w))})).sort((a,b)=>b.hit.length-a.hit.length)[0];
     if(found.hit.length){
       const topic=scenes[found.i];
       say('Klára','Das habe ich bei «'+data.titles[found.i]+'» gehört. '+topics[topic][3]);
       last=topic;step=0;options(topic,topics[topic][6],topics[topic][7]);return
     }
     say('Pavel','Da muss ich passen. Welchen Satz von drüben meinst du? Ich hab vorhin etwas von '+['Max','Julie','der EU','Schweden','Havel','den Fischen','Köln'][scene]+' aufgeschnappt.');
     options(scenes[scene],'eu','brexit','zeman');return
   }
   const who=count++%2?'Pavel':'Klára',result=answer(id,q,last,step);
   pending={id,who,result};
   if(!isWord(id)&&id!==last&&(count===1||count%3===1)){
     say(who,topics[id][2]);say('',scene>4?'Der Fingerlose schnarcht mitten in den Satz hinein.':cuts[(count-1)%4]);
     interrupt();chips.replaceChildren();action(chips,'Wie bitte? Noch einmal!',()=>ask('Wie bitte? Noch einmal!'));return
   }
   finish();
 }
 let mode='',guest='',turns=[],req=null,session='',lastSpeaker='',turnNumber=0;
 const pickers=[...dlg.querySelectorAll('[data-gast]')];
 function selectGuest(name){
   guest=name;
   for(const b of pickers)b.setAttribute('aria-pressed',String(b.dataset.gast===guest));
   input.placeholder=guest?guest+', …':'Was wolltest du fragen?';
 }
 function setBusy(value){
   voice.busy(value);el('ruf').setAttribute('aria-busy',String(value));
   el('ruf').querySelector('button').disabled=value;
   for(const b of dlg.querySelectorAll('[data-wort]'))b.disabled=value;
   for(const b of pickers)b.disabled=value;
 }
 function abort(){
   req?.abort();req=null;setBusy(false);log.querySelector('.wartet')?.remove()
 }
 let note=null;
 function noteOptions(){
   chips.replaceChildren();
   if(mode==='ai'){
     for(const name of ['Klára','Pavel']){
       action(chips,name+' fragen',()=>{selectGuest(name);ask(name+', was weisst du noch über «'+note.key+'»?',null,name)})
     }
     action(chips,'Was hat das mit der Geschichte zu tun?',()=>ask('Wie liest du die Stelle mit «'+note.key+'» in dieser Geschichte?'))
   }else{
     action(chips,'Wo steht das?',()=>ask('Wo steht das?','stelle'));
     action(chips,'Noch mal erklären',()=>ask('Was bedeutet «'+note.key+'»?','notiz'));
     for(const [key] of note.nearby.slice(0,3))action(chips,'Und «'+key+'»?',()=>ask('Und «'+key+'»?','rand:'+key))
   }
 }
 function prepared(q,forced){
   if(rec?.state==='recording')rec.stop();
   input.value='';say('Du',q);
   const s=norm(q);
   const related=note.nearby.find(([key])=>forced==='rand:'+key||(!forced&&(' '+s+' ').includes(' '+norm(key)+' ')));
   const who=speaker(q);
   let line;
   if(forced==='stelle'||/wo steht|welche stelle|wo liest|im text/.test(s))line='Da, hör mal. «'+note.excerpt+'»';
   else if(related)line=related[1];
   else if(forced==='notiz'||/wie bitte|noch ?mal|wiederhol/.test(s))line=note.description;
   else{
     const id=choose(q,'',scene);
     if(id&&(!note.book||['brexit','havel','wende','zeman','eu','pop','vergleich','trump'].includes(id))&&id!==scenes[scene]){
       line=answer(id,q,last,step).line;last=id
     }else line='So genau kann ich dir das mit den vorbereiteten Antworten nicht sagen. Zu «'+note.key+'» habe ich das hier. '+note.description
   }
   say(who,line);lastSpeaker=who;noteOptions()
 }
 function openTable(next){
   const changed=note?.id!==next?.id;
   note=next;
   dlg.showModal();el('stimmzeile').hidden=false;noise=sound;
   if(changed){input.value='';setMode(mode)}
   el('anfrage').hidden=!!mode;
   const index=note?.book?0:note?.start??pos;
   if(scene!==index){if(pending&&mode==='ai')reveal();beginScene()}
   el('wo').textContent=note?(note.book?'Weihnachten in Prag':'Warten am Bahnübergang'):'Žižkov  /  '+data.titles[pos];
   el('tischTitel').textContent=note?'«'+note.key+'»':'Am Nebentisch';
   el('einstieg').textContent=note?'Du zeigst auf «'+note.key+'». Klára rückt näher, Pavel stellt sein Glas ab. Was möchtest du von den beiden wissen?':'Klára kommt gerade aus dem Programmkino. Pavel hat in der Tramwerkstatt Feierabend gemacht. Beide haben Max zugehört. Einig sind sie sich selten.';
   roomTone();scroll()
 }
 function setMode(next){
   voice.cancel();abort();mode=next;turns=[];turnNumber=0;lastSpeaker='';last='';pending=null;count=0;step=-1;
   session=mode==='ai'?crypto.randomUUID():'';
   el('anfrage').hidden=!!mode;el('besetzung').hidden=!mode;
   el('kiWahl').textContent=mode==='ai'?'KI an':'KI aus';
   for(const b of pickers)b.hidden=mode!=='ai';
   el('besetzung').querySelector('span').textContent=mode==='ai'?'Frag':'Vorbereitete Antworten';
   selectGuest('');log.replaceChildren();chips.replaceChildren();
   if(mode)beginScene()
 }
 function beginScene(){
   scene=note?.book?0:note?.start??pos;step=-1;count=0;pending=null;last='';
   if(note){
     if(mode){
       say('',note.description);
       if(mode==='ai')say('','Frag selbst oder lass dir von einem der beiden mehr dazu erzählen.');
       noteOptions()
     }
     return
   }
   el('wo').textContent='Žižkov  /  '+data.titles[scene];
   if(!mode)return;
   if(log.childElementCount)say('',data.titles[scene]);
   say('',welcome[scene]);
   options(scenes[scene],'brexit','havel','zeman',scene===2?'schuld':'eu')
 }
 for(const b of pickers)b.onclick=()=>selectGuest(b.dataset.gast);
 el('kiAn').onclick=()=>setMode('ai');
 el('kiLokal').onclick=()=>setMode('local');
 el('kiWahl').onclick=()=>{silence();setMode('')};
 function reveal(){
   const p=pending;pending=null;roomTone();
   say(p.who,p.line);
   lastSpeaker=p.who;
   turns.push({who:'Du',line:p.question},{who:p.who,line:p.line});
   turns=turns.slice(-10);
   chips.replaceChildren();
   const other=p.who==='Pavel'?'Klára':'Pavel';
   action(chips,'Und du, '+other+'?',()=>ask('Und du, '+other+'?'));
   action(chips,'Wie meinst du das?',()=>ask('Wie meinst du das?',null,p.who));
   action(chips,'Wo steht das?',()=>ask('Wo im Text liest du das heraus?',null,p.who));
   if(p.word)practice(p.word)
 }
 function speaker(q){
   const s=norm(q),k=/\bklara\b/.test(s),p=/\bpavel\b/.test(s);
   if(/^klara\b/.test(s)||/^und du klara/.test(s))return 'Klára';
   if(/^pavel\b/.test(s)||/^und du pavel/.test(s))return 'Pavel';
   if(guest)return guest;
   if(/^(und du|was sagst du dazu|siehst du das auch|wurdest du .*widersprechen)/.test(s)&&lastSpeaker)return lastSpeaker==='Klára'?'Pavel':'Klára';
   if(/^(wieso|warum|wie meinst|wo steht|was meinst|erzahl|weshalb|und warum|was genau)/.test(s)&&lastSpeaker)return lastSpeaker;
   if(k!==p)return k?'Klára':'Pavel';
   return lastSpeaker==='Klára'?'Pavel':'Klára'
 }
 async function ask(q,forced,override){
   q=q.trim();if(!q||req||!mode)return;
   voice.cancel();
   if(mode==='local'){if(note&&!isWord(forced)&&!pending)prepared(q,forced);else localAsk(q,forced);return}
   if(rec?.state==='recording')rec.stop();
   const s=norm(q);input.value='';
   if(pending){
     if(!forced&&(!s||/^(wie bitte|bitte|was$|ha$|wie$|lauter|noch ?mal|noch einmal|wiederhol|ich hab|ich versteh|entschuldigung|kannst du (das|es) (wiederholen|noch)|sprich lauter|was hast du|nicht verstanden)\b/.test(s))){
       say('Du',q);reveal();return
     }
     reveal()
   }
   const who=override||speaker(q),bubble=say('Du',q);
   const waiting=node('div',who+(who==='Klára'?' stellt ihr Glas ab …':' lehnt sich vor …'),'wartet');
   log.append(waiting);scroll();
   const controller=new AbortController();req=controller;setBusy(true);
   const patience=setTimeout(()=>{waiting.textContent=who+' sucht noch nach Worten …';scroll()},8500);
   const timer=setTimeout(()=>controller.abort(),42000);
   try{
     const response=await fetch('https://prag-nebentisch-cba2.patrick-fischer.workers.dev/gespraech',{
       method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,
       headers:{'Content-Type':'application/json'},
       body:JSON.stringify({session,guest:who,scene,history:turns,question:q,note:note?.id})
     });
     if(!response.ok)throw Error(String(response.status));
     const {line}=await response.json();
     if(req!==controller)return;
     if(typeof line!=='string'||!line.trim())throw Error();
     waiting.remove();turnNumber++;
     const wordId=isWord(forced)?forced:/\btajemstvi\b/.test(s)?'tajemstvi':/\bzazrak\b/.test(s)?'zazrak':null;
     pending={who,line,question:q,word:wordId};
     if(!wordId&&(turnNumber===1||turnNumber%4===0)&&line.length>55){
       say(who,line.split(/\s+/).slice(0,5).join(' ')+' …');
       say('',scene>4?'Der Fingerlose schnarcht mitten in den Satz hinein.':cuts[Math.floor(turnNumber/4)%cuts.length]);
       interrupt();chips.replaceChildren();action(chips,'Wie bitte? Noch einmal!',()=>ask('Wie bitte? Noch einmal!'))
     }else reveal();
   }catch(e){
     if(req!==controller)return;
     waiting.remove();bubble.remove();mode='local';selectGuest('');
     el('kiWahl').textContent='KI aus';for(const b of pickers)b.hidden=true;
     el('besetzung').querySelector('span').textContent='Vorbereitete Antworten';
     log.append(node('p',(e.message==='429'?'Gerade fragen zu viele Gäste.':'KI gerade nicht erreichbar oder Gratis-Kontingent erschöpft.')+' Weiter mit vorbereiteten Antworten. Über «KI aus» kannst du es erneut versuchen.','tipp'));
     if(note&&!isWord(forced))prepared(q,forced);else localAsk(q,forced);
     const retry=action(chips,'Nochmals mit KI fragen',()=>{
       if(req)return;
       mode='ai';pending=null;last='';count=0;step=-1;
       for(const b of pickers)b.hidden=false;
       el('kiWahl').textContent='KI an';el('besetzung').querySelector('span').textContent='Frag';
       ask(q,forced,who)
     });
     chips.prepend(retry)
   }finally{
     clearTimeout(timer);clearTimeout(patience);
     if(req===controller){req=null;setBusy(false);scroll()}
   }
 }
 el('einmischen').onclick=()=>openTable(null);
 el('ruf').onsubmit=e=>{e.preventDefault();ask(input.value)};
 document.addEventListener('visibilitychange',()=>{if(dlg.open)roomTone()});
 el('heim').onclick=()=>dlg.close();
 el('gerausch').onclick=()=>{noise=!noise;roomTone();if(noise&&pending)interrupt()};
 for(const b of dlg.querySelectorAll('[data-wort]'))b.onclick=()=>{
   const id=b.dataset.wort;ask(topics[id][0],id);
 };
 el('belege').onclick=()=>{voice.cancel();el('beleg').showModal()};el('belegZu').onclick=()=>el('beleg').close();
 for(const a of el('beleg').querySelectorAll('a')){a.target='_blank';a.rel='noopener noreferrer'}
 dlg.addEventListener('close',()=>{voice.close();abort();silence();el('sprechprobe')?.remove();input.value='';ambient()});
 window.addEventListener('hashchange',()=>{if(dlg.open){voice.close();el('beleg').close();dlg.close()}});
 window.addEventListener('pagehide',()=>{voice.close();if(dlg.open)dlg.close();clearMic()});
 return {choose,answer,topics,fromNote:openTable};
})();
