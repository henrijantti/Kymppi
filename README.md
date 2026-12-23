# Kymppitreeni

Perheen 10 minuutin kehonpainotreeni puhelimeen. Yksi HTML-tiedosto, ei riippuvuuksia eikä palvelinta. Fontit, kuvakkeet, hahmot ja äänet ovat tiedoston sisällä, joten äppi toimii ladattuna myös ilman verkkoa.

## Profiilit

| Profiili | Painotus | Linkki |
|---|---|---|
| Oliver | Jääkiekkomaalivahti: lonkat, sivuttaisliike, reaktio | `#oliver` |
| Oskar | Jalkapallo: tasapaino, laskeutumiset, nopeus | `#oskar` |
| Henri | Liikkuvuus ja kestävyys, palauttava | `#henri` |
| Ida | Eläinleikit aikuisen kanssa, noin 6 min | `#ida` |

## Treenin rakenne

- 2 min lämmittely, 7 × (40 s työ + 20 s vaihto), 1 min loppuverryttely
- Viikkoteemat: Ma voima, Ti nopeus ja reaktio, Ke liikkuvuus, To hypyt, Pe keskivartalo, La perhehaaste, Su venyttely
- Liikkeet vaihtuvat 4 viikon jaksoissa (jakso 1 alkoi 14.12.2026)
- Liikeversio 2 avautuu tasolla 3 ja versio 3 tasolla 5

## Idan leikit

- 1 min lämmittely, 5 × (30 s leikki + 30 s huilaus), 30 s loppu, eri leikit joka päivä
- Jokaisesta leikistä tarra Tarrat-välilehdelle. Ei XP:tä, tasoja, testejä eikä putkea

## Pelillistäminen (Oliver, Oskar, Henri)

- Päiväputki ja viikon jokeripäivä, sunnuntai ei katkaise putkea
- XP ja 8 tasoa, oman lajin hahmo saa varusteita tasoista ja tuulettaa tason noustessa
- Lihakset kasvavat 1 % jokaisesta treenistä, täyteen 100 treenillä
- Hahmoa voi muokata: iho, hiukset, hiusten väri, peliasun väri ja numero
- Keräilykortit avautuvat tasoilla 2, 4, 6 ja 8
- Treenin lopussa juhla: XP-laskuri, konfetti, fanfaari ja uudet merkit
- 15 merkkiä, kuukausitesti ennätyksineen, lauantain perhehaaste
- Perhe-välilehti (vain Henri): yhteistavoite, palkinto ja haastetulokset tasoituskertoimilla

## Äänet

- Suomenkielinen puheohjaus puhelimen omalla äänellä
- Lajin oma merkkiääni työn alkuun: summeri (Oliver), tuomarin pilli (Oskar), lähtöpiippaus (Henri)
- Kaikki äänet syntetisoidaan selaimessa (Web Audio), ei äänitiedostoja

## Design system

Ulkoasun säännöt ovat Kymppitreeni-design systemissä: https://claude.ai/artifact/TCwxp15YxSnN74hZBhGUs3

## Tallennus

Tiedot tallentuvat selaimen localStorageen siihen puhelimeen, jolla treenataan. Hahmo-välilehdellä on varmuuskopiokoodi siirtoa ja palautusta varten.

## Julkaisu

Julkaistu Claude-artifactina: https://claude.ai/artifact/9X4g91g737MjYx1USy5qcE
