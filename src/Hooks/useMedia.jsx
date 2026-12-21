import React from 'react';

const useMedia = (media) => {
  const [match, setMatch] = React.useState(
    () => window.matchMedia(media).matches,
  );

  React.useEffect(() => {
    const mediaQuery = window.matchMedia(media);

    function changeMatch({ matches }) {
      setMatch(matches);
    }

    mediaQuery.addEventListener('change', changeMatch);

    return () => {
      mediaQuery.removeEventListener('change', changeMatch);
    };
  }, [media]);

  return match;
};

export default useMedia;
