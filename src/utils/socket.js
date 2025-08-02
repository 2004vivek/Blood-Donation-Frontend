import { io } from 'socket.io-client';

const port = process.env.REACT_APP_SERVER_PORT;

let socket = null;

export const initializeSocket = () => {
  if (!port) {
    console.warn('REACT_APP_SERVER_PORT is not defined');
    return null;
  }

  try {
    socket = io(port, {
      transports: ['websocket', 'polling'],
      timeout: 5000,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      forceNew: true
    });

    socket.on('connect', () => {
      console.log('Socket connected successfully');
    });

    socket.on('connect_error', (error) => {
      console.warn('Socket connection error:', error);
    });

    socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
    });

    return socket;
  } catch (error) {
    console.warn('Failed to initialize socket:', error);
    return null;
  }
};

export const getSocket = () => {
  if (!socket) {
    return initializeSocket();
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}; 