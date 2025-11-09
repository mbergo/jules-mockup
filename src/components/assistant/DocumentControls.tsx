import React from 'react';

const DocumentControls = () => {
  return (
    <aside className="w-80 flex-shrink-0 border-l border-gray-200 dark:border-l-[#243647] bg-background-light dark:bg-[#111a22] flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-b-[#243647]">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <button className="flex-1 rounded-lg py-2 text-center bg-gray-100 dark:bg-[#243647] text-gray-800 dark:text-white">Version History</button>
          <button className="flex-1 rounded-lg py-2 text-center text-gray-500 hover:bg-gray-100 dark:hover:bg-[#243647] dark:text-gray-400 dark:hover:text-white">Compare</button>
          <button className="flex-1 rounded-lg py-2 text-center text-gray-500 hover:bg-gray-100 dark:hover:bg-[#243647] dark:text-gray-400 dark:hover:text-white">Refine</button>
        </div>
      </div>
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          <div className="p-3 rounded-lg border border-primary/50 bg-primary/10 dark:bg-primary/20">
            <p className="font-bold text-sm text-primary dark:text-blue-300">Version 3 (Current)</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Nov 10, 2:45 PM by AI Assistant</p>
          </div>
          <div className="p-3 rounded-lg border border-gray-200 dark:border-[#243647] hover:border-gray-300 dark:hover:border-gray-500 cursor-pointer">
            <p className="font-bold text-sm text-gray-700 dark:text-gray-300">Version 2</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Nov 10, 2:40 PM by Eleanor Vance</p>
          </div>
          <div className="p-3 rounded-lg border border-gray-200 dark:border-[#243647] hover:border-gray-300 dark:hover:border-gray-500 cursor-pointer">
            <p className="font-bold text-sm text-gray-700 dark:text-gray-300">Version 1</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Nov 10, 2:30 PM by AI Assistant</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default DocumentControls;
