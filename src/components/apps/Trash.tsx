import { Trash2, RotateCcw, AlertTriangle } from 'lucide-react';

interface TrashProps {
  windowId: string;
}

export default function Trash({}: TrashProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center">
      <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-4">
        <Trash2 className="w-12 h-12 text-gray-500" />
      </div>
      <h2 className="text-lg font-semibold mb-2">Trash is Empty</h2>
      <p className="text-sm text-gray-500 max-w-sm mb-6">
        Items you delete from ALFA OS will appear here. You can restore them or permanently delete them.
      </p>
      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm text-gray-400" disabled>
          <RotateCcw className="w-4 h-4" /> Restore All
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors text-sm text-red-400" disabled>
          <AlertTriangle className="w-4 h-4" /> Empty Trash
        </button>
      </div>
    </div>
  );
}
