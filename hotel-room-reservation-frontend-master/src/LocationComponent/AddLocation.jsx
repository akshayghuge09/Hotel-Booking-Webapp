import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "react-toastify/dist/ReactToastify.css";

const AddLocation = () => {
  let navigate = useNavigate();

  // ✅ Yup validation schema
  const validationSchema = Yup.object({
    city: Yup.string()
      .trim()
      .required("City name is required"),
    description: Yup.string()
      .trim()
      .required("Location description is required"),
  });

  // ✅ Formik submit handler
  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    fetch("http://localhost:8080/api/location/add", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    })
      .then((result) => result.json())
      .then((res) => {
        toast.warn(res.responseMessage, {
          position: "top-center",
          autoClose: 5000,
        });
        resetForm();
        navigate("/home");
      })
      .catch((err) => {
        console.error(err);
        toast.error("Error adding location", { position: "top-center" });
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <div className="mt-2 d-flex aligns-items-center justify-content-center">
      <div
        className="card form-card border-color custom-bg"
        style={{ width: "25rem" }}
      >
        <div className="card-header bg-color text-center custom-bg-text">
          <h5 className="card-title">Add Location</h5>
        </div>
        <div className="card-body text-color">
          <Formik
            initialValues={{ city: "", description: "" }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form>
                {/* City */}
                <div className="mb-3">
                  <label htmlFor="city" className="form-label">
                    <b>Location (City)</b>
                  </label>
                  <Field
                    type="text"
                    className="form-control"
                    id="city"
                    name="city"
                    placeholder="Enter city..."
                  />
                  <div className="text-danger">
                    <ErrorMessage name="city" />
                  </div>
                </div>

                {/* Description */}
                <div className="mb-3">
                  <label htmlFor="description" className="form-label">
                    <b>Location Description</b>
                  </label>
                  <Field
                    as="textarea"
                    className="form-control"
                    id="description"
                    name="description"
                    rows="3"
                    placeholder="Enter description..."
                  />
                  <div className="text-danger">
                    <ErrorMessage name="description" />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn bg-color custom-bg-text"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Adding..." : "Add Location"}
                </button>
              </Form>
            )}
          </Formik>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default AddLocation;
