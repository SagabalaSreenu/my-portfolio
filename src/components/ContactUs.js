import React, { useRef } from 'react'
import './contact.css'
import images from './intro/images.png'
import emailjs from '@emailjs/browser'

function ContactUs() {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_z954c5p',     
      'template_9azzw83',    
      form.current,
      'VXOZCRnkx6shVFDva'    
    )
    .then((result) => {
        alert("Message Sent Successfully ✅");
    }, (error) => {
        alert("Failed to send ❌");
    });

    e.target.reset(); // clear form
  };

  return (
    <div className='footer'>
      <h1 className='headings'>ContactUs</h1>

      <div className='inner-footer'>
        <div className='contents'>
          <img src={images} alt="image" className='Imgs' />
        </div>

        <div>
          <form ref={form} onSubmit={sendEmail} className='form'>

            <label>Firstname</label>
            <input 
              type="text" 
              name="user_name" 
              placeholder='Full Name' 
              className='field' 
              required 
            /><br />

            <label>Email Address</label>
            <input 
              type="email" 
              name="user_email" 
              placeholder='Email Address' 
              className='field' 
              required 
            /><br />

            <label>Phone Number</label>
            <input 
              type="text" 
              name="user_phone" 
              placeholder='Phone Number' 
              className='field' 
              required 
            />

            <button type="submit" className='button'>
              Send Message
            </button>

          </form>
        </div>
      </div>

      <div className='footers'>
        <h2>sunnysagabala@gmail.com</h2>
        <h2>9347279159</h2>
        <h2>Proddatur, Andhra Pradesh, 516360</h2>
      </div>
    </div>
  )
}

export default ContactUs;