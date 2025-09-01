import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Topwear from './Topwear';
import { Link } from 'react-router-dom';

const Project = () => {
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary shadow">
                        <div className="container-fluid">
                            <Link className="navbar-brand" href="#">
                                <img src="/myntra-logo.png" alt="Myntra Logo" style={{ height: '60px' }} />
                            </Link>
                            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                                <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
                                    <li className="nav-item dropdown">
                                        <Link className="nav-link "  role="button" data-bs-toggle="dropdown" aria-expanded="false" to="/Topwear">
                                            MEN
                                        </Link>
                                        <ul className="dropdown-menu">
                                            <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
                                            <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                                        </ul>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <Link className="nav-link "  role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            WOMEN
                                        </Link>
                                        <ul className="dropdown-menu">
                                            <li><Link className="dropdown-item" to="/Topwearwomen">Top Wear</Link></li>
                                            <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                                        </ul>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <Link className="nav-link "  role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            KIDS
                                        </Link>
                                        <ul className="dropdown-menu">
                                            <li><Link className="dropdown-item" to="/Topwearkids">Top Wear</Link></li>
                                            <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                                        </ul>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <a className="nav-link " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            HOME
                                        </a>
                                        <ul className="dropdown-menu">
                                            <li><a className="dropdown-item" href="#">Flooring</a></li>
                                            <li><a className="dropdown-item" href="#">Lamps & Lightening</a></li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li><a className="dropdown-item" href="#">Bed Linen & Furnishing</a></li>
                                        </ul>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <a className="nav-link " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            BEAUTY
                                        </a>
                                        <ul className="dropdown-menu">
                                            <li><a className="dropdown-item" href="#">Makeup</a></li>
                                            <li><a className="dropdown-item" href="#">Skincare, Body and Bath</a></li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li><a className="dropdown-item" href="#">Haircare</a></li>
                                        </ul>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <a className="nav-link " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            GENZ
                                        </a>
                                        <ul className="dropdown-menu">
                                            <li><a className="dropdown-item" href="#">Causual Wear</a></li>
                                            <li><a className="dropdown-item" href="#">Ethnic Wear</a></li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li><a className="dropdown-item" href="#">Western Wear</a></li>
                                        </ul>
                                    </li>


                                    {/* 
                            <li className="nav-item">
                                <a className="nav-link disabled" aria-disabled="true">Disabled</a>
                            </li> */}
                                </ul>
                                <form className="d-flex align-items-center mx-auto" style={{ width: "40%", position: "relative" }} role="search">
                                    <input
                                        className="form-control"
                                        type="search"
                                        placeholder="Search for products, brands and more"
                                        aria-label="Search"
                                        style={{
                                            borderRadius: "0px",
                                            paddingLeft: "40px",
                                            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                                        }}
                                    />
                                    <i
                                        className="fa-solid fa-magnifying-glass"
                                        style={{
                                            position: "absolute",
                                            left: "12px",
                                            color: "#888",
                                            fontSize: "18px"
                                        }}
                                    ></i>
                                </form><div className="d-flex align-items-center ms-4 gap-4">
                                    <div className="nav-icon">
                                        <i className="fa-regular fa-user"></i>
                                    </div>
                                    <Link to="/Wishlist" className="nav-icon">
                                        <i className="fa-regular fa-heart"></i>
                                    </Link>
                                    <Link to="/Cart" className="nav-icon">
                                        <i className="fa-solid fa-bag-shopping"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
            </nav>

            <div id="carouselExampleIndicators" className="carousel slide mt-5" data-bs-ride="carousel" data-bs-interval="2000">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="4" aria-label="Slide 5"></button>
                </div>

                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="/Screenshot 2025-07-07 102652.png" className="d-block w-100" alt="Slide 1" />
                    </div>
                    <div className="carousel-item">
                        <img src="/Screenshot 2025-07-07 102722.png" className="d-block w-100" alt="Slide 2" />
                    </div>
                    <div className="carousel-item">
                        <img src="/Screenshot 2025-07-07 102744.png" className="d-block w-100" alt="Slide 3" />
                    </div>
                    <div className="carousel-item">
                        <img src="/Screenshot 2025-07-07 102807.png" className="d-block w-100" alt="Slide 4" />
                    </div>
                    <div className="carousel-item">
                        <img src="/Screenshot 2025-07-07 102854.png" className="d-block w-100" alt="Slide 5" />
                    </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            {/* <div className="carousel-indicators carousel-indicators-bottom">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="4" aria-label="Slide 5"></button>
                </div> */}
            <div className="container-fluid my-4">
                <img
                    src="https://assets.myntassets.com/w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/7/10/7023f123-c462-4f5e-8918-5b8705330ad21752139356863-Sponsor-Strip_1920x100-----1--1-.jpg"
                    alt="Bank Strip Banner"
                    className="img-fluid"
                    style={{ width: '100%', height: 'auto' }}
                />
            </div>

            <div className="container-fluid my-4">
                <img
                    src="https://assets.myntassets.com/w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/7/10/9a7d7fe6-cb25-46a7-89ce-5fad3577ba5a1752150319128-Bank-Strip--3-.gif"
                    alt="Bank Strip Banner"
                    className="img-fluid"
                    style={{ width: '100%', height: 'auto' }}
                />
            </div>


            <style>{`
                .nav-icon i{   
                font-weight: bold; 
                 font-size: 20px;
                color: #333;
            cursor: pointer;
        transition: color 0.3s ease; }

        .nav-icon i:hover{
            color: #ff3e6c;
        }

        .nav-link {
        font-weight: bold;
        position: relative;
        padding-bottom: 8px;
        color: #333;
        text-decoration: none;
    }
    .nav-link::after{
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        width: 0%;
        height: 3px; 
        background-color:rgb(236, 8, 126); 
        transition: width 0.3s ease;
                          }
    .nav-link:hover::after {
        width: 100%;
    }
    .carousel-indicators-bottom {
    position: absolute;
    bottom: 15px;
    left: 50%;
    transform: translateX(-50%);
  }

  .carousel-indicators-bottom button {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    margin: 0 5px;
    background-color: #999;
    border: none;
    transition: background-color 0.3s ease;
  }

  .carousel-indicators-bottom .active {
    background-color: #333;
  }   
    .nav-item.dropdown:hover .dropdown-menu {
    display: block;
    margin-top: 0;
} 
        
        `}</style>
        </div>
    )
}

export default Project
