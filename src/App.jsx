import { useContext } from 'react';
import { ThemeContext } from './context/themeContext';
import Navbar from './components/Navbar';

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-gray-100' : 'bg-gray-900'}`}>
      <Navbar />
    </div>
  );
}

export default App;