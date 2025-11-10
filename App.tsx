
import React from 'react';
import PlatformCard from './components/PlatformCard';
import { PLATFORMS } from './constants';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <main className="container mx-auto px-4 py-8 sm:py-16">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
              Web Platform Hub
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-400">
            Your one-stop dashboard for instant access to the web's most popular platforms.
          </p>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {PLATFORMS.map((platform) => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </div>

        <footer className="text-center mt-16 text-slate-500 text-sm">
          <p>Built with React & Tailwind CSS.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
   