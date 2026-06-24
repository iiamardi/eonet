import { PiInstagramLogoFill} from "react-icons/pi"
import { FaSquareXTwitter, FaYoutube, FaFacebook } from "react-icons/fa6"

const Footer = () => {
  return (
    <footer>
        <div>
            <img src="/nasa-logo.svg" alt="" />
            <h2>National Aeronautics and Space Administration</h2>
            <p>NASA explores the unknown in air and space, innovates for the benefit of humanity, and inspires the world through discovery.</p>
        </div>

        <div className="socials">
            <p>Follow Nasa</p>
            <article>
                <FaFacebook size={30}/>
                <PiInstagramLogoFill size={30}/>
                <FaSquareXTwitter size={30}/>
                <FaYoutube size={30}/>
            </article>
        </div>
    </footer>
  )
}

export default Footer