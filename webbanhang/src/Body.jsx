import { Link } from "react-router-dom";
import "./body.css";
// props (nhớ export)
export function SanPham({ info }) {
  return (
    <>
      <div key={info.name} className="col-md-2">
        <Link to={"/Details/" + info.name}>
          <img
            src={info.images}
            alt="laptop"
            className="img-fluid"
            style={{ width: "100%", height: "20vh" }}
          />
        </Link>
        <hr />
        <h5 className="text-center">
          <Link to={"/Details/" + info.name} style={{ textDecoration: "none" }}>
            {info.name}
          </Link>
        </h5>
        <div>
          <img
            src="/5sao1.jpg"
            alt="đánh giá"
            className="img-fluid d-block mx-auto"
            width={90}
          />
          <div className="text-center">
            <strong className="text-danger">{info.price}</strong>
          </div>
          <p>{info.text}</p>
        </div>
      </div>
    </>
  );
}
export function Body({ sp }) {
  return (
    <>
      <div className="container bg-light">
        <div className="row">
          <div className="col-md-3">
            <nav className="list-group mt-2">
              <a
                href="https://shoppe.vn"
                className="list-group-item d-flex align-items-center justify-content-between"
              >
                <i class="bi bi-laptop"></i>
                <div className="m-2">laptop Dell</div>
                <span className="bg-danger text-light rounded-2  discount">
                  giảm giá
                </span>
              </a>
              <a
                href="https://shoppe.vn"
                className="list-group-item d-flex align-items-center justify-content-between"
              >
                <i class="bi bi-laptop"></i>
                <div className="m-2">laptop HP</div>
                <span className="bg-danger text-light rounded-2  newest">
                  mới nhất
                </span>
              </a>
              <a
                href="https://shoppe.vn"
                className="list-group-item d-flex align-items-center justify-content-between"
              >
                <i class="bi bi-tablet"></i>
                <div className="m-2">ipad samsung</div>
                <span className="bg-success text-light rounded-2  hot">
                  bán chạy
                </span>
              </a>
              <a
                href="https://shoppe.vn"
                className="list-group-item d-flex align-items-center"
              >
                <i class="bi bi-phone"></i>
                <div className="m-1">iphone 16 pro-max</div>
              </a>
              <a
                href="https://shoppe.vn"
                className="list-group-item d-flex align-items-center"
              >
                <i class="bi bi-wrench-adjustable"></i>
                <div className="m-2">phụ kiên máy tinh</div>
              </a>
            </nav>
          </div>
          <div className="col-md-9">
            <img src="/img.jpg" alt="ảnh" className="img-fluid mt-2" />
          </div>
        </div>
        {/* thanh giá Laptop */}
        <div
          className="row mt-2 bg-info-subtle"
          style={{ border: "1px solid red" }}
        >
          <div className="col-md-12 d-flex justify-content-between align-items-center">
            <h4 className="text-danger">Laptop Gaming</h4>
            <div className="d-flex">
              <strong className="me-3">
                <em className="text-primary">Mức giá:</em>
              </strong>
              <div>5 triệu-7 triệu</div>
              <div className="me-3 ms-3">7 triệu-10 triệu</div>
              <div>10 triệu-15 triệu</div>
              <div className="me-3 ms-2">trên 15 củ khoai lang</div>
              <div>
                <strong>Xem thêm</strong>
              </div>
            </div>
          </div>
        </div>
        {/* hiển thị sản phẩm */}
        <div className="row mt-2 bg-light p-2">
          <div className="col-md-6">
            <img src="/lap.jpg" alt="laptop gaming" className="img-fluid" />
          </div>
          {/* lap 1 */}
          {sp.map((value) => {
            return (
              // <>
              <SanPham info={value} />
              // </>
            );
          })}
          {/* xong phần hiển thị */}
        </div>
      </div>
      {/* text */}
    </>
  );
}
