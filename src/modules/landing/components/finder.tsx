'use client';

import { useState } from 'react';
import { ButtonLink } from '@/common/components/button';
import { Choice, Select } from '@/common/components/controls';
import { ANY, exploreLink, KINDS, placesFor } from '@/modules/landing/helpers/finder';

/** What and where, on a ticket. Its stub leads to exactly that list in Explore. */
export function Finder() {
  const [kind, setKind] = useState(ANY);
  const [city, setCity] = useState(ANY);
  return (
    <div className="finder">
      <Select label="What kind?" value={kind} options={KINDS} onChange={setKind} />
      <Choice label="Which city?" value={city} shown={city || 'Any city'} search="Type your city" nothing="We do not know a city of that name." find={placesFor} onChange={setCity} />
      <div className="finder-stub">
        <ButtonLink href={exploreLink(kind, city)} tone="rani">
          Find an event
        </ButtonLink>
      </div>
    </div>
  );
}
