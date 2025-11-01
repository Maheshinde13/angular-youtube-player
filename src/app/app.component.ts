import { Component, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { YouTubePlayer } from '@angular/youtube-player';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, YouTubePlayer],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  videoId = 'PbYOP8gJY_w'; // ✅ any public YouTube video ID
  playerWidth = 900;
  playerHeight = 450;
  playbackSpeed = 1;

  @ViewChild(YouTubePlayer) player!: YouTubePlayer;

  playVideo() {
    this.player.playVideo();
  }

  pauseVideo() {
    this.player.pauseVideo();
  }

  seekTo(seconds: number) {
    this.player.seekTo(seconds, true);
  }

  changeSpeed(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.playbackSpeed = parseFloat(value);
    this.player.setPlaybackRate(this.playbackSpeed);
  }
}
