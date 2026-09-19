import fs from 'fs';
import path from 'path';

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

  for (let i = 0; i < texts.length; i++) {
    const text = texts[i];
    console.log(`Generating audio for: ${text}`);
    try {
      // Usar es-MX para acento latino neutro
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=es-MX&client=tw-ob`;
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error("Fetch failed: " + res.status);
      
      const arrayBuffer = await res.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const filename = `audio_${i}.mp3`;
      const filePath = path.join(publicDir, filename);
      fs.writeFileSync(filePath, buffer);
      console.log(`Saved ${filename}`);
      
    } catch (e) {
      console.error(`Failed to generate audio for text: ${text}`, e);
    }
  }

  console.log("Audio files generated successfully in public/.");
}

main();
