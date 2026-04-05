import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PromoGrid from './components/PromoGrid';
import CategoryGrid from './components/CategoryGrid';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PromoGrid />
        <CategoryGrid />
      </main>
      <Footer />
    </>
  );
}

export default App;
