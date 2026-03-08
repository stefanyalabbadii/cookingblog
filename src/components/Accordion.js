import React, { useState, useEffect } from "react";

const AccordionItem = ({ meal }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`border rounded-lg shadow-md ${isOpen ? "bg-white" : "bg-gray-50"}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full text-left px-4 py-3 font-bold transition-colors duration-300 ${
          isOpen ? "bg-gray-300 text-black" : "bg-gray-200 text-gray-800"
        }`}
      >
        {meal.title}
      </button>

      {/* Accordion Body */}
      {isOpen && (
        <div className="px-6 py-4">
          <img
            src={meal.image}
            alt={meal.title}
            className="w-full h-[300px] object-contain rounded-lg mb-4"
          />
          <h3 className="text-lg font-semibold text-burgundy">Ingredients:</h3>
          <ul className="list-disc pl-6 mb-4">
            {meal.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
          <h3 className="text-lg font-semibold text-burgundy mt-4">Recipe:</h3>
          <ol className="list-decimal pl-6">
            {meal.recipe.map((step, index) => (
              <li key={index} className="mb-2">
                {step}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

const Accordion = () => {
  const [meals, setMeals] = useState([]);

  // Fetch meals data
  useEffect(() => {
    fetch("/meals.json")
      .then((response) => response.json())
      .then((data) => setMeals(data))
      .catch((error) => console.error("Error fetching meals:", error));
  }, []);

  return (
    <div className="p-8 bg-gray-100">
      <h1 className="text-4xl font-bold text-center text-burgundy mb-6">Recipes</h1>
      {meals.length > 0 ? (
        <div className="space-y-4">
          {meals.map((meal, index) => (
            <AccordionItem key={index} meal={meal} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">Loading recipes...</p>
      )}
    </div>
  );
};

export default Accordion;
