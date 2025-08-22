import { useState, useEffect } from 'react';

export function useShakeDetection(threshold: number = 15, debounceTime: number = 1000) {
  const [isShaking, setIsShaking] = useState(false);
  const [lastShakeTime, setLastShakeTime] = useState(0);

  useEffect(() => {
    let lastX = 0, lastY = 0, lastZ = 0;

    const handleDeviceMotion = (event: DeviceMotionEvent) => {
      const { x, y, z } = event.accelerationIncludingGravity || { x: 0, y: 0, z: 0 };
      
      if (x === null || y === null || z === null) return;

      const deltaX = Math.abs(x - lastX);
      const deltaY = Math.abs(y - lastY);
      const deltaZ = Math.abs(z - lastZ);

      const totalDelta = deltaX + deltaY + deltaZ;
      const currentTime = Date.now();

      if (totalDelta > threshold && currentTime - lastShakeTime > debounceTime) {
        setIsShaking(true);
        setLastShakeTime(currentTime);
        
        setTimeout(() => setIsShaking(false), 200);
      }

      lastX = x;
      lastY = y;
      lastZ = z;
    };

    if (typeof DeviceMotionEvent !== 'undefined') {
      window.addEventListener('devicemotion', handleDeviceMotion);
      return () => window.removeEventListener('devicemotion', handleDeviceMotion);
    }
  }, [threshold, debounceTime, lastShakeTime]);

  return isShaking;
}