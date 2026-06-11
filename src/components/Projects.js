import React, { useState } from 'react'
import './project.css'
import images from './intro/project.png'
import image from './intro/project2.png'

function Projects() {

  const [showPopup, setShowPopup] = useState(false)
  const [desc, setDesc] = useState('')

  return (
    <div className='cards'>
      <h3>MY WORK</h3>
      <h1 className='recent'>RECENT PROJECTS</h1>

      <div className="card-container">

        <div className="card" onClick={() => {
          setDesc(`PROJECT : 
          QR CABS – Analytics Dashboard Development

          TECHNOLOGIES :
          React.js, Hooks, REST APIs, JavaScript, HTML, CSS
          . Developed a scalable analytics dashboard using React.js and Hooks, improving application performance and maintainability.
          . Integrated REST APIs to fetch real-time data, increasing data processing efficiency by ~30%.
          . Implemented efficient state management and component lifecycle handling for smooth UI updates.
          . Built modular and reusable components, reducing development effort by ~25%.
            
          PROJECT OVERVIEWS :
          QR CABS is a smart vehicle booking service where customers can easily book a car, bike, or auto by simply scanning a QR code available on the vehicle. All vehicles are registered under the QR CABS platform, allowing users to instantly access booking details without needing a separate app search process.
          . The system is designed to make booking faster, simpler, and more accessible, especially for on-the-spot travel needs.

          MY CONTRIBUTION :
          I was involved in developing a centralized dashboard that manages and tracks the entire system. The dashboard provides complete visibility into customer activities, bookings, and operational data.
          . Built features to track customer data, booking history, and real-time activity.
          . Developed admin controls to manage users, roles, and permissions securely.
          . Focused on application and dashboard security, including validation and protected access.
          . Designed analytics views to help the company understand usage patterns and improve decision-making.

          ROLE : Web Designer & Frontend Developer

          PROJECT DURATION : 7 Months
          `)
          setShowPopup(true)
        }}>
          
          <img src={images} alt="image" className='Imag' />
          <p>QR CABS - DASHBOARD</p>
        </div>

        <div className="card" onClick={() => {
          setDesc(`PROJECT :
          EASY KAMAI  – Dashboard Development

          TECHNOLOGIES :
          React.js, Hooks, REST APIs, JavaScript, HTML, CSS

          PROJECT OVERVIEWS :
          Easy Kamai is a mobile application with a React-based frontend designed to manage and display dynamic content. As part of this project, I worked on developing a feature where any image updates made on the frontend are instantly reflected in the mobile application. This ensured real-time content synchronization without requiring users to manually update the app, significantly improving content consistency and overall user experience.
          
          MY CONTRIBUTION :
          . Developed and maintained frontend features using React.js.
          . Added and updated images and visual elements in the mobile application.
          . Managed UI components to ensure proper display and responsiveness.
          . Improved user interface and usability through continuous updates.
          . Collaborated with the team to implement content and feature enhancements.
          
          ROLE : Web Designer & Frontend Developer

          PROJECT DURATION : 7 Months
            `)
          setShowPopup(true)
        }}>
          
          <img src={image} alt="image" className='Imag' />
          <p>EASY KAMAI - DASHBOARD</p>
        </div>

       

      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup" onClick={() => setShowPopup(false)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <p>{desc}</p>

          </div>
        </div>
      )}

    </div>
  )
}

export default Projects;