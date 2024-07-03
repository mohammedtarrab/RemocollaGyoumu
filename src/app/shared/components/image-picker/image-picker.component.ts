import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { notifierService } from '../notifier/notifier.service';
import { TranslateService } from '@ngx-translate/core';
/** Imgae picker shared component */
@Component({
  selector: 'app-image-picker',
  templateUrl: './image-picker.component.html',
  styleUrls: ['./image-picker.component.scss'],
})
export class ImagePickerComponent implements OnInit {
  @Input() imageControl: AbstractControl;
  public imgSrc: string;

  constructor(
    private notifiter: notifierService,
    private translateService: TranslateService
  ) {}

  ngOnInit(): void {}

  onFileInput(event) {
    let file = event.target.files[0];

    if (file) {
      let type = event.target.files[0].type.includes('image');
      if (type) {
        this.imgSrc = URL.createObjectURL(event.target.files[0]);

        this.imageControl.setValue(file);
      } else {
        this.imageControl.setValue(null);
        this.imgSrc = '';
        this.notifiter.showNotification(
          this.translateService.instant('notification.select-valid-type', { types: 'image' })
        );
      }
    }
  }
}
