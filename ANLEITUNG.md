# smaczneGO!: So kommt die App auf dein iPhone

Die App ist eine Web-App. Sie liegt kostenlos bei GitHub und wird vom iPhone wie eine normale App gestartet. Deine Daten (Plan, Häkchen, Einstellungen) bleiben nur auf deinem iPhone.

## Dateien

| Datei | Wofür |
|---|---|
| `index.html` | Die ganze App inkl. Rezepte |
| `manifest.webmanifest` | Name und Icon für den Home-Bildschirm |
| `sw.js` | Damit die App auch offline startet |
| `bilder.js` | Die gezeichneten Teller-Bilder zu jedem Gericht |
| `angebote.json` | Angebote der Woche (Lidl, Aldi Süd, REWE in Köln) und neue Gerichte. Wird jede Woche neu erstellt |
| `angebote_holen.py` | Hilfsprogramm, mit dem Claude die Prospekt-Angebote ausliest |
| `icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | App-Icons (Teller-Gesicht) |

## Schritt 1: GitHub-Konto anlegen (5 Min.)

1. Öffne **github.com** und tippe auf **Sign up**.
2. E-Mail, Passwort und Benutzername eingeben (z. B. `rafael-kocht`), E-Mail bestätigen.
3. Den kostenlosen Plan (**Free**) wählen.

## Schritt 2: Ein leeres Repository erstellen (2 Min.)

1. Oben rechts auf **+** und dann auf **New repository** tippen.
2. Name: `essensplan`
3. **Public** auswählen. Das ist nötig für kostenloses GitHub Pages. Ins Repository kommt nur der Code, keine persönlichen Daten.
4. Haken bei **Add a README file** setzen und auf **Create repository** tippen.
5. Schick mir hier im Chat den Link, z. B. `github.com/rafael-kocht/essensplan`.

## Schritt 3: Ich lade den Code hoch

Mit dem Link verbinde ich dein Repository mit dieser Sitzung und lade alle Dateien hoch. Du musst dafür nichts tun, außer den Zugriff zu bestätigen, falls GitHub fragt.

Alternativ ohne mich: im Repository **Add file → Upload files** antippen, alle Dateien aus diesem Ordner hineinziehen und auf **Commit changes** tippen.

## Schritt 4: GitHub Pages einschalten (1 Min.)

1. Im Repository auf **Settings** und dann links auf **Pages**.
2. Unter **Branch**: `main` und `/ (root)` auswählen und auf **Save** tippen.
3. Nach 1–2 Minuten erscheint oben die Adresse, z. B. `https://rafael-kocht.github.io/essensplan/`.

## Schritt 5: Aufs iPhone holen (1 Min.)

1. Die Adresse in **Safari** öffnen. Es muss Safari sein, nicht Chrome.
2. Unten auf **Teilen** tippen (Quadrat mit Pfeil nach oben).
3. Nach unten scrollen und **Zum Home-Bildschirm** antippen, dann **Hinzufügen**.
4. Fertig: Das Icon mit dem Kochtopf ist auf deinem Home-Bildschirm. Die App startet im Vollbild ohne Safari-Leiste.

## Schritt 6: Benutzen

1. **Familie** (unten rechts): Alter der Kinder und deinen Tagesbedarf eintragen, freitags kochen ein- oder ausschalten, Cheat-Mahlzeit wählen.
2. **Woche**: Der Plan steht. Mit dem Pfeil-Knopf tauschst du ein Gericht. Es wird dann für den ganzen Kochblock getauscht, weil es zusammen gekocht wird.
3. **Einkauf**: Liste für Montag bzw. Donnerstag, im Laden abhaken. „Kopieren“ für Notizen oder WhatsApp.
4. **Prep**: Am Kochtag Schritt für Schritt abhaken.
5. **Rezepte**: Lieblinge markieren (werden öfter geplant) oder Gerichte ausschließen.
6. Jeden Montag: In der Woche erscheint „Neuen Plan erstellen“.

## Änderungen später

Sag mir einfach, was du ändern willst, z. B. neue Rezepte oder Frühstück. Ich passe den Code an und lade ihn hoch. Beim nächsten Öffnen der App (mit Internet) ist die neue Version da.

## Jede Woche: neue Angebote

1. Claude liest vor jeder neuen Woche die Angebote von Lidl, Aldi Süd und REWE in Köln aus und stellt passende Gerichte zusammen.
2. Du bekommst eine neue Datei `angebote.json`.
3. Auf GitHub im Repository auf **Add file**, dann **Upload files** klicken, die Datei hineinziehen und auf **Commit changes** klicken. Die alte Datei wird dabei ersetzt.
4. Nach 1–2 Minuten zeigt die App die neuen Angebote. In der App auf „nächste Woche“ blättern und den Plan erstellen.

## Wichtig zu wissen

- Die Daten liegen nur auf dem iPhone. Wenn du die App vom Home-Bildschirm löschst, sind Plan und Häkchen weg. Die Rezepte bleiben, die sind in der App.
- Kalorien sind Schätzwerte. Die Kinderportionen richten sich nach Richtwerten der DGE fürs Alter. Das ist eine Orientierung, kein Zählzwang.

## Eigene Fotos von deinen Gerichten

1. Tippe auf ein Gericht, um das Rezept zu öffnen.
2. Tippe unter dem Bild auf **Eigenes Foto machen**. Das iPhone fragt dann: Foto aufnehmen oder aus der Mediathek wählen.
3. Dein Foto ersetzt danach überall die Zeichnung: im Wochenplan, bei den Rezepten und im Rezept selbst.
4. Mit **Foto entfernen** kommt die Zeichnung zurück.

Die Fotos bleiben nur auf deinem iPhone, in der App. Sie werden nicht hochgeladen. Wenn du die App vom Home-Bildschirm löschst, sind auch die Fotos weg.

## Neu: Heute, Zeitplan und Sicherung

- **Heute**: Auf der Startseite (Woche) steht oben, was es heute gibt, ob es aus dem Kühlschrank oder Gefrierfach kommt und wie du es am besten aufwärmst. Dort steht auch, wenn du abends etwas zum Auftauen in den Kühlschrank legen solltest oder morgen Kochtag ist.
- **Zeitplan am Kochtag**: Unter Prep zeigt „Zeitplan“ alle Schritte aller Gerichte in einer sinnvollen Reihenfolge mit Uhrzeit ab Kochbeginn. „Nach Gericht“ zeigt die alte Ansicht. Häkchen gelten in beiden Ansichten.
- **Sicherung**: Unter Familie → Daten → „Sicherung speichern“ speicherst du Pläne, Lieblinge, Häkchen und eigene Fotos als Datei, z. B. in „Dateien“ oder iCloud Drive. Mit „Sicherung laden“ holst du sie zurück, auch auf einem neuen iPhone.

## Neu: Kinder-Bewertung, Box-Etiketten, „Habe ich immer da“

- **Kinder-Bewertung**: Auf der Startseite unter jedem Essen „Wie hat es den Kindern geschmeckt?“, oder im Rezept ganz unten. Pro Kind „Lecker“, „Geht so“ oder „Nö“. Beliebtes plant die App öfter ein, Unbeliebtes seltener. Unter Rezepte zeigt der Filter „Kinder-Hits“ die Lieblinge. Namen der Kinder kannst du unter Familie eintragen.
- **Box-Etiketten**: Unter Prep steht für jede Box Tag, Mahlzeit, Gericht, bis wann essen (oder einfrieren) und die Portionsgröße je Person. Mit „Drucken“ als Etiketten drucken.
- **Habe ich immer da**: In der Einkaufsliste mit dem Häuschen neben einem Artikel merken, dass du ihn immer da hast. Er verschwindet dann von der Liste, bis du „Wieder kaufen“ tippst.

## Neu: Einkaufsliste nach Markt

Unter Einkauf kannst du zwischen „Nach Abteilung“ und „Nach Markt“ wählen. „Nach Markt“ sortiert alles, was gerade im Angebot ist, nach Lidl, Aldi Süd und REWE und schätzt die Kosten aus Packungsgröße und Angebotspreis. Alles ohne Angebot steht unter „Ohne Angebot, egal wo“. Häkchen gelten in beiden Ansichten, und „Kopieren“ übernimmt die gewählte Sortierung.
