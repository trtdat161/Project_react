export function Menu() {
  return (
    <>
      <div className="container-fluid">
        <div
          className="row d-flex justify-content-center align-items-center "
          style={{ backgroundColor: "orange", padding: "10px" }}
        >
          <div className="col-md-4">
            <div className="text-light">
              <i class="bi bi-menu-down"></i>
              <span className="m-1">DANH MỤC SẢN PHẨM</span>
              {/*  */}
              <i class="bi bi-arrow-down-short"></i>
              {/*  */}
            </div>
          </div>
          <div className="col-md-8">
            <div className="d-flex justify-content-center">
              <div className="d-flex  align-items-center m-2">
                <i class="bi bi-truck"></i>
                <div className="ms-1">Giao hàng toàn quốc trong 10 ngày</div>
              </div>
              <div className="d-flex m-2">
                <i class="bi bi-repeat"></i>
                <div className="ms-1">Đổi trả hàng trong 10 ngày</div>
              </div>
              <div className="d-flex m-2">
                <i class="bi bi-wrench-adjustable"></i>
                <div className="ms-1">Hỗ trợ sau bảo hành</div>
              </div>
            </div>
          </div>
        </div>
        {/* hiển thị sản phẩm */}
      </div>
    </>
  );
}
