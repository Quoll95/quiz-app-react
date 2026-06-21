import React from 'react';

import './Question.css';

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

class Question extends React.Component {

    constructor(props){
        super(props);
        this.state = {
            answered: false,
            answers: [],
        }
    }

    componentDidMount() {
        let array_answers = [...this.props.answers];
        console.log(array_answers);
        shuffleArray(array_answers);
        this.setState({
            ...this.state,
            answers: array_answers
        })
        console.log(array_answers);
        console.log('-----');
    }

    verificaRisposta(e){
        if (!this.state.answered){

            console.log('not jet answered');

            this.setState({
                ...this.state,
                answered: true,
            })

            if (e.target.innerHTML !== this.props.correctAnswer){
                console.log(e.target.innerHTML);
                console.log('NO!');
                e.target.style.background = '#721817';
                e.target.style.color = 'white';
                this.props.update(false);
            }
            else {
                console.log(e.target.innerHTML);
                console.log('GOOD!');
                e.target.style.background = '#104911';
                e.target.style.color = 'white';
                this.props.update(true);
            }

        }
        else{
            console.log('already answered');
        }

    }

    
    render() { 
        return (
            <div className='question_container'>
                <h1 className='question_title' dangerouslySetInnerHTML={{__html: this.props.title}}></h1>
                {
                    this.state.answers.map((single_answer, index) => 
                        <button className='single_answer' key={index} dangerouslySetInnerHTML={{__html: single_answer}} onClick={(e)=> this.verificaRisposta(e)}></button>
                    )
                }
            </div>
        )
    }

}

export default Question;