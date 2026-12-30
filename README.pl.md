<p align="center">
  <a href="https://skills.dawidolko.pl/pl/"><img src="docs/media/banner.svg" alt="Frontend Skills: dopasowuje dostępny, responsywny i szybki front-end do Twojego stosu, dla każdego agenta kodującego" width="100%"></a>
</p>

<h1 align="center">Frontend Skills dla agentów AI</h1>

<p align="center">
  <strong>Claude Code, Codex, Cursor, Copilot, Gemini CLI i 12 innych agentów poznaje Twój projekt, buduje dostępne, spójne i szybkie interfejsy i sprawdza własną pracę: z regułą, linią i źródłem.</strong>
</p>

```sh
npx github:dawidolko/frontend-skills init
```

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencja-MIT-8a00ad" alt="Licencja: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A5%2020-8a00ad" alt="Node.js 20 lub nowszy">
  <img src="https://img.shields.io/badge/zale%C5%BCno%C5%9Bci-0-8a00ad" alt="Zależności w działaniu: 0">
  <a href="https://skills.dawidolko.pl/pl/skills/"><img src="https://img.shields.io/badge/skille-79-2a1733" alt="79 skilli"></a>
  <a href="https://skills.dawidolko.pl/pl/rules/"><img src="https://img.shields.io/badge/regu%C5%82y-379-2a1733" alt="379 reguł"></a>
  <a href="#obsługiwani-agenci"><img src="https://img.shields.io/badge/agenci-17-2a1733" alt="17 agentów kodujących"></a>
</p>

<p align="center">
  <a href="https://skills.dawidolko.pl/pl/"><b>Strona</b></a> ·
  <a href="https://skills.dawidolko.pl/pl/check/"><b>Sprawdź kod w przeglądarce</b></a> ·
  <a href="https://skills.dawidolko.pl/pl/rules/"><b>Słownik reguł</b></a> ·
  <a href="docs/commands/README.md">Komendy</a> ·
  <a href="https://skills.dawidolko.pl/pl/how-it-works/">Jak to działa</a> ·
  <a href="README.md">English</a>
</p>

---

**Przed.** Zwykły formularz, jaki pisze generator ([cały plik](fixtures/showcase/before/newsletter.html)):

```html
<img src="workshop.jpg">
<input class="field" type="email" name="email" placeholder="Email">
<p class="hint">One letter a month.</p>                              <!-- #9ca3af on white, 11px -->
<div class="send" onclick="this.closest('form').submit()">Submit</div>
<p>Read our <a href="/privacy">here</a>.</p>
```

<!-- run: audit | in: fixtures/showcase/before -->
```text
$ npx github:dawidolko/frontend-skills audit
1 file, 155 rules: 3 critical, 4 serious, 5 moderate, 2 minor.
  critical a11y/img-alt  1× (first: newsletter.html:15)
  critical a11y/input-label  1× (first: newsletter.html:17)
  critical a11y/zoom-not-blocked  1× (first: newsletter.html:6)
  serious  a11y/contrast-literal  2× (first: newsletter.html:9)
  serious  a11y/html-lang  1× (first: newsletter.html:2)
1 of them can be fixed without a decision: audit --fix (--dry-run shows the changes first).
Report: frontend-report.md
Explain a rule: frontend-skills explain a11y/img-alt
Failed: findings at serious or above.
```

**Po.** Ten sam formularz po poprawkach ([cały plik](fixtures/showcase/after/newsletter.html)):

```html
<img src="workshop.jpg" alt="Two people repair a wooden chair" width="640" height="400">
<label for="email">Email</label>
<input class="field" id="email" type="email" name="email" autocomplete="email" aria-describedby="hint" required>
<p class="hint" id="hint">One letter a month.</p>                    <!-- #4b5563 on white, 14px -->
<button class="send" type="submit">Send me the letter</button>
<p>Read our <a href="/privacy">privacy notice</a>.</p>
```

<!-- run: audit | in: fixtures/showcase/after -->
```text
$ npx github:dawidolko/frontend-skills audit
1 file, 155 rules: 0 critical, 0 serious, 0 moderate, 0 minor.
Report: frontend-report.md
Passed: nothing at serious or above.
```

Wynik jest prawdziwy; `npm run docs` uruchamia go na nowo przy każdej zmianie. [Wklej własny kod](https://skills.dawidolko.pl/pl/check/), żeby wypróbować silnik w przeglądarce, bez instalowania i bez wysyłania czegokolwiek.

**Co dostaje Twój agent**

- **Skille** do konkretnego zadania: [79](docs/skills/README.md), od [hierarchii wizualnej](docs/skills/fe-ui-craft.md), [UX formularzy](docs/skills/fe-form-ux.md) i [stanów pustych i błędów](docs/skills/fe-ui-states.md) po [okna dialogowe](docs/skills/fe-a11y-dialog.md), [Core Web Vitals](docs/skills/fe-core-web-vitals.md) i [dane strukturalne](docs/skills/fe-structured-data.md); dla React, Next.js, Vue, Nuxt, Angulara, Svelte, Astro, Solid, Qwik, Tailwinda, shadcn/ui, Base UI, Radix, Bits UI, Reka UI i Kobalte.
- **Reguły** z identyfikatorem, powodem, poprawką i publicznym źródłem: [379](docs/rules.md), z czego 255 sprawdzanych w kodzie bez przeglądarki.
- **Najpierw Twoje zasady**: Twoja funkcja `rem()`, font z ikonami, tokeny i potwierdzone lekcje wygrywają z każdym skillem.

Projekt jest darmowy, na licencji MIT, nie ma zależności w działaniu i niczego nie wysyła. Pomaga pracować w kierunku WCAG 2.2 AA, dobrych wyników w Lighthouse i układów, które trzymają się od 320 px w górę. Automatyczne testy znajdują tylko część problemów; raport mówi, które części wymagają człowieka.

Skille i reguły są po angielsku, bo czytają je agenci; wszystko wokół nich (strona, ten plik) jest też po polsku.

## Spis treści

- [Szybki start](#szybki-start)
- [Co się dzieje](#co-się-dzieje)
- [Nagrania](#nagrania)
- [Przykładowy raport](#przykładowy-raport)
- [Obsługiwani agenci](#obsługiwani-agenci)
- [Słownik i jak reguły dopasowują się do projektu](#słownik-i-jak-reguły-dopasowują-się-do-projektu)
- [Projekt, który już istnieje](#projekt-który-już-istnieje)
- [Komendy](#komendy)
- [Koszt w tokenach](#koszt-w-tokenach)
- [Czego automatyczne testy nie zrobią](#czego-automatyczne-testy-nie-zrobią)
- [FAQ](#faq)
- [Jak pomóc](#jak-pomóc)
- [Licencja](#licencja) · [Autor](#autor)

## Szybki start

W katalogu głównym projektu front-endowego (Node.js 20 lub nowszy):

```sh
npx github:dawidolko/frontend-skills init
```

Bez konta, bez instalacji, bez budowania: `npx` uruchamia komendę prosto z tego repozytorium. Dodaj `--dry-run`, żeby zobaczyć plan bez zapisywania czegokolwiek, a `uninstall` usuwa wszystko, co zostało zapisane.

## Co się dzieje

1. **Poznaje projekt.** Frameworki i ich zainstalowane wersje, TypeScript, stylowanie, testy, narzędzia budowania i lintowania, pakiety monorepo, zwykłą stronę HTML i Twoje własne konwencje (funkcję px na rem, font z ikonami, design tokeny). Wynik to `.frontend-skills/profile.json`, który commitujesz.
2. **Instaluje pasujące skille dla każdego agenta, którego używasz.** Znajduje agentów już skonfigurowanych w projekcie (albo bierze `--agents claude,cursor,copilot`), wybiera najmniej folderów skilli, które czyta każdy z nich, zapisuje reguły ograniczone do typów plików tam, gdzie agent to obsługuje (reguła CSS nie jest wczytywana, gdy edytujesz test), i dodaje jeden krótki, oznaczony blok do `AGENTS.md`, `CLAUDE.md` albo `GEMINI.md`. Nic, co napisałeś, nie jest nadpisywane; każdy zapisany plik jest zapamiętany.
3. **Sprawdza kod i pisze raport.** Testy statyczne działają na HTML, JSX i TSX, szablonach Vue, Svelte, Astro i Angulara, CSS, SCSS i Less. Każde znalezisko ma identyfikator reguły, `plik:linię`, powód, poprawkę i źródło. `frontend-report.md` jest dla Ciebie; `audit --json` to zwięzła wersja dla agentów.

Od tej chwili agent czyta profil i skille, zanim napisze kod front-endu, uruchamia `audit --changed` po zmianie i podaje identyfikatory reguł w code review.

## Nagrania

Prawdziwe sesje na [`fixtures/projects/react-vite`](fixtures/projects/react-vite), małym projekcie React, TypeScript i Tailwind z kilkoma typowymi błędami. Nagrane skryptem, który uruchamia komendę, zachowuje jej prawdziwy wynik i czas, i rysuje go jako animowany SVG (przy ograniczonym ruchu widać od razu ostatni ekran).

**`init`**: wykrywa React 19, TypeScript i Tailwind, znajduje Claude Code i Cursora, instaluje 61 z 79 skilli w jednym folderze, który czytają oba, i uruchamia pierwszy audyt.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://skills.dawidolko.pl/media/init.png">
  <img src="https://skills.dawidolko.pl/media/init.svg" alt="Terminal: frontend-skills init wykrywa react 19.3.1, typescript 7.0.2, tailwind, vitest i testing-library, instaluje 61 skilli dla Claude Code i Cursora w .claude/skills, zapisuje 245 plików, aktualizuje CLAUDE.md i uruchamia pierwszy audyt: 2 krytyczne, 3 poważne, 4 umiarkowane i 5 drobnych znalezisk." width="100%">
</picture>

**`audit`**: liczby według wagi, najczęstsze reguły, gdzie jest raport. Kod wyjścia to 1, bo coś ma wagę `serious` lub wyższą, więc CI może się na tym zatrzymać.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://skills.dawidolko.pl/media/audit.png">
  <img src="https://skills.dawidolko.pl/media/audit.svg" alt="Terminal: frontend-skills audit czyta 3 pliki 179 regułami i zgłasza a11y/img-alt i a11y/input-label jako krytyczne, a11y/focus-visible i a11y/no-click-on-static jako poważne, js/asset-import jako umiarkowane, każde z pierwszym plikiem i linią." width="100%">
</picture>

**`explain a11y/img-alt`**: cała reguła, ten sam tekst, którego używają raport, agenci i strona.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://skills.dawidolko.pl/media/explain.png">
  <img src="https://skills.dawidolko.pl/media/explain.svg" alt="Terminal: frontend-skills explain a11y/img-alt wypisuje regułę (critical, static, WCAG 1.1.1 poziom A), dlaczego jest ważna, jak ją poprawić, zły i dobry przykład, trzy źródła i skill, który jej uczy." width="100%">
</picture>

Obrazy statyczne: [init](https://skills.dawidolko.pl/media/init.png) · [audit](https://skills.dawidolko.pl/media/audit.png) · [explain](https://skills.dawidolko.pl/media/explain.png).

## Przykładowy raport

Fragment pliku `frontend-report.md`, który zapisało powyższe nagranie (raport jest po angielsku, jak reguły):

````markdown
# Front-end report

Project: `shop` · 2026-12-30 · 3 files read, 179 static rules run.

| critical | serious | moderate | minor |
| ---: | ---: | ---: | ---: |
| 2 | 3 | 4 | 5 |

**Result: findings at `serious` or above.**

Automated checks find only part of the problems; the checklist at the end needs a person.

## Critical

### `a11y/img-alt` Every img and area element has an alt attribute; a decorative image has alt="".

Why: Without alt, a screen reader announces the file name or nothing, and the image's meaning is lost; when the image fails to load, nothing replaces it.

Fix: Describe what the image says in this context (`alt="Revenue grew 20% in 2026"`), not what it looks like. For an image that only decorates, write `alt=""` so assistive technology skips it. […]

Sources: [WCAG 2.2, Understanding SC 1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) · [MDN, the img element (alt)](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img) · […]

- `src/App.tsx:8` <img> has no alt attribute; describe it, or use alt="" if it is decorative.

## Serious

### `a11y/focus-visible` Never remove the focus outline without drawing a visible replacement for keyboard focus.
[…]
- `src/App.tsx:16` outline-none removes the focus indicator; add a focus-visible:ring-* or focus-visible:outline-* class.
- `src/app.css:9` "a:focus" removes the focus outline with no visible replacement.
````

Pełny raport kończy się tym, czego nie sprawdzono: regułami, które potrzebują wyrenderowanej strony (dla nich `audit --url http://localhost:5173`), i regułami ręcznymi zainstalowanych skilli w formie listy kontrolnej.

Dla agentów `audit --json` wypisuje jeden wpis na regułę i żadnej prozy poza poprawką (tu skrócone):

```json
{"v":1,"failOn":"serious","failed":true,"counts":{"critical":2,"serious":3,"moderate":4,"minor":5},"rules":{"a11y/img-alt":{"s":"critical","fix":"Describe what the image says in this context (alt=\"Revenue grew 20% in 2026\"), not what it looks like.","at":["src/App.tsx:8"]},"a11y/focus-visible":{"s":"serious","fix":"Style :focus-visible instead of removing focus styles: …","at":["src/App.tsx:16","src/app.css:9"]}, …}}
```

## Obsługiwani agenci

Każdy agent dostaje te same skille, napisane raz i zamienione na format, który opisuje jego dokumentacja. Formaty sprawdzono w dokumentacji każdego producenta 11 listopada 2026; źródła i limity są w [`docs/agents.md`](docs/agents.md).

| Agent | id w `--agents` | Folder skilli | Reguły ograniczone do plików | Plik zawsze wczytywany |
| --- | --- | --- | --- | --- |
| Claude Code | `claude` | `.claude/skills/` | `.claude/rules/*.md` (`paths`) | `CLAUDE.md` |
| OpenAI Codex | `codex` | `.agents/skills/` | brak | `AGENTS.md` |
| Cursor | `cursor` | `.agents/skills/`, `.cursor/skills/`, `.claude/skills/` | `.cursor/rules/*.mdc` (`globs`) | `AGENTS.md` |
| GitHub Copilot | `copilot` | `.github/skills/`, `.claude/skills/`, `.agents/skills/` | `.github/instructions/*.instructions.md` (`applyTo`) | `AGENTS.md` |
| Gemini CLI | `gemini` | `.agents/skills/`, `.gemini/skills/` | brak | `GEMINI.md` |
| Antigravity CLI | `antigravity` | `.agents/skills/` | `.agents/rules/*.md` (`trigger: glob`) | `AGENTS.md` |
| Devin i Windsurf | `devin` (`windsurf`) | `.agents/skills/`, `.devin/skills/` | `.devin/rules/*.md` (`trigger: glob`) | `AGENTS.md` |
| OpenCode | `opencode` | `.opencode/skills/`, `.claude/skills/`, `.agents/skills/` | brak | `AGENTS.md` |
| Cline | `cline` | `.cline/skills/`, `.claude/skills/` | `.clinerules/*.md` (`paths`) | `AGENTS.md` |
| Zed | `zed` | `.agents/skills/` | brak | pierwszy z jego listy, np. `AGENTS.md` |
| JetBrains Junie | `junie` | `.junie/skills/`, `.agents/skills/` (zaufane projekty) | brak | `AGENTS.md` |
| Kiro | `kiro` | `.kiro/skills/` | `.kiro/steering/*.md` (`fileMatch`) | `AGENTS.md` |
| Augment | `augment` | `.augment/skills/`, `.claude/skills/`, `.agents/skills/` | nieudokumentowane | `AGENTS.md` |
| Trae | `trae` | `.trae/skills/` | `.trae/rules/*.md` (`globs`) | `AGENTS.md` (po włączeniu) |
| Continue | `continue` | brak | `.continue/rules/*.md` (`globs`) | brak |
| Amazon Q Developer | `amazonq` | brak | `.amazonq/rules/*.md` (zawsze stosowane) | brak |
| Aider | `aider` | brak | brak | `CONVENTIONS.md` przez `.aider.conf.yml` |

Gdy kilku agentów czyta ten sam folder, jedna kopia służy wszystkim; gdy duplikatu nie da się uniknąć (na przykład Cursor czyta i `.agents/skills/`, i `.claude/skills/`), mówią o tym plan i `doctor`. Agenci bez skilli dostają krótkie pliki, które wskazują na tę jedną kopię.

## Słownik i jak reguły dopasowują się do projektu

Każda reguła ma identyfikator, na przykład `a11y/img-alt`, `css/rem-helper` albo `perf/lcp-image-priority`, jedno zdanie, wagę (`critical`, `serious`, `moderate`, `minor`, ta sama skala co w axe-core) i co najmniej jedno źródło: WCAG 2.2 z numerem kryterium sukcesu, WAI-ARIA Authoring Practices, specyfikacje WHATWG i W3C, MDN, web.dev, dokumentację frameworka albo przewodniki stylu W3Schools. Tekst jest nasz własny; źródło jest podlinkowane. Ten sam identyfikator pojawia się w skillach, znaleziskach, `explain`, code review i w [słowniku na stronie](https://skills.dawidolko.pl/pl/rules/), więc człowiek i agent zawsze mówią o tym samym.

Dziś: **379 reguł** w 28 obszarach (255 sprawdzanych w kodzie, 20 w przeglądarce, 104 do przejrzenia przez człowieka albo agenta; [wszystkie](docs/rules.md)) i **79 skilli** ([wszystkie](docs/skills/README.md)): projektowanie i UX (warstwa wizualna, typografia, kolor, tokeny, stany, formularze, nawigacja, wyszukiwanie, pierwsze kroki, teksty interfejsu, tabele danych, wykresy, pulpity), dostępność (podstawy, ARIA, klawiatura, formularze, okna dialogowe, menu, zakładki i akordeony, comboboxy, tabele, multimedia, karuzele i powiadomienia, warstwa wizualna, testowanie), podstawy (HTML, formularze, popovery i nakładki, JavaScript, TypeScript, układy responsywne, urządzenia mobilne), stylowanie (architektura CSS, layout, nowoczesny CSS, Sass, Tailwind, ikony, animacje), wydajność (Core Web Vitals, Lighthouse, dostarczanie, fonty, obrazy, przejścia między stronami i prerendering, budżety), jakość (bezpieczeństwo, metadane SEO, dane strukturalne, internacjonalizacja, testy, testy wizualne, aplikacje instalowane, narzędzia), frameworki (React, Next.js, Vue, Nuxt, Angular, Svelte, SvelteKit, Astro, Solid, Qwik, web components, biblioteki komponentów, pobieranie danych, stan) i praca (audyt, poprawki, review, przegląd projektu wizualnego, nauka projektu, komponenty).

**Reguły używają narzędzi Twojego projektu.** `init` zapisuje znalezione helpery, a reguły, które od nich zależą, podają je w poprawce. Na [`fixtures/projects/scss-helpers`](fixtures/projects/scss-helpers), gdzie jest funkcja Sass `rem-calc()` i font z ikonami z Fantasticona z prefiksem `ico-`, blok wczytywany przez każdego agenta dostaje:

```markdown
### This project

- Sizes: write rem with `rem-calc()` (defined in `src/styles/_functions.scss`), not raw px.
- Icons: use the generated classes `ico-<name>`; add a new icon as an SVG in `src/icons` and rebuild (fantasticon).
- Design tokens (style-dictionary): take colours, spacing and type from `tokens/color.tokens.json`; never hard-code them.
```

a audyt mówi językiem projektu:

```text
minor  css/rem-helper      src/styles/main.scss:12  padding: 24px uses px; write rem-calc(24px) like the rest of the project.
minor  html/project-icons  index.html:9             This icon is an image file; use the generated class "ico-close" with aria-hidden="true".
```

Wykrywane helpery: funkcja px na rem (`rem-calc`, `rem`, `to-rem`, `px-to-rem`…), krok budowania zamieniający px na rem, font z ikonami albo sprite SVG, pliki design tokenów i custom properties. Jeśli któregoś brakuje albo jest błędny, popraw `profile.helpers` i ustaw `"source": "person"`; Twój wpis przetrwa kolejne uruchomienia. Lekcje, które potwierdzisz (`learn --lesson "…"`), trafiają do `.frontend-skills/lessons.md`, który każdy skill czyta jako pierwszy.

## Projekt, który już istnieje

Projekt, który nigdy nie miał audytu, zaczyna od długiej listy, a nikt nie poprawi 300 znalezisk w jedno popołudnie. Trzy opcje sprawiają, że audyt przydaje się od pierwszego dnia:

```sh
npx github:dawidolko/frontend-skills audit --lines --base main     # tylko to, co ta gałąź dodała albo zmieniła
npx github:dawidolko/frontend-skills audit --update-baseline       # przyjmij dzisiejsze znaleziska, błąd tylko przy nowych
npx github:dawidolko/frontend-skills audit --sarif frontend.sarif  # dla GitHub code scanning i edytorów
```

Punkt odniesienia to jeden plik, `.frontend-skills/baseline.json`, który commitujesz. Pamięta każde znalezisko po treści jego linii, więc przeniesienie kodu nie przywraca starych znalezisk, a zmiana linii już tak. `--no-baseline` pokazuje znowu wszystko. Jeden plik sprawdzisz bez instalowania czegokolwiek: wklej go na [skills.dawidolko.pl/pl/check](https://skills.dawidolko.pl/pl/check/). Ten sam silnik działa w Twojej przeglądarce i kod z niej nie wychodzi.

## Komendy

Każda ma [stronę z prawdziwym wynikiem](docs/commands/README.md) (po angielsku), przyjmuje `--cwd <katalog>` i `--help`, a `--json` daje wynik dla maszyn tam, gdzie ma to sens.

| Komenda | Co robi |
| --- | --- |
| [`init`](docs/commands/init.md) | Wykrywa stos i agentów, zapisuje profil, pokazuje plan, instaluje, uruchamia pierwszy audyt. `--agents a,b`, `--only design,fe-react`, `--without <obszar>`, `--format skills\|rules\|both`, `--dry-run`, `--yes`. |
| [`audit [ścieżka]`](docs/commands/audit.md) | Sprawdza kod i zapisuje `frontend-report.md`. `--changed` (tylko pliki zmienione względem `--base`), `--lines` (tylko znaleziska w liniach, które dodałeś albo zmieniłeś), `--update-baseline`, `--sarif <plik>`, `--json`, `--fail-on <waga>`, `--url <adres>` dla Lighthouse i axe-core na działającej stronie (pobierane dopiero po Twojej zgodzie). |
| [`review [ścieżka]`](docs/commands/review.md) | Spis wyglądu: używane rozmiary pisma, odstępy, kolory, promienie, cienie, warstwy i czasy, prawie równe kolory, oznaki szablonowego wyglądu i pytania dla człowieka. |
| [`contrast <tekst> <tło>`](docs/commands/contrast.md) | Kontrast WCAG dwóch kolorów i najbliższa para, która przechodzi. |
| [`search <słowa>`](docs/commands/search.md) | Szuka reguł i skilli, gdy nie znasz identyfikatora. |
| [`explain <reguła lub skill>`](docs/commands/explain.md) | Reguła: powód, poprawka, przykłady, źródła. Albo skill: co mówi agentowi. |
| [`list`](docs/commands/list.md) | Skille pasujące do projektu z kosztem w tokenach; `--all` dla wszystkich, `--rules` dla słownika. |
| [`learn`](docs/commands/learn.md) | Wykrywa stos ponownie po zmianie albo zapisuje potwierdzoną lekcję przez `--lesson`. |
| [`doctor`](docs/commands/doctor.md) | Dla każdego agenta: które pliki są, czy są aktualne, duplikaty. Kod wyjścia 1, gdy czegoś brakuje albo jest nieaktualne. |
| [`update`](docs/commands/update.md) | Instaluje zapisany wybór z bieżącej wersji; pliki, które zmieniłeś, zostają i są wypisane. |
| [`uninstall`](docs/commands/uninstall.md) | Usuwa dokładnie to, co jest w zapisie instalacji; plik, który edytowałeś, zostaje. |
| [`tokens`](docs/commands/tokens.md) | Szacowany koszt w tokenach tego, co jest zainstalowane. |
| [`new rule`, `new skill`](docs/commands/new.md) | Dla współtwórców: tworzy szkielet plików. |

Kody wyjścia `audit`: `0` nic na poziomie `--fail-on` lub wyżej (domyślnie `serious`), `1` coś jest, `2` błąd użycia, `3` potrzebne narzędzie jest niedostępne.

## Koszt w tokenach

Agent zawsze płaci za listę nazw i opisów skilli oraz blok instrukcji; treść skilla jest wczytywana dopiero, gdy agent go używa, a plik referencyjny dopiero, gdy potrzebuje go konkretny krok. Budżety pilnuje `npm run check`: najwyżej 400 znaków na opis, 1800 tokenów na `SKILL.md`, 250 tokenów na blok instrukcji.

Zmierzone 30 grudnia 2026 na `fixtures/projects/react-vite` po `init` (Claude Code i Cursor, 61 skilli) komendą `npx github:dawidolko/frontend-skills tokens`:

| Co | Kiedy jest wczytywane | Tokeny |
| --- | --- | ---: |
| 61 opisów skilli + blok instrukcji | zawsze, w każdym agencie | ~5217 (~5082 + ~135) |
| to samo z `--without design` (48 skilli) | zawsze, w każdym agencie | ~4217 |
| jeden plik reguł ograniczony do plików | gdy otwarty jest pasujący plik | ~433 |
| treść jednego skilla | gdy agent używa skilla | od ~587 do ~1157 |
| jeden plik referencyjny | gdy potrzebuje go krok | od ~712 do ~2711 |
| opisy wszystkich 79 skilli | gdyby zainstalować wszystkie | ~6498 |

Liczby pochodzą z estymatora samej komendy, skalibrowanego na tokenizerze o200k (łączny błąd 3,2% na Markdownie tego repozytorium; metoda w [`docs/tokens.md`](docs/tokens.md)). Tokenizery innych modeli liczą trochę inaczej, więc służą do porównań, nie do przewidywania rachunku. `tokens --all` wypisuje koszt każdego skilla w pakiecie; `--only` i `--without` pomijają to, czego nie potrzebujesz.

## Czego automatyczne testy nie zrobią

Audyt statyczny zgłasza tylko to, czego dowodzi kod źródłowy; fałszywy alarm kosztuje więcej zaufania niż przeoczone znalezisko. Zostają trzy rodzaje problemów:

| Znalezione w kodzie (`audit`) | Potrzebują wyrenderowanej strony (`audit --url`) | Potrzebują człowieka |
| --- | --- | --- |
| Brak `alt`, `lang`, tytułu, viewportu; zablokowany zoom; dodatni `tabindex`; obsługa kliknięcia na elementach statycznych; pola bez etykiet; usunięty obrys fokusu; obrazy bez wymiarów; skrypty blokujące renderowanie; fonty bez `font-display`; za duże obrazy; kontrast kolorów ustawionych w jednej regule CSS | Kontrast przez kaskadę, nazwy liczone przez komponenty, landmarki i nagłówki w końcowym DOM, kolejność fokusu, rozmiar celu, wydajność w Lighthouse (LCP, CLS, TBT), SEO i dobre praktyki | Czy tekst alternatywny mówi to, co trzeba, komunikaty błędów, kolejność czytania, pułapki klawiatury we własnych widżetach, co odczytuje czytnik ekranu, obciążenie poznawcze |

Czysty audyt nie znaczy, że strona jest zgodna z WCAG. Raport wypisuje ręczne kontrole zainstalowanych skilli, żeby o nich nie zapomnieć.

## FAQ

**Czy wysyła gdzieś mój kod?**
Nie. Nie ma telemetrii ani połączeń sieciowych poza tymi, które sam uruchamiasz: `npx` pobierającym komendę i `audit --url`, który pyta, zanim pobierze Lighthouse i axe-core do pamięci podręcznej poza projektem.

**Czy nadpisze moje pliki?**
Nie. Wspólne pliki, takie jak `AGENTS.md`, dostają jeden blok między `<!-- frontend-skills:start -->` a `<!-- frontend-skills:end -->`; tekst poza nim nie jest ruszany. Każdy zapisany plik jest zapamiętany z hashem, `update` pomija pliki, które zmieniłeś, a `uninstall` usuwa tylko to, co się nadal zgadza.

**Jakie projekty rozumie?**
React, Next.js, Vue, Nuxt, Angular, Svelte, SvelteKit, Astro, Solid, Qwik, web components i zwykłe strony HTML; Base UI, Radix, shadcn/ui, Bits UI, Reka UI i Kobalte; CSS, Sass, Less i Tailwind; pakiety npm, pnpm, Yarn, Lerna i Nx. Folder bez `package.json` jest traktowany jak zwykła strona.

**Czy mogę wyciszyć znalezisko?**
Napisz `fs-ignore <id reguły>` w komentarzu w tej linii albo linię wyżej, albo dodaj identyfikator do `audit.ignore` w profilu (ścieżki do `audit.exclude`).

**Czy mogę uruchamiać to w CI?**
Tak: `npx github:dawidolko/frontend-skills audit --changed --base origin/main --fail-on serious`. Kod wyjścia mówi zadaniu, czy ma się nie udać; `--json` daje zwięzły wynik.

**Dlaczego agent pokazuje skill dwa razy?**
Niektórzy agenci czytają więcej niż jeden folder skilli. Instalator wybiera najmniej folderów i ostrzega, gdy duplikatu nie da się uniknąć; mniej agentów w `--agents` albo `--format rules` go usuwa.

**Czy zmieni wygląd mojego projektu?**
Nie. Skille projektowe każą agentowi najpierw przeczytać dwa Twoje ekrany i zachować Twoje tokeny, rozmiary i słowa. O nowy kierunek trzeba poprosić.

**Czym to się różni od lintera?**
Linter sprawdza to, co napisano. Tu agent dowiaduje się też, jak pisać, w formacie 17 agentów; to, czego żaden linter nie zobaczy (stany, słowa, hierarchia, ścieżki klawiatury), dostaje jako pytania do przeglądu, i nie trzeba niczego konfigurować. ESLint, Biome czy Stylelint zostaw obok.

**Czy to jest darmowe?**
Tak, na licencji MIT, bez konta.

## Jak pomóc

Zgłoszenia i pull requesty są mile widziane. Komenda nie ma zależności w działaniu ani kroku budowania; do pracy nad nią potrzebny jest Node.js 22 lub nowszy.

```sh
npm ci
npm run check            # Biome, walidator skilli i reguł, nagłówki, linki, szacowanie tokenów, wszystkie testy
node cli/index.mjs --help
```

**Dodanie reguły** (szczegóły i szablony w [`docs/authoring.md`](docs/authoring.md), po angielsku):

1. Najpierw poszukaj istniejącego identyfikatora: `node cli/index.mjs list --rules`.
2. `node cli/index.mjs new rule <obszar>/<nazwa> --static` tworzy pliki. Uzupełnij `rule.md`: `id`, `title` (jedno zdanie), `severity`, `check`, `applies`, co najmniej jednym źródłem z publicznego standardu albo dokumentacji producenta i `skill`, który jej uczy; potem `## Why`, `## Fix` i `## Examples` własnymi słowami.
3. Dla `check: static` dodaj `check.mjs` (zgłaszaj tylko to, czego dowodzi kod) oraz `fixtures/bad.<rozszerzenie>` i `fixtures/good.<rozszerzenie>`; dobry plik zawiera trudne przypadki, które test musi przepuścić.
4. Dodaj identyfikator do `metadata.rules` skilla, który jest jej właścicielem, a jeśli jest dość ważna, do jego sekcji `## Rules`.
5. Uruchom `npm run check` i nigdy nie podnoś budżetu ani nie osłabiaj testu, żeby przeszedł.

Jak to jest zbudowane: [`docs/architecture.md`](docs/architecture.md). Czego brakuje i co dalej: [`docs/roadmap.md`](docs/roadmap.md).

Jeśli projekt Ci pomógł, gwiazdka ułatwi innym znalezienie go.

## Licencja

[MIT](LICENSE).

## Autor

Autor: [Dawid Olko](https://dawidolko.pl). Strona: [skills.dawidolko.pl](https://skills.dawidolko.pl/pl/).
