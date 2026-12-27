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

[**Westkotter Straße in 3D fahren**](https://onur160903.github.io/WupperMap/fahrwelt.html?gap=1) · [Beide Fahrten im Video](https://github.com/Onur160903/WupperMap/releases/tag/v0.5.0) · [120 Fahrten vergleichen](https://onur160903.github.io/WupperMap/stadtwerk.html?modus=route)

Ich habe eine Lücke in die Teststrecke geschnitten. Klick auf **Fahrt starten**. Beim Stopp nach **70,34 m** fehlt unter dem rechten Vorderrad die Straße. Wechsle am stehenden Wagen zwischen **Vorher** und **Nachher**. Mit geschlossener Lücke treffen alle vier Räder die Straße. Für eine neue Fahrt klickst du auf **Testlücke schließen**.

Der gelbe Punkt auf der Karte zeigt eine andere Stelle. Am [Hipkendahl](https://onur160903.github.io/WupperMap/radcheck.html?way=35111852) verliert das rechte Vorderrad bei **456,96 m** den Kontakt. Eine weitere Kurve hilft dem Referenzwagen. Was passiert mit dem Sportwagen?

| Sportwagen in der geänderten Kurve | Radkontakte in 250 ms |
| --- | ---: |
| [Mitte](https://onur160903.github.io/WupperMap/fahrwerk.html?vehicle=sport&dx=0&xray=1) | 115 / 124 |
| [60 cm rechts](https://onur160903.github.io/WupperMap/fahrwerk.html?vehicle=sport&dx=60&xray=1) | 121 / 124 |
| [70 cm rechts](https://onur160903.github.io/WupperMap/fahrwerk.html?vehicle=sport&dx=70&xray=1) | 124 / 124 |

[Schieb den Wagen selbst zur Seite](https://onur160903.github.io/#spur) oder [prüfe die ganze Strecke](https://onur160903.github.io/WupperMap/fahrwerk.html?mode=drive&vehicle=sport). Die Tabelle zeigt eine Viertelsekunde im Browsermodell. Als Nächstes will ich dieselben Fahrlinien im Spiel prüfen.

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
