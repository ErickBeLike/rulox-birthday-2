import { AfterViewInit, Component, ElementRef, HostListener, NgZone, OnDestroy, ViewChild } from '@angular/core';
import { GameFlowService, LevelStats } from '../../core/game-flow.service';
import { COMBAT_BALANCE, ENEMY_REGISTRY, EnemyDefinition, FighterDefinition, FIGHTERS } from '../../core/enemy-registry';
import { SpriteResourceService } from '../../core/sprite-resource.service';
import { AudioManagerService } from '../../core/audio-manager.service';

interface PlayerEntity { x:number; y:number; w:number; h:number; vx:number; vy:number }
interface Bullet { x:number; y:number; vx:number; vy:number; w:number; h:number; damage:number; owner:'player'|'enemy'; shape:'line'|'dot'|'diamond'; consumed?:boolean; penetration?:number }
interface EnemyEntity { x:number; y:number; vx:number; vy:number; age:number; hp:number; maxHp:number; def:EnemyDefinition; open:boolean; transitioning:boolean; transitionTime:number; routeSide?:-1|1; diveTargetX?:number; diveTargetY?:number; shotTimer?:number; formationIndex?:number; fastEntry?:boolean }
interface Particle { x:number; y:number; vx:number; vy:number; life:number; maxLife:number; color:string; size:number }
interface BossEntity { x:number; y:number; hp:number; maxHp:number; phase:number; age:number; open:boolean }
type PowerupType = 'fireRate' | 'multiShot' | 'damage' | 'medikit' | 'heart';
interface Powerup { x:number; y:number; vx:number; vy:number; type:PowerupType; size:number }
interface TimedBoost { remaining:number; duration:number }

const POWERUP_STYLES:Record<PowerupType,{color:string;icon:string}>={
  fireRate:{color:'#48dfff',icon:'F'},
  multiShot:{color:'#fff04a',icon:'M'},
  damage:{color:'#ff5148',icon:'D'},
  medikit:{color:'#5dff87',icon:'+'},
  heart:{color:'#ff66c4',icon:'♥'}
};

@Component({
  selector: 'app-zeroranger',
  standalone: true,
  imports: [],
  templateUrl: './zeroranger.component.html',
  styleUrl: './zeroranger.component.css'
})
export class ZeroRangerComponent implements AfterViewInit, OnDestroy {
  @ViewChild('gameCanvas') canvasRef?: ElementRef<HTMLCanvasElement>;

  loading=true;
  fighterSelection=true;
  presentation=false;
  paused=false;
  gameOver=false;
  skipSequence=false;
  selectedFighter:'DECKER'|'RYBB'='DECKER';
  fighters=FIGHTERS;
  loadingProgress=0;
  loadingError='';

  skipLines=[
    'Se supone que ese botón no se iba a usar.',
    'Pero ya veo que sí...',
    'En fin, tampoco podemos pedirle tanto a un gordo un año más viejo. JAJAJAJ'
  ];
  skipIndex=0;
  debug=false;
  fps=0;
  averageFps=60;
  updateMs=0;
  renderMs=0;

  private ctx?:CanvasRenderingContext2D;
  private readonly backgroundScrollSpeed=34;
  private readonly playerTopBoundary=90;
  private backgroundScroll=0;
  private backgroundHeight=2277;
  private loseSoundPlayed=false;
  private challengeSkipped=false;
  private finished=false;
  private frame=0;
  private lastTime=0;
  private accumulator=0;
  private elapsed=0;
  private presentationElapsed=0;
  private hidden=false;
  private keys=new Set<string>();
  private fighter?:FighterDefinition;
  private player:PlayerEntity={x:640,y:620,w:20,h:23,vx:0,vy:0};
  private bullets:Bullet[]=[];
  private enemies:EnemyEntity[]=[];
  private particles:Particle[]=[];
  private powerups:Powerup[]=[];
  private stars=Array.from({length:100},()=>({x:Math.random()*1280,y:Math.random()*720,z:1+Math.random()*2.5}));
  private structures=Array.from({length:10},()=>({x:Math.random()*1280,y:Math.random()*720,w:50+Math.random()*140,h:24+Math.random()*60}));
  private lives=3;
  private health=100;
  private invulnerable=0;
  private score=0;
  private highScore=0;
  private enemiesDefeated=0;
  private damageReceived=0;
  private deaths=0;
  private shotTimer=0;
  private spawnTimer=1.2;
  private wave=0;
  private waveSpawned=false;
  private waveClearedDelay=0;
  private waveEnemyQueue:EnemyEntity[]=[];
  private waveEnemySpawnTimer=0;
  private boss:BossEntity={x:640,y:130,hp:650,maxHp:650,phase:1,age:0,open:false};
  private bossActive=false;
  private bossDead=false;
  private bossWaveActive=false;
  private bossEnemy?:EnemyEntity;
  private diverQueueRemaining=0;
  private diverSpawnTimer=0;
  private readonly diverBatchSize=35;
  private readonly diverSpawnInterval=2.8;
  private diverBatchIndex=0;
  private diverBatchesRemaining=0;
  private diverScheduleTimer=0;
  private bossFreeze=0;
  private bossShotTimer=0;
  private shake=0;
  private flash=0;
  private dashActive=0;
  private dashCooldown=0;
  private dashReady=true;
  private lastDirection:{x:number;y:number}={x:0,y:-1};
  private readonly dashDuration=.25;
  private readonly dashCooldownTime=2.5;
  private fpsFrames=0;
  private fpsElapsed=0;
  private fireRateBoost:TimedBoost|null=null;
  private multiShotBoost:TimedBoost|null=null;
  private damageBoost:TimedBoost|null=null;
  private readonly maxLives=5;
  private readonly boostDuration=12;
  private readonly powerupConfig={dropChance:.18,dropInterval:7,maxSimultaneous:2,speedMin:62,speedMax:80};
  private powerupDropCooldown=0;
  private nextPowerupIndex=0;
  private readonly powerupRotation:PowerupType[]=['fireRate','multiShot','damage','medikit','heart'];
  private pickupNotice='';
  private pickupNoticeTimer=0;

  constructor(private flow:GameFlowService, private sprites:SpriteResourceService, private zone:NgZone, private audio:AudioManagerService) {
    try { this.highScore=Number(localStorage.getItem('rulox-high-score'))||0; } catch { this.highScore=0; }
  }

  ngAfterViewInit():void {
    const canvas=this.canvasRef?.nativeElement;
    if(!canvas)return;
    this.audio.playScene('menu');
    this.ctx=canvas.getContext('2d')??undefined;
    canvas.width=1280;
    canvas.height=720;
    if(this.ctx)this.ctx.imageSmoothingEnabled=false;
    const paths:string[]=[
      '/assets/pjs/Decker_ship_hitbox.gif','/assets/pjs/Rybb_ship_hitbox.gif',
      '/assets/general/bg.jpeg','/assets/general/py-pj.png','/assets/general/py-enemy.png',
      '/assets/general/hp-logo.png',
      '/assets/bosses/Spr_boss_a.gif','/assets/bosses/Spr_boss_a_open.gif',
      '/assets/bosses/Spr_miniboss_e.png','/assets/bosses/Spr_miniboss_e_open.png',
      '/assets/bosses/Spr_miniboss_e_clone.png','/assets/bosses/Spr_miniboss_e_clone_open.png',
      ...Object.values(ENEMY_REGISTRY).flatMap(definition => definition.openSprite?[definition.sprite,definition.openSprite]:[definition.sprite])
    ];
    void this.sprites.loadMany(paths).then(()=>{this.loading=false;this.loadingProgress=1;}).catch(()=>{this.loading=false;this.loadingError='No se pudo cargar un recurso obligatorio.';});
    this.lastTime=performance.now();
    this.zone.runOutsideAngular(()=>{this.frame=requestAnimationFrame(this.loop);});
  }

  ngOnDestroy():void { cancelAnimationFrame(this.frame); }

  selectFighter(id:'DECKER'|'RYBB'):void { this.selectedFighter=id; }
  startGame():void {
    if(this.loading||this.loadingError)return;
    this.finished=false;
    this.fighter=FIGHTERS[this.selectedFighter];
    this.fighterSelection=false;
    this.presentation=true;
    this.loseSoundPlayed=false;
    this.audio.playScene('gameplay');
  }

  @HostListener('window:keydown',['$event'])
  onKeyDown(event:KeyboardEvent):void {
    const key=event.key.toLowerCase();
    if(['arrowleft','arrowright','arrowup','arrowdown','w','a','s','d',' ','z','p','shift','f2'].includes(key))event.preventDefault();
    if(this.fighterSelection){if(key==='1')this.selectFighter('DECKER');if(key==='2')this.selectFighter('RYBB');if(key==='enter')this.startGame();return;}
    if(key==='f2'){this.debug=!this.debug;return;}
    this.keys.add(key);
    if(key==='p'&&!event.repeat)this.togglePause();
    if(key==='shift'&&!event.repeat)this.startDash();
  }

  @HostListener('window:keyup',['$event'])
  onKeyUp(event:KeyboardEvent):void { this.keys.delete(event.key.toLowerCase()); }

  @HostListener('window:blur')
  onBlur():void { this.hidden=true; this.paused=!this.gameOver&&!this.fighterSelection&&!this.presentation; if(this.paused)this.audio.pauseMusic(); this.lastTime=performance.now(); }

  @HostListener('window:focus')
  onFocus():void { this.hidden=false; this.lastTime=performance.now(); }

  togglePause():void {
    if(this.presentation||this.gameOver||this.skipSequence||this.fighterSelection||this.loading||this.finished)return;
    this.paused=!this.paused;
    if(this.paused)this.audio.pauseMusic();
    else if(!this.hidden&&!this.gameOver&&!this.skipSequence&&!this.finished)this.audio.resumeMusic();
  }
  continue():void {
    this.lives=3;this.health=100;this.invulnerable=1.5;this.bullets=[];this.gameOver=false;this.loseSoundPlayed=false;this.challengeSkipped=false;
    this.enemies=this.bossEnemy?[this.bossEnemy]:[];
    this.lastTime=performance.now();this.audio.playScene('gameplay');
  }
  retry():void { this.resetLevel();this.loseSoundPlayed=false;this.challengeSkipped=false;this.audio.playScene('gameplay'); }
  skip():void { this.beginSkipSequence(); }
  advanceSkip():void { if(this.skipIndex<this.skipLines.length-1)this.skipIndex++;else this.finish(true,true); }
  skipChallenge():void {
    this.beginSkipSequence();
  }

  private beginSkipSequence():void {
    if(this.challengeSkipped||this.skipSequence||this.finished)return;
    this.challengeSkipped=true;
    this.paused=false;
    this.gameOver=false;
    this.skipSequence=true;
    this.skipIndex=0;
    this.keys.clear();
    this.bullets=[];
    this.enemies=[];
    this.particles=[];
    this.powerups=[];
    this.waveEnemyQueue=[];
    this.diverQueueRemaining=0;
    this.diverBatchesRemaining=0;
    this.bossEnemy=undefined;
    this.bossWaveActive=false;
    this.bossActive=false;
    this.bossDead=true;
  }

  private resetLevel():void {
    this.finished=false;
    this.elapsed=0;this.presentation=true;this.presentationElapsed=0;this.lives=3;this.health=100;this.invulnerable=0;
    this.score=0;this.enemiesDefeated=0;this.damageReceived=0;this.deaths=0;this.spawnTimer=1.2;this.wave=0;
    this.waveSpawned=false;this.waveClearedDelay=0;
    this.waveEnemyQueue=[];this.waveEnemySpawnTimer=0;
    this.powerupConfig.dropChance=.18;this.powerupConfig.maxSimultaneous=2;this.powerupConfig.dropInterval=7;
    this.bullets=[];this.enemies=[];this.particles=[];this.powerups=[];this.bossActive=false;this.bossDead=false;this.bossFreeze=0;
    this.bossWaveActive=false;this.bossEnemy=undefined;this.diverQueueRemaining=0;this.diverSpawnTimer=0;this.diverBatchIndex=0;
    this.diverBatchesRemaining=0;this.diverScheduleTimer=0;
    this.dashActive=0;this.dashCooldown=0;this.dashReady=true;
    this.fireRateBoost=null;this.multiShotBoost=null;this.damageBoost=null;
    this.powerupDropCooldown=0;this.nextPowerupIndex=0;this.pickupNotice='';this.pickupNoticeTimer=0;
    this.boss={x:640,y:130,hp:1950,maxHp:1950,phase:1,age:0,open:false};
    this.player={x:640,y:620,w:20,h:23,vx:0,vy:0};this.gameOver=false;this.skipSequence=false;this.skipIndex=0;
  }

  private loop=(now:number):void=>{
    const raw=Math.max(0,(now-this.lastTime)/1000);this.lastTime=now;
    const dt=Math.min(raw,.05);this.accumulator+=dt;
    const updateStart=performance.now();let steps=0;
    while(this.accumulator>=1/60&&steps<4){
      if(!this.loading&&!this.loadingError&&!this.fighterSelection){
        this.backgroundScroll=(this.backgroundScroll+this.backgroundScrollSpeed/60)%this.backgroundHeight;
      }
      if(!this.hidden&&!this.paused&&!this.gameOver&&!this.skipSequence&&!this.loading&&!this.fighterSelection&&!this.bossFreeze)this.update(1/60);
      if(this.bossFreeze>0){this.bossFreeze-=1/60;if(this.bossFreeze<=0)this.finish(false,true);}
      this.accumulator-=1/60;steps++;
    }
    this.updateMs=performance.now()-updateStart;
    const renderStart=performance.now();this.draw();this.renderMs=performance.now()-renderStart;
    this.fpsElapsed+=raw;this.fpsFrames++;if(this.fpsElapsed>=1){this.fps=this.fpsFrames/this.fpsElapsed;this.averageFps=this.averageFps*.8+this.fps*.2;this.fpsFrames=0;this.fpsElapsed=0;}
    this.frame=requestAnimationFrame(this.loop);
  };

  private update(dt:number):void {
    if(this.presentation){this.presentationElapsed+=dt;if(this.presentationElapsed>=2.5){this.presentation=false;}return;}
    this.elapsed+=dt;this.invulnerable=Math.max(0,this.invulnerable-dt);this.shake=Math.max(0,this.shake-dt);this.flash=Math.max(0,this.flash-dt);
    this.updateDash(dt);
    this.updateBoosts(dt);
    this.powerupDropCooldown=Math.max(0,this.powerupDropCooldown-dt);
    this.pickupNoticeTimer=Math.max(0,this.pickupNoticeTimer-dt);

    for(const star of this.stars){star.y+=(55+star.z*68)*dt;if(star.y>720){star.y=-20;star.x=Math.random()*1280;}}
    for(const structure of this.structures){structure.y+=(18+structure.h/12)*dt;if(structure.y>760){structure.y=-structure.h;structure.x=Math.random()*1280;}}

    let dx=0,dy=0;
    if(this.keys.has('a')||this.keys.has('arrowleft'))dx--;
    if(this.keys.has('d')||this.keys.has('arrowright'))dx++;
    if(this.keys.has('w')||this.keys.has('arrowup'))dy--;
    if(this.keys.has('s')||this.keys.has('arrowdown'))dy++;
    if(dx&&dy){dx*=.707;dy*=.707;}
    if(dx||dy)this.lastDirection={x:dx,y:dy};
    const speed=this.fighter?.speed??340;
    if(this.dashActive<=0){this.player.x=Math.max(24,Math.min(1256,this.player.x+dx*speed*dt));this.player.y=Math.max(this.playerTopBoundary,Math.min(686,this.player.y+dy*speed*dt));}

    this.shotTimer-=dt;
    if(this.keys.has(' ')||this.keys.has('z')){
      if(this.shotTimer<=0&&this.fighter){
        this.firePlayerShots();
        this.shotTimer=this.fighter.shotInterval/(this.fireRateBoost?1.5:1);
      }
    }

    if(!this.bossActive&&!this.bossWaveActive){
      if(!this.waveSpawned){
        this.spawnTimer-=dt;
        if(this.spawnTimer<=0){
          this.spawnWave();
          this.waveSpawned=true;
        }
      }else if(this.enemies.length===0&&this.diverQueueRemaining===0&&this.diverBatchesRemaining===0&&this.waveEnemyQueue.length===0){
        this.waveClearedDelay-=dt;
        if(this.waveClearedDelay<=0){
          this.wave++;
          this.waveSpawned=false;
          this.waveClearedDelay=1;
          this.spawnTimer=Math.max(2.15,4.2-this.elapsed*.035);
        }
      }
    }
    if(!this.bossActive&&!this.bossWaveActive)this.spawnDiverSchedule(dt);
    if(!this.bossActive&&!this.bossWaveActive)this.spawnDiverBatches(dt);
    if(!this.bossActive&&!this.bossWaveActive)this.spawnQueuedWaveEnemies(dt);
    if(this.bossActive&&!this.bossDead)this.updateBoss(dt);

    for(const enemy of this.enemies)this.updateEnemy(enemy,dt);
    for(const bullet of this.bullets){bullet.x+=bullet.vx*dt;bullet.y+=bullet.vy*dt;}
    this.updatePowerups(dt);
    this.checkCollisions();

    this.bullets=this.bullets.filter(b=>!b.consumed&&b.x>-60&&b.x<1340&&b.y>-60&&b.y<780);
    this.enemies=this.enemies.filter(e=>e.hp>0&&e.y<800&&e.x>-180&&e.x<1460);
    for(const particle of this.particles){particle.life-=dt;particle.x+=particle.vx*dt;particle.y+=particle.vy*dt;particle.vy+=35*dt;}
    this.particles=this.particles.filter(p=>p.life>0);
  }

  private firePlayerShots():void {
    if(!this.fighter)return;
    const damage=this.fighter.damage*(this.damageBoost?1.5:1);
    if(this.fighter.id==='DECKER'){
      this.bullets.push({x:this.player.x,y:this.player.y-28,vx:0,vy:-this.fighter.shotSpeed,w:8,h:24,damage,owner:'player',shape:'line',consumed:false,penetration:2});
      if(this.multiShotBoost){
        for(const offset of [-13,13])this.bullets.push({x:this.player.x+offset,y:this.player.y-24,vx:offset*2.2,vy:-this.fighter.shotSpeed*.94,w:7,h:18,damage:damage*.5,owner:'player',shape:'line',consumed:false,penetration:1});
      }
    }else{
      for(const offset of[-this.fighter.spread,0,this.fighter.spread]){
        this.bullets.push({x:this.player.x+offset*.35,y:this.player.y-26,vx:offset*8,vy:-this.fighter.shotSpeed,w:10,h:14,damage,owner:'player',shape:'diamond',consumed:false});
      }
      if(this.multiShotBoost){
        for(const offset of [-1,1])this.bullets.push({x:this.player.x+offset*38,y:this.player.y-22,vx:offset*105,vy:-this.fighter.shotSpeed*.88,w:8,h:12,damage:damage*.5,owner:'player',shape:'diamond',consumed:false});
      }
    }
  }

  private updateBoosts(dt:number):void {
    if(this.fireRateBoost)this.fireRateBoost.remaining=Math.max(0,this.fireRateBoost.remaining-dt);
    if(this.multiShotBoost)this.multiShotBoost.remaining=Math.max(0,this.multiShotBoost.remaining-dt);
    if(this.damageBoost)this.damageBoost.remaining=Math.max(0,this.damageBoost.remaining-dt);
    if(this.fireRateBoost?.remaining===0)this.fireRateBoost=null;
    if(this.multiShotBoost?.remaining===0)this.multiShotBoost=null;
    if(this.damageBoost?.remaining===0)this.damageBoost=null;
  }

  private updatePowerups(dt:number):void {
    for(const powerup of this.powerups){
      powerup.x+=powerup.vx*dt;powerup.y+=powerup.vy*dt;
      if(powerup.x<powerup.size){powerup.x=powerup.size;powerup.vx=Math.abs(powerup.vx);}
      if(powerup.x>1280-powerup.size){powerup.x=1280-powerup.size;powerup.vx=-Math.abs(powerup.vx);}
      if(powerup.y<90+powerup.size){powerup.y=90+powerup.size;powerup.vy=Math.abs(powerup.vy);}
      if(powerup.y>700-powerup.size){powerup.y=700-powerup.size;powerup.vy=-Math.abs(powerup.vy);}
    }
  }

  private spawnPowerup(x:number,y:number):void {
    if(this.powerups.length>=this.powerupConfig.maxSimultaneous||this.powerupDropCooldown>0||Math.random()>this.powerupConfig.dropChance)return;
    const type=this.powerupRotation[this.nextPowerupIndex%this.powerupRotation.length];
    this.nextPowerupIndex++;
    if(type==='medikit'&&this.health>=100)return;
    if(type==='heart'&&this.lives>=this.maxLives)return;
    const angle=Math.PI*(.18+Math.random()*.64);
    const speed=this.powerupConfig.speedMin+Math.random()*(this.powerupConfig.speedMax-this.powerupConfig.speedMin);
    this.powerups.push({x,y,vx:Math.cos(angle)*speed*(Math.random()<.5?-1:1),vy:Math.sin(angle)*speed,type,size:17});
    this.powerupDropCooldown=this.powerupConfig.dropInterval;
  }

  private collectPowerup(powerup:Powerup):void {
    const boost:TimedBoost={remaining:this.boostDuration,duration:this.boostDuration};
    switch(powerup.type){
      case 'fireRate': this.fireRateBoost=boost;this.pickupNotice='RAPID FIRE';break;
      case 'multiShot': this.multiShotBoost=boost;this.pickupNotice='MULTI SHOT';break;
      case 'damage': this.damageBoost=boost;this.pickupNotice='POWER SHOT';break;
      case 'medikit': {
        const restored=Math.min(35,100-this.health);
        this.health+=restored;this.pickupNotice=`MEDIKIT +${restored} HP`;break;
      }
      case 'heart': this.lives=Math.min(this.maxLives,this.lives+1);this.pickupNotice='EXTRA LIFE';break;
    }
    this.pickupNoticeTimer=2.2;
  }

  private startDash():void {
    if(this.presentation||this.gameOver||this.skipSequence||this.dashCooldown>0||this.dashActive>0)return;
    this.dashActive=this.dashDuration;this.dashCooldown=this.dashCooldownTime;this.dashReady=false;
    this.invulnerable=Math.max(this.invulnerable,.28);
    this.player.vx=this.lastDirection.x*980;this.player.vy=this.lastDirection.y*980;
  }

  private updateDash(dt:number):void {
    if(this.dashActive>0){
      this.dashActive-=dt;
      this.player.x=Math.max(24,Math.min(1256,this.player.x+this.player.vx*dt));
      this.player.y=Math.max(this.playerTopBoundary,Math.min(686,this.player.y+this.player.vy*dt));
      if(Math.random()<.8)this.particles.push({x:this.player.x-this.player.vx*.018,y:this.player.y-this.player.vy*.018,vx:-this.player.vx*.1,vy:-this.player.vy*.1,life:.18,maxLife:.18,color:'#91ff65',size:3+Math.random()*4});
      if(this.dashActive<=0){this.player.vx=0;this.player.vy=0;}
    }
    if(this.dashCooldown>0){
      this.dashCooldown=Math.max(0,this.dashCooldown-dt);
      if(this.dashCooldown===0){this.dashReady=true;this.flash=.08;}
    }
  }

  private spawnWave():void {
    const ramp=Math.min(1,this.elapsed/42);
    if(this.wave===4){
      const def=ENEMY_REGISTRY['minibossE'];
      const boss:EnemyEntity={x:640,y:-120,vx:0,vy:48,age:0,hp:def.hp,maxHp:def.hp,def,open:false,transitioning:false,transitionTime:0,routeSide:1,shotTimer:1.2};
      this.enemies=[];
      this.bullets=[];
      this.waveEnemyQueue=[];
      this.diverQueueRemaining=0;
      this.waveEnemySpawnTimer=0;
      this.diverBatchesRemaining=0;this.diverScheduleTimer=0;
      this.enemies.push(boss);
      this.bossEnemy=boss;
      this.bossWaveActive=true;
      return;
    }
    if(this.wave===8){
      const def=ENEMY_REGISTRY['minibossEClone'];
      const boss:EnemyEntity={x:640,y:-120,vx:0,vy:48,age:0,hp:def.hp,maxHp:def.hp,def,open:false,transitioning:false,transitionTime:0,routeSide:1,shotTimer:1.2};
      this.enemies=[];
      this.bullets=[];
      this.waveEnemyQueue=[];
      this.diverQueueRemaining=0;
      this.waveEnemySpawnTimer=0;
      this.diverBatchesRemaining=0;this.diverScheduleTimer=0;
      this.enemies.push(boss);
      this.bossEnemy=boss;
      this.bossWaveActive=true;
      return;
    }
    if(this.wave===13){
      this.bossActive=true;
      this.bossDead=false;
      this.boss={x:640,y:130,hp:1950,maxHp:1950,phase:1,age:0,open:false};
      this.bossShotTimer=1.2;
      this.enemies=[];
      this.waveEnemyQueue=[];
      this.diverQueueRemaining=0;
      this.waveEnemySpawnTimer=0;
      this.diverBatchesRemaining=0;this.diverScheduleTimer=0;
      this.bullets=this.bullets.filter(bullet=>bullet.owner==='enemy');
      return;
    }
    const ids=ramp>.65?['crocotank','carrierBig','carrierBigGold','carrier','carrierGold','crablander','crablanderGold','crossbox','ring','ringGold','fireballs','fireballsGold','guardian','knightship']:
      ramp>.35?['carrierBig','carrier','carrierGold','crablander','ring','ringGold','crossbox','fireballs','guardian']:['carrier','crablander','ring','ringGold','guardian'];
    const count=Math.min(72,Math.round(6*Math.pow(1.17,this.wave)));
    if((this.wave+1)%2===0&&this.wave!==4&&this.wave!==8&&this.wave!==13){
      this.diverBatchesRemaining=Math.min(6,3+Math.floor(this.wave/4));
      this.diverScheduleTimer=1.2;
      this.diverQueueRemaining=0;
    }
    const effectiveDropChance=Math.min(.7,.25*Math.pow(1.1,this.wave));
    this.powerupConfig.dropChance=effectiveDropChance;
    this.powerupConfig.maxSimultaneous=Math.min(10,3+Math.floor(this.wave/5));
    this.powerupConfig.dropInterval=Math.max(1.8,6-Math.floor(this.wave/4)*.65);
    for(let i=0;i<count;i++){
      const id=ids[(i+this.wave)%ids.length];
      const def=ENEMY_REGISTRY[id];
      const x=160+i*(960/(count-1));
      const hp=def.variant==='gold'?def.hp:def.hp;
      const routeSide=(i%2===0?1:-1) as -1|1;
      const fastEntry=['crocotank','carrierBig','carrierBigGold','knightship','crossbox','crossboxOpen'].includes(def.id);
      const enemy:EnemyEntity={x,y:-70-i*12,vx:routeSide*def.speed*.35,vy:def.speed,age:0,hp,maxHp:hp,def,open:false,transitioning:false,transitionTime:0,routeSide,diveTargetX:Math.max(180,Math.min(1100,400+Math.random()*480)),diveTargetY:Math.max(420,Math.min(680,300+Math.random()*380)),shotTimer:def.shotInterval??1.2,formationIndex:i,fastEntry};
      this.waveEnemyQueue.push(enemy);
    }
  }

  private spawnQueuedWaveEnemies(dt:number):void {
    if(this.waveEnemyQueue.length===0)return;
    this.waveEnemySpawnTimer-=dt;
    if(this.waveEnemySpawnTimer>0)return;
    if(this.enemies.length>=72){this.waveEnemySpawnTimer=.2;return;}
    const enemy=this.waveEnemyQueue.shift();
    if(enemy)this.enemies.push(enemy);
    const speedMultiplier=1-Math.min(.55,this.elapsed/90);
    this.waveEnemySpawnTimer=.28*speedMultiplier;
  }

  private spawnDiverSchedule(dt:number):void {
    if(this.diverBatchesRemaining<=0)return;
    if(this.diverQueueRemaining>0)return;
    this.diverScheduleTimer-=dt;
    if(this.diverScheduleTimer>0)return;

    const availableSlots=72-this.enemies.length;
    if(availableSlots<this.diverBatchSize){this.diverScheduleTimer=.5;return;}
    this.diverQueueRemaining=this.diverBatchSize;
    this.diverBatchesRemaining--;
    this.diverScheduleTimer=5.2;
  }

  private spawnDiverBatches(dt:number):void {
    if(this.diverQueueRemaining<=0)return;
    this.diverSpawnTimer-=dt;
    if(this.diverSpawnTimer>0)return;
    const maxEnemies=72;
    const availableSlots=maxEnemies-this.enemies.length;
    if(availableSlots<this.diverBatchSize){this.diverSpawnTimer=.5;return;}
    const available=Math.min(this.diverQueueRemaining,this.diverBatchSize);

    for(let i=0;i<available;i++){
      const gold=this.diverBatchIndex%4===3;
      const def=ENEMY_REGISTRY[gold?'diverGold':'diver'];
      const x=80+(i*(1120/(available-1||1)))+(Math.random()*24-12);
      this.enemies.push({
        x,y:-60-Math.random()*80,vx:0,vy:def.speed,
        age:0,hp:def.hp,maxHp:def.hp,def,open:false,
        transitioning:false,transitionTime:0,routeSide:i%2===0?1:-1,
        diveTargetX:Math.max(24,Math.min(1256,this.player.x)),
        diveTargetY:Math.max(this.playerTopBoundary,Math.min(686,this.player.y)),
        shotTimer:99,formationIndex:i
      });
    }
    this.diverBatchIndex++;
    this.diverQueueRemaining-=available;
    this.diverSpawnTimer=this.diverSpawnInterval;
  }

  private updateEnemy(enemy:EnemyEntity,dt:number):void {
    enemy.age+=dt;
    const def=enemy.def;
    const pattern=def.movementPattern;
    const side=enemy.routeSide??1;
    if(enemy.fastEntry){
      enemy.y+=620*dt;
      enemy.x+=side*def.speed*.12*dt;
      if(enemy.y>=180){
        enemy.fastEntry=false;
        enemy.y=180;
      }
    }else if(pattern==='ringLine'){
      enemy.y+=enemy.vy*dt;
      enemy.x+=side*def.speed*.16*dt;
      if(enemy.y>220)enemy.x+=side*def.speed*.08*dt;
    }else if(pattern==='diverDive'){
      enemy.y+=enemy.vy*1.15*dt;
      const target=enemy.diveTargetX??640;
      const targetY=enemy.diveTargetY??enemy.y;
      enemy.x+=(target-enemy.x)*dt*.9;
      enemy.y+=(targetY-enemy.y)*dt*.22;
      enemy.x=Math.max(50,Math.min(1230,enemy.x));
    }else if(pattern==='carrierRoute'){
      enemy.y+=enemy.vy*.72*dt;
      enemy.x+=side*def.speed*.82*dt;
      if(enemy.age>2.2)enemy.x-=side*def.speed*.82*dt;
    }else if(pattern==='crabRoute'){
      const phase=Math.floor(enemy.age/1.05)%2;
      enemy.y+=enemy.vy*.78*dt;
      enemy.x+=((phase===0?side:-side)*def.speed*.9)*dt;
      enemy.x+=Math.sin(enemy.age*2.1)*18*dt;
    }else if(pattern==='crossboxRoute'){
      enemy.y+=enemy.vy*.68*dt;
      enemy.x+=Math.sin(enemy.age*1.7)*side*78*dt;
    }else if(pattern==='fireballLine'){
      enemy.y+=enemy.vy*.82*dt;
      enemy.x+=side*def.speed*.28*dt;
    }else if(pattern==='vertical'||def.behavior==='vertical'){
      enemy.y+=enemy.vy*(def.id==='carrierBig'||def.id==='carrierBigGold'?.52:1)*dt;
    }else if(pattern==='horizontal'||def.behavior==='horizontal'){
      const descentMultiplier=def.id==='crocotank'?.32:.75;
      enemy.y+=enemy.vy*descentMultiplier*dt;
      enemy.x+=Math.sin(enemy.age*1.35)*side*42*dt;
    }else if(pattern==='diagonal'||def.behavior==='diagonal'){
      enemy.y+=enemy.vy*dt;
      enemy.x+=enemy.vx*.55*dt;
    }else if(pattern==='formation'||def.behavior==='formation'){
      const descentMultiplier=def.id==='knightship'?.38:.7;
      enemy.y+=enemy.vy*descentMultiplier*dt;
      enemy.x+=Math.sin(enemy.age*2.4+(enemy.formationIndex??0)*.35)*70*dt;
    }else if(pattern==='entryExit'||def.behavior==='entryExit'){
      enemy.y+=enemy.vy*.9*dt;
      enemy.x+=side*Math.sin(enemy.age*2.5)*95*dt;
    }else if(pattern==='pursuit'||def.behavior==='pursuit'){
      enemy.y+=enemy.vy*.8*dt;
      enemy.x+=(this.player.x-enemy.x)*dt*.28;
    }

    if(def.boss){
      enemy.y=Math.max(110,Math.min(260,enemy.y));
      const scale=(def.renderScale??1)*COMBAT_BALANCE.enemyVisualScale;
      const halfWidth=def.visualSize.width*scale*.5;
      enemy.x=Math.max(halfWidth,Math.min(1280-halfWidth,enemy.x));
    }
    else{
      const scale=(def.renderScale??1)*COMBAT_BALANCE.enemyVisualScale;
      const halfWidth=def.visualSize.width*scale*.5;
      enemy.x=Math.max(halfWidth,Math.min(1280-halfWidth,enemy.x));
    }

    if(def.openSprite&&def.openThreshold&&enemy.hp/def.hp<def.openThreshold&&!enemy.open&&!enemy.transitioning){
      enemy.transitioning=true;enemy.transitionTime=.18;
    }
    if(enemy.transitioning){enemy.transitionTime-=dt;if(enemy.transitionTime<=0){enemy.open=true;enemy.transitioning=false;enemy.def={...enemy.def,sprite:def.openSprite??enemy.def.sprite};}}

    enemy.shotTimer=(enemy.shotTimer??def.shotInterval??1.2)-dt;
    if(enemy.shotTimer<=0&&enemy.y>20&&enemy.y<540&&def.shotPattern!=='none'){
      this.enemyShot(enemy);
      const bossPhase=def.boss?(enemy.hp/enemy.maxHp>.666?1:enemy.hp/enemy.maxHp>.333?2:3):1;
      const bossIntervalMultiplier=def.boss?(bossPhase===1?1:bossPhase===2?.78:.58):1;
      enemy.shotTimer=Math.max(.42,(def.shotInterval??1.2)*COMBAT_BALANCE.enemyShotIntervalMultiplier*bossIntervalMultiplier);
    }
  }

  private enemyShot(enemy:EnemyEntity):void {
    const def=enemy.def;
    const angle=Math.atan2(this.player.y-enemy.y,this.player.x-enemy.x);
    const bossPhase=def.boss ? (enemy.hp/enemy.maxHp>.666?1:enemy.hp/enemy.maxHp>.333?2:3) : 1;
    if(def.boss&&bossPhase>=2){
      const spiralCount=bossPhase===2?4:8;
      for(let i=0;i<spiralCount;i++){
        const spiral=enemy.age*1.8+i*Math.PI*2/spiralCount+(bossPhase===3?Math.random()*0.35:0);
        const speed=170+(bossPhase-1)*35;
        this.addEnemyBullet(enemy.x,enemy.y+20,Math.cos(spiral)*speed,Math.sin(spiral)*speed,i%2===0?'diamond':'dot');
      }
    }
    if(def.shotPattern==='aimed')this.addEnemyBullet(enemy.x,enemy.y+20,Math.cos(angle)*210,Math.sin(angle)*210,'dot');
    if(def.shotPattern==='double'){for(const offset of[-18,18])this.addEnemyBullet(enemy.x+offset,enemy.y+20,Math.cos(angle)*190,Math.sin(angle)*190,'dot');}
    if(def.shotPattern==='fan'){
      const fanCount=def.boss?(bossPhase===1?COMBAT_BALANCE.fanProjectileCount:bossPhase===2?6:9):COMBAT_BALANCE.fanProjectileCount;
      const middle=(fanCount-1)/2;
      for(let i=0;i<fanCount;i++){
        const chaos=def.boss?(bossPhase===2?Math.sin(enemy.age*3)*.08:bossPhase===3?(Math.random()-.5)*.18:0):0;
        const fan=angle+(i-middle)*COMBAT_BALANCE.fanStepRadians+chaos;
        const speed=def.boss?190*(1+(bossPhase-1)*.12):190;
        this.addEnemyBullet(enemy.x,enemy.y+20,Math.cos(fan)*speed,Math.sin(fan)*speed,'diamond');
      }
    }
    if(def.shotPattern==='radial'){
      const radialCount=def.boss?(bossPhase===1?COMBAT_BALANCE.radialProjectileCount:bossPhase===2?12:18):COMBAT_BALANCE.radialProjectileCount;
      for(let i=0;i<radialCount;i++){
        const radial=Math.PI*2*i/radialCount+enemy.age*.5;
        const speed=def.boss?155*(1+(bossPhase-1)*.12):155;
        this.addEnemyBullet(enemy.x,enemy.y+20,Math.cos(radial)*speed,Math.sin(radial)*speed,'dot');
      }
    }
  }

  private addEnemyBullet(x:number,y:number,vx:number,vy:number,shape:'dot'|'diamond'):void {
    if(this.bullets.filter(bullet=>bullet.owner==='enemy').length>=COMBAT_BALANCE.maxEnemyProjectiles)return;
    this.bullets.push({x,y,vx:vx*COMBAT_BALANCE.enemyProjectileSpeedMultiplier,vy:vy*COMBAT_BALANCE.enemyProjectileSpeedMultiplier,w:shape==='dot'?9:12,h:shape==='dot'?9:12,damage:12,owner:'enemy',shape,consumed:false});
  }

  private updateBoss(dt:number):void {
    this.boss.age+=dt;
    const ratio=this.boss.hp/this.boss.maxHp;
    const movementMultiplier=ratio>.66?1:ratio>.33?1.45:2;
    this.boss.x=640+Math.sin(this.boss.age*1.05*movementMultiplier)*390+Math.sin(this.boss.age*2.7)*55*(ratio<=.33?1:0);
    this.boss.y=180+Math.sin(this.boss.age*1.7*movementMultiplier)*25+Math.cos(this.boss.age*3.1)*12*(ratio<=.33?1:0);
    this.boss.x=Math.max(220,Math.min(1060,this.boss.x));
    this.boss.y=Math.max(155,Math.min(205,this.boss.y));
    const phase=ratio>.66?1:ratio>.33?2:3;
    if(phase!==this.boss.phase){this.boss.phase=phase;this.boss.open=phase>=2;this.flash=.22;this.shake=.35;}
    this.bossShotTimer-=dt;
    if(this.bossShotTimer<=0){
      if(this.boss.phase===1){
        const count=COMBAT_BALANCE.bossSpreadProjectiles;
        for(let i=0;i<count;i++){
          const wobble=Math.sin(this.boss.age*2)*.04;
          const angle=Math.atan2(this.player.y-this.boss.y,this.player.x-this.boss.x)+(i-(count-1)/2)*.18+wobble;
          this.addEnemyBullet(this.boss.x,this.boss.y+50,Math.cos(angle)*190,Math.sin(angle)*190,i%2===0?'diamond':'dot');
        }
      }
      if(this.boss.phase===2){
        for(let i=0;i<COMBAT_BALANCE.bossRadialProjectiles;i++){
          const angle=Math.PI*2*i/COMBAT_BALANCE.bossRadialProjectiles+this.boss.age*.7;
          this.addEnemyBullet(this.boss.x,this.boss.y+55,Math.cos(angle)*155,Math.sin(angle)*155,i%2===0?'dot':'diamond');
        }
        const aimed=Math.atan2(this.player.y-this.boss.y,this.player.x-this.boss.x);
        for(let i=-2;i<=2;i++){
          const angle=aimed+i*.11+Math.sin(this.boss.age*4)*.08;
          this.addEnemyBullet(this.boss.x,this.boss.y+55,Math.cos(angle)*220,Math.sin(angle)*220,'diamond');
        }
      }
      if(this.boss.phase===3){
        for(let i=0;i<COMBAT_BALANCE.bossFinalRadialProjectiles;i++){
          const angle=Math.PI*2*i/COMBAT_BALANCE.bossFinalRadialProjectiles-this.boss.age*1.4+(Math.random()-.5)*.12;
          this.addEnemyBullet(this.boss.x,this.boss.y+55,Math.cos(angle)*210*(.9+Math.random()*.25),Math.sin(angle)*210*(.9+Math.random()*.25),i%3===0?'dot':'diamond');
        }
        const aimed=Math.atan2(this.player.y-this.boss.y,this.player.x-this.boss.x);
        for(let i=-4;i<=4;i++){
          const angle=aimed+i*.075+(Math.random()-.5)*.14;
          this.addEnemyBullet(this.boss.x,this.boss.y+55,Math.cos(angle)*245,Math.sin(angle)*245,i%2===0?'diamond':'dot');
        }
      }
      this.bossShotTimer=this.boss.phase===3?COMBAT_BALANCE.bossShotIntervals.phase3:this.boss.phase===2?COMBAT_BALANCE.bossShotIntervals.phase2:COMBAT_BALANCE.bossShotIntervals.phase1;
    }
  }

  private checkCollisions():void {
    for(const bullet of this.bullets){
      if(bullet.owner==='player'){
        for(const enemy of this.enemies){
          const visualScale=(enemy.def.renderScale??1)*COMBAT_BALANCE.enemyVisualScale;
          const hitWidth=enemy.def.hitbox.width*visualScale;
          const hitHeight=enemy.def.hitbox.height*visualScale;
          if(!bullet.consumed&&enemy.hp>0&&this.hitRect(bullet,enemy.x,enemy.y,hitWidth,hitHeight)){
            enemy.hp-=bullet.damage;
            if((bullet.penetration??0)>0)bullet.penetration=(bullet.penetration??0)-1;
            else bullet.consumed=true;
          }
        }
        if(!bullet.consumed&&this.bossActive&&!this.bossDead&&this.hitRect(bullet,this.boss.x,this.boss.y,380,240)){bullet.consumed=true;this.boss.hp-=bullet.damage;if(this.boss.hp<=0)this.defeatBoss();}
      }else if(!bullet.consumed&&this.invulnerable<=0&&this.hitSmall(bullet,this.player.x,this.player.y,8)){
        bullet.consumed=true;this.takeDamage(bullet.damage);
      }
    }
    for(const enemy of this.enemies){
      if(enemy.hp<=0){
        this.score+=enemy.def.score+(enemy.def.variant==='gold'?enemy.def.bonus??0:0);
        this.enemiesDefeated++;
        this.explode(enemy.x,enemy.y,enemy.def.variant==='gold'?'#ff9d00':'#91ff65',18);
        if(enemy.def.boss&&enemy===this.bossEnemy){
          this.bossEnemy=undefined;
          this.bossWaveActive=false;
          this.wave++;
          this.waveSpawned=false;
          this.waveClearedDelay=1;
          this.spawnTimer=Math.max(2.15,4.2-this.elapsed*.035);
        }else{
          this.spawnPowerup(enemy.x,enemy.y);
        }
        enemy.hp=-1;
      }
      const scale=(enemy.def.renderScale??1)*COMBAT_BALANCE.enemyVisualScale;
      if(enemy.hp>0&&this.invulnerable<=0&&Math.abs(enemy.x-this.player.x)<(enemy.def.hitbox.width*scale+7)/2&&Math.abs(enemy.y-this.player.y)<(enemy.def.hitbox.height*scale+7)/2){
        if(enemy.def.boss){
          this.takeDamage(100);
        }else{
          enemy.hp=-1;
          this.takeDamage(28);
        }
      }
    }
    if(this.bossActive&&!this.bossDead&&this.invulnerable<=0&&this.hitRect(this.player,this.boss.x,this.boss.y,380,240)){
      this.takeDamage(100);
    }
    for(let i=this.powerups.length-1;i>=0;i--){
      const powerup=this.powerups[i];
      const colliding=Math.hypot(powerup.x-this.player.x,powerup.y-this.player.y)<powerup.size+13;
      const canUseHealth=powerup.type!=='medikit'||this.health<100;
      const canUseLife=powerup.type!=='heart'||this.lives<this.maxLives;
      if(colliding&&canUseHealth&&canUseLife){this.collectPowerup(powerup);this.powerups.splice(i,1);}
    }
  }

  private hitRect(a:{x:number;y:number;w:number;h:number},x:number,y:number,w:number,h:number):boolean {
    return Math.abs(a.x-x)<(a.w+w)/2&&Math.abs(a.y-y)<(a.h+h)/2;
  }
  private hitSmall(a:{x:number;y:number;w:number;h:number},x:number,y:number,r:number):boolean {
    return Math.abs(a.x-x)<(a.w+r*2)/2&&Math.abs(a.y-y)<(a.h+r*2)/2;
  }

  private takeDamage(amount:number):void {
    this.health-=amount;this.damageReceived+=amount;this.invulnerable=1.15;this.flash=.12;this.shake=.28;
    this.explode(this.player.x,this.player.y,'#ff9d00',12);
    if(this.health<=0){this.lives--;this.deaths++;this.health=100;if(this.lives<=0){this.gameOver=true;if(!this.loseSoundPlayed){this.loseSoundPlayed=true;this.audio.stopMusic();this.audio.playEffect('/sounds/lose-sound.mp3',0.75);}}}
  }

  private explode(x:number,y:number,color:string,count:number):void {
    for(let i=0;i<count;i++){const angle=Math.random()*Math.PI*2;const speed=50+Math.random()*240;this.particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:.25+Math.random()*.9,maxLife:1.15,color,size:2+Math.random()*7});}
  }

  private defeatBoss():void {
    if(this.bossDead)return;
    this.bossDead=true;
    this.audio.fadeOutMusic(1000);
    this.bossFreeze=1.2;this.shake=.9;this.flash=.5;this.explode(this.boss.x,this.boss.y,'#ff9d00',180);this.score+=5000;
  }

  private finish(skipped:boolean,won:boolean):void {
    if(this.finished)return;
    this.finished=true;
    const stats:LevelStats={time:this.elapsed,score:this.score,enemiesDefeated:this.enemiesDefeated,damageReceived:this.damageReceived,deaths:this.deaths,skipped,won};
    if(this.score>this.highScore){this.highScore=this.score;try{localStorage.setItem('rulox-high-score',String(this.highScore));}catch{}}
    this.audio.stopMusic();
    this.flow.setStats(stats);this.flow.setScene('results');
  }

  private draw():void {
    const ctx=this.ctx;if(!ctx)return;
    ctx.save();
    if(this.shake>0)ctx.translate((Math.random()-.5)*8*this.shake,(Math.random()-.5)*8*this.shake);
    const background=this.sprites.get('/assets/general/bg.jpeg');
    if(background){
      const scale=Math.max(1280/background.naturalWidth,720/background.naturalHeight);
      const width=background.naturalWidth*scale;
      const height=background.naturalHeight*scale;
      this.backgroundHeight=height;
      ctx.drawImage(background,0,this.backgroundScroll-height,width,height);
      ctx.drawImage(background,0,this.backgroundScroll,width,height);
      ctx.fillStyle='rgba(2,8,5,.08)';
      ctx.fillRect(0,0,1280,720);
    }else{
      ctx.fillStyle='#050806';ctx.fillRect(-10,-10,1300,740);
      for(const structure of this.structures){ctx.fillStyle='#102117';ctx.fillRect(structure.x,structure.y,structure.w,structure.h);ctx.fillStyle='#1f4a2a';ctx.fillRect(structure.x,structure.y,structure.w,3);}
      ctx.fillStyle='#91ff65';for(const star of this.stars){ctx.globalAlpha=.12+star.z*.12;ctx.fillRect(star.x,star.y,star.z,star.z*2.5);}ctx.globalAlpha=1;
    }

    if(this.loading){ctx.textAlign='center';ctx.fillStyle='#91ff65';ctx.font='24px monospace';ctx.fillText('LOADING SPRITES',640,340);ctx.fillRect(440,370,400*this.loadingProgress,12);ctx.restore();return;}
    if(this.loadingError){ctx.textAlign='center';ctx.fillStyle='#ff9d00';ctx.font='20px monospace';ctx.fillText(this.loadingError,640,360);ctx.restore();return;}
    if(this.fighterSelection){ctx.restore();return;}
    if(this.presentation){
      const logo=this.sprites.get('/assets/general/hp-logo.png');
      if(logo){
        const scale=Math.min(680/logo.naturalWidth,190/logo.naturalHeight);
        const width=logo.naturalWidth*scale;
        const height=logo.naturalHeight*scale;
        ctx.drawImage(logo,640-width/2,260-height/2,width,height);
      }
      ctx.textAlign='center';ctx.fillStyle='#ff9d00';ctx.font='24px monospace';ctx.fillText(`PLAYER: ${this.selectedFighter}`,640,380);ctx.fillText('OBJECTIVE: SURVIVE',640,415);ctx.restore();return;
    }

    for(const bullet of this.bullets)this.drawBullet(ctx,bullet);
    for(const powerup of this.powerups)this.drawPowerup(ctx,powerup);
    for(const enemy of this.enemies)this.drawEnemy(ctx,enemy);
    if(this.bossActive&&!this.bossDead)this.drawBoss(ctx);
    for(const particle of this.particles){ctx.globalAlpha=Math.min(1,particle.life/particle.maxLife*2);ctx.fillStyle=particle.color;ctx.fillRect(particle.x,particle.y,particle.size,particle.size);}ctx.globalAlpha=1;
    this.drawPlayer(ctx);this.drawHud(ctx);
    if(this.flash>0){ctx.fillStyle=`rgba(255,157,0,${Math.min(.5,this.flash*2)})`;ctx.fillRect(0,0,1280,720);}
    ctx.restore();
  }

  private drawPlayer(ctx:CanvasRenderingContext2D):void {
    if(this.invulnerable>0&&Math.floor(this.invulnerable*12)%2===0)return;
    const image=this.sprites.get(this.fighter?this.fighter.sprite:'');
    ctx.save();ctx.translate(this.player.x,this.player.y);
    const size=96*COMBAT_BALANCE.playerVisualScale;
    if(this.fighter&&!this.sprites.drawAnimatedGif(ctx,this.fighter.sprite,this.elapsed,-size/2,-size/2,size,size)&&image){
      ctx.drawImage(image,-size/2,-size/2,size,size);
    }
    else if(!this.fighter){
      ctx.fillStyle='#91ff65';ctx.beginPath();ctx.moveTo(0,-28);ctx.lineTo(16,20);ctx.lineTo(-16,20);ctx.closePath();ctx.fill();
    }
    else if(!image){
      ctx.fillStyle='#91ff65';ctx.beginPath();ctx.moveTo(0,-28);ctx.lineTo(16,20);ctx.lineTo(-16,20);ctx.closePath();ctx.fill();
    }
    ctx.fillStyle='#ff9d00';ctx.fillRect(-2,-2,4,4);ctx.restore();
  }

  private drawEnemy(ctx:CanvasRenderingContext2D,enemy:EnemyEntity):void {
    const image=this.sprites.get(enemy.def.sprite);
    ctx.save();ctx.translate(enemy.x,enemy.y);
    const scale=(enemy.def.renderScale??1)*COMBAT_BALANCE.enemyVisualScale;
    const width=enemy.def.visualSize.width*scale;
    const height=enemy.def.visualSize.height*scale;
    if(!this.sprites.drawAnimatedGif(ctx,enemy.def.sprite,this.elapsed,-width/2,-height/2,width,height)&&image){
      ctx.drawImage(image,-width/2,-height/2,width,height);
    }
    if(enemy.transitioning){ctx.globalAlpha=.35;ctx.fillStyle='#ff9d00';ctx.fillRect(-width/2,-height/2,width,height);}
    ctx.restore();
  }

  private drawBoss(ctx:CanvasRenderingContext2D):void {
    const path=this.boss.open?'/assets/bosses/Spr_boss_a_open.gif':'/assets/bosses/Spr_boss_a.gif';
    const image=this.sprites.get(path);
    ctx.save();ctx.translate(this.boss.x,this.boss.y);
    if(!this.sprites.drawAnimatedGif(ctx,path,this.elapsed,-220,-150,440,300)&&image){
      ctx.drawImage(image,-220,-150,440,300);
    }
    if(!image&&!this.sprites.animatedGifs.has(path)){ctx.fillStyle='#15351f';ctx.fillRect(-210,-116,420,232);}
    ctx.restore();
  }

  private drawBullet(ctx:CanvasRenderingContext2D,bullet:Bullet):void {
    if(bullet.owner==='player'){
      const image=this.sprites.get('/assets/general/py-pj.png');
      if(image){
        ctx.save();
        ctx.translate(bullet.x,bullet.y);
        ctx.drawImage(image,-Math.max(12,bullet.w)*0.5,-Math.max(24,bullet.h)*0.5,Math.max(12,bullet.w),Math.max(24,bullet.h));
        ctx.restore();
        return;
      }
      ctx.fillStyle='#91ff65';
    }else{
      const image=this.sprites.get('/assets/general/py-enemy.png');
      if(image){
        ctx.save();
        ctx.translate(bullet.x,bullet.y);
        ctx.rotate(Math.atan2(bullet.vy,bullet.vx)+Math.PI/2);
        ctx.drawImage(image,-10,-10,20,20);
        ctx.restore();
        return;
      }
      ctx.fillStyle='#ff9d00';
    }
    if(bullet.shape==='line')ctx.fillRect(bullet.x-bullet.w/2,bullet.y-bullet.h/2,bullet.w,bullet.h);
    else if(bullet.shape==='diamond'){ctx.save();ctx.translate(bullet.x,bullet.y);ctx.rotate(Math.PI/4);ctx.fillRect(-bullet.w/2,-bullet.h/2,bullet.w,bullet.h);ctx.restore();}
    else{ctx.beginPath();ctx.arc(bullet.x,bullet.y,bullet.w/2,0,Math.PI*2);ctx.fill();}
  }

  private drawPowerup(ctx:CanvasRenderingContext2D,powerup:Powerup):void {
    const style=POWERUP_STYLES[powerup.type];
    ctx.save();ctx.translate(powerup.x,powerup.y);
    ctx.shadowColor=style.color;ctx.shadowBlur=12;
    ctx.fillStyle='rgba(5,8,6,.94)';ctx.fillRect(-14,-14,28,28);
    ctx.strokeStyle=style.color;ctx.lineWidth=2;ctx.strokeRect(-13,-13,26,26);
    ctx.shadowBlur=0;ctx.fillStyle=style.color;ctx.font='bold 16px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(style.icon,0,1);
    ctx.restore();
  }

  private drawBoostIndicator(ctx:CanvasRenderingContext2D,label:string,boost:TimedBoost|null,x:number,color:string):void {
    if(!boost)return;
    const width=122;const progress=boost.remaining/boost.duration;
    ctx.textAlign='left';ctx.font='bold 11px monospace';ctx.fillStyle=color;
    ctx.fillText(`${label} ${Math.ceil(boost.remaining)}s`,x,86);
    ctx.fillStyle='rgba(220,235,215,.18)';ctx.fillRect(x,92,width,5);
    ctx.fillStyle=color;ctx.fillRect(x,92,width*Math.max(0,progress),5);
  }

  private drawHud(ctx:CanvasRenderingContext2D):void {
    ctx.fillStyle='rgba(5,8,6,.92)';ctx.fillRect(0,0,1280,68);
    ctx.font='bold 14px monospace';ctx.textAlign='left';ctx.fillStyle='#91ff65';
    ctx.fillText(`PLAYER ${this.selectedFighter}`,24,24);
    ctx.fillStyle='#dcebd7';ctx.fillText(`SCORE ${this.score.toString().padStart(7,'0')}`,24,48);
    ctx.fillStyle='#ff9d00';ctx.fillText(`HIGH ${this.highScore.toString().padStart(7,'0')}`,220,48);
    ctx.fillStyle='#91ff65';ctx.fillText(`LIVES ${'◆'.repeat(this.lives)}`,410,48);
    ctx.fillText(`HP ${this.health}`,590,48);
    ctx.fillText(`WAVE ${this.wave+1}`,690,48);
    ctx.fillText(`TIME ${Math.floor(this.elapsed).toString().padStart(3,'0')}`,790,48);
    const progress=this.dashReady?1:1-(this.dashCooldown/this.dashCooldownTime);
    ctx.fillStyle='rgba(5,8,6,.82)';
    ctx.fillRect(968,662,288,46);
    ctx.fillStyle='#17351f';ctx.fillRect(980,682,180,10);ctx.fillStyle=this.dashActive>0?'#ff9d00':'#91ff65';ctx.fillRect(980,682,180*Math.max(0,progress),10);
    ctx.fillStyle='#dcebd7';ctx.fillText(this.dashActive>0?'DASH ACTIVE':this.dashReady?'DASH READY':`DASH ${Math.ceil(this.dashCooldown)}s`,980,674);
    if(this.bossActive&&!this.bossDead){ctx.fillStyle='#17351f';ctx.fillRect(760,18,490,16);ctx.fillStyle='#ff9d00';ctx.fillRect(760,18,490*Math.max(0,this.boss.hp/this.boss.maxHp),16);ctx.fillStyle='#dcebd7';ctx.textAlign='right';ctx.fillText(`SPR_BOSS_A FASE ${this.boss.phase}`,1250,54);}
    if(this.bossEnemy&&this.bossEnemy.hp>0){ctx.fillStyle='#17351f';ctx.fillRect(760,18,490,16);ctx.fillStyle='#ff9d00';ctx.fillRect(760,18,490*Math.max(0,this.bossEnemy.hp/this.bossEnemy.maxHp),16);ctx.fillStyle='#dcebd7';ctx.textAlign='right';ctx.fillText(this.bossEnemy.def.name.toUpperCase(),1250,54);}
    this.drawBoostIndicator(ctx,'FIRE RATE',this.fireRateBoost,24,'#48dfff');
    this.drawBoostIndicator(ctx,'MULTI SHOT',this.multiShotBoost,164,'#fff04a');
    this.drawBoostIndicator(ctx,'DAMAGE',this.damageBoost,304,'#ff5148');
    if(this.pickupNoticeTimer>0){
      ctx.textAlign='center';ctx.font='bold 18px monospace';ctx.fillStyle='#050806';ctx.fillRect(492,112,296,34);
      ctx.strokeStyle='#91ff65';ctx.strokeRect(492,112,296,34);ctx.fillStyle='#91ff65';ctx.fillText(this.pickupNotice,640,135);
    }
    if(this.debug){ctx.fillStyle='rgba(0,0,0,.82)';ctx.fillRect(18,82,270,118);ctx.fillStyle='#91ff65';ctx.fillText(`FPS ${this.fps.toFixed(1)} AVG ${this.averageFps.toFixed(1)}`,30,104);ctx.fillText(`UPDATE ${this.updateMs.toFixed(2)}ms`,30,122);ctx.fillText(`RENDER ${this.renderMs.toFixed(2)}ms`,30,140);ctx.fillText(`ENTITIES ${this.enemies.length}`,30,158);ctx.fillText(`PROJECTILES ${this.bullets.length} PARTICLES ${this.particles.length}`,30,176);}
  }
}
