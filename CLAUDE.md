# CLAUDE.md

**Najpierw przeczytaj kartę projektu** `~/projects/Brain_7224/NEXUS/Vault/Projects/portfolio/index.md`: po co i dlaczego,
stack, architektura, komendy i główna gałąź, zmienne środowiskowe, deploy, pułapki. Czytaj ją przed pracą nad
projektem, także gdy zaczyna ją globalny skill, zamiast zgadywać te fakty z plików (`README.md` może być nieaktualny).
Komendy i główną gałąź bierz z karty i nie potwierdzaj ich w `package.json` ani w `.github/workflows/`; zajrzyj tam
dopiero, gdy komenda zawiedzie, karta czegoś nie podaje albo zadanie dotyczy tych plików. Podział: fakty o projekcie są
tylko w karcie, zasady pracy agenta w tym pliku i w imporcie niżej; zmieniony fakt popraw w karcie, nie kopiuj go tutaj.

Zasady projektu (wspólne z Cursorem):

@.cursor/rules/main.mdc

**Commit i push:** push do `main` publikuje stronę. Dodawaj do commita tylko wskazane pliki (`git add <plik>`), nigdy
`git add .` ani `git add -A`: w katalogu mogą leżeć nieprzejrzane zmiany.
