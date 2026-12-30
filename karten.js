// Eine Karte pro Zeile: Begriff | fünf gesperrte Wörter, das naheliegendste zuerst.
// Neue Karten einfach als weitere Zeile einfügen.
const STAPEL = [
{ id: "silvester", name: "Silvester & Party", karten: `
Feuerwerk|Rakete|Himmel|bunt|knallen|Mitternacht
Böller|knallen|laut|anzünden|Lunte|Silvester
Wunderkerze|Funken|anzünden|Draht|halten|sprühen
Bleigießen|schmelzen|Löffel|Wasser|Zukunft|Figur
Countdown|zählen|zehn|rückwärts|null|Start
Neujahrsvorsatz|vornehmen|abnehmen|Rauchen|Januar|durchhalten
Sektkorken|Flasche|knallen|öffnen|fliegen|Verschluss
Raclette|Käse|Pfännchen|schmelzen|Kartoffeln|Tischgrill
Fondue|Topf|Spieß|Käse|eintauchen|Brot
Mitternachtskuss|küssen|zwölf|Lippen|Uhr|Partner
Konfetti|Papier|bunt|werfen|Schnipsel|Karneval
Luftschlange|Papier|pusten|Karneval|bunt|Rolle
Partyhut|Kopf|spitz|Geburtstag|aufsetzen|Gummiband
Bowle|Früchte|Schüssel|Alkohol|Kelle|Erdbeeren
Türsteher|Club|reinlassen|breit|Eingang|Ausweis
Garderobe|Jacke|aufhängen|abgeben|Nummer|Mantel
Tanzfläche|bewegen|Musik|Club|Disco|Füße
DJ|Musik|auflegen|Platten|Mischpult|Club
Karaoke|singen|Mikrofon|Text|Bildschirm|Japan
Polonaise|Schlange|Schultern|hintereinander|tanzen|Hochzeit
Discokugel|Decke|glitzern|Spiegel|drehen|rund
Schnapsglas|klein|trinken|Shot|Tequila|zwei Zentiliter
Bierpong|Becher|Ball|werfen|Tisch|trinken
Feuerwehr|löschen|Brand|rot|Schlauch|112
Glücksschwein|rosa|Marzipan|Tier|Neujahr|Talisman
Schornsteinfeger|schwarz|Kamin|Glück|Dach|Ruß
Kleeblatt|vier|grün|Glück|Wiese|Pflanze
Hufeisen|Pferd|Tür|Glück|Metall|Schmied
Nachbar|nebenan|Wand|wohnen|Haus|beschweren
Ruhestörung|laut|Polizei|Nachbar|Musik|Nacht
Heimweg|gehen|zurück|Taxi|Nacht|Bett
Gastgeber|einladen|Haus|Party|Besuch|bewirten
Nudelsalat|Mayonnaise|Schüssel|Party|Pasta|Beilage
Mitternachtssnack|essen|Kühlschrank|spät|Hunger|Nacht
Playlist|Lieder|Musik|Liste|abspielen|Streaming
Absacker|letzter|trinken|Abend|Glas|Bar
Junggesellenabschied|Hochzeit|Bräutigam|saufen|T-Shirts|Bauchladen
Filmriss|Erinnerung|saufen|gestern|Alkohol|vergessen
Kater|Alkohol|Kopfschmerzen|Aspirin|morgens|Tier
Konterbier|Kater|morgens|Alkohol|weitertrinken|helfen
Kotzen|übergeben|Kloschüssel|Alkohol|schlecht|Magen
Schnapsidee|Alkohol|dumm|Einfall|betrunken|Plan
Wildpinkler|Baum|Blase|draußen|Mann|Strafe
Dixi-Klo|Festival|Plastik|stinken|Baustelle|blau
Joint|kiffen|Gras|rauchen|drehen|Papers
Fressflash|kiffen|Hunger|Chips|Kühlschrank|bekifft
Ausnüchterungszelle|Polizei|betrunken|Nacht|schlafen|Gitter
` },
{ id: "alltag", name: "Alltag", karten: `
Wecker|klingeln|morgens|aufstehen|Uhr|schlafen
Zahnbürste|putzen|Mund|Bad|Borsten|Paste
Staubsauger|Boden|saugen|Beutel|putzen|Teppich
Waschmaschine|Wäsche|Trommel|schleudern|sauber|Kleidung
Steckdose|Strom|Kabel|Wand|Stecker|laden
Regenschirm|nass|aufspannen|Wetter|Tropfen|Griff
Parkticket|Auto|Strafe|zahlen|Automat|Scheibe
Stau|Autobahn|stehen|Autos|warten|Verkehr
Fahrschule|Führerschein|Auto|lernen|Lehrer|Prüfung
Blitzer|schnell|Foto|Auto|Strafe|Polizei
Supermarkt|einkaufen|Kasse|Lebensmittel|Wagen|Regal
Pfandflasche|Automat|zurück|Geld|25 Cent|leer
Kassenbon|Zettel|bezahlen|Einkauf|Quittung|Papier
Umzug|Kisten|Wohnung|tragen|neu|Freunde
Vermieter|Wohnung|Miete|Haus|Eigentümer|Kaution
Mülltrennung|gelber Sack|Papier|Tonne|Recycling|Abfall
Steuererklärung|Finanzamt|Geld|Formular|Belege|Jahr
Gehaltserhöhung|mehr|Geld|Chef|Lohn|Arbeit
Mittagspause|Arbeit|essen|Kantine|zwölf|frei
Montag|Wochentag|Woche|Anfang|Sonntag|Arbeit
Homeoffice|zu Hause|Arbeit|Laptop|Büro|Jogginghose
Praktikant|Kaffee|Firma|lernen|jung|Büro
Drucker|Papier|Tinte|Computer|Büro|ausdrucken
Passwort|geheim|einloggen|vergessen|Computer|Zeichen
Warteschleife|Telefon|Musik|Hotline|dauern|Mitarbeiter
Wartezimmer|Arzt|sitzen|Zeitschriften|Praxis|Patienten
Zahnarzt|bohren|Mund|Angst|Karies|Praxis
Friseur|Haare|schneiden|Schere|Salon|Föhn
Brille|sehen|Augen|Gläser|Nase|Optiker
Kopfkissen|Bett|schlafen|weich|Federn|Bezug
Schlüsselbund|Tür|aufschließen|Schloss|verlieren|Ring
Aufzug|hoch|Stockwerk|Knopf|Treppe|fahren
Paketbote|klingeln|liefern|Post|Karton|Tür
Hausmeister|reparieren|Schule|Gebäude|Werkzeug|Treppenhaus
Bohrmaschine|Loch|Wand|laut|Dübel|Werkzeug
Klebeband|Rolle|abreißen|fest|Paket|haften
Bügeleisen|heiß|Hemd|Falten|Brett|Dampf
Kuscheltier|Kind|weich|Teddy|Bett|Plüsch
Babysitter|Kind|aufpassen|Eltern|Abend|Geld
Hausaufgaben|Schule|Lehrer|nachmittags|Heft|abschreiben
Spickzettel|Schule|schummeln|Prüfung|klein|abschreiben
Klassenfahrt|Schule|Bus|Jugendherberge|Lehrer|Woche
Zeugnis|Noten|Schule|Schuljahr|Papier|Lehrer
Haustier|Hund|Katze|füttern|Wohnung|Futter
Goldfisch|Glas|schwimmen|Aquarium|orange|Gedächtnis
Hamsterrad|laufen|Käfig|drehen|Tier|Alltag
Maulwurf|Erde|blind|Hügel|graben|Garten
Gartenzwerg|Mütze|Rasen|klein|Figur|Bart
Rasenmäher|Gras|Garten|schneiden|laut|Sommer
Gießkanne|Wasser|Pflanzen|Garten|Blumen|Tülle
Schnürsenkel|Schuh|binden|Schleife|Knoten|Band
Reißverschluss|Jacke|Hose|zu|Zähne|öffnen
Jogginghose|bequem|Sport|Sofa|Kleidung|Gummibund
Lottogewinn|Zahlen|Million|Glück|reich|Schein
Flohmarkt|gebraucht|verkaufen|Stand|handeln|Trödel
Schluckauf|hicksen|Luft|erschrecken|Zwerchfell|anhalten
Gänsehaut|kalt|Arme|Härchen|gruselig|frieren
Muskelkater|Sport|Schmerzen|Training|Tag|Körper
Ohrwurm|Lied|Kopf|Musik|Melodie|hängen
Sommerzeit|Uhr|umstellen|Stunde|März|vor
Vollmond|rund|Nacht|Himmel|Werwolf|hell
Schneemann|Karotte|Winter|kalt|Kugeln|bauen
Aprilscherz|erster|Witz|reinlegen|Frühling|Streich
Notausgang|Tür|grün|Schild|Flucht|Feuer
Schwangerschaftstest|pinkeln|Streifen|Baby|positiv|Apotheke
Ghosting|melden|verschwinden|antworten|Date|Geist
Blind Date|treffen|unbekannt|Restaurant|sehen|verkuppeln
Korb|abblitzen|flirten|nein|flechten|ablehnen
Der Ex|Beziehung|früher|Schluss|Trennung|alt
Eifersucht|Beziehung|kontrollieren|neidisch|Handy|fremdgehen
Beziehungspause|Trennung|Zeit|Abstand|Paar|Auszeit
Cellulite|Orangenhaut|Oberschenkel|Dellen|Creme|Frauen
Bierbauch|dick|Mann|Wampe|trinken|Schwangerschaft
Klobürste|Toilette|putzen|Streifen|Bad|schrubben
Bremsstreifen|Unterhose|braun|Klo|Auto|abwischen
Furz|Hintern|stinken|Luft|Bohnen|Geräusch
Durchfall|Klo|dünn|rennen|Magen|flüssig
Achselschweiß|Deo|stinken|Arm|T-Shirt|nass
Mundgeruch|Zähne|stinken|Atem|Knoblauch|Kaugummi
Stinkefinger|Mitte|Hand|zeigen|beleidigen|Autofahrer
Klugscheißer|besserwissen|schlau|nerven|korrigieren|Streber
Arschkriecher|schleimen|Chef|Hintern|einschmeicheln|Lob
Weichei|Memme|feige|kochen|Mann|jammern
Pantoffelheld|Frau|Hausschuhe|Mann|gehorchen|Ehe
Schwiegermutter|Ehe|Frau|Drachen|Eltern|Besuch
Lästern|reden|Rücken|schlecht|Tratsch|Freundin
Fremdschämen|peinlich|andere|rot|Reality-TV|wegschauen
Männerschnupfen|krank|jammern|Nase|sterben|Frau
Sauna|schwitzen|heiß|Handtuch|nackt|Aufguss
Whirlpool|blubbern|heiß|Wasser|Wellness|Düsen
` },
{ id: "essen", name: "Essen & Trinken", karten: `
Döner|Fleisch|Brot|Soße|Türkei|Spieß
Currywurst|Soße|rot|Imbiss|Pommes|Berlin
Spiegelei|Pfanne|Huhn|gelb|braten|Frühstück
Rührei|Pfanne|Huhn|verquirlen|braten|Frühstück
Knoblauch|Vampir|Zehe|stinken|Atem|Knolle
Zwiebel|weinen|schneiden|Schichten|scharf|Gemüse
Avocado|grün|Kern|Toast|Guacamole|reif
Ananas|Pizza|gelb|Hawaii|Frucht|Dose
Wassermelone|rot|Kerne|Sommer|grün|Scheibe
Banane|gelb|krumm|Affe|schälen|Frucht
Essiggurke|sauer|Glas|grün|einlegen|Spreewald
Spargel|weiß|Frühling|Stange|schälen|Hollandaise
Grünkohl|Winter|Norddeutschland|Pinkel|Gemüse|Wurst
Sauerkraut|Kohl|deutsch|Fass|Bratwurst|vergoren
Kartoffelpuffer|Apfelmus|reiben|Pfanne|Fett|braten
Bratwurst|Grill|Senf|Brötchen|Thüringen|Fleisch
Schnitzel|paniert|Fleisch|Wien|klopfen|Zitrone
Lasagne|Schichten|Nudeln|Hackfleisch|Ofen|Italien
Sushi|Fisch|Reis|roh|Japan|Stäbchen
Tiramisu|Kaffee|Löffelbiskuit|Mascarpone|Italien|Kakao
Schokobrunnen|flüssig|Früchte|eintauchen|fließen|süß
Gummibärchen|süß|bunt|Tier|Tüte|kauen
Lakritz|schwarz|süß|Schnecke|Norden|Geschmack
Zuckerwatte|Kirmes|rosa|klebrig|Stiel|süß
Popcorn|Kino|Mais|platzen|Eimer|süß
Lebkuchen|Weihnachten|Nürnberg|Gewürze|süß|Herz
Schwarzwälder Kirschtorte|Sahne|Kuchen|Schokolade|Früchte|Süden
Butterbrezel|Bayern|Salz|Lauge|Knoten|Gebäck
Frühstücksbuffet|Hotel|morgens|Brötchen|Teller|selbst nehmen
Cocktailschirmchen|Glas|Papier|bunt|Deko|klein
Weißbier|Bayern|Glas|Weizen|Schaum|Brauerei
Glühwein|heiß|Weihnachtsmarkt|rot|Tasse|Zimt
Espresso|klein|Kaffee|Italien|stark|Tasse
Kamillentee|krank|heiß|Beutel|Blüten|Magen
Tomatensaft|Flugzeug|rot|Pfeffer|trinken|Gemüse
Strohhalm|trinken|Glas|saugen|Plastik|Röhrchen
Korkenzieher|Wein|Flasche|öffnen|drehen|Spirale
Trinkgeld|Kellner|Restaurant|Prozent|zahlen|extra
Vegetarier|Fleisch|Gemüse|Tiere|essen|verzichten
Tiefkühlpizza|Ofen|gefroren|Karton|faul|Käse
Chilischote|scharf|rot|brennen|Mexiko|Gewürz
Wackelpudding|grün|Waldmeister|zittern|Gelatine|Nachtisch
Dosenravioli|Büchse|Camping|Nudeln|Tomatensoße|Student
Kaugummi|kauen|Blase|Minze|kleben|Schuh
` },
{ id: "freizeit", name: "Freizeit & Reisen", karten: `
Ballermann|Mallorca|Sangria|Party|Strand|Schlager
Sonnenbrand|rot|Haut|Creme|Sommer|heiß
Jetlag|Flug|müde|Zeitzone|Uhr|Amerika
Handgepäck|Flugzeug|Koffer|klein|Flüssigkeiten|Kabine
Reisepass|Ausland|Foto|Grenze|Ausweis|Stempel
Deutsche Bahn|Zug|Verspätung|fahren|Schiene|Ticket
Wohnmobil|Camping|fahren|Urlaub|schlafen|Auto
Luftmatratze|aufblasen|Pumpe|schlafen|See|Gast
Zelt|Camping|Heringe|Festival|schlafen|aufbauen
Kreuzfahrt|Schiff|Meer|Kabine|Buffet|Hafen
Reiseleiter|Gruppe|Schirm|Führung|Urlaub|Touristen
Selfiestick|Foto|Handy|Stange|Arm|Tourist
Achterbahn|Looping|schreien|Freizeitpark|schnell|Schienen
Geisterbahn|gruselig|Kirmes|Skelett|fahren|erschrecken
Riesenrad|Kirmes|hoch|drehen|Gondel|Aussicht
Autoscooter|Kirmes|rammen|fahren|Chip|Gummi
Oktoberfest|München|Bier|Zelt|Dirndl|Maß
Lederhose|Bayern|Tracht|Tier|kurz|Träger
Skilift|Berg|Schnee|Winter|Sessel|hoch
Wadenwickel|Fieber|Bein|nass|kalt|Tuch
Fitnessstudio|Gewichte|trainieren|Januar|Vertrag|Muskeln
Laufband|rennen|Fitnessstudio|Stelle|Gerät|joggen
Yogamatte|Übung|rollen|Boden|entspannen|Gummi
Elfmeter|Fußball|Tor|Schuss|Punkt|Foul
Abseits|Fußball|Fahne|Linie|Regel|Stürmer
Schiedsrichter|Pfeife|Karte|Fußball|pfeifen|neutral
Eigentor|Fußball|falsch|Netz|Schuss|Mannschaft
Bowlingkugel|Löcher|Kegel|schwer|rollen|Bahn
Minigolf|Schläger|Bahn|Loch|Ball|klein
Dartscheibe|Pfeil|werfen|Mitte|Kneipe|Punkte
Tischkicker|Fußball|Stangen|drehen|Kneipe|Figuren
Schachmatt|König|Brett|Spiel|Ende|Figur
Puzzleteil|zusammensetzen|Bild|tausend|Rand|fehlen
Escape Room|Rätsel|eingesperrt|Schlüssel|Stunde|Gruppe
Fallschirm|springen|Flugzeug|Himmel|Leine|landen
Tauchkurs|Wasser|Flasche|Meer|Luft|Fische
Arschbombe|Schwimmbad|springen|spritzen|Wasser|Brett
Bademeister|Schwimmbad|Pfeife|Turm|retten|Becken
Sandburg|Strand|Eimer|Schaufel|Kinder|Meer
Lagerfeuer|Holz|Stockbrot|Gitarre|warm|Flammen
Angelrute|Fisch|Haken|Schnur|See|Köder
Museum|Bilder|Kunst|leise|Ausstellung|alt
Zaubertrick|Hut|Kaninchen|Magier|Karten|verschwinden
Bauchredner|Puppe|Mund|Stimme|sprechen|Bühne
` },
{ id: "medien", name: "Medien & Netz", karten: `
Influencer|Follower|Werbung|berühmt|posten|Geld
Hashtag|Raute|Zeichen|posten|Wort|Trend
Shitstorm|Internet|Kommentare|wütend|viele|Kritik
Sprachnachricht|Handy|aufnehmen|anhören|lang|Mikrofon
Familiengruppe|Chat|Tante|Nachrichten|Bilder|Handy
Blaue Haken|gelesen|Chat|Nachricht|Farbe|antworten
Autokorrektur|Handy|Wort|Fehler|falsch|schreiben
Akku|leer|Handy|laden|Strom|Prozent
Funkloch|Empfang|Handy|Netz|Land|Balken
Katzenvideo|Tier|süß|Internet|klicken|Film
Serienmarathon|Folge|schauen|Staffel|Sofa|hintereinander
Spoiler|verraten|Ende|Film|Serie|vorher
Werbepause|Fernsehen|Unterbrechung|Spot|Film|Toilette
Reality-TV|Kamera|Sendung|echt|peinlich|Kandidaten
Dschungelcamp|Promis|Australien|Käfer|Prüfung|Januar
Castingshow|Jury|singen|Kandidat|Talent|Fernsehen
Quizshow|Frage|Antwort|gewinnen|Fernsehen|Moderator
Tatort|Sonntag|Krimi|Kommissar|Mord|Fernsehen
Nachrichtensprecher|Fernsehen|vorlesen|abends|Anzug|Studio
Wetterbericht|Sonne|Regen|Karte|morgen|Vorhersage
Eurovision Song Contest|singen|Länder|Punkte|Europa|Musik
Schlager|Musik|Lied|mitsingen|Herz|Fernsehgarten
Luftgitarre|spielen|Rock|unsichtbar|Instrument|Hände
Boyband|Musik|Jungs|singen|tanzen|neunziger
Horrorfilm|Angst|Blut|gruselig|Kino|schreien
Zombie|tot|Gehirn|laufen|beißen|langsam
Vampir|Blut|Zähne|Nacht|beißen|Sarg
Superheld|Umhang|retten|Kräfte|fliegen|Comic
Geheimagent|Spion|Auftrag|Martini|Waffe|Undercover
Zeitmaschine|Vergangenheit|Zukunft|reisen|Gerät|zurück
Außerirdischer|Weltall|grün|Ufo|Planet|Landung
Synchronstimme|Film|Sprecher|deutsch|Schauspieler|übersetzen
Roter Teppich|Stars|laufen|Premiere|Fotografen|Stoff
Paparazzi|Fotos|Promis|verfolgen|Kamera|heimlich
Fake News|falsch|Nachricht|Lüge|Internet|wahr
Podcast|hören|reden|Folge|Mikrofon|Kopfhörer
Videokonferenz|Kamera|Arbeit|stumm|Bildschirm|Kollegen
Cookie-Banner|akzeptieren|Internet|Seite|klicken|Keks
Künstliche Intelligenz|Computer|schlau|Roboter|Chat|Maschine
Online-Shopping|Internet|kaufen|Paket|bestellen|Warenkorb
Bewertung|Sterne|fünf|Restaurant|Meinung|Kommentar
` },
{ id: "promis", name: "Promis", karten: `
Taylor Swift|Sängerin|Konzert|Tour|Fans|blond
Beyoncé|Sängerin|Jay-Z|Queen|Destiny’s Child|Halo
Michael Jackson|Moonwalk|Pop|Handschuh|Thriller|Sänger
Elvis Presley|Rock ’n’ Roll|Hüfte|Las Vegas|König|Tolle
Madonna|Pop|Sängerin|achtziger|Jungfrau|Like a Prayer
Lady Gaga|Fleischkleid|Sängerin|Poker|verrückt|Kostüm
Rihanna|Regenschirm|Sängerin|Barbados|Make-up|Diamanten
Eminem|Rapper|weiß|Detroit|blond|Slim Shady
Justin Bieber|Baby|Kanada|Teenie|Sänger|Frisur
Britney Spears|Sängerin|Schuluniform|Schlange|Pop|Glatze
Ariana Grande|Pferdeschwanz|Sängerin|hoch|Pop|klein
Billie Eilish|grün|Haare|Sängerin|weite Klamotten|Bad Guy
Snoop Dogg|Rapper|kiffen|Hund|Kalifornien|Zöpfe
Kanye West|Rapper|Yeezy|Kim|Schuhe|Ye
Kim Kardashian|Reality|Po|Schwestern|Familie|Instagram
Paris Hilton|Hotel|Erbin|blond|Hündchen|Party
Donald Trump|Präsident|USA|orange|Mauer|Milliardär
Barack Obama|Präsident|USA|erster|Yes we can|Michelle
Arnold Schwarzenegger|Terminator|Österreich|Muskeln|Gouverneur|Bodybuilder
Elon Musk|Tesla|Rakete|reich|Twitter|Mars
Mark Zuckerberg|Facebook|Meta|Internet|Gründer|Harvard
Jeff Bezos|Amazon|Glatze|reich|Pakete|Gründer
Bill Gates|Microsoft|Computer|reich|Windows|Brille
Steve Jobs|Apple|iPhone|Rollkragen|Gründer|Computer
Leonardo DiCaprio|Titanic|Oscar|Schauspieler|jung|Freundin
Brad Pitt|Schauspieler|Angelina Jolie|schön|Fight Club|blond
Angelina Jolie|Lippen|Lara Croft|Adoption|Brad Pitt|Schauspielerin
Johnny Depp|Pirat|Schauspieler|Prozess|Jack Sparrow|Hut
Tom Cruise|Mission Impossible|Stunts|Scientology|Top Gun|klein
Tom Hanks|Forrest Gump|Schauspieler|Insel|Oscar|Volleyball
Will Smith|Ohrfeige|Oscar|Bel-Air|Schauspieler|Men in Black
Dwayne Johnson|The Rock|Wrestling|Glatze|Muskeln|Schauspieler
Vin Diesel|Auto|Glatze|Fast and Furious|Familie|Schauspieler
Sylvester Stallone|Rocky|Rambo|boxen|Schauspieler|Muskeln
Keanu Reeves|Matrix|John Wick|nett|Schauspieler|Motorrad
Morgan Freeman|Stimme|Gott|Schauspieler|alt|Erzähler
Jennifer Lopez|Po|Sängerin|Ben Affleck|Latina|Bronx
Jennifer Aniston|Friends|Rachel|Brad Pitt|Frisur|Schauspielerin
Scarlett Johansson|Black Widow|Schauspielerin|Marvel|Stimme|blond
Emma Watson|Hermine|Harry Potter|Schauspielerin|England|Belle
Ryan Reynolds|Deadpool|Kanada|Blake Lively|Humor|Schauspieler
George Clooney|Kaffee|Arzt|grau|Schauspieler|Ocean’s Eleven
Marilyn Monroe|blond|Kleid|Lüftungsschacht|Kennedy|Schauspielerin
Charlie Chaplin|Stummfilm|Schnurrbart|Hut|Stock|schwarz-weiß
Oprah Winfrey|Talkshow|Fernsehen|reich|Moderatorin|Auto
Michael Jordan|Basketball|Chicago|Schuhe|23|springen
LeBron James|Basketball|Lakers|Dunk|King|NBA
Muhammad Ali|boxen|Schmetterling|Biene|Größter|Ring
Mike Tyson|Ohr|boxen|Tattoo|beißen|Tiger
Tiger Woods|Golf|Raubkatze|Loch|Schläger|Affären
Serena Williams|Tennis|Schwester|Venus|Schläger|Aufschlag
Usain Bolt|schnell|Jamaika|Sprint|hundert Meter|Blitz
Cristiano Ronaldo|Fußball|Portugal|Siu|sieben|Real Madrid
Lionel Messi|Fußball|Argentinien|Barcelona|klein|zehn
David Beckham|Fußball|Victoria|Spice Girls|England|Flanke
Prinz Harry|Meghan|rothaarig|England|Königshaus|William
Lady Diana|Prinzessin|Charles|Paris|England|Unfall
Albert Einstein|Relativitätstheorie|Zunge|Physik|Genie|Haare
Walt Disney|Micky Maus|Zeichentrick|Schloss|Freizeitpark|Film
Stephen King|Horror|Bücher|Es|Autor|Shining
Freddie Mercury|Queen|Schnurrbart|Sänger|Band|Bohemian Rhapsody
Bob Marley|Reggae|Jamaika|Dreadlocks|kiffen|Sänger
Ed Sheeran|rothaarig|Gitarre|Sänger|Shape of You|England
Shakira|Hüften|Kolumbien|Waka Waka|Sängerin|Piqué
MrBeast|YouTube|Geld|verschenken|Challenge|Videos
Gordon Ramsay|Koch|fluchen|Küche|schreien|Restaurant
Bruce Lee|Kung-Fu|gelb|Drache|kämpfen|China
Jackie Chan|Kung-Fu|Stunts|China|Rush Hour|kämpfen
` },
{ id: "memes", name: "Memes", karten: `
Rickroll|Lied|Link|achtziger|reinlegen|Never Gonna
Doge|Hund|Shiba|Kryptowährung|wow|Coin
Grumpy Cat|Katze|schlecht gelaunt|Gesicht|mürrisch|gucken
Distracted Boyfriend|umdrehen|Freundin|andere Frau|Foto|hinterherschauen
Woman Yelling at a Cat|schreien|Katze|Salat|Tisch|Frau
Hide the Pain Harold|lächeln|alt|Schmerz|Ungarn|Stockfoto
Success Kid|Baby|Faust|Strand|Erfolg|geschafft
Disaster Girl|Feuer|Haus|grinsen|Mädchen|brennen
This Is Fine|Feuer|Hund|Kaffee|alles gut|brennen
Stonks|Börse|Aktien|Pfeil|Anzug|steigen
Galaxy Brain|Gehirn|leuchten|schlau|Weltall|Stufen
Trollface|grinsen|Gesicht|ärgern|Zeichnung|schwarz-weiß
Facepalm|Hand|Stirn|Gesicht|dumm|schlagen
Side Eye|gucken|Seite|Blick|Auge|skeptisch
Nyan Cat|Regenbogen|Katze|fliegen|Weltall|Pixel
Harlem Shake|tanzen|Helm|ausrasten|Video|New York
Gangnam Style|Psy|Korea|reiten|tanzen|Sonnenbrille
Ice Bucket Challenge|Eimer|kalt|Wasser|nominieren|Spende
Mannequin Challenge|stillstehen|einfrieren|bewegen|Puppe|Video
Planking|liegen|steif|Brett|Foto|Boden
Bottle Flip|Flasche|werfen|drehen|landen|Wasser
Fidget Spinner|drehen|Finger|Spielzeug|Kugellager|Schule
Dabbing|Arm|Tanz|Ellenbogen|niesen|Pose
Area 51|Aliens|Wüste|stürmen|geheim|USA
Baby Shark|Lied|Hai|Kinder|Familie|Ohrwurm
Chuck-Norris-Witz|stark|Karate|Schauspieler|Bart|unmöglich
Deine-Mutter-Witz|beleidigen|fett|Mama|Schulhof|Spruch
Flachwitz|schlecht|lachen|Wortspiel|Papa|Niveau
Bielefeld-Verschwörung|Stadt|gibt es nicht|existieren|Theorie|Nordrhein-Westfalen
Skibidi Toilet|Klo|Kopf|singen|Serie|Kinder
Six Seven|Zahl|Hände|Schüler|Basketball|wiegen
Rizz|flirten|Charisma|Charme|Frauen|anmachen
Sigma|Alpha|einsamer Wolf|griechisch|Mann|Buchstabe
NPC|Videospiel|Figur|Nebenrolle|steuern|Roboter
Aura|Punkte|cool|minus|Ausstrahlung|Energie
Brainrot|Gehirn|TikTok|verfaulen|dumm|Italien
Red Flag|Fahne|Warnung|Dating|Farbe|Beziehung
Main Character|Hauptrolle|Film|Mittelpunkt|Held|wichtig
Delulu|verrückt|Wahnvorstellung|einbilden|Schwarm|träumen
Cringe|peinlich|fremdschämen|unangenehm|Jugendwort|schlimm
OK Boomer|alt|Generation|genervt|Eltern|jung
Karen|Manager|Frisur|beschweren|Frau|Name
Press F|Taste|Respekt|Beerdigung|Videospiel|Tastatur
Sus|verdächtig|Raumschiff|Impostor|Videospiel|abstimmen
Slay|Königin|super|Outfit|töten|abliefern
Goofy|albern|Hund|Disney|tollpatschig|Jugendwort
Ohio|Bundesstaat|USA|komisch|Amerika|seltsam
Roman Empire|Rom|Männer|denken|Antike|Kaiser
Demure|brav|achtsam|TikTok|zurückhaltend|schick
Low Taper Fade|Frisur|Haare|Friseur|Nacken|kurz
Dubai-Schokolade|Pistazie|teuer|süß|grün|Tafel
Labubu|Plüsch|Anhänger|Zähne|Hype|sammeln
Digga|Hamburg|Kumpel|Bruder|Anrede|Jugendsprache
Ehrenmann|Jugendwort|korrekt|Respekt|guter Typ|Frau
Läuft bei dir|Spruch|gut|rennen|Jugendwort|ironisch
I bims|Jugendwort|falsch|ich bin|Rechtschreibung|vong
Das crazy|verrückt|Jugendwort|Antwort|desinteressiert|krass
Gen Z|jung|Generation|Handy|2000|Buchstabe
` },
{ id: "ab18", name: "Ab 18", ab18: true, karten: `
BDSM|Abkürzung|fesseln|Schmerz|Domina|Shades of Grey
Bondage|Seil|fesseln|Knoten|Bett|binden
Fetisch|Vorliebe|Füße|Leder|Sex|erregen
Pegging|Frau|Mann|Strap-on|hinten|umgekehrt
Strap-on|umschnallen|Dildo|Gürtel|Frau|Gummi
Dildo|Spielzeug|Gummi|Penis|Vibrator|Form
Analsex|hinten|Po|Loch|Gleitgel|Arsch
Analplug|hinten|Po|Stöpsel|einführen|Spielzeug
Analkette|Kugeln|Perlen|hinten|Schnur|Po
Penisring|Mann|hart|Spielzeug|länger|Finger
Nippelklemmen|Brust|kneifen|Metall|Schmerz|Kette
Reitgerte|Pferd|schlagen|Domina|Hintern|Leder
Knebel|Mund|Ball|sprechen|stumm|Domina
Halsband|Hund|Leine|Leder|devot|Nacken
Latexanzug|Gummi|eng|glänzend|schwarz|Fetisch
Liebesschaukel|hängen|Decke|Sex|Schwerkraft|Gurte
Andreaskreuz|fesseln|Holz|Buchstabe|Studio|Bahnübergang
Sadomaso|Schmerz|Peitsche|Lust|Abkürzung|quälen
Devot|unterwürfig|gehorchen|Domina|dominant|dienen
Switch|wechseln|dominant|devot|Nintendo|beides
Aftercare|danach|kuscheln|BDSM|kümmern|reden
Keuschheitsgürtel|Schlüssel|Mittelalter|abschließen|Metall|Treue
Natursekt|pinkeln|gelb|Urin|Fetisch|trinken
Darkroom|dunkel|Club|anonym|Sex|Licht
Gloryhole|Loch|Wand|anonym|Toilette|Penis
Gangbang|viele|Männer|eine|Gruppe|Sex
Cuckold|zuschauen|Ehefrau|anderer|Mann|Hörner
Partnertausch|Swinger|Paare|wechseln|andere|Sex
Offene Beziehung|andere|erlaubt|Sex|treu|Regeln
Polyamorie|mehrere|Liebe|offen|Beziehung|Partner
Squirting|spritzen|Frau|nass|Orgasmus|Fontäne
Creampie|Sahne|Kuchen|innen|Sperma|Porno
Deepthroat|tief|Hals|blasen|schlucken|Mund
Cunnilingus|lecken|Frau|Zunge|oral|Vulva
Rimming|lecken|Po|Zunge|hinten|Hintern
Fisting|Hand|Faust|einführen|Handschuh|tief
Fingern|Hand|Frau|einführen|Klitoris|Petting
Handjob|Hand|Mann|runterholen|Penis|rubbeln
Footjob|Füße|Zehen|Penis|reiben|Fetisch
Tittenfick|Brüste|zwischen|Penis|Busen|reiben
Selbstbefriedigung|Hand|allein|masturbieren|kommen|Porno
Edging|Orgasmus|kurz davor|aufhören|hinauszögern|Rand
Multipler Orgasmus|mehrfach|kommen|Frau|Höhepunkt|nacheinander
Fake-Orgasmus|vortäuschen|spielen|Frau|stöhnen|kommen
Vorspiel|vorher|küssen|Sex|streicheln|anheizen
Petting|fummeln|ohne Sex|streicheln|Hand|anfassen
Doggystyle|hinten|Hund|Stellung|Knie|vier
Reiterstellung|oben|Pferd|Frau|sitzen|Cowgirl
Reverse Cowgirl|Rücken|umgedreht|reiten|oben|Frau
Schubkarre|Garten|Stellung|Beine|halten|Rad
Scherenstellung|Beine|Frauen|schneiden|lesbisch|Papier
Sandwich-Stellung|zwei|Mitte|Dreier|Brot|gleichzeitig
Facesitting|Gesicht|sitzen|lecken|oben|Luft
Stellungswechsel|drehen|anders|Position|Sex|umdrehen
Sex im Stehen|Wand|Stellung|hochheben|aufrecht|Beine
Duschsex|Wasser|nass|rutschen|Bad|Seife
Tantra|Indien|langsam|atmen|Massage|spirituell
Erotikmassage|Öl|nackt|Hände|Happy End|entspannen
Happy End|Massage|Schluss|Hand|Thai|Märchen
Lapdance|Schoß|tanzen|Stripclub|sitzen|Geld
Callboy|bezahlen|Mann|buchen|Frau|Escort
Escort-Service|buchen|Begleitung|bezahlen|Hotel|Dame
Webcam-Girl|Internet|live|Kamera|ausziehen|Trinkgeld
Pornodarsteller|Film|Beruf|Sex|Kamera|Schauspieler
Erotikmesse|Stand|Venus|Berlin|Halle|Sex
Sexpuppe|aufblasen|Gummi|lebensecht|Silikon|allein
Taschenmuschi|Mann|Spielzeug|Silikon|Vagina|Hand
Womanizer|Klitoris|saugen|Frau|Spielzeug|Frauenheld
Magic Wand|Zauberstab|Massage|Vibrator|Strom|Frau
Klitoris|Frau|Perle|Kitzler|Orgasmus|finden
Schamlippen|unten|Frau|Mund|Vulva|außen
Vorhaut|Beschneidung|Penis|ziehen|abschneiden|Eichel
Eichel|Baum|Penis|Spitze|Eichhörnchen|Herbst
Erektion|steif|hart|Penis|Ständer|Latte
Dauerständer|hart|Viagra|Stunden|Penis|Arzt
Sperma|Samen|weiß|schlucken|Kinder|Mann
Lusttropfen|vorher|Penis|feucht|schwanger|Flüssigkeit
Frühzünder|schnell|kommen|Sekunden|Mann|Orgasmus
Stöhnen|laut|Bett|Geräusch|Nachbarn|Orgasmus
Dick Pic|Penis|Foto|schicken|ungefragt|Handy
Sextape|filmen|Kamera|Promi|Video|veröffentlichen
Booty Call|nachts|anrufen|Sex|Handy|spontan
Cockblocker|stören|Kumpel|verhindern|flirten|Abend
Safer Sex|Kondom|schützen|Krankheit|HIV|Verhütung
Body Shot|Tequila|Bauchnabel|lecken|Salz|trinken
Sexflaute|lange|kein|Paar|Trockenzeit|Bett
Notgeil|Lust|dringend|verzweifelt|Druck|spitz
Erotikroman|Buch|lesen|Shades of Grey|Liebe|heiß
Kondom|Gummi|Verhütung|überziehen|Schutz|Packung
One-Night-Stand|einmal|Nacht|Sex|Fremder|morgens
Morgenlatte|aufwachen|hart|Penis|Mann|stehen
Walk of Shame|nach Hause|gestern|Klamotten|morgens|peinlich
Swingerclub|tauschen|Paare|Sex|Buffet|Bademantel
KitKatClub|Berlin|nackt|Techno|Latex|Schokolade
Sexparty|viele|Club|nackt|Orgie|feiern
Pornokino|Film|dunkel|Leinwand|Sitze|Männer
Stundenhotel|kurz|Zimmer|mieten|Sex|Affäre
Saunaclub|schwitzen|Bordell|Bademantel|Männer|bezahlen
Dreier|zwei|Sex|Bett|Partner|Paar
Orgie|viele|Sex|Rom|Gruppe|nackt
Vibrator|Batterie|brummen|Spielzeug|Frau|Nachttisch
Handschellen|Polizei|fesseln|Bett|Schlüssel|Handgelenk
Augenbinde|sehen|verbinden|Tuch|dunkel|Bett
Quickie|schnell|Sex|kurz|Minuten|zwischendurch
Seitensprung|fremdgehen|betrügen|Affäre|Partner|heimlich
Freundschaft plus|Sex|Beziehung|Kumpel|locker|Gefühle
Dirty Talk|reden|versaut|Bett|Worte|flüstern
Striptease|ausziehen|tanzen|Stange|Kleidung|nackt
Stripclub|Stange|tanzen|nackt|Geldscheine|Frauen
Strip-Poker|Karten|ausziehen|verlieren|nackt|Spiel
FKK-Strand|nackt|baden|Ostsee|Badehose|Sand
Nacktfoto|Handy|schicken|ausziehen|Kamera|Bild
Sexting|Handy|schreiben|Nachricht|versaut|Bilder
Telefonsex|anrufen|stöhnen|Hotline|Stimme|0190
Porno|Film|Sex|Internet|gucken|nackt
Pornobalken|Schnurrbart|Oberlippe|siebziger|Mann|Haare
Orgasmus|kommen|Höhepunkt|Sex|stöhnen|vortäuschen
G-Punkt|finden|Frau|Stelle|Buchstabe|Orgasmus
Libido|Lust|Sex|Trieb|Verlangen|Hormone
Viagra|blau|Pille|Mann|hart|Potenz
Knutschfleck|Hals|saugen|rot|küssen|Schal
Zungenkuss|Mund|küssen|feucht|Lippen|Knutschen
Kamasutra|Stellung|Indien|Buch|Sex|gelenkig
Missionarsstellung|oben|Sex|klassisch|liegen|langweilig
Löffelchenstellung|kuscheln|hinten|Seite|Besteck|liegen
Neunundsechzig|Zahl|Stellung|oral|umgekehrt|gleichzeitig
Blowjob|Mund|oral|blasen|Penis|Knie
Reizwäsche|Spitze|Unterwäsche|sexy|Dessous|Strapse
Tanga|Unterhose|Schnur|Po|knapp|String
Domina|Peitsche|Leder|streng|Sklave|Stiefel
Lack und Leder|Fetisch|glänzend|Klamotten|schwarz|Domina
Fußfetisch|Zehen|lecken|Socken|Vorliebe|Füße
Safeword|aufhören|Wort|Fesseln|vereinbaren|stopp
Rollenspiel|verkleiden|Krankenschwester|spielen|Kostüm|Polizist
Gleitgel|flutschen|Tube|feucht|Sex|glitschig
Pille danach|Apotheke|Panne|schwanger|Verhütung|Notfall
Geschlechtskrankheit|jucken|anstecken|Arzt|Sex|Tripper
Sexshop|Laden|Spielzeug|kaufen|Beate Uhse|Dildo
Rotlichtviertel|Hamburg|Prostituierte|Amsterdam|Fenster|Reeperbahn
Bordell|Puff|bezahlen|Prostituierte|Sex|Freier
Sugardaddy|alt|reich|jünger|Geld|Zucker
Toyboy|jünger|ältere|Frau|Spielzeug|Liebhaber
MILF|Mutter|heiß|älter|Abkürzung|reif
OnlyFans|Abo|nackt|Bilder|Internet|Geld
Tinder|wischen|App|Dating|Match|Flamme
Anmachspruch|flirten|Bar|Himmel|gefallen|ansprechen
Versöhnungssex|streiten|vertragen|Bett|Paar|danach
Jungfrau|erstes Mal|Sternzeichen|Sex|Maria|unberührt
Das erste Mal|Sex|entjungfern|nervös|Premiere|aufgeregt
Vasektomie|Mann|Schnitt|Samen|Kinder|Urologe
Samenspende|Becher|Bank|Kinder|Mann|Geld
Erektionsstörung|schlaff|hängen|Mann|Viagra|klappen
Intimrasur|unten|Haare|Klinge|glatt|Schamhaare
Brazilian Waxing|Haare|Wachs|reißen|Schmerz|Intimbereich
Intimpiercing|Ring|stechen|unten|Metall|Loch
Arschgeweih|Tattoo|Rücken|neunziger|Steiß|Tribal
Nippel|Brust|Warze|kalt|spitz|BH
Körbchengröße|BH|Brust|Buchstabe|messen|Doppel-D
Silikonbrüste|OP|falsch|groß|Busen|Implantat
Hodensack|Eier|Mann|hängen|Penis|Beutel
Penislänge|Zentimeter|messen|Mann|Lineal|Größe
Spanner|gucken|heimlich|Fernglas|Fenster|Voyeur
Exhibitionist|Mantel|zeigen|nackt|Park|öffnen
Mile High Club|Flugzeug|Toilette|Sex|Mitglied|hoch
Sex im Auto|Rückbank|Parkplatz|beschlagen|eng|Fahrzeug
Besenkammer|Abstellraum|Putzzeug|klein|eng|Sex
Flaschendrehen|küssen|Kreis|zeigen|Party|Glas
Wahrheit oder Pflicht|Spiel|Frage|Aufgabe|peinlich|wählen
Kopfkino|vorstellen|Fantasie|Film|Bilder|versaut
Feuchter Traum|schlafen|nachts|Bettlaken|nass|Orgasmus
Beckenboden|Muskeln|anspannen|Übung|Geburt|Kegel
Liebeskugeln|zwei|Beckenboden|Schnur|einführen|rund
Aphrodisiakum|Lust|Austern|essen|Wirkung|anregend
Nacktputzer|sauber|ausziehen|Wohnung|Lappen|Schürze
Bettgeflüster|reden|leise|danach|Kissen|Paar
` },
];
