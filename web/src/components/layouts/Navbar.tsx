import { BriefcaseBusiness } from "lucide-react";

export function Navbar() {
  return (
    <div className="navbar sticky top-0 w-full px-3 z-50 bg-base-200 shadow-sm border-b border-primary/10">
      <div className="w-full md:w-[90%] mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-bold text-xl">
          <BriefcaseBusiness className="text-primary" size={25} />
          <span>Hireo</span>
        </a>
        <div>
          <a href="#" className="text-sm btn rounded-full">
            Browse Jobs
          </a>
          <a href="#" className="text-sm btn rounded-full">
            Companies
          </a>
        </div>
        <div>
          <a href="#" className="text-sm btn rounded-full btn-outline me-3">
            Login
          </a>
          <a href="#" className="text-sm btn btn-primary rounded-full">
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
}
