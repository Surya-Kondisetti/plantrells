import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-ratings',
  templateUrl: './ratings.component.html',
  styleUrls: ['./ratings.component.css']
})
export class RatingsComponent {
  isVideoVisible = false;

  @ViewChild('videoPlayer', { static: false }) videoPlayer!: ElementRef;

  playVideo() {
    this.isVideoVisible = true;
    setTimeout(() => {
      if (this.videoPlayer) {
        const video: HTMLVideoElement = this.videoPlayer.nativeElement;
        video.muted = true; // Ensure it's muted
        video.play(); // Play the video automatically
      }
    }, 100);
  }

  closeVideo() {
    this.isVideoVisible = false;
  }
}
