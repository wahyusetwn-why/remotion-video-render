import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import scenes from './scenes.json';

const SCENE_FRAMES = 300; // 10 detik x 30fps

const Scene: React.FC<{title: string; text: string; color: string; index: number}> = ({title, text, color, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, fps], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [SCENE_FRAMES - fps, SCENE_FRAMES], [1, 0], {extrapolateLeft: 'clamp'});
  const zoom = interpolate(frame, [0, SCENE_FRAMES], [1, 1.12], {extrapolateRight: 'clamp'});
  const rise = interpolate(frame, [0, fps * 1.5], [60, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: color, opacity: Math.min(fadeIn, fadeOut)}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 35%, rgba(255,255,255,0.18), transparent 60%)`,
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 70, transform: `translateY(${rise}px)`}}>
        <div style={{color: '#f5c518', fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 34, letterSpacing: 6, marginBottom: 28}}>
          {`SCENE ${index + 1} / ${scenes.length}`}
        </div>
        <div style={{color: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 76, fontWeight: 800, textAlign: 'center', lineHeight: 1.15, marginBottom: 36}}>
          {title}
        </div>
        <div style={{color: '#e8e8e8', fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 44, textAlign: 'center', lineHeight: 1.35}}>
          {text}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#000000'}}>
    {scenes.map((scene, i) => (
      <Sequence key={scene.title} from={i * SCENE_FRAMES} durationInFrames={SCENE_FRAMES}>
        <Scene {...scene} index={i} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
