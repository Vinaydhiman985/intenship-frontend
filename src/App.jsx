import React, { useState, useRef } from "react";
import TopNav from "./Components/TopNavbar";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import SearchForm from "./Components/SearchForm";
import InternshipCards from "./Components/InternshipCards";
import Stats from "./Components/Stats";
import TrendingCard from "./Components/TrendingCard";
import WhyChoose from "./Components/WhyChoose";
import FooterCTA from "./Components/FooterCTA";
import LoginForm from "./Components/LoginForm";
import RegistrationForm from "./Components/RegistrationForm";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const searchRef = useRef(null);

  // Optional: After registration, show login modal
  const handleRegistrationSuccess = () => {
    setShowRegister(false);
    setShowLogin(true);
  };
    // Scroll to SearchForm
  const handleBrowseInternships = () => {
    if (searchRef.current) {
      searchRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      <TopNav />
      <Navbar
        onRegisterClick={() => setShowRegister(true)}
        onLoginClick={() => setShowLogin(true)}
      />
      <Hero />
      {/* Attach ref here */}
      <div ref={searchRef}/>
      <SearchForm />
      <InternshipCards />
      <Stats />
      <TrendingCard />
      <WhyChoose />
      <FooterCTA onBrowseClick={handleBrowseInternships} />

      {showLogin && (
        <LoginForm onClose={() => setShowLogin(false)} />
      )}
      {showRegister && (
        <RegistrationForm
          onClose={() => setShowRegister(false)}
          onSuccess={handleRegistrationSuccess}
        />
      )}
    </div>
  );
}

export default App;