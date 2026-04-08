import { Link, useNavigate } from "react-router-dom"; // 1. استيراد useNavigate
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";

function SignUp() {
  const navigate = useNavigate(); // 2. تعريف الـ navigate
  const [users, setUsers] = useState([{email: ""},{loggedIn: false}]); // 3. حالة التحميل
  const signupSchema = Yup.object().shape({
    username: Yup.string().min(3, "Too short!").required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string().min(6, "Too short!").required("Required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], "Passwords must match")
      .required("Required"),
  });

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <Formik
        initialValues={{ username: '', email: '', password: '', confirmPassword: '' }}
        validationSchema={signupSchema}
        onSubmit={(values, { setSubmitting }) => {
          // 3. حفظ الإيميل في الـ LocalStorage

      
          setUsers([...users, {email: values.email, loggedIn: false}]);
          localStorage.setItem("users", JSON.stringify(users));
          console.log("User saved to localStorage!");

          // 4. الانتقال لصفحة الـ Login
          navigate("/login");

          setSubmitting(false);
        }}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-2 w-96 bg-white p-4 rounded shadow">
            <h1 className="text-2xl font-bold mb-4 text-center">Sign Up</h1>

            <Field name="username" placeholder="Username" className="border border-gray-300 rounded p-2" />
            <ErrorMessage name="username" component="div" className="text-red-500 text-xs" />

            <Field name="email" type="email" placeholder="Email" className="border border-gray-300 rounded p-2" />
            <ErrorMessage name="email" component="div" className="text-red-500 text-xs" />

            <Field name="password" type="password" placeholder="Password" className="border border-gray-300 rounded p-2" />
            <ErrorMessage name="password" component="div" className="text-red-500 text-xs" />

            <Field name="confirmPassword" type="password" placeholder="Confirm Password" className="border border-gray-300 rounded p-2" />
            <ErrorMessage name="confirmPassword" component="div" className="text-red-500 text-xs" />

            {/* تعطيل الزرار أثناء الإرسال لمنع التكرار */}
            <button 
              className="bg-blue-500 text-white rounded p-2 mt-2 disabled:bg-blue-300" 
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Loading..." : "Sign Up"}
            </button>

            <p className="text-center text-sm mt-2">
              Already have an account? 
              <Link to="/login" className="text-blue-600 ml-1 underline">Login</Link>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default SignUp;