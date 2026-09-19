import fs from 'fs';
import path from 'path';
import { getAudioDurationInSeconds } from '@remotion/media-utils';

const datos = JSON.parse(fs.readFileSync('./src/datos.json', 'utf8'));

const texts = [
  datos.intro.description,
  datos.objective.description,
  "Primera Forma Normal. " + datos.summary.cards[0].text,
  "Segunda Forma Normal. " + datos.summary.cards[1].text,
  "Tercera Forma Normal. " + datos.summary.cards[2].text,
  "En resumen, tres reglas fundamentales para una base de datos óptima.",
  "Bases de datos eficientes, íntegras y escalables."
];

async function main() {
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
  }

  const urls = [];
  const durations = [];

  for (let i = 0; i < texts.length; i++) {
    const text = texts[i];
    console.log(`Generating audio for: ${text}`);
    try {
      // Usar es-US para acento latino neutro
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=es-US&client=tw-ob`;
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error("Fetch failed: " + res.status);
      
      const arrayBuffer = await res.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const filename = `audio_${i}.mp3`;
      const filePath = path.join(publicDir, filename);
      fs.writeFileSync(filePath, buffer);
      
      // Medir duración del archivo local
      const duration = await getAudioDurationInSeconds('file://' + filePath);
      console.log(`Duration of ${filename}: ${duration}s`);
      
      urls.push(filename); // Relative path from public
      durations.push(duration + 1); // Extra 1 second margin
    } catch (e) {
      console.error(`Failed to generate audio for text: ${text}`, e);
    }
  }

  // Escribir un archivo JSON auxiliar
  fs.writeFileSync('./src/metadata.json', JSON.stringify({ urls, durations }, null, 2));
  console.log("Audio files and metadata.json generated successfully.");
}

main();
