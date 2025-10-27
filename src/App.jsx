import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Experience from './components/Experience/Experience';
import Menu from './components/Menu/Menu';
import Chef from './components/Chef/Chef';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Menu />
        <Chef />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;