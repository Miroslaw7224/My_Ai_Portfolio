# Moje Portfolio AI & Data Science

Statyczna strona z moimi projektami: aplikacje z AI, analizy uczenia maszynowego i praca QA.
Jasny, prosty wygląd bez animacji. Strona działa po polsku i po angielsku.

## Zobacz live

**[https://miroslaw7224.github.io/My_Ai_Portfolio/](https://miroslaw7224.github.io/My_Ai_Portfolio/)**

## Projekty

Dziewięć projektów, każdy z własną podstroną w `projects/` (wersja angielska w `en/projects/`):

- **Code Sensei**: aplikacja do nauki programowania; opisy kodu, audio i propozycje refaktoryzacji przez OpenAI.
- **Gen Podsum AI**: transkrypcja nagrań audio i wideo ze streszczeniem, kluczowymi punktami i analizą sentymentu.
- **English Buddy**: platforma do nauki angielskiego wg poziomów CEFR (fiszki SRS, czat tekstowy i głosowy z AI).
- **Monolith**: lokalny asystent pracy (kalendarz, zadania, projekty, notatki). Repozytorium jest prywatne, więc strona pokazuje klikalne demo interfejsu z wymyślonymi danymi (`demo/monolith/`): zapisane strony HTML, bez działającej aplikacji.
- **Monolith Studio**: lokalne studio animacji 2D (kości, ruch ust z nagrania, zapis filmu), w rozwoju.
- **Tester AI**: dashboard i runner testów (pytest, Vitest, Playwright w Dockerze) z historią wyników i wykrywaniem niestabilnych testów.
- **Career Guide**: aplikacja zespołowa, w której odpowiadam za jakość (testy automatyczne i manualne).
- **Titanic**: analiza przeżywalności pasażerów.
- **Iris**: analiza cech, które rozróżniają gatunki irysów.

## Technologie

- **Strona:** czysty HTML5 i CSS3; bez frameworka i bez kroku build.
- **Hosting:** GitHub Pages; GitHub Actions wdraża stronę po pushu do `main`.
- **Technologie z projektów:** są na stronie każdego projektu, w sekcji „Technologie”.

## Uruchomienie lokalnie

```bash
npm start
```

Potem otwórz [http://127.0.0.1:8000](http://127.0.0.1:8000). `npm start` uruchamia `npx serve`, które może pobrać pakiet `serve` z sieci.
Bez Node: `python -m http.server 8000` w katalogu głównym repozytorium.

## Wdrożenie

Push do `main` publikuje stronę, bo GitHub Pages serwuje całe repozytorium (to, co jest w `main`, jest publiczne).
Do commita dodawaj tylko wskazane pliki (`git add <plik>`), nie `git add .`.

## Struktura

```
Portfolio/
├── index.html              # Strona główna (PL)
├── projects/               # Podstrony projektów (PL)
├── en/                     # Wersja angielska: index.html i projects/
├── assets/                 # Wspólny site.css i font
├── demo/monolith/          # Klikalne demo Monolitha (dane wymyślone)
├── docs/
│   ├── images/             # Zrzuty ekranu projektów
│   ├── projects/<slug>/    # Długa forma i analizy (Titanic, Iris)
│   ├── adr/                # Rekordy decyzji architektonicznych
│   └── command.md          # Operacyjny skrót reguł
├── .github/workflows/deploy.yml
└── package.json            # Skrypty start i serve
```

## Rekordy decyzji (ADR)

Indeks w [docs/adr/](docs/adr/):

- [ADR 0001](docs/adr/0001-statyczne-html-portfolio-bez-buildu.md): statyczne HTML/CSS/JS bez SPA, SSG i kroku build.
- [ADR 0002](docs/adr/0002-warstwa-prezentacji-docs-i-nowe-projekty.md): rola `index.html` i `projects/` wobec `docs/`, checklista nowego projektu.
- [ADR 0003](docs/adr/0003-github-pages-calosc-repo-jako-artifact.md): GitHub Pages z całego repozytorium (`path: '.'`).
- [ADR 0004](docs/adr/0004-jedna-wersja-prawdy-sciezki-plikow.md): jedna wersja prawdy dla ścieżek (`docs/images/`, `docs/projects/<slug>/`).
- [ADR 0005](docs/adr/0005-lokalny-podglad-npm-start-serve.md): lokalny podgląd przez `npm start` na porcie 8000.
- [ADR 0006](docs/adr/0006-inwentarz-stacku-i-sekcja-skills.md): inwentarz stacku (zastąpiony przez ADR 0008).
- [ADR 0007](docs/adr/0007-dwujezyczna-warstwa-en-i-zasady-i18n.md): dwa równoległe drzewa stron, PL i EN.
- [ADR 0008](docs/adr/0008-jasny-wyglad-i-wspolny-css.md): jasny wygląd, wspólny CSS i krótka lista technologii.

## Kontakt

**Mirosław Baczkowski**

- GitHub: [Miroslaw7224](https://github.com/Miroslaw7224)
- Email: miro.job7224@gmail.com
- LinkedIn: [Profil](https://www.linkedin.com/in/miros%C5%82aw-baczkowski-00a449377)
