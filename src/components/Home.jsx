import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image1 from '../assets/images/m1.webp';
import image2 from '../assets/images/m2.webp';
import image3 from '../assets/images/m3.webp';
import image4 from '../assets/images/m4.webp';
import image5 from '../assets/images/m5.webp';
import image6 from '../assets/images/m6.webp';
import { Container, Row, Col, Card, Button,  Form } from "react-bootstrap";
import { FaTools, FaShippingFast, FaShieldAlt, FaHeadset } from "react-icons/fa";
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/h1.jpg';
import img2 from '../assets/images/h2.jpg';
import img3 from '../assets/images/h3.jpg';
import img4 from '../assets/images/h4.jpg';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
 const categories = ["Smartphones","Laptops","TVs","Audio","Accessories","Fridge"];
  const bestSellers = [
    { name: "Smartphone Vivo12S", price: "₹45,000", img: img1 },
    { name: "Laptop HP", price: "₹80,000", img: img2 },
    { name: "4K OLED TV", price: "₹1,20,000", img: img3 },
    { name: "Wireless Headphones", price: "₹5,500", img: img4 },
  ];

  const testimonials = [
    { name: "Rohit S.", text: "Amazing service and fast delivery!" },
    { name: "Ananya K.", text: "High-quality products at great prices." },
    { name: "Vikram P.", text: "Customer support is very helpful." },
  ];

 const services = [
    {
      icon: <FaShippingFast size={40} className="mb-3 text-primary" />,
      title: "Fast Delivery",
      desc: "Get your electronics delivered to your doorstep quickly and safely.",
    },
    {
      icon: <FaTools size={40} className="mb-3 text-success" />,
      title: "Installation & Setup",
      desc: "Our experts will install and set up your devices hassle-free.",
    },
    {
      icon: <FaShieldAlt size={40} className="mb-3 text-warning" />,
      title: "Warranty Support",
      desc: "We provide reliable warranty services for all products purchased.",
    },
    {
      icon: <FaHeadset size={40} className="mb-3 text-danger" />,
      title: "24/7 Customer Support",
      desc: "Our team is always ready to assist you with queries and issues.",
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

   <div id="manualCarousel" className="carousel slide mt-4 mb-5" data-bs-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src={image1} className="d-block w-100" alt="Slide 1" />
              </div>
              <div className="carousel-item">
                <img src={image2} className="d-block w-100" alt="Slide 2" />
              </div>
              <div className="carousel-item">
                <img src={image3} className="d-block w-100" alt="Slide 3" />
              </div>
              <div className="carousel-item">
                <img src={image4} className="d-block w-100" alt="Slide 3" />
              </div> <div className="carousel-item">
                <img src={image5} className="d-block w-100" alt="Slide 3" />
              </div> <div className="carousel-item">
                <img src={image6} className="d-block w-100" alt="Slide 3" />
              </div>
            </div>
    
            <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
    
            <div className="carousel-indicators">
              <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
              <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
              <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
                            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>
              <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="4"></button>
              <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="5"></button>

            </div>
          </div>
  
     
   
    

 

    <div className="bg-light">
      {/* Hero Section */}
      <div className="bg-warning text-white py-5" >
        <Container className="text-center py-5">
          <h1 className="fw-bold mb-3">Discover the Latest Electronics</h1>
          <p className="mb-4">Smartphones, Laptops, TVs, Audio, Accessories & more</p>
          <Button variant="light" size="lg">Shop Now</Button>
        </Container>
      </div>

      <Container className="py-5">
        {/* Featured Categories */}
        <h2 className="text-center fw-bold mb-4">Shop by Category</h2>
        <Row className="g-4 mb-5">
          {categories.map((cat, i) => (
            <Col md={4} lg={2} key={i}>
              <Card className="text-center shadow-sm p-3">
                <Card.Body>
                  <Card.Title>{cat}</Card.Title>
                  <Link to="/shop" className='btn btn-warning'>Shop Now</Link>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Best Sellers */}
        <h2 className="text-center fw-bold mb-4">Best Sellers</h2>
        <Row className="g-4 mb-5">
          {bestSellers.map((item, i) => (
            <Col md={6} lg={3} key={i}>
              <Card className="shadow-sm p-3">
                <img src={item.img}  alt="electronicimage" className='card-img-top'/>
                <Card.Body>
                  <Card.Title>{item.name}</Card.Title>
                  <Card.Text className="fw-bold">{item.price}</Card.Text>
                  <Button variant="primary" size="sm">Add to Cart</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>



 

    <div className="bg-light py-5">
      <Container>
        <h2 className="text-center fw-bold mb-4">Our Services</h2>
        <p className="text-center text-muted mb-5 w-75 mx-auto">
          We provide a wide range of services to make your experience with electronics seamless and enjoyable.
        </p>

        <Row className="g-4">
          {services.map((service, i) => (
            <Col md={6} lg={3} key={i}>
              <Card className="h-100 text-center p-4 shadow-sm rounded">
                {service.icon}
                <Card.Title className="fw-bold mb-2">{service.title}</Card.Title>
                <Card.Text>{service.desc}</Card.Text>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  

       

        {/* Testimonials */}
        <h2 className="text-center fw-bold mb-4">What Our Customers Say</h2>
        <Row className="g-4 mb-5">
          {testimonials.map((testi, i) => (
            <Col md={4} key={i}>
              <Card className="shadow-sm p-4 text-center">
                <Card.Text>"{testi.text}"</Card.Text>
                <Card.Subtitle className="mt-3 text-muted">- {testi.name}</Card.Subtitle>
              </Card>
            </Col>
          ))}
        </Row>
 <Container className="py-5">
      <h2 className="text-center fw-bold mb-4">Warranty & Returns</h2>
      <Row className="g-4">
        <Col md={6}>
          <Card className="p-4 shadow-sm">
            <Card.Title>Warranty Policy</Card.Title>
            <Card.Text>
              Most products come with a 1-year warranty. Contact our support with your invoice to claim warranty services.
            </Card.Text>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="p-4 shadow-sm">
            <Card.Title>Return & Exchange</Card.Title>
            <Card.Text>
              Products can be returned within 7 days if unused and in original packaging with all accessories.
            </Card.Text>
          </Card>
        </Col>
      </Row>
    </Container>
        {/* Newsletter */}
        <Card className="p-4 text-center shadow-sm rounded">
          <h4 className="fw-bold mb-3">Subscribe to Our Newsletter</h4>
          <p className="text-muted mb-3">Get updates on latest products and exclusive offers.</p>
          <Form className="d-flex justify-content-center">
            <Form.Control type="email" placeholder="Enter your email" style={{ maxWidth: "300px" }} />
            <Button variant="primary" className="ms-2">Subscribe</Button>
          </Form>
        </Card>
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
  
  export default Home;
  