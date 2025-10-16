import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card } from "react-bootstrap";
import image from '../assets/images/a.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



 
  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: '#007BFF' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        LUMEON
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/blog" className="nav-link text-black d-flex align-items-center">Blog</Link>
        </li>
         <li className="nav-item mx-2">
          <Link to="/track" className="nav-link text-black d-flex align-items-center">Track By Order</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-black d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        {/* Cart Icon */}
        <li className="nav-item mx-2 mb-3">
          <Link
            to="/cart"
            className="btn btn-warning fw-bold d-flex align-items-center"
            style={{ fontSize: "1.2rem" }}
          >
            🛒
          </Link>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

  <div className="container mt-5 mb-5">
    <img src={image} alt="electronic image" className='img-fluid' style={{borderRadius:'12px'}}/>
  </div>
  
     
   

    <div className="bg-light py-5" style={{ minHeight: "100vh" }}>
      <Container>
        {/* Page Heading */}
        <h2 className="text-center fw-bold mb-4">About Us</h2>
        <p className="text-center text-muted mb-5 w-75 mx-auto">
          At <strong>Lumeon</strong>, we bring you the latest in consumer electronics,
          from smartphones and laptops to home appliances and accessories. Our mission
          is to make technology accessible, affordable, and reliable for everyone.
        </p>

        <Row className="g-4">
          {/* Our Story */}
          <Col md={4}>
            <Card className="h-100 p-4 shadow-sm rounded">
              <h4 className="fw-bold text-primary mb-3">Our Story</h4>
              <p className="text-muted">
                Founded in 2020, ElectroWorld started with a simple vision — 
                to provide high-quality electronics at competitive prices. 
                Over the years, we’ve grown into a trusted name serving 
                thousands of happy customers worldwide.
              </p>
            </Card>
          </Col>

          {/* Mission */}
          <Col md={4}>
            <Card className="h-100 p-4 shadow-sm rounded">
              <h4 className="fw-bold text-success mb-3">Our Mission</h4>
              <p className="text-muted">
                We aim to empower every customer with technology that makes
                life easier, smarter, and more connected. From everyday gadgets
                to advanced devices, we are committed to innovation and trust.
              </p>
            </Card>
          </Col>

          {/* Vision */}
          <Col md={4}>
            <Card className="h-100 p-4 shadow-sm rounded">
              <h4 className="fw-bold text-warning mb-3">Our Vision</h4>
              <p className="text-muted">
                To be the most customer-centric electronics brand,
                where innovation meets affordability. We envision a
                future where everyone can access world-class technology
                without compromise.
              </p>
            </Card>
          </Col>
        </Row>

        {/* Values Section */}
        <Row className="mt-5">
          <Col>
            <Card className="p-4 shadow-sm rounded">
              <h4 className="fw-bold text-center mb-3">Our Core Values</h4>
              <ul className="list-unstyled text-center text-muted">
                <li>✔ Customer First</li>
                <li>✔ Innovation & Technology</li>
                <li>✔ Trust & Transparency</li>
                <li>✔ Quality at Every Step</li>
              </ul>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
 

    
     
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               LUMEON
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
                            <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>Lumeon &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  