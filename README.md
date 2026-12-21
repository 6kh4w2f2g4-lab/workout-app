# Nivo

1. Neues **öffentliches** Repository anlegen (z. B. `hiit-timer`), alle Dateien dieses Ordners direkt in das Hauptverzeichnis hochladen.
2. Repository → Settings → Pages → Source: "Deploy from branch", Branch `main`, Ordner `/ (root)`.
3. Nach 1–2 Minuten erreichbar unter `https://DEIN-NAME.github.io/hiit-timer/`.
4. In Safari öffnen → Teilen → "Zum Home-Bildschirm". Die Datei `sw.js` macht die App offline nutzbar.

Deine Trainingsdaten bleiben nur auf dem Gerät (nicht im Repository). Regelmäßig sichern: Historie → "Daten sichern".
Bei Code-Änderungen in `sw.js` die Version (`hiit-v1` → `hiit-v2`) erhöhen, damit der Cache erneuert wird.

## v2.6
Pläne als Karten mit neuem Editor, Settings als gruppierte Liste mit Unterseiten, Übungen mit Suche und Filter. AI Coach heißt jetzt Nivo.

## v2.9
Startseite: Wochenkarte mit Serie, Nivo-Empfehlung für heute (lokale Logik plus Begründung von Gemini), Auswahl unter „Selbst trainieren“.

## v3.0
App heißt jetzt Nivo: neues Logo und Icon, Splash beim ersten Öffnen am Tag mit automatischer Tagesempfehlung, Logo in der Tableiste, Settings heißt Einstellungen.

## v3.2
- Über dich neu: Trainings pro Woche (Stepper), Ausstattung als Chips, Ziele und Beschwerden als Textboxen mit Nivo-Chat ("Mit Nivo besprechen").
- Nivo fragt nach, fasst zusammen, Übernahme per Button; Texte sind von Hand editierbar (`hiit.ziele`, `hiit.anam`).
- Tagesempfehlung wird per Gemini gegen Beschwerden/Ziele/Ausstattung geprüft (max. 3 Übungen getauscht, Begründung nennt den Tausch).

## v3.3
- Übungen: Übersicht mit Favoriten, Muskelgruppen-Kacheln und Ausstattungs-Ordnern, Listenseiten, Suche.
- Muskelgruppen-Icons: dünne Körper-Silhouetten mit hervorgehobener Zone.
- Editor mit Reitern Details / Anleitung / Notizen; "Mit Nivo ausfüllen" nutzt Gemini (kein Anthropic-Schlüssel mehr nötig).

## v3.4
- Übungsbilder aus der free-exercise-db (gemeinfrei): Nivo ordnet per Gemini zu (Editor → Anleitung → Bilder, Sammelzuordnung unter Übungen).
- Bilder werden einmal von raw.githubusercontent.com geladen und in IndexedDB gespeichert (offline nutzbar). CSP um raw.githubusercontent.com und blob: erweitert.
- Training: "Ausführung ansehen" öffnet ein Fenster (Bilder, Hinweise, Fehler, Video) und pausiert das Training; in Pausen Vorschau der nächsten Übung.

## v3.5
- Neues Logo: N mit Funken. Haus-Icon für Start, schwarze Pille mit Logo für Nivo.
- Nivo-Chat: Startzustand mit großem Logo und Vorschlägen, farbige Nivo-Blase, dunkle Nutzer-Blase, schmales Leuchten um die Eingabe während Nivo antwortet.
- Modellkette: Modell + 3 Ausweichmodelle (Einstellungen → Nivo), automatischer Wechsel bei 503/Überlastung.
- Anthropic-Schlüsselfeld entfernt (ein gespeicherter Schlüssel wird beim Start gelöscht).
- Neue App-Icons: Zum Aktualisieren des Home-Bildschirm-Icons die App löschen und neu hinzufügen (vorher Datensicherung machen).

## v3.5.1
- Tab-Leiste: schmalere Chips, Pläne-Icon 15 % kleiner, Nivo-Icon nur bei aktivem Tab mit schwarzem Hintergrund.
- „Zum Start“ bei einem Nivo-Plan öffnet jetzt „Trainingsplan erstellen“ mit den Übungen zum Anpassen.

## v3.6
- Übungsbildschirm: ohne „Übung“-Chip, Lautstärke als saubere Kapsel, nächste Übung klein in Grau unter den Balken (in der Pause mit Vorschaubild), Pause/Bereit machen als Titel.
- Kabelzug: Gewicht im Editor und im Training in 5-kg-Schritten (bis 120 kg). Kurzhantel weiter 0,5 kg.
- Nivo-Chat: Mikrofon-Knopf (Aufnahme → Gemini → Text im Eingabefeld). Ein/Aus unter Einstellungen → „Mit Nivo sprechen“ (Standard: aus).

## v3.6.1
- Mikrofon: Fehlermeldung zeigt jetzt den echten Fehlernamen (Diagnose).

## v3.7
- Datensicherung enthält jetzt auch Ziele und Schriftgröße.
- Suchfelder: rundes „x“ zum Leeren (Start: Übung suchen, Übungen: Suchen).
- Zurück-Knopf nur noch auf Unterseiten; Wischgeste ebenso.
- Tab-Leiste im Training ausgeblendet, sie erscheint bei Pause und beim Beenden-Dialog.
- Mikrofon-Aufnahme bricht beim Tabwechsel ab.
- Zeitlimit pro Modell 25 s (vorher 60 s).

## v3.8
- Übungsmodus neu: Zeit als großer Balken (läuft leer), Runde/Übung als Punkte, nächste Übung größer, Gewicht als Karte mit großen −/+ und Chips „zuletzt“ und „Vorschlag“.
- Nivo-Zugang: orangefarbenes Logo oben rechts auf Start und in den Plänen.

## v3.9
- Start-Tab: Wochenkarte kompakter (kleiner Ring, „3 von 4 Trainings“, Vergleich zur Vorwoche, Serie, Wochentage) mit Zeit, Übungen und Volumen. Wischbar: Muskelgruppen, Verlauf (8 Wochen) und Rekorde, Punkte zeigen die Karte an.
- „Nivo empfiehlt heute“: gleiche Größe wie bisher, dünner leuchtender Rahmen solange Nivo überlegt.
- „Trainingsplan erstellen“: drei aufklappbare Schritte (1 Ablauf, 2 Übungen, 3 Dein Training) mit Kurzfassung und grünem Häkchen. Es ist immer nur ein Schritt offen. Nach „Zum Start“ von Nivo oder mit schon gewählten Übungen ist „Dein Training“ offen.
- Volumen = Gewicht × Durchgänge, nur für Übungen mit eingetragenem Gewicht.

## v4.0 (ersetzt durch v4.1)
- Übungen: „Bilder aus CSV-Datei importieren“. Die CSV hat zwei Spalten (Übungsname, Bildadresse). Die App ordnet Namen vorhandenen Übungen zu (änderbar, auch „Neue Übung anlegen“), lädt die Bilder einmal und speichert sie im Zwischenspeicher des Geräts.
- Die Datei und die Adressen bleiben auf dem Gerät. Im Code und im Repo steht keine Bildquelle. Die Bilder sind nicht in der Datensicherung.
- Die Bilder erscheinen unter „Ausführung ansehen“ und bei der nächsten Übung im Training. Importierte Bilder lassen sich im Importfenster wieder löschen.
- Technisch: Der Hintergrunddienst (sw.js) lädt die Bilder und liefert sie unter ./px/… aus. Erlaubt die Quelle kein Auslesen (CORS), wird die Antwort unlesbar gespeichert. Dafür steht in der Sicherheitsregel img-src jetzt „https:“.

## v4.1
- Übungen: „Übungsliste aus CSV ersetzen“ ersetzt den Bildimport aus v4.0. Die CSV (UTF-8, Semikolon oder Komma) braucht die Spalten Übung, GIF-Link, Seiten-Link, Muskelgruppe, Körperposition, Bewegungsausführung und Häufige Fehler. Die Spalten werden an der Kopfzeile erkannt, Anführungszeichen, Kommas und Zeilenumbrüche in Zellen sind erlaubt.
- Vor dem Ersetzen zeigt die App die Zahlen (gefunden, mit GIF-Link, aktuell vorhanden) und bietet „Sicherung speichern“ an. „Alles ersetzen“ löscht alle Übungen und alle Pläne. Historie und gespeicherte Gewichte bleiben.
- Das GIF wird direkt von der Adresse geladen (Internet nötig) und nicht gespeichert. Lässt es sich nicht laden, zeigt die App einen Hinweis und den Link zur Seite.
- Übung: GIF oben, darunter Muskelgruppe, Körperposition, Bewegungsausführung und Häufige Fehler sowie „Mehr dazu“. In „Ausführung ansehen“ gibt es die Reiter Position, Ausführung und Fehler.
- Die Datei und die Links liegen nur auf dem Gerät, nicht im Repo. Die Zwischenspeicher-Technik aus v4.0 ist entfernt.

## v4.2
- GIF wird in Originalgröße und -format angezeigt (nicht mehr zugeschnitten).
- Lädt das GIF nicht, versucht die App es erneut mit anderer Referrer-Einstellung, dann mit dem Standbild (-1280x720.webp). Erst danach erscheint der Hinweis, nun mit dem Dateinamen.

## v5.0
- Neue Übungsliste: 208 Übungen sind fest im Code hinterlegt (Name, Kategorien, Muskeln, Position, Ausführung, Häufige Fehler). Beim ersten Start von v5.0 werden die bisherigen Übungen und Pläne ersetzt. Die alte Liste bleibt auf dem Gerät und lässt sich im Übungen-Tab wiederherstellen. Historie und Gewichte bleiben.
- Kategorien: Arme, Bauch, Beine, Brust, Rücken, Schulter (mehrere pro Übung). Sie ersetzen die bisherigen Muskelgruppen, auch bei Nivo und in der Statistik auf dem Start-Tab.
- Ausstattung wird aus dem Namen abgeleitet (Eigengewicht, Kurzhantel, Kabelzug, Sonstiges) und lässt sich im Bearbeiten mit Chips ändern.
- Übungen-Tab: Kategorien, Ausstattung, Suche, Filter-Chips in der Liste. Tippen auf eine Übung öffnet die Ansicht mit GIF, Muskeln, Position, Ausführung und Fehlern. „Bearbeiten“ öffnet den Editor (neu: Position als Liste).
- „GIFs per CSV verknüpfen“: Die CSV (Übungsname, GIF-Link, Seiten-Link) wird nur auf dem Gerät gelesen und über den Namen zugeordnet. Die Links stehen nicht im Code.

## v5.1
- Chat-Plan als übersichtliche Karte: Kennzahlen, darunter jede Übung als Zeile mit Mini-GIF, Kategorie und Zeit. Tippen öffnet die Ausführung (GIF, Position, Ausführung, Fehler) mit Vorherige/Nächste.
- Jeder Plan enthält 2 bis 3 Übungen, die in den letzten 7 Tagen nicht trainiert wurden (Label „Neu“). Die Übungsliste wird bei jeder Anfrage gemischt und enthält „zuletzt_vor_tagen“.
- Neuer Prompt: mehr Abwechslung, Übungszeiten mit mehreren Wiederholungen (Kraft 40 bis 60 s, einseitig mindestens 60 s), Favoriten nur noch bei gleicher Eignung.
- Der Chat legt nie selbstständig Übungen an. Neue Übungen erscheinen nur als Vorschlag und werden erst mit „Hinzufügen“ aufgenommen.

## v5.2
- Startseite „Nivo empfiehlt heute“: bei jedem Tippen neue Auswahl (6 Übungen der Kategorie, länger nicht trainierte bevorzugt, 1 bis 2 „Neu“ aus den letzten 7 Tagen, Reihenfolge Mobilisation, Kraft, Dehnen). Der Pfeil gibt erst neue Übungen derselben Kategorie, dann die nächste Kategorie. Übungen sind antippbar (Ausführung). Die Empfehlung wird nicht mehr für den Tag gespeichert.
- Fortschritt: Reiter Überblick, Trophäen, Rekorde. Level mit Punkten, 3 Wochen-Challenges, Wochen-Serie als Kette, Serie „Durchgezogen“, 12 Trophäen mit Stufen Bronze, Silber, Gold, Freischalt-Animation.
- Joker: Verfehlst du in einer laufenden Serie das Wochenziel, rettet ein Joker die Serie (automatisch, einmal pro Quartal).
- Trophäen aus der bisherigen Historie werden beim ersten Öffnen still freigeschaltet. Die Symbole stehen gesammelt in `TRG` im Code.
- Nivo kennt Level, Serien, Trophäen, „fast geschafft“ und Challenges und motiviert, wo es passt.

## v5.3
- Neue Trophäen-Symbole im Apple-Stil: Fortschrittsring in der Farbe der Trophäe (zeigt den Weg zur nächsten Stufe), Linien-Symbol in der Mitte, Stufenschild Bronze, Silber oder Gold. Gleicher Stil bei Level, Challenges und der Freischalt-Animation (Ring füllt sich, Glow, Funken in der Trophäen-Farbe).

## v5.4
- „Dein Training“ überarbeitet: Griff links zieht sofort (ohne langes Halten), Mini-GIF antippen zeigt die Ausführung, Zeit als Pille (Tipp öffnet Fenster mit −/+ in 5-Sekunden-Schritten, Schnellwerten und Zurücksetzen auf die Standardzeit), „Neu“-Label, nach links wischen entfernt eine Übung.
- „Übung hinzufügen“: Fenster mit Suche und Kategorie-Chips, länger nicht trainierte Übungen zuerst, mehrere Übungen nacheinander hinzufügbar.

## v5.5
- Plan bearbeiten nutzt dieselbe Liste wie "Dein Training": Griff zum Sortieren, Vorschaubild öffnet die Ausführung, Zeit antippen, nach links wischen zum Entfernen.
- "Übung hinzufügen" zeigt alle Übungen; ein Haken lässt sich per Tipp wieder abwählen (Start-Tab und Plan-Editor).
- Übungs-Editor (Reiter Anleitung): neues Feld "Bild-Link" für direkte Bild-/GIF-Links mit Vorschau. Der Link wird nur auf dem Gerät gespeichert.

## v5.6
- Schnellerer Start: Die App lädt aus dem Gerätespeicher statt bei jedem Start aus dem Netz; Updates werden im Hintergrund geholt ("Neue Version verfügbar"). Willkommensbild nur noch so lange wie nötig, nach dem Zurückkehren erst nach 30 Minuten.
- Native Übergänge: Unterseiten schieben sich herein, Zurück schiebt sie heraus, Tabs blenden über. Wischen vom linken Rand geht zurück.
- Sheets federn hoch, lassen sich nach unten wegziehen, der Hintergrund wird kleiner.
- Knöpfe reagieren schon beim Berühren.

## v5.7
- Fehler behoben: Chat blieb bei Google-Fehlern hängen; doppelte Zurück-Wischgeste; Gewicht-Plus über 60 kg; umbenannte Übungen verloren ihre Historie; Nivo-Gedächtnis konnte durch eine leere Antwort gelöscht werden; Chat-Pläne ließen sich mehrfach speichern.
- Plan- und Übungseditor fragen beim Verlassen nach, wenn etwas ungesichert ist.
- Start-Tab zeigt die Wochen-Serie; Wochenziel ist immer gesetzt (Standard 3).
- Historie → Details als Unterseite mit Zurück; Knopf "Fertig".
- Löschen von Plan, Übung, Eintrag und ganzer Historie mit Rückgängig.
- Pläne von Nivo werden erst mit "Zum Start" übernommen; Hinweis, wenn ein gewählter Plan beim Start geändert wird.
- Abgebrochene Trainings zählen erst ab 5 Minuten für Wochenziel, Level und Trophäen.
- Einheitliche Texte: "Sek.", "Min.", "Sätze", "Weiter trainieren". Ungenutzter Code entfernt.

## v5.9
- Neue Zusammenfassung nach dem Training: Bilanz (Dauer, Sätze, Übungen, Volumen), Punkte und Level, Übungsliste. Antippen öffnet ein Sheet für Gewicht und Bewertung; das Gewicht lässt sich nachträglich ändern (bei frischen Trainings auch als Startgewicht fürs nächste Mal).
- Muskelgruppen: Ringkarte als erste Karte auf dem Start-Tab. Eine Muskelgruppe zählt pro Woche (Mo–So) ab 2 Übungen. +15 Punkte je Muskelgruppe, +50 wenn alle sechs trainiert sind, Trophäe "Ganzkörper", Animation "Woche komplett".
- Goldener Nivo-Joker: gibt es für eine komplette Woche (höchstens 2 auf Vorrat), einlösbar als Ruhetag (zählt als ein Training fürs Wochenziel, einmal pro Woche). Ersetzt den bisherigen Quartals-Joker.
- Push-Mitteilungen über einen eigenen Cloudflare-Worker (Einstellungen → Mitteilungen). Die Worker-Adresse wird nur auf dem Gerät gespeichert. Der Worker-Code liegt nicht in diesem Repo.
- Überall "Muskelgruppen" statt "Kategorien".
