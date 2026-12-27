const express = require("express");
const app = express();

app.use(express.json());

const STREAM_URL =
  process.env.STREAM_URL || "https://stream.nowyswiat.online/mp3";

const FALLBACK_IMG =
  process.env.FALLBACK_IMG ||
  "https://nowyswiat.online/assets/images/logo.png";

// Klucze: 0 = niedziela, 1 = poniedziałek, ..., 6 = sobota (wg Europe/Warsaw)
const SCHEDULE_BY_DAY = {
  0: [
    { start: "00:00", title: "Koncert Jazz po polsku", host: "Late Night Poems" },
    { start: "01:30", title: "Muzyka do rana", host: "" },
    { start: "08:00", title: "De Cuba Su Musica", host: "Jose Torres" },
    { start: "10:00", title: "Z tamtych lat", host: "Maria Zamachowska" },
    { start: "11:00", title: "Manniak po omacku", host: "Wojciech Mann" },
    { start: "13:00", title: "Raczek movie", host: "Tomasz Raczek" },
    { start: "14:00", title: "Americano", host: "Tomasz Giemza" },
    { start: "15:00", title: "Pora siesty", host: "Marcin Kydryński" },
    { start: "17:00", title: "Dalej niż północ", host: "Olga Bobienko" },
    { start: "18:00", title: "Nie tylko hip-hop", host: "Mateusz Andruszkiewicz" },
    { start: "19:00", title: "Idę do kina z...", host: "Tomasz Raczek" },
    { start: "20:00", title: "Niezapominajki", host: "Weronika Wawrzkowicz" },
    { start: "22:00", title: "Personal bigos", host: "Marcin Mann" }
  ],
  1: [
    { start: "00:00", title: "Muzyka do rana", host: "" },
    { start: "06:00", title: "Nowy świt", host: "Mateusz Andruszkiewicz" },
    { start: "10:00", title: "Muzoleum", host: "Wojciech Mann" },
    { start: "11:00", title: "W środku dnia", host: "Agnieszka Lipka-Barnett" },
    { start: "14:00", title: "Dziękuję za wypowiedź", host: "Adam Nowak" },
    { start: "16:00", title: "Nowy Świat po południu", host: "Ksenia Maćczak" },
    { start: "19:00", title: "Muzyka bardzo poważna", host: "Krzysztof Grabowski" },
    { start: "21:00", title: "JerzoBrzmienia", host: "Jerzy Sosnowski" },
    { start: "22:00", title: "Strumień zdumień", host: "Jan Chojnacki" }
  ],
  2: [
    { start: "00:00", title: "Muzyka do rana", host: "" },
    { start: "06:00", title: "Nowy świt", host: "Mateusz Andruszkiewicz, Weronika Wawrzkowicz" },
    { start: "10:00", title: "Igranie z graniem", host: "Zuzanna Iłenda" },
    { start: "11:00", title: "W środku dnia", host: "Jan Niebudek" },
    { start: "14:00", title: "Klimaty na raty", host: "Jan Janczy" },
    { start: "16:00", title: "Nowy Świat po południu", host: "Michał Porycki" },
    { start: "19:00", title: "Wagle", host: "Wojciech Waglewski" },
    { start: "21:00", title: "Punkt widzenia", host: "Beata Grabarczyk" },
    { start: "22:00", title: "Bezkres", host: "Mikołaj Tyczyński" },
    { start: "23:00", title: "Między światami", host: "Mateusz Kuśmierek" }
  ],
  3: [
    { start: "00:00", title: "Muzyka do rana", host: "" },
    { start: "06:00", title: "Nowy świt", host: "Mateusz Andruszkiewicz, Zuzanna Iłenda" },
    { start: "10:00", title: "Numer na bis", host: "Maria Zamachowska" },
    { start: "11:00", title: "W środku dnia", host: "Jan Niebudek" },
    { start: "14:00", title: "Dzieci bluesa", host: "Jan Chojnacki" },
    { start: "16:00", title: "Nowy Świat po południu", host: "Michał Porycki" },
    { start: "19:00", title: "Bon ton", host: "Agnieszka Lipka-Barnett" },
    { start: "21:00", title: "Słowo daję", host: "Jarosław Mikołajewski" },
    { start: "22:00", title: "Musicalowe opowieści", host: "Kacper Siedlecki" }
  ],
  4: [
    { start: "00:00", title: "Muzyka do rana", host: "" },
    { start: "07:00", title: "Nowy świt", host: "Ksenia Maćczak, Mirosław Oczkoś" },
    { start: "10:00", title: "Wybory osobiste", host: "Patryk Rabiega" },
    { start: "11:00", title: "W środku dnia", host: "Jan Niebudek" },
    { start: "14:00", title: "MalajKino", host: "Wojciech Malajkat" },
    { start: "16:00", title: "Nowy Świat po południu", host: "Michał Porycki" },
    { start: "19:00", title: "Szczyt wszystkiego, czyli każda lista świata", host: "Mateusz Andruszkiewicz, Marcin Mann, Zuzanna Iłenda" },
    { start: "20:00", title: "Napiór w eterze", host: "Marek Napiórkowski" },
    { start: "22:00", title: "Sylwester", host: "Mikołaj Tyczyński" }
  ],
  5: [
    { start: "00:00", title: "Sylwester", host: "Mikołaj Tyczyński" },
    { start: "01:00", title: "Muzyka do rana", host: "" },
    { start: "08:00", title: "Noworoczny Wojciech Mann", host: "Wojciech Mann" },
    { start: "10:00", title: "Piosenki bez tekstu", host: "Patryk Rabiega" },
    { start: "12:00", title: "Piosenki pod kocyk", host: "Zuzanna Iłenda" },
    { start: "14:00", title: "Piosenki z apetytem", host: "Maria Zamachowska" },
    { start: "16:00", title: "Piosenki z północy", host: "Jan Janczy" },
    { start: "18:00", title: "Piosenki z tekstem", host: "Artur Andrus, Wojciech Zimiński" },
    { start: "20:00", title: "RadioAktywni", host: "Jacek Nizinkiewicz" },
    { start: "22:00", title: "Sejsmograf", host: "Kinga Krasuska" }
  ],
  6: [
    { start: "00:00", title: "Koncertowe granie", host: "" },
    { start: "01:00", title: "Muzyka do rana", host: "" },
    { start: "07:00", title: "Sobotni brzask", host: "Patryk Rabiega, Weronika Wawrzkowicz" },
    { start: "10:00", title: "Koncert życzeń", host: "" },
    { start: "12:00", title: "Deliberatorium", host: "Beata Grabarczyk" },
    { start: "13:00", title: "Dziwna fala", host: "Pablopavo" },
    { start: "14:00", title: "Muzyka nie tylko z Afryki", host: "Mikołaj Kierski" },
    { start: "15:00", title: "Dwa światy", host: "Jakub Ferlin, Mikołaj Tyczyński" },
    { start: "16:00", title: "Miłomuzomania", host: "Kinga Krasuska" },
    { start: "18:00", title: "Mięta do (pop)kultury", host: "Katarzyna Oklińska" },
    { start: "19:00", title: "Muzyka odśrodkowa", host: "Jan Niebudek" },
    { start: "20:00", title: "TIP-TOP Lista Radia Nowy Świat", host: "Michał Porycki" },
    { start: "22:00", title: "Domówka", host: "Paweł Orlikowski" }
     ],
