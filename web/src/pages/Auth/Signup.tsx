import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useSignup } from "@/hooks/useAuth";
import type { SignupType } from "@/types";

const formFields = [
  {
    label: "Full Name",
    type: "text",
    name: "name",
    placeholder: "e.g. Alex Johnson",
  },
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
    placeholder: "***********",
  },
];

export function Signup() {
  const { mutate, isPending } = useSignup();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleClick = () => setIsPasswordVisible(!isPasswordVisible);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    mutate(data as unknown as SignupType);
  };

  return (
    <>
      <div className="card bg-base-100 border border-primary/10 shadow-xl rounded-4xl">
        <div className="card-body gap-4">
          <div>
            <h2 className="text-3xl mb-1">Create Account</h2>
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
            <button
              className="btn btn-primary mt-2 rounded-full"
              type="submit"
              disabled={isPending}
            >
              {isPending ? (
                <span className="loading loading-spinner"></span>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-sm">
              <span className="opacity-70">Already have an Account?</span>
              <Link to={"/login"} className="ml-2 underline text-primary">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
      <p className="text-center text-xs opacity-70  max-w-sm mx-auto">
        By clicking "Create Account", you agree to our
        <a className="hover:text-primary underline decoration-dotted" href="#">
          {" "}
          Terms of Service{" "}
        </a>
        and{" "}
        <a className="hover:text-primary underline decoration-dotted" href="#">
          Privacy Policy
        </a>
        .
      </p>
    </>
  );
}
