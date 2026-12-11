import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css';

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Odliczanie co sekundę; interwał czyszczony przy zatrzymaniu i odmontowaniu
  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const intervalId = setInterval(() => {
      setSeconds((previousSeconds) => previousSeconds + 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [isRunning]);

  function handleStart() {
    setIsRunning(true);
  }

  function handleStop() {
    setIsRunning(false);
  }

  function handleReset() {
    setIsRunning(false);
    setSeconds(0);
  }

  return (
    <div className="container mt-3">
      <h2>Stoper</h2>
      <h1>{seconds} s</h1>

      <div className="btn-group" role="group">
        <button type="button" className="btn btn-success" onClick={handleStart} disabled={isRunning}>
          Start
        </button>
        <button type="button" className="btn btn-danger" onClick={handleStop} disabled={!isRunning}>
          Stop
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
