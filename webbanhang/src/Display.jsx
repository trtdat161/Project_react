import { useParams } from "react-router-dom";
import { Products } from "./Products";
import { Header } from "./Header";
import { useEffect, useState } from "react";
import "./Add.css";

export function Display() {
  const { dplays } = useParams();
  const [them, setThem] = useState(false);
  const [displayList, setDisplayList] = useState([]);

  // filter mỗi khi dplays thay đổi
  useEffect(() => {
    if (!dplays) return;
    const found = Products.filter(
      (e) => e.namePr.toLowerCase().trim() === dplays.toLowerCase().trim()
    );
    setDisplayList(found);
  }, [dplays]);

  // reset thông báo sau khi thêm
  useEffect(() => {
    if (them) {
      const timer = setTimeout(() => setThem(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [them]);

  const Add = () => {
    setThem(true);
  };

  return (
    <>
      <Header />
      <h1 className="text-center bg-success text-white p-3">
        Sản phẩm hiện có
      </h1>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Tên SP</th>
              <th>Thương hiệu</th>
              <th>Hình ảnh</th>
              <th>Giá sản phẩm</th>
              <th>Mô tả sản phẩm</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {displayList.length > 0 ? (
              displayList.map((value) => (
                <tr key={value.namePr}>
                  <td>{value.namePr}</td>
                  <td>{value.name}</td>
                  <td>
                    <img src={value.images} alt="image" className="img-fluid" />
                  </td>
                  <td>{value.price}</td>
                  <td>{value.text}</td>
                  <td>
                    <button onClick={Add} className="btn btn-danger btn-sm">
                      Thêm vào giỏ hàng
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center">
                  Không tìm thấy sản phẩm
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {them && (
        <div className="add">
          <i className="bi bi-check-circle-fill"></i>
          <h3>Đã thêm vào giỏ hàng</h3>
        </div>
      )}
    </>
  );
}
