import React from 'react';

const ContextualSidebar = () => {
  return (
    <aside className="w-72 flex-shrink-0 border-r border-gray-200 dark:border-r-[#243647] bg-background-light dark:bg-[#111a22] flex flex-col p-4">
      <div className="flex flex-col gap-4">
        <div className="flex gap-3 items-center">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            data-alt="User avatar of Eleanor Vance"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBbZ1KrakJ58f-72DJE_lPZ8KRAk_M7pBuGCzNK2sv6gAw8PiiurJ_jrZF85zGP7Jy9QlHiPC4RUwEzBDUgXeyH02mxnVCfKszXq1ML58lvGN2Y8gSkGw71Efp44-O92B_JvkWZf4z2FohN2aCqWo0DZGBRwenMJuZ65KN3_90zIOg528tJ3SOvhLBSIHo6G3pw5O9AkbcT80WT54ABTJOQdowzzXs-crgDyqQee7cGfem8GwICrcZr0bzqxijbPQKAifosuvdh4-M")' }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-gray-900 dark:text-white text-base font-medium leading-normal">Eleanor Vance</h1>
            <p className="text-gray-500 dark:text-[#93adc8] text-sm font-normal leading-normal">Paralegal</p>
          </div>
        </div>
        <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2">
          <span className="material-symbols-outlined">add_circle</span>
          <span className="truncate">New Conversation</span>
        </button>
      </div>
      <div className="flex flex-col gap-4 mt-6 flex-1 overflow-y-auto">
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 px-3">Data Sources (4 selected)</h3>
          <div className="flex flex-col gap-1 text-sm text-gray-700 dark:text-gray-300">
            <label className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243647] cursor-pointer">
              <input defaultChecked className="form-checkbox rounded bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-primary focus:ring-primary/50" type="checkbox" />
              <span>IM Manage</span>
            </label>
            <label className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243647] cursor-pointer">
              <input defaultChecked className="form-checkbox rounded bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-primary focus:ring-primary/50" type="checkbox" />
              <span>Vault</span>
            </label>
            <label className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243647] cursor-pointer">
              <input defaultChecked className="form-checkbox rounded bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-primary focus:ring-primary/50" type="checkbox" />
              <span>LexisNexis</span>
            </label>
            <label className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243647] cursor-pointer">
              <input defaultChecked className="form-checkbox rounded bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-primary focus:ring-primary/50" type="checkbox" />
              <span>Edgar</span>
            </label>
            <label className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243647] cursor-pointer">
              <input className="form-checkbox rounded bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-primary focus:ring-primary/50" type="checkbox" />
              <span>Over 100 legal data sets</span>
            </label>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 px-3 mt-4">Conversation History</h3>
          <div className="flex flex-col gap-1 text-sm text-gray-700 dark:text-gray-300 font-medium">
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/20 dark:bg-[#243647]" href="#">
              <span className="truncate">Motion to Dismiss Analysis</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243647]" href="#">
              <span className="truncate">Contract Redline Suggestions</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243647]" href="#">
              <span className="truncate">Deposition Prep Qs</span>
            </a>
          </div>
        </div>
      </div>
      <div className="mt-auto pt-4 border-t border-gray-200 dark:border-t-[#243647]">
        <div className="flex flex-col gap-2">
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243647] text-gray-700 dark:text-gray-300" href="#">
            <span className="material-symbols-outlined !text-2xl !font-light">settings</span>
            <p className="text-sm font-medium leading-normal">Settings</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#243647] text-gray-700 dark:text-gray-300" href="#">
            <span className="material-symbols-outlined !text-2xl !font-light">help</span>
            <p className="text-sm font-medium leading-normal">Help &amp; Support</p>
          </a>
        </div>
      </div>
    </aside>
  );
};

export default ContextualSidebar;
