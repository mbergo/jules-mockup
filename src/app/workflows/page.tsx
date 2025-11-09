import React from 'react';

const WorkflowsPage = () => {
  return (
    <main className="flex h-full grow flex-col">
      <div className="px-6 lg:px-10 py-8">
        {/* PageHeading */}
        <div className="flex flex-wrap justify-between gap-3 pb-8">
          <div className="flex min-w-72 flex-col gap-2">
            <p className="text-4xl font-black leading-tight tracking-[-0.033em]">Workflow Management</p>
            <p className="text-base font-normal leading-normal text-text-light/60 dark:text-text-dark/60">Build, manage, and deploy repeatable legal processes with AI.</p>
          </div>
        </div>
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-12 gap-6">
          {/* Left Column (Creation) */}
          <div className="lg:col-span-1 xl:col-span-3 flex flex-col gap-6">
            <div className="flex flex-col rounded-xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark/50">
              <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] px-5 py-4 border-b border-border-light dark:border-border-dark">Create a New Workflow</h2>
              <div className="p-5 flex flex-col gap-6">
                <label className="flex flex-col">
                  <p className="text-sm font-medium leading-normal pb-2">Workflow Title</p>
                  <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-white dark:bg-background-dark/60 h-12 placeholder:text-text-light/50 dark:placeholder:text-text-dark/50 px-3.5 text-base font-normal leading-normal" placeholder="e.g., Contract Review Process" defaultValue="" />
                </label>
                <label className="flex flex-col">
                  <p className="text-sm font-medium leading-normal pb-2">Workflow Description</p>
                  <textarea className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-white dark:bg-background-dark/60 min-h-32 placeholder:text-text-light/50 dark:placeholder:text-text-dark/50 p-3.5 text-base font-normal leading-normal" placeholder="Provide a brief summary of what this workflow does."></textarea>
                </label>
                <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 bg-primary text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
                  Generate Workflow
                </button>
              </div>
            </div>
          </div>
          {/* Center Column (Customization) */}
          <div className="lg:col-span-2 xl:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col rounded-xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark/50">
              <div className="px-5 py-4 border-b border-border-light dark:border-border-dark">
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Customize: <span className="text-primary">Initial Draft Review</span></h2>
              </div>
              <div className="p-5 flex flex-col gap-8">
                {/* Golden Documents */}
                <div>
                  <h3 className="text-base font-bold pb-3">Golden Documents</h3>
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-border-light dark:border-border-dark border-dashed rounded-lg cursor-pointer bg-white dark:bg-background-dark/60 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors" htmlFor="dropzone-file">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <span className="material-symbols-outlined text-4xl text-text-light/40 dark:text-text-dark/40">cloud_upload</span>
                        <p className="mb-2 text-sm text-text-light/60 dark:text-text-dark/60"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-text-light/50 dark:text-text-dark/50">DOCX, PDF, or TXT (MAX. 10MB)</p>
                      </div>
                      <input className="hidden" id="dropzone-file" type="file" />
                    </label>
                  </div>
                </div>
                {/* Workflow Parameters */}
                <div>
                  <h3 className="text-base font-bold pb-3">Workflow Parameters</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col">
                      <p className="text-sm font-medium leading-normal pb-2">Jurisdiction</p>
                      <select className="form-select flex w-full min-w-0 flex-1 rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-white dark:bg-background-dark/60 h-12 px-3.5 text-base font-normal">
                        <option>Delaware</option><option>New York</option><option>California</option>
                      </select>
                    </label>
                    <label className="flex flex-col">
                      <p className="text-sm font-medium leading-normal pb-2">Practice Area</p>
                      <select className="form-select flex w-full min-w-0 flex-1 rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-white dark:bg-background-dark/60 h-12 px-3.5 text-base font-normal">
                        <option>Corporate Law</option><option>Intellectual Property</option><option>Litigation</option>
                      </select>
                    </label>
                  </div>
                </div>
                {/* Workflow Logic */}
                <div>
                  <h3 className="text-base font-bold pb-3">Workflow Logic</h3>
                  <div className="flex flex-col gap-3">
                    <label className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-background-dark/60 border border-border-light dark:border-border-dark">
                      <span className="text-sm font-medium">Include Redline Generation Step</span>
                      <input defaultChecked className="form-checkbox rounded text-primary focus:ring-primary/50" type="checkbox" />
                    </label>
                    <label className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-background-dark/60 border border-border-light dark:border-border-dark">
                      <span className="text-sm font-medium">Auto-generate Executive Summary</span>
                      <input className="form-checkbox rounded text-primary focus:ring-primary/50" type="checkbox" />
                    </label>
                    <label className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-background-dark/60 border border-border-light dark:border-border-dark">
                      <span className="text-sm font-medium">Enable Clause Risk Analysis</span>
                      <input defaultChecked className="form-checkbox rounded text-primary focus:ring-primary/50" type="checkbox" />
                    </label>
                  </div>
                </div>
                <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 bg-secondary text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-secondary/90 transition-colors mt-2">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
          {/* Right Column (Library) */}
          <div className="lg:col-span-3 xl:col-span-4 flex flex-col gap-6">
            <div className="flex flex-col rounded-xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark/50">
              <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] px-5 py-4 border-b border-border-light dark:border-border-dark">Workflow Library</h2>
              <div className="p-5">
                <div className="relative mb-4">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-light/50 dark:text-text-dark/50 text-xl">search</span>
                  <input className="form-input pl-10 flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-white dark:bg-background-dark/60 h-12 placeholder:text-text-light/50 dark:placeholder:text-text-dark/50 text-base font-normal" placeholder="Search library..." type="search" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="group flex items-center justify-between p-3 rounded-lg bg-primary/10 dark:bg-primary/20 border border-primary/50 cursor-pointer">
                    <div>
                      <p className="font-bold text-sm">Initial Draft Review</p>
                      <p className="text-xs text-text-light/60 dark:text-text-dark/60">Modified: 2 days ago</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">edit</span></button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">content_copy</span></button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">delete</span></button>
                    </div>
                  </div>
                  <div className="group flex items-center justify-between p-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 cursor-pointer">
                    <div>
                      <p className="font-bold text-sm">NDA Generation</p>
                      <p className="text-xs text-text-light/60 dark:text-text-dark/60">Modified: 5 days ago</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">edit</span></button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">content_copy</span></button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">delete</span></button>
                    </div>
                  </div>
                  <div className="group flex items-center justify-between p-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 cursor-pointer">
                    <div>
                      <p className="font-bold text-sm">Due Diligence Checklist</p>
                      <p className="text-xs text-text-light/60 dark:text-text-dark/60">Modified: 1 week ago</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">edit</span></button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">content_copy</span></button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">delete</span></button>
                    </div>
                  </div>
                  <div className="group flex items-center justify-between p-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 cursor-pointer">
                    <div>
                      <p className="font-bold text-sm">Lease Agreement Analysis</p>
                      <p className="text-xs text-text-light/60 dark:text-text-dark/60">Modified: 2 weeks ago</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">edit</span></button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">content_copy</span></button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"><span className="material-symbols-outlined text-base">delete</span></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default WorkflowsPage;
