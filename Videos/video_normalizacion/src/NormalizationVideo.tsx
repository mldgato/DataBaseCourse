import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring, interpolate, Audio } from "remotion";
import React from "react";
import datos from "./datos.json";

const colors = {
  bgDark: "#0f172a",
  bgLight: "#ffffff",
  accent: "#38bdf8",
  textLight: "#f8fafc",
  textDark: "#0f172a",
  redBg: "#fee2e2",
  redText: "#ef4444",
  greenBg: "#dcfce7",
  greenText: "#22c55e",
  blueBg: "#e0f2fe",
  blueText: "#0ea5e9"
};

const AnimatedTitle: React.FC<{ children: React.ReactNode, style?: React.CSSProperties }> = ({ children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const y = spring({ frame, fps, from: -200, to: 0, config: { damping: 12 } });
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  
  return <div style={{ ...style, transform: `translateY(${y}px)`, opacity }}>{children}</div>;
};

const AnimatedRow: React.FC<{ children: React.ReactNode, index: number, style?: React.CSSProperties }> = ({ children, index, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const x = spring({ frame: frame - (index * 5), fps, from: -1000, to: 0, config: { damping: 14 } });
  
  return <tr style={{ ...style, transform: `translateX(${x}px)` }}>{children}</tr>;
};

const IntroSlide: React.FC<{ url: string }> = ({ url }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bgDark, justifyContent: 'center', padding: '100px', color: colors.textLight, fontFamily: 'sans-serif' }}>
      {url && <Audio src={url} />}
      <AnimatedTitle style={{ color: colors.accent, fontSize: '40px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '20px' }}>
        {datos.intro.subtitle}
      </AnimatedTitle>
      <AnimatedTitle style={{ fontSize: '100px', fontWeight: 'bold', lineHeight: 1.1, margin: '0 0 40px 0' }}>
        <span>Normalización de Bases<br/>de Datos</span>
      </AnimatedTitle>
      <p style={{ fontSize: '40px', color: '#94a3b8', maxWidth: '1000px', lineHeight: 1.4, margin: '0 0 60px 0' }}>
        {datos.intro.description}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '32px', color: '#cbd5e1' }}>
        <div style={{ width: '40px', height: '40px', backgroundColor: colors.accent, borderRadius: '8px' }}></div>
        <span>{datos.intro.bullet}</span>
      </div>
    </AbsoluteFill>
  );
};

const ObjectiveSlide: React.FC<{ url: string }> = ({ url }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bgLight, justifyContent: 'center', alignItems: 'center', color: colors.textDark, fontFamily: 'sans-serif' }}>
      {url && <Audio src={url} />}
      <AnimatedTitle style={{ position: 'absolute', top: '80px', left: '80px', fontSize: '48px', fontWeight: 'bold' }}>
        {datos.objective.title}
      </AnimatedTitle>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '180px', fontWeight: 'bold', margin: '0' }}>{datos.objective.bigText}</h1>
        <h2 style={{ fontSize: '60px', margin: '20px 0', color: '#334155' }}>{datos.objective.subText}</h2>
        <p style={{ fontSize: '40px', color: '#64748b' }}>{datos.objective.description}</p>
      </div>
    </AbsoluteFill>
  );
};

const FirstNormalForm: React.FC<{ url: string }> = ({ url }) => {
  const data = datos.rules[0];
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bgLight, padding: '80px', color: colors.textDark, fontFamily: 'sans-serif' }}>
      {url && <Audio src={url} />}
      <h3 style={{ color: colors.accent, fontSize: '30px', fontWeight: 'bold', margin: 0 }}>{data.subtitle}</h3>
      <AnimatedTitle style={{ fontSize: '80px', fontWeight: 'bold', margin: '10px 0 80px 0' }}>
        {data.title}
      </AnimatedTitle>
      
      <div style={{ display: 'flex', gap: '40px' }}>
        <div style={{ flex: 1, backgroundColor: colors.redBg, padding: '40px', borderRadius: '16px', borderLeft: `8px solid ${colors.redText}`, overflow: 'hidden' }}>
          <h2 style={{ color: colors.redText, margin: '0 0 20px 0', display: 'flex', justifyContent: 'space-between' }}>
            <span>{data.incorrect.title}</span>
            <span>✕</span>
          </h2>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: colors.redText, marginBottom: '20px' }}>Tabla: {data.incorrect.tableName}</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', marginBottom: '20px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                {data.incorrect.headers.map(h => <th key={h} style={{ padding: '20px' }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              <AnimatedRow index={1} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '20px' }}>{data.incorrect.rows[0][0]}</td>
                <td style={{ padding: '20px' }}>{data.incorrect.rows[0][1]}</td>
                <td style={{ padding: '20px', color: colors.redText }}>{data.incorrect.rows[0][2]}</td>
              </AnimatedRow>
            </tbody>
          </table>
          <p style={{ color: colors.redText, fontWeight: 'bold' }}>{data.incorrect.note}</p>
        </div>

        <div style={{ flex: 1, backgroundColor: colors.greenBg, padding: '40px', borderRadius: '16px', borderLeft: `8px solid ${colors.greenText}`, overflow: 'hidden' }}>
          <h2 style={{ color: colors.greenText, margin: '0 0 20px 0', display: 'flex', justifyContent: 'space-between' }}>
            <span>{data.correct.title}</span>
            <span>✓</span>
          </h2>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: colors.greenText, marginBottom: '20px' }}>Tabla: {data.correct.tableName}</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', marginBottom: '20px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                {data.correct.headers.map(h => <th key={h} style={{ padding: '20px' }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {data.correct.rows.map((row, i) => (
                <AnimatedRow index={i + 2} key={i} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '20px' }}>{row[0]}</td>
                  <td style={{ padding: '20px', color: colors.greenText }}>{row[1]}</td>
                </AnimatedRow>
              ))}
            </tbody>
          </table>
          <p style={{ color: colors.greenText, fontWeight: 'bold' }}>{data.correct.note}</p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SecondNormalForm: React.FC<{ url: string }> = ({ url }) => {
  const data = datos.rules[1];
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bgLight, padding: '80px', color: colors.textDark, fontFamily: 'sans-serif', overflow: 'hidden' }}>
      {url && <Audio src={url} />}
      <h3 style={{ color: colors.accent, fontSize: '30px', fontWeight: 'bold', margin: 0 }}>{data.subtitle}</h3>
      <AnimatedTitle style={{ fontSize: '80px', fontWeight: 'bold', margin: '10px 0 80px 0' }}>{data.title}</AnimatedTitle>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
        <div style={{ border: '2px solid #e2e8f0', borderRadius: '16px', padding: '40px', width: '80%', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '40px', left: '-20px', backgroundColor: '#ef4444', color: 'white', padding: '8px 24px', borderRadius: '20px', fontWeight: 'bold' }}>{data.incorrect.title}</div>
          <div style={{ marginLeft: '120px', fontFamily: 'monospace', fontSize: '24px' }}>
            <div style={{ color: '#64748b', marginBottom: '10px' }}>{data.incorrect.tableDesc}</div>
            <div>[ID_Alumno, ID_Clase, <span style={{ color: '#ef4444', textDecoration: 'underline' }}>Nombre_Alumno</span>, Nota]</div>
          </div>
        </div>

        <div style={{ fontSize: '40px', color: '#94a3b8' }}>↓</div>

        <div style={{ display: 'flex', width: '80%', gap: '40px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '40px', left: '-20px', backgroundColor: '#22c55e', color: 'white', padding: '8px 24px', borderRadius: '20px', fontWeight: 'bold', zIndex: 10 }}>{data.correct.title}</div>
          
          <div style={{ flex: 1, border: '2px solid #38bdf8', borderTopWidth: '8px', borderRadius: '16px', padding: '40px', marginLeft: '120px' }}>
            <div style={{ color: '#64748b', marginBottom: '10px', fontFamily: 'monospace', fontSize: '20px' }}>Tabla: {data.correct.tables[0].name}</div>
            <div style={{ fontFamily: 'monospace', fontSize: '24px' }}>[ID_Alumno, <span style={{ color: '#0ea5e9' }}>Nombre_Alumno</span>]</div>
          </div>

          <div style={{ flex: 1, border: '2px solid #22c55e', borderTopWidth: '8px', borderRadius: '16px', padding: '40px' }}>
            <div style={{ color: '#64748b', marginBottom: '10px', fontFamily: 'monospace', fontSize: '20px' }}>Tabla: {data.correct.tables[1].name}</div>
            <div style={{ fontFamily: 'monospace', fontSize: '24px' }}>[ID_Alumno, ID_Clase, Nota]</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ThirdNormalForm: React.FC<{ url: string }> = ({ url }) => {
  const data = datos.rules[2];
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bgLight, padding: '80px', color: colors.textDark, fontFamily: 'sans-serif', overflow: 'hidden' }}>
      {url && <Audio src={url} />}
      <h3 style={{ color: colors.accent, fontSize: '30px', fontWeight: 'bold', margin: 0 }}>{data.subtitle}</h3>
      <AnimatedTitle style={{ fontSize: '80px', fontWeight: 'bold', margin: '10px 0 80px 0' }}>{data.title}</AnimatedTitle>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
        <div style={{ backgroundColor: '#f8fafc', borderRadius: '16px', padding: '40px', width: '80%', position: 'relative', textAlign: 'center' }}>
          <div style={{ position: 'absolute', top: '-20px', left: '40px', backgroundColor: '#ef4444', color: 'white', padding: '8px 24px', borderRadius: '8px', fontWeight: 'bold' }}>{data.incorrect.title}</div>
          <div style={{ fontFamily: 'monospace', fontSize: '32px', marginTop: '20px', marginBottom: '20px' }}>
            Profesor → <span style={{ color: '#eab308' }}>Departamento_ID</span> → <span style={{ color: '#ef4444' }}>Ubicación_Edificio</span>
          </div>
          <div style={{ color: '#64748b', fontSize: '24px' }}>{data.incorrect.note}</div>
        </div>

        <div style={{ fontSize: '40px', color: '#22c55e' }}>⤨</div>

        <div style={{ display: 'flex', width: '80%', gap: '40px' }}>
          
          <div style={{ flex: 1, backgroundColor: colors.greenBg, borderRadius: '16px', padding: '60px 40px', textAlign: 'center', border: '1px solid #bbf7d0' }}>
            <h2 style={{ color: '#166534', margin: '0 0 20px 0', fontSize: '32px' }}>Tabla: {data.correct.tables[0].name}</h2>
            <div style={{ fontFamily: 'monospace', fontSize: '24px', color: '#15803d' }}>{data.correct.tables[0].fields}</div>
          </div>

          <div style={{ flex: 1, backgroundColor: colors.blueBg, borderRadius: '16px', padding: '60px 40px', textAlign: 'center', border: '1px solid #bae6fd' }}>
            <h2 style={{ color: '#075985', margin: '0 0 20px 0', fontSize: '32px' }}>Tabla: {data.correct.tables[1].name}</h2>
            <div style={{ fontFamily: 'monospace', fontSize: '24px', color: '#0369a1' }}>{data.correct.tables[1].fields}</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SummarySlide: React.FC<{ url: string }> = ({ url }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bgLight, padding: '80px', color: colors.textDark, fontFamily: 'sans-serif' }}>
      {url && <Audio src={url} />}
      <AnimatedTitle style={{ fontSize: '60px', fontWeight: 'bold', margin: '0 0 80px 0' }}>{datos.summary.title}</AnimatedTitle>
      
      <div style={{ display: 'flex', gap: '40px', height: '600px' }}>
        {datos.summary.cards.map((card, i) => {
          const cardColors = [
            { bg: '#e0f2fe', text: '#0ea5e9' },
            { bg: '#dcfce7', text: '#22c55e' },
            { bg: '#f3e8ff', text: '#a855f7' }
          ];
          const color = cardColors[i];
          return (
            <div key={i} style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: '24px', padding: '60px 40px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '30px', backgroundColor: color.bg, color: color.text, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '30px', fontWeight: 'bold', marginBottom: '40px' }}>
                {card.number}
              </div>
              <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '30px' }}>{card.title}</h2>
              <p style={{ fontSize: '24px', color: '#64748b', lineHeight: 1.5 }}>{card.text}</p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const OutroSlide: React.FC<{ url: string }> = ({ url }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bgDark, justifyContent: 'center', alignItems: 'center', color: colors.textLight, fontFamily: 'sans-serif' }}>
      {url && <Audio src={url} />}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '60px' }}>
          <div style={{ width: '80px', height: '24px', backgroundColor: colors.accent, borderRadius: '12px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', paddingRight: '12px' }}><div style={{ width: '8px', height: '8px', backgroundColor: '#0f172a', borderRadius: '4px' }}></div></div>
          <div style={{ width: '80px', height: '24px', backgroundColor: colors.accent, borderRadius: '12px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', paddingRight: '12px' }}><div style={{ width: '8px', height: '8px', backgroundColor: '#0f172a', borderRadius: '4px' }}></div></div>
        </div>
        <AnimatedTitle style={{ fontSize: '70px', fontWeight: 'bold', textAlign: 'center', margin: 0, whiteSpace: 'pre-line', lineHeight: 1.3 }}>
          {datos.outro.text}
        </AnimatedTitle>
        <div style={{ width: '100px', height: '6px', backgroundColor: colors.accent, marginTop: '60px' }}></div>
      </div>
    </AbsoluteFill>
  );
};

export const NormalizationVideo: React.FC<{ durations: number[], urls: string[] }> = ({ durations, urls }) => {
  const { fps } = useVideoConfig();
  
  const frames = durations.map(d => Math.ceil(d * fps));
  const starts = [0];
  for(let i=0; i<frames.length-1; i++){
    starts.push(starts[i] + frames[i]);
  }
  
  return (
    <AbsoluteFill>
      <Sequence from={starts[0]} durationInFrames={frames[0]}>
        <IntroSlide url={urls[0]} />
      </Sequence>
      <Sequence from={starts[1]} durationInFrames={frames[1]}>
        <ObjectiveSlide url={urls[1]} />
      </Sequence>
      <Sequence from={starts[2]} durationInFrames={frames[2]}>
        <FirstNormalForm url={urls[2]} />
      </Sequence>
      <Sequence from={starts[3]} durationInFrames={frames[3]}>
        <SecondNormalForm url={urls[3]} />
      </Sequence>
      <Sequence from={starts[4]} durationInFrames={frames[4]}>
        <ThirdNormalForm url={urls[4]} />
      </Sequence>
      <Sequence from={starts[5]} durationInFrames={frames[5]}>
        <SummarySlide url={urls[5]} />
      </Sequence>
      <Sequence from={starts[6]} durationInFrames={frames[6]}>
        <OutroSlide url={urls[6]} />
      </Sequence>
    </AbsoluteFill>
  );
};
