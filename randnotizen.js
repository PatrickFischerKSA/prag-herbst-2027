'use strict';
// Notes are keyed by the start of the scene. Leave the book data and paragraph indices intact.
const pragerRandnotizen=(()=>{
 const notes={
  "5": {
    "Prager Hauptbahnhof": "Praha hlavní nádraží. Auf den Fahrplänen schrumpft dieser riesige Bahnhof zu «Praha hl. n.».",
    "Heiligabend": "Štědrý večer heisst der Abend auf Tschechisch. Wörtlich ist es der «grosszügige Abend». Schon am 24. Dezember gibt es die Geschenke.",
    "Berlin": "Zwischen Prag und Berlin pendelt auch Rudiš. Er schreibt in zwei Sprachen. «Winterbergs letzte Reise», eine lange Bahnfahrt durch die Geschichte Mitteleuropas, schrieb er auf Deutsch.",
    "Wien": "Bis 1918 gehörten Prag und Wien zur selben Monarchie. Wer heute hier am Bahnsteig steht, sieht auf den Zugschildern noch die alten Verbindungen der Habsburgerzeit."
  },
  "7": {
    "Kofola": "Tschechoslowakische Cola mit einer Kräuternote, seit 1960. In vielen Kneipen kommt sie wie das Bier frisch vom Fass. Der Vater trägt also zwei typische Getränke auf einmal.",
    "Böhmischen Paradies": "Český ráj ist eine Landschaft nordöstlich von Prag. Zwischen Sandsteintürmen und Burgruinen liegt Turnov, die Heimatstadt von Jaroslav Rudiš.",
    "Linie Zweiundzwanzig": "Die Tram 22 nimmt auf der Kleinseite die engen Kurven hinauf zur Burg. Für den Erzähler beginnt das Heimkommen mit einer ganz gewöhnlichen Fahrkarte.",
    "Moldau": "Auf den Prager Stadtplänen steht Vltava. Wer den Fluss schon einmal im Konzert gehört hat, kennt vielleicht Bedřich Smetanas Musik, in der er aus zwei Quellen entsteht.",
    "Prager Burg": "Pražský hrad. Hinter den langen Fassaden liegen Höfe, Kirchen und Paläste. Hier regierten böhmische Könige, heute ist hier der Sitz des Staatspräsidenten.",
    "Schwarzen Ochsen": "U Černého vola gibt es wirklich. Die kleine Bierstube liegt am Loretoplatz oberhalb der Burg.",
    "Schließfach": "Der Koffer bleibt erst einmal am Bahnhof. So leicht kann ein Reisender in dieser Geschichte sein Gepäck loswerden. Mit den Erinnerungen klappt das weniger gut.",
    "Fundbüro": "Ztráty a nálezy steht in Tschechien an der Tür des Fundbüros. Wörtlich «Verluste und Funde». Schon die beiden Wörter zusammen erzählen fast die ganze Geschichte."
  },
  "9": {
    "Trabis": "Eigentlich der Spitzname für den Trabant, einen Kleinwagen aus der DDR. Hier nennt der Erzähler erst die Menschen so. Einen Satzteil später stehen da ihre Autos.",
    "Prager Botschaft": "Die Botschaft der Bundesrepublik im Palais Lobkowicz. Tausende Menschen aus der DDR warteten hier auf die Ausreise. Am 30. September 1989 verkündete Hans-Dietrich Genscher vom Balkon die erlösende Nachricht.",
    "Wartburgs": "Wartburg kam aus Eisenach in der DDR, Lada aus der Sowjetunion, Škoda aus der Tschechoslowakei. Drei Herkunftsländer, und an allen Autos dasselbe DDR-Schild.",
    "DDR-Kennzeichen": "DDR steht für Deutsche Demokratische Republik. Die Grenze nach Westdeutschland war noch geschlossen. Viele gelangten über die Tschechoslowakei in den Westen.",
    "kommunistischen Partei der Tschechoslowakei": "Die KSČ beherrschte den gemeinsamen Staat der Tschechen und Slowaken seit 1948. Ausgerechnet beim Besuch ihres Museums setzen sich Hana und der Erzähler ab. Ihre kleine «Flucht» fällt in den Herbst der grossen.",
    "Hradschin": "Hradčany heisst das Viertel um die Prager Burg. Wenn unten in der Stadt die Lichter angehen, zeichnet sich oben die ganze Silhouette ab.",
    "Golem": "Der Prager Sage nach formte Rabbi Löw einen Riesen aus Lehm und erweckte ihn zum Leben, um die jüdische Gemeinde zu schützen. Dass er heute in einer Kneipe wacht, ist eine ganz eigene Version.",
    "September 1989": "In Prag regiert noch die Kommunistische Partei. Zwei Monate später schlägt die Polizei auf der Národní eine Demonstration nieder. Damit beginnt die Samtene Revolution, die das Regime in wenigen Wochen zu Fall bringt.",
    "Ostdeutschen": "Menschen aus der DDR konnten damals kaum frei in den Westen reisen. Ein Ausflug nach Prag war dagegen möglich. So konnte ein scheinbar gewöhnlicher Urlaub zur Flucht werden.",
    "Škodas": "Škoda ist eine tschechische Automarke. Das kleine Häkchen auf dem Š macht daraus ein «Sch». Und «škoda!» kann auf Tschechisch auch «schade!» heissen."
  },
  "10": {
    "1989": "Am 30. September verkündete der westdeutsche Aussenminister Genscher in Prag, dass die DDR-Flüchtlinge ausreisen durften. Der Jubel im Botschaftsgarten verschluckte das Ende seines Satzes.",
    "Herren von Smiřic": "Die Smiřický waren eine mächtige böhmische Adelsfamilie mit Besitzungen rund um Jičín. Ihr Wappen bringt dem Erzähler ein Stück seiner Heimat an den Kneipentisch.",
    "Karpfen in der Badewanne": "Vor Weihnachten werden in Tschechien lebende Karpfen aus grossen Bottichen verkauft. Manche Familien lassen ihren Fisch bis zum Festessen in der Badewanne schwimmen.",
    "Kartoffelsalat": "Bramborový salát gehört zum panierten Weihnachtskarpfen. Erbsen hinein? Äpfel? Darüber kann man in einer tschechischen Familie einen ganzen Abend reden.",
    "Plätzchen": "Vánoční cukroví heisst das Weihnachtsgebäck. Auf einem Teller liegen oft viele Sorten nebeneinander, etwa Vanillekipferl und mit Konfitüre gefülltes Linzergebäck.",
    "Botschaft der Bundesrepublik": "Von der Kneipe auf dem Hradschin geht es tatsächlich bergab zur westdeutschen Botschaft auf der Kleinseite. Im Herbst 1989 fuhren Sonderzüge mit den Geflüchteten über DDR-Gebiet in die Bundesrepublik.",
    "Blindenanstalt": "Beim Schwarzen Ochsen wird auch für die Nachbarschaft gezapft. Die Kneipe unterstützt eine Schule für blinde und sehbehinderte Menschen auf dem Hradschin.",
    "Pirna": "Pirna liegt in Sachsen an der Elbe, unweit der tschechischen Grenze. Von dort waren es nur wenige Zugstunden nach Prag, doch 1989 konnte die Fahrt das ganze Leben verändern.",
    "Borna": "Auch Borna liegt in Sachsen, südlich von Leipzig. Die Ortsnamen verschwimmen in der Erinnerung, der letzte Kneipenbesuch der drei Männer bleibt."
  },
  "11": {
    "Schwarzen Ochsen": "U Černého vola gibt es wirklich. Die kleine Bierstube liegt am Loretoplatz oberhalb der Burg.",
    "Karpfen in der Badewanne": "Vor Weihnachten werden in Tschechien lebende Karpfen aus grossen Bottichen verkauft. Manche Familien lassen ihren Fisch bis zum Festessen in der Badewanne schwimmen.",
    "Sparta Prag": "Sparta spielt auf der Letná, der grosse Rivale Slavia in Vršovice. Auf beide im selben Atemzug anzustossen, ist fast schon ein kleines Weihnachtswunder.",
    "Slavia Prag": "Die rot-weissen Trikots mit dem roten Stern gehören zu Slavia. Wenn Slavia gegen Sparta spielt, ist Prager Derby.",
    "Bohemians Prag": "Die Grün-Weissen aus Vršovice tragen ein Känguru im Wappen. Es erinnert an eine Australienreise der Mannschaft im Jahr 1927.",
    "Zoorunde": "Der Wirt macht aus den Tiernamen der Prager Wirtshäuser einen Stadtplan. Für seine Zoorunde braucht man keinen Zoo.",
    "Goldenen Tiger": "Im U Zlatého tygra sass der Schriftsteller Bohumil Hrabal oft am Stammtisch. 1994 stiessen hier zwei Präsidenten mit ihm an, Václav Havel und Bill Clinton.",
    "Kafka": "Franz Kafka (1883–1924) war ein deutschsprachiger Schriftsteller aus einer jüdischen Prager Familie. Tagsüber arbeitete er für eine Unfallversicherung. Nachts schrieb er Geschichten, in denen das Vertrauteste plötzlich unheimlich wird.",
    "Rum": "Wer in einer tschechischen Kneipe «rum» bestellt, kann auch Tuzemák bekommen. Die heimische Spirituose erhält ihren Rumgeschmack durch Aromatisierung."
  },
  "14": {
    "September 1989": "Der Erzähler war damals siebzehn, die Berliner Mauer stand noch. Dass der Wirt sich gleich um ein ganzes Jahrhundert vertut, macht die Kneipe fast zeitlos.",
    "Die Verwandlung": "Kafkas Erzählung erschien 1915. Was Gregor Samsa geworden ist, lässt Kafka offen. Er nennt es ein «ungeheures Ungeziefer». Dass ein Kneipenbummel schuld sei, hat der Wirt selbst dazuerfunden.",
    "Wasserleiche": "Das ist der schwarze Humor des Wirts. Wer hier eine «Wasserleiche» bestellt, bekommt eine eingelegte Wurst. Wie er sie gleich danach nennt, ist fast wörtlich aus dem Tschechischen übersetzt.",
    "Schaum": "Wer in einer tschechischen Bierstube ein «mlíko» bestellt, bekommt ein Glas voll feinporigem Bierschaum. Mlíko heisst eigentlich Milch.",
    "Frohe Weihnachten": "Veselé Vánoce! So wünscht man sich in Tschechien frohe Weihnachten.",
    "Gregor Samsa": "Gregor ist Handelsreisender. Kaum ist er als «Ungeziefer» aufgewacht, sorgt er sich schon um seinen Zug. Selbst mitten in dieser Verwandlung läuft der Fahrplan weiter.",
    "Tiger": "Bohumil Hrabal hörte hier im U Zlatého tygra den Gästen zu. In seinen Büchern darf eine Kneipengeschichte so lange weiterwuchern, bis man kaum noch weiss, wo die Wirklichkeit aufhört.",
    "Ertrunkenen": "Ein Utopenec, wörtlich «Ertrunkener», ist eine in Essig mit Zwiebeln eingelegte Wurst. In tschechischen Kneipen steht oft ein ganzes Glas davon auf der Theke."
  },
  "15": {
    "Prager Burg": "Pražský hrad. Hinter den langen Fassaden liegen Höfe, Kirchen und Paläste. Hier regierten böhmische Könige, heute ist hier der Sitz des Staatspräsidenten.",
    "Kathedrale": "Der Veitsdom erhebt sich mitten aus der Burg. Einer seiner drei Namenspatrone ist der heilige Adalbert, den die Besucherin gleich zu erkennen glaubt.",
    "Adalbert von Prag": "Auf Tschechisch heisst er Vojtěch, auf Polnisch Wojciech. Der Prager Bischof starb 997 auf einer Missionsreise. Er wird in Tschechien und in Polen verehrt.",
    "Prußen": "Ein baltisches Volk an der Ostsee. Von den Prußen hat das spätere Preussen seinen Namen.",
    "Nerudova ulice": "Benannt nach Jan Neruda (1834–1891), einem Prager Journalisten und Dichter. Er wuchs hier im Haus «Zu den zwei Sonnen» auf. In seinen «Kleinseitner Geschichten» spielen die Leute aus diesen Gassen die Hauptrollen.",
    "Kleinseite": "Malá Strana, die «kleine Seite», liegt zwischen Burg und Moldau. Über die Karlsbrücke geht es von hier auf die andere Flussseite in die Altstadt.",
    "Katzenköpfe": "Kočičí hlavy sagen die Prager zu den rundlichen Pflastersteinen. Bei Regen spürt man unter den Schuhen, wie gut der Name passt.",
    "Smiřický-Palais": "Am Kleinseitner Ring steht das Palais der Familie, deren Wappen eben noch in der Kneipe hing. Im Mai 1618 berieten hier die Gegner der Habsburger vor dem Prager Fenstersturz.",
    "Nationaltheater": "Národní divadlo. Für eine grosse Bühne in tschechischer Sprache sammelten Menschen im ganzen Land Geld. Über der Bühne steht «Národ sobě» – «Die Nation sich selbst».",
    "Karlsplatz": "Karlovo náměstí war einst ein riesiger Viehmarkt. Heute führen die Tramgleise mitten durch die Prager Neustadt am Park vorbei.",
    "Výtoň": "Hier legten früher die Flösser auf der Moldau an. Heute erkennt man das Ufer unterhalb des Vyšehrad an der eisernen Eisenbahnbrücke.",
    "Eisenbahnbrücke": "Zwischen Výtoň und Smíchov laufen schmale Fusswege direkt neben den Gleisen. Wenn ein Zug kommt, hört man ihn hier auch mit den Füssen.",
    "Moldau": "Auf den Prager Stadtplänen steht Vltava. Wer den Fluss schon einmal im Konzert gehört hat, kennt vielleicht Bedřich Smetanas Musik, in der er aus zwei Quellen entsteht."
  },
  "17": {
    "Moldau": "Auf den Prager Stadtplänen steht Vltava. Wer den Fluss schon einmal im Konzert gehört hat, kennt vielleicht Bedřich Smetanas Musik, in der er aus zwei Quellen entsteht."
  },
  "18": {
    "Kavka": "Kavka heisst auf Tschechisch Dohle. Vor dem k klingt das v wie ein f. Wer den Namen nur hört, kann Kavka und Kafka kaum auseinanderhalten.",
    "Liberec": "Auf Deutsch hiess die Stadt Reichenberg. Sie liegt im Norden Böhmens am Fuss des Jeschken, nahe der deutschen und der polnischen Grenze.",
    "Kafková": "Die Endung -ová bildet im Tschechischen häufig die weibliche Form eines Familiennamens. Aus Kafka wird Kafková, aus Kavka würde Kavková.",
    "Briefstadt": "Von Franz Kafka sind weit über tausend Briefe und Karten überliefert. Der Briefsortierer trägt also ausgerechnet den Namen eines der grossen Briefschreiber Prags.",
    "Kafka": "Franz Kafka schrieb «Die Verwandlung» und «Der Prozess». Dort wird ein Mann verhaftet, ohne zu erfahren, weshalb. Hier genügt dem Briefsortierer schon sein Name, um sich dauernd rechtfertigen zu müssen.",
    "Post": "Der leuchtende Kavka sortiert Briefe. Der Schriftsteller Franz Kafka schrieb unzählige und arbeitete im Büro einer Versicherung. Die beiden haben also durchaus etwas gemeinsam."
  },
  "19": {
    "Eisenbahnbrücke": "Zwischen Výtoň und Smíchov laufen schmale Fusswege direkt neben den Gleisen. Wenn ein Zug kommt, hört man ihn hier auch mit den Füssen.",
    "Liebesbriefe": "Milena Jesenská war eine Prager Journalistin. Sie übersetzte Kafkas «Der Heizer» ins Tschechische. Aus dem Kontakt wegen der Übersetzung wurde ein Briefwechsel, aus dem Briefwechsel eine Liebe.",
    "Kierling": "In einem Sanatorium in Kierling bei Wien starb Franz Kafka am 3. Juni 1924. Beerdigt wurde er in Prag.",
    "Hašek": "Jaroslav Hašek (1883–1923) war ein tschechischer Satiriker. Sein Soldat Josef Švejk nimmt im Ersten Weltkrieg jeden Befehl so wörtlich, dass die ganze Militärmaschine ins Stolpern kommt.",
    "Lipnice": "In Lipnice nad Sázavou schrieb Hašek an seinem Schwejk. Als er hier 1923 starb, war der Roman noch nicht fertig.",
    "Hrabal": "Bohumil Hrabal (1914–1997) war ein tschechischer Schriftsteller. Er arbeitete bei der Bahn, im Stahlwerk und an einer Altpapierpresse. Aus seinen Bahnerlebnissen entstand die Vorlage für den Film «Liebe nach Fahrplan».",
    "Karlsbrücke": "Seit dem 14. Jahrhundert verbindet die steinerne Brücke Altstadt und Kleinseite. Die meisten Heiligenfiguren kamen erst Jahrhunderte später dazu.",
    "Kafka": "Franz Kafka (1883–1924) schrieb auf Deutsch in einer mehrheitlich tschechischsprachigen Stadt. Gerade haben wir einen Briefsortierer namens Kavka kennengelernt. Jetzt reden die beiden über dessen berühmten Namensvetter.",
    "Krankenhaus": "Hrabal starb 1997 nach einem Sturz aus einem Prager Spitalfenster. Laut der damaligen Erklärung wollte er Tauben füttern. Ob es ein Unfall war, ist ungeklärt. Der Erzähler legt sich hier stärker fest.",
    "Tauben": "Die Tauben kommen gleich nach der Geschichte von Hrabals Tod am Spitalfenster. Man kann sie auf dieser Brücke deshalb auch als kleinen Gruss an ihn lesen.",
    "Dichter": "Mit «Dichter» meint Rudiš hier auch Menschen, die Romane und Erzählungen schrieben. Auf der Brücke teilen sich die drei berühmten Prager plötzlich denselben Luftraum."
  },
  "20": {
    "Ausgeschossenen Auge": "U Vystřelenýho oka, eine Kneipe in Žižkov unterhalb des Vítkov. Hier sitzen auch Max und der Fingerlose in Rudiš’ «Warten am Bahnübergang».",
    "Ertrunkene": "Auf Tschechisch kann ein utopenec ein Ertrunkener sein oder die eingelegte Wurst zum Bier. Bei diesem Spitznamen sitzt beides mit am Tisch."
  },
  "21": {
    "Böhmischen Paradies": "Český ráj ist eine Landschaft nordöstlich von Prag. Zwischen Sandsteintürmen und Burgruinen liegt Turnov, die Heimatstadt von Jaroslav Rudiš.",
    "Eisenbahnbrücke": "Zwischen Výtoň und Smíchov laufen schmale Fusswege direkt neben den Gleisen. Wenn ein Zug kommt, hört man ihn hier auch mit den Füssen.",
    "Ausgeschossenen Auge": "U Vystřelenýho oka, eine Kneipe in Žižkov unterhalb des Vítkov. Hier sitzen auch Max und der Fingerlose in Rudiš’ «Warten am Bahnübergang».",
    "Ertrunkene": "Auf Tschechisch kann ein utopenec ein Ertrunkener sein oder die eingelegte Wurst zum Bier. Bei diesem Spitznamen sitzt beides mit am Tisch.",
    "Smíchov": "Ein ehemaliges Industrieviertel am linken Moldauufer. Seine Brauerei hat den Namen Staropramen weit über Prag hinaus bekannt gemacht.",
    "Riesengebirge": "Krkonoše heisst das Gebirge an der tschechisch-polnischen Grenze. Dort entspringt die Elbe, in die später die Moldau fliesst.",
    "Altvatergebirge": "Hrubý Jeseník, ein Gebirge im Nordosten Tschechiens. Sein höchster Gipfel heisst Praděd, auf Deutsch Altvater.",
    "Mělník": "Unter dem Schloss von Mělník fliessen Moldau und Elbe zusammen. Obwohl die Moldau bis hierher den längeren Weg hat, heisst der Fluss danach Elbe.",
    "Ústí nad Labem": "Die Elbe heisst auf Tschechisch Labe. In Ortsnamen wie Ústí nad Labem verrät «nad Labem», an welchem Fluss die Stadt liegt."
  },
  "23": {
    "Smíchov": "Ein ehemaliges Industrieviertel am linken Moldauufer. Seine Brauerei hat den Namen Staropramen weit über Prag hinaus bekannt gemacht.",
    "Anděl": "Anděl heisst Engel. Ausgerechnet hier, an einem der geschäftigsten Tramknoten von Smíchov, treffen die beiden auf Männer mit Messern und Beilen.",
    "Weihnachtskarpfen": "Vánoční kapr. Kurz vor Heiligabend stehen in den Strassen Bottiche voller Karpfen. Die Verkäufer wiegen den Fisch und nehmen ihn auf Wunsch gleich am Stand aus.",
    "Grog": "Ein heisses Getränk aus Rum, Wasser und Zucker, oft mit Zitrone. Die beiden Fischverkäufer stehen schon lange in der Kälte.",
    "Brauerei": "Die Smíchover Brauerei wurde 1869 gegründet. Ihr Bier heisst Staropramen, wörtlich «alte Quelle».",
    "toten Dichter": "Eben noch waren die Dichter als Vögel unterwegs. Der Briefsortierer erkennt sie offenbar auch an der Fischtheke wieder. Die alte Frage aus Kafkas «Verwandlung» kommt zurück. Wer steckt in einem Tier?"
  },
  "25": {
    "Weihnachtskarpfen": "Vánoční kapr. Kurz vor Heiligabend stehen in den Strassen Bottiche voller Karpfen. Die Verkäufer wiegen den Fisch und nehmen ihn auf Wunsch gleich am Stand aus.",
    "Schlachtfest": "Eine zabijačka ist in Böhmen traditionell ein winterliches Schweineschlachten, zu dem Familie und Nachbarn zusammenkommen. Hier genügt dem Erzähler ein Blick auf die Karpfen.",
    "Kafka": "Hier meint er den Schriftsteller Franz Kafka, der Gregor Samsa als Ungeziefer aufwachen lässt. Jetzt darf der Briefsortierer entscheiden, in welches Tier sich der Autor selbst verwandelt.",
    "Hašek": "Jaroslav Hašek, der Erfinder des Soldaten Schwejk, war berühmt für seine Wirtshausgeschichten und Trinkrunden. In einer Prager Kneipe machte er sogar Wahlkampf für die «Partei des gemässigten Fortschritts in den Schranken der Gesetze».",
    "Taube": "Der Schriftsteller, der am stärksten mit Tauben in Verbindung gebracht wird, ist eigentlich Bohumil Hrabal. Der Briefsortierer verteilt die Rollen am Prager Himmel neu.",
    "Musiker": "Rudiš singt selbst in der Kafka Band. Wenn er ausgerechnet nach dem Schicksal der Musiker fragt, steht für ihn also auch persönlich etwas auf dem Spiel.",
    "Karpfen": "Kapr heisst der Karpfen auf Tschechisch. Viele Weihnachtskarpfen kommen aus den Teichen Südböhmens, etwa aus der Gegend um Třeboň."
  },
  "27": {
    "Karlsbrücke": "Seit dem 14. Jahrhundert verbindet die steinerne Brücke Altstadt und Kleinseite. Die meisten Heiligenfiguren kamen erst Jahrhunderte später dazu.",
    "Heiligen": "Die dunklen Figuren auf der Karlsbrücke sind meist aus Sandstein. Viele Originale wurden zum Schutz vor Wind und Wetter durch Kopien ersetzt."
  },
  "28": {
    "Hradschin": "Hradčany heisst das Viertel um die Prager Burg. Wenn unten in der Stadt die Lichter angehen, zeichnet sich oben die ganze Silhouette ab.",
    "Karlsbrücke": "Seit dem 14. Jahrhundert verbindet die steinerne Brücke Altstadt und Kleinseite. Die meisten Heiligenfiguren kamen erst Jahrhunderte später dazu.",
    "Nepomuk": "Johannes von Nepomuk wurde 1393 von der Brücke in die Moldau gestürzt. Fünf Sterne sollen dort aufgeleuchtet haben. An diesen Sternen erkennt man ihn auf der Brücke.",
    "Žižkov": "Ein früheres Arbeiterviertel östlich des Zentrums, voller steiler Strassen und Kneipen. Sein Name erinnert an den Hussitenführer Jan Žižka.",
    "Jüdischen Friedhof": "Kafka liegt auf dem Neuen Jüdischen Friedhof in Strašnice, weit weg vom berühmten Alten Jüdischen Friedhof in der Innenstadt.",
    "Vltava": "Beide Flussnamen sind uralt. Man kann sie nicht einfach Wort für Wort übersetzen. Für den Erzähler ist schon der Wechsel zwischen Deutsch und Tschechisch ein kleines Flussrätsel.",
    "freigelassen": "Manche Familien möchten dem Weihnachtskarpfen das Leben schenken. Nach Transport und Temperaturwechsel überleben viele Fische das Aussetzen im kalten Fluss aber nicht.",
    "Kavka-Kafka": "Kavka bedeutet «Dohle». Im Tschechischen klingt das v vor dem k wie ein f. Erst auf dem Papier lassen sich der Briefsortierer und der Schriftsteller auseinanderhalten.",
    "echten Kafka": "Franz Kafka starb 1924. Gegenüber seinem Grab erinnert eine Tafel an seinen Freund Max Brod. Der bewahrte Kafkas unveröffentlichte Romane auf, obwohl Kafka ihn gebeten hatte, Manuskripte zu vernichten."
  },
  "29": {
    "Lazarská": "An der Haltestelle Lazarská treffen sich nachts alle Prager Nachttramlinien. Wer hier lange genug wartet, kann beinahe jedem begegnen.",
    "Spálená": "Der Strassenname bedeutet «die Abgebrannte». Im Prager Strassennetz sind alte Geschichten manchmal nur ein einziges Wort lang.",
    "Anker": "Die Kneipe heisst wie ein Teil eines Schiffs. Vor ihrer Tür laufen die Trams aus allen Richtungen ein. Wer umsteigen muss, kann hier für eine Weile vor Anker gehen."
  },
  "30": {
    "Jaromír": "Die Zeichnungen zu diesem Buch stammen von Jaromír 99. Mit ihm macht Rudiš auch Musik. Ob der Freund in der Kneipe genau dieser Jaromír ist, bleibt offen.",
    "Straßenbahnen": "Wenn die Metro Pause macht, fahren die Nachttrams weiter. An der Lazarská kann man von einer in jede andere Nachtlinie umsteigen.",
    "Titanic": "Der Luxusliner sank 1912 nach dem Zusammenstoss mit einem Eisberg. In dieser Kneipe mitten im Binnenland taucht nun eine ganze versunkene Welt auf."
  },
  "31": {
    "Riesengebirge": "Krkonoše heisst das Gebirge an der tschechisch-polnischen Grenze. Dort entspringt die Elbe, in die später die Moldau fliesst.",
    "Altvatergebirge": "Hrubý Jeseník, ein Gebirge im Nordosten Tschechiens. Sein höchster Gipfel heisst Praděd, auf Deutsch Altvater.",
    "Schlüssel": "Prag kennt den Klang vieler Schlüssel. Im November 1989 liessen Demonstrierende ihre Schlüsselbunde klingeln. Für die kommunistische Führung hatte das letzte Stündchen geschlagen.",
    "König von Prag": "Böhmen hatte Könige, Prag war ihre Residenz. Dieser König hat seinen Hofstaat an der Theke. Was ihn zum Herrscher macht, erzählt der Wirt.",
    "keinen Karpfen": "Über den Schriftsteller Kafka erzählt sein Freund Max Brod eine passende Geschichte. Im Berliner Aquarium soll Kafka den Fischen gesagt haben, er könne sie nun in Ruhe ansehen, weil er sie nicht mehr esse."
  },
  "32": {
    "Christkind": "Ježíšek, der kleine Jesus, bringt in Tschechien die Geschenke. Oft hört man nur ein Glöckchen. Ist die Tür zum Weihnachtszimmer offen, ist er schon weg."
  },
  "33": {
    "Jára": "So ruft man in Tschechien einen Jaroslav, wenn man ihn gut kennt. Auf dem Buchdeckel steht die lange Form.",
    "Schlösser": "Ein Schloss kann man bewohnen oder mit dem Schlüssel öffnen. Der Witz funktioniert auch auf Tschechisch. Beides heisst zámek.",
    "Kavka": "Das tschechische Wort für Dohle. Weil das v vor dem k wie ein f klingt, hört jeder «Kafka», wenn sich der Briefsortierer vorstellt.",
    "Schloss": "«Das Schloss» ist auch ein unvollendeter Roman von Franz Kafka. Ein Landvermesser namens K. versucht vergeblich, zur Schlossverwaltung vorzudringen. Wie praktisch wäre da dieser Prager Schlüsselkönig."
  },
  "35": {
    "Böhmischen Paradies": "Český ráj ist eine Landschaft nordöstlich von Prag. Zwischen Sandsteintürmen und Burgruinen liegt Turnov, die Heimatstadt von Jaroslav Rudiš.",
    "Kartoffelsalat": "Bramborový salát gehört zum panierten Weihnachtskarpfen. Erbsen hinein? Äpfel? Darüber kann man in einer tschechischen Familie einen ganzen Abend reden.",
    "Národní": "Hier auf der Nationalstrasse ging die Polizei am 17. November 1989 gewaltsam gegen Demonstrierende vor. Zwei Monate nach dem Ausflug mit Hana begann die Samtene Revolution.",
    "Karpfenschnitzel": "Kapr wird in Stücke geschnitten, paniert und goldbraun ausgebacken. Auf dem Weihnachtsteller sieht das fast aus wie ein Wiener Schnitzel. Bis man auf eine Gräte stösst."
  },
  "36": {
    "Nationaltheater": "Národní divadlo. Für eine grosse Bühne in tschechischer Sprache sammelten Menschen im ganzen Land Geld. Über der Bühne steht «Národ sobě» – «Die Nation sich selbst».",
    "Café Slavia": "Gegenüber dem Nationaltheater trafen sich Schriftsteller und Künstler. Hier sass auch der spätere Präsident Václav Havel, als er noch zu den Gegnern des kommunistischen Regimes gehörte.",
    "Vögel": "Auf der Eisenbahnbrücke hatte Kavka den Vögeln Namen gegeben. Wenn jetzt über Prag die Vögel brennen, geraten im Kopf des Lesers auch die Dichter ins Feuer."
  },
  "38": {
    "Christkind": "Ježíšek, der kleine Jesus, bringt in Tschechien die Geschenke. Oft hört man nur ein Glöckchen. Ist die Tür zum Weihnachtszimmer offen, ist er schon weg.",
    "Aschenbrödel": "«Drei Haselnüsse für Aschenbrödel» entstand 1973 in der Tschechoslowakei und der DDR. Für viele Familien gehört der Film genauso zu Weihnachten wie der Karpfen.",
    "Helden der Arbeit": "«Hrdina socialistické práce» war in der sozialistischen Tschechoslowakei ein Ehrentitel. Hier verleihen sich die Männer an den Gleisen die Auszeichnung gleich selbst.",
    "Weichen": "Eine Weichenzunge ist ein bewegliches Stück Schiene. Je nachdem, an welcher Seite sie anliegt, biegt die Tram ab oder fährt geradeaus.",
    "Schweißer": "Auch Bohumil Hrabal arbeitete eine Zeit lang im Stahlwerk in Kladno. In seinen Erzählungen hört man den Arbeitern zwischen Lärm und Funken beim Reden zu.",
    "Heiligabend": "Štědrý večer heisst der Abend auf Tschechisch. Wörtlich ist es der «grosszügige Abend». Schon am 24. Dezember gibt es die Geschenke."
  },
  "41": {
    "Hašek": "Jaroslav Hašeks «Die Abenteuer des braven Soldaten Schwejk» beginnen in Prag. Im Wirtshaus Zum Kelch hört ein Spitzel mit. Schon ein Gespräch beim Bier kann einen ins Gefängnis bringen.",
    "Hrabal": "In Bohumil Hrabals «Allzu laute Einsamkeit» presst Haňťa Altpapier zu Ballen. Immer wieder rettet er Bücher aus der Presse und trägt sie nach Hause. Seine Wohnung wird langsam zur Bibliothek.",
    "Tesoro": "Italienisch für «Schatz». Die Italienerin nennt ihren Liebsten so. Am Prager Kneipentisch wird bald ein einziger zusätzlicher Buchstabe reichen, um aus dem Schatz etwas anderes zu machen.",
    "Olšany": "Die Olšany-Friedhöfe bilden eine eigene kleine Stadt mit Alleen, Kapellen und Familiengräbern. Gleich daneben liegt der Neue Jüdische Friedhof.",
    "Cimitero Monumentale": "Der grosse Mailänder Friedhof ist berühmt für seine Grabskulpturen. Die Italienerin verbindet ihre beiden Städte über Friedhöfe und Strassenbahnen.",
    "Musen": "In der griechischen Mythologie beflügeln die Musen die Künste. Auf dem Dach des Nationaltheaters stehen sie über den Menschen, die unten an den Gleisen arbeiten.",
    "Bücher von Kafka": "In Franz Kafkas Roman «Der Prozess» sucht Josef K. nach dem Gericht, das ihn angeklagt hat. Er findet es in den Dachböden gewöhnlicher Mietshäuser. Beim nächsten Blick nach oben wirkt Prag etwas anders."
  },
  "43": {
    "Olšany": "Die Olšany-Friedhöfe bilden eine eigene kleine Stadt mit Alleen, Kapellen und Familiengräbern. Gleich daneben liegt der Neue Jüdische Friedhof.",
    "Cimitero Monumentale": "Der grosse Mailänder Friedhof ist berühmt für seine Grabskulpturen. Die Italienerin verbindet ihre beiden Städte über Friedhöfe und Strassenbahnen.",
    "Vladislav": "Der böhmische König Vladislav II. zog 1158 mit Kaiser Friedrich Barbarossa gegen Mailand. Die Familiengeschichte der Italienerin reicht damit beinahe neun Jahrhunderte zurück.",
    "Radetzky": "Josef Wenzel Radetzky wurde in Böhmen geboren und diente der Habsburgermonarchie als Feldmarschall. 1848 eroberten seine Truppen Mailand zurück. Ihm gilt der berühmte Radetzkymarsch.",
    "Tranviere": "So heisst auf Italienisch jemand, der bei der Strassenbahn arbeitet. Für die Italienerin steckt in diesem Beruf ein ganz bestimmter Mensch.",
    "Böhmen": "Böhmen ist der westliche Landesteil des heutigen Tschechiens. Zum historischen Königreich gehörten Menschen unterschiedlicher Sprachen. «Böhme» und «Österreicher» konnten also gut zusammenpassen."
  },
  "45": {
    "Tresoro": "Tesoro heisst «Schatz». Der König hört einen Tresor heraus. Ein einziges r verwandelt ein Kosewort in etwas, das man knacken kann.",
    "Brixen": "Bressanone auf Italienisch. In der Südtiroler Stadt gehören Deutsch und Italienisch zum Alltag. Hier in Prag wechseln gerade ganze Städte mit der Sprache ihren Namen.",
    "Milán": "Milán auf Tschechisch, Milano auf Italienisch, Mailand auf Deutsch. Ohne den Akzent ist Milan in Tschechien auch ein Männername.",
    "Il Re di Praga": "Italienisch für «der König». «Praga» heisst Prag, «birreria» ist eine Bierstube. Für den König von Prag passt beides bestens zusammen.",
    "Deutsch und Tschechisch": "Über Jahrhunderte hörte man in Prag beide Sprachen. In welcher Sprache jemand schrieb, sagte längst nicht alles darüber, wie er auf der Strasse oder zu Hause sprach.",
    "Kavka": "Das v wird vor dem stimmlosen k ebenfalls stimmlos und klingt dann wie f. Die Italienerin hört ganz richtig Kafka, der Briefsortierer schreibt sich trotzdem Kavka.",
    "Schloss": "In Franz Kafkas «Das Schloss» bleibt der Weg zur Macht versperrt. Der König von Prag dagegen sieht sich gleich an, wie sich diese eine Tür öffnen liesse."
  },
  "47": {
    "Stella": "Auf Italienisch zugleich ein Vorname und das Wort für «Stern». In dieser Weihnachtsnacht leuchtet sogar ein Name.",
    "Birreria": "Das italienische Wort für eine Bierstube. Den Weg zum König weist hier also kein Palast, sondern ein Wirtshausschild."
  },
  "48": {
    "Praga caput regni": "Lateinisch für «Prag, Haupt des Königreichs». Gemeint ist das Königreich Böhmen. Die alte Formel steht am Altstädter Rathaus.",
    "Milan": "Ein tschechischer Vorname. Der König heisst fast wie die Heimatstadt der Italienerin, Milano.",
    "Maria Schnee": "Die Kirche liegt nahe dem Wenzelsplatz. Ihr Name erinnert an eine römische Legende, in der mitten im August Schnee fällt und den Bauplatz einer Kirche bezeichnet.",
    "Christkind": "Ježíšek bringt in Tschechien an Heiligabend die Geschenke. Eigentlich soll ihn kein Kind dabei erwischen. Mitten in der Stadt machen sich die Erwachsenen auf die Suche nach ihm."
  },
  "50": {
    "Maria Schnee": "Kostel Panny Marie Sněžné. Die Kirche blieb unvollendet. Allein das Gewölbe des Chors ist mit rund 34 Metern das höchste einer Prager Kirche.",
    "Pinkasů": "Im U Pinkasů wurde 1843 erstmals in einer Prager Gaststube Pilsner Urquell vom Fass ausgeschenkt. Der Biergarten schmiegt sich direkt an die Kirchenmauer.",
    "Christmette": "Půlnoční mše heisst die Weihnachtsmesse um Mitternacht. Man sagt oft einfach «půlnoční», die Mitternächtliche.",
    "Biergarten": "Beim U Pinkasů sitzen die Gäste im Schutz hoher gotischer Mauern. Der Biergarten heisst tatsächlich «Gotischer Garten»."
  },
  "51": {
    "Maria Schnee": "Kostel Panny Marie Sněžné. Die Kirche blieb unvollendet. Allein das Gewölbe des Chors ist mit rund 34 Metern das höchste einer Prager Kirche.",
    "Kanzel": "Von der erhöhten Kanzel aus konnte der Prediger früher die ganze Kirche erreichen. Von unten sieht man mitunter zuerst die Hand einer geschnitzten Figur.",
    "Kruzifix": "Ein Kreuz mit der Figur des gekreuzigten Jesus. Hier hält es ein einzelner Arm, der aus der Kanzel zu ragen scheint."
  },
  "53": {
    "Riesengebirge": "Krkonoše heisst das Gebirge an der tschechisch-polnischen Grenze. Dort entspringt die Elbe, in die später die Moldau fliesst.",
    "Altvatergebirge": "Hrubý Jeseník, ein Gebirge im Nordosten Tschechiens. Sein höchster Gipfel heisst Praděd, auf Deutsch Altvater.",
    "Astronomischen Uhr": "Der Prager Orloj am Altstädter Rathaus zeigt unter anderem den Lauf von Sonne und Mond. Zur vollen Stunde zieht ein Skelett am Glockenseil. Der Tod gibt den Takt an.",
    "Altstädter Ring": "Staroměstské náměstí ist der grosse Platz der Prager Altstadt. «Ring» meint hier einen Marktplatz, keine Strasse rund um die Stadt.",
    "Schuppen": "Eine Schuppe vom Weihnachtskarpfen kommt in manchen Familien unter den Teller und danach ins Portemonnaie. Das Geld soll im neuen Jahr nie ausgehen.",
    "Auf der Burg": "Wer in Prag «die Burg» sagt, kann damit auch den Staatspräsidenten und seine Umgebung meinen. So wird aus einem Spaziergang plötzlich ein politischer Kommentar.",
    "Tod": "Das Skelett am Orloj bewegt sich tatsächlich und läutet die Glocke. Wenn Kavka meint, der Tod blicke zurück, hilft ihm die Mechanik der Uhr."
  },
  "55": {
    "Tresoro": "Tesoro heisst «Schatz». Der König hört einen Tresor heraus. Ein einziges r verwandelt ein Kosewort in etwas, das man knacken kann.",
    "Valdice": "Im ehemaligen Kartäuserkloster bei Jičín ist ein Gefängnis untergebracht. Wer hier «zur Kur» war, durfte sich den Tag der Abreise kaum selbst aussuchen.",
    "Wallenstein": "Albrecht von Wallenstein, auf Tschechisch Albrecht z Valdštejna, war ein böhmischer Heerführer im Dreissigjährigen Krieg. Er stiftete das Kloster in Valdice.",
    "Vinohrady": "Der Name bedeutet «Weinberge». Karl IV. liess hier im 14. Jahrhundert Reben pflanzen. Heute stehen dort ganze Strassenzüge mit hohen Mietshäusern.",
    "Heiligen Könige": "Tři králové. Rund um den 6. Januar ziehen in Tschechien Kinder als Könige von Haus zu Haus und sammeln Spenden. Diese drei sind etwas früh dran.",
    "Kurhaus": "Der König macht aus dem Gefängnis einen Kurort. Aus sechs Haftstrafen werden so sechs Erholungsaufenthalte.",
    "Verriss": "Eine vernichtende Besprechung eines Kunstwerks. Der König erzählt die Geschichte des Malers so trocken, dass man die Pointe fast verpasst. Was ihm wichtig ist, ist die Qualität des Tattoos."
  },
  "57": {
    "Jan Hus": "Der Prager Prediger forderte Reformen der Kirche. 1415 wurde er in Konstanz als Ketzer verbrannt. Sein Denkmal auf dem Altstädter Ring wurde 500 Jahre später enthüllt.",
    "Jungfrau Maria": "Die Mariensäule wurde 1918 nach dem Ende der Habsburgermonarchie gestürzt. Seit 2020 steht hier eine Nachbildung. Maria und Jan Hus schauen also erst seit Kurzem wieder auf denselben Platz.",
    "21. Juni 1621": "Nach der Niederlage der böhmischen Stände am Weissen Berg liessen die Habsburger hier 27 Männer hinrichten. Vor dem Rathaus erinnern weisse Kreuze im Pflaster daran.",
    "Herren von Smiřic": "Einer der Anführer des Aufstands, Albrecht Jan Smiřický, starb schon 1618. Drei Jahre später stand er also nicht auf dem Schafott. Sein Wappen hängt weiter beim Schwarzen Ochsen.",
    "Aufstand": "1618 warfen Gegner der Habsburger zwei Statthalter und einen Schreiber aus einem Fenster der Prager Burg. Dieser Fenstersturz löste den böhmischen Aufstand aus und markiert den Beginn des Dreissigjährigen Kriegs."
  },
  "59": {
    "Cielo di Praga": "Der Himmel über Prag. In «Cielo» klingt für die Italienerin beides mit, der Himmel über der Stadt und der Ort, an dem sie ihren Liebsten sucht.",
    "Friedhöfen": "Auf dem Neuen Jüdischen Friedhof liegt Franz Kafka mit seinen Eltern begraben. Für den Erzähler ist der Ort inzwischen auch mit der Erinnerung an Hana verbunden."
  },
  "60": {
    "Jüdischen Friedhof": "Kafka liegt auf dem Neuen Jüdischen Friedhof in Strašnice, weit weg vom berühmten Alten Jüdischen Friedhof in der Innenstadt.",
    "Wenzelsplatz": "Václavské náměstí. Im November 1989 füllten Hunderttausende diesen langen Platz bei den Protesten gegen die kommunistische Regierung.",
    "heiligen Wenzel": "Václav, der böhmische Landespatron, sitzt oben am Wenzelsplatz auf seinem Pferd. «Unter dem Pferd» ist in Prag eine hinreichend genaue Verabredung.",
    "Dr Franz Kafka": "Der Prager Schriftsteller promovierte 1906 in Rechtswissenschaften. Seinen Doktortitel verdankt er also der Juristerei. Seine bekannteste Romanfigur Josef K. steckt ausgerechnet in einem undurchschaubaren Gerichtsverfahren.",
    "Brikett": "Ein Brikett ist ein gepresstes Stück Brennstoff. In dieser Bar steckt schon im Namen der Kohlenstaub vom Güterbahnhof.",
    "Güterbahnhof Žižkov": "Der grosse Güterbahnhof aus den 1930er-Jahren versorgte Prag mit Waren. Wo früher Waggons entladen wurden, stehen heute denkmalgeschützte Lagerhäuser.",
    "Park der Gestrandeten": "Vor dem Hauptbahnhof liegen die Vrchlického sady. Rudiš gibt dem Park einen Namen nach den Menschen, die hier geblieben sind, während die anderen weiterreisen.",
    "Kohle": "Der Brennstoff vom Güterbahnhof ist im Deutschen zugleich ein Wort für Geld. In dieser Kneipe hängt er sogar am Käse.",
    "Grab": "Auf dem Neuen Jüdischen Friedhof liegen Franz Kafka und seine Eltern Hermann und Julie in einem Familiengrab. An der Mauer gegenüber erinnert eine Tafel an seinen Freund Max Brod."
  },
  "62": {
    "Kuppel": "Oben steht man in der historischen Jugendstilhalle des Architekten Josef Fanta. Wer unten von der Metro direkt zum Zug eilt, kann sie vollkommen verpassen.",
    "Bratislava": "Die Hauptstadt der Slowakei liegt an der Donau. Bis Ende 1992 gehörten Prag und Bratislava zu einem gemeinsamen Staat, der Tschechoslowakei.",
    "Medzilaborce": "Eine kleine Stadt im Nordosten der Slowakei nahe der polnischen Grenze. Sie hat ein Andy-Warhol-Museum. Seine Eltern stammten aus der Gegend.",
    "Mária": "Jozef und Mária sind die slowakischen Formen von Josef und Maria. Ausgerechnet an Heiligabend finden sich die beiden unter der Bahnhofsuhr ein.",
    "Jožka": "So kann man einen Jozef unter Freunden nennen. Das kleine ž klingt wie das J im französischen «Journal».",
    "Donau": "Bratislava liegt an der Donau, Prag an der Moldau. Für einen Moment passen die beiden Hauptstädte der früheren gemeinsamen Republik in ein kleines Konzert."
  },
  "64": {
    "Christkind von Prag": "Beim «Prager Jesulein» denken viele an die kleine, kostbar gekleidete Jesusfigur in der Kirche Maria vom Siege. Hier trägt das Christkind eine Eisenbahneruniform.",
    "Fundbüro": "Am Anfang hoffte der Vater, man würde hier sein Kind abgeben. Nun kehren auch die vergessenen Geschenke aus dem Regal der ersten Bahnhofsgeschichte zurück.",
    "Jozef und Mária": "Josef und Maria, ein Kind, Geschenke und Menschen, die keinen Platz haben. Die Weihnachtsgeschichte spielt heute unter der Kuppel des Prager Hauptbahnhofs."
  },
  "65": {
    "Ausgeschossenen Auge": "U Vystřelenýho oka, eine Kneipe in Žižkov unterhalb des Vítkov. Hier sitzen auch Max und der Fingerlose in Rudiš’ «Warten am Bahnübergang».",
    "böhmische Adventskranz": "Vier volle Biergläser, vier Kerzen. Der König braucht für seinen Adventskranz keinen einzigen Tannenzweig.",
    "Hussitenkriegen": "Nach dem Tod von Jan Hus kämpften seine Anhänger im 15. Jahrhundert unter anderem gegen die Kreuzfahrerheere, die der Papst gegen sie aufbot.",
    "Jan Žižka": "Der hussitische Heerführer hatte schon vor der Schlacht auf dem Vítkov ein Auge verloren. Später erblindete er ganz und führte sein Heer trotzdem weiter.",
    "Vítkov": "Am 14. Juli 1420 verteidigten Žižkas Leute diesen Hügel gegen ein Kreuzfahrerheer. Heute blickt Žižka von einem riesigen Bronzepferd auf die Stadt hinunter.",
    "Wunder": "Zázrak heisst «Wunder» auf Tschechisch. Vielleicht hast du das Wort schon am Tisch bei Klára und Pavel gehört.",
    "Tote Dichter": "Franz Kafka, Jaroslav Hašek, Bohumil Hrabal. Auf der Eisenbahnbrücke waren die Schriftsteller noch Vögel. Nun schwimmen sie für Kavka im Aquarium unter der Theke.",
    "Aquarium": "Max Brod erzählt, der Vegetarier Franz Kafka habe in Berlin einmal die Fische im Aquarium angesprochen. Hier blickt sein Prager Namensvetter ins Glas, und auf einmal schauen Dichter zurück.",
    "Fische": "Ein Wortspiel mit dem Namen des Briefsortierers steckt noch im Raum. Kavka ist eine Dohle. Ein Vogel steht also vor dem Aquarium und hält die Fische für Dichter."
  },
  "67": {
    "Jára": "So ruft man in Tschechien einen Jaroslav, wenn man ihn gut kennt. Auf dem Buchdeckel steht die lange Form.",
    "Gurkenglas": "Sonst schwimmt darin eine in Essig eingelegte Wurst, der utopenec. Ausgerechnet ein Mann namens «der Ertrunkene» hat heute einen lebenden Fisch im Glas."
  },
  "68": {
    "Böhmischen Paradies": "Český ráj ist eine Landschaft nordöstlich von Prag. Zwischen Sandsteintürmen und Burgruinen liegt Turnov, die Heimatstadt von Jaroslav Rudiš.",
    "Ertrunkenen": "Auf Tschechisch könnte man sagen «Utopenec si objedná utopence.» Der erste sitzt am Tisch, der zweite liegt mit Zwiebeln im Essig.",
    "Karel": "Karel ist die tschechische Form von Karl. Den Namen teilt der Karpfen mit Karl IV., auf Tschechisch Karel IV., dem Kaiser der Karlsbrücke.",
    "Jára": "Die Kurzform von Jaroslav. Wer den Erzähler so anspricht, kennt ihn schon eine ganze Weile.",
    "Rum": "Wer in einer tschechischen Kneipe «rum» bestellt, kann auch Tuzemák bekommen. Die heimische Spirituose erhält ihren Rumgeschmack durch Aromatisierung."
  },
  "69": {
    "Band": "Jaroslav Rudiš und Jaromír 99 gründeten die Kafka Band. Sie bringen Kafkas Texte auf Deutsch und Tschechisch auf die Bühne. Jaromír 99 hat auch dieses Buch gezeichnet.",
    "E-Lok": "Eine elektrische Lokomotive. Auf Tschechisch heisst der Lokführer strojvedoucí. Für das Kind ist sein Führerstand gerade der interessanteste Ort in ganz Prag.",
    "Kafka": "Franz Kafka (1883–1924) schrieb in Prag auf Deutsch. In «Die Verwandlung» wacht ein Reisender in einem fremden Körper auf. Bei Rudiš verwandelt sich gleich eine ganze Stadt.",
    "Hašek": "Jaroslav Hašek (1883–1923) brachte mit dem braven Soldaten Schwejk die Sprache der Prager Kneipen in die Weltliteratur. Bei ihm kann eine einzige Antwort zu einer endlosen Geschichte werden.",
    "Hrabal": "Bohumil Hrabal (1914–1997) arbeitete im Zweiten Weltkrieg bei der Bahn. Seine Novelle «Ostře sledované vlaky» wurde als «Liebe nach Fahrplan» verfilmt. Im Mittelpunkt steht ein junger Eisenbahner.",
    "Schlösser": "Der Schlüsselkönig hätte Franz Kafkas Romanfigur K. womöglich helfen können. In «Das Schloss» wartet der Landvermesser vergeblich darauf, endlich vorgelassen zu werden."
  },
  "70": {
    "Kofola": "Die tschechoslowakische Kräutercola vom Anfang. Inzwischen ist eine ganze Prager Nacht vergangen, und der Vater balanciert noch immer dieselben zwei Becher.",
    "Schaffnerin": "Auf Tschechisch heisst eine Zugbegleiterin průvodčí. Auch in der Verfilmung von Hrabals «Liebe nach Fahrplan» wartet am Bahnhof jemand auf eine Schaffnerin, die nur für einen Augenblick Zeit hat."
  },
  "71": {
    "Lokomotive": "Der Grossvater von Jaroslav Rudiš war Weichensteller, sein Onkel Fahrdienstleiter, sein Cousin Lokführer. Ausgerechnet vor einer Lok findet der Vater seinen Sohn wieder."
  }
};
 const tip=document.createElement('aside');
 tip.id='pragerHinweis';
 tip.setAttribute('role','tooltip');
 tip.hidden=true;
 document.body.append(tip);
 let current,pinned=false,leaveTimer;
 function close(){
   clearTimeout(leaveTimer);
   if(current)current.removeAttribute('aria-describedby');
   current=null;pinned=false;tip.hidden=true;
 }
 function later(){
   clearTimeout(leaveTimer);
   if(!pinned)leaveTimer=setTimeout(close,200);
 }
 function place(){
   if(!current)return;
   const r=current.getBoundingClientRect(),gap=9,margin=12;
   const width=document.documentElement.clientWidth,h=window.innerHeight;
   const x=Math.min(width-margin-tip.offsetWidth,Math.max(margin,(r.left+r.right-tip.offsetWidth)/2));
   const below=h-r.bottom,above=r.top;
   const y=below>=tip.offsetHeight+gap+margin||below>above?r.bottom+gap:r.top-gap-tip.offsetHeight;
   tip.style.left=Math.round(x)+'px';
   tip.style.top=Math.max(margin,Math.min(h-margin-tip.offsetHeight,Math.round(y)))+'px';
 }
 function open(word,description){
   clearTimeout(leaveTimer);
   if(current===word)return;
   close();current=word;
   tip.textContent=description;
   tip.hidden=false;tip.scrollTop=0;
   word.setAttribute('aria-describedby',tip.id);
   place()
 }
 function mark(key,description){
   const word=document.createElement('span');
   word.className='randwort';word.textContent=key;word.tabIndex=0;
   word.setAttribute('role','button');
   word.onpointerenter=e=>{if(e.pointerType!=='touch'&&!pinned)open(word,description)};
   word.onpointerleave=()=>{if(current===word)later()};
   word.onfocus=()=>open(word,description);
   word.onblur=()=>{if(current===word)close()};
   word.onclick=()=>{
     if(current===word&&pinned){close();return}
     open(word,description);pinned=true
   };
   word.onkeydown=e=>{
     if(e.key==='Enter'||e.key===' '){e.preventDefault();word.click()}
   };
   return word
 }
 tip.onpointerenter=()=>clearTimeout(leaveTimer);
 tip.onpointerleave=later;
 document.addEventListener('pointerdown',e=>{
   if(current&&!tip.contains(e.target)&&e.target!==current)close()
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 window.addEventListener('hashchange',close);
 window.addEventListener('resize',place);
 window.addEventListener('scroll',close,{passive:true});
 function annotate(start,root){
   close();
   const entries=Object.entries(notes[start]||{});
   const seen=new Set();
   for(const p of root.children){
     const line=p.textContent,hits=[];
     for(const [key,description] of entries){
       if(seen.has(key))continue;
       let pos=line.indexOf(key);
       while(pos!==-1){
         if(!/\p{L}/u.test(line[pos-1]||'')&&!/\p{L}/u.test(line[pos+key.length]||'')){
           hits.push({pos,key,description});break
         }
         pos=line.indexOf(key,pos+1)
       }
     }
     if(!hits.length)continue;
     hits.sort((a,b)=>a.pos-b.pos||b.key.length-a.key.length);
     const parts=[];let end=0;
     for(const {pos,key,description} of hits){
       if(pos<end)continue;
       parts.push(line.slice(end,pos),mark(key,description));
       seen.add(key);end=pos+key.length
     }
     p.replaceChildren(...parts,line.slice(end))
   }
 }
 return {annotate};
})();