# Wächter von Plattenhardt

Eine interaktive Geocaching-Webseite mit einem Sci-Fi / Tech-Interface im Stil eines geheimen Kontrollzentrums.

## Über das Projekt

Diese Webseite wurde für ein Geocaching-Abenteuer in Plattenhardt erstellt. Sie bietet:

- Eine immersive Sci-Fi-Erzählung über außerirdische Aktivitäten
- Mehrere Geocaching-Stationen mit Rätseln
- Ein Kommunikationssystem für Teilnehmer
- QR-Code-Integration für die physischen Caches

## Funktionen

- Responsive Design für mobile und Desktop-Nutzung
- Nachrichtensystem mit Staticman-Integration
- Futuristisches UI-Design mit Sci-Fi-Elementen
- Leicht erweiterbare Struktur für zusätzliche Stationen

## Verwendete Technologien

- Jekyll als statischer Seitengenerator
- HTML5 & CSS3 für das Layout und Design
- GitHub Pages für das Hosting
- Staticman für die Kommentarfunktion

## Anleitung für Geocacher

1. Lesen Sie die Missionseinführung auf der Hauptseite
2. Besuchen Sie die physischen Cache-Standorte mit Hilfe der angegebenen Koordinaten
3. Scannen Sie die QR-Codes an den Stationen, um auf die jeweiligen Webseiten zu gelangen
4. Lösen Sie die Rätsel und tragen Sie Ihre Fortschritte im Kommunikationssystem ein

## Installation und lokale Entwicklung

1. Repository klonen: `git clone https://github.com/yourusername/wachter-von-plattenhardt.git`
2. In das Projektverzeichnis wechseln: `cd wachter-von-plattenhardt`
3. Abhängigkeiten installieren: `bundle install`
4. Lokalen Server starten: `bundle exec jekyll serve`
5. Website im Browser unter `http://localhost:4000` aufrufen

## Staticman-Konfiguration

Um das Nachrichtensystem zu aktivieren, müssen Sie:

1. Einen eigenen Staticman-Endpunkt einrichten oder den öffentlichen Dienst verwenden
2. Die Staticman-Konfiguration in `_config.yml` und `staticman.yml` anpassen
3. Die Form-Action-URL in `_includes/message_form.html` aktualisieren

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz - siehe die LICENSE-Datei für Details.
