import './App.css'
import { Plus, EllipsisVertical } from 'lucide-react'
import { Timeline } from "./Timeline.tsx";

function App() {
  return (
    <div>
      <div className="drawer drawer-open">
        <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content bg-base-300">
          <div className="grid grid-cols-12 h-screen">
            <div className="sm:col-span-11 md:col-span-12 col-span-12 h-full grid grid-flow-rows grid-rows-24">
              <div className="bg-base-200  row-span-1 grid px-4">
                <div className="self-center">My Name</div>
              </div>
              <div className="row-span-14 grid grid-flow-cols grid-cols-12 gap-4 px-4 py-4">
                <div className="col-span-4 rounded-md grid grid-rows-12 p-4 bg-base-200">
                  <div className="row-span-1  grid grid-cols-12 grid-flow-cols items-center pl-4">
                    <div className="col-span-10">
                      Name
                    </div>
                    <div className="flex gap-2">
                      <div className="">
                        <button className="btn btn-square">
                          <Plus size="16" />
                        </button>
                      </div>
                      <div className="">
                        <button className="btn btn-square">
                          <EllipsisVertical size="16" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="row-span-10">
                    <ul className="list rounded-md shadow-md">
                      <li className="list-row">
                        <div className=" w-full col-span-12">
                          <details className="collapse    " name="my-accordion-det-1" open>
                            <summary className="collapse-title font-semibold col-span-12   ">
                              <div className="flex justify-between">
                                <div>
                                  <img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp" />
                                </div>
                                <div>
                                  <div>Dio Lupa</div>
                                  <div className="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
                                </div>
                                <button className="btn btn-square btn-ghost">
                                  <svg className="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><path d="M6 3L20 12 6 21 6 3z"></path></g></svg>
                                </button>
                                <button className="btn btn-square btn-ghost">
                                  <svg className="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg>
                                </button>
                              </div>
                            </summary>
                            <div className="collapse-content text-sm">
                              Here is some content
                            </div>
                          </details>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className="row-span-1 grid px-3">
                    <div className="badge badge-info self-center justify-self-end">3 items</div>
                  </div>
                </div>
                <div className=" col-span-4 rounded-md"></div>
                <div className=" col-span-4 rounded-md"></div>
              </div>
              <div className="  row-span-9 grid grid-cols-12 p-4 ">
                <div className="bg-base-200 h-full p-4 col-span-12 rounded-md">
                  <div className="rounded-md p-4 flex flex-col gap-2 w-full h-full bg-primary-content">
                    <div>Timeline</div>
                    <div className="">
                      <ul className="list bg-base-100 rounded-box shadow-md w-full">
                        <li className="list-row">
                          <div className="flex col-span-12">
                            <div className="min-w-20 max-w-64">Label</div>
                            <Timeline />
                          </div>
                        </li>
                        <li className="list-row">
                          <div className="flex flex-row gap-6">
                            <div>Label</div>
                            <div>Data</div>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="drawer-side is-drawer-close:overflow-visible">
          <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
          <div className="is-drawer-close:w-14 is-drawer-open:w-64  flex flex-col items-start min-h-full">
            {/* Sidebar content here */}
            <ul className="menu w-full grow">

              {/* list item */}
              <li>
                <button className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Homepage">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="inline-block size-4 my-1.5"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                  <span className="is-drawer-close:hidden">Homepage</span>
                </button>
              </li>

              {/* list item */}
              <li>
                <button className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Settings">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="inline-block size-4 my-1.5"><path d="M20 7h-9"></path><path d="M14 17H5"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>
                  <span className="is-drawer-close:hidden">Settings</span>
                </button>
              </li>
            </ul>

            {/* button to open/close drawer */}
            <div className="m-2 is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Open">
              <label htmlFor="my-drawer-4" className="btn btn-ghost btn-circle drawer-button is-drawer-open:rotate-y-180">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="inline-block size-4 my-1.5"><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path><path d="M9 4v16"></path><path d="M14 10l2 2l-2 2"></path></svg>
              </label>
            </div>

          </div>
        </div>
      </div>

    </div >
  )
}

export default App
