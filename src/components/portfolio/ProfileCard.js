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

            <button onClick={() => setDarkMode(!darkMode)}>
                Toggle Theme
            </button>

            <div className="profile-card">

                <div className="profile-top">
                    <img
                        className="profile-image"
                        src="https://i.pravatar.cc/150?img=5"
                        alt="profile"
                    />

                    <div>
                        <h2 className="profile-name">Urmi</h2>
                        <p className="profile-role">
                            Frontend Developer
                        </p>
                    </div>
                </div>

                <p className="profile-bio">
                    I design and build modern responsive websites
                    using React JS and JavaScript.
                </p>

                <p className="skills-title">Skills</p>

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

                <InstaPost />

                <div className="bottom-bar">

                    <div className="bottom-left">
                        <span onClick={() => setDarkMode(!darkMode)}>🌙 Dark</span>
                        <Multiphoto />
                    </div>

                    <button className="contact-btn">
                        Contact
                    </button>

                </div>

            </div>
        </div>
    );
}

export default ProfileCard;