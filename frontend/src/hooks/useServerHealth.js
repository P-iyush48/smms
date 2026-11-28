// useServerHealth.js
// A custom hook that checks whether the backend is online.
// It returns three possible states: 'loading', 'online', or 'offline'.

import { useEffect, useState } from 'react';
import { getServerHealth } from '../services/healthServices';

function useServerHealth() {
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    // This flag prevents updating state if the component is removed
    // before the request finishes. It avoids a common React bug.
    let isActive = true;

    const checkServer = async () => {
      try {
        const result = await getServerHealth();
        if (isActive) {
          setStatus('online');
          setMessage(result.message);
        }
      } catch (error) {
        if (isActive) {
          setStatus('offline');
          setMessage('Could not reach the backend. Is it running?');
        }
      }
    };

    checkServer();

    // Cleanup function: runs when the component is removed.
    return () => {
      isActive = false;
    };
  }, []);

  return { status, message };
}

export default useServerHealth;