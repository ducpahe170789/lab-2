import Carousel from 'react-bootstrap/Carousel';

function Banner() {
  return (
    <Carousel style={{ width: '80%', margin: '0 auto' }}>
      <Carousel.Item>
        <img
           className="d-block w-100 carousel-img"
          src="https://hpdecor.vn/wp-content/uploads/2022/05/thiet-ke-shop-quan-ao-nam-1.jpeg"
          alt="First slide"
        />
        <Carousel.Caption>
          <h3>FASHION COLLECTION 2026</h3>
          <p>Discover the latest fashion trends for 2026</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 carousel-img"
          src="https://bizweb.dktcdn.net/100/446/974/files/mlb-vietnam-van-hanh-mall-thien-duong-cho-tin-do-mlb-4.jpg?v=1658913115927"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h3>SUMMER SALE UP TO 50%</h3>
          <p>Enjoy special discount on selected products</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
         className="d-block w-100 carousel-img"
          src="https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2022/03/04011111/ly-giai-su-hap-dan-cua-nhung-bo-quan-ao-den-tu-thuong-hieu-mlb.2.jpg"
          alt="Third slide"
        />
        <Carousel.Caption>
          <h3>NEW ARRIVALS</h3>
          <p>Explore our newest clothing collection</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;