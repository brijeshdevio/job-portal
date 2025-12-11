import { BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <div className="navbar sticky top-0 w-full px-3 z-50 bg-base-200 shadow-sm border-b border-primary/10">
      <div className="w-full md:w-[90%] mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <BriefcaseBusiness className="text-primary" size={25} />
          <span>Hireo</span>
        </Link>
        <div>
          <Link to="/jobs" className="text-sm btn rounded-full">
            Browse Jobs
          </Link>
          <Link to="/companies" className="text-sm btn rounded-full">
            Companies
          </Link>
        </div>
        <div>
          <Link
            to="/login"
            className="text-sm btn rounded-full btn-outline me-3"
          >
            Login
          </Link>
          <Link to="/signup" className="btn btn-primary rounded-full">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
