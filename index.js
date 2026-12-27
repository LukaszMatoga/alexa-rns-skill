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
  ]
};

const WEEKDAY_TO_INDEX = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6
};

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function getScheduleContext(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value || "Sun";
  const dayIdx = WEEKDAY_TO_INDEX[weekday] ?? 0;
  const nowMin =
    Number(parts.find((p) => p.type === "hour")?.value ?? 0) * 60 +
    Number(parts.find((p) => p.type === "minute")?.value ?? 0);

  const list = SCHEDULE_BY_DAY[dayIdx] || SCHEDULE_BY_DAY[0];
  let currentIdx = 0;
  for (let i = 0; i < list.length; i++) {
    if (nowMin >= toMinutes(list[i].start)) currentIdx = i;
  }

  const currentItem = list[currentIdx];
  const upcoming = list.slice(currentIdx + 1, currentIdx + 6).map((item) => ({
    start: item.start,
    title: item.title,
    subtitle: item.host ? `Zaprasza: ${item.host}` : "Radio Nowy Świat",
    img: item.img || FALLBACK_IMG
  }));

  return {
    current: {
      start: currentItem.start,
      title: currentItem.title,
      host: currentItem.host || "",
      subtitle: currentItem.host
        ? `Zaprasza: ${currentItem.host}`
        : "Radio Nowy Świat",
      img: currentItem.img || FALLBACK_IMG
    },
    upcoming
  };
}

function supportsApl(body) {
  return Boolean(
    body?.context?.System?.device?.supportedInterfaces?.[
      "Alexa.Presentation.APL"
    ]
  );
}

function aplScheduleDirective(ctx) {
  return {
    type: "Alexa.Presentation.APL.RenderDocument",
    token: "rns-schedule-screen",
    document: {
      type: "APL",
      version: "2023.3",
      mainTemplate: {
        parameters: ["payload"],
        items: [
          {
            type: "Container",
            width: "100vw",
            height: "100vh",
            padding: "24dp",
            backgroundColor: "#111111",
            items: [
              {
                type: "Container",
                direction: "row",
                padding: "16dp",
                backgroundColor: "#E53935",
                borderRadius: "12dp",
                items: [
                  {
                    type: "Image",
                    source: "${payload.current.img}",
                    width: "110dp",
                    height: "110dp",
                    scale: "crop",
                    borderRadius: "8dp"
                  },
                  {
                    type: "Container",
                    paddingLeft: "18dp",
                    grow: 1,
                    items: [
                      {
                        type: "Text",
                        text: "TERAZ NA ANTENIE",
                        color: "#FFE0E0",
                        fontSize: "18sp"
                      },
                      {
                        type: "Text",
                        text: "${payload.current.title}",
                        color: "#FFFFFF",
                        fontSize: "32sp",
                        fontWeight: "700"
                      },
                      {
                        type: "Text",
                        text: "${payload.current.subtitle}",
                        color: "#FFFFFF",
                        fontSize: "22sp"
                      }
                    ]
                  }
                ]
              },
              {
                type: "Sequence",
                scrollDirection: "vertical",
                grow: 1,
                paddingTop: "14dp",
                data: "${payload.upcoming}",
                items: [
                  {
                    type: "Container",
                    direction: "row",
                    padding: "10dp",
                    backgroundColor: "#1E1E1E",
                    marginBottom: "8dp",
                    borderRadius: "8dp",
                    items: [
                      {
                        type: "Text",
                        text: "${data.start}",
                        width: "80dp",
                        color: "#BBBBBB",
                        fontSize: "22sp"
                      },
                      {
                        type: "Image",
                        source: "${data.img}",
                        width: "56dp",
                        height: "56dp",
                        scale: "crop",
                        borderRadius: "6dp"
                      },
                      {
                        type: "Container",
                        paddingLeft: "14dp",
                        items: [
                          {
                            type: "Text",
                            text: "${data.title}",
                            color: "#FFFFFF",
                            fontSize: "22sp",
                            fontWeight: "600"
                          },
                          {
                            type: "Text",
                            text: "${data.subtitle}",
                            color: "#CCCCCC",
                            fontSize: "18sp"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    datasources: {
      payload: ctx
    }
  };
}

function playResponse(body, text) {
  const ctx = getScheduleContext();
  const directives = [
    {
      type: "AudioPlayer.Play",
      playBehavior: "REPLACE_ALL",
      audioItem: {
        stream: {
          token: "rns-live-stream",
          url: STREAM_URL,
          offsetInMilliseconds: 0
        },
        metadata: {
          title: ctx.current.title,
          subtitle: ctx.current.subtitle,
          art: {
            sources: [{ url: ctx.current.img }]
          },
          backgroundImage: {
            sources: [{ url: ctx.current.img }]
          }
        }
      }
    }
  ];

  if (supportsApl(body)) {
    directives.push(aplScheduleDirective(ctx));
  }

  const response = {
    version: "1.0",
    response: {
      shouldEndSession: true,
      directives
    }
  };

  if (text) {
    response.response.outputSpeech = {
      type: "PlainText",
      text
    };
  }

  return response;
}

function stopResponse() {
  return {
    version: "1.0",
    response: {
      shouldEndSession: true,
      directives: [{ type: "AudioPlayer.Stop" }]
    }
  };
}

app.post("/alexa", (req, res) => {
  const body = req.body || {};
  const request = body.request || {};
  const type = request.type;

  console.log("Alexa request type:", type);

  if (type === "LaunchRequest") {
    return res.json(playResponse(body, "Starting Radio New World."));
  }

  if (type === "IntentRequest") {
    const intentName = request.intent && request.intent.name;

    if (
      intentName === "AMAZON.ResumeIntent" ||
      intentName === "AMAZON.PlayIntent"
    ) {
      return res.json(playResponse(body));
    }

    if (
      intentName === "AMAZON.PauseIntent" ||
      intentName === "AMAZON.StopIntent" ||
      intentName === "AMAZON.CancelIntent"
    ) {
      return res.json(stopResponse());
    }
  }

  if (
    type === "AudioPlayer.PlaybackFailed" ||
    type === "System.ExceptionEncountered"
  ) {
    console.error("Alexa playback/system error:", JSON.stringify(request));
    return res.json({ version: "1.0", response: {} });
  }

  if (
    type === "AudioPlayer.PlaybackStarted" ||
    type === "AudioPlayer.PlaybackFinished" ||
    type === "AudioPlayer.PlaybackNearlyFinished" ||
    type === "AudioPlayer.PlaybackStopped"
  ) {
    return res.json({ version: "1.0", response: {} });
  }

  return res.json({
    version: "1.0",
    response: {
      shouldEndSession: true,
      outputSpeech: { type: "PlainText", text: "Gotowe." }
    }
  });
});

app.get("/health", (_req, res) => res.status(200).send("OK"));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
