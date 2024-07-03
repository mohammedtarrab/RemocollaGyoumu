import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';

/**
 * Service for managing chat-related functionality.
 */
@Injectable({
  providedIn: 'root',
})
export class ChatService {
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService // private socket: Socket
  ) {}

  /**
   * Retrieves the list of chats.
   * @returns {Observable<HttpResponse<any>>} An observable of the HTTP response containing the chat list.
   */
  getChatList() {
    const url = this.apiEndpointsService.createUrl('chat');
    return this.apiHttpService.get(url, { headers: { skip: 'true' } });
  }

  /**
   * Creates a discussion for a specific model.
   * @param {string} modelName - The name of the model.
   * @param {number} modelId - The ID of the model.
   * @param {any} discussion - The discussion data to be created.
   * @returns {Observable<HttpResponse<any>>} An observable of the HTTP response containing the created discussion.
   */
  createDiscussion(modelName: string, modelId: number, discussion) {
    const url = this.apiEndpointsService.createUrlWithPathVariables(modelName, [modelId, 'discussion']);
    return this.apiHttpService.post(url, discussion, { headers: { skip: 'true' } });
  }

  /**
   * Retrieves discussions for a specific model.
   * @param {string} modelName - The name of the model.
   * @param {number} modelId - The ID of the model.
   * @returns {Observable<HttpResponse<any>>} An observable of the HTTP response containing discussions for the model.
   */
  getDiscussions(modelName: string, modelId: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables(modelName, [modelId, 'discussion']);
    return this.apiHttpService.get(url, { headers: { skip: 'true' } });
  }
}
