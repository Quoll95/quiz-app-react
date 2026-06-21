import React from 'react';

import './Home.css';

import {Link} from 'react-router-dom';

class Home extends React.Component {

    constructor(props){
        super(props);
    }

    render(){
        return (

            <div className='home_container'>
                <div className='opacity'></div>
                <h1 className='home_title' >Quiz App</h1>
                <select name='category' className='category' onChange={(e) => this.props.chooseCategory(e.target.value)} >
                    <option value='any'>Any category</option>
                    <option value='9'>General knowledge</option>
                    <option value='10'>Books</option>
                    <option value='11'>Film</option>
                    <option value='12'>Music</option>
                    <option value='15'>Video Games</option>
                    <option value='17'>Science and nature</option>
                    <option value='18'>Computers</option>
                    <option value='19'>Mathematics</option>
                    <option value='21'>Sports</option>
                    <option value='22'>Geography</option>
                    <option value='23'>History</option>
                </select>

                <Link to='/startQuiz'>                 
                    <button className="button_start">START!</button>
                </Link>
            </div>

        )
    }


}


export default Home;