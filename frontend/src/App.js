import React from "react";
import "./App.css";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import { mockData } from "./data/mock";

function App() {
  return (
    <div className="App">
      <Hero data={mockData.company} />
      <Services data={mockData.services} />
      <Portfolio data={mockData.projects} />
      <Contact data={mockData.company.contact} />
    </div>
  );
}

export default App;
