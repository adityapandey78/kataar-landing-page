'use client';

import { useSyncExternalStore } from 'react';
import { SoundOff, SoundOn } from '@/common/components/icons';
import { Switch } from '@/common/components/switch';
import { setSound, soundIsOn, subscribeToSound } from '@/common/helpers/sound';

export const SoundSwitch = () => {
  const isOn = useSyncExternalStore(subscribeToSound, soundIsOn, () => false);
  return (
    <div className="flex items-center gap-3 text-ink">
      {isOn ? <SoundOn /> : <SoundOff />}
      <Switch isOn={isOn} onChange={setSound}>
        Sounds
      </Switch>
    </div>
  );
};
