// Eine Karte pro Zeile: Begriff | fünf gesperrte Wörter, das naheliegendste zuerst.
// Neue Karten einfach als weitere Zeile einfügen.
const STAPEL = [
{ id: "silvester", name: "Silvester & Party", karten: `
Feuerwerk|Rakete|Himmel|bunt|knallen|Mitternacht
Böller|knallen|laut|anzünden|Lunte|Silvester
Wunderkerze|Funken|anzünden|Draht|halten|sprühen
Bleigießen|schmelzen|Löffel|Wasser|Zukunft|Figur
Raclette|Käse|Pfännchen|schmelzen|Kartoffeln|Tischgrill
Konfetti|Papier|bunt|werfen|Schnipsel|Karneval
Luftschlange|Papier|pusten|Karneval|bunt|Rolle
Partyhut|Kopf|spitz|Geburtstag|aufsetzen|Gummiband
Bowle|Früchte|Schüssel|Alkohol|Kelle|Erdbeeren
Karaoke|singen|Mikrofon|Text|Bildschirm|Japan
Polonaise|Schlange|Schultern|hintereinander|tanzen|Hochzeit
Discokugel|Decke|glitzern|Spiegel|drehen|rund
Schnapsglas|klein|trinken|Shot|Tequila|zwei Zentiliter
Bierpong|Becher|Ball|werfen|Tisch|trinken
Kleeblatt|vier|grün|Glück|Wiese|Pflanze
Hufeisen|Pferd|Tür|Glück|Metall|Schmied
Nachbar|nebenan|Wand|wohnen|Haus|beschweren
Ruhestörung|laut|Polizei|Nachbar|Musik|Nacht
Heimweg|gehen|zurück|Taxi|Nacht|Bett
Gastgeber|einladen|Haus|Party|Besuch|bewirten
Nudelsalat|Mayonnaise|Schüssel|Party|Pasta|Beilage
Playlist|Lieder|Musik|Liste|abspielen|Streaming
Absacker|letzter|trinken|Abend|Glas|Bar
Junggesellenabschied|Hochzeit|Bräutigam|saufen|T-Shirts|Bauchladen
Filmriss|Erinnerung|saufen|gestern|Alkohol|vergessen
Kater|Alkohol|Kopfschmerzen|Aspirin|morgens|Tier
Konterbier|Kater|morgens|Alkohol|weitertrinken|helfen
Kotzen|übergeben|Kloschüssel|Alkohol|schlecht|Magen
Joint|kiffen|Gras|rauchen|drehen|Papers
Fressflash|kiffen|Hunger|Chips|Kühlschrank|bekifft
Dinner for One|Butler|Tiger|James|Miss Sophie|Fernsehen
Vorglühen|trinken|vorher|Alkohol|Party|zu Hause
Flunkyball|Bier|Flasche|werfen|Teams|Park
Trinkspiel|Alkohol|Regeln|Karten|Bierpong|verlieren
Jägermeister|Kräuter|Hirsch|Schnaps|grün|Shot
Afterparty|danach|weiterfeiern|Club|morgens|Musik
Happy Hour|Cocktail|billig|Bar|Uhrzeit|Getränke
Tischfeuerwerk|drinnen|Silvester|klein|Konfetti|anzünden
Mottoparty|verkleiden|Thema|Kostüm|feiern|Fasching
Schaumparty|Club|nass|weiß|Seife|Mallorca
Raucherpause|Zigarette|draußen|Kippe|kurz|Arbeit
` },
{ id: "alltag", name: "Alltag", karten: `
Staubsauger|Boden|saugen|Beutel|putzen|Teppich
Waschmaschine|Wäsche|Trommel|schleudern|sauber|Kleidung
Steckdose|Strom|Kabel|Wand|Stecker|laden
Regenschirm|nass|aufspannen|Wetter|Tropfen|Griff
Parkticket|Auto|Strafe|zahlen|Automat|Scheibe
Stau|Autobahn|stehen|Autos|warten|Verkehr
Fahrschule|Führerschein|Auto|lernen|Lehrer|Prüfung
Blitzer|schnell|Foto|Auto|Strafe|Polizei
Pfandflasche|Automat|zurück|Geld|25 Cent|leer
Kassenbon|Zettel|bezahlen|Einkauf|Quittung|Papier
Umzug|Kisten|Wohnung|tragen|neu|Freunde
Vermieter|Wohnung|Miete|Haus|Eigentümer|Kaution
Mülltrennung|gelber Sack|Papier|Tonne|Recycling|Abfall
Steuererklärung|Finanzamt|Geld|Formular|Belege|Jahr
Gehaltserhöhung|mehr|Geld|Chef|Lohn|Arbeit
Mittagspause|Arbeit|essen|Kantine|zwölf|frei
Homeoffice|zu Hause|Arbeit|Laptop|Büro|Jogginghose
Praktikant|Kaffee|Firma|lernen|jung|Büro
Drucker|Papier|Tinte|Computer|Büro|ausdrucken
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
Babysitter|Kind|aufpassen|Eltern|Abend|Geld
Spickzettel|Schule|schummeln|Prüfung|klein|abschreiben
Klassenfahrt|Schule|Bus|Jugendherberge|Lehrer|Woche
Zeugnis|Noten|Schule|Schuljahr|Papier|Lehrer
Haustier|Hund|Katze|füttern|Wohnung|Futter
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
Vollmond|rund|Nacht|Himmel|Werwolf|hell
Schneemann|Karotte|Winter|kalt|Kugeln|bauen
Aprilscherz|erster|Witz|reinlegen|Frühling|Streich
Notausgang|Tür|grün|Schild|Flucht|Feuer
Schwangerschaftstest|pinkeln|Streifen|Baby|positiv|Apotheke
Ghosting|melden|verschwinden|antworten|Date|Geist
Blind Date|treffen|unbekannt|Restaurant|sehen|verkuppeln
Korb|abblitzen|flirten|nein|flechten|ablehnen
Beziehungspause|Trennung|Zeit|Abstand|Paar|Auszeit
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
Schwiegermutter|Ehe|Frau|Drachen|Eltern|Besuch
Lästern|reden|Rücken|schlecht|Tratsch|Freundin
Fremdschämen|peinlich|andere|rot|Reality-TV|wegschauen
Sauna|schwitzen|heiß|Handtuch|nackt|Aufguss
Whirlpool|blubbern|heiß|Wasser|Wellness|Düsen
IKEA|Möbel|Schweden|aufbauen|Köttbullar|Regal
Tattoo|Haut|Nadel|stechen|Tinte|Motiv
Schnarchen|Nacht|laut|schlafen|Nase|Geräusch
Verschlafen|Wecker|zu spät|Bett|Arbeit|aufwachen
Schwarzfahren|Ticket|Bahn|Kontrolle|Strafe|Bus
Krankschreibung|Arzt|Arbeit|gelber Schein|Chef|zu Hause
Kündigung|Job|Chef|entlassen|Vertrag|Arbeit
WG-Zimmer|Mitbewohner|Studenten|Miete|Wohnung|teilen
TÜV|Auto|Plakette|prüfen|Werkstatt|zwei Jahre
Sperrmüll|Straße|abholen|Möbel|alt|wegwerfen
Rolltreppe|Kaufhaus|Stufen|fahren|hoch|stehen
Smalltalk|Wetter|reden|Gespräch|oberflächlich|Kollegen
Augenringe|müde|dunkel|Schlaf|Concealer|Gesicht
Nasenhaare|schneiden|Trimmer|rausgucken|zupfen|Opa
Fußpilz|Schwimmbad|jucken|Creme|Zehen|Dusche
` },
{ id: "essen", name: "Essen & Trinken", karten: `
Döner|Fleisch|Brot|Soße|Türkei|Spieß
Currywurst|Soße|rot|Imbiss|Pommes|Berlin
Rührei|Pfanne|Huhn|verquirlen|braten|Frühstück
Avocado|grün|Kern|Toast|Guacamole|reif
Ananas|Pizza|gelb|Hawaii|Frucht|Dose
Wassermelone|rot|Kerne|Sommer|grün|Scheibe
Banane|gelb|krumm|Affe|schälen|Frucht
Essiggurke|sauer|Glas|grün|einlegen|Spreewald
Spargel|weiß|Frühling|Stange|schälen|Hollandaise
Sauerkraut|Kohl|deutsch|Fass|Bratwurst|vergoren
Kartoffelpuffer|Apfelmus|reiben|Pfanne|Fett|braten
Bratwurst|Grill|Senf|Brötchen|Thüringen|Fleisch
Sushi|Fisch|Reis|roh|Japan|Stäbchen
Schokobrunnen|flüssig|Früchte|eintauchen|fließen|süß
Gummibärchen|süß|bunt|Tier|Tüte|kauen
Zuckerwatte|Kirmes|rosa|klebrig|Stiel|süß
Popcorn|Kino|Mais|platzen|Eimer|süß
Lebkuchen|Weihnachten|Nürnberg|Gewürze|süß|Herz
Schwarzwälder Kirschtorte|Sahne|Kuchen|Schokolade|Früchte|Süden
Butterbrezel|Bayern|Salz|Lauge|Knoten|Gebäck
Glühwein|heiß|Weihnachtsmarkt|rot|Tasse|Zimt
Espresso|klein|Kaffee|Italien|stark|Tasse
Strohhalm|trinken|Glas|saugen|Plastik|Röhrchen
Korkenzieher|Wein|Flasche|öffnen|drehen|Spirale
Trinkgeld|Kellner|Restaurant|Prozent|zahlen|extra
Vegetarier|Fleisch|Gemüse|Tiere|essen|verzichten
Tiefkühlpizza|Ofen|gefroren|Karton|faul|Käse
Käsespätzle|Schwaben|Nudeln|Zwiebeln|Allgäu|überbacken
Pizza Hawaii|Ananas|Schinken|Streit|Italien|Belag
Ketchup|rot|Tomate|Pommes|Heinz|Flasche
Nutella|Schokolade|Brot|Haselnuss|Glas|Aufstrich
Überraschungsei|Kinder|Schokolade|Spielzeug|gelb|Figur
Spaghettieis|Vanille|Erdbeersoße|Nudeln|Eisdiele|Sahne
Aperol Spritz|orange|Prosecco|Sommer|Italien|Glas
Energydrink|Red Bull|wach|Dose|Koffein|Flügel
Bubble Tea|Perlen|Strohhalm|Taiwan|Kugeln|süß
Proteinshake|Fitnessstudio|Muskeln|Pulver|Eiweiß|trinken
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
Achterbahn|Looping|schreien|Freizeitpark|schnell|Schienen
Geisterbahn|gruselig|Kirmes|Skelett|fahren|erschrecken
Riesenrad|Kirmes|hoch|drehen|Gondel|Aussicht
Autoscooter|Kirmes|rammen|fahren|Chip|Gummi
Oktoberfest|München|Bier|Zelt|Dirndl|Maß
Lederhose|Bayern|Tracht|Tier|kurz|Träger
Skilift|Berg|Schnee|Winter|Sessel|hoch
Fitnessstudio|Gewichte|trainieren|Januar|Vertrag|Muskeln
Laufband|rennen|Fitnessstudio|Stelle|Gerät|joggen
Yogamatte|Übung|rollen|Boden|entspannen|Gummi
Elfmeter|Fußball|Tor|Schuss|Punkt|Foul
Abseits|Fußball|Fahne|Linie|Regel|Stürmer
Schiedsrichter|Pfeife|Karte|Fußball|pfeifen|neutral
Bowlingkugel|Löcher|Kegel|schwer|rollen|Bahn
Minigolf|Schläger|Bahn|Loch|Ball|klein
Dartscheibe|Pfeil|werfen|Mitte|Kneipe|Punkte
Tischkicker|Fußball|Stangen|drehen|Kneipe|Figuren
Escape Room|Rätsel|eingesperrt|Schlüssel|Stunde|Gruppe
Fallschirm|springen|Flugzeug|Himmel|Leine|landen
Arschbombe|Schwimmbad|springen|spritzen|Wasser|Brett
Bademeister|Schwimmbad|Pfeife|Turm|retten|Becken
Sandburg|Strand|Eimer|Schaufel|Kinder|Meer
Lagerfeuer|Holz|Stockbrot|Gitarre|warm|Flammen
Zaubertrick|Hut|Kaninchen|Magier|Karten|verschwinden
Bauchredner|Puppe|Mund|Stimme|sprechen|Bühne
Bungee-Jumping|Seil|springen|Brücke|tief|Mut
Festival|Musik|Zelt|Bands|Camping|Sommer
Moshpit|Konzert|schubsen|Metal|Kreis|springen
Freibad|Sommer|schwimmen|Pommes|Becken|Liegewiese
Wasserrutsche|Schwimmbad|runter|nass|Röhre|schnell
Schlauchboot|paddeln|aufblasen|Gummi|See|Luft
Strandliege|Handtuch|reservieren|Sonne|Meer|Hotel
All-inclusive|Hotel|Buffet|Armband|Urlaub|umsonst
Flugmodus|Handy|Flugzeug|Internet|ausschalten|offline
Las Vegas|Casino|USA|Wüste|heiraten|Nevada
Casino|Geld|Roulette|Poker|spielen|Las Vegas
Paintball|Farbe|schießen|Kugeln|Maske|Team
` },
{ id: "medien", name: "Medien & Netz", karten: `
Influencer|Follower|Werbung|berühmt|posten|Geld
Hashtag|Raute|Zeichen|posten|Wort|Trend
Shitstorm|Internet|Kommentare|wütend|viele|Kritik
Sprachnachricht|Handy|aufnehmen|anhören|lang|Mikrofon
Familiengruppe|Chat|Tante|Nachrichten|Bilder|Handy
Autokorrektur|Handy|Wort|Fehler|falsch|schreiben
Akku|leer|Handy|laden|Strom|Prozent
Funkloch|Empfang|Handy|Netz|Land|Balken
Spoiler|verraten|Ende|Film|Serie|vorher
Werbepause|Fernsehen|Unterbrechung|Spot|Film|Toilette
Reality-TV|Kamera|Sendung|echt|peinlich|Kandidaten
Dschungelcamp|Promis|Australien|Käfer|Prüfung|Januar
Castingshow|Jury|singen|Kandidat|Talent|Fernsehen
Quizshow|Frage|Antwort|gewinnen|Fernsehen|Moderator
Tatort|Sonntag|Krimi|Kommissar|Mord|Fernsehen
Wetterbericht|Sonne|Regen|Karte|morgen|Vorhersage
Eurovision Song Contest|singen|Länder|Punkte|Europa|Musik
Schlager|Musik|Lied|mitsingen|Herz|Fernsehgarten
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
Cookie-Banner|akzeptieren|Internet|Seite|klicken|Keks
Künstliche Intelligenz|Computer|schlau|Roboter|Chat|Maschine
Online-Shopping|Internet|kaufen|Paket|bestellen|Warenkorb
TikTok|Videos|tanzen|China|App|scrollen
WhatsApp|Nachricht|grün|schreiben|Chat|Handy
Netflix|Serien|streamen|Chill|Abo|rot
Screenshot|Handy|Bildschirm|Foto|speichern|Tasten
Alexa|Amazon|Lautsprecher|Sprache|fragen|Musik
True Crime|Mord|Podcast|Fall|echt|Mörder
Pokémon|Pikachu|fangen|Karten|Ball|Ash
Mario Kart|Nintendo|Rennen|Banane|Luigi|fahren
Harry Potter|Zauberer|Hogwarts|Brille|Narbe|Voldemort
Titanic|Schiff|Eisberg|untergehen|DiCaprio|Film
SpongeBob|Schwamm|gelb|Ananas|Patrick|Meer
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
Morgan Freeman|Stimme|Gott|Schauspieler|alt|Erzähler
Scarlett Johansson|Black Widow|Schauspielerin|Marvel|Stimme|blond
Emma Watson|Hermine|Harry Potter|Schauspielerin|England|Belle
Ryan Reynolds|Deadpool|Kanada|Blake Lively|Humor|Schauspieler
George Clooney|Kaffee|Arzt|grau|Schauspieler|Ocean’s Eleven
Michael Jordan|Basketball|Chicago|Schuhe|23|springen
Mike Tyson|Ohr|boxen|Tattoo|beißen|Tiger
Tiger Woods|Golf|Raubkatze|Loch|Schläger|Affären
Usain Bolt|schnell|Jamaika|Sprint|hundert Meter|Blitz
Cristiano Ronaldo|Fußball|Portugal|Siu|sieben|Real Madrid
Lionel Messi|Fußball|Argentinien|Barcelona|klein|zehn
Albert Einstein|Relativitätstheorie|Zunge|Physik|Genie|Haare
Walt Disney|Micky Maus|Zeichentrick|Schloss|Freizeitpark|Film
Bob Marley|Reggae|Jamaika|Dreadlocks|kiffen|Sänger
Ed Sheeran|rothaarig|Gitarre|Sänger|Shape of You|England
Shakira|Hüften|Kolumbien|Waka Waka|Sängerin|Piqué
Travis Scott|Rapper|Kylie Jenner|Astroworld|Autotune|Houston
Zendaya|Spider-Man|Euphoria|Tom Holland|Dune|Schauspielerin
Robert Downey Jr.|Iron Man|Marvel|Avengers|Sherlock Holmes|Schauspieler
Heidi Klum|Model|Topmodel|Foto|Halloween|Tom Kaulitz
` },
{ id: "memes", name: "Memes", karten: `
Side Eye|gucken|Seite|Blick|Auge|skeptisch
Harlem Shake|tanzen|Helm|ausrasten|Video|New York
Gangnam Style|Psy|Korea|reiten|tanzen|Sonnenbrille
Ice Bucket Challenge|Eimer|kalt|Wasser|nominieren|Spende
Bottle Flip|Flasche|werfen|drehen|landen|Wasser
Fidget Spinner|drehen|Finger|Spielzeug|Kugellager|Schule
Dabbing|Arm|Tanz|Ellenbogen|niesen|Pose
Area 51|Aliens|Wüste|stürmen|geheim|USA
Rizz|flirten|Charisma|Charme|Frauen|anmachen
NPC|Videospiel|Figur|Nebenrolle|steuern|Roboter
Aura|Punkte|cool|minus|Ausstrahlung|Energie
Brainrot|Gehirn|TikTok|verfaulen|dumm|Italien
Red Flag|Fahne|Warnung|Dating|Farbe|Beziehung
Main Character|Hauptrolle|Film|Mittelpunkt|Held|wichtig
Cringe|peinlich|fremdschämen|unangenehm|Jugendwort|schlimm
Karen|Manager|Frisur|beschweren|Frau|Name
Sus|verdächtig|Raumschiff|Impostor|Videospiel|abstimmen
Dubai-Schokolade|Pistazie|teuer|süß|grün|Tafel
Ick|Date|eklig|Abturner|plötzlich|peinlich
Glow-up|hübscher|früher|Verwandlung|Pubertät|besser
FOMO|verpassen|Angst|Party|dabei sein|Abkürzung
Doomscrolling|Handy|Nachrichten|stundenlang|Bett|Feed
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
Penisring|Mann|hart|Spielzeug|länger|Finger
Nippelklemmen|Brust|kneifen|Metall|Schmerz|Kette
Knebel|Mund|Ball|sprechen|stumm|Domina
Halsband|Hund|Leine|Leder|devot|Nacken
Latexanzug|Gummi|eng|glänzend|schwarz|Fetisch
Liebesschaukel|hängen|Decke|Sex|Schwerkraft|Gurte
Andreaskreuz|fesseln|Holz|Buchstabe|Studio|Bahnübergang
Devot|unterwürfig|gehorchen|Domina|dominant|dienen
Keuschheitsgürtel|Schlüssel|Mittelalter|abschließen|Metall|Treue
Darkroom|dunkel|Club|anonym|Sex|Licht
Gloryhole|Loch|Wand|anonym|Toilette|Penis
Gangbang|viele|Männer|eine|Gruppe|Sex
Cuckold|zuschauen|Ehefrau|anderer|Mann|Hörner
Partnertausch|Swinger|Paare|wechseln|andere|Sex
Offene Beziehung|andere|erlaubt|Sex|treu|Regeln
Squirting|spritzen|Frau|nass|Orgasmus|Fontäne
Creampie|Sahne|Kuchen|innen|Sperma|Porno
Deepthroat|tief|Hals|blasen|schlucken|Mund
Rimming|lecken|Po|Zunge|hinten|Hintern
Fingern|Hand|Frau|einführen|Klitoris|Petting
Handjob|Hand|Mann|runterholen|Penis|rubbeln
Footjob|Füße|Zehen|Penis|reiben|Fetisch
Selbstbefriedigung|Hand|allein|masturbieren|kommen|Porno
Edging|Orgasmus|kurz davor|aufhören|hinauszögern|Rand
Multipler Orgasmus|mehrfach|kommen|Frau|Höhepunkt|nacheinander
Fake-Orgasmus|vortäuschen|spielen|Frau|stöhnen|kommen
Vorspiel|vorher|küssen|Sex|streicheln|anheizen
Doggystyle|hinten|Hund|Stellung|Knie|vier
Reiterstellung|oben|Pferd|Frau|sitzen|Cowgirl
Reverse Cowgirl|Rücken|umgedreht|reiten|oben|Frau
Scherenstellung|Beine|Frauen|schneiden|lesbisch|Papier
Facesitting|Gesicht|sitzen|lecken|oben|Luft
Tantra|Indien|langsam|atmen|Massage|spirituell
Erotikmassage|Öl|nackt|Hände|Happy End|entspannen
Happy End|Massage|Schluss|Hand|Thai|Märchen
Callboy|bezahlen|Mann|buchen|Frau|Escort
Escort|buchen|Begleitung|bezahlen|Hotel|Dame
Pornodarsteller|Film|Beruf|Sex|Kamera|Schauspieler
Erotikmesse|Stand|Venus|Berlin|Halle|Sex
Sexpuppe|aufblasen|Gummi|lebensecht|Silikon|allein
Taschenmuschi|Mann|Spielzeug|Silikon|Vagina|Hand
Womanizer|Klitoris|saugen|Frau|Spielzeug|Frauenheld
Klitoris|Frau|Perle|Kitzler|Orgasmus|finden
Schamlippen|unten|Frau|Mund|Vulva|außen
Vorhaut|Beschneidung|Penis|ziehen|abschneiden|Eichel
Eichel|Baum|Penis|Spitze|Eichhörnchen|Herbst
Erektion|steif|hart|Penis|Ständer|Latte
Sperma|Samen|weiß|schlucken|Kinder|Mann
Lusttropfen|vorher|Penis|feucht|schwanger|Flüssigkeit
Stöhnen|laut|Bett|Geräusch|Nachbarn|Orgasmus
Dick Pic|Penis|Foto|schicken|ungefragt|Handy
Sextape|filmen|Kamera|Promi|Video|veröffentlichen
Cockblocker|stören|Kumpel|verhindern|flirten|Abend
Safer Sex|Kondom|schützen|Krankheit|HIV|Verhütung
Kondom|Gummi|Verhütung|überziehen|Schutz|Packung
One-Night-Stand|einmal|Nacht|Sex|Fremder|morgens
Morgenlatte|aufwachen|hart|Penis|Mann|stehen
Walk of Shame|nach Hause|gestern|Klamotten|morgens|peinlich
Swingerclub|tauschen|Paare|Sex|Buffet|Bademantel
KitKatClub|Berlin|nackt|Techno|Latex|Schokolade
Sexparty|viele|Club|nackt|Orgie|feiern
Pornokino|Film|dunkel|Leinwand|Sitze|Männer
Saunaclub|schwitzen|Bordell|Bademantel|Männer|bezahlen
Dreier|zwei|Sex|Bett|Partner|Paar
Orgie|viele|Sex|Rom|Gruppe|nackt
Vibrator|Batterie|brummen|Spielzeug|Frau|Nachttisch
Handschellen|Polizei|fesseln|Bett|Schlüssel|Handgelenk
Quickie|schnell|Sex|kurz|Minuten|zwischendurch
Freundschaft plus|Sex|Beziehung|Kumpel|locker|Gefühle
Dirty Talk|reden|versaut|Bett|Worte|flüstern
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
Viagra|blau|Pille|Mann|hart|Potenz
Knutschfleck|Hals|saugen|rot|küssen|Schal
Zungenkuss|Mund|küssen|feucht|Lippen|Knutschen
Kamasutra|Stellung|Indien|Buch|Sex|gelenkig
Missionarsstellung|oben|Sex|klassisch|liegen|langweilig
69|Zahl|Stellung|oral|umgekehrt|gleichzeitig
Blowjob|Mund|oral|blasen|Penis|Knie
Reizwäsche|Spitze|Unterwäsche|sexy|Dessous|Strapse
Tanga|Unterhose|Schnur|Po|knapp|String
Domina|Peitsche|Leder|streng|Sklave|Stiefel
Lack und Leder|Fetisch|glänzend|Klamotten|schwarz|Domina
Fußfetisch|Zehen|lecken|Socken|Vorliebe|Füße
Safeword|aufhören|Wort|Fesseln|vereinbaren|stopp
Rollenspiel|verkleiden|Krankenschwester|spielen|Kostüm|Polizist
Gleitgel|flutschen|Tube|feucht|Sex|glitschig
Geschlechtskrankheit|jucken|anstecken|Arzt|Sex|Tripper
Sexshop|Laden|Spielzeug|kaufen|Beate Uhse|Dildo
Rotlichtviertel|Hamburg|Prostituierte|Amsterdam|Fenster|Reeperbahn
Bordell|Puff|bezahlen|Prostituierte|Sex|Freier
Sugardaddy|alt|reich|jünger|Geld|Zucker
Toyboy|jünger|ältere|Frau|Spielzeug|Liebhaber
MILF|Mutter|heiß|älter|Abkürzung|reif
OnlyFans|Abo|nackt|Bilder|Internet|Geld
Jungfrau|erstes Mal|Sternzeichen|Sex|Maria|unberührt
Samenspende|Becher|Bank|Kinder|Mann|Geld
Erektionsstörung|schlaff|hängen|Mann|Viagra|klappen
Intimrasur|unten|Haare|Klinge|glatt|Schamhaare
Brazilian Waxing|Haare|Wachs|reißen|Schmerz|Intimbereich
Intimpiercing|Ring|stechen|unten|Metall|Loch
Arschgeweih|Tattoo|Rücken|neunziger|Steiß|Tribal
Nippel|Brust|Warze|kalt|spitz|BH
Silikonbrüste|OP|falsch|groß|Busen|Implantat
Hodensack|Eier|Mann|hängen|Penis|Beutel
Spanner|gucken|heimlich|Fernglas|Fenster|Voyeur
Kopfkino|vorstellen|Fantasie|Film|Bilder|versaut
Liebeskugeln|zwei|Beckenboden|Schnur|einführen|rund
` },
];
