import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './router'
import SplashScreen from './components/feature/SplashScreen';
import { useState } from 'react';


function App() {
   const [showSplash, setShowSplash] = useState<boolean>(true);

  const handleSplashFinish = (): void => {
    setShowSplash(false);
  };

  
  return (
    <BrowserRouter basename="/">
       {showSplash ? <SplashScreen onFinish={handleSplashFinish} /> : <AppRoutes />}
    </BrowserRouter>
  )
}

export default App