import { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

const UserRegister = () => {
  const [genders, setGenders] = useState([]);
  const [role, setRole] = useState("");

  // Detect role based on URL
  useEffect(() => {
    if (document.URL.indexOf("admin") !== -1) {
      setRole("Admin");
    } else if (document.URL.indexOf("hotel") !== -1) {
      setRole("Hotel");
    } else if (document.URL.indexOf("customer") !== -1) {
      setRole("Customer");
    }
  }, []);

  // Fetch genders
  useEffect(() => {
    const retrieveAllGenders = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/user/gender");
        if (response.data) {
          setGenders(response.data.genders || []);
        }
      } catch (error) {
        console.error("Error fetching genders", error);
      }
    };
    retrieveAllGenders();
  }, []);

  // Validation schema
  const validationSchema = Yup.object({
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    emailId: Yup.string().email("Invalid email format").required("Email is required"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
    sex: Yup.string().required("Gender is required"),
    contact: Yup.string()
      .matches(/^[0-9]{10}$/, "Contact must be 10 digits")
      .required("Contact number is required"),
    age: Yup.number().min(1, "Age must be greater than 0").required("Age is required"),
    street: Yup.string().required("Street is required"),
    city: Yup.string().required("City is required"),
    pincode: Yup.string()
      .matches(/^[0-9]{6}$/, "Pincode must be 6 digits")
      .required("Pincode is required"),
  });

  // Submit handler
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const payload = { ...values, role };
      const response = await fetch("http://localhost:8080/api/user/register", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        toast.success("Registered Successfully!!!", {
          position: "top-center",
          autoClose: 1000,
        });
        resetForm();
      } else {
        toast.error("Registration Failed", {
          position: "top-center",
          autoClose: 1500,
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="mt-2 d-flex aligns-items-center justify-content-center ms-2 me-2 mb-2">
      <div className="card form-card border-color text-color custom-bg" style={{ width: "50rem" }}>
        <div className="card-header bg-color custom-bg-text text-center">
          <h5 className="card-title">Register {role}</h5>
        </div>
        <div className="card-body">
          <Formik
            initialValues={{
              firstName: "",
              lastName: "",
              emailId: "",
              password: "",
              contact: "",
              street: "",
              city: "",
              pincode: "",
              age: "",
              sex: "",
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {() => (
              <Form className="row g-3">
                {/* First Name */}
                <div className="col-md-6 mb-3 text-color">
                  <label className="form-label"><b>First Name</b></label>
                  <Field type="text" name="firstName" className="form-control" />
                  <div className="text-danger"><ErrorMessage name="firstName" /></div>
                </div>

                {/* Last Name */}
                <div className="col-md-6 mb-3 text-color">
                  <label className="form-label"><b>Last Name</b></label>
                  <Field type="text" name="lastName" className="form-control" />
                  <div className="text-danger"><ErrorMessage name="lastName" /></div>
                </div>

                {/* Email */}
                <div className="col-md-6 mb-3 text-color">
                  <label className="form-label"><b>Email Id</b></label>
                  <Field type="email" name="emailId" className="form-control" />
                  <div className="text-danger"><ErrorMessage name="emailId" /></div>
                </div>

                {/* Password */}
                <div className="col-md-6 mb-3">
                  <label className="form-label"><b>Password</b></label>
                  <Field type="password" name="password" className="form-control" />
                  <div className="text-danger"><ErrorMessage name="password" /></div>
                </div>

                {/* Gender */}
                <div className="col-md-6 mb-3 text-color">
                  <label className="form-label"><b>User Gender</b></label>
                  <Field as="select" name="sex" className="form-control">
                    <option value="">Select Gender</option>
                    {genders.map((gender, index) => (
                      <option key={index} value={gender}>{gender}</option>
                    ))}
                  </Field>
                  <div className="text-danger"><ErrorMessage name="sex" /></div>
                </div>

                {/* Contact */}
                <div className="col-md-6 mb-3">
                  <label className="form-label"><b>Contact No</b></label>
                  <Field type="number" name="contact" className="form-control" />
                  <div className="text-danger"><ErrorMessage name="contact" /></div>
                </div>

                {/* Age */}
                <div className="col-md-6 mb-3">
                  <label className="form-label"><b>Age</b></label>
                  <Field type="number" name="age" className="form-control" />
                  <div className="text-danger"><ErrorMessage name="age" /></div>
                </div>

                {/* Street */}
                <div className="col-md-6 mb-3">
                  <label className="form-label"><b>Street</b></label>
                  <Field as="textarea" rows="3" name="street" className="form-control" />
                  <div className="text-danger"><ErrorMessage name="street" /></div>
                </div>

                {/* City */}
                <div className="col-md-6 mb-3">
                  <label className="form-label"><b>City</b></label>
                  <Field type="text" name="city" className="form-control" />
                  <div className="text-danger"><ErrorMessage name="city" /></div>
                </div>

                {/* Pincode */}
                <div className="col-md-6 mb-3">
                  <label className="form-label"><b>Pincode</b></label>
                  <Field type="number" name="pincode" className="form-control" />
                  <div className="text-danger"><ErrorMessage name="pincode" /></div>
                </div>

                {/* Submit */}
                <div className="d-flex aligns-items-center justify-content-center">
                  <button type="submit" className="btn bg-color custom-bg-text col-md-3">
                    Register User
                  </button>
                </div>
                <ToastContainer />
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
