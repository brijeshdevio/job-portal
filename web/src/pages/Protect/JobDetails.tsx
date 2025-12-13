export function JobDetails() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
      {/* <!-- LEFT CONTENT --> */}
      <div className="space-y-10">
        {/* <!-- Job Header --> */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 text-xs rounded-full badge badge-primary">
              NEW
            </span>
            <span className="opacity-70 text-sm">Posted 2 days ago</span>
          </div>

          <h1 className="text-4xl font-bold">Senior Product Designer</h1>

          <div className="flex items-center opacity-70 gap-2">
            <i className="ri-building-line"></i> TechFlow Inc.
            <span className="mx-1">·</span>
            <i className="ri-map-pin-line"></i> San Francisco, CA
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            <span className="px-3 py-1 rounded-full badge badge-primary text-sm">
              Full-time
            </span>
            <span className="px-3 py-1 rounded-full badge badge-primary text-sm">
              $120k – $150k
            </span>
            <span className="px-3 py-1 rounded-full badge badge-primary text-sm">
              Remote
            </span>
            <span className="px-3 py-1 rounded-full badge badge-primary text-sm">
              Senior Level
            </span>
          </div>
        </div>

        {/* <!-- About the Role --> */}
        <div>
          <h2 className="text-xl font-semibold mb-3">About the Role</h2>
          <p className="opacity-70 leading-relaxed">
            TechFlow is looking for a Senior Product Designer to join our core
            experience team. You will be responsible for defining our design
            language, working closely with product managers and engineers to
            deliver world-class user experiences.
          </p>
        </div>

        {/* <!-- Responsibilities --> */}
        <div>
          <h2 className="text-xl font-semibold  mb-3">Responsibilities</h2>
          <ul className="space-y-3 opacity-70">
            <li className="flex gap-2">
              <span className="text-primary/90">✔</span>
              Lead design projects across product lifecycle.
            </li>
            <li className="flex gap-2">
              <span className="text-primary/90">✔</span>
              Work with cross-functional engineering + product teams.
            </li>
            <li className="flex gap-2">
              <span className="text-primary/90">✔</span>
              Produce hi-fi and lo-fi prototypes with attention to detail.
            </li>
            <li className="flex gap-2">
              <span className="text-primary/90">✔</span>
              Mentor junior designers and support team culture.
            </li>
          </ul>
        </div>

        {/* <!-- Requirements --> */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Requirements</h2>
          <ul className="space-y-3 opacity-70">
            <li className="flex gap-2">
              <span className="text-primary/90">✔</span>
              5+ years in UI/UX or product design.
            </li>
            <li className="flex gap-2">
              <span className="text-primary/90">✔</span>
              Strong portfolio showcasing problem-solving ability.
            </li>
            <li className="flex gap-2">
              <span className="text-primary/90">✔</span>
              Proficiency in Figma + Adobe tools.
            </li>
            <li className="flex gap-2">
              <span className="text-primary/90">✔</span>
              Experience with accessibility + design systems.
            </li>
          </ul>
        </div>

        {/* <!-- Similar Jobs --> */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Similar Jobs</h2>

          <div className="space-y-4">
            {/* <!-- Job Card --> */}
            <div className="bg-base-100 p-4 rounded-xl hover:bg-primary/40  transition">
              <h3 className="font-semibold ">UX Researcher</h3>
              <p className="opacity-70 text-sm">Creative Studio · Remote</p>
              <p className="opacity-60 text-xs mt-1">1d ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- RIGHT SIDEBAR --> */}
      <div className="space-y-6">
        {/* <!-- Apply Card --> */}
        <div className="bg-primary/30 p-6 rounded-2xl space-y-4">
          <h3 className=" font-semibold">Interested?</h3>
          <p className="opacity-70 text-sm">
            Read the requirements carefully before applying.
          </p>

          <button className="w-full btn btn-primary py-3 rounded-full font-medium">
            Apply Now
          </button>

          <button className="w-full border border-gray-700 opacity-70 py-3 rounded-xl font-medium">
            Save Job
          </button>
        </div>

        {/* <!-- Company Info --> */}
        <div className="bg-primary/30 p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-700 rounded-full"></div>
            <div>
              <h3 className=" font-semibold">TechFlow Inc.</h3>
              <a className="text-primary/90 text-sm" href="#">
                View Website
              </a>
            </div>
          </div>

          <p className="opacity-70 text-sm">
            TechFlow builds cloud solutions simplifying enterprise workflows
            worldwide.
          </p>

          <div className="opacity-70 text-sm space-y-1">
            <p>
              <span className="opacity-70">Employees:</span> 201–500
            </p>
            <p>
              <span className="opacity-70">Founded:</span> 2015
            </p>
          </div>

          <div className="rounded-xl overflow-hidden">
            <img src="https://via.placeholder.com/300x150" alt="map" />
          </div>
        </div>
      </div>
    </div>
  );
}
