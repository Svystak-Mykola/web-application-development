import { Controller, Sse, MessageEvent } from '@nestjs/common';
import { interval, map, Observable } from 'rxjs';
import { Public } from '../auth/auth.decorators';
import { EventsGateway } from './events.gateway';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly events: EventsGateway) {}

  @Public()
  @Sse('events/stream')
  stream(): Observable<MessageEvent> {
    return interval(5000).pipe(map(tick => ({ data: { status: 'online', activeConnections: this.events.activeConnections, timestamp: new Date().toISOString(), tick: tick + 1 } })));
  }
}
