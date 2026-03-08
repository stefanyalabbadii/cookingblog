import React, { useState } from "react";
import Header from "../components/Header.js";
import Modal from "../components/Modal.js";
import Accordion from "../components/Accordion.js";

const Recipe = () => {
  const headingTitle = "Stefany's Recipes";
  const [isModalOpen, setIsModalOpen] = useState(true);

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="Recipe-container">
      <Header headingText={headingTitle} />

      <div className="p-6">
        {isModalOpen && <Modal onClose={closeModal} />}

        <Accordion />

      </div>

    </div>
  );
};

export default Recipe;
