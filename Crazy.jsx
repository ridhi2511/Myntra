import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Crazy = () => {
  useEffect(() => {
    const carouselElement = document.querySelector('#productCarousel3');
    if (carouselElement) {
      new window.bootstrap.Carousel(carouselElement, {
        interval: 4000,
        ride: 'carousel',
        pause: false,
        wrap: true,
      });
    }
  }, []);

  const slides3 = [
    [
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/eg0eUlRj_75a274962f6242378cc2c17adf459c7b.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/uN6YsXB5_1a27ffb2e7384b12b69cff9d85e01db5.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/K58MVMxC_3823d0db3637415dbaeb22d096d58076.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/3teGZ00J_1a1cffd1d98a40f4a76a3780f2dee2d1.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/2VEeYaFK_445427c71d484595a45535fa9b8a68e5.png"
    ],
    [
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/7/8/1dae93ce-f7dd-417e-b02e-3ac41e2083f91751954504691-a7c1d7b1-770c-4b19-9d7a-2c45ed0698a2.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/7/8/eac12683-1f01-4f0c-bdc8-3e928ffeeb761751954527774-c99ae84c-fd81-460d-8fde-8f8d30b15496.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/7/8/4a380510-6f25-4e2a-8a85-d01a24b337fc1751954548759-67168905-7661-40b1-9d5a-5bc00cce7d89.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/7/8/85ab8a67-730d-4f4e-b4cd-3fb3478142ca1751954574960-a0ab7a04-5648-4a29-a019-c1d05b8ef7c2.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/7/8/f6e1c5fe-c25a-4249-a7ea-3903574e07151751954603344-image_png_1890314618.png"
    ],
    [
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/q4Kw772Y_34c738999ab94c6b90ff40126a300f9e.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/s2mAN7nT_811823c9ddc24f07bba58987980946a5.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/wN0aZo3K_3cfc78a75a5742cc84ec1a5da26977d3.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/acWf9ilb_7ebd368b1a4a479e9453b6cc1c40f18d.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/A4GYvHrx_10b1c5e9d11e42d3b6ed7cae42e83c51.png"
    ],
    [
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/ByK2Fhac_04a44b52202f44e7a163b5e919226f81.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/7/8/4d6d8fa9-f587-49e0-822f-544a4bef82e21751957612602-71c8c8f0-bb74-46bb-8402-ac9d38be3e3d.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/1koEN8bc_657f670491b44c0d96e65745e9db735c.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/XikYcqEJ_4cc1519181aa4647b43c235a0bc3c0a7.png",
      "https://assets.myntassets.com/w_196,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/3/TT7w5naG_fe3411b00d074941b8cc6ada5d078ec0.png"
    ]
  ];

  return (
    <div className="text-center mt-5">
      <div style={{ height: '60px' }}></div>

      <img
        src="https://assets.myntassets.com/w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/weeDQWl8_801da60d90104b9daa9ab57493ab9cb4.jpg"
        alt="crazy"
        className="img-fluid"
      />

      <div style={{ height: '30px' }}></div>

      <div className="container-fluid px-0">
        <div id="productCarousel3" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            {slides3.map((group, index) => (
              <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={index}>
                <div className="d-flex justify-content-center gap-2 px-0">
                  {group.map((imgSrc, idx) => (
                    <div key={idx} className="text-center" style={{ width: '180px' }}>
                      <img
                        src={imgSrc}
                        alt={`slide-${idx}`}
                        className="img-fluid rounded"
                        style={{
                          height: '450px',
                          objectFit: 'cover',
                          width: '100%',
                          transition: 'transform 0.3s ease',
                        }}
                        onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                        onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="carousel-indicators mt-3">
            {slides3.map((_, idx) => (
              <button
                key={idx}
                type="button"
                data-bs-target="#productCarousel3"
                data-bs-slide-to={idx}
                className={idx === 0 ? "active" : ""}
                aria-current={idx === 0 ? "true" : undefined}
                aria-label={`Slide ${idx + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Crazy;
