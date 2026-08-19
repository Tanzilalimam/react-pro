import Shade1 from '../../../assets/img/ellipse1.png'
import Shade2 from '../../../assets/img/ellipse2.png'
import Shade3 from '../../../assets/img/ellipse3.png'
import Banner from '../../../assets/img/banner.png'

import '../banner/banner.css'

let banner = function(){
    return(
        <>
        <section id="banner">
        {/* shadow img part starts */}
         <div className="shade-1">
            <img src= {Shade1} alt="shade-1"/>
         </div>
         <div className="shade-2">
            <img src= {Shade2} alt="shade-2"/>
         </div>
         <div className="shade-3">
            <img src= {Shade3} alt="shade-3"/>
         </div>
        {/* shadow img part ends */}
            <div className="container banner-part">
                <div className="part-1">
                    <h1>manage your money with doWith</h1>
                    <p>Only wallet you need to carry that allows making online payment.</p>
                    <div className="banner-btns">
                        <button className="cmmn-btn" type="reset">request demo</button>
                        <button className="cmmn-btn">learn more</button>
                    </div>
                </div>
                <div className="part-2">
                    <img src= {Banner} alt="banner" className="banner-img"/>
                </div>
            </div>
        </section>
        </>
    )
}

export default banner