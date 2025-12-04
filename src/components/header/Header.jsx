import "./Header.css"
import React from 'react'

export default function Header() {
  return (
    <div className='header'>
        <div className='header__logo'>Logo</div>
        <nav className='header__navs'>
            <a className='header__nav header__nav-a'>Home</a>
            <a className='header__nav header__nav-a'>About us</a>
            <a className='header__nav header__nav-a'>Product</a>
        </nav>
        <div className='header__buttons'>
            <button className='header__button' type="button">Sign In</button>
        </div>
    </div>
  )
}
