import logo from './images/logo.png';
import './Header.css';
export default function Header(){
    return(
        <div className="header">
            <img src={logo} alt="logo" />
            <h3>Meme generator</h3>
        </div>
    )
}