'use client';

import {
  type ReactNode,
  type RefObject,
  useContext,
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
} from 'react';
import { Autocomplete } from 'react-aria-components/Autocomplete';
import { Input } from 'react-aria-components/Input';
import { Label } from 'react-aria-components/Label';
import { ListBox, ListBoxItem } from 'react-aria-components/ListBox';
import { SearchField } from 'react-aria-components/SearchField';
import { Select as AriaSelect, SelectStateContext } from 'react-aria-components/Select';
import { AriaProviders, DropButton, DropPopup } from '@/common/components/aria/drop';
import { MEDIA } from '@/common/constants/media';
import type { SearchableSelectProps, SelectProps } from '@/common/types/components';
import type { Option } from '@/common/types/helpers';

export const Select = ({ options, ...rest }: SelectProps) => (
  <SearchableSelect
    {...rest}
    valueText={options.find(({ value }) => value === rest.value)?.label ?? ''}
    searchLabel={null}
    emptyText=""
    findOptions={() => options}
  />
);

/** The library has no empty key, and "any" is one of ours. */
const toOptionKey = (value: string) => `=${value}`;
const fromOptionKey = (key: unknown) => String(key).slice(1);

/** On a touch screen the search box waits for a tap, or the keyboard would cover the list. */
const hasMouse = () => typeof document !== 'undefined' && matchMedia(MEDIA.MOUSE).matches;

export const SearchableSelect = ({
  label,
  value,
  valueText,
  valueArt,
  searchLabel,
  emptyText,
  findOptions,
  onChange,
}: SearchableSelectProps) => {
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState('');
  const list = (
    <OptionList
      listRef={listRef}
      label={label}
      options={findOptions(typed)}
      emptyText={emptyText}
    />
  );
  return (
    <AriaProviders>
      <AriaSelect
        className="min-w-0"
        value={toOptionKey(value)}
        onChange={(key) => {
          if (key !== null && key !== toOptionKey(value)) {
            onChange(fromOptionKey(key));
          }
        }}
      >
        <Label className="mb-1.5 block font-semibold">{label}</Label>
        <DropButton id={id} buttonRef={buttonRef} valueText={valueText} valueArt={valueArt} />
        <DropPopup buttonRef={buttonRef} title={label}>
          {searchLabel ? (
            <SearchableList
              label={`${searchLabel}: ${label}`}
              placeholder={searchLabel}
              typed={typed}
              onType={setTyped}
            >
              {list}
              <InitialOption
                optionKey={toOptionKey(value)}
                listRef={listRef}
                onClosed={() => setTyped('')}
              />
            </SearchableList>
          ) : (
            list
          )}
        </DropPopup>
      </AriaSelect>
    </AriaProviders>
  );
};

const SearchableList = ({
  label,
  placeholder,
  typed,
  onType,
  children,
}: {
  label: string;
  placeholder: string;
  typed: string;
  onType(typed: string): void;
  children: ReactNode;
}) => (
  <Autocomplete inputValue={typed} onInputChange={onType}>
    {/* oxlint-disable-next-line jsx-a11y/no-autofocus -- somebody just opened it to type here */}
    <SearchField aria-label={label} autoFocus={hasMouse()}>
      <Input placeholder={placeholder} className="drop-search" />
    </SearchField>
    {children}
  </Autocomplete>
);

const OptionList = ({
  listRef,
  label,
  options,
  emptyText,
}: {
  listRef: RefObject<HTMLDivElement | null>;
  label: string;
  options: Option[];
  emptyText: string;
}) => (
  <ListBox
    ref={listRef}
    aria-label={label}
    items={options.map((option) => ({ ...option, id: toOptionKey(option.value) }))}
    className="drop-list"
    renderEmptyState={() => <p className="px-3 py-3 text-mute">{emptyText}</p>}
  >
    {(option) => (
      <ListBoxItem id={option.id} textValue={option.label} className="drop-option">
        <span className="block">{option.label}</span>
        {option.note && (
          <span className="block text-[0.9375rem] leading-snug font-normal text-mute">
            {option.note}
          </span>
        )}
      </ListBoxItem>
    )}
  </ListBox>
);

/** Starts the list at an option: with a search box over it, the library would start at the top. `onClosed` comes when the list has left the screen, which takes a sheet a moment. */
const InitialOption = ({
  optionKey,
  listRef,
  onClosed,
}: {
  optionKey: string;
  listRef: RefObject<HTMLDivElement | null>;
  onClosed(): void;
}) => {
  const state = useContext(SelectStateContext);
  const goToOption = useEffectEvent(() => {
    state?.selectionManager.setFocusedKey(optionKey);
    const option = listRef.current?.querySelector<HTMLElement>(
      `[data-key="${CSS.escape(optionKey)}"]`,
    );
    // Not `scrollIntoView`, which would move the page as well
    if (option) {
      listRef.current?.scrollTo({ top: option.offsetTop - listRef.current.offsetTop });
    }
  });
  const handleClosed = useEffectEvent(onClosed);
  useEffect(() => {
    goToOption();
    return () => handleClosed();
  }, []);
  return null;
};
