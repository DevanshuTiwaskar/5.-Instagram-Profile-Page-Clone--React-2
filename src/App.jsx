import React from 'react';
import ProfileData from './Components/ProfileData';
import Sidebar from './Components/Sidebar';

const App = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 ml-0 md:ml-64">
        <ProfileData />
      </div>
    </div>
  );
};

export default App;
