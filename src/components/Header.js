
  const Header = ({ headingText }) => {
    return (
      <header
        className="header text-center py-32 bg-center text-white"
        style={{
          backgroundImage: `url('/backgroundImage.jpeg')`,
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          backgroundRepeat: 'no-repeat', 
        }}
      >
      <h1 className="text-5xl font-bold">{headingText}</h1>
      </header>
    );
  };
  
  export default Header;
  
  