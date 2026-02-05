import { BrowserRouter as
  Router,
  Route,
  Switch,
} from "react-router-dom";
import "./App.css";
import Login from "./components/Login.jsx";
import Success from "./components/Success.jsx";

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/">
          <Login />
        </Route>
        <Route path="/success">
          <Success />
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
