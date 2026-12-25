import { gsap } from 'gsap';
import { between, type Camera } from '@/common/helpers/camera';
import { type PlacedSection, seatPosition } from '@/common/helpers/seat-geometry';
import { stadium } from '@/modules/landing/helpers/stadium';

const INKS: Record<string, string> = { Lower: '#f8f3ea', Club: '#ffb84d', Upper: '#f8b617' };
const SEAT = 0.88;
/** The ground is a little wider than the screen, so that it has no edge. */
const WIDER = 1.08;
/** Across a few chairs of the front row. */
const CHAIRS_ACROSS = 11;
const FRONT_ROW = 72;
/** Where the camera begins: on a wide screen the words stand over the first row, on a phone they have their own place. */
const BEGINS = { wide: FRONT_ROW - 1.6, narrow: FRONT_ROW + 2.4 };
/** From here on a prepared picture goes by, because 50,000 chairs take a cheap phone a quarter of a second. */
const FAR = 0.8;
const PICTURE = { widest: 3_072, ofTheView: 2.2 };
/** Then the real chairs are drawn again. */
const STANDS_STILL_SECONDS = 0.15;
const { sections, seatCount } = stadium();
export const SEATS_OF_THE_GROUND = seatCount;

const RADIUS = Math.max(...sections.map(({ box }) => box.bottom));

interface Block {
  chairs: Path2D;
  /** x and y of every seat. */
  places: number[];
}

function blockOf({ placement, rows }: PlacedSection): Block {
  const chairs = new Path2D();
  const places: number[] = [];
  rows.forEach((row, r) => {
    for (let seat = 0; seat < row.seats; seat++) {
      const { x, y, rotation } = seatPosition(placement, rows, r, seat);
      const [cos, sin] = [(Math.cos(rotation) * SEAT) / 2, (Math.sin(rotation) * SEAT) / 2];
      chairs.moveTo(x - cos + sin, y - sin - cos);
      chairs.lineTo(x + cos + sin, y + sin - cos);
      chairs.lineTo(x + cos - sin, y + sin + cos);
      chairs.lineTo(x - cos - sin, y - sin + cos);
      chairs.closePath();
      places.push(x, y);
    }
  });
  return { chairs, places };
}

/** Draws the ground from any distance. It makes the chairs of a block when the block first comes into view, and a picture of all of it in between. */
export class Ground {
  private readonly blocks = new Map<string, Block>();
  private readonly paint: CanvasRenderingContext2D;
  private picture: { canvas: HTMLCanvasElement; scale: number; drawn: number } | null = null;
  private far = 1;
  private readonly sharpen = gsap.delayedCall(STANDS_STILL_SECONDS, () => this.draw(true)).pause();
  private readonly prepare = () => this.addToPicture();

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.paint = canvas.getContext('2d')!;
  }

  /** Says how many seats are in view. */
  show(far: number): number {
    this.far = far;
    return this.draw(false);
  }

  stop() {
    this.sharpen.pause();
    gsap.ticker.remove(this.prepare);
  }

  private draw(sharp: boolean): number {
    const { canvas, paint, far, picture } = this;
    const pixels = Math.min(devicePixelRatio, 2);
    const view = { width: canvas.clientWidth, height: canvas.clientHeight };
    const [width, height] = [Math.round(view.width * pixels), Math.round(view.height * pixels)];
    if (canvas.width !== width || canvas.height !== height) {
      [canvas.width, canvas.height] = [width, height];
      this.startPicture(width);
    }
    const begins = matchMedia('(width >= 64rem)').matches ? BEGINS.wide : BEGINS.narrow;
    const front: Camera = { x: 0, y: begins, scale: view.width / CHAIRS_ACROSS };
    const whole: Camera = { x: 0, y: 0, scale: (view.width * WIDER) / 2 / RADIUS };
    const { x, y, scale } = between(front, whole, far);
    paint.setTransform(1, 0, 0, 1, 0, 0);
    paint.clearRect(0, 0, width, height);
    paint.setTransform(scale * pixels, 0, 0, scale * pixels, (view.width / 2 - x * scale) * pixels, (view.height / 2 - y * scale) * pixels);

    const quick = !sharp && far >= FAR && picture?.drawn === sections.length;
    if (quick) {
      const side = picture.canvas.width / picture.scale;
      paint.drawImage(picture.canvas, -side / 2, -side / 2, side, side);
      this.sharpen.restart(true);
    } else {
      this.sharpen.pause();
    }
    const [halfWidth, halfHeight] = [view.width / 2 / scale, view.height / 2 / scale];
    let count = 0;
    for (const section of sections) {
      const { box } = section;
      if (box.right < x - halfWidth || box.left > x + halfWidth || box.bottom < y - halfHeight || box.top > y + halfHeight) continue;
      const { places } = quick ? this.blockOf(section) : this.drawBlock(paint, section);
      for (let i = 0; i < places.length; i += 2) if (Math.abs(places[i]! - x) < halfWidth && Math.abs(places[i + 1]! - y) < halfHeight) count++;
    }
    return count;
  }

  private drawBlock(paint: CanvasRenderingContext2D, section: PlacedSection): Block {
    const block = this.blockOf(section);
    paint.fillStyle = INKS[section.id.split('-')[0]!]!;
    paint.fill(block.chairs);
    return block;
  }

  private blockOf(section: PlacedSection): Block {
    const block = this.blocks.get(section.id) ?? blockOf(section);
    this.blocks.set(section.id, block);
    return block;
  }

  private startPicture(viewWidth: number) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(Math.min(PICTURE.widest, viewWidth * PICTURE.ofTheView));
    canvas.height = canvas.width;
    const scale = canvas.width / 2 / RADIUS;
    canvas.getContext('2d')!.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
    this.picture = { canvas, scale, drawn: 0 };
    gsap.ticker.add(this.prepare);
  }

  /** One block with every frame, so that nobody notices. */
  private addToPicture() {
    const picture = this.picture!;
    const section = sections[picture.drawn];
    if (!section) return gsap.ticker.remove(this.prepare);
    this.drawBlock(picture.canvas.getContext('2d')!, section);
    picture.drawn++;
  }
}
