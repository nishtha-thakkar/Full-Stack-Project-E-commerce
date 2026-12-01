import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    User,  // name input
    Mail,  // email
    Phone,
    Lock,   //pasword
    Eye,    // to show pasword
    EyeOff,  //  to hide password
    ArrowRight,  // registration button
    Gem,           // jewellery branding
    CheckCircle2   // benifits same tick
} from "lucide-react";
import {useDispatch, useSelector} from "react-redux"
import { registerNewUser } from "../components/auth/authSlice";

const Register = () => {
 // register dispatch for callling registration api
    const dispatch = useDispatch();

    // get registration from redux

    const {isRegistering , registrationError , registrationMessage} = useSelector((state) => state.auth)

    // Registration form state
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    // Show / Hide password
    const [showPassword, setShowPassword] = useState(false);  // false means to hide the pasword
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Form validation errors
    const [errors, setErrors] = useState({});  // to get eror from object ,store here

    //    example ::: errors = {
    // name:full name is require}
    // email : enter avalid email address


    // Handle input changes
    const handleChange = (e) => {   // e means event object // to information about input 

        const { name, value } = e.target;

        setFormData((prev) => ({   // prev - previous no form data
            ...prev,  // to handle old values
            [name]: value   // je input change thayu che to update their value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));    // user input run kre tayre old error mesage clear kre che
    };

    // Validate registration form
    const validateForm = () => {

        const newErrors = {};  // to make object of new errors

        if (!formData.name.trim()) {
            newErrors.name = "Full name is required";
        }    // if user put the space so error will come 

        if (!formData.email.trim()) {
            newErrors.email = "Email address is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Enter a valid email address";
        } // first checks that email is not empty
        // then in else if - regular expression means regux thi email no basic format check kre che

        // ex :: pr@gmail.com - valid
        // pgmail.com - invalid

     
        

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }

        // password validation - do not passwordempaty , and 8 character hovajoiee

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        // !== means bne value same nthi

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

        // object keys - (newArrors)- object ni badhi keys nu array bne che
        // joh koi error nthi , length -0 and fun will return true
    };

    // Handle registration submit
    const handleSubmit = async(e) => {

        e.preventDefault();
        
        // stop submission if form validation fails
        if (!validateForm()) {
            return;
        }

        // send only the fields required by bakend

        const registrationDetails = {
            name : formData.name.trim(),
            email : formData.email.trim().toLowerCase(),
            password : formData.password
        };

        // call registration api using redux

        dispatch(registerNewUser(registrationDetails));

        // Backend API integration will be added next.
        // Do not send passwords to console or browser storage.
    };

    return (
        <section className="min-h-screen bg-[#FFF9FA] px-4 py-10 sm:px-6 lg:px-8">

            <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

                {/* Left Side - Jewellery Branding */}

                <div className="relative hidden min-h-full overflow-hidden bg-linear-to-br from-[#702036] via-[#A74460] to-[#D98A9F] p-12 text-white lg:flex lg:flex-col lg:justify-between">

                    {/* Decorative Circles */}

                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20" />

                    <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full border border-white/20" />

                    {/* Brand */}

                    <div className="relative z-10 flex items-center gap-3">

                        <Gem size={34} strokeWidth={1.5} />

                        <h2 className="font-serif text-4xl font-semibold tracking-[0.2em]">
                            GIVA
                        </h2>

                    </div>

                    {/* Main Content */}

                    <div className="relative z-10 py-16">

                        <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-white/30 bg-white/10">

                            <Gem size={52} strokeWidth={1} />

                        </div>

                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-rose-100">
                            A World of Sparkle
                        </p>

                        <h1 className="font-serif text-5xl leading-tight font-semibold">
                            Every Sparkle
                            <br />
                            Tells a Story.
                        </h1>

                        <p className="mt-6 max-w-sm text-base leading-8 text-rose-100">
                            Join our jewellery family and discover timeless
                            designs crafted to celebrate your special moments.
                        </p>

                        {/* Benefits */}

                        <div className="mt-10 space-y-5">

                            <div className="flex items-center gap-3">

                                <CheckCircle2 size={20} />

                                <span>Discover exclusive jewellery collections</span>

                            </div>

                            <div className="flex items-center gap-3">

                                <CheckCircle2 size={20} />

                                <span>Save your favourite jewellery pieces</span>

                            </div>

                            <div className="flex items-center gap-3">

                                <CheckCircle2 size={20} />

                                <span>Enjoy a seamless shopping experience</span>

                            </div>

                        </div>

                    </div>

                    {/* Footer */}

                    <p className="relative z-10 text-sm text-rose-100">
                        Jewellery that celebrates you.
                    </p>

                </div>

                {/* Right Side - Registration Form */}

                <div className="px-5 py-10 sm:px-10 lg:px-12 lg:py-12">

                    {/* Mobile Logo */}

                    <div className="mb-8 flex items-center justify-center gap-2 lg:hidden">

                        <Gem size={28} className="text-[#8B2942]" />

                        <h2 className="font-serif text-3xl font-semibold tracking-[0.2em] text-[#8B2942]">
                            GIVA
                        </h2>

                    </div>

                    {/* Form Heading */}

                    <div className="mb-8">

                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B84C68]">
                            Join Our Family
                        </p>

                        <h2 className="font-serif text-3xl font-semibold text-[#8B2942] sm:text-4xl">
                            Create Account
                        </h2>

                        <p className="mt-3 text-sm text-gray-500">
                            Sign up and begin your jewellery journey with us.
                        </p>

                    </div>

                    {/* Registration Form */}

                    <form onSubmit={handleSubmit} noValidate className="space-y-5">

                        {/* Full Name */}

                        <div>

                            <label
                                htmlFor="name"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Full Name
                            </label>

                            <div className="relative">

                                <User
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    className="w-full rounded-xl border border-rose-100 bg-[#FFF9FA] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#8B2942] focus:ring-2 focus:ring-rose-100"
                                />

                            </div>

                            {errors.name && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.name}
                                </p>
                            )}

                        </div>

                        {/* Email Address */}

                        <div>

                            <label
                                htmlFor="email"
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
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email address"
                                    autoComplete="email"
                                    className="w-full rounded-xl border border-rose-100 bg-[#FFF9FA] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#8B2942] focus:ring-2 focus:ring-rose-100"
                                />

                            </div>

                            {errors.email && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.email}
                                </p>
                            )}

                        </div>

                        {/* Phone Number */}

                        {/* <div>

                            <label
                                htmlFor="phone"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Mobile Number
                            </label>

                            <div className="relative">

                                <Phone
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your mobile number"
                                    autoComplete="tel"
                                    maxLength={10}
                                    className="w-full rounded-xl border border-rose-100 bg-[#FFF9FA] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#8B2942] focus:ring-2 focus:ring-rose-100"
                                />

                            </div>

                            {errors.phone && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.phone}
                                </p>
                            )}

                        </div> */}

                        {/* Password */}

                        <div>

                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>

                            <div className="relative">

                                <Lock
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    // autocomplete - new password lakhvathi chrom ee  new password suggest kre che
                                    className="w-full rounded-xl border border-rose-100 bg-[#FFF9FA] py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[#8B2942] focus:ring-2 focus:ring-rose-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-[#8B2942]"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>

                            </div>

                            {errors.password && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.password}
                                </p>
                            )}

                        </div>

                        {/* Confirm Password */}

                        <div>

                            <label
                                htmlFor="confirmPassword"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Confirm Password
                            </label>

                            <div className="relative">

                                <Lock
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    className="w-full rounded-xl border border-rose-100 bg-[#FFF9FA] py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[#8B2942] focus:ring-2 focus:ring-rose-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-[#8B2942]"
                                >
                                    {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>

                            </div>

                            {errors.confirmPassword && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.confirmPassword}
                                </p>
                            )}

                        </div>

                        {/* {registration success message} */}

                        {registrationMessage &&(
                            <p className="rounded-lg bg-green-50 p-3 text-center text-sm text-green-700">
                                {registrationMessage}
                            </p>
                        )}

                        {/* {registration error message} */}

                        {registrationError && (
                            <p className="rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
                                {registrationError}
                            </p>
                        )}

                        {/* Register Button */}

                        <button
                            type="submit"
                            disabled={isRegistering}
                            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-linear-to-r from-[#8B2942] to-[#B84C68] px-6 py-4 text-sm font-semibold text-white shadow-md transition hover:from-[#702036] hover:to-[#8B2942] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isRegistering ? "Creating Account..." : "Create Account"}

                            {isRegistering && <ArrowRight size={18} />}
                        </button>

                    </form>

                    {/* Login Link */}

                    <p className="mt-7 text-center text-sm text-gray-500">
                        Already have an account?{" "}

                        <Link
                            to="/login"
                            className="font-semibold text-[#8B2942] hover:underline"
                        >
                            Login Here
                        </Link>
                    </p>

                    {/* Footer */}

                    <p className="mt-8 text-center text-xs leading-6 text-gray-400">
                        By creating an account, you agree to our
                        Terms & Conditions and Privacy Policy.
                    </p>

                </div>

            </div>

        </section>
    );
};

export default Register;