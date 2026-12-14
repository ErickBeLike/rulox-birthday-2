import { ENEMY_REGISTRY, FIGHTERS } from './enemy-registry';

describe('combat balance registry', () => {
  it('gives Decker and Rybb equal per-projectile damage while keeping Decker faster', () => {
    expect(FIGHTERS.DECKER.damage).toBe(FIGHTERS.RYBB.damage);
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
});
