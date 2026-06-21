import React, { Component } from 'react';

import {Link} from 'react-router-dom';

import './Statistics.css';

export default class Statistics extends Component {

    constructor(props){
        super(props);
    }


    render() {

        let category = 'Any category';

        switch(this.props.category) {
            case 'any' :
                category = 'Any category';
                break;
            case '9':
                category = 'General knowledge';
                break;
            case '10':
                category = 'Books';
                break;
            case '11':
                category = 'Film';
                break;
            case '12':
                category = 'Music';
                break;
            case '15':
                category = 'Video Games';
                break;
            case '17':
                category = 'Science and nature';
                break;
            case '18':
                category = 'Computers';
                break;
            case '19':
                category = 'Mathematics';
                break;
            case '21':
                category = 'Sports';
                break;
            case '22':
                category = 'Geography';
                break;
            case '23':
                category = 'History';
                break;
        }

        return (
            <>
                <div className='div_statistics'>
                    <h2>Category: {category}</h2>
                    <h2>Total question: {this.props.loadQuestion}</h2>
                    <h2 style={{color: "green"}}>Right: {this.props.right}</h2>
                    <h2 style={{color: "red"}}>Wrong: {this.props.wrong}</h2>
                </div>
                <div className='back_container'>
                    <Link to='/'>
                        <button className='back_button'>Back Home</button>
                    </Link>
                </div>
            </>
        )
    }
}
