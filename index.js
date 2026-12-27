const express = require("express");
const app = express();

app.use(express.json());

const STREAM_URL =
  process.env.STREAM_URL || "https://stream.nowyswiat.online/mp3";

function playDirective(text) {
  const response = {
    version: "1.0",
    response: {
      shouldEndSession: true,
      directives: [
        {
          type: "AudioPlayer.Play",
          playBehavior: "REPLACE_ALL",
          audioItem: {
            stream: {
              token: "rns-live-stream",
              url: STREAM_URL,
              offsetInMilliseconds: 0
            }
          }
        }
      ]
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

function stopDirective() {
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
    return res.json(playDirective("Starting Radio New World."));
  }

  if (type === "IntentRequest") {
    const intentName = request.intent && request.intent.name;

    if (
      intentName === "AMAZON.ResumeIntent" ||
      intentName === "AMAZON.PlayIntent"
    ) {
      return res.json(playDirective());
    }

    if (
      intentName === "AMAZON.PauseIntent" ||
      intentName === "AMAZON.StopIntent" ||
      intentName === "AMAZON.CancelIntent"
    ) {
      return res.json(stopDirective());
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
