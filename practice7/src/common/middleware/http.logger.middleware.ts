import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class HttpLoggingMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction) {
    const started = performance.now();
    res.once('finish', () => {
      const elapsed = (performance.now() - started).toFixed(2);
      this.logger.log(`${req.method} ${req.originalUrl} ${res.statusCode} +${elapsed}ms [${req.ip}]`);
    });
    next();
  }
}
