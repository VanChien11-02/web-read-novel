import React, { memo } from 'react';

export default memo(function DonateButton({ onOpenDonate }) {
  return (
    <button
      type="button"
      onClick={onOpenDonate}
      className="min-h-11 lg:min-h-0 px-3 py-2 rounded-full border border-[#d6c9b3] dark:border-white/10 lg:border-transparent lg:dark:border-transparent text-xs font-semibold tracking-wide text-[#5e4e40] hover:text-[#231b15] dark:text-[#b7c7de] dark:hover:text-white transition-colors"
    >
      Ủng hộ
    </button>
  );
});
