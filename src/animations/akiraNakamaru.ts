import { GlowFilter } from 'pixi-filters';
import { gsap } from 'gsap';
import PixiPlugin from 'gsap/PixiPlugin';
import * as PIXI from 'pixi.js';
import { loadSvgAsset } from '../utils/loadSvgAsset';
import {
  hairSvg,
  headSvg,
  bodySvg,
  clothSvg,
  glassesSvg,
  rightArmSvg,
  rightDotEyeSvg,
  rightEyeSvg,
  leftDotEyeSvg,
  leftEyeSvg,
} from '../../public/assets/characters/akiraNakamaru';
import { Container } from 'pixi.js';

export const akiraNakamaru = async () => {
  try {
    gsap.registerPlugin(PixiPlugin);

    PixiPlugin.registerPIXI(PIXI);

    const aura = new GlowFilter({
      distance: 15, // Radius of the glow (cannot be changed later)
      outerStrength: 4, // Intensity of the outer glow
      innerStrength: 10, // Intensity of the inner glow
      color: 0xffffff, // Hex color of the glow
      quality: 0.2, // 0.1 to 1 (higher = smoother, lower = faster)
    });

    // Assets
    const body = await loadSvgAsset(bodySvg);
    const hair = await loadSvgAsset(hairSvg);
    const head = await loadSvgAsset(headSvg);
    const glasses = await loadSvgAsset(glassesSvg);
    const cloth = await loadSvgAsset(clothSvg);
    const rightArm = await loadSvgAsset(rightArmSvg);
    const rightEye = await loadSvgAsset(rightEyeSvg);
    const leftEye = await loadSvgAsset(leftEyeSvg);
    const rightDotEye = await loadSvgAsset(rightDotEyeSvg);
    const leftDotEye = await loadSvgAsset(leftDotEyeSvg);

    // containers
    const bodyCn = new Container();
    const hairCn = new Container({ zIndex: -1 });
    const headCn = new Container();
    const glassesCn = new Container();
    const clothCn = new Container();
    const rightArmCn = new Container();
    const rightEyeCn = new Container();
    const leftEyeCn = new Container();
    const rightDotEyeCn = new Container();
    const leftDotEyeCn = new Container();

    body && body.anchor.set(0.7, 0);
    body && bodyCn.addChild(body);
    hair && hair.anchor.set(0.5, 0.5);
    hair && hairCn.addChild(hair);
    head && head.anchor.set(0.5, 1);
    head && headCn.addChild(head);
    glasses && glasses.anchor.set(0.5, 0.5);
    glasses && glassesCn.addChild(glasses);
    cloth && cloth.anchor.set(0.5, 0.5);
    cloth && clothCn.addChild(cloth);
    rightArm && rightArm.anchor.set(0.1, 1);
    rightArm && rightArmCn.addChild(rightArm);
    rightEye && rightEye.anchor.set(0.5, 0.5);
    rightEye && rightEyeCn.addChild(rightEye);
    leftEye && leftEye.anchor.set(0.5, 0.5);
    leftEye && leftEyeCn.addChild(leftEye);
    rightDotEye && rightDotEye.anchor.set(0.5, 0.5);
    rightDotEye && (rightDotEye.filters = [aura]);
    rightDotEye && rightDotEyeCn.addChild(rightDotEye);
    leftDotEye && leftDotEye.anchor.set(0.5, 0.5);
    leftDotEye && (leftDotEye.filters = [aura]);
    leftDotEye && leftDotEyeCn.addChild(leftDotEye);

    bodyCn.addChild(headCn);
    bodyCn.addChild(clothCn);
    bodyCn.addChild(rightArmCn);

    headCn.addChild(hairCn);
    headCn.addChild(glassesCn);
    headCn.addChild(rightEyeCn);
    headCn.addChild(leftEyeCn);

    rightEyeCn.addChild(rightDotEyeCn);
    leftEyeCn.addChild(leftDotEyeCn);

    bodyCn.position.set(200, 170);
    clothCn.position.set(-25, 90);
    rightArmCn.position.set(-135, 143);

    headCn.position.set(-10, 35);
    hairCn.position.set(-55, -97);
    glassesCn.position.set(-12, -104);
    rightEyeCn.position.set(-37, -60);
    rightDotEyeCn.position.set(5, 7);
    leftEyeCn.position.set(10, -60);
    leftDotEyeCn.position.set(-3, 0);

    const master = gsap.timeline();

    const bodyArray = [headCn, hairCn, glassesCn, clothCn, rightArmCn];

    const appearanceTl = gsap
      .timeline()
      .from(bodyCn, {
        rotation: -0.2,
        x: '-=80',
        y: '+=20',
        duration: 2,
        ease: 'elastic.out(1,0.5)',
      })
      .from(
        bodyArray,
        {
          x: '-=5',
          y: '+=5',
          stagger: {
            each: 0.1,
          },
          ease: 'elastic.out(1,0.5)',
          duration: 2,
        },
        '<',
      );

    const hairPhysicsTl = gsap.timeline().from(hairCn, {
      pixi: {
        scaleY: 1.1,
      },
      duration: 1,
      ease: 'back.out',
    });

    function blink() {
      gsap.to([rightEyeCn, leftEyeCn], {
        pixi: {
          scaleY: 0.1,
        },
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        onComplete: function () {
          const nextDelay = gsap.utils.random(1, 10);
          gsap.delayedCall(nextDelay, blink);
        },
      });
    }

    function lookingAround() {
      const targetX = gsap.utils.random(-5, 5);
      const targetY = gsap.utils.random(-5, 5);

      gsap.to([rightDotEyeCn, leftDotEyeCn], {
        duration: 0.1,
        x: targetX,
        y: targetY,
        onComplete: function () {
          const nextLookDelay = gsap.utils.random(1, 4);
          gsap.delayedCall(nextLookDelay, lookingAround);
        },
      });
    }

    const base = {
      body: { x: bodyCn.x + 80, y: bodyCn.y - 20 },
      head: { x: headCn.x, y: headCn.y },
      hair: { x: hairCn.x + 10, y: hairCn.y },
      arm: { x: rightArmCn.x, y: rightArmCn.y },
    };

    const skewXTo = gsap.quickTo(bodyCn.skew, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const skewYTo = gsap.quickTo(bodyCn.skew, 'y', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const rotTo = gsap.quickTo(bodyCn, 'rotation', {
      duration: 0.5,
      ease: 'power3.out',
    });

    const bodyXTo = gsap.quickTo(bodyCn, 'x', {
      duration: 0.5,
      ease: 'back.out(5)',
    });
    const bodyYTo = gsap.quickTo(bodyCn, 'y', {
      duration: 0.5,
      ease: 'back.out(5)',
    });

    const headXTo = gsap.quickTo(headCn, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const headYTo = gsap.quickTo(headCn, 'y', {
      duration: 0.5,
      ease: 'power3.out',
    });

    const hairXTo = gsap.quickTo(hairCn, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const hairYTo = gsap.quickTo(hairCn, 'y', {
      duration: 0.5,
      ease: 'power3.out',
    });

    const hairSkewXTo = gsap.quickTo(hairCn.skew, 'x', {
      duration: 0.5,
      ease: 'back.out(5)',
    });
    const hairSkewYTo = gsap.quickTo(hairCn.skew, 'y', {
      duration: 0.5,
      ease: 'back.out(5)',
    });

    const armXTo = gsap.quickTo(rightArmCn, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const armYTo = gsap.quickTo(rightArmCn, 'y', {
      duration: 0.5,
      ease: 'power3.out',
    });

    let isIntroDone = false;
    master.eventCallback('onComplete', () => {
      isIntroDone = true;
    });

    function depth(
      globalPos: { x: number; y: number },
      stageWidth: number,
      stageHeight: number,
    ) {
      // Prevent cursor movement from breaking the entrance animation
      if (!isIntroDone) return;

      const normX = globalPos.x / stageWidth - 0.5;
      const normY = globalPos.y / stageHeight - 0.5;

      // Subtle whole-body shift & perspective tilt
      bodyXTo(base.body.x + normX * 10);
      bodyYTo(base.body.y + normY * 8);
      rotTo(normX * 0.06);
      skewXTo(-normX * 0.05);
      skewYTo(normY * 0.03);

      // Foreground parts (head) move WITH cursor; background parts (hair/arm) move OPPOSITE
      // This creates a real 360-degree head/body turn illusion

      headXTo(base.head.x + normX * 10);
      headYTo(base.head.y + normY * 6);

      hairXTo(base.hair.x - normX * 10);
      hairYTo(base.hair.y - normY * 6);

      hairSkewXTo(normX * 0.05);
      hairSkewYTo(normY * 0.03);

      armXTo(base.arm.x - normX * 8);
      armYTo(base.arm.y - normY * 5);
    }

    function resetDepth() {
      if (!isIntroDone) return;

      bodyXTo(base.body.x);
      bodyYTo(base.body.y);
      rotTo(0);
      skewXTo(0);
      skewYTo(0);

      headXTo(base.head.x);
      headYTo(base.head.y);

      hairXTo(base.hair.x);
      hairYTo(base.hair.y);

      hairSkewXTo(0);
      hairSkewYTo(0);

      armXTo(base.arm.x);
      armYTo(base.arm.y);
    }

    blink();
    lookingAround();

    master.add(appearanceTl, 0.3).add(hairPhysicsTl, '<0.1');

    return { bodyCn, depth, resetDepth };
  } catch (error) {
    console.log('Smth went wrong with Akira Nakamaru character');
  }
};
