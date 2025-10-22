import { useEffect, useState } from 'react';
import useTouchControls from '../stores/useTouchControls.js';

export default function TouchDebugOverlay() {
  const touchDirection = useTouchControls((state) => state.touchDirection);
  const touchJump = useTouchControls((state) => state.touchJump);
  const [isVisible, setIsVisible] = useState(true);

  return isVisible ? (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      background: 'rgba(0, 0, 0, 0.8)',
      color: 'white',
      padding: '15px',
      borderRadius: '10px',
      fontFamily: 'monospace',
      fontSize: '12px',
      zIndex: 9999,
      minWidth: '200px',
    }}>
      <div style={{ marginBottom: '10px', fontWeight: 'bold', fontSize: '14px' }}>
        🎮 Touch Controls Debug
      </div>
      <div>Forward: {touchDirection.forward ? '✅' : '❌'}</div>
      <div>Backward: {touchDirection.backward ? '✅' : '❌'}</div>
      <div>Left: {touchDirection.leftward ? '✅' : '❌'}</div>
      <div>Right: {touchDirection.rightward ? '✅' : '❌'}</div>
      <div>Jump: {touchJump ? '✅' : '❌'}</div>
      <div style={{ marginTop: '10px', fontSize: '10px', opacity: 0.7 }}>
        Click and drag to test
      </div>
      <button 
        onClick={() => setIsVisible(false)}
        style={{
          marginTop: '10px',
          padding: '5px 10px',
          background: '#ff4444',
          border: 'none',
          borderRadius: '5px',
          color: 'white',
          cursor: 'pointer',
          fontSize: '11px'
        }}
      >
        Hide Debug
      </button>
    </div>
  ) : null;
}
