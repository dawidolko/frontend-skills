<p align="center">
  <a href="https://skills.dawidolko.pl/pl/"><img src="docs/media/banner.svg" alt="Frontend Skills: piszesz jedno zdanie, a agent kodujący dostaje projekt, skille do jego budowy i audyt" width="100%"></a>
</p>

<h1 align="center">Frontend Skills dla agentów AI</h1>

<p align="center">
  <strong>System projektowy z jednego zdania, skille, które uczą agenta go budować, i audyt, który sprawdza wynik.<br>Dla Claude Code, Codeksa, Cursora, Copilota, Gemini CLI i 12 innych.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencja-MIT-8a00ad" alt="Licencja: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A5%2020-8a00ad" alt="Node.js 20 lub nowszy">
  <img src="https://img.shields.io/badge/zale%C5%BCno%C5%9Bci-0-8a00ad" alt="Zależności w działaniu: 0">
  <a href="https://skills.dawidolko.pl/pl/skills/"><img src="https://img.shields.io/badge/skille-87-2a1733" alt="87 skilli"></a>
  <a href="https://skills.dawidolko.pl/pl/rules/"><img src="https://img.shields.io/badge/regu%C5%82y-395-2a1733" alt="395 reguł"></a>
  <a href="docs/reference.pl.md#obsługiwani-agenci"><img src="https://img.shields.io/badge/agenci-17-2a1733" alt="17 agentów kodujących"></a>
</p>

<p align="center">
  <a href="https://skills.dawidolko.pl/pl/studio/"><b>Wypróbuj Studio</b></a> ·
  <a href="https://skills.dawidolko.pl/pl/library/"><b>Biblioteka projektowa</b></a> ·
  <a href="https://skills.dawidolko.pl/pl/check/"><b>Sprawdź swój kod</b></a> ·
  <a href="https://skills.dawidolko.pl/pl/rules/">Reguły</a> ·
  <a href="docs/reference.pl.md">Opis szczegółowy</a> ·
  <a href="README.md">English</a>
</p>

## Jedno zdanie, gotowy projekt

<table>
<tr>
<td width="33%"><a href="https://skills.dawidolko.pl/pl/studio/#brief=clinic%20booking%2C%20calm%2C%20for%20older%20people"><img src="docs/media/brief-clinic.webp" alt="strona przychodni w morskiej zieleni z tabelą wolnych terminów" width="100%"></a><br><sub>clinic booking, calm, for older people</sub></td>
<td width="33%"><a href="https://skills.dawidolko.pl/pl/studio/#brief=ceramics%20shop%2C%20warm%2C%20handmade"><img src="docs/media/brief-shop.webp" alt="strona sklepu na bladym różu z dużym zdjęciem misek" width="100%"></a><br><sub>ceramics shop, warm, handmade</sub></td>
<td width="33%"><a href="https://skills.dawidolko.pl/pl/studio/#brief=repair%20festival%2C%20loud%2C%20yellow"><img src="docs/media/brief-event.webp" alt="żółta strona festiwalu z bardzo dużym pismem" width="100%"></a><br><sub>repair festival, loud, yellow</sub></td>
</tr>
<tr>
<td width="33%"><a href="https://skills.dawidolko.pl/pl/studio/#brief=dispatch%20board%20for%20a%20transport%20company%2C%20dark%2C%20dense"><img src="docs/media/brief-freight.webp" alt="ciemna tablica odjazdów z tabelą" width="100%"></a><br><sub>dispatch board for a transport company, dark, dense</sub></td>
<td width="33%"><a href="https://skills.dawidolko.pl/pl/studio/#brief=shift%20planning%20app%20for%20caf%C3%A9s%2C%20friendly"><img src="docs/media/brief-launch.webp" alt="brzoskwiniowa strona aplikacji z grafikiem tygodnia" width="100%"></a><br><sub>shift planning app for cafés, friendly</sub></td>
<td width="33%"><a href="https://skills.dawidolko.pl/pl/studio/#brief=flat%20for%20rent%2C%20premium"><img src="docs/media/brief-property.webp" alt="strona mieszkania ze zdjęciami trzech pokoi" width="100%"></a><br><sub>flat for rent, premium</sub></td>
</tr>
</table>

Każdy obraz to nietknięty wynik polecenia `design` dla zdania pod nim. Kliknij, żeby otworzyć go w [Studiu](https://skills.dawidolko.pl/pl/studio/) i zmienić słowo: działa w przeglądarce i niczego nie wysyła. Opis może być po polsku.

```sh
npx github:dawidolko/frontend-skills design "przychodnia, spokojnie, dla seniorów"
```

Dostajesz `DESIGN.md` dla agenta, zmienne CSS na dzień i noc, motyw dla Tailwind CSS 4, tokeny, komponenty dla HTML, Reacta albo Vue i stronę podglądu. Żaden model nie jest pytany: słowa opisu wybierają z [biblioteki](docs/design-library.md) (systemy kolorów: 60, pary krojów pisma: 51, style: 24), a każda para tekstu i tła jest mierzona, zanim powstanie plik.

<img src="docs/media/design.svg" alt="Animacja: trzy opisy są wpisywane, a dla każdego pojawiają się styl, kolory, pismo i gotowa strona" width="100%">

## Ta sama strona, przed i po

<table>
<tr><th width="50%">Przed: 36 znalezisk</th><th width="50%">Po: 0 znalezisk</th></tr>
<tr>
<td><img src="docs/media/page-before.webp" alt="Strona przychodni taka, jaką lubi generator: fioletowy gradient, etykieta w pigułce, emoji w kafelkach, bladoszary tekst, klikalne divy" width="100%"></td>
<td><img src="docs/media/page-after.webp" alt="Ta sama strona na systemie projektowym: morska zieleń, duży tekst, formularz z etykietami obok nagłówka i tabela wolnych wizyt" width="100%"></td>
</tr>
</table>

Ta sama przychodnia i te same fakty. Lewa strona jest napisana tak, jak lubią pisać generatory ([źródło](fixtures/showcase-page/before/index.html)), prawa stoi na tokenach i komponentach z polecenia `design` ([źródło](fixtures/showcase-page/after/index.html)). Liczby podał `audit`, a test pilnuje, żeby były prawdziwe.

## Powiedz agentowi to, dostaniesz tamto

| Mówisz | Co się dzieje |
| --- | --- |
| "Zrób spokojny wygląd dla rezerwacji wizyt" | Uruchamia `design`, czyta `DESIGN.md` i buduje z tych tokenów, a nie z przyzwyczajenia |
| "Zbuduj formularz rejestracji" | [`fe-form-ux`](docs/skills/fe-form-ux.md) i [`fe-a11y-forms`](docs/skills/fe-a11y-forms.md): etykiety, autouzupełnianie, błąd przy polu, jeden przycisk |
| "Dodaj tabelę zamówień z filtrami" | [`fe-data-tables`](docs/skills/fe-data-tables.md): sortowanie, stan pusty i wczytywanie, układ na telefon |
| "Czemu to wygląda jak każda strona z AI?" | `review` liczy rozmiary pisma, odstępy i kolory i nazywa oznaki gotowca |
| "Sprawdź, co zmieniłeś" | `audit --changed` podaje regułę, linię, powód, poprawkę i źródło |
| "Popraw to, co nie wymaga decyzji" | `audit --fix` zmienia pliki i wypisuje, co zostało dla Ciebie |

## Instalacja

```sh
npx github:dawidolko/frontend-skills init
```

Czyta projekt, znajduje agentów, których używasz, instaluje pasujące skille i robi pierwszy audyt. `--dry-run` najpierw pokaże plan, a `uninstall` usuwa wszystko, co zostało zapisane. Bez konta i bez budowania.

**Jako wtyczka Claude Code** ([wszystkie osiem](docs/plugins.md)):

```text
/plugin install frontend-skills --marketplace dawidolko/frontend-skills
```

**Jako serwer MCP** w Claude Code ([Codex, Cursor i VS Code](docs/commands/mcp.md)):

```sh
claude mcp add frontend-skills -- npx -y github:dawidolko/frontend-skills mcp
```

**W pull requestach:** [GitHub Action](docs/plugins.md), która zapisuje SARIF i podsumowanie.

## Co jest w środku

| | |
| --- | --- |
| [87 skilli](docs/skills/README.md) | od [hierarchii wizualnej](docs/skills/fe-ui-craft.md) i [pustych stanów](docs/skills/fe-ui-states.md) po React, Vue, Svelte, Angular, Solid, Astro, Next.js, Nuxt i React Native, każdy z rozpisanym przykładem; instalują się tylko te, które pasują do projektu |
| [395 reguł](docs/rules.md) | dostępność, szybkość, SEO, bezpieczeństwo, wygląd i UX, każda z powodem, poprawką i publicznym źródłem; 269 sprawdza się w kodzie bez przeglądarki |
| [Biblioteka projektowa](docs/design-library.md) | systemy kolorów: 60, pary krojów pisma: 51, style: 24, wzorce stron: 44, wykresy: 20, komunikaty: 32; [zobacz je](https://skills.dawidolko.pl/pl/library/) |
| [15 komend](docs/commands/README.md) | `design`, `audit`, `review`, `contrast`, `search`, `explain`, `mcp` i inne; nic nie trzeba instalować, a same nie łączą się z siecią |

Twoje zasady są ważniejsze: funkcja `rem()`, font z ikonami, tokeny i potwierdzone lekcje stoją nad każdym skillem.

## Poprawki, które nie wymagają decyzji

<!-- run: audit --fix --dry-run --force --lang en | in: fixtures/showcase/before | lines: 21 -->
```text
$ npx github:dawidolko/frontend-skills audit --fix --dry-run --force --lang en
--- newsletter.html
+++ newsletter.html
@@ -1,8 +1,8 @@
 <!doctype html>
-<html>
+<html lang="en">
   <head>
     <meta charset="utf-8">
     <title>Newsletter</title>
-    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
+    <meta name="viewport" content="width=device-width, initial-scale=1">
     <style>
       .field { font-size: 14px; outline: none; }

Would fix 2 findings in 1 file:
  newsletter.html  a11y/zoom-not-blocked, a11y/html-lang
Your decision:
  newsletter.html:17  a11y/input-label  <label for="email">Email</label> before it and id="email" on it; the placeholder disappears while typing

1 file, 159 rules: 3 critical, 4 serious, 5 moderate, 2 minor.
  critical a11y/img-alt  1× (first: newsletter.html:15)
[… 7 more lines]
```

Reszta znalezisk potrzebuje człowieka albo agenta, więc każde ma linię i opis tego, co zrobić. [Wklej własny kod](https://skills.dawidolko.pl/pl/check/), żeby wypróbować audyt w przeglądarce.

Pomaga dojść do WCAG 2.2 AA, ale automatyczne testy znajdują tylko część problemów; raport mówi, [co musi sprawdzić człowiek](docs/reference.pl.md#czego-automatyczne-testy-nie-zrobią).

## Więcej

[Co się dzieje w projekcie](docs/reference.pl.md#co-się-dzieje) · [Obsługiwani agenci](docs/reference.pl.md#obsługiwani-agenci) · [Istniejący projekt](docs/reference.pl.md#projekt-który-już-istnieje) · [Koszt w tokenach](docs/reference.pl.md#koszt-w-tokenach) · [FAQ](docs/reference.pl.md#faq) · [Zmiany](CHANGELOG.md) · [Plany](docs/roadmap.md) · [Bezpieczeństwo](SECURITY.md)

## Jak pomóc

Zgłoszenia i pull requesty są mile widziane. Polecenie nie ma zależności w działaniu ani kroku budowania; do pracy nad nim potrzebny jest Node.js 22 lub nowszy.

```sh
npm ci
npm run check            # Biome, walidator skilli i reguł, nagłówki, linki, szacunek tokenów, wszystkie testy
node cli/index.mjs new rule <obszar>/<nazwa> --static
```

[Jak dodać regułę](docs/reference.pl.md#dodawanie-reguły) · [Jak pisać skille](docs/authoring.md) · [Jak to jest zbudowane](docs/architecture.md)

Jeśli to Ci pomogło, gwiazdka ułatwi znalezienie projektu innym.

## Licencja

[MIT](LICENSE). Autor: [Dawid Olko](https://dawidolko.pl).
