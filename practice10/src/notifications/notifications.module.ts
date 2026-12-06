import { Module } from '@nestjs/common';
import { EventsGateway } from './events.gateway';
import { NotificationsController } from './notifications.controller';

@Module({ providers: [EventsGateway], controllers: [NotificationsController] })
export class NotificationsModule {}
