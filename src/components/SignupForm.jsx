import React from "react";
import "../css/SignupForm.css";
import ErrorIcon from "../assets/icon-error.svg";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";

const schema = z.object({
  firstname: z.string().nonempty("First Name cannot be empty"),
  lastname: z.string().nonempty("Last Name cannot be empty"),
  email: z
  .string()
  .nonempty("Email is required")
  .regex(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
    "Looks like this is not an email"
  ),
  password: z
    .string()
    .nonempty("Password cannot be empty")
    .min(6, "Minimum 6 characters")
});

const SignupForm = () => {
  const [submit, setSubmit] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = () => {
    setSubmit(true);
    reset();

    setTimeout(()=> {
      setSubmit(false);
    }, 2000)
  };

  return (
    <section className="container flex flex-col items-center justify-center md-flex-row">
      <div className="content-section md-w-50 text-center text-white">
        <h1 className="font-semibold mb-15">
          Learn to code by <br /> watching others
        </h1>
        <p>
          See how experienced developers solve problems in real-time. Watching
          scripted tutorials is great, but understanding how developers think is
          invaluable.
        </p>
      </div>

      <div className="form-section md-w-50">
        <h2 className="mb-15 text-center text-white">
          <span>Try it free 7 days </span>then $20/mo. thereafter
        </h2>
        <form className="form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-control mb-15">
            <input
              type="text"
              name=""
              placeholder={errors.firstname ? "" : "First Name"}
              className={`font-semibold ${errors.firstname ? "input-error" : ""}`}
              {...register("firstname")}
            />
            {errors.firstname && (
              <>
                <img src={ErrorIcon} alt="Error Icon" />
                <p className="error-message font-semibold">{errors.firstname.message}</p>
              </>
            )}
          </div>

          <div className="form-control mb-15">
            <input
              type="text"
              name=""
              placeholder={errors.lastname ? "" : "Last Name"}
              className={`font-semibold ${errors.lastname ? "input-error" : ""}`}
              {...register("lastname")}
            />
            {errors.lastname && (
              <>
                <img src={ErrorIcon} alt="Error Icon" />
                <p className="error-message font-semibold">{errors.lastname.message}</p>
              </>
            )}
          </div>

          <div className="form-control mb-15">
            <input
              type="text"
              name=""
              placeholder={errors.email ? "email@example/com" : "Email Address"}
              className={`font-semibold ${errors.email ? "input-error" : ""}`}
              {...register("email")}
            />
            {errors.email && (
              <>
                <img src={ErrorIcon} alt="Error Icon" />
                <p className="error-message font-semibold">{errors.email.message}</p>
              </>
            )}
          </div>

          <div className="form-control mb-15">
            <input
              type="password"
              name=""
              placeholder={errors.password ? "" : "Password"}
              className={`font-semibold ${errors.password ? "input-error" : ""}`}
              {...register("password")}
            />
            {errors.password && (
              <>
                <img src={ErrorIcon} alt="Error Icon" />
                <p className="error-message font-semibold">{errors.password.message}</p>
              </>
            )}
          </div>

          <button type="submit" className="button font-semibold mb-15 text-white">
            Claim your free trial
          </button>

          {submit && (
            <p className="success-message text-center font-semibold mb-15">🎉 Form submitted successfully!</p>
          )}

          <p className="terms text-center">
            By clicking the button, you are agreeing to our{" "}
            <span className="font-semibold">Terms and Services.</span>
          </p>
        </form>
      </div>
    </section>
  );
};

export default SignupForm;