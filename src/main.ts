import { PixiPlugin } from 'gsap/PixiPlugin';
import { akiraNakamaru } from './animations/akiraNakamaru';
import { alvaGarcia } from './animations/alvaGarcia';
import { elenaVinogradov } from './animations/elenaVinogradov';
import { Application } from 'pixi.js';
import * as PIXI from 'pixi.js';
import { gsap } from 'gsap';

(async () => {
  try {
    gsap.registerPlugin(PixiPlugin);

    PixiPlugin.registerPIXI(PIXI);

    const firstCharacterCard = document.getElementById(
      'first-character-card',
    ) as HTMLDivElement;

    const secondCharacterCard = document.getElementById(
      'second-character-card',
    ) as HTMLDivElement;

    const thirdCharacterCard = document.getElementById(
      'third-character-card',
    ) as HTMLDivElement;

    const app1 = new Application();
    await app1.init({ background: '#000000', width: 300, height: 300 });
    firstCharacterCard.appendChild(app1.canvas);

    app1.stage.eventMode = 'static';
    app1.stage.hitArea = app1.screen;

    const characterElena = await elenaVinogradov();

    if (characterElena) {
      app1.stage.addChild(characterElena.bodyCn);
      app1.stage.on('pointermove', (e) => {
        characterElena.lookAt(e.global);
        characterElena.depth(e.global, app1.screen.width, app1.screen.height);
      });

      app1.stage.on('pointerleave', () => {
        characterElena.resetLook();
        characterElena.resetDepth();
      });
    }

    // ----------------------------------------------------------------

    const app2 = new Application();
    await app2.init({ background: '#9e9e9e', width: 300, height: 300 });
    secondCharacterCard.appendChild(app2.canvas);

    app2.stage.eventMode = 'static';
    app2.stage.hitArea = app2.screen;

    const characterAkira = await akiraNakamaru();

    if (characterAkira) {
      app2.stage.addChild(characterAkira.bodyCn);
      app2.stage.on('pointermove', (e) => {
        characterAkira.depth(e.global, app2.screen.width, app2.screen.height);
      });

      app2.stage.on('pointerleave', () => {
        characterAkira.resetDepth();
      });
    }

    // ----------------------------------------------------------------

    const app3 = new Application();
    await app3.init({ background: '#edafb8', width: 300, height: 300 });
    thirdCharacterCard.appendChild(app3.canvas);

    app3.stage.eventMode = 'static';
    app3.stage.hitArea = app3.screen;

    const characterGarcia = await alvaGarcia();

    if (characterGarcia) {
      app3.stage.addChild(characterGarcia.bodyCn);
      app3.stage.on('pointermove', (e) => {
        characterGarcia.depth(e.global, app3.screen.width, app3.screen.height);
      });

      app3.stage.on('pointerleave', () => {
        characterGarcia.resetDepth();
      });
    }
  } finally {
    const characterOverflowBg = document.querySelectorAll(
      '.character-overflow-bg',
    );

    gsap.to(characterOverflowBg, {
      y: -310,
      stagger: 0.2,
      delay: 0.2,
    });
  }
})();
