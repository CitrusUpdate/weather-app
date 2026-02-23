# Weather App
Prosta aplikacja webowa pobierająca aktualne dane pogodowe na podstawie lokalizacji użytkownika

## Aplikacja wykorzystuje
- Geolokalizację przeglądarki
- API z OpenWeather
- Mapę z OpenStreetMap

## Funkcjonalności
- Automatyczne wykrywanie lokalizacji użytkownika
- Aktualna temperatura
- Wilgotność
- Prędkość wiatru
- Zachmurzenie
- Wschód i zachód słońca
- Link do mapy z lokalizacją

## Technologie
- HTML 5
- CSS3
- JavaScript (ES6+)
- Fetch API
- Geolocation API

## Jak uruchomić
1. Sklonuj repo
```
git clone https://github.com/CitrusUpdate/weather-app.git    
```
2. Wejdź do folderu projektu
```
cd weather-app/src
```
3. W pliku script.js wstaw swój klucz API (w wersji produkcyjnej klucze API powinny być przechowywane w .ENV)
```
const apiKey = "TWOJ_KLUCZ_API";
```
4. Otwórz index.html w przeglądarce

## Skąd wziąć API key?
1. Załóż konto na
[OpenWeather](https://openweathermap.org/)
2. Wygeneruj darmowy klucz API
3. Wklej go do script.js

## Licencja
Projekt edukacyjny - możesz używać i modyfikować dowolnie.