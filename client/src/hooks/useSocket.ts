import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

const SOCKET_URL = 'http://localhost:5001';

export const useSocket = () => {
  const { token } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!token) return;

    const socket = io(SOCKET_URL, {
      auth: { token }
    });

    socket.on('goal_reached', (data) => {
      alert(`Congratulations! You reached your ${data.type} goal! 🎯`);
    });

    socket.on('habit_completed', () => {
      alert('All habits done for today! Awesome job! 🔥');
    });

    return () => {
      socket.disconnect();
    };
  }, [token]);
};
