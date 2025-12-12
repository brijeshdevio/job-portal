import { Search, MapPin, Bookmark } from "lucide-react";

export function Job() {
  return (
    <div className="min-h-screen bg-base-200">
      <HeaderSection />
      <MainSection />
    </div>
  );
}

/* ------------------ HEADER SECTION ------------------ */

function HeaderSection() {
  return (
    <div className="py-12">
      <h1 className="text-4xl md:text-5xl font-extrabold">
        Find your next <span className="text-primary">dream job</span>
      </h1>
      <p className="mt-2 opacity-70">
        Browse thousands of job openings from top companies.
      </p>

      {/* Search Bar */}
      <div className="mt-8 flex flex-col md:flex-row gap-3 bg-base-100 shadow-lg rounded-full p-4 border border-primary/10">
        <div className="flex items-center bg-base-200 p-3 rounded-full w-full">
          <Search className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Job title or keyword"
            className="input bg-transparent border-none focus:outline-none w-full"
          />
        </div>

        <div className="flex items-center bg-base-200 p-3 rounded-full w-full md:w-72">
          <MapPin className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="City, state, or remote"
            className="input bg-transparent border-none focus:outline-none w-full"
          />
        </div>

        <div className="md:w-auto py-3">
          <button className="btn btn-primary rounded-full">Search</button>
        </div>
      </div>

      {/* Filters Badges */}
      <div className="mt-5 flex flex-wrap gap-3">
        {[
          "All Jobs",
          "Remote",
          "Full-time",
          "Design",
          "Engineering",
          "$100k+",
        ].map((tag, i) => (
          <div
            key={i}
            className={`badge cursor-pointer ${
              i === 0 ? "badge-primary text-primary-content" : "badge-outline"
            }`}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------ MAIN SECTION ------------------ */

function MainSection() {
  return (
    <div className="grid md:grid-cols-3 gap-6 pb-20">
      {/* LEFT (Job List) */}
      <div className="col-span-2">
        <div className="flex justify-between items-center mb-3">
          <p className="text-sm opacity-70">Showing 245 jobs</p>
          <select className="select select-bordered select-sm w-32">
            <option>Newest</option>
            <option>Oldest</option>
            <option>Salary (High)</option>
          </select>
        </div>

        <div className="flex flex-col gap-4">
          {dummyJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>

      {/* RIGHT (Filters + Pro Box) */}
      <div className="space-y-6 hidden md:block">
        <FiltersBox />
        <UpgradeBox />
      </div>
    </div>
  );
}

/* ------------------ JOB CARD ------------------ */

function JobCard({ job }) {
  return (
    <div className="card bg-base-100 shadow rounded-4xl border border-primary/10">
      <div className="card-body">
        <div className="flex flex-wrap justify-start items-start gap-3">
          <div className="w-14 h-14 rounded-lg bg-base-300 flex items-center justify-center text-xl font-bold">
            {job.icon}
          </div>
          <div>
            <h3 className="text-lg font-bold">{job.title}</h3>
            <p className="text-sm opacity-70">{job.company}</p>
          </div>
          <div className="md:ml-auto">
            <p className="text-xs badge badge-ghost mt-1">
              Posted {job.posted}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-2 text-sm">
          <span className="badge badge-outline flex gap-1">
            <MapPin size={14} /> {job.location}
          </span>
          <span className="badge badge-outline">{job.salary}</span>
          <span className="badge badge-outline">{job.type}</span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button className="btn btn-link rounded-full">View Details</button>
          <button className="btn btn-primary rounded-full">Apply Now</button>
          <button className="btn btn-ghost btn-circle">
            <Bookmark size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------ FILTERS BOX ------------------ */

function FiltersBox() {
  return (
    <div className="card bg-base-100 shadow-md p-6 rounded-4xl border border-primary/10">
      <div className="flex justify-between mb-4">
        <h3 className="font-bold">Filters</h3>
        <button className="text-sm text-primary">Clear all</button>
      </div>

      {/* Salary */}
      <p className="mb-2">Salary Range</p>
      <input type="range" min="30000" max="120000" className="range range-sm" />
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>$30k</span>
        <span>$120k+</span>
      </div>

      {/* Experience */}
      <div className="mt-5">
        <p className="mb-2">Experience Level</p>
        <div className="flex flex-wrap gap-2">
          <label className="label cursor-pointer">
            <span className="text-sm">Entry Level</span>
            <input type="radio" name="exp" className="radio radio-sm" />
          </label>

          <label className="label cursor-pointer">
            <span className="text-sm">Mid Level</span>
            <input
              type="radio"
              name="exp"
              className="radio radio-sm"
              defaultChecked
            />
          </label>

          <label className="label cursor-pointer">
            <span className="text-sm">Senior Level</span>
            <input type="radio" name="exp" className="radio radio-sm" />
          </label>
        </div>
      </div>

      {/* Job Type */}
      <div className="mt-5">
        <p className="mb-2">Job Type</p>
        <div className="flex flex-wrap gap-2">
          <label className="label cursor-pointer">
            <span className="text-sm">Full-time</span>
            <input type="checkbox" className="checkbox" defaultChecked />
          </label>

          <label className="label cursor-pointer">
            <span className="text-sm">Freelance / Contract</span>
            <input type="checkbox" className="checkbox" />
          </label>
        </div>
      </div>
    </div>
  );
}

/* ------------------ UPGRADE BOX ------------------ */

function UpgradeBox() {
  return (
    <div className="card bg-primary text-primary-content shadow-md p-6 rounded-4xl">
      <h3 className="text-xl font-bold mb-2">Upgrade to Pro</h3>
      <p className="text-sm mb-4 opacity-90">
        Get seen by top recruiters and unlock premium features.
      </p>
      <button className="btn btn-outline rounded-full">Learn More</button>
    </div>
  );
}

/* ------------------ DUMMY DATA ------------------ */

const dummyJobs = [
  {
    id: 1,
    title: "Senior Product Designer",
    company: "TechFlow Inc.",
    location: "San Francisco, CA",
    salary: "$140k - $180k",
    type: "Full-time",
    posted: "2h ago",
    icon: "🎨",
  },
  {
    id: 2,
    title: "Frontend Engineer (React)",
    company: "Google",
    location: "Remote",
    salary: "$160k - $210k",
    type: "Full-time",
    posted: "5h ago",
    icon: "⚛️",
  },
  {
    id: 3,
    title: "Data Scientist, Analytics",
    company: "Microsoft",
    location: "Seattle, WA",
    salary: "$135k - $170k",
    type: "Contract",
    posted: "1d ago",
    icon: "📊",
  },
  {
    id: 4,
    title: "Marketing Manager",
    company: "Amazon",
    location: "New York, NY",
    salary: "$90k - $120k",
    type: "Full-time",
    posted: "2d ago",
    icon: "💼",
  },
];
