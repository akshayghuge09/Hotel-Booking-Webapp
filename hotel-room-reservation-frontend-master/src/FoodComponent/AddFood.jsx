// import { useState } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import "react-toastify/dist/ReactToastify.css";

// const AddFood = () => {
//   const [foodName, setFoodName] = useState("");
//   const [foodDescription, setFoodDescription] = useState("");
//   const [foodPrice, setFoodPrice] = useState("");

//   let navigate = useNavigate();

//   const saveFood = (e) => {
//     e.preventDefault();

//     // Basic validation
//     if (!foodName.trim() || !foodDescription.trim() || !foodPrice) {
//       toast.error("All fields are required", { position: "top-center" });
//       return;
//     }

//     let data = {
//       foodName,
//       foodDescription,
//       foodPrice: parseFloat(foodPrice),
//     };

//     fetch("http://localhost:8080/api/food/add", {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(data),
//     })
//       .then((result) => result.json())
//       .then((res) => {
//         console.log(res);

//         toast.success("Food item added successfully!", {
//           position: "top-center",
//           autoClose: 3000,
//         });

//         setTimeout(() => {
//           navigate("/home");
//         }, 1500);
//       })
//       .catch((err) => {
//         console.error(err);
//         toast.error("Error adding food item", { position: "top-center" });
//       });
//   };

//   return (
//     <div className="mt-2 d-flex aligns-items-center justify-content-center">
//       <div
//         className="card form-card border-color custom-bg"
//         style={{ width: "25rem" }}
//       >
//         <div className="card-header bg-color text-center custom-bg-text">
//           <h5 className="card-title">Add Food Item</h5>
//         </div>
//         <div className="card-body text-color">
//           <form onSubmit={saveFood}>
//             <div className="mb-3">
//               <label htmlFor="foodName" className="form-label">
//                 <b>Food Name</b>
//               </label>
//               <input
//                 type="text"
//                 className="form-control"
//                 id="foodName"
//                 placeholder="Enter food name..."
//                 value={foodName}
//                 onChange={(e) => setFoodName(e.target.value)}
//               />
//             </div>

//             <div className="mb-3">
//               <label htmlFor="foodDescription" className="form-label">
//                 <b>Food Description</b>
//               </label>
//               <textarea
//                 className="form-control"
//                 id="foodDescription"
//                 rows="3"
//                 placeholder="Enter food description..."
//                 value={foodDescription}
//                 onChange={(e) => setFoodDescription(e.target.value)}
//               />
//             </div>

//             <div className="mb-3">
//               <label htmlFor="foodPrice" className="form-label">
//                 <b>Food Price</b>
//               </label>
//               <input
//                 type="number"
//                 step="0.01"
//                 min="0"
//                 className="form-control"
//                 id="foodPrice"
//                 placeholder="Enter price..."
//                 value={foodPrice}
//                 onChange={(e) => setFoodPrice(e.target.value)}
//               />
//             </div>

//             <input
//               type="submit"
//               className="btn bg-color custom-bg-text"
//               value="Add Food"
//             />
//           </form>
//           <ToastContainer />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddFood;

import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "react-toastify/dist/ReactToastify.css";

const AddFood = () => {
  let navigate = useNavigate();

  // ✅ Yup Validation Schema
  const validationSchema = Yup.object({
    foodName: Yup.string()
      .trim()
      .required("Food name is required"),
    foodDescription: Yup.string()
      .trim()
      .required("Food description is required"),
    foodPrice: Yup.number()
      .typeError("Price must be a number")
      .positive("Price must be greater than zero")
      .required("Price is required"),
  });

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    fetch("http://localhost:8080/api/food/add", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...values,
        foodPrice: parseFloat(values.foodPrice),
      }),
    })
      .then((result) => result.json())
      .then((res) => {
        toast.success("Food item added successfully!", {
          position: "top-center",
          autoClose: 3000,
        });

        resetForm();
        setTimeout(() => {
          navigate("/home");
        }, 1500);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Error adding food item", { position: "top-center" });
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
          <h5 className="card-title">Add Food Item</h5>
        </div>
        <div className="card-body text-color">
          <Formik
            initialValues={{ foodName: "", foodDescription: "", foodPrice: "" }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form>
                {/* Food Name */}
                <div className="mb-3">
                  <label htmlFor="foodName" className="form-label">
                    <b>Food Name</b>
                  </label>
                  <Field
                    type="text"
                    className="form-control"
                    id="foodName"
                    name="foodName"
                    placeholder="Enter food name..."
                  />
                  <div className="text-danger">
                    <ErrorMessage name="foodName" />
                  </div>
                </div>

                {/* Food Description */}
                <div className="mb-3">
                  <label htmlFor="foodDescription" className="form-label">
                    <b>Food Description</b>
                  </label>
                  <Field
                    as="textarea"
                    className="form-control"
                    id="foodDescription"
                    name="foodDescription"
                    rows="3"
                    placeholder="Enter food description..."
                  />
                  <div className="text-danger">
                    <ErrorMessage name="foodDescription" />
                  </div>
                </div>

                {/* Food Price */}
                <div className="mb-3">
                  <label htmlFor="foodPrice" className="form-label">
                    <b>Food Price</b>
                  </label>
                  <Field
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-control"
                    id="foodPrice"
                    name="foodPrice"
                    placeholder="Enter price..."
                  />
                  <div className="text-danger">
                    <ErrorMessage name="foodPrice" />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn bg-color custom-bg-text"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Adding..." : "Add Food"}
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

export default AddFood;
