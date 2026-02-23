// File-path: src/App.jsx
import {
  BrowserRouter as Router,
} from "react-router-dom";
import BricRoutes from "./routes/Routes";
function App() {
 return (
    <Router>
    <BricRoutes/>
    </Router>
  );
}

export default App;
