import {
  Search,
  Zap,
  MousePointerClick,
  Eye,
  MapPin,
  Clock,
  Briefcase,
} from "lucide-react";

export function Home() {
  return (
    <div className="min-h-screen bg-base-200">
      <Hero />
      <Features />
      <RecentJobs />
    </div>
  );
}

/* -------------------- HERO -------------------- */

function Hero() {
  return (
    <section className="py-20 text-center px-4">
      <h1 className="text-4xl md:text-6xl font-extrabold">
        Your Next Career Move <br />
        <span className="text-primary">Starts Here</span>
      </h1>

      <p className="mt-4 opacity-70 max-w-xl mx-auto">
        Join thousands of professionals finding their dream jobs at top tech
        companies. Simple, fast, and transparent.
      </p>

      {/* Search Bar */}
      <div className="mt-8 flex justify-center">
        <div className="flex bg-base-100 shadow-lg rounded-full p-2 w-full max-w-2xl border border-primary/10">
          <Search className="w-5 h-5 text-gray-500 mt-3 ml-3" />
          <input
            type="text"
            placeholder="Search job titles, companies…"
            className="input w-full focus:outline-none border-none"
          />
          <button className="btn btn-primary px-6 rounded-full">Search</button>
        </div>
      </div>

      {/* Popular Tags */}
      <div className="mt-4 flex justify-center gap-3">
        {["Frontend", "Design", "DevOps"].map((tag) => (
          <div
            key={tag}
            className="badge badge-outline badge-lg cursor-pointer"
          >
            {tag}
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------- FEATURES -------------------- */

function Features() {
  const features = [
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Find jobs fast",
      desc: "Get matched with roles instantly using smart search.",
    },
    {
      icon: <MousePointerClick className="h-6 w-6 text-primary" />,
      title: "Apply in one click",
      desc: "Save time with quick apply using your saved profile.",
    },
    {
      icon: <Eye className="h-6 w-6 text-primary" />,
      title: "Track progress",
      desc: "Stay updated with real-time application status.",
    },
  ];

  return (
    <section className="py-14 px-6 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {features.map((f) => (
        <div key={f.title} className="card bg-base-100 shadow-md p-6">
          <div className="mb-4">{f.icon}</div>
          <h3 className="text-xl font-semibold">{f.title}</h3>
          <p className="mt-2 opacity-70">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}

/* -------------------- RECENT JOBS -------------------- */

function RecentJobs() {
  const jobs = [
    {
      title: "Frontend Developer",
      company: "TechCorp Inc.",
      location: "Remote",
      type: "Full-time",
      salary: "$80k - $120k",
      posted: "2h ago",
    },
    {
      title: "Product Designer",
      company: "Studio X",
      location: "Hybrid",
      type: "Full-time",
      salary: "$90k - $130k",
      posted: "5h ago",
    },
    {
      title: "Backend Engineer",
      company: "CloudSystems",
      location: "New York, NY",
      type: "Full-time",
      salary: "$140k - $180k",
      posted: "1d ago",
    },
    {
      title: "Marketing Manager",
      company: "Growth Co.",
      location: "Remote",
      type: "Contract",
      salary: "$60/hr",
      posted: "2d ago",
    },
  ];

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold">Recent Opportunities</h2>
        <button className="btn btn-link">View all jobs →</button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <JobCard key={job.title} job={job} />
        ))}
      </div>

      <div className="text-center mt-10">
        <button className="btn btn-outline rounded-full">
          Browse All Openings
        </button>
      </div>
    </section>
  );
}

/* -------------------- JOB CARD -------------------- */

function JobCard({ job }) {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="flex items-center gap-3">
          <div className="avatar avatar-placeholder">
            <div className="bg-neutral text-neutral-content w-12 rounded-full">
              <span className="text-lg">{job.company[0]}</span>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold">{job.title}</h3>
            <p className="opacity-70">{job.company}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4 text-sm">
          <span className="badge badge-outline badge-sm flex gap-1">
            <MapPin size={14} /> {job.location}
          </span>
          <span className="badge badge-outline badge-sm flex gap-1">
            <Briefcase size={14} /> {job.type}
          </span>
          <span className="badge badge-outline badge-sm">{job.salary}</span>
        </div>
        <hr className="my-4 border-t border-primary/10" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock size={15} />{" "}
            <span className="text-sm opacity-70">Posted {job.posted}</span>
          </div>
          <button className="btn btn-primary rounded-full">Apply Now</button>
        </div>
      </div>
    </div>
  );
}
