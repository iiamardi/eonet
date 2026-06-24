import { TfiLayoutLineSolid } from "react-icons/tfi";

const Header = () => {
  return (
    <header>
        <h1>EONET</h1>
        <TfiLayoutLineSolid className="line" size={50}/>
        <img src="/nasa-logo.svg" alt="" />
    </header>
  )
}

export default Header