import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const AddHotelForm = () => {
  const [locations, setLocations] = useState([]);
  const [hotelUsers, setHotelUsers] = useState([]);

  const [selectedImage1, setSelectedImage1] = useState(null);
  const [selectedImage2, setSelectedImage2] = useState(null);
  const [selectedImage3, setSelectedImage3] = useState(null);

  let navigate = useNavigate();

  // Fetch Locations
  useEffect(() => {
    axios.get("http://localhost:8080/api/location/fetch").then((res) => {
      setLocations(res.data.locations || []);
    });
  }, []);

  // Fetch Hotel Users
  useEffect(() => {
    axios.get("http://localhost:8080/api/user/hotel").then((res) => {
      setHotelUsers(res.data.users || []);
    });
  }, []);

  // Yup Validation Schema
  const validationSchema = Yup.object({
    name: Yup.string().required("Hotel Name is required"),
    description: Yup.string().required("Description is required"),
    locationId: Yup.string().required("Location is required"),
    street: Yup.string().required("Street is required"),
    pincode: Yup.string()
      .matches(/^\d+$/, "Must be a number")
      .required("Pincode is required"),
    emailId: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    pricePerDay: Yup.number()
      .typeError("Must be a number")
      .positive("Must be positive")
      .required("Price per day is required"),
    totalRoom: Yup.number()
      .typeError("Must be a number")
      .positive("Must be positive")
      .integer("Must be an integer")
      .required("Total rooms is required"),
    userId: Yup.string().required("Hotel Admin is required"),
  });

  // Initial Form Values
  const initialValues = {
    name: "",
    description: "",
    locationId: "",
    street: "",
    pincode: "",
    emailId: "",
    pricePerDay: "",
    totalRoom: "",
    userId: "",
  };

  const onSubmit = async (values) => {
    const formData = new FormData();
    formData.append("image1", selectedImage1);
    formData.append("image2", selectedImage2);
    formData.append("image3", selectedImage3);

    for (let key in values) {
      formData.append(key, values[key]);
    }

    try {
      await axios.post("http://localhost:8080/api/hotel/add", formData);
      navigate("/home");
    } catch (err) {
      console.error("Error adding hotel:", err);
    }
  };

  return (
    <div className="mt-2 d-flex aligns-items-center justify-content-center">
      <div className="card form-card border-color custom-bg" style={{ width: "50rem" }}>
        <div className="card-header bg-color custom-bg-text text-center">
          <h5 className="card-title">Add Hotel</h5>
        </div>
        <div className="card-body text-color">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
          >
            {({ setFieldValue }) => (
              <Form className="row g-3">
                {/* Hotel Name */}
                <div className="col-md-6 mb-3">
                  <label><b>Hotel Name</b></label>
                  <Field type="text" name="name" className="form-control" />
                  <ErrorMessage name="name" component="div" className="text-danger" />
                </div>

                {/* Location */}
                <div className="col-md-6 mb-3">
                  <label><b>Location</b></label>
                  <Field as="select" name="locationId" className="form-control">
                    <option value="">Select Location</option>
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>{loc.city}</option>
                    ))}
                  </Field>
                  <ErrorMessage name="locationId" component="div" className="text-danger" />
                </div>

                {/* Description */}
                <div className="col-md-6 mb-3">
                  <label><b>Hotel Description</b></label>
                  <Field as="textarea" name="description" rows="3" className="form-control" />
                  <ErrorMessage name="description" component="div" className="text-danger" />
                </div>

                {/* Hotel Admin */}
                <div className="col-md-6 mb-3">
                  <label><b>Hotel Admin</b></label>
                  <Field as="select" name="userId" className="form-control">
                    <option value="">Select Hotel Admin</option>
                    {hotelUsers.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.firstName} {user.lastName}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="userId" component="div" className="text-danger" />
                </div>

                {/* Email */}
                <div className="col-md-6 mb-3">
                  <label><b>Hotel Email</b></label>
                  <Field type="email" name="emailId" className="form-control" />
                  <ErrorMessage name="emailId" component="div" className="text-danger" />
                </div>

                {/* Price Per Day */}
                <div className="col-md-6 mb-3">
                  <label><b>Price Per Day</b></label>
                  <Field type="number" name="pricePerDay" className="form-control" />
                  <ErrorMessage name="pricePerDay" component="div" className="text-danger" />
                </div>

                {/* Total Room */}
                <div className="col-md-6 mb-3">
                  <label><b>Total Room</b></label>
                  <Field type="number" name="totalRoom" className="form-control" />
                  <ErrorMessage name="totalRoom" component="div" className="text-danger" />
                </div>

                {/* Street */}
                <div className="col-md-6 mb-3">
                  <label><b>Street</b></label>
                  <Field type="text" name="street" className="form-control" />
                  <ErrorMessage name="street" component="div" className="text-danger" />
                </div>

                {/* Pincode */}
                <div className="col-md-6 mb-3">
                  <label><b>Pin Code</b></label>
                  <Field type="text" name="pincode" className="form-control" />
                  <ErrorMessage name="pincode" component="div" className="text-danger" />
                </div>

                {/* Images */}
                <div className="col-md-6 mb-3">
                  <label><b>Select Hotel Image 1</b></label>
                  <input type="file" className="form-control" onChange={(e) => setSelectedImage1(e.target.files[0])} />
                </div>
                <div className="col-md-6 mb-3">
                  <label><b>Select Hotel Image 2</b></label>
                  <input type="file" className="form-control" onChange={(e) => setSelectedImage2(e.target.files[0])} />
                </div>
                <div className="col-md-6 mb-3">
                  <label><b>Select Hotel Image 3</b></label>
                  <input type="file" className="form-control" onChange={(e) => setSelectedImage3(e.target.files[0])} />
                </div>

                {/* Submit */}
                <div className="d-flex aligns-items-center justify-content-center">
                  <button type="submit" className="btn bg-color custom-bg-text col-md-4">
                    Add Hotel
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default AddHotelForm;
