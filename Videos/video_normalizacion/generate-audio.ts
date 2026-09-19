import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import datos from "./src/datos.json";

// Cargar variables de entorno desde .env
dotenv.config();

const texts = [
  datos.intro.description,
  datos.objective.description,
  "Primera Forma Normal. " + datos.summary.cards[0].text,
  "Segunda Forma Normal. " + datos.summary.cards[1].text,
  "Tercera Forma Normal. " + datos.summary.cards[2].text,
  "En resumen, tres reglas fundamentales para una base de datos óptima.",
  "Bases de datos eficientes, íntegras y escalables."
];

async function generateAudio() {
  const publicDir = path.join(process.cwd(), "public");
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey || apiKey === "tu_clave_aqui") {
    console.error("❌ Por favor, añade tu ELEVENLABS_API_KEY en el archivo .env");
    process.exit(1);
  }

  console.log("Iniciando generación de voces neuronales con ElevenLabs...");

  // Usamos una voz predeterminada permitida en cuentas gratuitas
  // Alice: 'Xb7hH8MSUJpSbSDYk0k2' (Educadora clara y cautivadora)
  const voiceId = "Xb7hH8MSUJpSbSDYk0k2";

  for (let i = 0; i < texts.length; i++) {
    const text = texts[i];
    const filename = `audio_${i}.mp3`;
    const filePath = path.join(publicDir, filename);

    console.log(`[${i + 1}/${texts.length}] Generando: "${text.substring(0, 30)}..."`);

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: "POST",
        headers: {
          "Accept": "audio/mpeg",
          "Content-Type": "application/json",
          "xi-api-key": apiKey,
        },
        body: JSON.stringify({
          text: text,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Fallo de la API: ${response.status} ${response.statusText} - Detalles: ${errorText}`);
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(filePath, buffer);
      
      console.log(`✅ Guardado correctamente como ${filename}`);
    } catch (error) {
      console.error(`❌ Error al generar el audio para el texto ${i}:`, error);
    }
  }

  console.log("🎉 Proceso finalizado. Los archivos MP3 de ElevenLabs están listos en public/");
}

generateAudio();
