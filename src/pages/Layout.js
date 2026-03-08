import { Outlet, Link } from "react-router-dom"; 
import React, { useState } from "react";
import Footer from "../components/Footer";

const Layout = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <nav className={isOpen ? "isOpen" : ""}>
                <button onClick={() => setIsOpen(!isOpen)}> &#8801; </button>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/Recipe">Recipe</Link>
                    </li>
                    <li>
                        <Link to="/Contact">Contact</Link>
                    </li>
                </ul>
            </nav>
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />        </>

    );

};

export default Layout;
