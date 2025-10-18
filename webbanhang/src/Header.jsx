import { Link } from "react-router-dom";
import { Products } from "./Products";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export function Header() {
  const navigato = useNavigate();

  const Options = (evt) => {
    let elm = evt.target.value.toLowerCase().trim();
    const Selecs = Products.filter((tim) => tim.namePr.toLowerCase() === elm); // filter chỉ nên lọc
    if (Selecs.length > 0) {
      navigato(`/Display/${elm}`);
      // với đường dẫn Route có chứa tham số /:tên_bất_kỳ thì ta phải truyền navitage như này(linh hoạt)
    } else {
      alert("không tìm thấy");
    }
  };
  // tìm sp
  const [nhap, setNhap] = useState("");
  const found = () => {
    const tim = Products.filter((tim) =>
      tim.namePr.toLowerCase().includes(nhap.toLowerCase().trim())
    );
    if (tim.length > 0) {
      navigato(`/Display/${nhap}`); // dùng chung trang Display
      // với đường dẫn Route có chứa tham số /:tên_bất_kỳ thì ta phải truyền navitage như này
    } else {
      alert("không tìm thấy");
    }
  };
  return (
    <>
      <div className="container-fluid">
        <div className="row bg-secondary text-light">
          <div className="d-flex justify-content-between align-items-center">
            <h5>chuyên laptop, máy tính bảng, điện thoại</h5>
            <nav className="d-flex">
              <a
                href="http://google.com"
                className="text-light"
                style={{ textDecoration: "none" }}
              >
                <i class="bi bi-house-door"></i>
                Trang chủ
              </a>
              <a
                href="http://google.com"
                className="ms-2 text-light"
                style={{ textDecoration: "none" }}
              >
                Sản phẩm
              </a>
              <a
                href="http://google.com"
                className="ms-2 text-light"
                style={{ textDecoration: "none" }}
              >
                Khuyến mại
              </a>
              <a
                href="http://google.com"
                className="ms-2 text-light"
                style={{ textDecoration: "none" }}
              >
                Tuyển dụng
              </a>
            </nav>
          </div>
        </div>
        <div
          className="row p-4 header d-flex justify-content-center align-items-center"
          style={{ backgroundColor: "rgb(18, 107, 223)", color: "white" }}
        >
          {/* <Link to={"/Home"}> */}
          <div className="col-md-3 d-flex justify-content-center ">
            <Link to={"/"} style={{ textDecoration: "none" }}>
              <div className="d-flex align-items-center">
                <i
                  class="bi bi-cart-dash p-1"
                  style={{ fontSize: "40px", color: "white" }}
                ></i>
                <div>
                  <div>
                    <span
                      style={{
                        fontSize: "30px",
                        fontWeight: "bold",
                        color: "white",
                      }}
                    >
                      POW
                    </span>{" "}
                    <span style={{ color: "yellow" }}>Market</span>
                  </div>
                  <div
                    style={{
                      fontSize: "8px",
                      marginTop: "-10px",
                      color: "white",
                    }}
                  >
                    Mua sản phẩm không lo về giá
                  </div>
                </div>
              </div>
            </Link>
          </div>
          {/* </Link> */}
          <div className="col-md-6">
            <div className="search d-flex justify-content-center">
              <select onChange={Options}>
                <option value="" style={{ textAlign: "center" }}>
                  tùy chọn danh mục
                </option>
                <option value="tablet" style={{ textAlign: "center" }}>
                  máy tính bảng
                </option>
                <option value="lap" style={{ textAlign: "center" }}>
                  laptop
                </option>
                <option value="phone" style={{ textAlign: "center" }}>
                  điện thoại
                </option>
              </select>
              <div className="input-group">
                <input
                  type="search"
                  placeholder="Tìm kiếm"
                  style={{ width: "80%" }}
                  onChange={(evt) => setNhap(evt.target.value)}
                />
                <button onClick={found}>
                  <span className="input-group-text">
                    <i class="bi bi-search"></i>
                  </span>
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div
              className="d-flex justify-content-center align-items-center"
              style={{ border: "1px solid white" }}
            >
              <i class="bi bi-cart-dash me-1" style={{ fontSize: "25px" }}></i>
              <div>giỏ hàng 0</div>
            </div>
          </div>
        </div>
      </div>
      {/* test */}
      {/* test */}
    </>
  );
}
