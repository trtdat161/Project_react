import { Products } from "./Products";
import { Header } from "./Header";
import { useParams } from "react-router-dom";
import "./Detail.css";

export function Details() {
  const { name } = useParams();
  let namesp = Products.find((value) => value.name === name);

  return (
    <>
      {/* hiển thị thanh menu */}
      <Header />
      <div className="container p-4">
        <div className="row">
          <div className="col-md-12 sub-container">
            <div>
              <img
                // nhớ phải có thêm đầy đủ /
                src={"/" + namesp.images}
                alt="image"
                className="img-fluid"
                style={{
                  width: "300px",
                  height: "50vh",
                }}
              />
            </div>
            <div className="content">
              <h4>{namesp.name}</h4>
              <p>{namesp.text}</p>
              <div className="d-flex align-items-center">
                <div className="m-2">
                  5.0
                  <img src="/5sao2.jpg" alt="5 sao" width={70} />
                </div>
                | <div className="m-2">123 Đánh giá</div> |{" "}
                <div className="m-2">154 sod</div>
              </div>
              <h2 className="text-danger  bg-light">{namesp.price}</h2>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
