export const STEAM_REWARD_URL = 'steam://openurl/https://steamcommunity.com/my/notifications/';

export function openSteamReward(url: string = STEAM_REWARD_URL): void {
  window.open(url, '_blank', 'noopener,noreferrer');
}
