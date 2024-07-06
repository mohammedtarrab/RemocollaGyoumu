import { Injectable } from '@angular/core';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
/** Material Folder service providing Endpoints */
@Injectable({
  providedIn: 'root',
})
export class ViewMaterialFolderService {
  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}

  viewFolder(id: number) {
    const url = this.apiEndpointsService.createUrl(`accounting-material/folder/${id}`);
    return this.apiHttpService.get(url);
  }

  addFile(id: number, formData) {
    const url = this.apiEndpointsService.createUrl(`accounting-material/folder/${id}/add-file`);
    return this.apiHttpService.post(url, formData);
  }

  deleteFile(folderId: number, fileId: number) {
    const url = this.apiEndpointsService.createUrl(`accounting-material/folder/${folderId}/file/${fileId}`);
    return this.apiHttpService.delete(url);
  }
}
