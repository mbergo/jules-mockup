import React from 'react';

const VaultPage = () => {
  return (
    <div className="flex flex-1 overflow-hidden h-full">
      {/* Left Pane */}
      <aside className="flex h-full min-h-[700px] w-64 flex-col justify-between bg-white dark:bg-background-dark p-4 border-r border-border-light dark:border-border-dark">
        <div className="flex flex-col gap-4">
          <div className="flex gap-3 items-center">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-10"
              data-alt="Workspace icon"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBaA_NzZgHXyvsxbJLJvB4HETyt42n2VU42Ue7P2T3nB4vMARt4OfxZc9m2BrcfsM0zuWAkiaBtqUpP9Om2RXrw6taOxhWfe-2WqneprpHs3I3mqKYJ8vO6jm3r6ccBI3nLdGvpZn95sSmrzENFAog-TEIR17Ff8BlysNNwulvOASNwdthKqetpBhszSeGb_rdIIWGI9XZ4k7R44tuIDiNxwvLtqm_2GSSxmpLYIBXGDBUB3CsyiKV8SYQLRWRtfvw2uS1pTfuYsuU")' }}
            ></div>
            <div className="flex flex-col">
              <h1 className="text-black dark:text-white text-base font-medium leading-normal">Legal AI Platform</h1>
              <p className="text-text-light dark:text-text-dark text-sm font-normal leading-normal">Workspace</p>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-black dark:text-white hover:bg-gray-100 dark:hover:bg-border-dark transition-colors" href="#">
              <span className="material-symbols-outlined">dashboard</span>
              <p className="text-sm font-medium leading-normal">Dashboard</p>
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/20 text-primary dark:bg-primary/30 dark:text-white transition-colors" href="#">
              <span className="material-symbols-outlined !font-bold">folder_managed</span>
              <p className="text-sm font-bold leading-normal">Matters</p>
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-black dark:text-white hover:bg-gray-100 dark:hover:bg-border-dark transition-colors" href="#">
              <span className="material-symbols-outlined">cloud_done</span>
              <p className="text-sm font-medium leading-normal">iManage</p>
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-black dark:text-white hover:bg-gray-100 dark:hover:bg-border-dark transition-colors" href="#">
              <span className="material-symbols-outlined">cloud_done</span>
              <p className="text-sm font-medium leading-normal">SharePoint</p>
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-black dark:text-white hover:bg-gray-100 dark:hover:bg-border-dark transition-colors" href="#">
              <span className="material-symbols-outlined">cloud_done</span>
              <p className="text-sm font-medium leading-normal">NetDocuments</p>
            </a>
          </div>
          <button className="flex mt-2 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-blue-700 transition-colors">
            <span className="truncate">Add Source</span>
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <div className="px-2 py-3">
            <p className="text-xs text-text-light dark:text-text-dark font-medium mb-1">Storage Capacity</p>
            <div className="w-full bg-gray-200 dark:bg-border-dark rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '15.4%' }}></div>
            </div>
            <p className="text-xs text-text-light dark:text-text-dark mt-1">15,432 / 100,000 files used</p>
          </div>
          <div className="flex flex-col gap-1 border-t border-border-light dark:border-border-dark pt-2">
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-black dark:text-white hover:bg-gray-100 dark:hover:bg-border-dark transition-colors" href="#">
              <span className="material-symbols-outlined">help</span>
              <p className="text-sm font-medium leading-normal">Help</p>
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-black dark:text-white hover:bg-gray-100 dark:hover:bg-border-dark transition-colors" href="#">
              <span className="material-symbols-outlined">admin_panel_settings</span>
              <p className="text-sm font-medium leading-normal">Admin Settings</p>
            </a>
          </div>
        </div>
      </aside>
      {/* Center Pane */}
      <main className="flex-1 flex flex-col bg-content-bg-light dark:bg-background-dark overflow-y-auto">
        <div className="p-4 border-b border-border-light dark:border-border-dark">
          <div className="flex flex-wrap gap-2 items-center text-sm">
            <a className="text-text-light dark:text-text-dark font-medium hover:text-primary" href="#">Matters</a>
            <span className="text-text-light dark:text-text-dark">/</span>
            <a className="text-text-light dark:text-text-dark font-medium hover:text-primary" href="#">Case 2024-03A-Litigation</a>
            <span className="text-text-light dark:text-text-dark">/</span>
            <span className="text-black dark:text-white font-medium">Discovery Documents</span>
          </div>
        </div>
        <div className="flex justify-between items-center gap-2 px-4 py-3 border-b border-border-light dark:border-border-dark">
          <div className="flex gap-1">
            <button className="p-2 rounded-lg text-text-light dark:text-text-dark hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
              <span className="material-symbols-outlined">create_new_folder</span>
            </button>
            <button className="p-2 rounded-lg text-text-light dark:text-text-dark hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
              <span className="material-symbols-outlined">upload_file</span>
            </button>
          </div>
          <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-primary text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-4 hover:bg-blue-700 transition-colors">
            <span className="material-symbols-outlined text-base">sync</span>
            <span className="truncate">Sync All</span>
          </button>
        </div>
        <div className="flex-1 overflow-x-hidden overflow-y-auto p-4">
          <div className="flex overflow-hidden rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-content-bg-dark">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-background-dark">
                <tr className="border-b border-border-light dark:border-border-dark">
                  <th className="px-4 py-3 text-left text-black dark:text-white w-2/5 text-sm font-medium leading-normal">Name</th>
                  <th className="px-4 py-3 text-left text-black dark:text-white w-1/4 text-sm font-medium leading-normal">Modified Date</th>
                  <th className="px-4 py-3 text-left text-black dark:text-white w-1/6 text-sm font-medium leading-normal">Type</th>
                  <th className="px-4 py-3 text-left text-black dark:text-white w-1/5 text-sm font-medium leading-normal">Sync Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-border-dark">
                <tr className="hover:bg-gray-50 dark:hover:bg-border-dark/30 transition-colors">
                  <td className="px-4 py-3 text-black dark:text-white text-sm font-normal leading-normal flex items-center gap-2"><span className="material-symbols-outlined text-lg text-primary">description</span>Client_Agreement_v4.docx</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">Yesterday at 4:30 PM</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">DOCX</td>
                  <td className="px-4 py-3 text-sm font-normal leading-normal">
                    <div className="flex items-center gap-2 text-status-green"><span className="material-symbols-outlined !text-base">check_circle</span>Synced</div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 dark:hover:bg-border-dark/30 transition-colors">
                  <td className="px-4 py-3 text-black dark:text-white text-sm font-normal leading-normal flex items-center gap-2"><span className="material-symbols-outlined text-lg text-yellow-500">folder</span>Pleadings</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">2 days ago at 11:15 AM</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">Folder</td>
                  <td className="px-4 py-3 text-sm font-normal leading-normal">
                    <div className="flex items-center gap-2 text-status-green"><span className="material-symbols-outlined !text-base">check_circle</span>Synced</div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 dark:hover:bg-border-dark/30 transition-colors">
                  <td className="px-4 py-3 text-black dark:text-white text-sm font-normal leading-normal flex items-center gap-2"><span className="material-symbols-outlined text-lg text-primary">description</span>Initial_Draft_Motion.docx</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">Today at 9:05 AM</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">DOCX</td>
                  <td className="px-4 py-3 text-sm font-normal leading-normal">
                    <div className="flex items-center gap-2 text-status-blue"><span className="material-symbols-outlined !text-base animate-spin">sync</span>Syncing</div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 dark:hover:bg-border-dark/30 transition-colors">
                  <td className="px-4 py-3 text-black dark:text-white text-sm font-normal leading-normal flex items-center gap-2"><span className="material-symbols-outlined text-lg text-red-500">picture_as_pdf</span>Deposition_Transcript.pdf</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">Last week</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">PDF</td>
                  <td className="px-4 py-3 text-sm font-normal leading-normal">
                    <div className="flex items-center gap-2 text-status-red"><span className="material-symbols-outlined !text-base">error</span>Error</div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 dark:hover:bg-border-dark/30 transition-colors">
                  <td className="px-4 py-3 text-black dark:text-white text-sm font-normal leading-normal flex items-center gap-2"><span className="material-symbols-outlined text-lg text-red-500">picture_as_pdf</span>Expert_Witness_Report.pdf</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">Yesterday at 2:00 PM</td>
                  <td className="px-4 py-3 text-text-light dark:text-text-dark text-sm font-normal leading-normal">PDF</td>
                  <td className="px-4 py-3 text-sm font-normal leading-normal">
                    <div className="flex items-center gap-2 text-status-green"><span className="material-symbols-outlined !text-base">check_circle</span>Synced</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      {/* Right Pane */}
      <aside className="w-80 border-l border-border-light dark:border-border-dark bg-white dark:bg-background-dark p-4 flex flex-col gap-6 overflow-y-auto">
        <div>
          <h3 className="text-lg font-bold text-black dark:text-white mb-2">Details</h3>
          <div className="flex flex-col gap-3 text-sm bg-content-bg-light dark:bg-content-bg-dark p-4 rounded-lg">
            <div className="flex justify-between">
              <span className="text-text-light dark:text-text-dark">File Name:</span>
              <span className="font-medium text-right text-black dark:text-white">Client_Agreement_v4.docx</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-light dark:text-text-dark">Matter ID:</span>
              <span className="font-medium text-black dark:text-white">2024-03A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-light dark:text-text-dark">File Size:</span>
              <span className="font-medium text-black dark:text-white">2.1 MB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-light dark:text-text-dark">Last Modified:</span>
              <span className="font-medium text-black dark:text-white">John Doe</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-light dark:text-text-dark">Version:</span>
              <span className="font-medium text-black dark:text-white">4</span>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-black dark:text-white mb-2">AI Actions</h3>
          <div className="flex flex-col gap-2">
            <button className="flex items-center gap-3 text-left w-full p-3 rounded-lg bg-content-bg-light dark:bg-content-bg-dark hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
              <span className="material-symbols-outlined text-primary">summarize</span>
              <span className="text-sm font-medium text-black dark:text-white">Summarize Document</span>
            </button>
            <button className="flex items-center gap-3 text-left w-full p-3 rounded-lg bg-content-bg-light dark:bg-content-bg-dark hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
              <span className="material-symbols-outlined text-primary">gavel</span>
              <span className="text-sm font-medium text-black dark:text-white">Analyze Clause</span>
            </button>
            <button className="flex items-center gap-3 text-left w-full p-3 rounded-lg bg-content-bg-light dark:bg-content-bg-dark hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
              <span className="material-symbols-outlined text-primary">find_in_page</span>
              <span className="text-sm font-medium text-black dark:text-white">Extract Key Terms</span>
            </button>
            <button className="flex items-center gap-3 text-left w-full p-3 rounded-lg bg-content-bg-light dark:bg-content-bg-dark hover:bg-gray-200 dark:hover:bg-border-dark transition-colors">
              <span className="material-symbols-outlined text-primary">compare_arrows</span>
              <span className="text-sm font-medium text-black dark:text-white">Compare to Template</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default VaultPage;
