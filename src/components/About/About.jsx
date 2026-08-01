import React from 'react'
import './About.css'
import about from '../../assets/about.png'
import play_icon from '../../assets/play_icon.png'

const About = ({setPlayState}) => {
  return (
    <div className="about">
     <div className="about-left">
        <img src={about} className="about-img" alt="" />
        <img src={play_icon} className="play-icon" alt="" onClick={()=>
        {setPlayState(true)}}/>
        </div> 
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Naturing Tommarow's Leaders Today</h2>
        <p>Founded on the belief that education is the most powerful tool for change, our college is committed to nurturing critical thinkers, innovators, and compassionate leaders who are ready for a world that never stops evolving.
        </p>
         <p>We uphold rigorous academic standards that challenge students to think deeper, question boldly, and pursue knowledge with integrity and curiosity.</p>
         <p>Every student deserves a seat at the table. We foster a diverse, welcoming campus where different perspectives drive richer learning and stronger collaboration.</p>
        </div> 
    </div>
  )
}

export default About
