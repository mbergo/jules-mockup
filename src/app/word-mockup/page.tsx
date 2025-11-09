import React from 'react';

const WordMockupPage = () => {
  return (
    <div className="flex h-screen w-full">
      {/* Main Content Area (Simulating MS Word) */}
      <div className="flex-1 bg-gray-100 dark:bg-gray-800 p-8 overflow-y-auto">
        <h1 className="text-2xl font-bold text-charcoal dark:text-gray-200 mb-4">Master Services Agreement.docx</h1>
        <div className="space-y-4 text-gray-700 dark:text-gray-400">
          <p>This Master Services Agreement ("Agreement") is made and entered into as of the Effective Date by and between Client Inc., a Delaware corporation with its principal place of business at 123 Main Street, Anytown, USA ("Client"), and Provider LLC, a California limited liability company with its principal place of business at 456 Oak Avenue, Sometown, USA ("Provider").</p>
          <p>1. SERVICES. Provider shall perform the services described in one or more Statements of Work ("SOW") to be mutually agreed upon and executed by the parties from time to time (the "Services").</p>
          <p>2. TERM AND TERMINATION. This Agreement shall commence on the Effective Date and shall continue in full force and effect until terminated as provided herein. Either party may terminate this Agreement for convenience upon thirty (30) days' prior written notice to the other party.</p>
          <p>3. INDEMNIFICATION. Provider shall indemnify, defend, and hold harmless Client, its officers, directors, employees, and agents from and against any and all claims, liabilities, damages, losses, and expenses, including reasonable attorneys' fees, arising out of or in any way connected with the Services provided under this Agreement, including but not limited to any claims of negligence or willful misconduct by Provider.</p>
        </div>
      </div>
      {/* Sidebar Add-in */}
      <aside className="w-[380px] h-screen bg-background-light dark:bg-background-dark border-l border-border-light dark:border-border-dark flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-border-light dark:border-border-dark flex-shrink-0">
          <div className="flex items-center gap-3">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              data-alt="Abstract blue and grey circular logo"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDOJ68YwMkkQJE-qzKaK8Wq_9RoK1a4y7GbnPwZc5O1uptG77LHstq6D1bNrIcIeYzEtZSyFoo-MPwNAOdKTjE26VUOC6Ui2e2ptbtDAYKEwAOj5MaF2Meo5bQxt3ObQ39g9qPMrPpl7cGmXHH3XQbsCqzNDOFsbnrZo1iVEcmRik2rtVktuZLIDwTbL5LbZLLp_z1rRiTkQm9zY5CPRzaHedWzY5Fnc4IDdEv4O_bE0jVtj7TdoOsEOY_O4ujBqgkTykYUr1ZcOnE")' }}
            ></div>
            <div className="flex flex-col">
              <h1 className="text-charcoal dark:text-white text-base font-bold leading-normal">Project Harvey</h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Active: MSA.docx</p>
            </div>
            <div className="ml-auto flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <span className="material-symbols-outlined text-base text-success">lock</span>
              <span className="text-xs">Secure</span>
            </div>
          </div>
        </div>
        {/* Tabs Navigation */}
        <div className="flex border-b border-border-light dark:border-border-dark justify-between flex-shrink-0">
          <a className="flex flex-col items-center justify-center border-b-[3px] border-b-primary text-primary pb-[10px] pt-3 flex-1" href="#">
            <p className="text-sm font-bold leading-normal tracking-[0.015em]">Precedents</p>
          </a>
          <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-gray-500 dark:text-gray-400 pb-[10px] pt-3 flex-1" href="#">
            <p className="text-sm font-bold leading-normal tracking-[0.015em]">Suggestions</p>
          </a>
          <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-gray-500 dark:text-gray-400 pb-[10px] pt-3 flex-1" href="#">
            <p className="text-sm font-bold leading-normal tracking-[0.015em]">Playbook</p>
          </a>
        </div>
        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          {/* Precedents Panel Content */}
          <div className="flex flex-col h-full">
            {/* Search & Filters */}
            <div className="p-4 border-b border-border-light dark:border-border-dark space-y-3">
              <label className="flex flex-col min-w-40 h-11 w-full">
                <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                  <div className="text-gray-400 dark:text-gray-500 flex border border-r-0 border-border-light dark:border-border-dark bg-white dark:bg-[#243647] items-center justify-center pl-3 rounded-l-lg">
                    <span className="material-symbols-outlined !text-xl">search</span>
                  </div>
                  <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-l-0 border-border-light dark:border-border-dark bg-white dark:bg-[#243647] h-full placeholder:text-gray-400 dark:placeholder:text-gray-500 px-2 pl-2 text-sm font-normal leading-normal" placeholder="Search clauses and documents..." defaultValue="" />
                </div>
              </label>
              <div className="flex gap-2">
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-1.5 rounded-md bg-gray-100 dark:bg-[#243647] px-3 border border-border-light dark:border-border-dark">
                  <p className="text-charcoal dark:text-white text-xs font-medium leading-normal">Clause Type</p>
                  <span className="material-symbols-outlined !text-base text-gray-500 dark:text-gray-400">expand_more</span>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-1.5 rounded-md bg-gray-100 dark:bg-[#243647] px-3 border border-border-light dark:border-border-dark">
                  <p className="text-charcoal dark:text-white text-xs font-medium leading-normal">Date</p>
                  <span className="material-symbols-outlined !text-base text-gray-500 dark:text-gray-400">expand_more</span>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-1.5 rounded-md bg-gray-100 dark:bg-[#243647] px-3 border border-border-light dark:border-border-dark">
                  <p className="text-charcoal dark:text-white text-xs font-medium leading-normal">Practice</p>
                  <span className="material-symbols-outlined !text-base text-gray-500 dark:text-gray-400">expand_more</span>
                </button>
              </div>
            </div>
            {/* Precedent List */}
            <div className="p-4 space-y-4">
              <h2 className="text-charcoal dark:text-white text-base font-bold">Precedent Library</h2>
              {/* Precedent Card 1 */}
              <div className="rounded-lg border border-border-light dark:border-border-dark p-3 bg-white dark:bg-[#1a2633] space-y-3">
                <h3 className="font-bold text-sm text-charcoal dark:text-white">Broad-form Indemnification Clause</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Source: Acme Corp MSA (2023).docx</p>
                <div className="flex justify-end gap-2">
                  <button className="h-8 px-3 text-sm font-semibold rounded-md bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300 hover:bg-primary/20 dark:hover:bg-primary/30">Copy Text</button>
                  <button className="h-8 px-3 text-sm font-semibold rounded-md bg-primary text-white hover:bg-primary/90">Insert</button>
                </div>
              </div>
              {/* Precedent Card 2 */}
              <div className="rounded-lg border border-border-light dark:border-border-dark p-3 bg-white dark:bg-[#1a2633] space-y-3">
                <h3 className="font-bold text-sm text-charcoal dark:text-white">Mutual Indemnification (IP)</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Source: Globex Inc. Tech Agreement.docx</p>
                <div className="flex justify-end gap-2">
                  <button className="h-8 px-3 text-sm font-semibold rounded-md bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300 hover:bg-primary/20 dark:hover:bg-primary/30">Copy Text</button>
                  <button className="h-8 px-3 text-sm font-semibold rounded-md bg-primary text-white hover:bg-primary/90">Insert</button>
                </div>
              </div>
              {/* Precedent Card 3 */}
              <div className="rounded-lg border border-border-light dark:border-border-dark p-3 bg-white dark:bg-[#1a2633] space-y-3">
                <h3 className="font-bold text-sm text-charcoal dark:text-white">Limited Liability Cap</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Source: Standard Services Template v4.docx</p>
                <div className="flex justify-end gap-2">
                  <button className="h-8 px-3 text-sm font-semibold rounded-md bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300 hover:bg-primary/20 dark:hover:bg-primary/30">Copy Text</button>
                  <button className="h-8 px-3 text-sm font-semibold rounded-md bg-primary text-white hover:bg-primary/90">Insert</button>
                </div>
              </div>
              {/* Skeleton Loader Example */}
              <div className="rounded-lg border border-border-light dark:border-border-dark p-3 bg-white dark:bg-[#1a2633] space-y-3 animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="flex justify-end gap-2">
                  <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
                  <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default WordMockupPage;
