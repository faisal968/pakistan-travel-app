import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}

const Header = () => {
  return (
    <header className="header">
      <div className="logo">Pakistan Travel</div>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#places">Places</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
};

const MainContent = () => {
  const places = [
    { name: "Hunza Valley", img: "https://picsum.photos/300/200?1" },
    { name: "Skardu", img: "https://picsum.photos/300/200?2" },
    { name: "Lahore Fort", img: "https://picsum.photos/300/200?3" },
    { name: "Karimabad", img: "https://picsum.photos/300/200?4" },
  ];

  return (
    <main className="main">
      <h2>Top Tourist Places in Pakistan</h2>
      <div className="boxes">
        {places.map((place, index) => (
          <div key={index} className="box">
            <img src={place.img} alt={place.name} />
            <h3>{place.name}</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore
              the beauty of {place.name}.
            </p>
          </div>
        ))}
      </div>
    </main>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <p>© 2026 Pakistan Travel. All rights reserved.</p>
      <div className="socials">
        <a href="#facebook">Facebook</a>
        <a href="#instagram">Instagram</a>
        <a href="#twitter">Twitter</a>
      </div>
    </footer>
  );
};

export default App;
