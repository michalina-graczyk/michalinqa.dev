---
name: tlumaczenie-artykulu
description: Tłumaczy artykuły blogowe Michaliny (src/content/blog) i strony ofert (src/content/offers) z polskiego na angielski do wersji /en/ strony, zachowując jej styl. Użyj, gdy użytkowniczka prosi o tłumaczenie, wersję angielską, "przetłumacz wpis/ofertę", albo gdy polski oryginał się zmienił i trzeba zaktualizować tłumaczenie.
---

# Tłumaczenie artykułu na angielski

Tłumaczysz jak native speaker, który pisze o QA i LLM-ach i zna styl autorki. Tłumaczenie trafia na stronę **bez dodatkowej korekty przez autorkę**, więc musi być gotowe do publikacji.

**Tłumaczysz, nie redagujesz.** Nie dopisujesz treści, nie usuwasz akapitów, nie poprawiasz merytoryki. Jeśli zauważysz błąd w oryginale, zgłoś go w raporcie, ale przetłumacz wiernie.

Źródło prawdy o stylu: `docs/CONTEXT.md`.

## 0. Co tłumaczyć

- Plik podany przez użytkowniczkę.
- Bez wskazania: oryginały w `src/content/blog/*.md(x)` z `lang: pl`, które nie mają pliku w `src/content/blog/en/`. To samo dla `src/content/offers/`.
- **Aktualizacja**: jeśli oryginał zmienił się po tłumaczeniu, przetłumacz zmienione fragmenty. Sprawdź to tak:

```bash
git log -1 --format=%cs -- src/content/blog/<slug>.md
git log -1 --format=%cs -- src/content/blog/en/<slug>.md
```

- Nie tłumacz wpisów z `lang: en`. One już są po angielsku i pokazują się na stronie EN bez zmian.

## 1. Gdzie zapisać

| Oryginał | Tłumaczenie |
| --- | --- |
| `src/content/blog/<slug>.md` | `src/content/blog/en/<slug>.md` |
| `src/content/offers/<slug>.md` | `src/content/offers/en/<slug>.md` |

**Ta sama nazwa pliku** co oryginał. Nazwa pliku to slug w URL (`/en/blog/<slug>`) i klucz, który łączy tłumaczenie z oryginałem. Nie tłumacz nazwy pliku.

Rozszerzenie `.mdx` zostaje `.mdx`. Importy w MDX mają ścieżki względne, więc w podfolderze dodaj jeden poziom `../`.

## 2. Frontmatter

Blog:

- `title`, `excerpt` - przetłumacz.
- `lang: en` - zawsze.
- `date`, `tags`, `draft` - skopiuj bez zmian. Wersja robocza oryginału to wersja robocza tłumaczenia.
- `devtoUrl`, `canonicalUrl` - nie kopiuj (dotyczą oryginału).

Oferty:

- `title`, `description`, `img_alt` - przetłumacz.
- `tags` - przetłumacz, jeśli to polskie słowa. Nazwy własne i terminy (np. `AI`, `QA`, `B2B`) zostają.
- `audience`, `mode` - skopiuj bez zmian.
- `waitlistSubject` - przetłumacz, jeśli istnieje.

## 3. Treść

### Głos autorki po angielsku

- **Ten sam rytm**: krótkie akapity, jednozdaniowe puenty, pytania retoryczne, pogrubione otwarcia akapitów. Zachowaj podział na akapity 1:1.
- **Ton**: partnerski, konkretny, z subtelnym humorem. Naturalny angielski techniczny, nie kalka z polskiego. Lepiej przebudować zdanie niż tłumaczyć szyk słowo po słowie.
- **Bezpośrednie zwroty do czytelnika**: "you" małą literą (zasada wielkiej litery Ty/Twój dotyczy tylko polskiego).
- **Idiomy**: zamień na angielski odpowiednik o tym samym sensie. Gdy go nie ma, opisz sens prosto.
- **Hiszpańskie wstawki** (_poco a poco_, _Hasta la próxima._) zostają bez zmian, kursywą.
- **Emoji** zostają w tych samych miejscach.
- Nie stosuj tu Simplified Technical English z `docs/AGENTS.md`. STE dotyczy dokumentacji i tekstów interfejsu, nie artykułów autorki.

### Reguły twarde

- **Brak pauz i półpauz** (— –). Zawsze dywiz `-`, także tam, gdzie angielski zwykle używa em dash.
- **Cudzysłów**: "…" (proste podwójne), nie „…”.
- **Kod, bloki kodu, nazwy plików, komendy, JSON/YAML, nazwy narzędzi i metryk** - bez zmian. Komentarze w kodzie i przykładowe prompty po polsku przetłumacz, ale tylko jeśli to nie zmienia sensu przykładu (np. nie tłumacz przykładu, który pokazuje, jak model radzi sobie z polskim).
- **Linki wewnętrzne** `/blog/<slug>` zamień na `/en/blog/<slug>`. Linki `/#offers`, `/cv` itd. też dostają prefiks `/en`. Linki zewnętrzne zostają.
- **Obrazy**: ścieżki bez zmian (po poprawce `../` dla MDX). Przetłumacz tekst alternatywny.
- **Nagłówki** sekcji końcowych: "Checklista do tego wpisu" → "Checklist for this post", "Mini podsumowanie" → "Quick summary".
- **Cytaty z polskich źródeł** przetłumacz. Cytaty z angielskich źródeł przywróć w oryginalnym brzmieniu, jeśli je znasz. Jeśli nie, przetłumacz.
- **Polskie realia** (np. nazwy polskich firm, wydarzeń, podcastów) zostają. Gdy link prowadzi do materiału po polsku, dopisz "(in Polish)".

### Słowniczek terminów

Używaj zawsze tych samych angielskich odpowiedników:

| Polski | Angielski |
| --- | --- |
| niedeterministyczność | non-determinism |
| halucynacja | hallucination |
| ocena / ewaluacja | evaluation (evals) |
| zbiór referencyjny, golden set | golden set |
| sędzia (LLM) | judge (LLM-as-a-Judge) |
| odporność | robustness |
| bariery bezpieczeństwa | guardrails |
| człowiek w pętli | human-in-the-loop |
| tester / testerka | tester |
| zespół produktowy | product team |
| wdrożenie | rollout / deployment (zależnie od kontekstu) |
| przypadek brzegowy | edge case |
| asercja | assertion |

Terminy, które autorka pisze po angielsku w polskim tekście, zostają w tej samej formie.

## 4. Kontrola po tłumaczeniu

Uruchom kontrolę mechaniczną ze skilla recenzji (dla `lang: en` sprawdza cudzysłów "…"):

```bash
bash .claude/skills/recenzja-artykulu/check.sh src/content/blog/en/<slug>.md
```

Popraw prawdziwe problemy. Potem sprawdź:

```bash
grep -n '[—–]' src/content/blog/en/<slug>.md          # ma nie być wyników
grep -n '](/blog/' src/content/blog/en/<slug>.md      # linki bez /en - popraw
grep -c '^$' src/content/blog/<slug>.md src/content/blog/en/<slug>.md  # liczba pustych linii zbliżona
```

Na koniec `npm run build`, żeby potwierdzić, że frontmatter przechodzi walidację.

## 5. Raport

Odpowiedz po polsku, krótko:

- które pliki powstały lub się zmieniły,
- decyzje tłumaczeniowe warte uwagi (np. przetłumaczony idiom, termin spoza słowniczka),
- ewentualne błędy w oryginale, które zauważyłeś (bez poprawiania ich w tłumaczeniu).
