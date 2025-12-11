import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useLogin } from "@/hooks/useAuth";
import type { LoginType } from "@/types";

const formFields = [
  {
    label: "Email Address",
    type: "email",
    name: "email",
    placeholder: "name@company.com",
  },
  {
    label: "Password",
    type: "password",
    name: "password",
    placeholder: "Enter your password",
  },
];

export function Login() {
  const { mutate, isPending } = useLogin();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleClick = () => setIsPasswordVisible(!isPasswordVisible);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    mutate(data as unknown as LoginType);
  };

  return (
    <>
      <div className="card bg-base-100 border border-primary/10 shadow-xl rounded-4xl">
        <div className="card-body gap-4">
          <div>
            <h2 className="text-3xl mb-1">Welcome back!</h2>
            <p className="opacity-70">
              Start your career journey. Track applications and get hired.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            {formFields.map((field) => (
              <div key={field.name} className="flex flex-col gap-1">
                <label htmlFor={field.name}>{field.label}</label>
                <label className="input w-full rounded-full">
                  <input
                    type={isPasswordVisible ? "text" : field.type}
                    name={field.name}
                    id={field.name}
                    placeholder={field.placeholder}
                    autoComplete="off"
                    required
                  />
                  {field.type === "password" && (
                    <button type="button" onClick={handleClick}>
                      {isPasswordVisible ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  )}
                </label>
              </div>
            ))}
            <div className="flex items-center justify-between">
              <label htmlFor="remember-me">
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm mr-2"
                  id="remember-me"
                />
                <span>Remember me</span>
              </label>
              <Link to={"/forgot-password"} className="text-primary underline">
                Forgot Password
              </Link>
            </div>
            <button
              className="btn btn-primary mt-2 rounded-full"
              type="submit"
              disabled={isPending}
            >
              {isPending ? (
                <span className="loading loading-spinner"></span>
              ) : (
                <>
                  <span>Login</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-sm">
              <span className="opacity-70">Don't have an Account?</span>
              <Link to={"/signup"} className="ml-2 underline text-primary">
                Sign up for free
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
