/*
 *  Beachy Beachy Ball
 *  Copyright (c) Michael Kolesidis <michael.kolesidis@gmail.com>
 *  GNU Affero General Public License v3.0
 *
 *  ATTENTION! FREE SOFTWARE
 *  This website is free software (free as in freedom).
 *  If you use any part of this code, you must make your entire project's source code
 *  publicly available under the same license. This applies whether you modify the code
 *  or use it as it is in your own project. This ensures that all modifications and
 *  derivative works remain free software, so that everyone can benefit.
 *  If you are not willing to comply with these terms, you must refrain from using any part of this code.
 *
 *  For full license terms and conditions, you can read the AGPL-3.0 here:
 *  https://www.gnu.org/licenses/agpl-3.0.html
 */

import { useEffect } from 'react';
import useTouchControls from '../stores/useTouchControls.js';

export default function TouchControls() {
  const { setTouchDirection, setTouchJump } = useTouchControls();
  
  useEffect(() => {
    console.log('TouchControls component mounted and listeners added');
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;
    let isTouching = false;
    let touchStartTime = 0;
    let isMouseDown = false;

    const minSwipeDistance = 30; // Minimum distance for a swipe
    const tapMaxDuration = 200; // Maximum duration for a tap (in ms)
    const tapMaxDistance = 10; // Maximum movement for a tap

    const handleTouchStart = (e) => {
      console.log('Touch Start Detected');
      isTouching = true;
      touchStartTime = Date.now();
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchEndX = touchStartX;
      touchEndY = touchStartY;
    };

    const handleTouchMove = (e) => {
      if (!isTouching) return;
      
      touchEndX = e.touches[0].clientX;
      touchEndY = e.touches[0].clientY;

      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;

      // Determine direction based on current touch position
      const direction = {
        forward: false,
        backward: false,
        leftward: false,
        rightward: false,
      };

      if (Math.abs(deltaX) > minSwipeDistance || Math.abs(deltaY) > minSwipeDistance) {
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
          // Horizontal movement
          if (deltaX > minSwipeDistance) {
            direction.rightward = true;
          } else if (deltaX < -minSwipeDistance) {
            direction.leftward = true;
          }
        } else {
          // Vertical movement
          if (deltaY > minSwipeDistance) {
            direction.backward = true;
          } else if (deltaY < -minSwipeDistance) {
            direction.forward = true;
          }
        }
      }

      console.log('Touch Move - Direction:', direction);
      setTouchDirection(direction);
    };

    const handleTouchEnd = (e) => {
      if (!isTouching) return;
      
      const touchDuration = Date.now() - touchStartTime;
      const deltaX = Math.abs(touchEndX - touchStartX);
      const deltaY = Math.abs(touchEndY - touchStartY);
      const totalDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      console.log('Touch End - Duration:', touchDuration, 'Distance:', totalDistance);

      // Check if it's a tap (short duration and minimal movement)
      if (touchDuration < tapMaxDuration && totalDistance < tapMaxDistance) {
        console.log('Jump triggered!');
        setTouchJump(true);
        setTimeout(() => setTouchJump(false), 100);
      }

      isTouching = false;
      
      // Reset movement when touch ends
      setTouchDirection({
        forward: false,
        backward: false,
        leftward: false,
        rightward: false,
      });
    };

    // Mouse event handlers for desktop testing
    const handleMouseDown = (e) => {
      console.log('Mouse Down Detected');
      isMouseDown = true;
      isTouching = true;
      touchStartTime = Date.now();
      touchStartX = e.clientX;
      touchStartY = e.clientY;
      touchEndX = touchStartX;
      touchEndY = touchStartY;
    };

    const handleMouseMove = (e) => {
      if (!isMouseDown) return;
      
      touchEndX = e.clientX;
      touchEndY = e.clientY;

      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;

      const direction = {
        forward: false,
        backward: false,
        leftward: false,
        rightward: false,
      };

      if (Math.abs(deltaX) > minSwipeDistance || Math.abs(deltaY) > minSwipeDistance) {
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
          if (deltaX > minSwipeDistance) {
            direction.rightward = true;
          } else if (deltaX < -minSwipeDistance) {
            direction.leftward = true;
          }
        } else {
          if (deltaY > minSwipeDistance) {
            direction.backward = true;
          } else if (deltaY < -minSwipeDistance) {
            direction.forward = true;
          }
        }
      }

      console.log('Mouse Move - Direction:', direction);
      setTouchDirection(direction);
    };

    const handleMouseUp = (e) => {
      if (!isMouseDown) return;
      
      const touchDuration = Date.now() - touchStartTime;
      const deltaX = Math.abs(touchEndX - touchStartX);
      const deltaY = Math.abs(touchEndY - touchStartY);
      const totalDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      console.log('Mouse Up - Duration:', touchDuration, 'Distance:', totalDistance);

      if (touchDuration < tapMaxDuration && totalDistance < tapMaxDistance) {
        console.log('Jump triggered (mouse)!');
        setTouchJump(true);
        setTimeout(() => setTouchJump(false), 100);
      }

      isMouseDown = false;
      isTouching = false;
      
      setTouchDirection({
        forward: false,
        backward: false,
        leftward: false,
        rightward: false,
      });
    };

    // Add event listeners for both touch and mouse
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseUp);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('touchcancel', handleTouchEnd);
      
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseUp);
    };
  }, [setTouchDirection, setTouchJump]);

  return null;
}
