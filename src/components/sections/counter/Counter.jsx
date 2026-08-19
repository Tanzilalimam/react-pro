import Poster from'../../../assets/img/poster-2.jpg'

import '../counter/counter.css'

let counter = function(){
    return(
        <>
        {/* poster section starts */}
        <section id="poster">
            <div className="container">
                <img src= {Poster} alt="poster" className="poster-img"/>
                <div className="counter-sec">
                    <div className="active-part prt">
                        <h3>2800+</h3>
                        <p>user active</p>
                        <p className="dash">|</p>
                    </div>
                    <div className="trusted-part prt">
                        <h3>520+</h3>
                        <p>trusted by user</p>
                        <p className="dash">|</p>
                    </div>
                    <div className="transaction-part prt">
                        <h3>$180m+</h3>
                        <p>transaction</p>
                    </div>
                </div>
            </div>
        </section>
        {/* poster section ends */}
        </>
    )
}

export default counter