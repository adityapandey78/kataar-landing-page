'use client';

import { GROUND } from '@/common/constants/ground';
import { EVERYTHING_PART } from '@/common/constants/routes';
import { useSmoothScroll } from '@/common/hooks/use-smooth-scroll';
import { BoxOffice } from '@/modules/everything/components/box-office';
import { CounterScene } from '@/modules/everything/components/counter-scene';
import { CrowdSection, TitledCrowdSection } from '@/modules/everything/components/crowd-section';
import { EarlyBird } from '@/modules/everything/components/early-bird';
import { OnePrice } from '@/modules/everything/components/one-price';
import { SixNights } from '@/modules/everything/components/six-nights';
import { SoldOut } from '@/modules/everything/components/sold-out';
import { StillMissing } from '@/modules/everything/components/still-missing';
import { Trek } from '@/modules/everything/components/trek';
import { TwoHalves } from '@/modules/everything/components/two-halves';
import {
  BOX_OFFICE_BOARDS,
  EVENT_PAGE_BOARDS,
  FINDING_BOARDS,
  MANY_NIGHTS_BOARDS,
  NUMBERS_BOARDS,
  PRICE_BOARDS,
  SEAT_BOARDS,
  SELLING_BOARDS,
  TEAM_BOARDS,
} from '@/modules/everything/constants/boards';
import { CROWD_SHAPE, ROPE_SIDE } from '@/modules/everything/constants/crowd';
import '@/modules/everything/everything.css';

const { LEFT, RIGHT } = ROPE_SIDE;

export const EverythingPage = () => {
  useSmoothScroll();
  return (
    <main className="page">
      <TwoHalves />
      <GoingSections />
      <CounterScene />
      <SellingSections />
      <StillMissing />
    </main>
  );
};

const GoingSections = () => (
  <>
    <CrowdSection
      id={EVERYTHING_PART.GOING}
      ground={GROUND.YELLOW}
      ropeSide={LEFT}
      firstGuest={5}
      boards={PRICE_BOARDS}
    >
      <OnePrice />
    </CrowdSection>
    <CrowdSection ground={GROUND.BLUE} ropeSide={RIGHT} firstGuest={11} boards={SEAT_BOARDS}>
      <SoldOut />
    </CrowdSection>
    <CrowdSection
      ground={GROUND.PAPER}
      ropeSide={LEFT}
      hasVisitor={false}
      firstGuest={14}
      boards={EVENT_PAGE_BOARDS}
    >
      <Trek />
    </CrowdSection>
    <TitledCrowdSection
      title="Finding something to do"
      ground={GROUND.PINK}
      ropeSide={RIGHT}
      shape={CROWD_SHAPE.BIG_BOARDS}
      firstGuest={19}
      boards={FINDING_BOARDS}
    />
  </>
);

const SellingSections = () => (
  <>
    <CrowdSection ground={GROUND.YELLOW} ropeSide={LEFT} firstGuest={24} boards={SELLING_BOARDS}>
      <EarlyBird />
    </CrowdSection>
    <CrowdSection ground={GROUND.BLUE} ropeSide={RIGHT} firstGuest={28} boards={MANY_NIGHTS_BOARDS}>
      <SixNights />
    </CrowdSection>
    <CrowdSection
      ground={GROUND.BLACK}
      ropeSide={LEFT}
      shape={CROWD_SHAPE.ONE_BOARD}
      hasVisitor={false}
      firstGuest={33}
      boards={BOX_OFFICE_BOARDS}
    >
      <BoxOffice />
    </CrowdSection>
    <TitledCrowdSection
      title="Where you stand"
      ground={GROUND.PAPER}
      ropeSide={RIGHT}
      shape={CROWD_SHAPE.PODIUMS}
      firstGuest={37}
      boards={NUMBERS_BOARDS}
    />
    <TitledCrowdSection
      title="Your team, your tools"
      ground={GROUND.VIOLET}
      ropeSide={LEFT}
      shape={CROWD_SHAPE.BANNERS}
      firstGuest={42}
      boards={TEAM_BOARDS}
    />
  </>
);
