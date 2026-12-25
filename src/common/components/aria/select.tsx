'use client';
import { type ReactNode, type RefObject, useContext, useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import { Autocomplete } from 'react-aria-components/Autocomplete';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { Input } from 'react-aria-components/Input';
import { Label } from 'react-aria-components/Label';
import { ListBox, ListBoxItem } from 'react-aria-components/ListBox';
import { SearchField } from 'react-aria-components/SearchField';
import { Select as AriaSelect, SelectStateContext } from 'react-aria-components/Select';
import { DropButton, DropPopup } from '@/common/components/aria/drop';
import type { Option } from '@/common/types/option';

interface SelectProps {
  label: string;
  value: string;
  options: Option[];
  onChange(value: string): void;
}

/** One of a short list. */
export const Select = ({ options, ...rest }: SelectProps) => (
  <Choice {...rest} shown={options.find(({ value }) => value === rest.value)?.label ?? ''} search={null} nothing="" find={() => options} />
);

interface ChoiceProps {
  label: string;
  value: string;
  /** What is chosen, in words. */
  shown: string;
  /** What the box above the list asks for. Null: no box, and typing jumps through the list. */
  search: string | null;
  nothing: string;
  find(typed: string): Option[];
  onChange(value: string): void;
}

/** The library has no empty key, and "any" is one of ours. */
const keyOf = (value: string) => `=${value}`;
const valueOf = (key: unknown) => String(key).slice(1);
/** On a touch screen the box waits for a tap, or the keyboard would cover the list. */
const hasMouse = () => typeof document !== 'undefined' && matchMedia('(pointer: fine)').matches;

/** The list behind every select. */
export function Choice({ label, value, shown, search, nothing, find, onChange }: ChoiceProps) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const listed = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState('');
  const options = find(typed).map((option) => ({ ...option, id: keyOf(option.value) }));
  const list = (
    <ListBox ref={listed} aria-label={label} items={options} className="drop-list" renderEmptyState={() => <p className="px-3 py-3 text-mute">{nothing}</p>}>
      {({ id: key, label: name, note }) => (
        <ListBoxItem id={key} textValue={name} className="drop-option">
          <span className="block">{name}</span>
          {note && <span className="block text-[0.9375rem] leading-snug font-normal text-mute">{note}</span>}
        </ListBoxItem>
      )}
    </ListBox>
  );
  return (
    // Our language, whatever the device speaks
    <I18nProvider locale="en-IN">
      <AriaSelect className="min-w-0" value={keyOf(value)} onChange={(key) => key !== null && key !== keyOf(value) && onChange(valueOf(key))}>
        <Label className="mb-1.5 block font-semibold">{label}</Label>
        <DropButton id={id} button={button} shown={shown} />
        <DropPopup button={button} title={label}>
          {search ? (
            <Searched label={`${search}: ${label}`} asks={search} typed={typed} onType={setTyped}>
              {list}
              <StartAt at={keyOf(value)} list={listed} onGone={() => setTyped('')} />
            </Searched>
          ) : (
            list
          )}
        </DropPopup>
      </AriaSelect>
    </I18nProvider>
  );
}

/** A list with a box over it, which has the keyboard while the arrows go through the list. */
const Searched = ({ label, asks, typed, onType, children }: { label: string; asks: string; typed: string; onType(typed: string): void; children: ReactNode }) => (
  <Autocomplete inputValue={typed} onInputChange={onType}>
    {/* oxlint-disable-next-line jsx-a11y/no-autofocus -- somebody just opened it to type here */}
    <SearchField aria-label={label} autoFocus={hasMouse()}>
      <Input placeholder={asks} className="drop-search" />
    </SearchField>
    {children}
  </Autocomplete>
);

/** With a box over it, the library starts a list at the top. `onGone` comes when the list has left the screen, which takes a sheet a moment. */
function StartAt({ at, list, onGone }: { at: string; list: RefObject<HTMLDivElement | null>; onGone(): void }) {
  const state = useContext(SelectStateContext);
  const start = useEffectEvent(() => {
    state?.selectionManager.setFocusedKey(at);
    const option = list.current?.querySelector<HTMLElement>(`[data-key="${CSS.escape(at)}"]`);
    // Not `scrollIntoView`, which would move the page as well
    if (option) list.current?.scrollTo({ top: option.offsetTop - list.current.offsetTop });
  });
  const end = useEffectEvent(onGone);
  useEffect(() => {
    start();
    return () => end();
  }, []);
  return null;
}
