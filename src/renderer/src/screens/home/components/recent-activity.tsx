import { FC } from 'react';
import { EntryRow } from './entry-row';
import Entries from './__mocks__/entries.json';
import { Entry } from '@renderer/models/entry';
type RecentActivityProps = {
  className?: string;
};

const entries = Entries as Entry[];

export const RecentActivity: FC<RecentActivityProps> = ({ className }) => {
  return (
    <div className={`p-4 flex flex-col border border-neutral-800 bg-neutral-900 rounded gap-4 ${className}`}>
      <div>
        <h3 className="text-base text-neutral-400">Actividad Reciente</h3>
        <p className="text-sm text-neutral-600">Últimos movimientos registrados</p>
      </div>
      <div className="grid grid-cols-12 gap-4">
        {entries.map(entry => (
          <EntryRow entry={entry} key={entry.id} className={'col-span-12'} />
        ))}
      </div>
    </div>
  );
};
