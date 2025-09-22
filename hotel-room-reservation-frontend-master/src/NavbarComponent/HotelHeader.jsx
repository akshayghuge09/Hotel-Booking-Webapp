import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const HotelHeader = () => {
  let navigate = useNavigate();

  const user = JSON.parse(sessionStorage.getItem("active-hotel"));
  console.log(user);

  const hotelLogout = () => {
    toast.success("logged out!!!", {
      position: "top-center",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
    sessionStorage.removeItem("active-hotel");
    window.location.reload(true);
    navigate("home");
  };

  return (
    <ul class="navbar-nav ms-auto mb-2 mb-lg-0 me-5">
       <li className="nav-item">
        <Link
          to="/admin/add-facility"
          className="nav-link active"
          aria-current="page"
        >
          <b className="text-light">Add Facility</b>
        </Link>
      </li>
      <li className="nav-item">
        <Link
          to="/admin/add-food"
          className="nav-link active"
          aria-current="page"
        >
          <b className="text-light">Add Food</b>
        </Link>
      </li>
      <li className="nav-item">
        <Link
          to="user/hotel/bookings/all"
          className="nav-link active"
          aria-current="page"
        >
          <b className="text-light">All Booked Hotel</b>
        </Link>
      </li>

      <li class="nav-item">
        <Link
          to=""
          class="nav-link active"
          aria-current="page"
          onClick={hotelLogout}
        >
        <button className="btn btn-danger">Logout</button>  
        </Link>
        <ToastContainer />
      </li>
    </ul>
  );
};

export default HotelHeader;
