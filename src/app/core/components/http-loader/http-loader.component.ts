import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LoaderService } from '../../services/spinner-loading';
import { AnimationOptions } from 'ngx-lottie';

/**
 * HttpLoaderComponent
 * Angular component for displaying a loader animation based on the HTTP loading state.
 */
@Component({
  selector: 'app-http-loader',
  templateUrl: './http-loader.component.html',
  styleUrls: ['./http-loader.component.scss'],
})
export class HttpLoaderComponent implements OnInit, OnDestroy {
  /**
   * Subscription to the loading state changes.
   * @type {Subscription}
   */
  private loadSubscription: Subscription;

  /**
   * Flag to determine whether the loader should be displayed.
   * @type {boolean}
   */
  public opened: boolean = false;

  /**
   * Animation json for the loader.
   * @type {AnimationOptions}
   */
  public loaderSvg: AnimationOptions = {
    path: '../../../../../assets/icons/json/loader.json',
  };

  constructor(private loaderService: LoaderService) {}

  /**
   * Subscribes to the loading state changes.
   */
  ngOnInit(): void {
    this.loadSubscription = this.loaderService.isLoading.pipe(delay(0)).subscribe(value => {
      this.opened = value;
    });
  }

  /**
   * Unsubscribes from the loading state changes to prevent memory leaks.
   */
  ngOnDestroy(): void {
    this.loadSubscription.unsubscribe();
  }
}
