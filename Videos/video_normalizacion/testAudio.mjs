import dotenv from 'dotenv';
import fs from 'fs';
dotenv.config();

async function testVoice() {
  const voiceId = "Xb7hH8MSUJpSbSDYk0k2"; // Alice
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: {
      "Accept": "audio/mpeg",
      "Content-Type": "application/json",
      "xi-api-key": process.env.ELEVENLABS_API_KEY
    },
    body: JSON.stringify({
      text: "Hola, esta es una prueba de voz.",
      model_id: "eleven_multilingual_v2",
      voice_settings: { stability: 0.5, similarity_boost: 0.75 }
    })
  });
  if (res.ok) {
    console.log("Success with Alice!");
  } else {
    console.log("Failed with Alice:", await res.text());
  }
}
testVoice();
