import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import TicTacToe from "./tictactoe";
import "./App.css";

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/tictactoe" component={TicTacToe} />
      </Switch>
    </Router>
  );
}

export default App;
