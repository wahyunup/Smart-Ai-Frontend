import "./App.css";
import { useRoutes } from "react-router-dom";
import { routes } from "./shared/routes/routes";

function App() {
  return <div>{useRoutes(routes)}</div>;
}

export default App;
