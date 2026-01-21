// hooks/useSocket.ts
import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_SERVER_URL = 'http://192.168.2.86:3108'; // Your NestJS backend URL

export const useSocket = (onLockHistory: (msgs: any[]) => void) => {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    socketRef.current = io(SOCKET_SERVER_URL, {
      transports: ['websocket'],
    });

    socketRef.current.on('connect', () => {
      // console.log('Connected to socket server:', socketRef.current?.id);
    });

    socketRef.current.on('lockedHistory', (msgs) => {
      onLockHistory(msgs); // Pass history to component
    });

    socketRef.current.on('disconnect', () => {
      // console.log('Disconnected from socket server');
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, [socketRef]);

  return socketRef;
};
