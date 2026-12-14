import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameFlowService } from '../../core/game-flow.service';
import { AudioManagerService } from '../../core/audio-manager.service';
import { openSteamReward, STEAM_REWARD_URL } from '../../core/steam-reward';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results.component.html',
  styleUrl: './results.component.css'
})
export class ResultsComponent implements OnInit {
  rewardUrl = STEAM_REWARD_URL;

  constructor(readonly flow: GameFlowService, private audio: AudioManagerService) {}

  ngOnInit(): void {
    this.audio.playScene('victory');
  }

  claimReward(): void {
    if (this.rewardUrl && !this.rewardUrl.startsWith('CONFIGURE')) {
      openSteamReward(this.rewardUrl);
    } else {
      alert('Configura rewardUrl en ResultsComponent con el enlace o instrucción del regalo de Steam.');
    }
  }

  continue(): void {
    this.audio.stopMusic();
    this.flow.setScene('epilogue');
  }
}
