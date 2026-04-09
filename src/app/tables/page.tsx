"use client";

import { MoreVertical, Edit2 } from "lucide-react";

export default function TablesPage() {
  const authors = [
    { name: "Elisa Beckett", email: "elisa@vision.com", role: "Manager", dept: "Organization", status: "Online", date: "14/06/21", img: "https://i.pravatar.cc/150?u=elisa" },
    { name: "John Michael", email: "john@vision.com", role: "Programmer", dept: "Developer", status: "Offline", date: "23/04/21", img: "https://i.pravatar.cc/150?u=john" },
    { name: "Alexa Lynam", email: "alexa@vision.com", role: "Executive", dept: "Projects", status: "Online", date: "11/01/21", img: "https://i.pravatar.cc/150?u=alexa" },
    { name: "Laurent Perrier", email: "laurent@vision.com", role: "Executive", dept: "Projects", status: "Online", date: "19/09/17", img: "https://i.pravatar.cc/150?u=laurent" },
  ];

  const projects = [
    { name: "Chakra UI Version", budget: "$14,000", status: "Working", completion: 60, logo: "XD", color: "bg-pink-500" },
    { name: "Add Progress Track", budget: "$3,000", status: "Canceled", completion: 10, logo: "A", color: "bg-blue-500" },
    { name: "Fix Platform Errors", budget: "Not set", status: "Done", completion: 100, logo: "S", color: "bg-cyan-500" },
    { name: "Launch Management", budget: "$20,600", status: "Working", completion: 75, logo: "S", color: "bg-green-500" },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      
      {/* --- AUTHORS TABLE --- */}
      <div className="glass-card rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5">
          <h6 className="text-white font-bold text-lg">Authors Table</h6>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="uppercase text-[10px] text-gray-500 font-bold tracking-widest bg-white/[0.02]">
                <th className="px-6 py-4">Author</th>
                <th className="px-6 py-4">Function</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Employed</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {authors.map((author, idx) => (
                <tr key={idx} className="hover:bg-white/[0.03] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <div className="relative p-[1px] rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400">
                        <img 
                          src={author.img} 
                          alt="" 
                          className="w-10 h-10 rounded-2xl object-cover border-2 border-[#060b28]" 
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">{author.name}</p>
                        <p className="text-xs text-gray-500 font-medium">{author.email}</p>
                      </div>
                       </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-bold text-gray-200">{author.role}</p>
                    <p className="text-[11px] text-gray-500 font-medium">{author.dept}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-block px-3 py-1 rounded-lg text-[10px] font-bold border transition-all duration-300 ${
                      author.status === 'Online' 
                      ? 'bg-green-500/10 text-green-400 border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.1)]' 
                      : 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                    }`}>
                      {author.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-xs font-bold text-gray-400">
                    {author.date}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-500 hover:text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all">
                      <Edit2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- PROJECTS TABLE --- */}
      <div className="glass-card rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5">
          <h6 className="text-white font-bold text-lg">Projects Table</h6>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="uppercase text-[10px] text-gray-500 font-bold tracking-widest bg-white/[0.02]">
                <th className="px-6 py-4">Project</th>
                <th className="px-6 py-4">Budget</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Completion</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {projects.map((project, idx) => (
                <tr key={idx} className="hover:bg-white/[0.03] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-9 h-9 rounded-xl ${project.color} flex items-center justify-center font-black text-[10px] text-white shadow-lg`}>
                        {project.logo}
                      </div>
                      <span className="text-sm font-bold text-white tracking-tight">{project.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-gray-300">
                    {project.budget}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold text-white/90">{project.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full max-w-[120px]">
                      <span className="text-[11px] font-black text-blue-400 block mb-1.5">{project.completion}%</span>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-blue-500 h-full rounded-full relative shadow-[0_0_12px_rgba(59,130,246,0.5)]" 
                          style={{ width: `${project.completion}%` }}
                        >
                          <div className="absolute right-0 top-0 h-full w-2 bg-white/30 blur-[2px]" />
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}