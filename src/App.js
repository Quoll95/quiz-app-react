import React from 'react';
import './App.css';

import {BrowserRouter as Router, Route, Redirect, Switch} from 'react-router-dom';

import Home from './pages/Home';
import Quiz from './pages/Quiz';
import { render } from '@testing-library/react';

let amount = 10;

class App extends React.Component {

  state = {
    category: null
  }

  changeCategory(cat) {
    console.log('category changed succesfully in', cat);
    this.setState({
      category: cat,
    })
  }

  render() {

    let URL = '';

    this.state.category !== null ? 
      URL = `https://opentdb.com/api.php?amount=${amount}&category=${this.state.category}` : 
      URL = `https://opentdb.com/api.php?amount=${amount}`;

    return (
      <Router>
        <Switch>
          <Route path='/'exact>
            <Home chooseCategory={this.changeCategory.bind(this)} />
          </Route>
          <Route path='/startQuiz' exact> 
            <Quiz url={URL} category={this.state.category} />
          </Route>
          <Redirect to="/" />
        </Switch>
      </Router>
    );
  }

}

export default App;
