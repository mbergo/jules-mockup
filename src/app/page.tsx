import React from 'react';

const Home = () => {
  return (
    <div className="mx-auto max-w-4xl">
      {/* PageHeading */}
      <div className="flex flex-wrap justify-between gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-3xl lg:text-4xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">Welcome, Eleanor</p>
          <p className="text-base font-normal leading-normal text-slate-500 dark:text-slate-400">Here's a quick overview of your recent activity.</p>
        </div>
      </div>
      {/* SearchBar */}
      <div className="mt-8">
        <label className="flex flex-col min-w-40 h-12 w-full">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
            <div className="text-slate-400 flex border-none bg-slate-200 dark:bg-slate-800 items-center justify-center pl-4 rounded-l-lg border-r-0">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary focus:ring-inset border-none bg-slate-200 dark:bg-slate-800 h-full placeholder:text-slate-500 dark:placeholder:text-slate-400 px-4 text-base font-normal leading-normal" placeholder="Search documents, clauses, or cases..." defaultValue="" />
          </div>
        </label>
      </div>
      {/* ButtonGroup */}
      <div className="mt-6 flex flex-wrap gap-4">
        <button className="flex min-w-[84px] items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors duration-200">
          <span className="truncate">Start New Analysis</span>
        </button>
        <button className="flex min-w-[84px] items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors duration-200">
          <span className="truncate">Upload Documents</span>
        </button>
      </div>
      {/* Recent Activity Section */}
      <div className="mt-12">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Activity Card 1 */}
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200/10 bg-background-light dark:bg-slate-900/50 p-5 hover:border-primary/50 transition-colors duration-200">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <span className="material-symbols-outlined">description</span>
              </div>
              <div className="flex flex-col">
                <p className="font-bold text-slate-900 dark:text-white">Acquisition Agreement Q4</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Document analysis completed</p>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Last viewed: 2 hours ago</p>
          </div>
          {/* Activity Card 2 */}
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200/10 bg-background-light dark:bg-slate-900/50 p-5 hover:border-primary/50 transition-colors duration-200">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <span className="material-symbols-outlined">folder_open</span>
              </div>
              <div className="flex flex-col">
                <p className="font-bold text-slate-900 dark:text-white">Project Titan Files</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">3 new documents uploaded</p>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Last updated: Yesterday</p>
          </div>
          {/* Activity Card 3 */}
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200/10 bg-background-light dark:bg-slate-900/50 p-.5 hover:border-primary/50 transition-colors duration-200">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <span className="material-symbols-outlined">model_training</span>
              </div>
              <div className="flex flex-col">
                <p className="font-bold text-slate-900 dark:text-white">NDA Generation Workflow</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Workflow executed successfully</p>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Last run: 3 days ago</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
