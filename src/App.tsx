/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500/30 relative overflow-hidden flex flex-col items-center justify-center p-4 md:p-8">
      {/* Background Grid & Glow Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left/Top: Title & Music Player */}
        <div className="lg:col-span-4 flex flex-col gap-8 order-2 lg:order-1">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 mb-4 tracking-tighter drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]">
              NEON<br/>SYNTH<br/>SNAKE
            </h1>
            <p className="text-gray-400 font-mono text-sm max-w-xs mx-auto lg:mx-0">
              Navigate the grid. Collect the data. Vibe to the AI-generated synthwave beats.
            </p>
          </div>
          
          <MusicPlayer />
        </div>

        {/* Right/Center: Game */}
        <div className="lg:col-span-8 order-1 lg:order-2 flex justify-center">
          <SnakeGame />
        </div>

      </div>
    </div>
  );
}
