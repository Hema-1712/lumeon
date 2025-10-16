import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

  // Sample blog data
  const blogs = [
    {
      id: 1,
      title: "Top 5 Must-Have Gadgets for 2025",
      date: "Oct 10, 2025",
      desc: "From smart home assistants to foldable laptops, discover the hottest consumer electronics that will redefine your lifestyle.",
    },
    {
      id: 2,
      title: "How to Choose the Right Smart TV",
      date: "Sep 28, 2025",
      desc: "Confused between 4K, 8K, OLED, and QLED? Here’s a simple guide to pick the perfect Smart TV for your home.",
    },
    {
      id: 3,
      title: "Best Laptops for Students & Professionals",
      date: "Sep 12, 2025",
      desc: "Whether you need high performance for work or budget-friendly options for study, these laptops are top choices.",
    },
    {
      id: 4,
      title: "Smartphones: Flagship vs Budget",
      date: "Aug 30, 2025",
      desc: "Do you really need to spend big on a flagship? Here’s a breakdown of what you get in both flagship and budget smartphones.",
    },
  ];


  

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

  


    <div className="bg-light py-5" style={{ minHeight: "100vh" }}>
      <Container>
        {/* Heading */}
        <h2 className="text-center fw-bold mb-4">Latest Blogs & Articles</h2>
        <p className="text-center text-muted mb-5 w-75 mx-auto">
          Stay updated with the latest news, tips, and insights on consumer electronics.  
          Our experts bring you guides to make the right buying decisions.
        </p>

        {/* Blog Cards */}
        <Row className="g-4">
          {blogs.map((blog) => (
            <Col md={6} lg={4} key={blog.id}>
              <Card className="h-100 shadow-sm rounded">
                <Card.Body>
                  <Card.Subtitle className="mb-2 text-muted">
                    {blog.date}
                  </Card.Subtitle>
                  <Card.Title className="fw-bold">{blog.title}</Card.Title>
                  <Card.Text>{blog.desc}</Card.Text>
                  <Button variant="primary" size="sm">
                    Read More
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
 

     
   <Container className="py-5">
  <h2 className="text-center mb-4">Join Our Team</h2>
  <p className="text-center text-muted mb-5">We are always looking for talented individuals.</p>
  <Row>
    <Col md={6}>
      <Card className="p-4 shadow-sm mb-4">
        <h5>Software Engineer</h5>
        <p>Full-time, Remote/Onsite</p>
        <Button variant="primary">Apply Now</Button>
      </Card>
    </Col>
    <Col md={6}>
      <Card className="p-4 shadow-sm mb-4">
        <h5>Customer Support Executive</h5>
        <p>Full-time, Onsite</p>
        <Button variant="primary">Apply Now</Button>
      </Card>
    </Col>
  </Row>
</Container>

    
    
     
  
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
  
  export default Blog;
  