//used to make pages..like homepage, about,contact
//create navbar and link in it
//npm install react-router-dom@6

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Navbar';


const Routers = () => {
    return (
        <div>
            <Navbar />
            <Router>
                <Routes>
                    <Route path="/" element={<h1> Homepage </h1>} />
                    <Route path="/about" element={<h1> Aboutpage </h1>} />
                    <Route path="/contact" element={<h1> Contactpage </h1>} />
                </Routes>
            </Router>
        </div>
    )
}

export default Routers
