import { Injectable } from '@angular/core';
import Echo from 'laravel-echo';
import { PusherPrivateChannel } from 'laravel-echo/dist/channel';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
/**
 * Echo service for socket issues NOT IMPLEMENTED YET
 */
@Injectable({
  providedIn: 'root',
})
export class EchoService {
  echo: Echo;
  e: Echo;
  private constructor(private authService: AuthenticationService) {
    this.echo = new Echo({
      broadcaster: 'pusher',
      key: '12345',
      wsHost: '192.168.137.1:6001/socket-io?appKey=12345&',
      wsPort: 6001,
      disableStats: true,
      forceTLS: false,
      encrypted: false,
      enabledTransports: ['ws', 'wss'],
      transports: ['websocket', 'polling'],
      authEndPoint: '192.168.137.1:8000',
      auth: {
        headers: {
          Authorization: `Bearer ${authService.user?.getValue()?.access_token}`,
          'Access-Control-Allow-Origin': '*',
        },
      },
    });
    this.echo.connector.pusher.config.authEndpoint = `http://192.168.137.1:8000/broadcasting/auth`;
    let c = this.echo.private(`users.${this.authService.user?.getValue()?.id}`) as PusherPrivateChannel;
    this.echo.connector.pusher.connection.bind('connected', function () {
      c.whisper('joinAll', { data: 1 });
    });
  }
}
