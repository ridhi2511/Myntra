// import React from 'react'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import { Link } from 'react-router-dom';

// const Topwear = () => {
//     // Sample product data (replace with dynamic or API-based data)
//     const products = [
//         {
//             id: 1,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2024/AUGUST/20/6aeV9twn_d1aba4a8bbf24f96aafb2f3e2b6d061f.jpg",
//             brand: "U.S. Polo Assn.",
//             title: "Men Solid Casual Shirt",
//             price: "Rs. 1799",
//             originalPrice: "Rs. 2499",
//             discount: "28% OFF"
//         },
//         {
//             id: 2,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/28727814/2024/4/6/c19682d1-9d4c-4d38-9451-45331bab81851712384125011ManiacMenStripedV-NeckDrop-ShoulderSleevesPocketsT-shirt1.jpg",
//             brand: "HIGHLANDER",
//             title: "Moisture Wicking T-shirt",
//             price: "Rs. 769",
//             originalPrice: "Rs. 1399",
//             discount: "45% OFF",

//         },
//         {
//             id: 3,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/MARCH/21/LyG8y8ss_69bc88bdd2fd494ea3abc06f9fa5b8d1.jpg",
//             brand: "HIGHLANDER",
//             title: "Moisture Wicking T-shirt",
//             price: "Rs. 769",
//             originalPrice: "Rs. 1399",
//             discount: "45% OFF",

//         },
//         {
//             id: 4,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/FEBRUARY/26/sF5mziav_9e8d5dc64b534393823c1b7c0860e596.jpg",
//             brand: "HIGHLANDER",
//             title: "Moisture Wicking T-shirt",
//             price: "Rs. 769",
//             originalPrice: "Rs. 1399",
//             discount: "45% OFF",

//         },
//         {
//             id: 5,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/34725276/2025/7/11/25759fc2-59e8-4fa9-8712-4e8d8ee6cb7c1752226886116-CULT-Men-Purple-Running-Club-Graphic-T-shirt-591175222688547-1.jpg",
//             brand: "HIGHLANDER",
//             title: "Moisture Wicking T-shirt",
//             price: "Rs. 769",
//             originalPrice: "Rs. 1399",
//             discount: "45% OFF",

//         }
//     ]
//     const products1 = [
//         {
//             id: 1,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2024/AUGUST/20/6aeV9twn_d1aba4a8bbf24f96aafb2f3e2b6d061f.jpg",
//             brand: "U.S. Polo Assn.",
//             title: "Men Solid Casual Shirt",
//             price: "Rs. 1799",
//             originalPrice: "Rs. 2499",
//             discount: "28% OFF"
//         },
//         {
//             id: 2,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/28727814/2024/4/6/c19682d1-9d4c-4d38-9451-45331bab81851712384125011ManiacMenStripedV-NeckDrop-ShoulderSleevesPocketsT-shirt1.jpg",
//             brand: "HIGHLANDER",
//             title: "Moisture Wicking T-shirt",
//             price: "Rs. 769",
//             originalPrice: "Rs. 1399",
//             discount: "45% OFF",

//         },
//         {
//             id: 3,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/MARCH/21/LyG8y8ss_69bc88bdd2fd494ea3abc06f9fa5b8d1.jpg",
//             brand: "HIGHLANDER",
//             title: "Moisture Wicking T-shirt",
//             price: "Rs. 769",
//             originalPrice: "Rs. 1399",
//             discount: "45% OFF",

//         },
//         {
//             id: 4,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/FEBRUARY/26/sF5mziav_9e8d5dc64b534393823c1b7c0860e596.jpg",
//             brand: "HIGHLANDER",
//             title: "Moisture Wicking T-shirt",
//             price: "Rs. 769",
//             originalPrice: "Rs. 1399",
//             discount: "45% OFF",

//         },
//         {
//             id: 5,
//             image: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/34725276/2025/7/11/25759fc2-59e8-4fa9-8712-4e8d8ee6cb7c1752226886116-CULT-Men-Purple-Running-Club-Graphic-T-shirt-591175222688547-1.jpg",
//             brand: "HIGHLANDER",
//             title: "Moisture Wicking T-shirt",
//             price: "Rs. 769",
//             originalPrice: "Rs. 1399",
//             discount: "45% OFF",

//         },]





//     return (
//         <div>
//             <nav className="navbar navbar-expand-lg bg-body-tertiary shadow">
//                 <div className="container-fluid">
//                     <Link className="navbar-brand" href="#">
//                         <img src="/myntra-logo.png" alt="Myntra Logo" style={{ height: '60px' }} />
//                     </Link>
//                     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//                         <span className="navbar-toggler-icon"></span>
//                     </button>
//                     <div className="collapse navbar-collapse" id="navbarSupportedContent">
//                         <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
//                             <li className="nav-item dropdown">
//                                 <Link className="nav-link " role="button" data-bs-toggle="dropdown" aria-expanded="false" to="/Topwear">
//                                     MEN
//                                 </Link>
//                                 <ul className="dropdown-menu">
//                                     <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
//                                     <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
//                                     <li><hr className="dropdown-divider" /></li>
//                                     <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
//                                 </ul>
//                             </li>
//                             <li className="nav-item dropdown">
//                                 <a className="nav-link " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                                     WOMEN
//                                 </a>
//                                 <ul className="dropdown-menu">
//                                     <li><a className="dropdown-item" href="#">Top Wear</a></li>
//                                     <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
//                                     <li><hr className="dropdown-divider" /></li>
//                                     <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
//                                 </ul>
//                             </li>
//                             <li className="nav-item dropdown">
//                                 <a className="nav-link " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                                     KIDS
//                                 </a>
//                                 <ul className="dropdown-menu">
//                                     <li><a className="dropdown-item" href="#">Top Wear</a></li>
//                                     <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
//                                     <li><hr className="dropdown-divider" /></li>
//                                     <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
//                                 </ul>
//                             </li>
//                             <li className="nav-item dropdown">
//                                 <a className="nav-link " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                                     HOME
//                                 </a>
//                                 <ul className="dropdown-menu">
//                                     <li><a className="dropdown-item" href="#">Flooring</a></li>
//                                     <li><a className="dropdown-item" href="#">Lamps & Lightening</a></li>
//                                     <li><hr className="dropdown-divider" /></li>
//                                     <li><a className="dropdown-item" href="#">Bed Linen & Furnishing</a></li>
//                                 </ul>
//                             </li>
//                             <li className="nav-item dropdown">
//                                 <a className="nav-link " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                                     BEAUTY
//                                 </a>
//                                 <ul className="dropdown-menu">
//                                     <li><a className="dropdown-item" href="#">Makeup</a></li>
//                                     <li><a className="dropdown-item" href="#">Skincare, Body and Bath</a></li>
//                                     <li><hr className="dropdown-divider" /></li>
//                                     <li><a className="dropdown-item" href="#">Haircare</a></li>
//                                 </ul>
//                             </li>
//                             <li className="nav-item dropdown">
//                                 <a className="nav-link " href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                                     GENZ
//                                 </a>
//                                 <ul className="dropdown-menu">
//                                     <li><a className="dropdown-item" href="#">Causual Wear</a></li>
//                                     <li><a className="dropdown-item" href="#">Ethnic Wear</a></li>
//                                     <li><hr className="dropdown-divider" /></li>
//                                     <li><a className="dropdown-item" href="#">Western Wear</a></li>
//                                 </ul>
//                             </li>


//                             {/* 
//                             <li className="nav-item">
//                                 <a className="nav-link disabled" aria-disabled="true">Disabled</a>
//                             </li> */}
//                         </ul>
//                         <form className="d-flex align-items-center mx-auto" style={{ width: "40%", position: "relative" }} role="search">
//                             <input
//                                 className="form-control"
//                                 type="search"
//                                 placeholder="Search for products, brands and more"
//                                 aria-label="Search"
//                                 style={{
//                                     borderRadius: "0px",
//                                     paddingLeft: "40px",
//                                     boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
//                                 }}
//                             />
//                             <i
//                                 className="fa-solid fa-magnifying-glass"
//                                 style={{
//                                     position: "absolute",
//                                     left: "12px",
//                                     color: "#888",
//                                     fontSize: "18px"
//                                 }}
//                             ></i>
//                         </form><div className="d-flex align-items-center ms-4 gap-4">
//                             <div className="nav-icon">
//                                 <i className="fa-regular fa-user"></i>
//                             </div>
//                             <div className="nav-icon">
//                                 <i className="fa-regular fa-heart"></i>
//                             </div>
//                             <div className="nav-icon">
//                                 <i className="fa-solid fa-bag-shopping"></i>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </nav>
//             <style>{`
//                 .nav-icon i{   
//                 font-weight: bold; 
//                  font-size: 20px;
//                 color: #333;
//             cursor: pointer;
//         transition: color 0.3s ease; }

//         .nav-icon i:hover{
//             color: #ff3e6c;
//         }

//         .nav-link {
//         font-weight: bold;
//         position: relative;
//         padding-bottom: 8px;
//         color: #333;
//         text-decoration: none;
//     }
//     .nav-link::after{
//         content: '';
//         position: absolute;
//         left: 0;
//         bottom: 0;
//         width: 0%;
//         height: 3px; 
//         background-color:rgb(236, 8, 126); 
//         transition: width 0.3s ease;
//                           }
//     .nav-link:hover::after {
//         width: 100%;
//     }
//     .nav-item.dropdown:hover .dropdown-menu {
//     display: block;
//     margin-top: 0;
// } 


//     .card img {
//     transition: transform 0.3s ease;
//   }

//   .card:hover img {
//     transform: scale(1.02);
//   }

//   .card-body {
//     font-size: 14px;
//   }

//   hr {
//     margin-top: 0.5rem;
//     margin-bottom: 0.5rem;
//   }

//   .row.align-items-start {
//     align-items: flex-start !important;
//   }
//     .new-1{
//     margin-top:-500px;
//     }

//     .product-card {
//     overflow: hidden;
// }

// .wishlist-icon {
//     position: absolute;
//     top: 8px;
//     right: 8px;
//     background-color: rgba(255, 255, 255, 0.9);
//     padding: 6px;
//     border-radius: 50%;
//     opacity: 0;
//     transform: translateY(-10px);
//     transition: all 0.3s ease;
//     z-index: 2;
// }

// .product-card:hover .wishlist-icon {
//     opacity: 1;
//     transform: translateY(0);
// }

// .wishlist-icon i {
//     color: #ff3e6c;
//     font-size: 18px;
//     cursor: pointer;
//     transition: transform 0.3s ease;
// }

// .wishlist-icon i:hover {
//     transform: scale(1.2);
// }

// `}</style>

//             <div className="container-fluid">
//                 <div className="row align-items-start">
//                     <FiltersSection />
//                     <div className="col-md-2"></div>
//                     {/* Product Cards */}
//                     <div className="col-md-10">
//                         <div className="row row-cols-2 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-3">
//                             {products.map((product) => (
//                                 <div className="col new-1" key={product.id}>
//                                     <div className="card border-0 h-100 position-relative product-card">
//                                         <img src={product.image} className="card-img-top " alt={product.title} />
//                                         <div className="wishlist-icon">
//                                             <i className="fa-regular fa-heart"></i>
//                                         </div>
//                                         <div className="card-body p-2">
//                                             <h6 className="fw-bold mb-1">{product.brand}</h6>
//                                             <p className="text-muted mb-1" style={{ fontSize: "14px" }}>{product.title}</p>
//                                             <div className="fw-semibold">
//                                                 <span className="text-dark me-2">{product.price}</span>
//                                                 <span className="text-decoration-line-through text-muted me-2" style={{ fontSize: "13px" }}>{product.originalPrice}</span>
//                                                 <span className="text-danger" style={{ fontSize: "13px" }}>{product.discount}</span>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}
//                             {/*  */}

//                         </div>


//                     </div>
//                     {/* array2 */}

//                 </div>
//             </div>
//         </div >
//     )
// }
// export default Topwear












// 
import React, { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import FiltersSection from './FilterSection';
import Footer from './Footer'


const Topwear = () => {
    // const [cart, setCart] = useState([]);
    const [cart, setCart] = useState([]);
    //    useEffect(() => {
    //     localStorage.clear();
    //     setCart([]);
    // }, []);
    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("myCart")) || [];
        setCart(storedCart);
    }, []);

    const products = [
        {
            id: 1,
            title: "Raymond",
            subtitle: "Pure Cotton Formal Shirt",
            price: 989,
            originalPrice: 2199,
            discount: "55% OFF",
            rating: 4.7,
            reviews: 98,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2024/NOVEMBER/7/9dZSBMRa_123b15d659594fd985826c770e557886.jpg"
        },
        {
            id: 2,
            title: "Park Avenue",
            subtitle: "Pure Cotton Formal Shirt",
            price: 1214,
            originalPrice: 2699,
            discount: "55% OFF",
            rating: 3.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2024/SEPTEMBER/14/eOF4cO6m_04065a8e061f402996c58b2e7fe9104c.jpg"
        },
        {
            id: 3,
            title: "Van Heusen",
            subtitle: "Slim Fit Casual Shirt",
            price: 998,
            originalPrice: 2495,
            discount: "60% OFF",
            rating: 4.3,
            reviews: 267,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/32193132/2025/1/3/8243634c-0c19-4a5a-890e-aa808dbe19e51735884731052CampusSutraMenStripedPoloCollarRawEdgeT-shirt1.jpg"
        },
        {
            id: 4,
            title: "Highlander",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/14112836/2021/7/1/e40b4b75-45e0-4503-935f-dd6ccaf846fd1625122798222-US-Polo-Assn-Men-White-Cotton-Solid-Round-Neck-Lounge-T-shir-1.jpg"
        },
        {
            id: 1,
            title: "U.S. Polo Assn.",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/MARCH/21/LyG8y8ss_69bc88bdd2fd494ea3abc06f9fa5b8d1.jpg"
        },
        {
            id: 1,
            title: "INVICTUS",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2024/SEPTEMBER/13/q8Tz1MVU_cfd8ed1ebd3448d8ad9a32074020c6ab.jpg"
        },
        {
            id: 1,
            title: "Roadster",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/28137932/2024/3/19/10fa6957-1082-4a8e-a7fa-b28e8a4d7dc11710836900879-NOBERO-Men-Typography-Printed-Applique-T-shirt-2971710836900-7.jpg"
        },
        {
            id: 1,
            title: "Van Heusen",
            subtitle: "Double-Breasted Party Blazer",
            price: 3419,
            originalPrice: 9499,
            discount: "64% OFF",
            rating: 4.2,
            reviews: 9,
            img: "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2025/FEBRUARY/26/sF5mziav_9e8d5dc64b534393823c1b7c0860e596.jpg"
        }
    ];

    const addToCart = (product) => {
        const updatedCart = [...cart, product];
        setCart(updatedCart);
        localStorage.setItem("myCart", JSON.stringify(updatedCart));
        alert(`${product.title} added to Wishlist!`);
    };
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary shadow">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">
                        <img src="/myntra-logo.png" alt="Myntra Logo" style={{ height: '60px' }} />
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
                            <li className="nav-item dropdown">
                                <Link className="nav-link" to="/Topwear" role="button" data-bs-toggle="dropdown">MEN</Link>
                                <ul className="dropdown-menu">
                                    <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
                                    <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                                </ul>
                            </li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">WOMEN</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwearwomen">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                            </ul></li>

                            <li className="nav-item dropdown"><Link className="nav-link" role="button" data-bs-toggle="dropdown">KIDS</Link><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwearkids">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                            </ul></li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">HOME</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                            </ul></li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">BEAUTY</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                            </ul></li>
                            <li className="nav-item dropdown"><a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">GENZ</a><ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Topwear">Top Wear</Link></li>
                                <li><a className="dropdown-item" href="#">Bottom Wear</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Indian and Western Wear</a></li>
                            </ul></li>
                        </ul>
                        <form className="d-flex align-items-center mx-auto" style={{ width: "40%", position: "relative" }} role="search">
                            <input
                                className="form-control" type="search"
                                placeholder="Search for products, brands and more" aria-label="Search"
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
                        </form>
                        <div className="d-flex align-items-center ms-4 gap-4">
                            <div className="nav-icon"><i className="fa-regular fa-user"></i></div>
                            <Link to="/Cart" className="nav-icon"><i className="fa-solid fa-bag-shopping"></i></Link>
                            <Link to="/Wishlist" className="nav-icon position-relative" style={{ textDecoration: "none" }}>
                                <i className="fa-regular fa-heart"></i>
                                {cart.length > 0 && (
                                    <span className="cart-badge">{cart.length}</span>
                                )}
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="container-fluid">
                <div className="row align-items-start">
                    <div className="col-12 mb-3">
                        <h6 className="fw-bold">Men Topwear - <span className="text-muted">967380 items</span>
                        </h6>
                    </div>
                    <FiltersSection />
                    <div className="col-md-2"></div>
                    {/* Product Cards */}
                    <div className="col-md-10">
                        <div className="container my-5">
                            {/* <h2 className="mb-4">Men's Top Wear</h2> */}
                            <div className="row row-cols-1 row-cols-md-4 g-4">
                                {products.map((product) => (
                                    <div className="col" key={product.id}>
                                        <div className="card h-100 position-relative product-card">
                                            <img src={product.img} className="card-img-top" alt={product.title} />
                                            <div className="card-body">
                                                <div className="d-flex align-items-center mb-2">
                                                    <span className="badge bg-success me-2">{product.rating} ★</span>
                                                    <small>({product.reviews})</small>
                                                </div>
                                                <h5 className="card-title">{product.title}</h5>
                                                <p className="card-text">{product.subtitle}</p>
                                                <p className="fw-bold">
                                                    ₹{product.price}{' '}
                                                    <small className="text-muted text-decoration-line-through">₹{product.originalPrice}</small>{' '}
                                                    <span className="text-danger">{product.discount}</span>
                                                </p>
                                                {/* <div className="mb-3">
                                                    <label htmlFor={`size-${products.id}`} className="form-label fw-semibold">Size</label>
                                                    <select
                                                        id={`size-${products.id}`}
                                                        className="form-select"
                                                        onChange={(e) => product.selectedSize = e.target.value}
                                                    >
                                                        <option value="">Select Size</option>
                                                        <option value="S">Small</option>
                                                        <option value="M">Medium</option>
                                                        <option value="L">Large</option>
                                                    </select>
                                                </div> */}

                                                <button className="btn btn-primary w-100 add-to-cart-btn" onClick={() => addToCart(product)}><i className="fa-regular fa-heart"></i> Wishlist</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
            <style>{`
                .nav-icon i{ font-weight: bold; font-size: 20px; color: #333; cursor: pointer; transition: color 0.3s ease; }
                .nav-icon i:hover{ color: #ff3e6c; }
                .nav-link { font-weight: bold; position: relative; padding-bottom: 8px; color: #333; text-decoration: none; }
                .nav-link::after { content: ''; position: absolute; left: 0; bottom: 0; width: 0%; height: 3px; background-color:rgb(236, 8, 126); transition: width 0.3s ease; }
                .nav-link:hover::after { width: 100%; }
                .nav-item.dropdown:hover .dropdown-menu { display: block; margin-top: 0; }
                .cart-badge {
                    position: absolute;
                    top: -8px;
                    right: -10px;
                    background: red;
                    color: white;
                    font-size: 12px;
                    padding: 2px 6px;
                    border-radius: 50%;
                    font-weight: bold;
                }
                 .col-md-10{
                    margin-top:-570px;
                 } 
                    .product-card .add-to-cart-btn {
    display: none;
    transition: all 0.3s ease;
}

.product-card:hover .add-to-cart-btn {
    display: block;
}  
            `}</style>
        </>
    );
};
export default Topwear;