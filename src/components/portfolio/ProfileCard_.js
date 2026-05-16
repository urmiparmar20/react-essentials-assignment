import { useState } from "react";
import './ProfileCard.css';
import InstaPost from "./InstaPost";
import Multiphoto from "./Multiphoto";
import SkillBadge from "./SkillBadge";

function ProfileCard() {

    
    const [darkMode, setDarkMode] = useState(false);
   
    const skill = [
        "React",
        "JavaScript",
        "HTML",
        "CSS"
    ];

    return (
        <div className={darkMode ? "dark" : "light"}>
            <h2>Urmi</h2>
            <div className="skill-badge">
                {
                    skill.map((item, index) => (
                        <SkillBadge
                            key={index}
                            skill={item}
                        />
                    ))
                }
            </div>
            <button onClick={() => setDarkMode(!darkMode)}>
                Change Theme
            </button>
            <InstaPost/>
            
            <Multiphoto/>
        </div>
    );
}

export default ProfileCard;