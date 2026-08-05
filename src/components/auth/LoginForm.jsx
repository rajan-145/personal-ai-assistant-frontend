import { Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { login } from "../../api/auth.api";

import Button from "../common/Button";
import FormError from "../common/FormError";
import InputField from "../common/InputField";
import PasswordField from "../common/PasswordField";

function LoginForm() {
  const navigate = useNavigate();

  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      phoneNumber: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      setServerError("");

      const response = await login(data);

      alert(response.message);

      // TODO:
      // localStorage.setItem("accessToken", response.data.accessToken);

      navigate("/dashboard");
    } catch (error) {
      setServerError(
        error?.response?.data?.message || error.message || "Unable to login.",
      );
    }
  };

  return (
    <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-[#101b2d] p-10 shadow-2xl">
      <h1>
        <span className="text-4xl font-bold text-white">Welcome Back</span>
      </h1>

      <p className="mt-3 text-lg text-slate-400">
        Sign in to continue using your AI Client Agent.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
        <FormError message={serverError} />

        <InputField
          label="Phone Number"
          name="phoneNumber"
          type="tel"
          placeholder="Enter your phone number"
          icon={Phone}
          register={register}
          validation={{
            required: "Phone number is required",
          }}
          errors={errors}
        />

        <PasswordField
          label="Password"
          name="password"
          placeholder="Enter your password"
          register={register}
          validation={{
            required: "Password is required",
          }}
          errors={errors}
        />

        <Button type="submit" loading={isSubmitting}>
          Sign In
        </Button>

        <div className="text-center">
          <span className="text-slate-400">Don't have an account?</span>

          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="ml-2 font-semibold text-teal-400 hover:text-teal-300"
          >
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
