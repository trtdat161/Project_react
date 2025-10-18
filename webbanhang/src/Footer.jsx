import "./Footter.css";
export function Footer() {
  return (
    <>
      {/* <img src="/footer.jpg" alt="img background" id="image" /> */}
      <div className="footer-container">
        <img src="/footer.jpg" alt="img background" id="image" />
        <div className="footer-text">
          <div className="col-md-3">
            <i className="bi bi-shop" style={{ fontSize: "50px" }}></i>
            <p>
              Cửa hàng TechStore Nơi hội tụ các dòng laptop và điện thoại chính
              hãng từ Apple, Samsung, Dell, ASUS, Lenovo...
            </p>
            <a href="http://zalo.me/0374757256" target="_blank">
              <img
                src="/zalo1.jpg"
                alt="zalo"
                style={{ width: "80px", margin: "10px 0 10px -20px" }}
              />
            </a>
            <a href="https://www.facebook.com/tien.at.684342" target="_blank">
              <img src="/fb1.jpg" alt="facebook" style={{ width: "45px" }} />
            </a>
          </div>

          <div className="col-md-3">
            <h5>TechStore là cửa hàng sự lựa chọn hoàn hảo dành cho bạn.</h5>
            <p>
              <i className="bi bi-geo-alt"></i> Khối 4 phường thành nhất, hẻm 6
              Nguyễn Thị Định...
            </p>
            <p>
              <i className="bi bi-phone"></i>{" "}
              <a href="tel:0374757256">0374757256</a>
            </p>
            <p>
              <i className="bi bi-envelope"></i>{" "}
              <a href="mailto:trtdat161@gmail.com">trtdat161@gmail.com</a>
            </p>
          </div>

          <div className="col-md-3">
            <h5>Sản phẩm gần đây</h5>
            <div className="d-flex">
              <img src="/imgfoot.jpg" alt="laptop" className="imgf" />
              <p>
                Laptop màn hình đẹp nhất gọi tên những chiếc máy tính của Apple,
                Lenovo...
              </p>
            </div>
            <div className="d-flex">
              <img src="/imgfoot2.jpg" alt="laptop" className="imgf" />
              <p>
                Kích thước, độ phủ màu, độ sáng trung bình, độ chính xác màu,
                tương phản...
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
