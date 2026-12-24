# ADR 0008: Jasny wygląd, wspólny arkusz CSS i krótka lista technologii

## Status

Zaakceptowane (2026-12-24). Zastępuje [ADR 0006](0006-inwentarz-stacku-i-sekcja-skills.md).

## Kontekst

Poprzedni wygląd (neon, animowana sieć, karty, paski technologii) wyglądał jak szablon i zasłaniał projekty. Każda strona miała własną kopię stylów. Liczniki technologii i część metryk rozjechały się z projektami.

## Decyzja

1. Wszystkie strony PL i EN używają jednego arkusza `assets/site.css` i fontu Schibsted Grotesk z `assets/fonts/`.
2. Tło jest jasne, a kolor dodatkowy jeden (`--berry`). Bez neonów, animowanego tła i etykiet `//`.
3. Strona główna: najpierw Career Guide, Tester AI, Monolith, English Buddy i Monolith Studio, potem lista mniejszych projektów i krótka lista technologii w czterech grupach. Bez liczników i pasków.
4. Strona projektu: jedno zdanie, zrzut lub schemat, powód powstania, decyzje, testy, technologie.
5. Liczba testów ma obok datę sprawdzenia. Nie podajemy metryk, których nie da się odtworzyć.

## Konsekwencje

- Zmiana wyglądu to edycja jednego pliku CSS.
- Zmianę treści nadal wpisujemy ręcznie w PL i EN (ADR 0007).
- `docs/portfolio-tech-inventory.md` jest archiwalny. Źródłem prawdy o technologiach jest strona projektu.
- `scripts/i18n-nav.js` usunięty: przełącznik języka to zwykły link.

## Skąd liczby testów (2026-12-24)

| Projekt | Liczba | Sposób |
|---|---|---|
| Career Guide | 23 032 | funkcje testowe w `origin/main`, sprawdzone 2026-12-24 (16 447 backend z drzewa składni, 6585 frontend); przebieg CI z 2026-12-24: 22 300 przypadków w głównym kroku backendu i 7268 we frontendzie |
| Monolith | 4370 + 25 E2E | nocny przebieg GitHub Actions z 2026-12-21 (`876f234`): wszystkie przeszły; kod z 2026-12-23 ma 4369 |
| Monolith Studio | 988 | `npx vitest run` na czystym klonie `main` (`450abaf`): wszystkie przeszły; testy w przeglądarce nie były uruchamiane |
| Tester AI | 2883 | pytest 2359 i Vitest 524: wszystkie przeszły |
| English Buddy | 171 | Vitest w czystym klonie: 170 przeszło, 1 pominięty |
| Gen Podsum AI, Code Sensei | 0 | brak plików testowych w repo |
