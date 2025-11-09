import React from 'react';

const MainInteraction = () => {
  return (
    <main className="flex-1 flex flex-col bg-gray-50 dark:bg-background-dark overflow-y-auto">
      <div className="p-6 border-b border-gray-200 dark:border-b-[#243647]">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div className="flex min-w-72 flex-col gap-2">
            <p className="text-gray-900 dark:text-white text-3xl font-bold leading-tight tracking-[-0.033em]">Untitled Conversation</p>
            <p className="text-gray-500 dark:text-[#93adc8] text-base font-normal leading-normal">Begin by asking a legal question, analyzing a document, or drafting a clause.</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-[#243647] text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2">
              <span className="material-symbols-outlined text-base">ios_share</span>
              <span className="truncate">Export</span>
            </button>
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-[#243647] text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em]">
              <span className="truncate">Save</span>
            </button>
          </div>
        </div>
      </div>
      <div className="flex-1 p-6 space-y-6">
        {/* AI Assistant Welcome Message */}
        <div className="flex gap-4">
          <div className="bg-primary/20 dark:bg-primary/30 flex items-center justify-center aspect-square rounded-full size-10 flex-shrink-0">
            <span className="material-symbols-outlined text-primary dark:text-blue-300">smart_toy</span>
          </div>
          <div className="flex flex-1 flex-col items-start gap-2">
            <div className="flex flex-col gap-1 bg-white dark:bg-[#1A242E] p-4 rounded-lg rounded-tl-none border border-gray-200 dark:border-[#243647] w-full max-w-4xl">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-gray-900 dark:text-white text-base font-bold leading-tight">AI Assistant</p>
                <p className="text-gray-500 dark:text-[#93adc8] text-sm font-normal leading-normal">10:01 AM</p>
              </div>
              <p className="text-gray-800 dark:text-gray-300 text-base font-normal leading-relaxed">
                I can help you analyze legal documents, conduct research, or draft new clauses. How can I assist you today? Your work is confidential and secure. This document cites <a className="text-primary hover:underline font-semibold" href="#">[IM Manage Doc #1234]</a>. You can also compare this to another document using the panel on the right.
              </p>
            </div>
          </div>
        </div>
        {/* User Query Message */}
        <div className="flex gap-4">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 flex-shrink-0"
            data-alt="User avatar of Eleanor Vance"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAwq_LJE6oZQVy6dftgwooGd5Og_P1-pylb2E1ZP8YiYR99evSGr1Hq9iT1pW6xfnZCI9mM7o-4ClqvOCZqS-LncNSukCkEJweDVmSgx2hyv_p5yhrcQp1j2fyE8N7m_93Pz_pwwZMQWUt3NbSZFslQqICXi8L6I_vyP6qGoq0gOEgHDExkYm7fuKZHoIy3hRwaReJ1yhhovfzA-0E5fhmOma7pX1zcpRO3sQ1xzx21xWBMgDZU0-wgQ_n5Q6pC613Uimfe8Lwurdo")' }}
          ></div>
          <div className="flex flex-1 flex-col items-start gap-2">
            <div className="flex flex-col gap-1 bg-white dark:bg-[#1A242E] p-4 rounded-lg rounded-tl-none border border-gray-200 dark:border-[#243647] w-full max-w-4xl">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-gray-900 dark:text-white text-base font-bold leading-tight">Eleanor Vance</p>
                <p className="text-gray-500 dark:text-[#93adc8] text-sm font-normal leading-normal">10:02 AM</p>
              </div>
              <p className="text-gray-800 dark:text-gray-300 text-base font-normal leading-relaxed">
                Please draft a motion to dismiss for case CV-2023-901, citing a failure to state a claim upon which relief can be granted. Reference precedents from <a className="text-primary hover:underline font-semibold" href="#">[Lexis Case Law]</a> and our internal documents from <a className="text-primary hover:underline font-semibold" href="#">[Vault #5678]</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Input Area */}
      <div className="p-6 pt-0 mt-auto">
        <div className="bg-white dark:bg-[#1A242E] border border-gray-200 dark:border-[#243647] rounded-xl p-4 shadow-sm">
          <div className="flex gap-3 pb-3 overflow-x-auto">
            <div className="flex h-8 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-lg bg-gray-100 dark:bg-[#243647] px-4 hover:bg-gray-200 dark:hover:bg-primary/20">
              <p className="text-gray-700 dark:text-white text-sm font-medium leading-normal">Summarize this contract</p>
            </div>
            <div className="flex h-8 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-lg bg-gray-100 dark:bg-[#243647] px-4 hover:bg-gray-200 dark:hover:bg-primary/20">
              <p className="text-gray-700 dark:text-white text-sm font-medium leading-normal">Identify risks in this clause</p>
            </div>
            <div className="flex h-8 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-lg bg-gray-100 dark:bg-[#243647] px-4 hover:bg-gray-200 dark:hover:bg-primary/20">
              <p className="text-gray-700 dark:text-white text-sm font-medium leading-normal">Draft a motion to dismiss</p>
            </div>
          </div>
          <textarea className="form-textarea w-full min-h-[120px] resize-y p-0 border-none bg-transparent focus:ring-0 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500" placeholder="Ask a legal question, analyze a document, or draft a clause..." defaultValue=""></textarea>
          <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-t-[#243647]">
            <div className="flex items-center gap-2">
              <button className="flex items-center justify-center rounded-lg h-9 w-9 hover:bg-gray-100 dark:hover:bg-[#243647] text-gray-500 dark:text-gray-400">
                <span className="material-symbols-outlined">attach_file</span>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-[#243647] text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2">
                <span className="material-symbols-outlined text-base">tune</span>
                <span className="truncate">Refine Prompt</span>
              </button>
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2">
                <span className="material-symbols-outlined text-base">auto_awesome</span>
                <span className="truncate">Generate Response</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainInteraction;
