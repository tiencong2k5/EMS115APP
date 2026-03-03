import { io } from 'socket.io-client';

class SocketService {
  socket: any = null;

  connect() {
    this.socket = io('http://your-socket-server');
  }

  disconnect() {
    this.socket?.disconnect();
  }

  on(event: string, callback: any) {
    this.socket?.on(event, callback);
  }

  emit(event: string, data: any) {
    this.socket?.emit(event, data);
  }
}

export const socketService = new SocketService();