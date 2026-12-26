import type { CSSProperties } from 'react';
import { PersonHolding } from '@/common/components/person-holding';
import { Poster } from '@/common/components/poster';
import type { Ground } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import { guestLook } from '@/common/helpers/guest-look';
import { formatFullPrice } from '@/common/helpers/price';
import type { QueuedShow } from '@/common/types/components';
import type { PersonLook } from '@/common/types/helpers';

const FILTERED_OUT_LOOK: PersonLook = { head: INK.OCHRE, body: INK.OCHRE };

export const ShowQueue = ({ shows, ground }: { shows: readonly QueuedShow[]; ground: Ground }) => (
  <ul className="shows">
    {shows.map((show, index) => (
      // They keep their order, and one of them may be renamed by the visitor
      // oxlint-disable-next-line react/no-array-index-key
      <QueueItem key={index} index={index} show={show} ground={ground} />
    ))}
  </ul>
);

const QueueItem = ({
  index,
  show,
  ground,
}: {
  index: number;
  show: QueuedShow;
  ground: Ground;
}) => {
  const { id, name, dayLabel, city, rupees, isForChildren, place, extra, className } = show;
  const isFilteredOut = show.isFilteredOut ?? false;
  const usualLook = show.look ?? guestLook(index, ground);
  return (
    <li
      data-filtered-out={isFilteredOut}
      aria-hidden={isFilteredOut}
      className={className}
      style={{ '--index': index, '--place': place } as CSSProperties}
    >
      <p className="sr-only">
        {name}, {dayLabel}, {city}, {formatFullPrice(rupees)}
        {isForChildren && ', for children'}.
      </p>
      <div aria-hidden className="poster-holder">
        <PersonHolding look={isFilteredOut ? FILTERED_OUT_LOOK : usualLook}>
          <Poster seed={id} name={name} />
          <p className="price-strip">
            <span>{city}</span>
            <PriceTag rupees={rupees} />
          </p>
        </PersonHolding>
        {extra}
      </div>
      <b aria-hidden className="show-date">
        {dayLabel}
      </b>
    </li>
  );
};

const PriceTag = ({ rupees }: { rupees: number }) => {
  const [wholeRupees, paise] = formatFullPrice(rupees).split('.');
  return (
    <b className="display">
      {wholeRupees}
      {paise && <sup>.{paise}</sup>}
    </b>
  );
};
