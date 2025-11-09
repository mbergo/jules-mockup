import React from 'react';

const TopNavBar = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200/10 bg-background-light dark:bg-background-dark px-10 py-3 text-slate-900 dark:text-white">
      <div className="flex flex-1 items-center gap-8">
        <div className="flex items-center gap-3 text-green-500">
          <span className="material-symbols-outlined text-2xl">verified_user</span>
          <h2 className="text-sm font-bold leading-tight tracking-[-0.015em]">Session Secured | Data Encrypted</h2>
        </div>
      </div>
      <div className="flex flex-1 justify-end gap-6">
        <button className="flex cursor-pointer items-center justify-center rounded-lg h-10 w-10 bg-slate-200/10 text-slate-400 hover:text-white">
          <span className="material-symbols-outlined text-2xl">notifications</span>
        </button>
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
          data-alt="User profile picture"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCd9Ycv2g1fyl8PGcJoBD-h2Zh8k9nvmN9_PYaTYL5Tl4SUS3MBOdubJSejPAVS8TwxgsW9SwUG8EX-t3Z883M6tsL6m0qMk-Gj6NaEMAog5Je2Vu71YdtxTKwFC-Zt9CZHCwOKCzN2RHGTA73a72r-Li0V6VDeLKFl1EtB4aEg-Jlk7m7EZ9J-VymsW4sV6Xfr-XnMehH9WOrXx-Llbz8fNPhOjYmhq3WNWkRCdde9D0MKV3vdfTyebL4Sxhfly5Uc-8MUfVhDoHg")' }}
        ></div>
      </div>
    </header>
  );
};

export default TopNavBar;
