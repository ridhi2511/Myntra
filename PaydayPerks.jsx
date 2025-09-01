import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const PaydayPerks = () => {
  const slides = [
    [
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/0ervOGFo_75dcec34fb2740d2a4d644fe9e7343c1.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/Z9EF93Qh_4f0e4176de784d2bbd5dbc26efe6370d.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/h1jCgyVb_404853ec85db4441976c6fc6d174bd39.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/KbRqJnFr_91bfe0f4c24a4db7b7915ae13f497b6c.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/utV1FJl1_2ae5029d855b43ce8d0f782da242f382.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/Z9EF93Qh_4f0e4176de784d2bbd5dbc26efe6370d.png",
    ],
    [
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/DytOmaLY_c80f863411b8433b95db823d0c29272f.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/VQzpsSke_2bf89e36e53d49fc8835e2c7e1ce0a65.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/AGSIoMeI_6d36cf00a9d84ca399b80c816e5b2f7a.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/4IrSTQq2_8eefe2fa18fd49fe9f250ab7fc366c3b.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/FUUhIf9B_decd7071d3be44429516cc4995c34407.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/S9xqyUJD_097b5426c5094cb8aeee54b2244b2250.png",
    ],
    [
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/IHlI8WRX_22cc9cf87d7346acaa81e95714665e41.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/2cDWixYX_5f12d7aa40ce47d9b3860b093316b6a7.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/WODgxUYD_0f1d75de1d6d4a3597bdf11f9b225106.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/gB5vBVEH_ab01cb9a75934e57b2b6ef82900bc8fe.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/lVr5norO_5a34d51e92074ac8a941d59b682f557b.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/8Xmev6Za_e9db34c801f64acf9e98c639e6cf221b.png",
    ]
  ];
  const slidess = [
[
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/IHlI8WRX_22cc9cf87d7346acaa81e95714665e41.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/2cDWixYX_5f12d7aa40ce47d9b3860b093316b6a7.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/WODgxUYD_0f1d75de1d6d4a3597bdf11f9b225106.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/gB5vBVEH_ab01cb9a75934e57b2b6ef82900bc8fe.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/lVr5norO_5a34d51e92074ac8a941d59b682f557b.png",
        "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/8Xmev6Za_e9db34c801f64acf9e98c639e6cf221b.png",
    ],
    [
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/0ervOGFo_75dcec34fb2740d2a4d644fe9e7343c1.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/Z9EF93Qh_4f0e4176de784d2bbd5dbc26efe6370d.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/h1jCgyVb_404853ec85db4441976c6fc6d174bd39.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/KbRqJnFr_91bfe0f4c24a4db7b7915ae13f497b6c.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/utV1FJl1_2ae5029d855b43ce8d0f782da242f382.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/Z9EF93Qh_4f0e4176de784d2bbd5dbc26efe6370d.png",
    ],
    [
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/DytOmaLY_c80f863411b8433b95db823d0c29272f.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/VQzpsSke_2bf89e36e53d49fc8835e2c7e1ce0a65.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/AGSIoMeI_6d36cf00a9d84ca399b80c816e5b2f7a.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/4IrSTQq2_8eefe2fa18fd49fe9f250ab7fc366c3b.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/FUUhIf9B_decd7071d3be44429516cc4995c34407.png",
      "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/10/S9xqyUJD_097b5426c5094cb8aeee54b2244b2250.png",
    ]
    ];

  return (
    <div className="text-center mt-4">
      {/* Heading Image */}
      <img
        src="https://assets.myntassets.com/w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/6/30/558287ec-d150-42e7-9e6e-3a7f2157c1051751290026080-Payday-Perks--1-.jpg"
        alt="Payday Perks"
        className="img-fluid"
        style={{ maxWidth: '100%', height: 'auto' }}
      />

      <div style={{ height: '30px' }}></div>

      {/* Carousel */}
      <div id="productCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="2000">
        <div className="carousel-inner">
          {slides.map((group, index) => (
            <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={index}>
              <div className="d-flex justify-content-center gap-3 px-4">
                {group.map((imgSrc, idx) => (
                  <div key={idx} className="rounded shadow-sm text-center" style={{ width: '210px', backgroundColor: '#fff' }}>
                    <img
                      src={imgSrc}
                      alt={`slide-${idx}`}
                      className="img-fluid rounded"
                      style={{ height: '260px', objectFit: 'cover', width: '100%' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        {/* <button className="carousel-control-prev" type="button" data-bs-target="#productCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#productCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button> */}

        <div className="carousel-indicators mt-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              data-bs-target="#productCarousel"
              data-bs-slide-to={idx}
              className={idx === 0 ? "active" : ""}
              aria-current={idx === 0 ? "true" : undefined}
              aria-label={`Slide ${idx + 1}`}
            ></button>
          ))}
        </div>
      </div>


      <div style={{ height: '70px' }}></div>

      <div id="productCarousel2" className="carousel slide" data-bs-ride="carousel" data-bs-interval="2000">
        <div className="carousel-inner">
          {slidess.map((group, index) => (
            <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={index}>
              <div className="d-flex justify-content-center gap-3 px-4">
                {group.map((imgSrc, idx) => (
                  <div key={idx} className="rounded shadow-sm text-center" style={{ width: '210px', backgroundColor: '#fff' }}>
                    <img
                      src={imgSrc}
                      alt={`slide-${idx}`}
                      className="img-fluid rounded"
                      style={{ height: '260px', objectFit: 'cover', width: '100%' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        {/* <button className="carousel-control-prev" type="button" data-bs-target="#productCarousel2" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#productCarousel2" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button> */}

        {/* Indicators */}
        <div className="carousel-indicators mt-3">
          {slidess.map((_, idx) => (
            <button
              key={idx}
              type="button"
              data-bs-target="#productCarousel2"
              data-bs-slide-to={idx}
              className={idx === 0 ? "active" : ""}
              aria-current={idx === 0 ? "true" : undefined}
              aria-label={`Slide ${idx + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaydayPerks;
