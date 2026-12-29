import './All.css'

import Lanyard from './Lanyard';
import mygatun from './assets/mygatun.png';
import logo from './assets/logo_header.png';
import meCard from './assets/Mr_GIdsadar_Kaetikaew.png'

import { FiUser } from 'react-icons/fi'

function About() {
    return(
        <>
            <section id="about" className="img-background">
                    <Lanyard frontImage={meCard} backImage={logo} strapImage="/icons.svg"
                        imageFit="cover"
                        cardColor="#ffffff"
                        orientation="portrait"
                        finish="glossy"
                        cornerRadius={0.3}
                        size={0.6}
                        anchor="center"
                        strapLength={0.5}
                        strapColor="#040279"
                        strapWidth={0.65}
                        metal="silver"
                        gravity={1}
                        damping={0.5}
                        elasticity={0.5}
                        breeze={0.5}
                        interactive
                        intro
                    />
                <div className="text-about-me">
                    <div className="cranal">
                        < FiUser size={20} />
                        <span>About Me</span>
                    </div>
                    <div className="text-head">
                        <h1>Who Am I</h1>
                        <h1 style={{
                            color:'#025de6', 
                            fontWeight: 'bold'
                        }}>?</h1>
                    </div>
                    <div className="text">
                        Hello, I'm Gidsadar Kaetikaew. <br/>
                        I'm a Computer Science student at Chiang Mai Rajabhat University with a strong passion for technology, innovation, and software development.
                        I enjoy exploring how technology works, analyzing problems, and finding effective solutions. When facing a challenge, I focus on understanding its root cause, researching possible approaches, and experimenting with different solutions to achieve the best possible outcome.
                        I'm particularly interested in Backend Development, Full-Stack Development, and AI Engineering. I continuously seek opportunities to expand my technical knowledge, improve my programming skills, and gain hands-on experience through practical projects.
                        My Philosophy I believe that great software is not just about writing code, but about understanding problems and creating solutions that make a meaningful difference. My Career Goal My goal is to become a Software Engineer who can design, develop, and build reliable, efficient, and meaningful software solutions that solve real-world problems and improve people's everyday lives.
                    </div>
                </div>
            </section>
        </>
    )
}

export default About;