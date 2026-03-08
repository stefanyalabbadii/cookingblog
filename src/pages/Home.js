import "../App.css";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.js";
import Carousel from "../components/Carousel.js";
import Card from "../components/Card.js";

const Home = () => {
  const headingTitle = "Stefany's Cooking Blog";

  const navigate = useNavigate();

  const cards = [
    {
      image: "/maqluba.jpg",
      title: "Maqluba",
      description: "Palestinian Traditional Dish",
    },
    {
      image: "/tabbouleh.jpg",
      title: "Tabbouleh",
      description: "Lebanese Salad",
    },
    {
      image: "/mansaf.jpg",
      title: "Mansaf",
      description: "Traditional Jordanian Dish",
    },
  ];

  const handleLearnMore = () => {
    // Navigate to the recipe page with the title as a parameter
    navigate(`/Recipe.js`);
  };

  return (
    <div className="App">
      <Header headingText={headingTitle} />
      <Carousel />
      <h2
        className="text-4xl font-bold text-white text-center py-4 rounded-lg"
        style={{ backgroundColor: "rgba(113, 15, 15, 0.811)" }}
      >
        Featured Food
      </h2>
      <div className="flex flex-wrap justify-center gap-6 bg-gray-100 p-6">
        {cards.map((card, index) => (
          <Card
            key={index}
            image={card.image}
            title={card.title}
            description={card.description}
            onClick={() => handleLearnMore()}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
