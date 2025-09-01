import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = () => {
    return (
        <footer className="bg-light text-dark pt-5 pb-4 mt-5 shadow-sm">
            <div className="container text-center text-md-start">
                <div className="row text-center text-md-start">

                    <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
                        <h5 className="text-uppercase mb-4 font-weight-bold">Online Shopping</h5>
                        <p><a href="#" className="text-dark text-decoration-none">Men</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">Women</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">Kids</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">Home & Living</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">Beauty</a></p>
                    </div>

                    <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
                        <h5 className="text-uppercase mb-4 font-weight-bold">Customer Policies</h5>
                        <p><a href="#" className="text-dark text-decoration-none">Contact Us</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">FAQ</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">T&C</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">Terms of Use</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">Shipping</a></p>
                    </div>

                    <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
                        <h5 className="text-uppercase mb-4 font-weight-bold">Useful Links</h5>
                        <p><a href="#" className="text-dark text-decoration-none">Blog</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">Careers</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">Site Map</a></p>
                        <p><a href="#" className="text-dark text-decoration-none">Corporate Information</a></p>
                    </div>

                    <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
                        <h5 className="text-uppercase mb-4 font-weight-bold">Keep in Touch</h5>
                        <div className="d-flex gap-3 mb-3 justify-content-center justify-content-md-start">
                            <a href="#"><i className="fa-brands fa-facebook-f social-icon"></i></a>
                            <a href="#"><i className="fab fa-instagram social-icon"></i></a>
                            <a href="#"><i className="fab fa-twitter social-icon"></i></a>
                            <a href="#"><i className="fab fa-youtube social-icon"></i></a>
                        </div>
                        <p>Experience the app on mobile:</p>
                        <div className="d-flex gap-2">
                            <img src="https://constant.myntassets.com/web/assets/img/80cc455a-92d2-4b5c-a038-7da0d92af33f1539674178924-google_play.png" alt="Play Store" width="120" />
                            <img src="https://constant.myntassets.com/web/assets/img/bc5e11ad-0250-420a-ac71-115a57ca35d51539674178941-apple_store.png" alt="App Store" width="120" />
                        </div>
                    </div>
                </div>

                <hr className="my-4" />

                <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">

                    <div className="d-flex align-items-center gap-2">
                        <img
                            src="https://constant.myntassets.com/web/assets/img/6c3306ca-1efa-4a27-8769-3b69d16948741574602902452-original.png"
                            alt="Original Guarantee"
                            width="80"
                        />
                        <b>100% ORIGINAL</b> guarantee for all products at myntra.com
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <img
                            src="https://assets.myntassets.com/assets/images/retaillabs/2023/5/22/becb1b16-86cc-4e78-bdc7-7801c17947831684737106127-Return-Window-image.png"
                            alt="Return Policy"
                            width="80"
                        />
                        <b>Return within 14 days</b> of receiving your order
                    </div>
                    <div className="w-100 mt-2"></div>

                    {/* CENTERED TEXT */}
                    <div className="text-center">
                        <p className="text-uppercase fw-bold fs-4" style={{ color: '#ff3f6c' }}>
                            Made by Ridhi
                        </p>
                    </div>
                </div>
                <style>{` .social-icon{   
                font-weight: bold; 
                 font-size: 20px;
                color: #333;
            cursor: pointer;
        transition: color 0.3s ease; }

         .social-icon:hover{
            color: #ff3e6c;
        }
`}</style>

            </div>
        </footer>
    );
};

export default Footer;
