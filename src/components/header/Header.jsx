import React, { Component } from 'react'

export default class Header extends Component {
    render() {
        return (
            <div className='header'>
                <div className='header__logo'>Logo</div>
                <nav className='header__navs'>
                    <li className='header__nav header__nav-li'>Home</li>
                    <li className='header__nav header__nav-li'>About us</li>
                    <li className='header__nav header__nav-li'>Product</li>
                </nav>
                <div className='header__buttons'>
                    <button className='header__button' type="button">Sign In</button>
                </div>
            </div>
        )
    }
}
