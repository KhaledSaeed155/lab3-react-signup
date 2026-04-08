import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function Login() {
    const [savedEmail, setSavedEmail] = useState("");
    const navigate = useNavigate();

    // 1. أول ما الصفحة تفتح، نجيب الإيميل من الـ LocalStorage
    useEffect(() => {
        const email = localStorage.getItem("userEmail");
        if (email) {
            setSavedEmail(email);
        }
    }, []);

    const loginSchema = Yup.object().shape({
        email: Yup.string().email("Invalid email").required("Required"),
        password: Yup.string().required("Required"),
    });

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <Formik
                // 2. بنستخدم enableReinitialize عشان لو الـ savedEmail اتغير (بعد ما الـ useEffect تخلص) الفورم يتحدث
                enableReinitialize={true}
                initialValues={{ email: savedEmail, password: '' }}
                validationSchema={loginSchema}
                onSubmit={(values) => {
                    console.log("Login Attempt:", values);

                    // هنا ممكن تتأكد من الباسورد أو تبعت للداتابيز
                    if (values.email === savedEmail && values.password === "123456") {
                        console.log("Login Successful");
                        localStorage.setItem("loggedIn", "true");
                        navigate("/home");
                        
                    }


                }}
            >
                <Form className="flex flex-col gap-2 w-96 bg-white p-4 rounded shadow">
                    <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

                    <Field
                        name="email"
                        type="email"
                        placeholder="Email"
                        className="border border-gray-300 rounded p-2"
                    />
                    <ErrorMessage name="email" component="div" className="text-red-500 text-xs" />

                    <Field
                        name="password"
                        type="password"
                        placeholder="Password"
                        className="border border-gray-300 rounded p-2"
                    />
                    <ErrorMessage name="password" component="div" className="text-red-500 text-xs" />

                    <button className="bg-green-500 text-white rounded p-2 mt-2" type="submit">
                        Login
                    </button>

                    <p className="text-center text-sm mt-2">
                        Don't have an account?
                        <Link to="/signup" className="text-blue-600 ml-1 underline">Sign Up</Link>
                    </p>
                </Form>
            </Formik>
        </div>
    );
}

export default Login;