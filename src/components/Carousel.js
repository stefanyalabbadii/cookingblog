import React, { useState } from 'react';

const mealImages = [
  { src: '/mansaf.jpg', title: 'Mansaf' },
  { src: '/maqluba.jpg', title: 'Maqluba' },
  { src: '/potato.jpg', title: 'Potato Tray' },
  { src: '/kufta.jpg', title: 'Kufta' },
  { src: '/quinoasalad.jpg', title: 'Quinoa Salad' },
  { src: '/tabbouleh.jpg', title: 'Tabbouleh' },
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((currentIndex + 1) % mealImages.length);
  };

  const prevImage = () => {
    setCurrentIndex((currentIndex - 1 + mealImages.length) % mealImages.length);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-6">Meals</h2>
        <div className="relative">
          <div className="w-full max-w-[500px] aspect-square mx-auto">
            <img
              src={mealImages[currentIndex].src}
              alt={mealImages[currentIndex].title}
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="absolute inset-y-0 left-0 flex items-center">
            <button onClick={prevImage} className="bg-gray-800 text-white p-3 rounded-l">
              Prev
            </button>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center">
            <button onClick={nextImage} className="bg-gray-800 text-white p-3 rounded-r">
              Next
            </button>
          </div>
          <p className="text-center mt-4 text-2xl font-medium">
            {mealImages[currentIndex].title}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Carousel;
