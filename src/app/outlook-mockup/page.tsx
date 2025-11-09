import React from 'react';

const OutlookMockupPage = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#111a22] group/design-root" style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}>
      <div className="flex h-full grow flex-col">
        <div className="flex flex-1 justify-center py-5">
          {/* This container simulates the sidebar within a larger view. For a real sidebar, it would be the root element. */}
          <div className="flex flex-col w-full max-w-sm flex-1 bg-[#111a22] border border-[#344d65] rounded-xl shadow-2xl overflow-hidden">
            {/* Sidebar Header */}
            <header className="flex h-16 shrink-0 items-center justify-between border-b border-b-[#344d65] px-4">
              <div className="flex items-center gap-3">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8"
                  data-alt="Project Harvey Logo"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBeVVZvQp5eV2W6TDxw01rIaB9SGP2mhc64WLxJGRUrGIdthUiFF0GD4sJp08EUTz__D7jaP3LNOWTbeSIYkQf3bbGGfa_LIr1dJ0DPgN0pGyE3M8SdJoytS8hAtrLrhkz-og4bAX-ACbAmv4_J_Kcb9ifmjAlOj2fKRURAt4tYQUZPrYMteUh5ocZ_smB9DCebw46J9n63-8wNj2Zwg6yz-mPI6W_joNX-e_v0SRbwN07c6wFtjWGDbL4_fGRV41lLeHCXsfdoOmo")' }}
                ></div>
                <h1 className="text-white text-base font-medium leading-normal">Project Harvey</h1>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-1 text-[#93adc8] hover:text-white">
                  <span className="material-symbols-outlined text-xl">remove</span>
                </button>
                <button className="p-1 text-[#93adc8] hover:text-white">
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>
            </header>
            {/* Main Content Area */}
            <main className="flex flex-col flex-1 h-full min-h-[600px] justify-between p-4">
              <div className="flex flex-col gap-4">
                {/* Tab Navigation */}
                <div className="flex w-full items-center justify-center rounded-lg bg-[#243647] p-1">
                  <button className="flex-1 rounded-md px-3 py-1 text-center text-sm font-medium leading-normal text-white/60">Drafting</button>
                  <button className="flex-1 rounded-md bg-[#111a22] px-3 py-1 text-center text-sm font-medium leading-normal text-white">Intelligence</button>
                </div>
                {/* Intelligence Tab Content */}
                <div className="flex flex-col gap-4">
                  <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Instant Summary</h2>
                  {/* Accordions for Summary */}
                  <div className="flex flex-col">
                    <details className="flex flex-col border-t border-t-[#344d65] py-2 group" open>
                      <summary className="flex cursor-pointer items-center justify-between gap-6 py-2">
                        <p className="text-white text-sm font-medium leading-normal">Key Points</p>
                        <div className="text-white group-open:rotate-180 transition-transform">
                          <span className="material-symbols-outlined text-xl">expand_more</span>
                        </div>
                      </summary>
                      <p className="text-[#93adc8] text-sm font-normal leading-normal pb-2">
                        The agreement deadline is EOD Friday. The preliminary draft requires partner-level review. Client has requested a call to discuss the revised terms tomorrow at 10 AM.
                      </p>
                    </details>
                    <details className="flex flex-col border-t border-t-[#344d65] py-2 group">
                      <summary className="flex cursor-pointer items-center justify-between gap-6 py-2">
                        <p className="text-white text-sm font-medium leading-normal">Action Items</p>
                        <div className="text-white group-open:rotate-180 transition-transform">
                          <span className="material-symbols-outlined text-xl">expand_more</span>
                        </div>
                      </summary>
                      <p className="text-[#93adc8] text-sm font-normal leading-normal pb-2">
                        1. Schedule a call with the client for 10 AM tomorrow. 2. Finalize the preliminary draft for partner review before EOD. 3. Confirm receipt of revised terms.
                      </p>
                    </details>
                    <details className="flex flex-col border-t border-y border-y-[#344d65] py-2 group">
                      <summary className="flex cursor-pointer items-center justify-between gap-6 py-2">
                        <p className="text-white text-sm font-medium leading-normal">Mentioned Entities</p>
                        <div className="text-white group-open:rotate-180 transition-transform">
                          <span className="material-symbols-outlined text-xl">expand_more</span>
                        </div>
                      </summary>
                      <p className="text-[#93adc8] text-sm font-normal leading-normal pb-2">
                        Acme Corp, John Doe (Partner), Jane Smith (Client).
                      </p>
                    </details>
                  </div>
                  {/* SectionHeader for Attachments */}
                  <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] pt-2">Attachments</h3>
                  {/* ListItems for Attachments */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4 bg-[#111a22] min-h-14 justify-between">
                      <div className="flex items-center gap-4 w-full">
                        <div className="text-white flex items-center justify-center rounded-lg bg-[#243647] shrink-0 size-10">
                          <span className="material-symbols-outlined">description</span>
                        </div>
                        <p className="text-white text-base font-normal leading-normal flex-1 truncate">Master Service Agreement.docx</p>
                        <div className="shrink-0">
                          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 bg-[#243647] text-white text-sm font-medium leading-normal w-fit hover:bg-[#344d65]">
                            <span className="truncate">Summarize</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 bg-[#111a22] min-h-14 justify-between">
                      <div className="flex items-center gap-4 w-full">
                        <div className="text-white flex items-center justify-center rounded-lg bg-[#243647] shrink-0 size-10">
                          <span className="material-symbols-outlined">picture_as_pdf</span>
                        </div>
                        <p className="text-white text-base font-normal leading-normal flex-1 truncate">Exhibit_A_Pricing.pdf</p>
                        <div className="shrink-0">
                          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 bg-[#243647] text-white text-sm font-medium leading-normal w-fit hover:bg-[#344d65]">
                            <span className="truncate">Summarize</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Sticky Footer Section */}
              <div className="flex flex-col gap-4 pt-4">
                <div className="flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-base text-[#93adc8]">lock</span>
                  <p className="text-xs text-[#93adc8]">All data is processed securely and remains confidential.</p>
                </div>
                <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#1773cf] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90">
                  <span className="truncate">File to Vault</span>
                </button>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutlookMockupPage;
