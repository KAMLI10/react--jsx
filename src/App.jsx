import { Container, Card, Row, Col } from "react-bootstrap";
import "./index.css";
import { products } from "./product";

export default function App() {
  const firstName = "Ryme";

  return (
    <Container className="app-container">
      <h1 className="main-title">Our High-Quality Surf Products</h1>
      <Row xs={1} md={2} className="g-4">
        {products.map((product, index) => (
          <Col key={index}>
            <Card className="product-card">
              <Card.Img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <Card.Body>
                <h2 className="product-name">{product.name}</h2>
                <h4 className="product-price">{product.price}</h4>
                <p className="product-description">{product.description}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="greeting">
        {firstName ? (
          <>
            <h3>Hello, {firstName}!</h3>
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=200&q=80"
              alt="waves"
              className="wave-image"
            />
          </>
        ) : (
          <h3>Hello, there!</h3>
        )}
      </div>
    </Container>
  );
}
