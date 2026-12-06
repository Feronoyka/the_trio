import { Assets, Sprite } from 'pixi.js';

export const loadSvgAsset = async (svgAsset: any, resolution = 2) => {
  try {
    const [svgTex] = await Promise.all([
      Assets.load({ src: svgAsset, data: { resolution: resolution } }),
    ]);

    const svgSprite = new Sprite(svgTex);

    return svgSprite;
  } catch (error) {
    console.log('Failed to load svg assets of character', error);
  }
};
