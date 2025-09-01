import React from 'react';

const RisingStar = () => {
    return (
        <div>
            <div className="container-fluid mt-5">
                <h2 className='heading p-5 fs-1'>RISING STARS</h2>
                <div className="row g-3 p-5">
                    <div className="col-6 col-md-4 col-lg-2">
                        <img src="https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/b17e2c3a-6827-4232-b2c7-1c7a3ed0b9ba1743665081294-image_png2131570976.png" alt="/" className="img" />
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <img src="https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/925ace95-64e1-4692-92c0-826bde3f838b1743664826626-image_png2008444094.png" alt="/" className="img" />
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <img src="https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/08fed317-13c3-4fca-925f-4e3f904adf6e1743664846782-image_png_345798654.png" alt="/" className="img" />
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <img src="https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/9ca117d1-1c90-4217-8615-f5d9a66245251743664924386-image_png676529993.png" alt="/" className="img" />
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <img src="https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/bb80e70c-df47-45e1-a5fa-770846769a7d1743665099089-image_png_852971279.png" alt="/" className="img" />
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <img src="https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/4/3/b3b8e1d5-0b7f-4ac2-988a-e1a2a4b71ef51743664985845-image_png747386139.png" alt="/" className="img" />
                    </div>
                </div>
            </div>

            <style>{`
                .heading {
    
                    font-weight: bold;
                    font-size: 1.75rem;
                    letter-spacing: 20px;
                    color: #2d2d35;
                    text-transform: uppercase;
                    margin-bottom: 1.5rem;
                }
                
                .img {
                    width: 100%;
                    height: 350px;
                    object-fit: cover;
                    border-radius: 4px;
                }

                @media (max-width: 768px) {
                    .img {
                        height: 200px;
                    }
                }
            `}</style>
        </div>
    );
};

export default RisingStar;
