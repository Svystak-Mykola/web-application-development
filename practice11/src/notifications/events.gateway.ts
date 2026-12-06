import { Public } from '../auth/auth.decorators';
import { Logger } from '@nestjs/common';
import { WebSocketGateway, WebSocketServer, SubscribeMessage, ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit, WsException } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@Public()
@WebSocketGateway({ cors: { origin: '*' } })
export class EventsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(EventsGateway.name);
  private readonly clients = new Set<string>();

  afterInit() { this.logger.log('EventsGateway initialized'); }
  handleConnection(client: Socket) {
    this.clients.add(client.id);
    this.logger.log(`Клієнт підключився: ${client.id}`);
  }
  handleDisconnect(client: Socket) {
    this.clients.delete(client.id);
    this.logger.log(`Клієнт відключився: ${client.id}`);
  }
  get activeConnections() { return this.clients.size; }

  @SubscribeMessage('ping')
  ping(@ConnectedSocket() client: Socket) {
    client.emit('pong', { timestamp: new Date().toISOString() });
  }

  @SubscribeMessage('broadcastNotification')
  broadcast(@MessageBody() data: unknown) {
    const message = this.text(data);
    this.server.emit('globalAlert', message);
    this.logger.log(`Глобальне повідомлення: ${message}`);
  }

  @SubscribeMessage('joinRoom')
  async join(@MessageBody('roomId') value: unknown, @ConnectedSocket() client: Socket) {
    const roomId = this.room(value);
    await client.join(roomId);
    client.emit('joined', { roomId });
    this.logger.log(`Клієнт ${client.id} приєднався до кімнати: ${roomId}`);
  }

  @SubscribeMessage('leaveRoom')
  async leave(@MessageBody('roomId') value: unknown, @ConnectedSocket() client: Socket) {
    const roomId = this.room(value);
    await client.leave(roomId);
    client.emit('left', { roomId });
    this.logger.log(`Клієнт ${client.id} залишив кімнату: ${roomId}`);
  }

  @SubscribeMessage('notifyRoom')
  notify(@MessageBody() data: { roomId?: unknown; message?: unknown }, @ConnectedSocket() client: Socket) {
    const roomId = this.room(data?.roomId);
    if (!client.rooms.has(roomId)) throw new WsException('Спочатку приєднайтеся до кімнати');
    this.emitToRoom(roomId, 'partFound', { roomId, message: this.text(data?.message), timestamp: new Date().toISOString() });
  }

  emitToRoom(roomId: string, event: string, data: unknown) {
    this.server.to(roomId).emit(event, data);
    this.logger.log(`Сповіщення надіслано в кімнату ${roomId}: ${event}`);
  }

  private room(value: unknown): string {
    if (typeof value !== 'string' || !/^request_[A-HJ-NPR-Z0-9]{17}$/.test(value)) throw new WsException('Вкажіть request_ та VIN із 17 символів');
    return value;
  }
  private text(value: unknown): string {
    if (typeof value !== 'string' || !value.trim() || value.length > 500) throw new WsException('Введіть повідомлення до 500 символів');
    return value.trim();
  }
}
