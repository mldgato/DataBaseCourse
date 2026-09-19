import dotenv from 'dotenv';
dotenv.config();

async function checkVoices() {
  const res = await fetch("https://api.elevenlabs.io/v1/voices", {
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY }
  });
  const data = await res.json();
  const allowed = data.voices ? data.voices.filter(v => v.category === "premade").map(v => ({name: v.name, id: v.voice_id})) : data;
  console.log(JSON.stringify(allowed, null, 2));
}
checkVoices();
