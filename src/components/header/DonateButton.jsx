import React, { memo } from 'react';

export default memo(function DonateButton({ onOpenDonate }) {
  return (
    <button
      type="button"
      onClick={onOpenDonate}
      className="px-3 py-2 text-xs font-semibold tracking-wide text-[#5e4e40] hover:text-[#231b15] dark:text-[#b7c7de] dark:hover:text-white transition-colors"
    >
      Ủng hộ
    </button>
  );
});
