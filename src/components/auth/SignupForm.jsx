import { Mail, Phone, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { signup } from "../../api/auth.api";

import Button from "../../components/common/Button";
import FormError from "../../components/common/FormError";
import InputField from "../../components/common/InputField";
import PasswordField from "../../components/common/PasswordField";

function SignupForm() {
  const navigate = useNavigate();

  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      setServerError("");

      const payload = {
        name: data.name,
        email: data.email,
        phoneNumber: data.phoneNumber,
        password: data.password,
      };

      const response = await signup(payload);

      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);

      setServerError(
        error?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <FormError message={serverError} />

      <InputField
        label="Full Name"
        name="name"
        placeholder="Enter your full name"
        icon={User}
        register={register}
        errors={errors}
      />

      <InputField
        label="Email Address"
        name="email"
        type="email"
        placeholder="Enter your email"
        icon={Mail}
        register={register}
        errors={errors}
      />

      <InputField
        label="Phone Number"
        name="phoneNumber"
        type="tel"
        placeholder="Enter your phone number"
        icon={Phone}
        register={register}
        errors={errors}
      />

      <PasswordField
        label="Password"
        name="password"
        placeholder="Enter your password"
        register={register}
        validation={{
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters",
          },
        }}
        errors={errors}
      />

      <PasswordField
        label="Confirm Password"
        name="confirmPassword"
        placeholder="Confirm your password"
        register={register}
        validation={{
          required: "Confirm Password is required",
          validate: (value) => value === password || "Passwords do not match",
        }}
        errors={errors}
      />

      <Button type="submit" loading={isSubmitting}>
        Create Account
      </Button>

      <div className="pt-2 text-center">
        <span className="text-slate-400">Already have an account?</span>

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="ml-2 font-semibold text-teal-400 transition hover:text-teal-300"
        >
          Sign In
        </button>
      </div>
    </form>
  );
}

export default SignupForm;
