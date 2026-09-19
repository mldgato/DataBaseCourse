import fs from 'fs';
import path from 'path';
import * as googleTTS from 'google-tts-api';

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
  for (let i = 0; i < texts.length; i++) {
    const text = texts[i];
    console.log(`Generating audio for: ${text}`);
    try {
      // Usar es-MX para acento latino, y slow=false
      const base64 = await googleTTS.getAudioBase64(text, { lang: 'es-MX', slow: false });
      const buffer = Buffer.from(base64, 'base64');
      const filename = `audio_${i}.mp3`;
      fs.writeFileSync(path.join(publicDir, filename), buffer);
      urls.push(filename);
    } catch (e) {
      console.error(`Failed to generate audio for text: ${text}`, e);
    }
  }

  // Escribir un archivo JSON auxiliar
  fs.writeFileSync('./src/audioUrls.json', JSON.stringify({ urls }, null, 2));
  console.log("Audio files generated in public directory.");
}

main();
