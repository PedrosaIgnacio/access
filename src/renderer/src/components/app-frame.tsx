import { Minus, Square, X } from 'lucide-react';

export const AppFrame = () => {
  const handleMinimize = () => {
    window.api.minimizeWindow();
  };

  const handleClose = () => {
    window.api.closeWindow();
  };

  const handleMaximize = () => {
    window.api.maximizeWindow();
  };

  return (
    <div className="h-8 w-full flex bg-neutral-90 bg-neutral-950 border-b border-neutral-800 justify-end [-webkit-app-region:drag]">
      <div className="flex [-webkit-app-region:no-drag]">
        <button
          className="text-white hover:bg-neutral-800 bg-neutral-950 items-center justify-center flex h-full w-8"
          onClick={handleMinimize}
        >
          <Minus size={18} />
        </button>
        <button
          className="text-white hover:bg-neutral-800 bg-neutral-950 items-center justify-center flex h-full w-10"
          onClick={handleMaximize}
        >
          <Square size={14} />
        </button>
        <button
          className="text-white hover:bg-neutral-800 bg-neutral-950 items-center justify-center flex h-full w-10"
          onClick={handleClose}
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};
