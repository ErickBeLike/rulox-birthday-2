import { ENEMY_REGISTRY, FIGHTERS } from './enemy-registry';

describe('combat balance registry', () => {
  it('balances Decker and Rybb without changing Decker', () => {
    expect(FIGHTERS.RYBB.damage).toBeCloseTo(1.35 * 4.5);
    expect(FIGHTERS.DECKER.shotInterval).toBeCloseTo(0.065 - 0.0003);
    expect(FIGHTERS.RYBB.shotInterval).toBeCloseTo(0.15 + 0.2);
    expect(FIGHTERS.DECKER.shotInterval).toBeLessThan(FIGHTERS.RYBB.shotInterval);
  });

  it('uses matching reduced visual scales for Ring and Diver variants', () => {
    const enemies = [
      ENEMY_REGISTRY['ring'],
      ENEMY_REGISTRY['ringGold'],
      ENEMY_REGISTRY['diver'],
      ENEMY_REGISTRY['diverGold']
    ];

    expect(enemies.every(enemy => enemy.renderScale === 0.42)).toBeTrue();

    for (const enemy of enemies) {
      expect(enemy.hitbox.width / enemy.visualSize.width).toBeCloseTo(
        enemy.hitbox.height / enemy.visualSize.height
      );
    }

    const smallestOtherEnemyWidth = Object.values(ENEMY_REGISTRY)
      .filter(enemy => !enemies.includes(enemy))
      .reduce(
        (smallest, enemy) => Math.min(smallest, enemy.visualSize.width * (enemy.renderScale ?? 1)),
        Number.POSITIVE_INFINITY
      );

    expect(enemies.every(enemy => enemy.visualSize.width * (enemy.renderScale ?? 1) < smallestOtherEnemyWidth)).toBeTrue();
  });

  it('defines Diver variants without firing', () => {
    expect(ENEMY_REGISTRY['diver'].shotPattern).toBe('none');
    expect(ENEMY_REGISTRY['diverGold'].shotPattern).toBe('none');
    expect(ENEMY_REGISTRY['diver'].speed).toBe(230);
    expect(ENEMY_REGISTRY['diverGold'].speed).toBe(230);
  });

  it('triples miniboss health', () => {
    expect(ENEMY_REGISTRY['minibossE'].hp).toBe(540);
    expect(ENEMY_REGISTRY['minibossEClone'].hp).toBe(540);
  });

  it('uses the requested RYBB damage and enemy sizes', () => {
    expect(FIGHTERS.RYBB.damage).toBeCloseTo(6.075);
    expect(ENEMY_REGISTRY['crossbox'].renderScale).toBe(0.70);
    const carrierBig=ENEMY_REGISTRY['carrierBig'];
    const knightship=ENEMY_REGISTRY['knightship'];
    expect(knightship.renderScale).toBeCloseTo(
      (carrierBig.renderScale ?? 1) * carrierBig.visualSize.width / knightship.visualSize.width
    );
  });
});
