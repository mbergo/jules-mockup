import React from 'react';

const SideNavBar = () => {
  return (
    <nav className="flex h-full min-h-screen w-64 flex-col justify-between border-r border-slate-200/10 bg-[#0A2A5B] p-4 text-white">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3 px-2">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            data-alt="Project Harvey Logo"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAi-zmSJ_sVZ3gmoYrmOPzQqNn2eZMlUlRyjur8h33gPXILaUihkxPXR9wWLU0mzT4hPoA-6NpRd_EVYXdv5OaZFEoyl56llFoDzOaX5cwDckl5rSaJ0Wwg8qiGgQGyiz_BzvE3OLOsgn438QFQoXC8Fqe8IpvaNgNycRYZEHpJ_QZDz_CQXdKOQy9y4Ko1nmh6uFFq9iZSNBPIyCqxLVo_aYoz-KOBP1HXDUeNXkkkXEUqiYfNE3AaOQO2rv0WdPKAbBcYV3V90so")' }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-white text-base font-bold leading-normal">Project Harvey</h1>
            <p className="text-slate-400 text-sm font-normal leading-normal">Legal AI Platform</p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <a className="flex items-center gap-3 rounded-lg bg-primary/30 px-3 py-2 text-white" href="#">
            <span className="material-symbols-outlined text-2xl">spark</span>
            <p className="text-sm font-medium leading-normal">Assistant</p>
          </a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-300 hover:bg-primary/20 hover:text-white transition-colors duration-200" href="#">
            <span className="material-symbols-outlined text-2xl">cached</span>
            <p className="text-sm font-medium leading-normal">Vault</p>
          </a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-300 hover:bg-primary/20 hover:text-white transition-colors duration-200" href="#">
            <span className="material-symbols-outlined text-2xl">table</span>
            <p className="text-sm font-medium leading-normal">Review Tables</p>
          </a>
          <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-300 hover:bg-primary/20 hover:text-white transition-colors duration-200" href="#">
            <span className="material-symbols-outlined text-2xl">share</span>
            <p className="text-sm font-medium leading-normal">Workflows</p>
          </a>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-300 hover:bg-primary/20 hover:text-white transition-colors duration-200" href="#">
          <span className="material-symbols-outlined text-2xl">settings</span>
          <p className="text-sm font-medium leading-normal">Settings</p>
        </a>
      </div>
    </nav>
  );
};

export default SideNavBar;
