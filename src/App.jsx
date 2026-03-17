import { useState } from 'react';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import About from './pages/About';
import Contact from './pages/Contact';
import Destinations from './pages/Destinations';
import Home from './pages/Home';
import './styles/global.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDestination, setSelectedDestination] = useState(null);

  const handleNavClick = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleViewDestination = (destinationId) => {
    setSelectedDestination(destinationId);
    setCurrentPage('destinations');
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onViewDestination={handleViewDestination} />;
      case 'destinations':
        return <Destinations onViewDestination={handleViewDestination} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onViewDestination={handleViewDestination} />;
    }
  };

  return (
    <div className="app">
      <Header onNavClick={handleNavClick} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
