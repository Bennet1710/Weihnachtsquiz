
// ==========================================
// WEIHNACHTSQUIZ – FRAGENPOOL
// 100 Fragen, 3 Schwierigkeitsstufen
// ==========================================

const questions = [

    // --------------------
    // LEICHT – 34 FRAGEN
    // --------------------

    { difficulty: "Leicht", category: "Traditionen", question: "An welchem Datum ist Heiligabend in Deutschland?", answers: ["6. Dezember", "24. Dezember", "25. Dezember", "31. Dezember"], correct: 1 },

    { difficulty: "Leicht", category: "Traditionen", question: "Wie viele Türchen hat ein klassischer Adventskalender?", answers: ["12", "20", "24", "31"], correct: 2 },

    { difficulty: "Leicht", category: "Weihnachtswissen", question: "Wie heißt das Rentier mit der roten Nase?", answers: ["Rudolph", "Donner", "Blitz", "Comet"], correct: 0 },

    { difficulty: "Leicht", category: "Traditionen", question: "Was stellen viele Familien zu Weihnachten auf?", answers: ["Einen Osterstrauch", "Einen Weihnachtsbaum", "Einen Maibaum", "Einen Kürbis"], correct: 1 },

    { difficulty: "Leicht", category: "Musik", question: "Welches Lied beginnt mit den Worten „Stille Nacht“?", answers: ["O Tannenbaum", "Jingle Bells", "Stille Nacht, heilige Nacht", "Alle Jahre wieder"], correct: 2 },

    { difficulty: "Leicht", category: "Traditionen", question: "Was wird am 6. Dezember gefeiert?", answers: ["Nikolaustag", "Silvester", "Ostern", "Erntedank"], correct: 0 },

    { difficulty: "Leicht", category: "Weihnachtswissen", question: "Welche Farbe hat die klassische Kleidung des Weihnachtsmanns?", answers: ["Blau", "Rot", "Lila", "Gelb"], correct: 1 },

    { difficulty: "Leicht", category: "Essen", question: "Welches Gebäck ist besonders typisch für die Weihnachtszeit?", answers: ["Lebkuchen", "Berliner", "Croissants", "Baguette"], correct: 0 },

    { difficulty: "Leicht", category: "Filme", question: "Wie heißt der grüne Weihnachtsmuffel aus einem bekannten Weihnachtsfilm?", answers: ["Shrek", "Grinch", "Hulk", "Yoda"], correct: 1 },

    { difficulty: "Leicht", category: "Traditionen", question: "Wie viele Kerzen hat ein klassischer Adventskranz?", answers: ["Zwei", "Drei", "Vier", "Fünf"], correct: 2 },

    { difficulty: "Leicht", category: "Weihnachtswissen", question: "In welcher Jahreszeit feiern wir Weihnachten in Deutschland?", answers: ["Frühling", "Sommer", "Herbst", "Winter"], correct: 3 },

    { difficulty: "Leicht", category: "Essen", question: "Welches Gewürz ist typisch für viele Weihnachtsplätzchen?", answers: ["Zimt", "Dill", "Koriandergrün", "Schnittlauch"], correct: 0 },

    { difficulty: "Leicht", category: "Traditionen", question: "Was legen Kinder in Deutschland häufig vor die Tür, damit der Nikolaus etwas hineinlegt?", answers: ["Einen Schuh oder Stiefel", "Einen Teller", "Einen Hut", "Einen Rucksack"], correct: 0 },

    { difficulty: "Leicht", category: "Musik", question: "Welches Instrument hört man häufig in Weihnachtsliedern?", answers: ["Saxofon", "Glockenspiel", "E-Gitarre", "Mundharmonika"], correct: 1 },

    { difficulty: "Leicht", category: "Weihnachtswissen", question: "Wie nennt man den Abend des 24. Dezember?", answers: ["Nikolausabend", "Heiligabend", "Silvesterabend", "Adventsabend"], correct: 1 },

    { difficulty: "Leicht", category: "Filme", question: "In welchem Film wird Kevin an Weihnachten zu Hause vergessen?", answers: ["Kevin – Allein zu Haus", "Der Polarexpress", "Elf", "Der Grinch"], correct: 0 },

    { difficulty: "Leicht", category: "Traditionen", question: "Was hängt man häufig an einen Weihnachtsbaum?", answers: ["Ostereier", "Christbaumkugeln", "Luftballons", "Muscheln"], correct: 1 },

    { difficulty: "Leicht", category: "Essen", question: "Welches heiße Getränk ist auf Weihnachtsmärkten besonders beliebt?", answers: ["Glühwein", "Eistee", "Cola", "Milchshake"], correct: 0 },

    { difficulty: "Leicht", category: "Weihnachtswissen", question: "Wie heißt der Helfer des Weihnachtsmanns, der in vielen Geschichten Geschenke herstellt?", answers: ["Wichtel", "Piraten", "Ritter", "Zauberer"], correct: 0 },

    { difficulty: "Leicht", category: "Traditionen", question: "Welcher Tag ist der erste Weihnachtstag?", answers: ["24. Dezember", "25. Dezember", "26. Dezember", "31. Dezember"], correct: 1 },

    { difficulty: "Leicht", category: "Filme", question: "Wie heißt der Zug im Film „Der Polarexpress“?", answers: ["Weihnachtszug", "Polarexpress", "Nordstern-Express", "Eisbahn-Express"], correct: 1 },

    { difficulty: "Leicht", category: "Weihnachtswissen", question: "Welches Tier zieht in vielen Geschichten den Schlitten des Weihnachtsmanns?", answers: ["Pferde", "Rentiere", "Kamele", "Esel"], correct: 1 },

    { difficulty: "Leicht", category: "Musik", question: "Welches Weihnachtslied enthält die Aufforderung, einen Tannenbaum zu loben?", answers: ["O Tannenbaum", "Last Christmas", "Jingle Bells", "Leise rieselt der Schnee"], correct: 0 },

    { difficulty: "Leicht", category: "Traditionen", question: "Wie viele Weihnachtstage werden in Deutschland üblicherweise gefeiert?", answers: ["Einen", "Zwei", "Drei", "Vier"], correct: 1 },

    { difficulty: "Leicht", category: "Essen", question: "Was wird häufig aus Teig ausgestochen und anschließend gebacken?", answers: ["Weihnachtsplätzchen", "Kartoffelsalat", "Bratensoße", "Puddingpulver"], correct: 0 },

    { difficulty: "Leicht", category: "Weihnachtswissen", question: "Was fällt im Winter manchmal vom Himmel und bleibt als weiße Schicht liegen?", answers: ["Sand", "Schnee", "Blätter", "Staub"], correct: 1 },

    { difficulty: "Leicht", category: "Traditionen", question: "Was befindet sich häufig ganz oben auf einem Weihnachtsbaum?", answers: ["Ein Stern", "Ein Schuh", "Ein Apfel", "Eine Uhr"], correct: 0 },

    { difficulty: "Leicht", category: "Filme", question: "Welche Figur versucht in „Kevin – Allein zu Haus“ in das Haus einzubrechen?", answers: ["Zwei Einbrecher", "Ein Zauberer", "Ein Polizist", "Ein Weihnachtsmann"], correct: 0 },

    { difficulty: "Leicht", category: "Weihnachtswissen", question: "Wie nennt man die kleinen Helfer des Weihnachtsmanns häufig?", answers: ["Wichtel", "Trolle", "Drachen", "Riesen"], correct: 0 },

    { difficulty: "Leicht", category: "Musik", question: "Welches englische Weihnachtslied ist für seinen klingenden Refrain bekannt?", answers: ["Jingle Bells", "Yesterday", "Imagine", "Wonderwall"], correct: 0 },

    { difficulty: "Leicht", category: "Traditionen", question: "Wie nennt man die vier Sonntage vor Weihnachten?", answers: ["Fastenzeit", "Adventszeit", "Osterzeit", "Erntezeit"], correct: 1 },

    { difficulty: "Leicht", category: "Essen", question: "Welche Nuss wird häufig in der Weihnachtsbäckerei verwendet?", answers: ["Haselnuss", "Kokosnuss", "Erdnuss", "Macadamia"], correct: 0 },

    { difficulty: "Leicht", category: "Weihnachtswissen", question: "Wie nennt man die Krippe mit Figuren, die häufig zu Weihnachten aufgestellt wird?", answers: ["Weihnachtskrippe", "Vogelhaus", "Puppenhaus", "Schneekugel"], correct: 0 },

    { difficulty: "Leicht", category: "Traditionen", question: "Was wünschen sich Menschen häufig gegenseitig zu Weihnachten?", answers: ["Frohe Weihnachten", "Guten Rutsch im Sommer", "Frohe Ostern", "Schönen Herbst"], correct: 0 },


    // --------------------
    // MITTEL – 33 FRAGEN
    // --------------------

    { difficulty: "Mittel", category: "Geschichte", question: "In welchem Land entstand der Brauch, geschmückte Weihnachtsbäume im Haus aufzustellen?", answers: ["Deutschland", "Spanien", "Kanada", "Griechenland"], correct: 0 },

    { difficulty: "Mittel", category: "Internationale Bräuche", question: "In welchem Land bringt traditionell die Figur La Befana am Dreikönigstag Geschenke?", answers: ["Italien", "Norwegen", "Japan", "Irland"], correct: 0 },

    { difficulty: "Mittel", category: "Filme", question: "Wie heißt der Junge im Film „Der Polarexpress“?", answers: ["Er bekommt keinen Namen", "Peter", "Charlie", "Michael"], correct: 0 },

    { difficulty: "Mittel", category: "Musik", question: "Wer veröffentlichte das Lied „Last Christmas“ mit seiner Band Wham!?", answers: ["George Michael", "Elton John", "David Bowie", "Phil Collins"], correct: 0 },

    { difficulty: "Mittel", category: "Geschichte", question: "In welchem Jahrhundert wurde „Stille Nacht, heilige Nacht“ erstmals aufgeführt?", answers: ["17. Jahrhundert", "18. Jahrhundert", "19. Jahrhundert", "20. Jahrhundert"], correct: 2 },

    { difficulty: "Mittel", category: "Internationale Bräuche", question: "In welchem Land ist es eine bekannte Weihnachtstradition, an Heiligabend KFC zu essen?", answers: ["Japan", "Frankreich", "Brasilien", "Schweden"], correct: 0 },

    { difficulty: "Mittel", category: "Essen", question: "Aus welchem Land stammt der Panettone ursprünglich?", answers: ["Italien", "Deutschland", "Dänemark", "Polen"], correct: 0 },

    { difficulty: "Mittel", category: "Geschichte", question: "Wer schrieb die Erzählung „Eine Weihnachtsgeschichte“ mit Ebenezer Scrooge?", answers: ["Charles Dickens", "Mark Twain", "Victor Hugo", "Oscar Wilde"], correct: 0 },

    { difficulty: "Mittel", category: "Internationale Bräuche", question: "Wie heißt die Weihnachtsfigur in den Niederlanden, die traditionell bereits im November ankommt?", answers: ["Sinterklaas", "Krampus", "Joulupukki", "Befana"], correct: 0 },

    { difficulty: "Mittel", category: "Musik", question: "Aus welchem Jahrzehnt stammt Whams „Last Christmas“?", answers: ["1960er", "1970er", "1980er", "1990er"], correct: 2 },

    { difficulty: "Mittel", category: "Filme", question: "In welcher Stadt spielt ein großer Teil von „Kevin – Allein in New York“?", answers: ["Chicago", "New York", "Boston", "Los Angeles"], correct: 1 },

    { difficulty: "Mittel", category: "Weihnachtswissen", question: "Wie heißt der 26. Dezember in Deutschland?", answers: ["Zweiter Weihnachtstag", "Nikolaustag", "Silvester", "Dreikönigstag"], correct: 0 },

    { difficulty: "Mittel", category: "Internationale Bräuche", question: "Wie heißt die finnische Bezeichnung für den Weihnachtsmann?", answers: ["Joulupukki", "Sinterklaas", "Père Noël", "Babbo Natale"], correct: 0 },

    { difficulty: "Mittel", category: "Geschichte", question: "In welcher Stadt wurde „Stille Nacht, heilige Nacht“ erstmals aufgeführt?", answers: ["Oberndorf bei Salzburg", "Wien", "Berlin", "München"], correct: 0 },

    { difficulty: "Mittel", category: "Filme", question: "Wie heißt die Hauptfigur in „Der Grinch“?", answers: ["Grinch", "Gizmo", "Gandalf", "Gollum"], correct: 0 },

    { difficulty: "Mittel", category: "Essen", question: "Welches Gewürz wird aus der getrockneten Rinde eines Baumes gewonnen und häufig zu Weihnachten verwendet?", answers: ["Zimt", "Muskat", "Kardamom", "Vanille"], correct: 0 },

    { difficulty: "Mittel", category: "Internationale Bräuche", question: "Wie heißt die schwedische Tradition, am 13. Dezember das Luciafest zu feiern?", answers: ["Luciafest", "Mittsommer", "Walpurgisnacht", "Julfest"], correct: 0 },

    { difficulty: "Mittel", category: "Musik", question: "Wer sang den Weihnachtshit „All I Want for Christmas Is You“?", answers: ["Mariah Carey", "Adele", "Madonna", "Celine Dion"], correct: 0 },

    { difficulty: "Mittel", category: "Geschichte", question: "Welcher britische Autor schrieb „Der kleine Lord“?", answers: ["Frances Hodgson Burnett", "Charles Dickens", "J. R. R. Tolkien", "Lewis Carroll"], correct: 0 },

    { difficulty: "Mittel", category: "Weihnachtswissen", question: "Welcher Feiertag wird in vielen christlichen Kirchen am 6. Januar gefeiert?", answers: ["Erscheinung des Herrn", "Pfingsten", "Karfreitag", "Erntedank"], correct: 0 },

    { difficulty: "Mittel", category: "Filme", question: "Wie heißt der Engel, der George Bailey in „Ist das Leben nicht schön?“ hilft?", answers: ["Clarence", "Gabriel", "Michael", "Raphael"], correct: 0 },

    { difficulty: "Mittel", category: "Internationale Bräuche", question: "Wie heißt der Weihnachtsmann auf Französisch?", answers: ["Père Noël", "Santa Klaus", "Joulupukki", "Sinterklaas"], correct: 0 },

    { difficulty: "Mittel", category: "Essen", question: "Welche Frucht steckt traditionell häufig in einem britischen Christmas Pudding?", answers: ["Trockenfrüchte", "Wassermelone", "Erdbeeren", "Bananen"], correct: 0 },

    { difficulty: "Mittel", category: "Geschichte", question: "Welcher deutsche Komponist schrieb das Weihnachtsoratorium?", answers: ["Johann Sebastian Bach", "Ludwig van Beethoven", "Richard Wagner", "Johannes Brahms"], correct: 0 },

    { difficulty: "Mittel", category: "Internationale Bräuche", question: "Wie heißt die isländische Gruppe von 13 Weihnachtsgesellen?", answers: ["Jólasveinar", "Trollkönige", "Nissekinder", "Wintergeister"], correct: 0 },

    { difficulty: "Mittel", category: "Filme", question: "In welchem Film spielt ein Junge namens Buddy die Hauptrolle und glaubt, ein Elf zu sein?", answers: ["Elf", "Der Grinch", "Santa Clause", "Arthur Weihnachtsmann"], correct: 0 },

    { difficulty: "Mittel", category: "Weihnachtswissen", question: "Wie nennt man die Zeit zwischen Weihnachten und dem Dreikönigstag traditionell?", answers: ["Rauhnächte", "Hundstage", "Eisheilige", "Sommersonnenwende"], correct: 0 },

    { difficulty: "Mittel", category: "Musik", question: "Welches Weihnachtslied wurde ursprünglich auf Englisch als „O Holy Night“ bekannt?", answers: ["Oh heilige Nacht", "Leise rieselt der Schnee", "O Tannenbaum", "Kling, Glöckchen"], correct: 0 },

    { difficulty: "Mittel", category: "Geschichte", question: "Welcher Erfinder wird häufig mit der kommerziellen Verbreitung elektrischer Weihnachtsbaumbeleuchtung verbunden?", answers: ["Edward H. Johnson", "Thomas Edison", "Alexander Graham Bell", "Nikola Tesla"], correct: 0 },

    { difficulty: "Mittel", category: "Internationale Bräuche", question: "In welchem Land wird Weihnachten am 7. Januar von vielen orthodoxen Christen gefeiert?", answers: ["Russland", "Deutschland", "Mexiko", "Australien"], correct: 0 },

    { difficulty: "Mittel", category: "Essen", question: "Wie heißt das deutsche Weihnachtsgebäck aus schwerem Hefeteig mit Trockenfrüchten?", answers: ["Christstollen", "Brezel", "Biskuitrolle", "Baumkuchen"], correct: 0 },

    { difficulty: "Mittel", category: "Filme", question: "Wer spielt den Weihnachtsmann im Film „Santa Clause – Eine schöne Bescherung“?", answers: ["Tim Allen", "Jim Carrey", "Robin Williams", "Tom Hanks"], correct: 0 },

    { difficulty: "Mittel", category: "Weihnachtswissen", question: "Welche Pflanze wird traditionell mit einem Kuss unter ihren Zweigen verbunden?", answers: ["Mistel", "Efeu", "Hortensie", "Lavendel"], correct: 0 },


    // --------------------
    // SCHWER – 33 FRAGEN
    // --------------------

    { difficulty: "Schwer", category: "Geschichte", question: "In welchem Jahr wurde „Stille Nacht, heilige Nacht“ erstmals öffentlich aufgeführt?", answers: ["1818", "1825", "1840", "1805"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Wer verfasste den Text von „Stille Nacht, heilige Nacht“?", answers: ["Joseph Mohr", "Franz Xaver Gruber", "Joseph Haydn", "Felix Mendelssohn"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Wer komponierte die ursprüngliche Melodie von „Stille Nacht, heilige Nacht“?", answers: ["Franz Xaver Gruber", "Joseph Mohr", "Johann Sebastian Bach", "Franz Schubert"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt die mexikanische Tradition, bei der in den Tagen vor Weihnachten die Herbergssuche von Maria und Josef nachgestellt wird?", answers: ["Las Posadas", "Día de Muertos", "La Tomatina", "Quinceañera"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "In welchem Jahr veröffentlichte Charles Dickens „Eine Weihnachtsgeschichte“?", answers: ["1843", "1859", "1818", "1872"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt die katalanische Weihnachtsfigur, die Geschenke „ausscheidet“?", answers: ["Caga Tió", "El Toro", "La Befana", "Krampus"], correct: 0 },

    { difficulty: "Schwer", category: "Musik", question: "In welchem Jahr erschien Whams „Last Christmas“?", answers: ["1984", "1979", "1991", "1989"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welcher US-Präsident war der erste, der einen Weihnachtsbaum im Weißen Haus aufstellen ließ?", answers: ["Benjamin Harrison", "Abraham Lincoln", "Theodore Roosevelt", "George Washington"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt der griechische Weihnachtsbrauch, bei dem kleine Schiffe geschmückt werden?", answers: ["Karavaki", "Jólabókaflóð", "Las Posadas", "Simbang Gabi"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welcher deutsche Ort ist besonders für seine lange Tradition der erzgebirgischen Holzkunst bekannt?", answers: ["Seiffen", "Rothenburg ob der Tauber", "Lübeck", "Bamberg"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt die philippinische Tradition einer Reihe von neun frühmorgendlichen Weihnachtsmessen?", answers: ["Simbang Gabi", "Las Posadas", "Jólabókaflóð", "Luciafest"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welcher britische König hielt 1932 die erste königliche Weihnachtsansprache im Radio?", answers: ["George V.", "George VI.", "Edward VIII.", "Henry VIII."], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Was bedeutet das isländische Wort „Jólabókaflóð“ sinngemäß?", answers: ["Weihnachtsbuchflut", "Wintersonnenwende", "Schneefest", "Geschenkewoche"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welcher Maler schuf das berühmte Gemälde „Die Anbetung der Hirten“ von 1622?", answers: ["Gerard van Honthorst", "Rembrandt", "Claude Monet", "Vincent van Gogh"], correct: 0 },

    { difficulty: "Schwer", category: "Musik", question: "Welcher Komponist schrieb das Ballett „Der Nussknacker“?", answers: ["Pjotr Iljitsch Tschaikowski", "Igor Strawinsky", "Sergei Rachmaninow", "Frédéric Chopin"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "In welchem Jahr wurde das Weihnachtsoratorium von Johann Sebastian Bach erstmals aufgeführt?", answers: ["1734", "1701", "1750", "1802"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt der italienische Weihnachtskuchen, der traditionell eine kuppelförmige Gestalt hat?", answers: ["Panettone", "Cannoli", "Tiramisu", "Panna Cotta"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welcher US-amerikanische Cartoonist zeichnete die berühmte Coca-Cola-Weihnachtswerbung mit dem Weihnachtsmann ab den 1930er-Jahren?", answers: ["Haddon Sundblom", "Walt Disney", "Norman Rockwell", "Charles Schulz"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt der walisische Brauch, bei dem eine geschmückte Pferdeschädel-Figur von Haus zu Haus getragen wird?", answers: ["Mari Lwyd", "Hogmanay", "Wassailing", "Yule Goat"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welcher Autor schrieb das Gedicht „A Visit from St. Nicholas“, das mit „'Twas the night before Christmas“ beginnt?", answers: ["Clement Clarke Moore", "Edgar Allan Poe", "Walt Whitman", "Robert Frost"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt die schwedische Weihnachtsziege, die häufig aus Stroh hergestellt wird?", answers: ["Gävlebocken", "Joulupukki", "Tomte", "Befana"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welches Land schenkt der Stadt London jedes Jahr einen Weihnachtsbaum für den Trafalgar Square?", answers: ["Norwegen", "Schweden", "Dänemark", "Finnland"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt der griechische Weihnachtskobold, der der Sage nach in der Weihnachtszeit sein Unwesen treibt?", answers: ["Kallikantzaros", "Krampus", "Nisse", "Trollkönig"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welcher berühmte Physiker erhielt 1931 einen Nobelpreis und hielt 1930 eine Weihnachtsansprache im Radio?", answers: ["Albert Einstein", "Niels Bohr", "Max Planck", "Erwin Schrödinger"], correct: 2 },

    { difficulty: "Schwer", category: "Musik", question: "Wer komponierte die Musik zum Ballett „Der Nussknacker“?", answers: ["Pjotr Iljitsch Tschaikowski", "Antonio Vivaldi", "Gustav Mahler", "Claude Debussy"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "In welchem Jahr wurde das Lied „Jingle Bells“ veröffentlicht?", answers: ["1857", "1901", "1818", "1920"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt der Weihnachtsmann in Island?", answers: ["Jólasveinn", "Père Noël", "Sinterklaas", "Ded Moroz"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welcher römische Kaiser wird mit der Festlegung des 25. Dezember als Datum des Weihnachtsfestes in Verbindung gebracht?", answers: ["Konstantin", "Nero", "Augustus", "Trajan"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "Wie heißt der russische Wintervater, der traditionell zu Neujahr Geschenke bringt?", answers: ["Ded Moroz", "Sinterklaas", "Joulupukki", "Père Noël"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welche Organisation nahm das Lied „Stille Nacht“ 2011 in ihr immaterielles Kulturerbe auf?", answers: ["UNESCO", "NATO", "WHO", "Europäische Zentralbank"], correct: 0 },

    { difficulty: "Schwer", category: "Internationale Bräuche", question: "In welcher Stadt findet der berühmte Christkindlesmarkt statt?", answers: ["Nürnberg", "Hamburg", "Dresden", "Köln"], correct: 0 },

    { difficulty: "Schwer", category: "Geschichte", question: "Welcher englische König verbot im 17. Jahrhundert zeitweise öffentliche Weihnachtsfeiern in England?", answers: ["Oliver Cromwell", "Heinrich VIII.", "Richard Löwenherz", "Jakob II."], correct: 0 },

    { difficulty: "Schwer", category: "Weihnachtswissen", question: "Wie nennt man den Sonntag, der dem 24. Dezember unmittelbar vorausgeht, wenn er auf einen Sonntag fällt?", answers: ["Vierter Advent", "Totensonntag", "Erntedank", "Pfingstsonntag"], correct: 0 }

];


// ==========================================
// ZUFALLSAUSWAHL
// ==========================================

const QUESTIONS_PER_DIFFICULTY = 10;
const TOTAL_QUESTIONS = 30;

function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function createRound() {
    const easy = shuffle(
        questions.filter(q => q.difficulty === "Leicht")
    ).slice(0, QUESTIONS_PER_DIFFICULTY);

    const medium = shuffle(
        questions.filter(q => q.difficulty === "Mittel")
    ).slice(0, QUESTIONS_PER_DIFFICULTY);

    const hard = shuffle(
        questions.filter(q => q.difficulty === "Schwer")
    ).slice(0, QUESTIONS_PER_DIFFICULTY);

    return shuffle([...easy, ...medium, ...hard]);
}


// ==========================================
// SPIELSTEUERUNG
// ==========================================

let roundQuestions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number");
const scoreText = document.getElementById("score");
const questionText = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progress-bar");

// Anzeige für Schwierigkeitsgrad und Thema
const difficultyBadge = document.createElement("div");
difficultyBadge.className = "difficulty-badge";
questionText.parentNode.insertBefore(difficultyBadge, questionText);

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);


function showScreen(screen) {
    startScreen.classList.remove("active");
    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");

    screen.classList.add("active");
}


function startQuiz() {
    currentQuestion = 0;
    score = 0;

    // Bei jedem Start neue Fragen zusammenstellen
    roundQuestions = createRound();

    showScreen(quizScreen);
    showQuestion();
}


function showQuestion() {
    answered = false;

    const q = roundQuestions[currentQuestion];

    questionNumber.textContent =
        `Frage ${currentQuestion + 1} von ${TOTAL_QUESTIONS}`;

    scoreText.textContent = `Punkte: ${score}`;

    questionText.textContent = q.question;

    difficultyBadge.textContent =
        `${q.difficulty} · ${q.category}`;

    difficultyBadge.className =
        `difficulty-badge ${q.difficulty.toLowerCase()}`;

    feedback.textContent = "";
    nextBtn.classList.add("hidden");

    progressBar.style.width =
        `${(currentQuestion / TOTAL_QUESTIONS) * 100}%`;

    answersContainer.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersContainer.appendChild(button);
    });
}


function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const correct = roundQuestions[currentQuestion].correct;
    const buttons = answersContainer.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correct) {
            button.style.background =
                "linear-gradient(135deg, #287a45, #174b2c)";
            button.style.borderColor = "#e8c879";
        } else if (index === selected) {
            button.style.background =
                "linear-gradient(135deg, #a52a2a, #701b24)";
        }
    });

    if (selected === correct) {
        score++;
        feedback.textContent = "🎉 Richtig! Sehr gut!";
    } else {
        feedback.textContent =
            `Leider falsch! Richtig wäre: ${roundQuestions[currentQuestion].answers[correct]}`;
    }

    scoreText.textContent = `Punkte: ${score}`;

    nextBtn.classList.remove("hidden");

    if (currentQuestion === TOTAL_QUESTIONS - 1) {
        nextBtn.textContent = "Ergebnis anzeigen";
    } else {
        nextBtn.textContent = "Nächste Frage";
    }
}


function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < TOTAL_QUESTIONS) {
        showQuestion();
    } else {
        showResult();
    }
}


function showResult() {
    showScreen(resultScreen);

    document.getElementById("final-score").textContent =
        `Ihr habt ${score} von ${TOTAL_QUESTIONS} Punkten erreicht!`;

    let message = "";

    if (score === TOTAL_QUESTIONS) {
        message = "Unglaublich! Ihr seid echte Weihnachtsprofis! 🏆";
    } else if (score >= 24) {
        message = "Fantastisch! Ihr kennt euch wirklich hervorragend aus! 🎄";
    } else if (score >= 18) {
        message = "Richtig stark! Ihr habt einiges an Weihnachtswissen! 🎅";
    } else if (score >= 12) {
        message = "Gar nicht schlecht! Da steckt Weihnachtswissen drin!";
    } else {
        message = "Da geht noch was! Vielleicht klappt es in der nächsten Runde besser! 😄";
    }

    document.getElementById("result-message").textContent = message;
    progressBar.style.width = "100%";
}


function restartQuiz() {
    nextBtn.textContent = "Weiter";
    startQuiz();
}
