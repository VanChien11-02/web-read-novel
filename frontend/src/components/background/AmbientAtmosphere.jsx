import React, { memo } from 'react';

const AmbientAtmosphere = memo(function AmbientAtmosphere({ isDarkMode }) {
  return (
    <div
      className={`reading-room-wall ${isDarkMode ? 'reading-room-wall-night' : ''} fixed inset-0 pointer-events-none -z-10`}
      aria-hidden="true"
    />
  );
});

export default AmbientAtmosphere;
