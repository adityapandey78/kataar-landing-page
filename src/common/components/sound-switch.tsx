'use client';
import { useSyncExternalStore } from 'react';
import { SoundOff, SoundOn } from '@/common/components/icons';
import { Switch } from '@/common/components/switch';
import { onSoundChange, setSound, soundIsOn } from '@/common/helpers/sound';

/** It answers with a sound, so nothing else has to say that they are on. */
export function SoundSwitch() {
  const on = useSyncExternalStore(onSoundChange, soundIsOn, () => false);
  return (
    <div className="flex items-center gap-3 text-ink">
      {on ? <SoundOn /> : <SoundOff />}
      <Switch on={on} onChange={setSound}>
        Sounds
      </Switch>
    </div>
  );
}
