import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css';

const STORAGE_KEY = 'stopwatch';

// Odczyt zapisu z localStorage (wykonywany raz, przed pierwszym renderowaniem)
function readSavedState() {
  const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (savedState) {
    console.log(`Przywrócono: ${savedState.seconds} s, okrążeń: ${savedState.laps.length}`);
  }
  return savedState;
}

const savedState = readSavedState();

function saveState(seconds, laps) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ seconds, laps }));
}

function App() {
  const [seconds, setSeconds] = useState(savedState ? savedState.seconds : 0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState(savedState ? savedState.laps : []);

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
    saveState(seconds, laps);
  }

  function handleReset() {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log([]);
    saveState(0, []);
  }

  function handleLap() {
    const newLaps = [...laps, seconds];
    setLaps(newLaps);
    console.log(newLaps);
    saveState(seconds, newLaps);
  }

  function handleClearMemory() {
    localStorage.removeItem(STORAGE_KEY);
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log('Pamięć wyczyszczona');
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
        <button type="button" className="btn btn-info" onClick={handleLap} disabled={!isRunning}>
          Okrążenie
        </button>
      </div>

      <div className="mt-2">
        <button type="button" className="btn btn-outline-danger" onClick={handleClearMemory}>
          Wyczyść pamięć
        </button>
      </div>

      <ol className="list-group list-group-numbered mt-3 w-25">
        {laps.map((lapSeconds, index) => (
          <li key={index} className="list-group-item">
            {lapSeconds} s
          </li>
        ))}
      </ol>
    </div>
  );
}

export default App;
