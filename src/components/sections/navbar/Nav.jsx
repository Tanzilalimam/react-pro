import Logo from '../../../assets/img/logo.png'

import '../navbar/nav.css'

let navBar = function(){
    return(
        <>
        <nav className="menu">
            <div className="logo">
                <a href="#">
                    <img src={Logo} alt="logo"/>
                </a>
            </div>
            <ul>
                <li>
                    <a href="#">home</a>
                </li>
                <li>
                    <a href="#">product</a>
                </li>
                <li>
                    <a href="#">pricing</a>
                </li>
                <li>
                    <a href="#">testimony</a>
                </li>
            </ul>
            <button className="cmmn-btn">sign in</button>
        </nav>
        </>
    )
}

export default navBar