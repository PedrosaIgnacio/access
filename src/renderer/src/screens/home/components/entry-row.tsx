import { Entry } from '@renderer/models/entry';
import { getTime } from '@renderer/utils/date';
import { UserCircle, Users } from 'lucide-react';
import { FC } from 'react';

type EntryRowProps = {
  className?: string;
  entry: Entry;
};

const getFullName = (first_name: string, last_name: string) => {
  return `${first_name} ${last_name}`;
};

export const EntryRow: FC<EntryRowProps> = ({ className, entry }) => {
  return (
    <div className={`rounded border border-neutral-800 p-4 flex items-center justify-between ${className}`}>
      <div className="flex gap-4 items-center">
        <Users size={40} className="bg-green-900/20 text-green-300 rounded-full p-2" />
        <div className="flex flex-col">
          <h4 className="text-white text-lg font-light">{getFullName(entry.first_name, entry.last_name)}</h4>
          <div className="flex gap-2">
            <p className="text-neutral-500 text-sm font-light">DNI: {entry.document_number}</p>
            <p className="text-neutral-500 text-sm font-light">Patente: {entry.plate_number}</p>
          </div>
        </div>
      </div>
      <div>
        <p className="text-neutral-400 text-sm">{getTime(new Date(entry.created_at), { seconds: false })}</p>
      </div>
    </div>
  );
};
