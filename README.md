# Centrum Medyczne MEDVITA

## Opis projektu

Responsywna, statyczna strona fikcyjnego centrum medycznego. Projekt ma charakter edukacyjny i został przygotowany na przedmiot „System informacji w ochronie zdrowia”. Placówka, jej adres, oferta i dane kontaktowe są przykładowe — strona nie przedstawia rzeczywiście działającego podmiotu leczniczego.

Formularz kontaktowy służy wyłącznie do demonstracji walidacji. Nie wysyła ani nie zapisuje danych. Nie wpisuj w nim danych pacjentów ani informacji o stanie zdrowia.

## Zastosowane technologie

- HTML5 — treść i semantyczna struktura strony.
- CSS3 — wygląd, układ responsywny i efekty interakcji.
- JavaScript — menu mobilne, walidacja demonstracyjnego formularza i bieżący rok w stopce.

Projekt nie wymaga serwera, bazy danych, frameworków ani instalowania dodatkowych narzędzi. Zdjęcia i logo są przechowywane lokalnie w folderze `images/`. Czcionki są pobierane z Google Fonts, a w razie braku połączenia strona korzysta z czcionek systemowych.

## Struktura folderów

```text
medvita/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── logo.png
    ├── lekarz.jpg
    ├── szpital.jpg
    └── gabinet.jpg
```

## Uruchomienie lokalne

Otwórz plik `index.html` bezpośrednio w przeglądarce internetowej. Nie jest potrzebny serwer ani dodatkowa konfiguracja. Do edycji plików możesz użyć Visual Studio Code.

## Edycja tekstów i zdjęć

- Treści, nagłówki, adres, telefon, e-mail i godziny otwarcia edytuj w `index.html`.
- Kolory, typografię, odstępy i wygląd na różnych ekranach zmieniaj w `style.css`.
- Zachowanie menu i formularza edytuj w `script.js`.
- Zdjęcia zastępuj plikami w folderze `images/`, zachowując nazwy `lekarz.jpg`, `szpital.jpg` i `gabinet.jpg` albo aktualizując odpowiadające im ścieżki w `index.html` oraz `style.css`.
- Logo znajduje się w `images/logo.png`; po zastąpieniu zachowaj nazwę pliku lub zmień ścieżkę w HTML.

Zadbaj o odpowiednie prawa do zdjęć i logo używanych w opublikowanej wersji strony. Przed wykorzystaniem projektu w realnej placówce zweryfikuj wszystkie dane, informacje medyczne i wymagania prawne.

## Publikacja za darmo w GitHub Pages

1. Zaloguj się do GitHub i utwórz nowe publiczne repozytorium, np. `medvita`.
2. Dodaj do niego pliki `index.html`, `style.css`, `script.js`, `README.md` oraz folder `images/` z jego zawartością. Możesz przesłać je przez stronę GitHub albo użyć Git i GitHub Desktop.
3. W repozytorium otwórz **Settings → Pages**.
4. W sekcji **Build and deployment** wybierz **Deploy from a branch**.
5. Jako branch wybierz `main` (lub branch zawierający stronę) oraz folder `/(root)`, a następnie kliknij **Save**.
6. Po zakończeniu wdrożenia adres strony znajdziesz w sekcji **Settings → Pages**. Zwykle ma postać `https://twoj-login.github.io/medvita/`.
7. Jeśli aktualizujesz stronę, prześlij zmienione pliki do wybranego branchu. GitHub Pages opublikuje nową wersję automatycznie.

GitHub Pages udostępnia pliki statyczne. Formularz pozostaje demonstracyjny i nie przekazuje wiadomości.
