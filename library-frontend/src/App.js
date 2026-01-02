import React, { useState } from 'react';
import Books from './components/Books';
import Members from './components/Members';
import Borrow from './components/Borrow';

function App() {
  const [tab, setTab] = useState('books');

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand mb-0 h1">
            📚 Library Management System
          </span>
        </div>
      </nav>

      <div className="container mt-4">
        {/* Tabs */}
        <ul className="nav nav-tabs mb-3">
          <li className="nav-item">
            <button
              className={`nav-link ${tab === 'books' ? 'active' : ''}`}
              onClick={() => setTab('books')}
            >
              Books
            </button>
          </li>

          <li className="nav-item">
            <button
              className={`nav-link ${tab === 'members' ? 'active' : ''}`}
              onClick={() => setTab('members')}
            >
              Members
            </button>
          </li>

          <li className="nav-item">
            <button
              className={`nav-link ${tab === 'borrow' ? 'active' : ''}`}
              onClick={() => setTab('borrow')}
            >
              Borrow
            </button>
          </li>
        </ul>

        {/* Content */}
        {tab === 'books' && <Books />}
        {tab === 'members' && <Members />}
        {tab === 'borrow' && <Borrow />}
      </div>
    </>
  );
}

export default App;
