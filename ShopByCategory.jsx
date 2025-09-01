import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

const ShopByCategory = () => {
  const categoryImages = [
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/OtUXztbg_8956b6c81e82471cb7a06e0e80a6cb0a.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/sRuq9vB3_2aa7e652f496411785e58306bbdf16e6.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/PcumuwW8_ea2bbb6220204b5e8b76a6638c77ce23.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/oynvjZqh_769251929a71482a818a9012857c3cac.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/5NCXNKVF_1a926720c7a14a398e661c1ead0d9a6e.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/fzTvVXNu_efa887cd3da24426b7aa71b78ab47c60.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/je9jjhxm_ee0b56efb42f4e80adca8eed57550ed1.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/Aw3uPVp3_bcc9d1c21ed04162b93b56251ae07564.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/iGENQ8Q9_8372a9ae60fe443fb54d61a2ba4e1d78.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/Q6jmsade_2bd24c7843c04f59bf19e80e1fa6f348.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/DcQknwoJ_9397027321184462a6a1d72d614c6cdf.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/HBAqQOhX_180e9a69c0cf410a9394a1bec12b56a7.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/6xVuSkOL_e13a64a85ba446ef9aa01622dd07f428.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/C8kApSEo_2ad1d440b4264d0684052895394ac442.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/jhTkxQBF_cf77423874444cbf8f3562910fc0bb9a.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/metj8TlO_2772e0ddd3a44165811ba5243622af87.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/3PFSMmeW_3c5eca2233bd434984c041501ea1ed50.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/GqH0j7KK_9f9b9b299e304ad484dc06722b8e8617.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/ALawaR5s_d2c0740776fe412e943d8d2eca35957d.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/jyHtOlo0_88652eb7e8ea40b6a7a453c2441b419f.jpg",
    "https://assets.myntassets.com/w_163,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/kxeTcAjW_58b35b3c4acd4f04b6f3ca8a80d6aeed.jpg",
  ];
  const fullRows = categoryImages.slice(0, categoryImages.length - 3);
  const lastThree = categoryImages.slice(-3);
  return (
    <div className="text-center mt-5 container">
      {/* Spacer before heading */}
      <div style={{ height: '10px' }}></div>

      {/* Heading Image */}
      <img
        src="https://assets.myntassets.com/w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/JULY/9/KOauov3N_0594c6ba07834c1b8ca455e012ff9bcf.jpg"
        alt="shop-by-category"
        className="img-fluid"
        style={{ maxWidth: '100%', height: 'auto' }}
      />

      {/* Spacer */}
      <div style={{ height: '5px' }}></div>

      {/* Full Rows */}
      <div className="row g-4">
        {fullRows.map((imgSrc, index) => (
          <div key={index} className="col-6 col-md-4 col-lg-2">
            <img
              src={imgSrc}
              alt={`Category ${index + 1}`}
              className="img-fluid rounded zoom-hover"
              style={{ height: '350px', objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>

      {/* Centered Last 3 */}
      <div className="row g-4 justify-content-center mt-3">
        {lastThree.map((imgSrc, index) => (
          <div key={index} className="col-6 col-md-4 col-lg-2">
            <img
              src={imgSrc}
              alt={`Category ${fullRows.length + index + 1}`}
              className="img-fluid rounded zoom-hover"
              style={{ height: '350px', objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
      <style>{
        `.zoom-hover {
  transition: transform 0.3s ease;
}

.zoom-hover:hover {
  transform: scale(1.07);
}
`}</style>
    </div>
  );
};
export default ShopByCategory
