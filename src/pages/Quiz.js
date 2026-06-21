import React, { Component } from 'react';

import './Quiz.css';

import Question from '../components/Question';
import LoadMore from '../components/LoadMore';
import Statistics from '../components/Statistics';

export default class Quiz extends Component {

    constructor(props) {
        super(props);
        this.state = {
            loadQuestion: 0,
            rightAnswer: 0,
            wrongAnswer: 0,
            data: [],
        }
    }


    componentDidMount() {
        fetch(this.props.url)
            .then(response => response.json())
            .then(questions => {
                this.setState({
                    ...this.state,
                    loadQuestion: this.state.loadQuestion + 10,
                    data: questions.results,
                })
            })
    }


    loadmore() {
        fetch(this.props.url)
            .then(response => response.json())
            .then(questions => {
                this.setState({
                    ...this.state,
                    loadQuestion: this.state.loadQuestion + 10,
                    data: [...this.state.data, ...questions.results],
                })
            })
    }
    
    updateStat(bool) {
        if (bool) {
            this.setState({
                ...this.state,
                rightAnswer: this.state.rightAnswer + 1
            })
        }
        else {
            this.setState({
                ...this.state,
                wrongAnswer: this.state.wrongAnswer + 1
            })
        }
    }

    render() {
        return (
                <div className='quiz_container' style={this.state.loadQuestion == 0 ? {height: '100vh'} : null} >

                    
                    {   this.state.loadQuestion > 0 ? 
                        <div className='statistics_container'>
                            <Statistics category={this.props.category} loadQuestion={this.state.loadQuestion} right={this.state.rightAnswer} wrong={this.state.wrongAnswer} />
                        </div> : null
                    }

                    
                        <div className='question_container_outside'>
                            {this.state.data.map((el,index)=> <Question key={index} title={el.question} answers={[...el.incorrect_answers,el.correct_answer]} correctAnswer={el.correct_answer} update={this.updateStat.bind(this)}  />)  }
                        </div>
                    
                    
                    <LoadMore load={() => this.loadmore()} />
                </div>
            
        )
    }
}
