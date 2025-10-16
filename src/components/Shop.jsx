import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import {  Form, Modal } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/h1.jpg';
import img2 from '../assets/images/h2.jpg';
import img3 from '../assets/images/h3.jpg';
import img4 from '../assets/images/h4.jpg';
import img5 from '../assets/images/h5.jpg';
import img6 from '../assets/images/h6.jpg';
import img7 from '../assets/images/h7.jpg';
import img8 from '../assets/images/h8.jpg';
import img9 from '../assets/images/h9.jpg';
import img10 from '../assets/images/h10.jpg';
import img11 from '../assets/images/h11.jpg';
import img12 from '../assets/images/h12.jpg';
import img13 from '../assets/images/h13.jpg';
import img14 from '../assets/images/h14.jpg';
import img15 from '../assets/images/h15.jpg';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

const offers = [
    {
      title: "Flat 20% Off on Smartphones",
      desc: "Get the latest smartphones at amazing prices. Limited period offer!",
      badge: "HOT",
    },
    {
      title: "Buy 1 Get 1 Free - Accessories",
      desc: "Select accessories come with a Buy 1 Get 1 Free deal. Grab yours now!",
      badge: "NEW",
    },
    {
      title: "Up to 30% Off on Laptops",
      desc: "Upgrade your workstation with our discounted laptops. Hurry, while stocks last!",
      badge: "SALE",
    },
    {
      title: "Home Appliances Mega Sale",
      desc: "Exclusive discounts on TVs, refrigerators, and more. Shop and save today!",
      badge: "HOT",
    },
  ];

 const productsData = [
    { id: 1, name: "Smartphone X200", price: 45000, category: "Smartphones", img: img1 },
    { id: 2, name: "Laptop Pro 15", price: 80000, category: "Laptops", img: img2 },
    { id: 3, name: "4K OLED TV", price: 120000, category: "TVs", img: img3 },
    { id: 4, name: "Wireless Headphones", price: 5500, category: "Audio", img: img4},
    { id: 5, name: "Gaming Mouse", price: 2500, category: "Accessories", img: img5 },
    { id: 6, name: "Smartwatch apple", price: 12000, category: "Smartphones", img: img6 },
    { id: 7, name: "Laptop Acer", price: 70000, category: "Laptops", img: img7 },
    { id: 8, name: "Bluetooth Speaker", price: 3000, category: "Audio", img: img8},
    { id: 9, name: "LG LED Monitor 24\"", price: 9000, category: "Accessories", img: img9 },
    { id: 10, name: "LG Smart TV 55\"", price: 65000, category: "TVs", img: img10 },
        { id: 10, name: "JBL Speaker", price: 5000, category: "Audio", img: img11 },
    { id: 10, name: "Double door fridge LG", price: 96000, category: "Fridge&Machines", img: img12 },
    { id: 10, name: "LG Fridge", price: 16000, category: "Fridge&Machines", img: img13 },
    { id: 10, name: "Samsung Washing Machine Frontload", price: 35000, category: "Fridge&Machines", img: img14 },
    { id: 10, name: "Samsung Washing Machine Topload", price: 39000, category: "Fridge&Machines", img: img15 },

  ];

  const categories = ["All", "Smartphones", "Laptops", "TVs", "Audio", "Accessories","Fridge&Machines"];
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [modalShow, setModalShow] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter & Search
  let filteredProducts = productsData.filter((p) => 
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Sorting
  if (sort === "low") filteredProducts.sort((a, b) => a.price - b.price);
  else if (sort === "high") filteredProducts.sort((a, b) => b.price - a.price);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const displayedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openModal = (product) => {
    setSelectedProduct(product);
    setModalShow(true);
  };
 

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

  

 

    <Container className="py-5">
      <h2 className="text-center fw-bold mb-4">Shop Products</h2>

      {/* Filters */}
      <Row className="mb-4 justify-content-center">
        <Col md={3} className="mb-2">
          <Form.Control
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        <Col md={3} className="mb-2">
          <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((cat, i) => <option key={i}>{cat}</option>)}
          </Form.Select>
        </Col>
        <Col md={3} className="mb-2">
          <Form.Select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Products Grid */}
      <Row className="g-4">
        {displayedProducts.length > 0 ? (
          displayedProducts.map((product) => (
            <Col md={6} lg={4} key={product.id}>
              <Card className="shadow-sm h-100 text-center p-3">
                <Card.Img variant="top" src={product.img} className="mb-3" />
                <Card.Title className="fw-bold">{product.name}</Card.Title>
                <Card.Text className="fw-bold">₹{product.price.toLocaleString()}</Card.Text>
                <Button variant="primary" size="sm" onClick={() => openModal(product)}>
                  Quick View
                </Button>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <p className="text-center text-muted">No products found.</p>
          </Col>
        )}
      </Row>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4">
          {[...Array(totalPages)].map((_, i) => (
            <Button
              key={i}
              variant={currentPage === i + 1 ? "primary" : "outline-primary"}
              className="me-2"
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </Button>
          ))}
        </div>
      )}

      {/* Quick View Modal */}
      <Modal show={modalShow} onHide={() => setModalShow(false)}>
        {selectedProduct && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{selectedProduct.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center">
              <img src={selectedProduct.img} alt={selectedProduct.name} className="img-fluid mb-3" />
              <h5 className="fw-bold">₹{selectedProduct.price.toLocaleString()}</h5>
              <p>Category: {selectedProduct.category}</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setModalShow(false)}>Close</Button>
              <Button variant="primary">Add to Cart</Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </Container>
  


  
    <div className="bg-light py-5">
      <Container>
        <h2 className="text-center fw-bold mb-4">Offers & Promotions</h2>
        <p className="text-center text-muted mb-5 w-75 mx-auto">
          Discover the latest deals, discounts, and special promotions on our electronics.  
          Don’t miss out on these limited-time offers!
        </p>

        <Row className="g-4">
          {offers.map((offer, i) => (
            <Col md={6} lg={3} key={i}>
              <Card className="shadow-sm h-100 p-4 text-center">
                <Badge bg="danger" className="mb-2">{offer.badge}</Badge>
                <Card.Title className="fw-bold">{offer.title}</Card.Title>
                <Card.Text>{offer.desc}</Card.Text>
                <Button variant="primary" size="sm">Shop Now</Button>
              </Card>
            </Col>
          ))}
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
  
  export default Shop;
  