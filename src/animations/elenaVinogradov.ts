import { gsap } from 'gsap';
import PixiPlugin from 'gsap/PixiPlugin';
import * as PIXI from 'pixi.js';
import { Container } from 'pixi.js';
import {
  hairSvg,
  headSvg,
  bodySvg,
  rightArmSvg,
  rightEyeSvg,
  leftEyeSvg,
  dotEyeSvg,
} from '../../public/assets/characters/elenaVinogradov/index.ts';
import { loadSvgAsset } from '../utils/loadSvgAsset';
import { GlowFilter } from 'pixi-filters';

export const elenaVinogradov = async () => {
  try {
    const aura = new GlowFilter({
      distance: 15, // Radius of the glow (cannot be changed later)
      outerStrength: 10, // Intensity of the outer glow
      innerStrength: 10, // Intensity of the inner glow
      color: 0x4cc9f0, // Hex color of the glow
      quality: 0.2, // 0.1 to 1 (higher = smoother, lower = faster)
    });
    gsap.registerPlugin(PixiPlugin);

    PixiPlugin.registerPIXI(PIXI);

    const hair = await loadSvgAsset(hairSvg);
    const head = await loadSvgAsset(headSvg);
    const body = await loadSvgAsset(bodySvg);
    const rightArm = await loadSvgAsset(rightArmSvg);
    const rightEye = await loadSvgAsset(rightEyeSvg);
    const leftEye = await loadSvgAsset(leftEyeSvg);
    const rightDotEye = await loadSvgAsset(dotEyeSvg);
    const leftDotEye = await loadSvgAsset(dotEyeSvg);

    const bodyCn = new Container();
    const hairCn = new Container();
    const headCn = new Container();
    const rightArmCn = new Container();
    const rightEyeCn = new Container();
    const leftEyeCn = new Container();
    const rightDotEyeCn = new Container();
    const leftDotEyeCn = new Container();

    body && bodyCn.addChild(body);
    head && headCn.addChild(head);
    rightArm && rightArmCn.addChild(rightArm);
    rightEye && rightEye.anchor.set(0.5, 0.5);
    rightEye && rightEyeCn.addChild(rightEye);
    leftEye && leftEye.anchor.set(0.5, 0.5);
    leftEye && leftEyeCn.addChild(leftEye);
    rightDotEye && rightDotEye.anchor.set(0.5, 0.5);
    rightDotEye && rightDotEye.scale.set(0.5);
    rightDotEye && (rightDotEye.filters = [aura]);
    rightDotEye && rightDotEyeCn.addChild(rightDotEye);
    leftDotEye && leftDotEye.anchor.set(0.5, 0.5);
    leftDotEye && leftDotEye.scale.set(0.5);
    leftDotEye && (leftDotEye.filters = [aura]);
    leftDotEye && leftDotEyeCn.addChild(leftDotEye);
    hair && hair.anchor.set(0.5, 0);
    hair && hairCn.addChild(hair);

    bodyCn.addChild(headCn);
    bodyCn.addChild(rightArmCn);
    headCn.addChild(rightEyeCn);
    headCn.addChild(leftEyeCn);
    headCn.addChild(hairCn);
    rightEyeCn.addChild(rightDotEyeCn);
    leftEyeCn.addChild(leftDotEyeCn);

    bodyCn.position.set(45, 215);
    headCn.position.set(40, -110);
    hairCn.position.set(57, -95);
    leftEyeCn.position.set(110, 65);
    rightEyeCn.position.set(35, 65);
    rightArmCn.position.set(-40, 10);
    rightDotEyeCn.position.set(10, 0);
    leftDotEyeCn.position.set(-7, 0);

    const master = gsap.timeline();

    const bodyArray = [hairCn, headCn, rightArmCn];

    const appearanceTl = gsap
      .timeline()
      .from(bodyArray, {
        x: '-=10',
        y: '+=10',
        duration: 2.5,
        stagger: {
          each: 0.1,
        },
        ease: 'elastic.out(1,0.5)',
      })
      .from(
        bodyCn,
        {
          x: '-=100',
          y: '+=100',
          duration: 2.5,
          ease: 'elastic.out(1,0.5)',
        },
        '<',
      );

    const hairPhysicsTl = gsap.timeline().from(hairCn, {
      pixi: {
        scaleY: 1.05,
        scaleX: 0.95,
      },
      duration: 1.1,
      ease: 'back.out(2)',
    });

    const dotEyesAppearingTl = gsap
      .timeline()
      .from([rightDotEyeCn, leftDotEyeCn], {
        pixi: {
          scale: 0,
        },
        duration: 1,
      });

    // Helper to compute clamped target for a single eye
    const getEyeTarget = (
      eyeCn: Container,
      eyeSprite: PIXI.Sprite | undefined,
      pupilSprite: PIXI.Sprite | undefined,
      globalPointer: PIXI.PointData,
    ) => {
      if (!eyeSprite || !pupilSprite) return { x: 0, y: 0 };

      const maxOffsetX = Math.max(
        0,
        (eyeSprite.width - pupilSprite.width - 10) / 2,
      );
      const maxOffsetY = Math.max(
        0,
        (eyeSprite.height - pupilSprite.height - 10) / 2,
      );

      const localPointer = eyeCn.toLocal(globalPointer);
      const normX = maxOffsetX > 0 ? localPointer.x / maxOffsetX : 0;
      const normY = maxOffsetY > 0 ? localPointer.y / maxOffsetY : 0;
      const dist = Math.hypot(normX, normY);

      if (dist > 1) {
        return {
          x: (normX / dist) * maxOffsetX,
          y: (normY / dist) * maxOffsetY,
        };
      }
      return { x: localPointer.x, y: localPointer.y };
    };

    // Public methods to call from pointermove & pointerleave
    const lookAt = (globalPointer: PIXI.PointData) => {
      const rightTarget = getEyeTarget(
        rightEyeCn,
        rightEye,
        rightDotEye,
        globalPointer,
      );
      const leftTarget = getEyeTarget(
        leftEyeCn,
        leftEye,
        leftDotEye,
        globalPointer,
      );

      gsap.to(rightDotEyeCn, {
        x: rightTarget.x,
        y: rightTarget.y,
        duration: 0.35,
        ease: 'back.out(1.7)',
        overwrite: 'auto',
      });

      gsap.to(leftDotEyeCn, {
        x: leftTarget.x,
        y: leftTarget.y,
        duration: 0.35,
        ease: 'back.out(1.7)',
        overwrite: 'auto',
      });
    };

    const resetLook = () => {
      gsap.to(rightDotEyeCn, {
        x: 10,
        y: 0,
        duration: 0.1,
        overwrite: 'auto',
      });
      gsap.to(leftDotEyeCn, {
        x: -7,
        y: 0,
        duration: 0.1,
        overwrite: 'auto',
      });
    };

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

    // 1. Save resting positions for bodyCn AND inner parts for real 3D parallax
    const base = {
      body: { x: bodyCn.x + 100, y: bodyCn.y - 100 },
      head: { x: headCn.x + 10, y: headCn.y - 10 },
      hair: { x: hairCn.x + 10, y: hairCn.y - 10 },
      arm: { x: rightArmCn.x + 10, y: rightArmCn.y - 5 },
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
      ease: 'power3.out',
    });
    const bodyYTo = gsap.quickTo(bodyCn, 'y', {
      duration: 0.5,
      ease: 'power3.out',
    });

    // 3. Add parallax quickTo for head, hair, and arm so they rotate in 3D space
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
      headXTo(base.head.x + normX * 12);
      headYTo(base.head.y + normY * 8);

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

    master
      .add(appearanceTl, 0.8)
      .add(hairPhysicsTl, '<0.2')
      .add(dotEyesAppearingTl);

    return {
      bodyCn,
      lookAt,
      resetLook,
      depth,
      resetDepth,
    };
  } catch (error) {
    console.log('Smth went wrong with Elena Vinogradow character', error);
  }
};

// appearance

// tweening/cycle movement
