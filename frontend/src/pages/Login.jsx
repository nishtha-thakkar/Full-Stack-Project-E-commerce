import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
    Mail,    // email input
    LockKeyhole, // password input
    Eye,        //to show password
    EyeOff,       // to hide password
    ArrowRight,  // login button
    ShieldCheck,  // security information
    Sparkles         // jwewllery branding
} from "lucide-react";

import { loginUser } from "../components/auth/authSlice";

const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();   // through js to gone one page to another page to user

    // Get login status from Redux
    const { isLoggingIn, loginError } = useSelector(
        (state) => state.auth
    );

    // Store login form data
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    // Show or hide password
    const [showPassword, setShowPassword] = useState(false);

    // Store frontend validation errors
    const [formErrors, setFormErrors] = useState({});

    // Update input values
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

        setFormErrors((previousErrors) => ({
            ...previousErrors,
            [name]: ""
        }));
    };

    // Validate login form
    const validateLoginForm = () => {

        const errors = {};

        if (!formData.email.trim()) {
            errors.email = "Email address is required";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
            // this is regux - regular expression to chcek email format
        ) {
            errors.email = "Enter a valid email address";
        }

        if (!formData.password) {
            errors.password = "Password is required";
        }

        setFormErrors(errors);
        // every error to  save in react state

        return Object.keys(errors).length === 0;

        // to 0 - zero length function returns true
    };

    // Submit login form to backend
    const handleLoginSubmit = async (e) => {

        e.preventDefault();

        if (!validateLoginForm()) {
            return;
        }

        const loginDetails = {
            email: formData.email.trim().toLowerCase(),
            password: formData.password
        };

        try {
            await dispatch(loginUser(loginDetails)).unwrap();
            // .unwrap - redux toolkit na async thunk nu ewsult direct get krva mate thai che , if login fail -direct in error block

            // Redirect to home after successful login
            navigate("/");

        } catch (error) {
            // Error message is already stored in Redux
            console.error("Login failed:", error);
        }
    };

    return (
        <section className="min-h-screen bg-[#FFF8FA] px-4 py-10 sm:px-6 lg:py-16">

            <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

                {/* Left Side - Brand Information */}
                <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#8B2942] via-[#A63B59] to-[#D88A9E] p-12 text-white lg:flex">
                    {/* bg-linear-to-br- left to bottomright gradient */}
                    {/* form,via,to - three colors of gradient */}

                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/20" />
                   
{/* -right-20 -top-20 - circle ne bahar ni baju khase de che */}

                    <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10" />

                    <div className="relative z-10">

                        <div className="mb-12 flex items-center gap-3">
                            <Sparkles size={26} />

                            <span className="font-serif text-3xl tracking-[0.2em]">
                                {/* traccking - letter vache space */}
                                GIVA
                            </span>
                        </div>

                        <h1 className="font-serif text-4xl leading-tight">
                            Welcome Back to Your Sparkle Story.
                        </h1>

                        <p className="mt-6 max-w-sm text-base leading-8 text-rose-50">
                            Sign in to explore your favourite jewellery,
                            manage your shopping bag and discover
                            timeless designs made for every occasion.
                        </p>

                    </div>

                    <div className="relative z-10 space-y-5">

                        <div className="flex items-center gap-3">
                            <ShieldCheck size={22} />
                            <span>Secure Account Access</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <Sparkles size={22} />
                            <span>Discover Your Perfect Sparkle</span>
                        </div>

                    </div>

                </div>

                {/* Right Side - Login Form */}
                <div className="px-6 py-10 sm:px-12 sm:py-14">

                    <div className="mb-9">

                        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B84C68]">
                            Your Jewellery Account
                        </p>

                        <h2 className="font-serif text-3xl font-semibold text-[#8B2942]">
                            Welcome Back
                        </h2>

                        <p className="mt-3 text-sm text-gray-500">
                            Enter your details to sign in to your account.
                        </p>

                    </div>

                    <form
                        onSubmit={handleLoginSubmit}
                        noValidate
                        className="space-y-6"
                    >

                        {/* Email Address */}
                        <div>

                            <label
                                htmlFor="loginEmail"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Email Address
                            </label>

                            <div className="relative">

                                <Mail
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="loginEmail"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    autoComplete="email"
                                    placeholder="Enter your email address"
                                    className="w-full rounded-xl border border-rose-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#8B2942] focus:ring-2 focus:ring-rose-100"
                                />

                            </div>

                            {formErrors.email && (
                                <p className="mt-2 text-xs text-red-500">
                                    {formErrors.email}
                                </p>
                            )}

                        </div>

                        {/* Password */}
                        <div>

                            <label
                                htmlFor="loginPassword"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>

                            <div className="relative">

                                <LockKeyhole
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="loginPassword"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    className="w-full rounded-xl border border-rose-200 bg-white py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[#8B2942] focus:ring-2 focus:ring-rose-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#8B2942]"
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>

                            </div>

                            {formErrors.password && (
                                <p className="mt-2 text-xs text-red-500">
                                    {formErrors.password}
                                </p>
                            )}

                        </div>

                        {/* Backend Login Error */}
                        {loginError && (
                            <p
                                role="alert"
                                className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-600"
                            >
                                {loginError}
                            </p>
                        )}

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={isLoggingIn}
                            className="flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-[#8B2942] to-[#B84C68] px-6 py-4 text-sm font-semibold text-white shadow-md transition hover:from-[#702036] hover:to-[#8B2942] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isLoggingIn ? "Signing In..." : "Sign In"}

                            {!isLoggingIn && <ArrowRight size={18} />}
                        </button>

                        {/* Registration Link */}
                        <p className="text-center text-sm text-gray-600">
                            Don't have an account?{" "}

                            <Link
                                to="/register"
                                className="font-semibold text-[#8B2942] hover:underline"
                            >
                                Create an Account
                            </Link>
                        </p>

                    </form>

                    <p className="mt-10 text-center text-xs text-gray-400">
                        Your account information is handled securely.
                    </p>

                </div>

            </div>

        </section>
    );
};

export default Login;