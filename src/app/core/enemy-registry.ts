export type EnemyBehavior = 'vertical' | 'horizontal' | 'diagonal' | 'formation' | 'entryExit' | 'pursuit';
export type ShotPattern = 'none' | 'aimed' | 'double' | 'fan' | 'radial';
export type SizeCategory = 'small' | 'smallMedium' | 'medium' | 'mediumLarge' | 'large';
export type MovementPattern = 'ringLine' | 'diverDive' | 'carrierRoute' | 'crabRoute' | 'crossboxRoute' | 'fireballLine' | 'vertical' | 'horizontal' | 'diagonal' | 'formation' | 'entryExit' | 'pursuit';

export interface EnemyDefinition {
  id: string;
  name: string;
  sprite: string;
  hp: number;
  score: number;
  speed: number;
  behavior: EnemyBehavior;
  shotPattern: ShotPattern;
  shotInterval?: number;
  sizeCategory?: SizeCategory;
  renderScale?: number;
  movementPattern?: MovementPattern;
  visualSize: { width: number; height: number };
  hitbox: { width: number; height: number; offsetX: number; offsetY: number };
  variant: 'normal' | 'gold';
  openSprite?: string;
  openThreshold?: number;
  bonus?: number;
  boss?: boolean;
}

export interface FighterDefinition {
  id: 'DECKER' | 'RYBB';
  name: string;
  sprite: string;
  description: string;
  shotInterval: number;
  shotSpeed: number;
  damage: number;
  spread: number;
  speed: number;
}

export const COMBAT_BALANCE = {
  enemyShotIntervalMultiplier: 1.18,
  enemyProjectileSpeedMultiplier: .92,
  maxEnemyProjectiles: 72,
  fanProjectileCount: 3,
  fanStepRadians: .2,
  radialProjectileCount: 8,
  bossSpreadProjectiles: 5,
  bossRadialProjectiles: 14,
  bossFinalRadialProjectiles: 18,
  bossShotIntervals: { phase1: .95, phase2: .78, phase3: .62 },
  playerVisualScale: .4,
  enemyVisualScale: 2,
  playerHitboxScale: .48
};

export const ENEMY_REGISTRY: Record<string, EnemyDefinition> = {
  minibossE: { id:'minibossE', name:'Miniboss E', sprite:'/assets/bosses/Spr_miniboss_e.png', hp:540, score:2400, speed:48, behavior:'formation', shotPattern:'fan', shotInterval:.85, sizeCategory:'mediumLarge', renderScale:1.15, movementPattern:'formation', visualSize:{width:150,height:110}, hitbox:{width:120,height:82,offsetX:0,offsetY:0}, variant:'normal', openSprite:'/assets/bosses/Spr_miniboss_e_open.png', openThreshold:0.666, boss:true },
  minibossEClone: { id:'minibossEClone', name:'Miniboss E Clone', sprite:'/assets/bosses/Spr_miniboss_e_clone.png', hp:540, score:2400, speed:55, behavior:'entryExit', shotPattern:'radial', shotInterval:.75, sizeCategory:'mediumLarge', renderScale:1.15, movementPattern:'entryExit', visualSize:{width:150,height:110}, hitbox:{width:120,height:82,offsetX:0,offsetY:0}, variant:'normal', openSprite:'/assets/bosses/Spr_miniboss_e_clone_open.png', openThreshold:0.666, boss:true },
  crocotank: { id:'crocotank', name:'Crocotank', sprite:'/assets/enemies/Spr_crocotank.png', hp:400, score:5000, speed:26, behavior:'horizontal', shotPattern:'radial', shotInterval:1.05, sizeCategory:'large', renderScale:1.68, movementPattern:'horizontal', visualSize:{width:120,height:82}, hitbox:{width:96,height:58,offsetX:0,offsetY:0}, variant:'normal' },
  carrierBig: { id:'carrierBig', name:'Carrier Big', sprite:'/assets/enemies/Spr_enemy_carrier_big.gif', hp:30, score:900, speed:38, behavior:'vertical', shotPattern:'aimed', shotInterval:1.15, sizeCategory:'medium', renderScale:1.10, movementPattern:'vertical', visualSize:{width:82,height:82}, hitbox:{width:68,height:68,offsetX:0,offsetY:0}, variant:'normal' },
  carrierBigGold: { id:'carrierBigGold', name:'Carrier Big Gold', sprite:'/assets/enemies/Spr_enemy_carrier_big_gold.gif', hp:34.5, score:1350, speed:38, behavior:'vertical', shotPattern:'aimed', shotInterval:1.15, sizeCategory:'medium', renderScale:1.10, movementPattern:'vertical', visualSize:{width:82,height:82}, hitbox:{width:68,height:68,offsetX:0,offsetY:0}, variant:'gold', bonus:450 },
  carrier: { id:'carrier', name:'Carrier', sprite:'/assets/enemies/Spr_enemy_carrier.png', hp:15, score:400, speed:90, behavior:'horizontal', shotPattern:'double', shotInterval:1.1, sizeCategory:'smallMedium', renderScale:.85, movementPattern:'carrierRoute', visualSize:{width:50,height:50}, hitbox:{width:42,height:42,offsetX:0,offsetY:0}, variant:'normal' },
  carrierGold: { id:'carrierGold', name:'Carrier Gold', sprite:'/assets/enemies/Spr_enemy_carrier_gold.png', hp:17.25, score:600, speed:90, behavior:'horizontal', shotPattern:'double', shotInterval:1.1, sizeCategory:'smallMedium', renderScale:.85, movementPattern:'carrierRoute', visualSize:{width:50,height:50}, hitbox:{width:42,height:42,offsetX:0,offsetY:0}, variant:'gold', bonus:200 },
  crablander: { id:'crablander', name:'Crablander', sprite:'/assets/enemies/Spr_enemy_crablander.png', hp:30, score:650, speed:75, behavior:'diagonal', shotPattern:'fan', shotInterval:1.35, sizeCategory:'smallMedium', renderScale:.85, movementPattern:'crabRoute', visualSize:{width:52,height:52}, hitbox:{width:44,height:44,offsetX:0,offsetY:0}, variant:'normal' },
  crablanderGold: { id:'crablanderGold', name:'Crablander Gold', sprite:'/assets/enemies/Spr_enemy_crablander_gold.png', hp:34.5, score:975, speed:75, behavior:'diagonal', shotPattern:'fan', shotInterval:1.35, sizeCategory:'smallMedium', renderScale:.85, movementPattern:'crabRoute', visualSize:{width:52,height:52}, hitbox:{width:44,height:44,offsetX:0,offsetY:0}, variant:'gold', bonus:325 },
  crossbox: { id:'crossbox', name:'Crossbox', sprite:'/assets/enemies/Spr_enemy_crossbox.png', hp:40, score:800, speed:52, behavior:'formation', shotPattern:'radial', shotInterval:1.25, sizeCategory:'smallMedium', renderScale:.70, movementPattern:'crossboxRoute', visualSize:{width:56,height:56}, hitbox:{width:48,height:48,offsetX:0,offsetY:0}, variant:'normal', openSprite:'/assets/enemies/Spr_enemy_crossbox_open.png', openThreshold:0.5 },
  crossboxOpen: { id:'crossboxOpen', name:'Crossbox Open', sprite:'/assets/enemies/Spr_enemy_crossbox_open.png', hp:40, score:800, speed:52, behavior:'formation', shotPattern:'radial', shotInterval:1.25, sizeCategory:'smallMedium', renderScale:.70, movementPattern:'crossboxRoute', visualSize:{width:56,height:56}, hitbox:{width:48,height:48,offsetX:0,offsetY:0}, variant:'normal' },
  diver: { id:'diver', name:'Diver', sprite:'/assets/enemies/Spr_enemy_diver.gif', hp:1, score:100, speed:230, behavior:'entryExit', shotPattern:'none', shotInterval:99, sizeCategory:'small', renderScale:.42, movementPattern:'diverDive', visualSize:{width:36,height:36}, hitbox:{width:26,height:26,offsetX:0,offsetY:0}, variant:'normal' },
  diverGold: { id:'diverGold', name:'Diver Gold', sprite:'/assets/enemies/Spr_enemy_diver_gold.gif', hp:1.15, score:150, speed:230, behavior:'entryExit', shotPattern:'none', shotInterval:99, sizeCategory:'small', renderScale:.42, movementPattern:'diverDive', visualSize:{width:36,height:36}, hitbox:{width:26,height:26,offsetX:0,offsetY:0}, variant:'gold', bonus:50 },
  fireballs: { id:'fireballs', name:'Fireballs', sprite:'/assets/enemies/Spr_enemy_fireballs.png', hp:30, score:700, speed:120, behavior:'pursuit', shotPattern:'aimed', shotInterval:1.2, sizeCategory:'smallMedium', renderScale:.85, movementPattern:'fireballLine', visualSize:{width:44,height:44}, hitbox:{width:34,height:34,offsetX:0,offsetY:0}, variant:'normal' },
  fireballsGold: { id:'fireballsGold', name:'Fireballs Gold', sprite:'/assets/enemies/Spr_enemy_fireballs_gold.png', hp:34.5, score:1050, speed:120, behavior:'pursuit', shotPattern:'aimed', shotInterval:1.2, sizeCategory:'smallMedium', renderScale:.85, movementPattern:'fireballLine', visualSize:{width:44,height:44}, hitbox:{width:34,height:34,offsetX:0,offsetY:0}, variant:'gold', bonus:350 },
  guardian: { id:'guardian', name:'Guardian', sprite:'/assets/enemies/Spr_enemy_guardian.png', hp:28, score:600, speed:58, behavior:'horizontal', shotPattern:'double', shotInterval:1.2, sizeCategory:'mediumLarge', renderScale:1.42, movementPattern:'horizontal', visualSize:{width:48,height:48}, hitbox:{width:38,height:38,offsetX:0,offsetY:0}, variant:'normal' },
  knightship: { id:'knightship', name:'Knightship', sprite:'/assets/enemies/Spr_enemy_knightship.png', hp:50, score:1200, speed:68, behavior:'formation', shotPattern:'fan', shotInterval:1.15, sizeCategory:'mediumLarge', renderScale:1.551724, movementPattern:'formation', visualSize:{width:58,height:58}, hitbox:{width:48,height:48,offsetX:0,offsetY:0}, variant:'normal' },
  ring: { id:'ring', name:'Ring', sprite:'/assets/enemies/Spr_enemy_ring.gif', hp:2.5, score:180, speed:145, behavior:'entryExit', shotPattern:'radial', shotInterval:1.8, sizeCategory:'small', renderScale:.42, movementPattern:'ringLine', visualSize:{width:40,height:40}, hitbox:{width:30,height:30,offsetX:0,offsetY:0}, variant:'normal' },
  ringGold: { id:'ringGold', name:'Ring Gold', sprite:'/assets/enemies/Spr_enemy_ring_gold.gif', hp:2.875, score:270, speed:145, behavior:'entryExit', shotPattern:'radial', shotInterval:1.8, sizeCategory:'small', renderScale:.42, movementPattern:'ringLine', visualSize:{width:40,height:40}, hitbox:{width:30,height:30,offsetX:0,offsetY:0}, variant:'gold', bonus:90 }
};

export const FIGHTERS: Record<'DECKER' | 'RYBB', FighterDefinition> = {
  DECKER: { id:'DECKER', name:'DECKER', sprite:'/assets/pjs/Decker_ship_hitbox.gif', description:'Daño concentrado: especialista contra objetivos grandes.', shotInterval:.0647, shotSpeed:860, damage:1.35, spread:8, speed:390 },
  RYBB: { id:'RYBB', name:'RYBB', sprite:'/assets/pjs/Rybb_ship_hitbox.gif', description:'Triple disparo: cobertura para grupos y formaciones.', shotInterval:.35, shotSpeed:720, damage:6.075, spread:20, speed:330 }
};
