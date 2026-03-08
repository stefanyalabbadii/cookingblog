import { useNavigate } from "react-router-dom";

const Card = ({ image, title, description }) => {
  const navigate = useNavigate();

  return (
    <div className="max-w-sm bg-white rounded-lg shadow-md overflow-hidden">
      <img className="w-full h-48 object-cover" src={image} alt={title} />
      <div className="p-4">
        <h5 className="text-lg font-bold text-gray-800">{title}</h5>
        <p className="text-gray-600 mt-2">{description}</p>
        <button
          onClick={() => navigate("/recipe")}
          className="mt-4 px-4 py-2 text-white rounded-lg"
          style={{ backgroundColor: "#800020" }}
        >
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Card;
