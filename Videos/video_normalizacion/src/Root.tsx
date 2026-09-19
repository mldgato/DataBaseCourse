import "./index.css";
import { Composition, CalculateMetadataFunction, staticFile } from "remotion";
import { NormalizationVideo } from "./NormalizationVideo";
import { getAudioDurationInSeconds } from "@remotion/media-utils";

type MyProps = {
  durations: number[];
  urls: string[];
};

const calculateMetadata: CalculateMetadataFunction<MyProps> = async ({ props }) => {
  const fileNames = [
    "audio_0.mp3",
    "audio_1.mp3",
    "audio_2.mp3",
    "audio_3.mp3",
    "audio_4.mp3",
    "audio_5.mp3",
    "audio_6.mp3"
  ];
  
  const urls = fileNames.map(name => staticFile(name));
  
  // Obtenemos las duraciones asíncronamente y agregamos 1 segundo extra al final de cada audio (30 frames)
  const durations = await Promise.all(
    urls.map(async (url) => {
      try {
        const duration = await getAudioDurationInSeconds(url);
        return duration + 1; // 1 second extra padding margin
      } catch (e) {
        console.warn("Failed to get duration for", url, e);
        return 4; // Fallback
      }
    })
  );
  
  const totalFrames = durations.reduce((acc, curr) => acc + Math.ceil(curr * 30), 0);
  
  return {
    durationInFrames: totalFrames,
    props: {
      ...props,
      durations,
      urls
    }
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NormalizationVideo"
        component={NormalizationVideo}
        durationInFrames={30 * 4 * 7} // Será sobrescrito dinámicamente por calculateMetadata
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ durations: [4,4,4,4,4,4,4], urls: [] }}
        calculateMetadata={calculateMetadata}
      />
    </>
  );
};
