<a href="https://onur160903.github.io/">
  <picture>
    <source media="(max-width: 640px)" srcset="./assets/onur-de-mobile.jpg">
    <img src="./assets/onur-de.jpg" width="100%" alt="Onur · IT-Systemintegration · Hipkendahl in Wuppertal bei 456,96 m">
  </picture>
</a>

<sub>[© OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright) · [Geobasis NRW](https://github.com/Onur160903/WupperMap#sources-and-rights)</sub>

**[Portfolio](https://onur160903.github.io/)** · [English profile](./README.md)

Ich bin Onur und mache eine Ausbildung zum Fachinformatiker für Systemintegration. Ich baue Werkzeuge, mit denen man einen Fehler nachspielen und die Reparatur an derselben Stelle testen kann.

## [WupperMap](https://github.com/Onur160903/WupperMap) · Würdest du diese Kurve ins Spiel übernehmen?

1. [Starte den Radcheck](https://onur160903.github.io/WupperMap/radcheck.html?way=35111852). Das Auto hält bei **456,96 m**. Unter dem rechten Vorderrad fehlt die Straße. Der gelbe Punkt oben markiert die Stelle. Mit **3 s Anfahrt** siehst du die Fahrt bis zum Fehler.
2. [Öffne den Fahrzeugtest](https://onur160903.github.io/WupperMap/fahrzeugtest.html?way=35111852&vehicle=sport&v=opening&limit=30&weather=dry). Von 13 Vorschlägen schafft nur die **öffnende Kurve** alle zwölf Referenzfahrten. Die ursprüngliche Kurve besteht keine.
3. Vergleiche **Vorher**, **Gleicher Start** und **Neue Anfahrt**. In der Mitte ändert sich nur die Fahrbahn. Rechts beginnt die Messung 1,61 m versetzt. Vier Räder prüfen in einer Viertelsekunde zusammen 124-mal, ob die Straße unter ihnen liegt.

- **Referenz** · 67 → 99 → 124 Treffer
- **Sportwagen** · 62 → 72 → 115 Treffer

**Der nächste Test im Spiel** gilt dem linken Vorderrad des Sportwagens. Dieses Rad verfehlt die Straße bei der neuen Anfahrt neunmal. Die anderen drei Räder treffen sie jedes Mal. Fahrt die Kurve im Spiel auf beiden Linien ab und beobachtet dieses Rad. Die Werte oben stammen aus dem Modell. Der Versuch im Spiel steht noch aus.

Für deine eigene Straße gib im Radcheck einen Namen oder die OSM-Nummer ein. Wähle den passenden Abschnitt und lass das Auto bis zum nächsten Fehler fahren. Mit dem [Gebietstest](https://onur160903.github.io/WupperMap/gebiet.html?way=35111852&n=100) kannst du 100 Abschnitte rund um Hipkendahl auf einmal prüfen.

## [RestoreLab](https://github.com/Onur160903/RestoreLab) · Wo ist die Rekordrunde geblieben?

Öffne die [ältere Sicherung](https://onur160903.github.io/RestoreLab/?lang=de&run=stale#service). Alle fünf Dateien stimmen mit den Prüfsummen vom Zeitpunkt der Sicherung überein. Nach dem Neustart meldet der Renndienst trotzdem **83,420 Sekunden**. Die neue Bestzeit von **81,050 Sekunden** entstand erst nach dieser Sicherung. Wähle **Aktuell**, um die Bestzeit wiederzusehen. Bei **Lückenhaft** fehlt die Straßendatei und RestoreLab verhindert den Start.

Die Webseite zeigt aufgezeichnete Ergebnisse. Für einen echten Neustart lade [RestoreLab](https://github.com/Onur160903/RestoreLab) herunter. Öffne im Projektordner ein Terminal und starte die Übung mit Python ab 3.11. Sie verwendet erfundene Spieldaten.

```sh
python restorelab.py service
```

## [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core) · Bleibt mein neuer Entwurf erhalten?

Im [interaktiven Beispiel](https://onur160903.github.io/#pocket) bricht nach dem Senden die Verbindung ab. Während du weiterschreibst, blockiert die Java-Bibliothek einen zweiten Sendeversuch. Die späte Bestätigung gilt für die erste Nachricht. Der neue Entwurf bleibt erhalten. Das [Java-Beispiel](https://github.com/Onur160903/pocket-chat-core#run-locally) spielt diesen Ablauf ohne Netzverbindung nach.

## Zwei lokale Werkzeuge für die Fehlersuche

Beide laufen mit Python ab 3.11 unter Windows und Linux. Öffne jeweils ein Terminal im heruntergeladenen Projektordner.

- [**LoopWatch**](https://github.com/Onur160903/LoopWatch#schnellstart) startest du mit `python loopwatch.py`. Klicke auf **Ausfall testen**. Nur die Streckenkarte meldet sechs Sekunden lang HTTP 503. Spielstand und Rundenzeiten bleiben erreichbar. Unter **Ereignisse** siehst du, wann die Karte wieder antwortet.
- [**NetCheck**](https://github.com/Onur160903/NetCheck#schnellstart) prüft eine lokale TCP-Verbindung, die Auflösung von `localhost` und die IPv4-Standardroute. Starte während einer Störung `python netcheck.py --save vorher.json`. Verbinde dich erneut und vergleiche mit `python netcheck.py --compare vorher.json`. Der Bericht enthält weder Rechnernamen noch IP-Adressen. Die lokale Prüfung allein bestätigt keinen Internetzugang.

[So entstehen Karte und Messpunkt](./STATUS.md#rebuild-the-covers)
