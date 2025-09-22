import { useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const HotelBookingDetail = () => {
  const location = useLocation();
  const booking = location.state;

  const navigate = useNavigate();

  const payAndConfirm = (e) => {
    e.preventDefault();

    const options = {
      key: "rzp_test_9GK5Sx2l9iTV3i", // Replace with your Razorpay key
      amount: booking.totalAmount * 100, // Amount in paise
      currency: "INR",
      name: "Hotel Booking",
      description: `Booking for ${booking.hotelName}`,
      image: "/logo.png", // Optional: Add your brand logo
      handler: function (response) {
        toast.success("Payment Successful!", {
          position: "top-center",
          autoClose: 1000,
        });

        // Now call your backend API
        fetch(
          `http://localhost:8080/api/book/hotel/payment/confirmation?bookingId=${booking.id}`,
          {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
          }
        )
          .then((res) => res.json())
          .then((res) => {
            if (res.responseCode === 0) {
              toast.success(res.responseMessage, {
                position: "top-center",
                autoClose: 1000,
              });
              navigate("/user/hotel/bookings");
            } else {
              toast.error(res.responseMessage || "Something went wrong", {
                position: "top-center",
                autoClose: 1000,
              });
              setTimeout(() => window.location.reload(), 1000);
            }
          })
          .catch((err) => {
            console.error(err);
            toast.error("Server error after payment", {
              position: "top-center",
              autoClose: 1000,
            });
          });
      },
      prefill: {
        name: booking.customerName,
        email: booking.customerEmail || "test@example.com", // add if available
        contact: booking.customerContact,
      },
      notes: {
        bookingId: booking.bookingId,
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div>
      <ToastContainer />
      <div className="d-flex align-items-center justify-content-center ms-5 mt-1 me-5 mb-3">
        <div
          className="card rounded-card h-100 shadow-lg"
          style={{ width: "900px" }}
        >
          <div className="card-body">
            <h3 className="card-title text-color-second text-center">
              Booking Detail
            </h3>
            <div className="d-flex align-items-center justify-content-center">
              <img
                src={`http://localhost:8080/api/hotel/${booking.hotelImage}`}
                className="img-fluid"
                alt="hotel"
                style={{ maxWidth: "250px" }}
              />
            </div>

            {/* Booking Info Rows */}
            <div className="row mt-4">
              <div className="col-md-4">
                <p><b>Hotel Name:</b> {booking.hotelName}</p>
              </div>
              <div className="col-md-4">
                <p><b>Hotel Email:</b> {booking.hotelEmail}</p>
              </div>
              <div className="col-md-4">
                <p><b>Hotel Contact:</b> {booking.hotelContact}</p>
              </div>
            </div>

            <div className="row mt-4">
              <div className="col-md-4">
                <p><b>Booking Id:</b> {booking.bookingId}</p>
              </div>
              <div className="col-md-4">
                <p><b>Customer Name:</b> {booking.customerName}</p>
              </div>
              <div className="col-md-4">
                <p><b>Customer Contact:</b> {booking.customerContact}</p>
              </div>
            </div>

            <div className="row mt-4">
              <div className="col-md-4">
                <p><b>Check In:</b> {booking.checkIn}</p>
              </div>
              <div className="col-md-4">
                <p><b>Check Out:</b> {booking.checkOut}</p>
              </div>
              <div className="col-md-4">
                <p><b>Room No:</b> {booking.hotelRoomId}</p>
              </div>
            </div>

            <div className="row mt-4">
              <div className="col-md-4">
                <p><b>Total Day:</b> {booking.totalDay}</p>
              </div>
              <div className="col-md-4">
                <p><b>Room Price Per Day:</b> ₹{booking.roomPrice}</p>
              </div>
              <div className="col-md-4">
                <p><b>Total Payable Amount:</b> ₹{booking.totalAmount}</p>
              </div>
            </div>

            <div className="d-flex justify-content-center mt-4">
              <input
                type="submit"
                onClick={payAndConfirm}
                className="btn custom-bg bg-color mb-3"
                value="Pay & Confirm Booking"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelBookingDetail;
