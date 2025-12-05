import { useState, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <>
    <div className="status-container">
      <div className={`status-card ${isOnline ? "online" : "offline"}`}>
        <div className="icon">{isOnline ? "🟢" : "🔴"}</div>
        <div className="text">{isOnline ? "ONLINE" : "OFFLINE"}</div>
      </div>
    </div>
    </>
  )
}

export default App
