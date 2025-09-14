import logo from "../assets/logoimg.jpeg";
import htmlLogo from "../assets/htmlimg.png";
import cssLogo from "../assets/cssimg.png";
import jsLogo from "../assets/javascriptimg.png";
import reactLogo from "../assets/reactimg.png";
import tailwindLogo from "../assets/tailwindimg.png";
import coffeeIcon from "../assets/coffee.png";

function Home() {
    return (
        <div id="home" className="home-container">
            <div className="home-grid-container">
                {/* Image Box */}
                <div className="box image-box">
                    <img src={logo} className="profile-img" alt="Profile" />
                </div>

                {/* Info Box */}
                <div className="box info-box">
                    <p>
                        Hi, I’m <b>Gauray Karkhanis</b> — a web developer passionate about creating
                        clean, user‑centric experiences. I bring creativity into the code
                        and love turning ideas into polished, dynamic websites.
                    </p>
                </div>

                {/* Skills Box */}
                <div className="box skills-box">
                <div className="tech-icons">
                    <img src={htmlLogo} alt="HTML" />
                    <img src={cssLogo} alt="CSS" />
                    <img src={jsLogo} alt="JavaScript" />
                    <img src={reactLogo} alt="React" />
                    <img src={tailwindLogo} alt="Tailwind" />
                </div>
                </div>


                {/* Chill Box */}
                <div className="box chill-box">
                    <p>
                        Code. Coffee. Chill. <img src={coffeeIcon} alt="Coffee" className="coffee-icon" />
                    </p>
                </div>

                {/* Project Box*/}
                <div className="box project-box">
                    <p>Projects</p>
                    <a href="#">Portfolio</a>
                    <a href="#">E commerce</a>
                    <a href="#">Figma</a>
                </div>
            </div>
        </div>
    );
}

export default Home;
