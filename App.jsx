// // import React from 'react'
// //cd ./vite-project/
// //npm run dev

// import Crazy from "./components/Crazy";
// import PaydayPerks from "./components/PaydayPerks"
// import Project from "./components/Project"
// import RisingStar from "./components/RisingStar"
// // index.js or App.js
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import ShopByCategory from "./components/ShopByCategory";
// import Footer from "./components/footer";
// import Ethnicwear from "./components/Ethnicwear";

// // import Redux from './components/Redux'
// // import Revision from './components/Revision'
// // import Usestate from './components/Usestate'
// // import Hwusestate from './components/Hwusestate'
// // //import Useref from './components/Useref'
// // import Usememo from './components/Usememo'
// // import Usecallback from './components/Usecallback'
// // import Usereducer from './components/Usereducer'
// // import { Router } from 'react-router-dom'
// // import Routers from './components/Routers'
// // import Usecontext from './components/Usecontext'

// const App = () => {
//   return (
//     <div>
//       {/*<Usestate/>*/}
//       {/* <Hwusestate/> */}
//       {/* <Usememo/> */}
//       {/* <Useref///> */}
//       {/* <Usecallback/> */}
//       {/* <Usereducer/> */}
//       {/* <Routers/> */}
//       {/* <Usecontext/> */}
//       {/* <Revision/> */}
//       {/* <Redux/> */}
//      <Project/>
//      <RisingStar/>
//      <PaydayPerks/>
//      <Crazy/>
//      <ShopByCategory/>
//      <Footer/>
//      <Ethnicwear/>

//     </div>
//   )
// }

// export default App


import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Project from "./components/Project";
import RisingStar from "./components/RisingStar";
import PaydayPerks from "./components/PaydayPerks";
import Crazy from "./components/Crazy";
import ShopByCategory from "./components/ShopByCategory";

import Topwear from "./components/Topwear";
import Wishlist from './components/Wishlist';
import Topwearwomen from './components/Topwearwomen';
import Topwearkids from './components/Topwearkids';
import Footer from './components/Footer';
import Cart from './components/Cart';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Project />
              <RisingStar />
              <PaydayPerks />
              <Crazy />
              <ShopByCategory />
              <Footer/>
            </>
          }
        />
        <Route path="/Topwear" element={<Topwear />} />
        <Route path="/" element={<Project />} />
        <Route path="/Wishlist" element={<Wishlist />} />
                <Route path="/Topwearwomen" element={<Topwearwomen/>} />
                <Route path="/Topwearkids" element={<Topwearkids/>} />
                <Route path="/Topwearkids" element={<Topwearkids/>} />
                <Route path="/Cart" element={<Cart/>} />

      </Routes>
    </Router>
  );
};

export default App;
