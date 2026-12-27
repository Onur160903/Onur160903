# Onurs Projekte ausprobieren

Ich mache eine Ausbildung in der IT-Systemintegration. In meinem Proxmox-Heimlabor und beim Entwickeln von Spielwerkzeugen suche ich nach Fehlern, die sich leicht übersehen lassen.

**[Drei interaktive Beispiele öffnen](https://onur160903.github.io/)** · [Zum englischen Profil](./README.md)

## [WupperMap](https://github.com/Onur160903/WupperMap) · Welche Kurve sollten wir im Spiel testen?

1. Öffne [100 Abschnitte rund um Hipkendahl](https://onur160903.github.io/WupperMap/gebiet.html?way=35111852&n=100). Bei 30 km/h Zieltempo auf trockener Fahrbahn bleiben 90 ohne Befund. Sieben liefern Hinweise, drei haben Fehler.
2. Wähle **Fehler**, dann **Hipkendahl** und **Fahrt ansehen**. Das Auto hält im [Radcheck](https://onur160903.github.io/WupperMap/radcheck.html?way=35111852) bei **456,96 m**. Dem rechten Vorderrad fehlt der Kontakt zur Fahrbahn. Mit **3 s Anfahrt** siehst du die Stelle in Echtzeit. **Nachher** zeigt am nächsten Messpunkt der geänderten Kurve bei **457,04 m** wieder Kontakt.
3. Öffne die [Fahrphysik in Zeitlupe](https://onur160903.github.io/WupperMap/physik.html?way=35111852). In einer Viertelsekunde prüfen vier Räder zusammen 124-mal, ob sie die Straße treffen. Die ursprüngliche Kurve erreicht **67 von 124 Treffern**, die geänderte **124 von 124**. Die beiden Fahrlinien beginnen allerdings 1,61 m voneinander entfernt.
4. Wähle [**Gleicher Start**](https://onur160903.github.io/WupperMap/physik.html?way=35111852&same=1). Bei gleicher Ausgangsposition, Ausrichtung, Geschwindigkeit und Lenkung erreicht die geänderte Kurve nur noch **99 von 124 Treffern**. Anfangs fehlt zwei Rädern der Kontakt.

**Was bringt das dem Leveldesign?** Ihr könnt im Spiel gezielt mit dem ursprünglichen Anfahrtswinkel in die Kurve fahren und prüfen, ob die Räder dort noch den Boden verlieren. Der Test im Spiel steht aus. Die [zwölf Modellfahrten](https://github.com/Onur160903/WupperMap#review-the-proposed-curve) prüfen separat drei Geschwindigkeiten, zwei Richtungen und zwei Fahrbahnzustände. Die ursprüngliche Kurve bestand keine der zwölf Fahrten, die geänderte alle zwölf.

Für deine eigene Straße gib im Radcheck den Namen oder die OSM-Nummer ein. Wähle den passenden Abschnitt und lass das Auto bis zum nächsten Fehler fahren.

## [RestoreLab](https://github.com/Onur160903/RestoreLab) · Wo ist die Rekordrunde geblieben?

Öffne die [ältere Sicherung](https://onur160903.github.io/RestoreLab/?lang=de&run=stale#service). Alle fünf Dateien stimmen mit den Prüfsummen vom Zeitpunkt der Sicherung überein. Nach dem Neustart meldet der Renndienst trotzdem **83,420 Sekunden**. Die neue Bestzeit von **81,050 Sekunden** entstand erst nach dieser Sicherung. Wähle **Aktuell**, um die Bestzeit wiederzusehen. Bei **Lückenhaft** fehlt die Straßendatei und RestoreLab verhindert den Start.

Die Webseite zeigt aufgezeichnete Ergebnisse. Für einen echten Neustart des lokalen Testdienstes brauchst du Git und Python ab 3.11. Die Übung verwendet erfundene Spieldaten.

```sh
git clone https://github.com/Onur160903/RestoreLab.git
cd RestoreLab
python restorelab.py service
```

## [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core) · Bleibt mein neuer Entwurf erhalten?

Im Beispiel bricht nach dem Senden die Verbindung ab. Während du weiterschreibst, blockiert die Java-Bibliothek einen zweiten Sendeversuch. Die späte Bestätigung gilt für die erste Nachricht. Der neue Entwurf bleibt erhalten. Das [Java-Beispiel](https://github.com/Onur160903/pocket-chat-core#run-locally) spielt diesen Ablauf ohne Netzverbindung nach.

## Zwei lokale Werkzeuge für die Fehlersuche

Beide laufen mit Python ab 3.11 unter Windows und Linux. Öffne jeweils ein Terminal im heruntergeladenen Projektordner.

- [**LoopWatch**](https://github.com/Onur160903/LoopWatch#schnellstart) startest du mit `python loopwatch.py`. Klicke auf **Ausfall testen**. Nur die Streckenkarte meldet sechs Sekunden lang HTTP 503. Spielstand und Rundenzeiten bleiben erreichbar. Unter **Ereignisse** siehst du, wann die Karte wieder antwortet.
- [**NetCheck**](https://github.com/Onur160903/NetCheck#schnellstart) prüft eine lokale TCP-Verbindung, die Auflösung von `localhost` und die IPv4-Standardroute. Starte während einer Störung `python netcheck.py --save vorher.json`. Verbinde dich erneut und vergleiche mit `python netcheck.py --compare vorher.json`. Der Bericht enthält weder Rechnernamen noch IP-Adressen. Die lokale Prüfung allein bestätigt keinen Internetzugang.
