import React from 'react';

const ReviewTablesPage = () => {
  return (
    <div className="p-8">
      {/* PageHeading */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-72 flex-col gap-2">
          <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-gray-900 dark:text-white">Document Analysis</h1>
          <p className="text-base font-normal leading-normal text-gray-500 dark:text-[#93adc8]">Select documents, define your analysis, and extract structured data instantly.</p>
        </div>
      </div>
      {/* Three Panel Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Panel: File Selection */}
        <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 dark:border-[#344d65] dark:bg-[#1a2632] lg:col-span-1">
          <div className="flex flex-col">
            <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">Select Documents</h2>
            <p className="text-sm text-gray-500 dark:text-[#93adc8]">1,254 documents selected</p>
          </div>
          <div className="relative">
            <label className="flex h-12 w-full flex-col">
              <div className="flex h-full w-full flex-1 items-stretch rounded-lg">
                <div className="text-[#93adc8] flex items-center justify-center rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 pl-4 dark:border-[#344d65] dark:bg-[#243647]">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input className="form-input h-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg border border-l-0 border-gray-300 bg-white px-4 text-base font-normal leading-normal text-gray-900 placeholder:text-gray-400 focus:outline-0 focus:ring-2 focus:ring-primary/50 dark:border-[#344d65] dark:bg-[#243647] dark:text-white dark:placeholder:text-[#93adc8] dark:focus:ring-primary" placeholder="Search documents..." defaultValue="" />
              </div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <input defaultChecked className="form-checkbox h-5 w-5 rounded border-2 border-gray-300 bg-transparent text-primary checked:border-primary checked:bg-primary focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 dark:border-[#344d65] dark:focus:ring-offset-gray-900" id="select-all" type="checkbox" />
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="select-all">Select All</label>
            </div>
          </div>
          {/* File List */}
          <div className="flex-1 overflow-y-auto" style={{ maxHeight: '400px' }}>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-100 dark:hover:bg-[#243647]">
                <input defaultChecked className="form-checkbox h-5 w-5 rounded border-2 border-gray-300 bg-transparent text-primary checked:border-primary checked:bg-primary focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 dark:border-[#344d65] dark:focus:ring-offset-gray-900" type="checkbox" />
                <span className="material-symbols-outlined text-red-500">picture_as_pdf</span>
                <span className="truncate text-sm text-gray-800 dark:text-gray-200">MSA_AcmeCorp_2023.pdf</span>
              </li>
              <li className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-100 dark:hover:bg-[#243647]">
                <input defaultChecked className="form-checkbox h-5 w-5 rounded border-2 border-gray-300 bg-transparent text-primary checked:border-primary checked:bg-primary focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 dark:border-[#344d65] dark:focus:ring-offset-gray-900" type="checkbox" />
                <span className="material-symbols-outlined text-blue-500">article</span>
                <span className="truncate text-sm text-gray-800 dark:text-gray-200">NDA_InnovateCo_Final.docx</span>
              </li>
              <li className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-100 dark:hover:bg-[#243647]">
                <input defaultChecked className="form-checkbox h-5 w-5 rounded border-2 border-gray-300 bg-transparent text-primary checked:border-primary checked:bg-primary focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 dark:border-[#344d65] dark:focus:ring-offset-gray-900" type="checkbox" />
                <span className="material-symbols-outlined text-red-500">picture_as_pdf</span>
                <span className="truncate text-sm text-gray-800 dark:text-gray-200">SOW_ProjectPhoenix.pdf</span>
              </li>
              {/* Faking a lot of files for scroll */}
              <li className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-100 dark:hover:bg-[#243647]">
                <input defaultChecked className="form-checkbox h-5 w-5 rounded border-2 border-gray-300 bg-transparent text-primary checked:border-primary checked:bg-primary focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 dark:border-[#344d65] dark:focus:ring-offset-gray-900" type="checkbox" />
                <span className="material-symbols-outlined text-blue-500">article</span>
                <span className="truncate text-sm text-gray-800 dark:text-gray-200">LicenseAgreement_TechGiant.docx</span>
              </li>
              <li className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-100 dark:hover:bg-[#243647]">
                <input defaultChecked className="form-checkbox h-5 w-5 rounded border-2 border-gray-300 bg-transparent text-primary checked:border-primary checked:bg-primary focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 dark:border-[#344d65] dark:focus:ring-offset-gray-900" type="checkbox" />
                <span className="material-symbols-outlined text-red-500">picture_as_pdf</span>
                <span className="truncate text-sm text-gray-800 dark:text-gray-200">TermSheet_VentureDeal.pdf</span>
              </li>
              <li className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-100 dark:hover:bg-[#243647]">
                <input defaultChecked className="form-checkbox h-5 w-5 rounded border-2 border-gray-300 bg-transparent text-primary checked:border-primary checked:bg-primary focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 dark:border-[#344d65] dark:focus:ring-offset-gray-900" type="checkbox" />
                <span className="material-symbols-outlined text-red-500">picture_as_pdf</span>
                <span className="truncate text-sm text-gray-800 dark:text-gray-200">Partnership_Global_Inc.pdf</span>
              </li>
              <li className="flex items-center gap-3 rounded-md p-2 hover:bg-gray-100 dark:hover:bg-[#243647]">
                <input defaultChecked className="form-checkbox h-5 w-5 rounded border-2 border-gray-300 bg-transparent text-primary checked:border-primary checked:bg-primary focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 dark:border-[#344d65] dark:focus:ring-offset-gray-900" type="checkbox" />
                <span className="material-symbols-outlined text-blue-500">article</span>
                <span className="truncate text-sm text-gray-800 dark:text-gray-200">Employment_Contract_JDoe.docx</span>
              </li>
            </ul>
          </div>
        </div>
        {/* Center Panel: Analysis & Action */}
        <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 dark:border-[#344d65] dark:bg-[#1a2632] lg:col-span-2">
          <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">Define Analysis</h2>
          <textarea className="form-textarea w-full flex-1 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-0 focus:ring-2 focus:ring-primary/50 dark:border-[#344d65] dark:bg-[#243647] dark:text-white dark:placeholder:text-[#93adc8] dark:focus:ring-primary" placeholder="Describe the information you want to extract. For example: 'Extract the parties, effective date, and renewal terms from each agreement.'" rows={10} defaultValue="Extract the Governing Law, Termination Clause, and Liability Cap from the selected agreements"></textarea>
          <button className="flex h-12 min-w-[84px] items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-bold text-white shadow-sm hover:bg-primary/90 disabled:opacity-50">
            <span className="material-symbols-outlined">psychology</span>
            <span>Analyze Documents</span>
          </button>
        </div>
        {/* Right/Main Panel: Output */}
        <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 dark:border-[#344d65] dark:bg-[#1a2632] lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">Extracted Data</h2>
            <div className="flex items-center gap-3">
              <button className="flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-[#344d65] dark:bg-[#243647] dark:text-gray-200 dark:hover:bg-[#344d65]">
                <span className="material-symbols-outlined text-base">ios_share</span>
                Export to Excel
              </button>
              <button className="flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-[#344d65] dark:bg-[#243647] dark:text-gray-200 dark:hover:bg-[#344d65]">
                <span className="material-symbols-outlined text-base">assistant</span>
                Open in Assistant
              </button>
            </div>
          </div>
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
              <thead>
                <tr className="bg-gray-50 dark:bg-[#111a22]">
                  <th className="w-2/6 whitespace-nowrap p-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Document Name</th>
                  <th className="w-1/6 whitespace-nowrap p-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Governing Law</th>
                  <th className="w-2/6 whitespace-nowrap p-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Termination Clause</th>
                  <th className="w-1/6 whitespace-nowrap p-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Liability Cap</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-200 dark:border-t-[#344d65]">
                  <td className="p-4 align-top text-sm font-medium text-gray-900 dark:text-white">MSA_AcmeCorp_2023.pdf</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">State of Delaware</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">This Agreement may be terminated by either party upon ninety (90) days written notice...</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">$1,000,000</td>
                </tr>
                <tr className="border-t border-gray-200 dark:border-t-[#344d65]">
                  <td className="p-4 align-top text-sm font-medium text-gray-900 dark:text-white">NDA_InnovateCo_Final.docx</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">State of California</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">The obligations of confidentiality shall survive the termination of this Agreement for a period of five (5) years.</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">Not Specified</td>
                </tr>
                <tr className="border-t border-gray-200 dark:border-t-[#344d65]">
                  <td className="p-4 align-top text-sm font-medium text-gray-900 dark:text-white">SOW_ProjectPhoenix.pdf</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">State of New York</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">Termination for convenience is permitted with 30 days notice.</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">Fees paid in prior 12 months</td>
                </tr>
                <tr className="border-t border-gray-200 dark:border-t-[#344d65]">
                  <td className="p-4 align-top text-sm font-medium text-gray-900 dark:text-white">LicenseAgreement_TechGiant.docx</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">England and Wales</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">Termination is subject to a material breach that is not cured within sixty (60) days.</td>
                  <td className="p-4 align-top text-sm text-gray-600 dark:text-gray-400">£500,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Success Banner/Footer */}
      <footer className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 rounded-lg bg-green-100/60 p-4 text-sm font-medium text-green-800 dark:bg-green-900/40 dark:text-green-300">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-lg text-green-600 dark:text-green-400">verified</span>
          <span>Accuracy: 96%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-lg text-green-600 dark:text-green-400">description</span>
          <span>Documents Processed: 1,254</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-lg text-green-600 dark:text-green-400">timer</span>
          <span>Time: 45s</span>
        </div>
      </footer>
    </div>
  );
};

export default ReviewTablesPage;
