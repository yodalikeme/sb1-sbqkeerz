import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Calendar, Clock, Gift, HelpCircle, Menu, Search, X, Home, Target, Trophy, History, Users, Info, Phone, ChevronDown, Ticket, Calculator } from 'lucide-react';
import { LottoGamesGrid } from './components/LottoGamesGrid';
import { Breadcrumb } from './components/Breadcrumb';
import { JackpotTicker } from './components/JackpotTicker';
import { GamePage } from './pages/GamePage';
import { NumberChecker } from './pages/NumberChecker';
import { GamesPage } from './pages/GamesPage';
import { ToolsPage } from './pages/ToolsPage';
import { OddsCalculator } from './pages/OddsCalculator';
import { HotColdNumbers } from './pages/HotColdNumbers';
import { RandomGenerator } from './pages/RandomGenerator';
import { FrequencyAnalysis } from './pages/FrequencyAnalysis';
import { DrawHistory } from './pages/DrawHistory';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ResponsibleGamingPage } from './pages/ResponsibleGamingPage';
import { useGameConfig } from './config/gameConfig';

// Admin imports
import { LoginPage } from './pages/admin/LoginPage';
import { DashboardPage } from './pages/admin/DashboardPage';
import { GamesManagement } from './pages/admin/GamesManagement';
import { DrawImport } from './pages/admin/DrawImport';
import { AdManager } from './pages/admin/AdManager';

import { AdPlacement } from './components/AdPlacement';

// Initialize game configs on app start
import { initializeGameConfigs } from './config/gameConfig';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLottoGamesOpen, setIsLottoGamesOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const location = useLocation();

  // Initialize configs when app loads
  React.useEffect(() => {
    initializeGameConfigs();
  }, []);

  // Generate dynamic breadcrumb paths based on current route
  const generateBreadcrumbPaths = () => {
    const pathSegments = location.pathname.split('/').filter(segment => segment !== '');
    
    if (pathSegments.length === 0) {
      return [
        { name: 'Home', path: '/' },
        { name: 'Latest Results', path: '/' }
      ];
    }

    const paths = [{ name: 'Home', path: '/' }];
    
    if (pathSegments[0] === 'games') {
      paths.push({ name: 'Games', path: '/games' });
      
      if (pathSegments[1]) {
        // For game pages, we'll need to get the game name dynamically
        if (['lotto', 'lotto-plus-1', 'lotto-plus-2', 'powerball', 'powerball-plus', 'daily-lotto'].includes(pathSegments[1])) {
          // This will be populated by the GamePage component itself
          paths.push({ name: 'Game Details', path: `/games/${pathSegments[1]}` });
        }
      }
    } else if (pathSegments[0] === 'tools') {
      paths.push({ name: 'Tools', path: '/tools' });
      
      if (pathSegments[1] === 'number-checker') {
        paths.push({ name: 'Number Checker', path: '/tools/number-checker' });
      }
    } else if (pathSegments[0] === 'play') {
      paths.push({ name: 'How to Play', path: '/play' });
    } else if (pathSegments[0] === 'results') {
      paths.push({ name: 'Results', path: '/results' });
    } else if (pathSegments[0] === 'history') {
      paths.push({ name: 'Past Draws', path: '/history' });
    } else if (pathSegments[0] === 'winners') {
      paths.push({ name: 'Winners', path: '/winners' });
    } else if (pathSegments[0] === 'about') {
      paths.push({ name: 'About Us', path: '/about' });
    } else if (pathSegments[0] === 'contact') {
      paths.push({ name: 'Contact', path: '/contact' });
    }
    
    return paths;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Side Menu */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-white z-50 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} overflow-y-auto`}>
        <div className="p-4 bg-teal-600 text-white flex justify-between items-center">
          <h2 className="text-xl font-bold">Menu</h2>
          <button onClick={() => setIsMenuOpen(false)}>
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="p-4">
          <ul className="space-y-4">
            <li>
              <Link to="/" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition" onClick={() => setIsMenuOpen(false)}>
                <Home className="h-5 w-5 text-teal-600" />
                <span>Home</span>
              </Link>
            </li>
            
            {/* Lotto Games Dropdown */}
            <li className="relative">
              <button 
                onClick={() => setIsLottoGamesOpen(!isLottoGamesOpen)}
                className="w-full flex items-center justify-between p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <div className="flex items-center space-x-3">
                  <Ticket className="h-5 w-5 text-teal-600" />
                  <span>Games</span>
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${isLottoGamesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <div className={`mt-1 ml-7 space-y-2 transition-all duration-200 ${isLottoGamesOpen ? 'block' : 'hidden'}`}>
                <Link to="/games" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  All Games
                </Link>
                <Link to="/games/lotto" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  LOTTO
                </Link>
                <Link to="/games/lotto-plus-1" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  LOTTO PLUS 1
                </Link>
                <Link to="/games/lotto-plus-2" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  LOTTO PLUS 2
                </Link>
                <Link to="/games/powerball" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  POWERBALL
                </Link>
                <Link to="/games/powerball-plus" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  POWERBALL PLUS
                </Link>
                <Link to="/games/daily-lotto" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  DAILY LOTTO
                </Link>
              </div>
            </li>

            {/* Tools Dropdown */}
            <li className="relative">
              <button 
                onClick={() => setIsToolsOpen(!isToolsOpen)}
                className="w-full flex items-center justify-between p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <div className="flex items-center space-x-3">
                  <Calculator className="h-5 w-5 text-teal-600" />
                  <span>Tools</span>
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${isToolsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <div className={`mt-1 ml-7 space-y-2 transition-all duration-200 ${isToolsOpen ? 'block' : 'hidden'}`}>
                <Link to="/tools/number-checker" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  Number Checker
                </Link>
                <Link to="/tools/odds-calculator" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  Odds Calculator
                </Link>
                <Link to="/tools/hot-cold-numbers" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  Hot & Cold Numbers
                </Link>
                <Link to="/tools/random-generator" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  Random Generator
                </Link>
                <Link to="/tools/frequency-analysis" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  Frequency Analysis
                </Link>
                <Link to="/tools/draw-history" className="block p-2 hover:bg-gray-100 rounded-lg transition pl-4 text-teal-600 hover:text-teal-700" onClick={() => setIsMenuOpen(false)}>
                  Draw History
                </Link>
              </div>
            </li>

            <li>
              <Link to="/play" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition" onClick={() => setIsMenuOpen(false)}>
                <Target className="h-5 w-5 text-teal-600" />
                <span>How to Play</span>
              </Link>
            </li>
            <li>
              <Link to="/results" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition" onClick={() => setIsMenuOpen(false)}>
                <Trophy className="h-5 w-5 text-teal-600" />
                <span>Results</span>
              </Link>
            </li>
            <li>
              <Link to="/history" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition" onClick={() => setIsMenuOpen(false)}>
                <History className="h-5 w-5 text-teal-600" />
                <span>Past Draws</span>
              </Link>
            </li>
            <li>
              <Link to="/winners" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition" onClick={() => setIsMenuOpen(false)}>
                <Users className="h-5 w-5 text-teal-600" />
                <span>Winners</span>
              </Link>
            </li>
            <li>
              <Link to="/about" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition" onClick={() => setIsMenuOpen(false)}>
                <Info className="h-5 w-5 text-teal-600" />
                <span>About Us</span>
              </Link>
            </li>
            <li>
              <Link to="/contact" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition" onClick={() => setIsMenuOpen(false)}>
                <Phone className="h-5 w-5 text-teal-600" />
                <span>Contact</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Header */}
      <header>
        <div className="bg-teal-600 text-white">
          <AdPlacement position="header-banner" className="w-full" />
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <button onClick={() => setIsMenuOpen(true)}>
                  <Menu className="h-6 w-6" />
                </button>
                <Link to="/" className="text-xl font-bold">SA Lotto Results</Link>
              </div>
              <div className="flex items-center space-x-4">
                <Search className="h-5 w-5" />
                <HelpCircle className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
        <JackpotTicker />
      </header>

      {/* Main Content */}
      <Routes>
        <Route path="/" element={
          <main className="container mx-auto px-4 py-8">
            <AdPlacement position="content-top" className="mb-6" />
            <Breadcrumb paths={generateBreadcrumbPaths()} />
            <h2 className="text-2xl font-bold mb-6 text-teal-800">Latest Results</h2>
            <AdPlacement position="content-middle" className="my-6" />
            <LottoGamesGrid />
            <AdPlacement position="content-bottom" className="mt-6" />
          </main>
        } />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games/:gameId" element={<GamePage />} />
        <Route path="/tools" element={<ToolsPage />} />
        <Route path="/tools/number-checker" element={<NumberChecker />} />
        <Route path="/tools/odds-calculator" element={<OddsCalculator />} />
        <Route path="/tools/hot-cold-numbers" element={<HotColdNumbers />} />
        <Route path="/tools/random-generator" element={<RandomGenerator />} />
        <Route path="/tools/frequency-analysis" element={<FrequencyAnalysis />} />
        <Route path="/tools/draw-history" element={<DrawHistory />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/responsible-gaming" element={<ResponsibleGamingPage />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin/dashboard" element={<DashboardPage />} />
        <Route path="/admin/games" element={<GamesManagement />} />
        <Route path="/admin/draws/import" element={<DrawImport />} />
        <Route path="/admin/ads" element={<AdManager />} />
      </Routes>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <AdPlacement position="footer-banner" className="mb-8" />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">About Us</h4>
              <p className="text-gray-400 mb-4">
                Providing accurate and up-to-date South African lottery results.
              </p>
              <Link to="/about" className="text-teal-400 hover:text-teal-300 transition-colors">
                Learn more about us →
              </Link>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/" className="hover:text-white transition-colors">Latest Results</Link></li>
                <li><Link to="/games" className="hover:text-white transition-colors">All Games</Link></li>
                <li><Link to="/tools" className="hover:text-white transition-colors">Tools</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/responsible-gaming" className="hover:text-white transition-colors">Responsible Gaming</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
            <p>&copy; 2024 SA Lotto Results. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;