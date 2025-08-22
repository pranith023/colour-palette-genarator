import React from 'react';
import { Palette, Sparkles, Zap, Star, Heart, Diamond } from 'lucide-react';

export default function FloatingElements() {
  const elements = [
    { Icon: Palette, delay: '0s', duration: '20s', x: '10%', y: '20%' },
    { Icon: Sparkles, delay: '2s', duration: '25s', x: '80%', y: '10%' },
    { Icon: Zap, delay: '4s', duration: '18s', x: '20%', y: '80%' },
    { Icon: Star, delay: '6s', duration: '22s', x: '90%', y: '70%' },
    { Icon: Heart, delay: '8s', duration: '24s', x: '5%', y: '60%' },
    { Icon: Diamond, delay: '10s', duration: '26s', x: '70%', y: '90%' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none -z-10">
      {elements.map(({ Icon, delay, duration, x, y }, index) => (
        <div
          key={index}
          className="absolute opacity-20 animate-float"
          style={{
            left: x,
            top: y,
            animationDelay: delay,
            animationDuration: duration,
          }}
        >
          <Icon size={24} className="text-indigo-400" />
        </div>
      ))}
    </div>
  );
}