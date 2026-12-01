import React from 'react';
import Slide from './Slide';

const App = () => {
  const slides = [
    {
      id: 1,
      title: 'Slide 1',
      description: 'This is the first slide',
    },
    {
      id: 2,
      title: 'Slide 2',
      description: 'This is the second slide',
    },
    {
      id: 3,
      title: 'Slide 3',
      description: 'This is the third slide',
    },
  ];

  return (
    <>
      <Slide slides={slides} />
    </>
  )
};

export default App;
