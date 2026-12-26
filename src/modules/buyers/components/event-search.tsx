'use client';

import { useState } from 'react';
import { ButtonLink } from '@/common/components/button';
import { SearchableSelect, Select } from '@/common/components/controls';
import { GROUND } from '@/common/constants/ground';
import { BUTTON_TONE } from '@/common/constants/looks';
import { CityWord, HollowWord, KindWord } from '@/modules/buyers/components/big-word';
import {
  ANY,
  EVENT_KIND_OPTIONS,
  findCityOptions,
  isEventKind,
  searchLink,
} from '@/modules/buyers/helpers/event-search';
import '@/modules/buyers/components/event-search.css';

const ANY_KIND_NAME = 'Any kind';
const ANY_CITY_NAME = 'Any city';

export const EventSearch = () => {
  const [kind, setKind] = useState(ANY);
  const [city, setCity] = useState(ANY);
  return (
    <section aria-labelledby="search-title" className={GROUND.VIOLET}>
      <div className="event-search-text">
        <h2 id="search-title" className="headline">
          Or something else?
        </h2>
        <p className="lead">
          Press a big word, or pick a kind and a city here. You see the full price, the address and
          the age limit before you pay.
        </p>
      </div>
      <div className="event-search">
        <div className="event-search-field">
          <Select
            label="What kind?"
            value={kind}
            valueArt={
              isEventKind(kind) ? <KindWord kind={kind} /> : <HollowWord text={ANY_KIND_NAME} />
            }
            options={EVENT_KIND_OPTIONS}
            onChange={setKind}
          />
        </div>
        <span aria-hidden className="event-search-in">
          in
        </span>
        <div className="event-search-field">
          <SearchableSelect
            label="Which city?"
            value={city}
            valueText={city || ANY_CITY_NAME}
            valueArt={city ? <CityWord city={city} /> : <HollowWord text={ANY_CITY_NAME} />}
            searchLabel="Type your city"
            emptyText="We do not know a city of that name."
            findOptions={findCityOptions}
            onChange={setCity}
          />
        </div>
        <div className="event-search-stub">
          <ButtonLink href={searchLink(kind, city)} tone={BUTTON_TONE.PRIMARY}>
            Find an event
          </ButtonLink>
        </div>
      </div>
    </section>
  );
};
