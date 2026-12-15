---
{
  "id": "how-browsers-work",
  "title": "Jak funguje prohlížeč: co se stane, když otevřeš web",
  "category": "computers",
  "kind": "article",
  "date": "2026-12-15",
  "intro": "Od kliknutí na odkaz do chvíle, kdy se na obrazovce objeví první slova, někdy neuplyne ani sekunda. Jak prohlížeč najde web a promění kód ve stránku?",
  "tags": [
    "Prohlížeč",
    "DNS",
    "HTTPS"
  ]
}
---

Když na počítači sleduješ YouTube, hledáš informace k domácímu úkolu nebo hraješ hru na webu, používáš **prohlížeč**. Patří sem třeba Chrome, Yandex Browser, Firefox, Safari a Edge.

## Kurýr a překladatel

Představ si internet jako obrovské město. V jednom domě může sídlit několik webů. Prohlížeč jako **kurýr** vyzvedne na správné adrese balíčky se soubory. Jako **překladatel** promění kód uvnitř v text, obrázky, tlačítka a videa.

## Krok 1. Zadáš adresu

Do adresního řádku napíšeš třeba `https://example.org/` nebo klikneš na odkaz. Takové adrese se říká **URL**. Část `example.org` je doménové jméno. Tobě se dobře pamatuje, ale prohlížeč potřebuje k připojení číselnou adresu.

## Krok 2. Prohlížeč hledá IP adresu

**IP adresa** může vypadat třeba takhle — `192.0.2.1`. To je příklad pro výuku. Jeden web může mít víc adres a ty se mohou měnit.

**DNS** funguje jako seznam kontaktů v telefonu. Vybereš „Máma“ a telefon najde její číslo. Podobně prohlížeč pomocí DNS zjistí IP adresu pro `example.org`, pokud už nemá odpověď uloženou.

## Krok 3. Prohlížeč posílá požadavek

**Server** je počítač, který odpovídá na požadavky. Kdyby prohlížeč mluvil česky, řekl by asi tohle.

> Ahoj! Pošleš mi prosím úvodní stránku?

Pravidla této výměny zpráv se nazývají **HTTP**. Pokud adresa začíná na `https://`, prohlížeč nejdřív naváže šifrované spojení. Díky **HTTPS** si lidé, kteří sledují provoz v síti, nemohou přečíst obsah zpráv. To je důležité hlavně při zadávání hesla.

## Krok 4. Server odpovídá

Obvykle nejdřív dorazí dokument HTML. V něm prohlížeč najde odkazy na další soubory a vyžádá si je zvlášť. Představ si stránku jako dům.

| Technologie | Co má na starosti | Co jí odpovídá v domě |
| --- | --- | --- |
| HTML | Strukturu stránky, nadpisy, text, obrázky a tlačítka | Kostra a stěny |
| CSS | Barvy, písmo, velikosti a rozmístění prvků | Tapety, malba a rozmístění nábytku |
| JavaScript | Reakce na tvoje akce, třeba změnu skóre po kliknutí | Výtah, který přijede po stisknutí tlačítka |

Když server stránku nenajde, může vrátit kód **404**. Zkontroluj, jestli v adrese není překlep. Stránku také mohl někdo přesunout nebo smazat.

## Krok 5. Prohlížeč skládá stránku

Je to trochu jako stavět z kostek LEGO podle návodu.

1. Prohlížeč přečte **HTML** a zjistí, z čeho se stránka skládá.
2. Podle **CSS** vypočítá velikost a polohu jednotlivých částí.
3. Vykreslí text, obrázky a tlačítka. Převodu kódu na viditelnou stránku se říká **vykreslování**.
4. Spustí **JavaScript**. Skripty mohou běžet už během sestavování stránky nebo později, třeba po kliknutí.

Proto někdy už čteš nadpis, i když se fotky ještě načítají.

## Co si prohlížeč pamatuje

**Mezipaměť (cache)** uchovává soubory, třeba logo a obrázky. Při další návštěvě je prohlížeč může použít znovu a stránka se často načte rychleji. Je to jako mít oblíbenou knížku doma a ušetřit si cestu do knihovny.

**Cookies** jsou krátké vzkazy, které web ukládá do prohlížeče. V jednom může být číslo tvého nákupního košíku. Až se vrátíš, prohlížeč pošle číslo zpět a obchod najde vybrané zboží. Podobně si web může pamatovat tvoje přihlášení.

## Více webů na více kartách

Na deseti kartách můžeš otevřít deset webů. Prohlížeče často rozdělují práci mezi několik procesů. Když se jedna karta zasekne, ostatní většinou fungují dál. Otevřené stránky zabírají operační paměť. Pokud se počítač zpomalí, zkus nepotřebné karty zavřít.

## Jak tě prohlížeč chrání

- Pod ikonou zámku nebo nastavení vedle adresy najdeš informace o spojení.
- Prohlížeč tě může upozornit na nebezpečí.
- Blokování vyskakovacích oken omezí počet rušivých oken.

**Pamatuj.** I zalepený dopis dostane cizí člověk, když na obálku napíšeš špatnou adresu. HTTPS může používat i podvodný web. Před zadáním hesla si ověř adresu. Pokud tě prohlížeč varuje nebo spojení není zabezpečené, zavři stránku a požádej o pomoc dospělého.

## Celá cesta za pár sekund

1. Zadáš adresu.
2. Prohlížeč zjistí IP adresu pomocí DNS nebo použije uloženou odpověď.
3. Odešle požadavek.
4. Server pošle HTML a na další požadavky také styly, skripty a obrázky.
5. Prohlížeč sestaví a zobrazí stránku.

## Vyzkoušej si to!

Dokážeš změnit nadpis tak, aby se změna ukázala jen tobě?

1. Na počítači klikni pravým tlačítkem na nadpis článku a vyber **Prozkoumat**. V mnoha prohlížečích otevřeš vývojářské nástroje také klávesou **F12**.
2. V panelu prvků najdi označený řádek se značkou `<h1>`. Podle potřeby ho rozbal.
3. Dvakrát klikni na text mezi značkami, napiš „Kotík už ví, jak funguje prohlížeč“ a stiskni **Enter**.
4. Podívej se na nadpis a obnov stránku. Který nadpis se vrátil?

Změna se týkala jen kopie ve tvé kartě. Na serveru zůstal původní text.

## Ověř si znalosti

1. Co funguje jako telefonní seznam internetu?
2. Co určuje barvy a písmo?
3. Co znamená zámek vedle adresy? Dokazuje pravost webu?
4. Co znamená chyba 404?

<details class="callout">
<summary style="cursor:pointer"><strong>Odpovědi</strong></summary>
<ol><li>DNS.</li><li>CSS.</li><li>Spojení je šifrované. Zámek může mít i podvodný web.</li><li>Server na dané adrese stránku nenašel.</li></ol>
</details>

Teď už víš, jak prohlížeč skládá stránku kousek po kousku. Když ti někdo ukáže snímek obrazovky s neuvěřitelným titulkem, otevři původní článek a porovnej text.
