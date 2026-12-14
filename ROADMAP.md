# smaczneGO: Verbesserungsliste

Die wöchentliche Automation nimmt jeden Samstag den **obersten offenen Punkt**, baut ihn ein, testet ihn und hakt ihn hier ab. Du kannst die Liste jederzeit ändern: Reihenfolge tauschen, Punkte streichen oder eigene Wünsche ergänzen (einfach als `- [ ] ...` eintragen).

## Offen

- [ ] Einkaufsliste nach Markt aufteilen (Lidl, Aldi Süd, REWE) mit geschätzten Kosten aus den Angebotspreisen
- [ ] Kochtage als Erinnerung in den iPhone-Kalender übernehmen (.ics-Datei mit Mo/Do bzw. Fr, Uhrzeit wählbar)
- [ ] Wochenplan teilen (WhatsApp/Nachrichten über das Teilen-Menü, als schöner Text)
- [ ] Bessere Fotos für „Hulk-Pfannkuchen“ und „Flammkuchen“ (passende Pexels-Fotos, Bild vorher ansehen)
- [ ] Ballaststoff-Tipps: am Tag mit wenig Ballaststoffen einfache Ergänzungen vorschlagen (z. B. Apfel, Vollkornbrot, Gemüsesticks)
- [ ] Größere Tippflächen: alle Knöpfe mindestens 44 px hoch, Bedienung mit einer Hand prüfen
- [ ] Rezepte mit „Nö“ von allen Kindern: Variante mit anderem Versteck für das Gemüse vorschlagen
- [ ] Startseite: kleine Wochenübersicht „Diese Woche schon X g Gemüse versteckt“ mit Fortschrittsbalken

## Erledigt

- [x] Datensicherung speichern und laden (14.12.2026)
- [x] „Heute“-Karte mit Aufwärm-Tipps und Auftau-Erinnerung (14.12.2026)
- [x] Zeitplan für den Kochtag (14.12.2026)
- [x] Kinder-Bewertung mit Einfluss auf die Planung (14.12.2026)
- [x] Box-Etiketten mit Haltbarkeit und Portionsgrößen (14.12.2026)
- [x] Einkaufsliste: „Habe ich immer da“ (14.12.2026)

## Regeln für die Automation

- Pro Woche höchstens **ein** Punkt, lieber klein und sauber als groß und wackelig.
- Gespeicherte Daten der Nutzerin bzw. des Nutzers müssen erhalten bleiben (localStorage-Schlüssel `smaczneGO.v2`, Sicherungsformat abwärtskompatibel).
- Vor dem Hochladen müssen `node tests/smoke.js` und `node tests/planung.js` ohne Fehler laufen. Sonst nichts hochladen.
- Bei jeder Änderung an Dateien, die der Service Worker cached, die Cache-Version in `sw.js` erhöhen.
- Kurze Notiz zur Neuerung in `ANLEITUNG.md`.
