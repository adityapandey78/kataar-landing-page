import { gsap } from 'gsap';
import { MEDIA } from '@/common/constants/media';
import { interpolateCamera } from '@/modules/organizers/helpers/camera';
import {
  FRONT_ROW_RADIUS,
  seatPosition,
  STADIUM_BLOCKS,
  STADIUM_RADIUS,
} from '@/modules/organizers/helpers/stadium';
import type {
  BlockShape,
  Camera,
  CanvasView,
  Point,
  PreparedPicture,
  StadiumBlock,
} from '@/modules/organizers/types/helpers';

const CHAIR_SIZE = 0.88;
const CHAIRS_ACROSS_UP_CLOSE = 11;
/** Up close. On a wide screen the words stand over the first row, on a phone they have their own place. */
const CAMERA_Y = { WIDE: FRONT_ROW_RADIUS - 1.6, NARROW: FRONT_ROW_RADIUS + 2.4 };
/** The whole stadium is a little wider than the screen, so that it has no edge. */
const WHOLE_WIDTH = 1.08;
/** From here on a prepared picture moves, because 50,000 chairs take a cheap phone a quarter of a second. */
const PICTURE_FROM_DISTANCE = 0.8;
const PICTURE_MAX_WIDTH_PX = 3_072;
const PICTURE_WIDTH = 2.2;
const STANDS_STILL_SECONDS = 0.15;
const MAX_PIXEL_RATIO = 2;

/** Draws the stadium from any distance: 0 is a few chairs, 1 is all of it. The chairs of a block are made when it first comes into view. */
export class StadiumPainter {
  private readonly shapes = new Map<StadiumBlock, BlockShape>();
  private readonly context: CanvasRenderingContext2D;
  private picture: PreparedPicture | null = null;
  private distance = 1;
  private readonly sharpenSoon = gsap
    .delayedCall(STANDS_STILL_SECONDS, () => this.draw({ canUsePicture: false }))
    .pause();
  private readonly prepareNextBlock = () => this.addBlockToPicture();

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.context = canvas.getContext('2d')!;
  }

  drawFrom(distance: number): number {
    this.distance = distance;
    return this.draw({ canUsePicture: true });
  }

  stop(): void {
    this.sharpenSoon.pause();
    gsap.ticker.remove(this.prepareNextBlock);
  }

  private draw({ canUsePicture }: { canUsePicture: boolean }): number {
    const view = { width: this.canvas.clientWidth, height: this.canvas.clientHeight };
    const camera = cameraAt(this.distance, view);
    this.clearCanvas(view, camera);

    const isPictureReady = this.picture?.drawnBlocks === STADIUM_BLOCKS.length;
    const usesPicture = canUsePicture && isPictureReady && this.distance >= PICTURE_FROM_DISTANCE;
    if (usesPicture) {
      this.drawPicture(this.picture!);
      this.sharpenSoon.restart(true);
    } else {
      this.sharpenSoon.pause();
    }

    const halfWidth = view.width / 2 / camera.scale;
    const halfHeight = view.height / 2 / camera.scale;
    const isNear = ({ x, y }: Point, margin: number) =>
      Math.abs(x - camera.x) < halfWidth + margin && Math.abs(y - camera.y) < halfHeight + margin;
    let seatsInView = 0;
    for (const block of STADIUM_BLOCKS) {
      if (!isNear(block.centre, block.reach)) {
        continue;
      }
      if (!usesPicture) {
        this.drawBlock(this.context, block);
      }
      for (const seat of this.shapeOf(block).seats) {
        if (isNear(seat, 0)) {
          seatsInView++;
        }
      }
    }
    return seatsInView;
  }

  /** Measured in pixels before it, and in seats after it. */
  private clearCanvas(view: CanvasView, { x, y, scale }: Camera): void {
    const { canvas, context } = this;
    const pixelRatio = Math.min(devicePixelRatio, MAX_PIXEL_RATIO);
    const width = Math.round(view.width * pixelRatio);
    const height = Math.round(view.height * pixelRatio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      this.startPicture(width);
    }
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, width, height);
    context.setTransform(
      scale * pixelRatio,
      0,
      0,
      scale * pixelRatio,
      (view.width / 2 - x * scale) * pixelRatio,
      (view.height / 2 - y * scale) * pixelRatio,
    );
  }

  private drawBlock(context: CanvasRenderingContext2D, block: StadiumBlock): void {
    context.fillStyle = block.ink;
    context.fill(this.shapeOf(block).chairs);
  }

  private shapeOf(block: StadiumBlock): BlockShape {
    const shape = this.shapes.get(block) ?? createShape(block);
    this.shapes.set(block, shape);
    return shape;
  }

  private drawPicture({ canvas, scale }: PreparedPicture): void {
    const side = canvas.width / scale;
    this.context.drawImage(canvas, -side / 2, -side / 2, side, side);
  }

  private startPicture(canvasWidth: number): void {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(Math.min(PICTURE_MAX_WIDTH_PX, canvasWidth * PICTURE_WIDTH));
    canvas.height = canvas.width;
    const scale = canvas.width / 2 / STADIUM_RADIUS;
    canvas.getContext('2d')!.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
    this.picture = { canvas, scale, drawnBlocks: 0 };
    gsap.ticker.add(this.prepareNextBlock);
  }

  /** One with every frame, so that nobody notices. */
  private addBlockToPicture(): void {
    const picture = this.picture!;
    const block = STADIUM_BLOCKS[picture.drawnBlocks];
    if (!block) {
      gsap.ticker.remove(this.prepareNextBlock);
      return;
    }
    this.drawBlock(picture.canvas.getContext('2d')!, block);
    picture.drawnBlocks++;
  }
}

const cameraAt = (distance: number, view: CanvasView): Camera => {
  const upClose: Camera = {
    x: 0,
    y: matchMedia(MEDIA.DESKTOP).matches ? CAMERA_Y.WIDE : CAMERA_Y.NARROW,
    scale: view.width / CHAIRS_ACROSS_UP_CLOSE,
  };
  const whole: Camera = { x: 0, y: 0, scale: (view.width * WHOLE_WIDTH) / 2 / STADIUM_RADIUS };
  return interpolateCamera(upClose, whole, distance);
};

const createShape = (block: StadiumBlock): BlockShape => {
  const chairs = new Path2D();
  const seats: Point[] = [];
  for (const [row, { seatCount }] of block.rows.entries()) {
    for (let seat = 0; seat < seatCount; seat++) {
      const position = seatPosition(block, row, seat);
      addChair(chairs, position);
      seats.push({ x: position.x, y: position.y });
    }
  }
  return { chairs, seats };
};

const addChair = (chairs: Path2D, { x, y, rotation }: Point & { rotation: number }): void => {
  const cos = (Math.cos(rotation) * CHAIR_SIZE) / 2;
  const sin = (Math.sin(rotation) * CHAIR_SIZE) / 2;
  chairs.moveTo(x - cos + sin, y - sin - cos);
  chairs.lineTo(x + cos + sin, y + sin - cos);
  chairs.lineTo(x + cos - sin, y + sin + cos);
  chairs.lineTo(x - cos - sin, y - sin + cos);
  chairs.closePath();
};
