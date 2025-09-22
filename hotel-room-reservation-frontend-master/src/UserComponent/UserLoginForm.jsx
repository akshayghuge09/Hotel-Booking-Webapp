import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const UserLoginForm = () => {
  let navigate = useNavigate();

  // Validation schema
  const validationSchema = Yup.object({
    role: Yup.string().required("Please select a role"),
    emailId: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  // Handle login
  const handleLogin = async (values, { setSubmitting, resetForm }) => {
    try {
      const response = await fetch("http://localhost:8080/api/user/login", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const res = await response.json();

      if (res.role === "Admin") {
        sessionStorage.setItem("active-admin", JSON.stringify(res));
      } else if (res.role === "Customer") {
        sessionStorage.setItem("active-customer", JSON.stringify(res));
      } else if (res.role === "Hotel") {
        sessionStorage.setItem("active-hotel", JSON.stringify(res));
      } else {
        toast.error("Invalid role or credentials");
        setSubmitting(false);
        return;
      }

      toast.success("Logged in successfully!!!", {
        position: "top-center",
        autoClose: 2000,
      });

      resetForm();
      navigate("/home");
      window.location.reload(true);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-2 d-flex aligns-items-center justify-content-center">
      <div
        className="card form-card border-color custom-bg"
        style={{ width: "25rem" }}
      >
        <div className="card-header bg-color text-center custom-bg-text">
          <h4 className="card-title">User Login</h4>
        </div>
        <div className="card-body">
          <Formik
            initialValues={{
              role: "",
              emailId: "",
              password: "",
            }}
            validationSchema={validationSchema}
            onSubmit={handleLogin}
          >
            {({ isSubmitting }) => (
              <Form>
                {/* Role */}
                <div className="mb-3 text-color">
                  <label htmlFor="role" className="form-label">
                    <b>User Role</b>
                  </label>
                  <Field as="select" name="role" className="form-control">
                    <option value="">Select Role</option>
                    <option value="Admin">Admin</option>
                    <option value="Customer">Customer</option>
                    <option value="Hotel">Hotel</option>
                  </Field>
                  <div className="text-danger">
                    <ErrorMessage name="role" />
                  </div>
                </div>

                {/* Email */}
                <div className="mb-3 text-color">
                  <label htmlFor="emailId" className="form-label">
                    <b>Email Id</b>
                  </label>
                  <Field
                    type="email"
                    name="emailId"
                    className="form-control"
                  />
                  <div className="text-danger">
                    <ErrorMessage name="emailId" />
                  </div>
                </div>

                {/* Password */}
                <div className="mb-3 text-color">
                  <label htmlFor="password" className="form-label">
                    <b>Password</b>
                  </label>
                  <Field
                    type="password"
                    name="password"
                    className="form-control"
                    autoComplete="on"
                  />
                  <div className="text-danger">
                    <ErrorMessage name="password" />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn bg-color custom-bg-text"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </button>

                <ToastContainer />
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default UserLoginForm;
