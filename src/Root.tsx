import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import scenes from './scenes.json';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Video"
    component={Main}
    durationInFrames={scenes.length * 300}
    fps={30}
    width={720}
    height={1280}
  />
);
