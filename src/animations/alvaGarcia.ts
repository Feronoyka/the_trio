import { gsap } from 'gsap';
import PixiPlugin from 'gsap/PixiPlugin';
import * as PIXI from 'pixi.js';
import { loadSvgAsset } from '../utils/loadSvgAsset';
import {
  bodySvg,
  firstPartHairSvg,
  headSvg,
  leftDotSvg,
  leftEyeSvg,
  leftHandSvg,
  recSvg,
  rightDotSvg,
  rightEyeSvg,
  rightHandSvg,
  secondPartHairSvg,
} from '../../public/assets/characters/alvaGarcia';
import { Container } from 'pixi.js';
import { RoughEase } from 'gsap/EasePack';

export const alvaGarcia = async () => {
  try {
    gsap.registerPlugin(PixiPlugin, RoughEase);

    PixiPlugin.registerPIXI(PIXI);

    let resolution = 1;

    const body = await loadSvgAsset(bodySvg);
    const head = await loadSvgAsset(headSvg);

    const rightEye = await loadSvgAsset(rightEyeSvg);
    const rightDot = await loadSvgAsset(rightDotSvg);
    const leftEye = await loadSvgAsset(leftEyeSvg);
    const leftDot = await loadSvgAsset(leftDotSvg);

    const firstPartHair = await loadSvgAsset(firstPartHairSvg);
    const secondPartHair = await loadSvgAsset(secondPartHairSvg);
    const rightHand = await loadSvgAsset(rightHandSvg, resolution);
    const leftHand = await loadSvgAsset(leftHandSvg, resolution);
    const rec = await loadSvgAsset(recSvg, resolution);

    const bodyCn = new Container();
    const headCn = new Container();

    const rightEyeCn = new Container();
    const rightDotCn = new Container();
    const leftEyeCn = new Container();
    const leftDotCn = new Container();

    const firstPartHairCn = new Container({ zIndex: 0.9 });
    const secondPartHairCn = new Container();
    const rightHandCn = new Container({ zIndex: 1 });
    const leftHandCn = new Container({ zIndex: 1 });
    const recCn = new Container();

    // const allAssetsLoaded =
    //   body &&
    //   head &&
    //   rightEye &&
    //   rightDot &&
    //   leftEye &&
    //   leftDot &&
    //   firstPartHair &&
    //   secondPartHair &&
    //   rightHand &&
    //   leftHand &&
    //   rec;

    body && body.anchor.set(0.5, 0.2);
    body && bodyCn.addChild(body);
    head && head.anchor.set(0.5, 1);
    head && headCn.addChild(head);

    rightEye && rightEye.anchor.set(0.5, 0.5);
    rightDot && rightDot.anchor.set(0.4, 0.5);
    rightEye && rightEyeCn.addChild(rightEye);
    rightDot && rightDotCn.addChild(rightDot);
    leftEye && leftEye.anchor.set(0.5, 0.5);
    leftEye && leftEyeCn.addChild(leftEye);
    leftDot && leftDot.anchor.set(0.7, 0.5);
    leftDot && leftDotCn.addChild(leftDot);

    firstPartHair && firstPartHair.anchor.set(0.5, 0.5);
    firstPartHair && firstPartHairCn.addChild(firstPartHair);
    secondPartHair && secondPartHair.anchor.set(0.5, 0.5);
    secondPartHair && secondPartHairCn.addChild(secondPartHair);

    rightHand && rightHand.anchor.set(0.5, 0.5);
    rightHand && rightHandCn.addChild(rightHand);
    leftHand && leftHand.anchor.set(0.5, 0.5);
    leftHand && leftHandCn.addChild(leftHand);
    rec && rec.anchor.set(0.5, 0.5);
    rec && recCn.addChild(rec);

    bodyCn.addChild(rightHandCn);
    bodyCn.addChild(leftHandCn);
    bodyCn.addChild(headCn);
    bodyCn.addChild(recCn);

    headCn.addChild(firstPartHairCn);
    headCn.addChild(secondPartHairCn);
    headCn.addChild(rightEyeCn);
    headCn.addChild(leftEyeCn);

    rightEyeCn.addChild(rightDotCn);
    leftEyeCn.addChild(leftDotCn);

    rightHandCn.position.set(-140, -80);
    rightHandCn.scale.set(0.8);

    leftHandCn.position.set(160, 20);
    leftHandCn.scale.set(0.8);

    bodyCn.position.set(150, 150);
    bodyCn.scale.set(0.8);

    headCn.position.set(0, 60);
    rightEyeCn.position.set(-55, -100);
    rightDotCn.position.set(5, 0);
    leftEyeCn.position.set(50, -115);
    leftDotCn.position.set(-5, 0);
    firstPartHairCn.position.set(0, -120);
    secondPartHairCn.position.set(-10, -170);
    recCn.position.set(15, -40);
    recCn.scale.set(0.8);

    const master = gsap.timeline();

    const arrayBody = [
      headCn,
      firstPartHairCn,
      secondPartHairCn,
      rightHandCn,
      leftHandCn,
    ];

    const appearanceTl = gsap
      .timeline()
      .from(arrayBody, {
        y: '+=30',
        duration: 2,
        ease: 'elastic.out(1,0.5)',
        stagger: {
          each: 0.05,
        },
      })
      .from(
        bodyCn,
        {
          y: '+=100',
          duration: 2,
          ease: 'elastic.out(1,0.5)',
        },
        '<',
      )
      .from(recCn, {
        alpha: 0,
        duration: 1,
        ease: 'rough({ template:none.out, strength: 1, points:20, taper:none, randomize:true, clamp:false })',
      });

    const hairArray = [firstPartHairCn, secondPartHairCn];

    const hairPhysicsTl = gsap.timeline().from(hairArray, {
      pixi: {
        scaleX: 0.9,
        scaleY: 1.1,
      },
      stagger: {
        each: 0.2,
      },
      ease: 'back.out',
      duration: 0.9,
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
      const targetX = gsap.utils.random(-3, 3);
      const targetY = gsap.utils.random(-3, 3);

      gsap.to([rightDotCn, leftDotCn], {
        duration: 0.1,
        x: targetX,
        y: targetY,
        onComplete: function () {
          const nextLookDelay = gsap.utils.random(1, 2);
          gsap.delayedCall(nextLookDelay, lookingAround);
        },
      });
    }

    const base = {
      body: { x: bodyCn.x, y: bodyCn.y - 100 },
      head: { x: headCn.x, y: headCn.y - 30 },
      firstHair: { x: firstPartHairCn.x, y: firstPartHairCn.y - 30 },
      secondHair: { x: secondPartHairCn.x, y: secondPartHairCn.y - 30 },
      rightHand: { x: rightHandCn.x, y: rightHandCn.y - 20 },
      leftHand: { x: leftHandCn.x, y: leftHandCn.y - 20 },
      rec: { x: recCn.x, y: recCn.y },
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

    const firstHairXTo = gsap.quickTo(firstPartHairCn, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const firstHairYTo = gsap.quickTo(firstPartHairCn, 'y', {
      duration: 0.5,
      ease: 'back.out(5)',
    });
    const secondHairXTo = gsap.quickTo(secondPartHairCn, 'x', {
      duration: 0.5,
      ease: 'back.out(5)',
    });
    const secondHairYTo = gsap.quickTo(secondPartHairCn, 'y', {
      duration: 0.5,
      ease: 'back.out(5)',
    });

    const firstHairSkewXTo = gsap.quickTo(firstPartHairCn.skew, 'x', {
      duration: 0.5,
      ease: 'back.out(5)',
    });
    const firstHairSkewYTo = gsap.quickTo(firstPartHairCn.skew, 'y', {
      duration: 0.5,
      ease: 'back.out(5)',
    });
    const secondHairSkewXTo = gsap.quickTo(secondPartHairCn.skew, 'x', {
      duration: 0.5,
      ease: 'back.out(5)',
    });
    const secondHairSkewYTo = gsap.quickTo(secondPartHairCn.skew, 'y', {
      duration: 0.5,
      ease: 'back.out(5)',
    });

    const rightHandXTo = gsap.quickTo(rightHandCn, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const rightHandYTo = gsap.quickTo(rightHandCn, 'y', {
      duration: 0.5,
      ease: 'power3.out',
    });

    const leftHandXTo = gsap.quickTo(leftHandCn, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const leftHandYTo = gsap.quickTo(leftHandCn, 'y', {
      duration: 0.5,
      ease: 'power3.out',
    });

    const recXTo = gsap.quickTo(recCn, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    });
    const recYTo = gsap.quickTo(recCn, 'y', {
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

      bodyXTo(base.body.x + normX * 10);
      bodyYTo(base.body.y + normY * 8);
      rotTo(normX * 0.06);
      skewXTo(-normX * 0.05);
      skewYTo(normY * 0.03);

      recXTo(base.rec.x + normX * 10);
      headYTo(base.rec.y + normY * 6);

      headXTo(base.head.x + normX * 10);
      headYTo(base.head.y + normY * 6);

      firstHairXTo(base.firstHair.x - normX * 10);
      firstHairYTo(base.firstHair.y - normY * 6);
      secondHairXTo(base.secondHair.x - normX * 10);
      secondHairYTo(base.secondHair.y - normY * 6);

      firstHairSkewXTo(normX * 0.05);
      firstHairSkewYTo(normY * 0.03);
      secondHairSkewXTo(normX * 0.05);
      secondHairSkewYTo(normY * 0.03);

      rightHandXTo(base.rightHand.x - normX * 10);
      rightHandYTo(base.rightHand.y - normY * 7);
      leftHandXTo(base.leftHand.x - normX * 10);
      leftHandYTo(base.leftHand.y - normY * 7);
    }

    function resetDepth() {
      if (!isIntroDone) return;

      bodyXTo(base.body.x);
      bodyYTo(base.body.y);
      rotTo(0);
      skewXTo(0);
      skewYTo(0);

      recXTo(base.rec.x);
      recYTo(base.rec.y);

      headXTo(base.head.x);
      headYTo(base.head.y);

      firstHairXTo(base.firstHair.x);
      firstHairYTo(base.firstHair.y);
      secondHairXTo(base.secondHair.x);
      secondHairYTo(base.secondHair.y);

      firstHairSkewXTo(0);
      firstHairSkewYTo(0);
      secondHairSkewXTo(0);
      secondHairSkewYTo(0);

      rightHandXTo(base.rightHand.x);
      rightHandYTo(base.rightHand.y);
      leftHandXTo(base.leftHand.x);
      leftHandYTo(base.leftHand.y);
    }

    blink();
    lookingAround();

    master.add(appearanceTl, 1.1).add(hairPhysicsTl, '<');

    return { bodyCn, depth, resetDepth };
  } catch (error) {
    console.log('Smth went wrong with Alva Garcia character');
  }
};
