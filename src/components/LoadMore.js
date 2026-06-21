import React, { Component } from 'react'

import './LoadMore.css';

class LoadMore extends Component {

    constructor(props){
        super(props);
        this.state = {
            loading: false,
        }
    }


    componentDidMount() {

        window.addEventListener('scroll',()=>{
            if (this.isInViewport() && !this.state.loading){
                console.log('true');
                this.setState({
                    loading: true
                })
                this.props.load()
                setTimeout(() => {
                    this.setState({
                        loading: false,
                    })
                },50)
            }
        })

    }

    isInViewport(offset = 0) {
        if (!this.yourElement) return false;
        const top = this.yourElement.getBoundingClientRect().top;
        return (top + offset) >= 0 && (top - offset) <= window.innerHeight;
    }


    render() {
        return (
            <div ref={(el) => this.yourElement = el}>
                <h1 className='loadMore'>Load more...</h1>
            </div>
        )
    }
}

export default LoadMore;
