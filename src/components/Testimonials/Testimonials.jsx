import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next_icon.png'
import back_icon from '../../assets/back_icon.png'
import user_1 from '../../assets/user_1.png'
import user_2 from '../../assets/user_2.png'
import user_3 from '../../assets/user_3.png'
import user_4 from '../../assets/user_4.png'

const Testimonials = () => {
  const slider=useRef();
  let tx=0;

const slideForward=()=>{
   if(tx > -50){
    tx -= 25;
   }
   slider.current.style.transform=`translateX(${tx}%)`
}

const slideBackward=()=>{
  if(tx <0){
    tx += 25;
   }
   slider.current.style.transform=`translateX(${tx}%)`
}

  return (
    <div className="testimonials">
     <img src={next_icon} alt="" onClick={slideForward} className="next-btn"/> 
     <img src={back_icon} alt="" onClick={slideBackward} className="back-btn"/> 
     <div className="slider">
      <ul ref={slider}>
        <li>
          <div className="slide">
            <div className="user-info">
              <img src={user_1} alt=""/>
              <div>
                <h3>Sofia Rodriguez</h3>
                <span>Edusity, India</span>
              </div>
            </div>
            <p>Choosing to pursue my degree at Edusity was one of the best decsions i have ever made. The supportive community,state-of-the-art facilities, and commitment to academic excellence have truely exceeded my expectations</p>
          </div>
        </li>

         <li>
          <div className="slide">
            <div className="user-info">
              <img src={user_2} alt=""/>
              <div>
                <h3>Arjun Mehta</h3>
                <span>Edusity, India</span>
              </div>
            </div>
            <p>Choosing Edusity was one of the best decisions of my life. The faculty genuinely cares about student growth, and the hands-on projects helped me land an internship in my second year itself. The campus community feels like a second family.</p>
          </div>
        </li>

         <li>
          <div className="slide">
            <div className="user-info">
              <img src={user_3} alt=""/>
              <div>
                <h3>Sofy Divine</h3>
                <span>Edusity, India</span>
              </div>
            </div>
            <p>I came to Edusity unsure of my career path, but the mentorship I received here changed everything. Professors take time to understand each student's strengths, and the extracurricular opportunities helped me build confidence I never knew I had.</p>
          </div>
        </li>

         <li>
          <div className="slide">
            <div className="user-info">
              <img src={user_4} alt=""/>
              <div>
                <h3>Mei Lin</h3>s
                <span>Edusity, India</span>
              </div>
            </div>
            <p>What sets Edusity apart is how they balance academics with real-world exposure. From guest lectures by industry experts to practical workshops, I always felt prepared for what comes after graduation. The placement support team was incredibly helpful too.</p>
          </div>
        </li>
      </ul>
     </div>
    </div>
  )
}

export default Testimonials
