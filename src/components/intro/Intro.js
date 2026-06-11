import React from 'react'
import './intro.css';
import image from './images.png'
import AboutMe from '../AboutMe';
import Projects from '../Projects';
import ContactUs from '../ContactUs';

function Intro() {
  return (
    <>
      <div id="intro">
        <div className='introContent'>
          <span className='hello'> HAY! I AM <span class="color">SREENU</span></span>
          <span className='introText'>NEXT LEVEL WEB<br /> DESIGNER & DEVELOPER.</span>
          <p className='para'>With 1 year of hands-on experience, I craft modern, responsive, and user-friendly web solutions.
            I simplify complex user experience challenges to build clean, efficient, and integrity-focused designs
            that deliver real impact and seamless digital experiences.
          </p>
          <div>
            <a href="ContactUs"> <button className='butn'>GET IN TOUCH </button></a>
          </div>
        </div>
        <div>
          <img src={image} alt="image" className='Img' />
        </div>


      </div>

      <AboutMe />
      <Projects />
      <ContactUs />
    </>



  )
}

export default Intro;