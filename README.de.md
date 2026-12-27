# Onurs Projekte ausprobieren

Ich mache eine Ausbildung in der IT-Systemintegration. In meinem Proxmox-Heimlabor und beim Entwickeln von Spielwerkzeugen interessiert mich besonders, wie man versteckte Fehler sichtbar und wiederholbar macht.

[Zum Profil](https://github.com/Onur160903)

## WupperMap

**Hat jedes Rad Boden unter sich?** Der Radcheck fährt eine Straße im Modell ab und hält an, sobald ein neuer Fehler auftritt.

1. [Hipkendahl öffnen](https://onur160903.github.io/WupperMap/radcheck.html?way=35111852) und die Fahrt laufen lassen. Bei **456,96 m** fehlt dem rechten Vorderrad die Fahrbahn. Die drei anderen Räder haben Kontakt.
2. **3 s Anfahrt** spielt die letzten Sekunden noch einmal ab. Mit **Nachher** siehst du dasselbe Rad an der nächstgelegenen Messstelle der geänderten Kurve. Bei **457,04 m** hat es wieder Kontakt.
3. Suche eine andere Straße über ihren Namen oder ihre OSM-Nummer. Wähle den passenden Abschnitt. Eine Straße kann aus mehreren Abschnitten bestehen.

Für Hipkendahl haben wir drei Geschwindigkeiten, zwei Fahrtrichtungen und trockene sowie nasse Fahrbahn kombiniert. Die ursprüngliche Kurve bestand keine der zwölf Modellfahrten. Die geänderte Kurve bestand alle zwölf. Vor der Übernahme ins Spiel steht die Gegenprobe mit der Fahrzeugphysik der Spielengine aus.

[Radfehler im Test](https://github.com/Onur160903/WupperMap/blob/eb5c954f63623b87a92efd84f760baa55f78585b/radlauf.test.mjs#L15-L27) · [Alle zwölf Fahrten](https://github.com/Onur160903/WupperMap/blob/eb5c954f63623b87a92efd84f760baa55f78585b/repair.test.mjs#L133-L148) · [Lokal ausführen](https://github.com/Onur160903/WupperMap#catch-a-wheel-losing-contact)

## RestoreLab

**Kann man einer Sicherung vertrauen, nur weil die Dateigröße stimmt?** [Öffne Backup C](https://onur160903.github.io/RestoreLab/?case=changed&lang=de) und klicke auf `config/server.ini`. Aus drei Runden wurden acht. Die Datei ist weiterhin 39 Byte groß, aber ihre Prüfsumme hat sich geändert.

- **Backup A** enthält alle fünf Originaldateien.
- **Backup B** enthält die Kontrollpunkte, aber die Straßendaten fehlen.
- **Backup C** hat dieselbe Größe wie A. Ein einziges Byte weicht ab.

Die Webseite prüft nur die mitgelieferten Beispiele. Mit Git und Python ab 3.11 kannst du alle drei Sicherungen auf deinem Rechner in temporären Ordnern wiederherstellen und prüfen.

```sh
git clone https://github.com/Onur160903/RestoreLab.git
cd RestoreLab
python restorelab.py demo
```

Die beiden `FAIL`-Meldungen gehören zum Versuch. Für [eigene kleine, vertrauenswürdige ZIP-Dateien](https://github.com/Onur160903/RestoreLab#check-your-own-backup) brauchst du eine getrennt aufbewahrte Liste der Prüfsummen vom Original. Ein erfolgreicher Dateivergleich allein sagt noch nichts darüber aus, ob der Spielserver startet.

## Pocket Chat Core

**Was passiert, wenn du nach dem Senden die Verbindung verlierst?** Solange unklar ist, ob die erste Nachricht angekommen ist, verhindert die Java-Bibliothek ein erneutes Senden. Du kannst schon weiterschreiben. Auch wenn die Bestätigung später eintrifft, bleibt der neue Entwurf erhalten.

[Java-Beispiel starten](https://github.com/Onur160903/pocket-chat-core#run-locally) · [Test zur verspäteten Bestätigung](https://github.com/Onur160903/pocket-chat-core/blob/ad61985bab65724081c9d13f13ed47fab93db37d/tests/ReliabilityTests.java#L73-L78)
