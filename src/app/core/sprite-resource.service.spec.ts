import { SpriteResourceService } from './sprite-resource.service';

describe('SpriteResourceService', () => {
  it('advances GIF frames using their delay in milliseconds', () => {
    const service = new SpriteResourceService();
    const context = document.createElement('canvas').getContext('2d');
    const firstFrame = document.createElement('canvas');
    const secondFrame = document.createElement('canvas');
    expect(context).not.toBeNull();
    if (!context) return;

    const drawImageSpy = spyOn(context, 'drawImage');
    service.animatedGifs.set('/animated.gif', {
      width: 1,
      height: 1,
      frames: [
        { canvas: firstFrame, delay: 50 },
        { canvas: secondFrame, delay: 50 }
      ]
    });

    service.drawAnimatedGif(context, '/animated.gif', 0.06, 0, 0, 1, 1);

    expect(drawImageSpy.calls.mostRecent().args[0]).toBe(secondFrame);
  });
});
