import { useEffect } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./App.css";
import Dashboard from "./pages/Dashboard";
import { syncBooks } from "./sync/syncService";

function App() {
  // const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (navigator.onLine) syncBooks();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Dashboard />
    </>
  );
}

export default App;
