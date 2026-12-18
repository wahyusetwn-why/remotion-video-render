import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import scenes from './scenes.json';

const SCENE_FRAMES = 300; // 10 detik x 30fps

type SceneData = {title: string; text: string; color: string; image: string; audio: string};

const Scene: React.FC<{scene: SceneData; index: number}> = ({scene, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, fps], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [SCENE_FRAMES - fps, SCENE_FRAMES], [1, 0], {extrapolateLeft: 'clamp'});
  const zoomIn = index % 2 === 0;
  const zoom = interpolate(frame, [0, SCENE_FRAMES], zoomIn ? [1, 1.14] : [1.14, 1], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, SCENE_FRAMES], index % 3 === 0 ? [-14, 14] : [14, -14], {extrapolateRight: 'clamp'});
  const rise = interpolate(frame, [0, fps * 1.5], [50, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: scene.color, opacity: Math.min(fadeIn, fadeOut)}}>
      <Img
        src={staticFile(scene.image)}
        style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom}) translateX(${panX}px)`}}
      />
      <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.45) 32%, transparent 55%)'}} />
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', padding: '0 60px 110px', transform: `translateY(${rise}px)`}}>
        <div style={{color: '#f5c518', fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 30, letterSpacing: 6, marginBottom: 18}}>
          {`SCENE ${index + 1} / ${scenes.length}`}
        </div>
        <div style={{color: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 68, fontWeight: 800, textAlign: 'center', lineHeight: 1.15, marginBottom: 24, textShadow: '0 2px 18px rgba(0,0,0,0.9)'}}>
          {scene.title}
        </div>
        <div style={{color: '#f0f0f0', fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 42, textAlign: 'center', lineHeight: 1.35, textShadow: '0 2px 14px rgba(0,0,0,0.9)'}}>
          {scene.text}
        </div>
      </AbsoluteFill>
      <Audio src={staticFile(scene.audio)} volume={1} />
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#000000'}}>
    {(scenes as SceneData[]).map((scene, i) => (
      <Sequence key={scene.title} from={i * SCENE_FRAMES} durationInFrames={SCENE_FRAMES}>
        <Scene scene={scene} index={i} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
