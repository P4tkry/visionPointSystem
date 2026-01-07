# AGENT.md – VisionPoint System Specification

## 1. Rola dokumentu

Ten dokument stanowi **pełną i nadrzędną specyfikację projektu VisionPoint** przeznaczoną dla **agenta AI**.

Agent AI:
- traktuje ten dokument jako **single source of truth**,
- MUSI działać zgodnie z nim,
- NIE może samodzielnie zmieniać założeń bez wyraźnej zgody.

W razie konfliktu:
> **AGENT.md > kod repozytorium > sugestie agenta**

---

## 2. Repozytorium projektu (OBOWIĄZKOWE)

Agent AI MUSI pracować na podstawie istniejącego repozytorium:

👉 https://github.com/P4tkry/visionPointSystem.git

Zasady:
- repozytorium jest punktem wyjścia,
- agent analizuje aktualną strukturę kodu,
- zmiany mają być **inkrementalne**, nie destrukcyjne,
- jeśli coś wymaga refaktoryzacji → agent najpierw **proponuje rozwiązanie**.

---

## 3. Kontekst produktu (wg prezentacji)

**VisionPoint** to platforma online wspierająca budowanie zdrowych, autentycznych relacji romantycznych.

Projekt:
- NIE jest aplikacją randkową,
- koncentruje się na:
    - autentyczności,
    - bezpieczeństwie emocjonalnym,
    - świadomej komunikacji.

Hasło przewodnie (hero sekcja):
> **„Wyłącz ekran, włącz uczucia”**

Kluczowe wartości z prezentacji:
- anonimowość,
- poufność,
- empatia,
- realni specjaliści,
- prostota i ciepło interfejsu.

---

## 4. Stack technologiczny (NIEZMIENNY)

Agent AI MUSI używać:

- **Next.js (App Router)**
- **TypeScript**
- **Prisma ORM**
- **SQLite**
- **WebSockety** (real-time chat)

Zakazy:
- zmiana bazy danych,
- zmiana frameworka,
- implementacja czatu bez WebSocketów.

---

## 5. Role i uprawnienia (RBAC)

W systemie istnieją **dokładnie 3 role**:

### USER
- rola domyślna po rejestracji,
- posiada konto,
- może:
    - prowadzić czaty z terapeutami,
    - mieć historię czatów,
    - zarządzać swoim profilem.

### THERAPIST
- USER promowany przez ADMIN,
- MUSI posiadać profil terapeuty,
- MUSI mieć **specjalizację**,
- może:
    - prowadzić czaty z użytkownikami,
    - być widoczny na liście specjalistów.

### ADMIN
- **dokładnie 1 użytkownik w systemie**,
- ADMIN to zwykły USER z wyższą rolą,
- może:
    - promować USER → THERAPIST,
    - zarządzać terapeutami.

Agent AI MUSI:
- wymuszać istnienie tylko jednego ADMINA,
- egzekwować role middlewarem.
- zapewni† panel ADMINA z list¥ u¾ytkownik¢w i mo¾liwo˜ci¥ promocji klikni©ciem.

---

## 6. Model użytkownika (OBOWIĄZKOWY)

Każdy zalogowany użytkownik MUSI posiadać dane personalne.

### User – wymagane pola
- `id`
- `email`
- `passwordHash`
- `firstName` (imię)
- `lastName` (nazwisko)
- `role` (USER | THERAPIST | ADMIN)
- `createdAt`

Zasady:
- imię i nazwisko są **wymagane przy rejestracji**,
- NIE są wymagane dla czatu anonimowego,
- służą do personalizacji UI i paneli.

---

## 7. Chat – kluczowa funkcjonalność

### Typy czatu

#### 7.1 Chat anonimowy
- uczestnicy: **niezalogowany uzytkownik - terapeuta**
- historia rozmow jest zapisywana w bazie,
- zgodne z sekcja "Anonimowosc" z prezentacji.

#### 7.2 Chat zalogowany
- uczestnicy: **USER ↔ THERAPIST**
- pełna historia czatów,
- możliwość kontynuacji rozmów.

---

## 8. WebSocket – wymagania techniczne

Agent AI MUSI:
- użyć WebSocketów do czatu,
- implementować pokoje (`chatId`),
- zapewnić real-time messaging.

### Wymagania:
- brak pollingów,
- brak long-pollingu,
- obsługa reconnect,
- walidacja uczestników czatu.

---

## 9. Modele danych (Prisma + SQLite)

### Modele logiczne

#### User
- patrz sekcja 6

#### TherapistProfile
- `id`
- `userId`
- `specialization` (WYMAGANE)
- `bio?`

#### Chat
- `id`
- `userId` (nullable – anonim)
- `therapistId`
- `createdAt`
- `closedAt?`

#### Message
- `id`
- `chatId`
- `senderType` (ANON | USER | THERAPIST)
- `senderUserId?`
- `content`
- `createdAt`

### Zasady historii
- wszystkie czaty sa zapisywane w DB,
- historia jest widoczna po wejsciu do czatu.

---

## 10. Flow użytkownika (zgodny z prezentacją)

### Landing page
- hero z hasłem,
- CTA:
    - „Rozpocznij chat”
    - „Zobacz więcej”.

### Chat anonimowy
1. Klik CTA
2. Wybór terapeuty
3. Rozmowa (real-time)
4. Brak historii po wyjściu

### Chat zalogowany
1. Rejestracja / logowanie
2. Dashboard z listą rozmów
3. Kontynuacja lub nowy czat
### Nawigacja globalna
- zawsze widoczny navbar z akcja "Zaloguj sie",
- po zalogowaniu navbar pokazuje profil uzytkownika.
---

## 11. Styl wizualny (OBOWIĄZKOWY)

Agent AI MUSI odwzorować klimat prezentacji.

### Charakter
- ciepły,
- emocjonalny,
- spokojny,
- human-centered.

### UI / UX
- pastelowe fiolety / lawenda,
- miękkie gradienty,
- zaokrąglone karty i przyciski,
- dużo white space,
- wyraźne CTA.

### Zakazy
- techniczny, surowy wygląd,
- agresywne kolory,
- „dashboardowy” styl SaaS.

---

### Dodatkowe wymagania UI
- ekran oczekiwania na polaczenie terapeuty w czacie (z animacja),
- odswiezony, bardziej atrakcyjny wyglad strony glownej.
## 12. Zasady bezpieczeństwa

- hasła → hash (argon2 / bcrypt),
- autoryzacja:
    - sesje lub JWT,
- dostęp do czatów tylko dla uczestników,
- pełna poufność rozmów.

---

## 12.1 Walidacje formularzy
- wszystkie formularze z danymi uzytkownika maja walidacje po stronie klienta z uzyciem Formik.
## 13. Zasady pracy Agenta AI

Agent AI:
- analizuje repozytorium,
- działa iteracyjnie,
- nie łamie tej specyfikacji,
- traktuje projekt jako **produkt emocjonalny**, nie tylko techniczny.

> Kod ma wspierać relacje,  
> nie dominować nad nimi.

---

## 14. Koniec specyfikacji

Każda zmiana:
- musi być jawna,
- musi aktualizować AGENT.md,
- musi być świadoma i uzasadniona.

## 15. Dziennik zmian (agent)
- 2026-01-07: Zainicjalizowano projekt Next.js (App Router, TS), dodano Prisma+SQLite i szkic landing page.

- 2026-01-07: Dodano przyklad .env, klienta Prisma oraz poczatkowa migracje SQLite.
- 2026-01-07: Zaktualizowano .gitignore o baze SQLite i wygenerowanego klienta Prisma.
- 2026-01-07: Dodano wyjatek w .gitignore dla .env.example.
- 2026-01-07: Dodano logowanie/rejestracje, sesje JWT, middleware RBAC oraz podstawowe panele.
- 2026-01-07: Dodano serwer WebSocket, endpointy czatu oraz szkic interfejsu rozmow.
- 2026-01-07: Dodano podstawowy mechanizm ponownego laczenia WebSocket po rozlaczeniu.
- 2026-01-07: Zaktualizowano todo.md o zakonczone zadania.
- 2026-01-07: Dodano skrypt seed dla kont ADMIN i THERAPIST.
- 2026-01-07: Zmieniono generator Prisma na domyslny i przebudowano klienta.
- 2026-01-07: Dodano grafike hero i ikonki wartosci na stronie glownej.
- 2026-01-07: Zmieniono ikonki wartosci na react-icons i poprawiono przekierowania z uwzglednieniem hosta/proto.
- 2026-01-07: Dodano podstawowa konfiguracje Cypress oraz testy e2e dla landing page, autoryzacji, middleware i czatow.
- 2026-01-07: Dodano skrypty Prisma (generate, migrate, deploy, studio, seed) w package.json.
- 2026-01-07: Dodano logowanie wynikow Cypress w UI, poprawiono odczyt cookies w App Router, dopieto zabezpieczenia stron roli oraz fallback terapeuty w dev; zaktualizowano .gitignore.
- 2026-01-07: Rozszerzono .gitignore o logi i katalog logs.
- 2026-01-07: Dodano weryfikacje parametru id w widoku czatu, by uniknac bledow Prisma przy brakujacym params.
- 2026-01-07: Uodporniono seed terapeuty w dev (upsert w /api/therapists) na kolizje i brak profilu.
- 2026-01-07: Dodano czyszczenie osieroconych profili terapeutow w dev/test, by uniknac bledow Prisma w czatach.




- 2026-01-07: Dodano nowe wymagania (navbar z profilem, admin lista uzytkownikow, walidacje Formik, ekran oczekiwania, odswiezona strona glowna).
- 2026-01-07: Dodano navbar z profilem, panel admina z lista uzytkownikow i promocja, Formik w auth/admin, ekran oczekiwania w czacie, nowe testy e2e i odswiezony landing page.
- 2026-01-07: Ujednolicono dane terapeutow (rola THERAPIST) i filtrowanie list w czatach, by uniknac 404 po starcie rozmowy.
- 2026-01-07: Dodano uruchamianie czatu przez /chat/start, aby chat byl tworzony w bazie przy otwarciu i wyswietlal ekran oczekiwania.
- 2026-01-07: Dodano liste aktywnych chatow w panelu terapeuty oraz link z dashboardu dla terapeutow.
- 2026-01-07: Dodano systemowa wiadomosc o dolaczeniu terapeuty i ukrywanie ekranu oczekiwania po dolaczeniu.
- 2026-01-07: Wiadomosc o dolaczeniu terapeuty jest generowana na podstawie zdarzenia presence z imieniem i nazwiskiem.

- 2026-01-07: Zmieniono zasady historii: wszystkie czaty i wiadomosci zapisywane w DB, takze anonimowe.
