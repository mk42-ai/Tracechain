import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../../components/LabeledInput";
import { emailValidation, passwordValidation } from "./constant";
import AuthHeaderToggle from "../../../components/Pages/Auth/AuthHeaderToggle";
import { AppleWhiteIcon, EmailMailIcon, EyeClosedIcon, EyeOpenIcon, GithubIcon, GoogleIcon, LogoIcon, PasswordLockIcon, RadioCheckedIcon, RadioUncheckedIcon } from "../../../components/Icons";

const SignUp = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [emailValid, setEmailValid] = useState(false);
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [passwordValid, setPasswordValid] = useState(false);

    const isFormValid = emailValid && passwordValid && acceptTerms;

    return (
        <div className="flex flex-1 h-full relative overflow-hidden">
            <div className="w-1/2 flex items-center justify-center bg-[#FFFFFF0D] dark:bg-[#FFFFFF0D]">
                <LogoIcon className="w-1/2 md:w-1/3" />
            </div>
            <div className="w-1/2 flex items-center justify-center ">
                <div className="bg-glass w-[475px] p-4 rounded-xl">
                    <div className="flex p-2 items-center justify-between mb-4">
                        <h1 className="text-[24px] font-sohne font-medium leading-6 text-[#FDFDFD] dark:text-[#FDFDFD] truncate">
                            Sign up
                        </h1>
                        <AuthHeaderToggle />
                    </div>
                    <div className="mb-3">
                        <Input
                            id="email"
                            label="Email Address"
                            name="Email Address"
                            placeholder="Email"
                            autocomplete="email"
                            leftIcon={<EmailMailIcon className="text-[#5D5D5D]" />}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            validation={emailValidation}
                            onValidationChange={(valid) => setEmailValid(valid)}
                        />
                    </div>
                    <div className="mb-2">
                        <Input
                            id="password"
                            label="Password"
                            name="Password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            autocomplete="current-password"
                            leftIcon={<PasswordLockIcon className="text-[#5D5D5D]" />}
                            rightIcon={
                                showPassword ? (
                                    <div onClick={() => setShowPassword(false)}>
                                        <EyeClosedIcon className="text-[#5D5D5D]" />
                                    </div>
                                ) : (
                                    <div onClick={() => setShowPassword(true)}>
                                        <EyeOpenIcon className="text-[#5D5D5D]" />
                                    </div>
                                )
                            }
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            validation={passwordValidation}
                            onValidationChange={(valid) => setPasswordValid(valid)}
                        />
                    </div>
                    <div className="mb-4">
                        <span className="text-[14px] font-sohne font-normal leading-6 text-[#8D8D8D] dark:text-[#8D8D8D] truncate">Forgot password?</span>
                    </div>
                    <div className="flex items-center mb-5 cursor-pointer" onClick={() => setAcceptTerms(!acceptTerms)}>
                        <div className="mr-2">
                            {acceptTerms ? (
                                <RadioCheckedIcon className="text-[#66B4CC]" />
                            ) : (
                                <RadioUncheckedIcon className="text-[#66B4CC]" />
                            )}
                        </div>
                        <span className="text-[14px] font-sohne font-normal leading-6 text-[#FDFDFD] dark:text-[#FDFDFD] truncate">
                            By signing up you are accepting our{" "}
                            <span className="underline text-[14px] font-sohne font-normal leading-6 text-[#66B4CC] dark:text-[#66B4CC] truncate">
                                terms and conditions
                            </span>
                        </span>
                    </div>
                    <div className="flex text-center justify-center mb-3">
                        <button
                            onClick={() => navigate("/auth/login")}
                            disabled={!isFormValid}
                            className={`w-full h-12 py-2 mb-4 rounded-md text-[14px] font-sohne font-normal leading-6 text-[#FDFDFD] ${isFormValid ? "bg-[#21A6CF] cursor-pointer" : "bg-[#21A6CF] cursor-not-allowed"
                                }`}
                        >
                            Sign Up
                        </button>
                    </div>
                    <div className="mb-5">
                        <p className="text-[14px] font-sohne font-normal leading-6 text-[#8D8D8D] dark:text-[#8D8D8D] truncate">
                            Already have an account?{" "}
                            <Link to="/auth/login" className="underline text-[14px] font-sohne font-normal leading-6 text-[#66B4CC] dark:text-[#66B4CC] truncate">
                                Login
                            </Link>
                        </p>
                    </div>
                    <div className="flex items-center mb-5">
                        <div className="flex-1 h-px bg-[#282828]"></div>
                        <div className="mx-2">
                            <span className="text-[12px] font-sohne font-normal leading-5 text-[#8D8D8D] dark:text-[#8D8D8D]">
                                Or
                            </span>
                        </div>
                        <div className="flex-1 h-px bg-[#282828]"></div>
                    </div>
                    <div className="flex items-center justify-center">
                        <div className="w-9 h-9 bg-[#282828] rounded-full p-2 mr-5">
                            <AppleWhiteIcon />
                        </div>
                        <div className="w-9 h-9 bg-[#282828] rounded-full p-2 mr-5">
                            <GoogleIcon />
                        </div>
                        <div className="w-9 h-9 bg-[#282828] rounded-full p-2">
                            <GithubIcon />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
