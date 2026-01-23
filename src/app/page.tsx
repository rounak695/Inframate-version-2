import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-4 text-center">
      <h1 className="mb-4 text-5xl font-bold tracking-tight text-white lg:text-7xl">
        Inframate <span className="text-teal-500">2.0</span>
      </h1>
      <p className="mb-8 max-w-lg text-lg text-gray-400">
        Next-gen Campus Infrastructure Management System.
        Sleek, Fast, and Intelligent.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/login"
          className="group flex items-center gap-2 rounded-full bg-teal-600 px-8 py-3 font-semibold text-white transition-all hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-500/25"
        >
          Get Started
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
        <Link
          href="/super-admin-multi-campus-command-center"
          className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3 font-semibold text-white transition-all hover:bg-white/10"
        >
          View Demo
        </Link>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-8 text-left text-sm text-gray-500 md:grid-cols-4">
        <div>
          <h4 className="font-bold text-white mb-2">Student</h4>
          <Link href="/student-issue-creation-portal" className="hover:text-teal-400">Report Issue</Link><br />
          <Link href="/student-issue-tracking-dashboard" className="hover:text-teal-400">Track Issues</Link>
        </div>
        <div>
          <h4 className="font-bold text-white mb-2">Staff</h4>
          <Link href="/staff-mobile-task-management-interface" className="hover:text-teal-400">My Tasks</Link><br />
        </div>
        <div>
          <h4 className="font-bold text-white mb-2">Admin</h4>
          <Link href="/admin-analytics-performance-dashboard" className="hover:text-teal-400">Analytics</Link><br />
          <Link href="/admin-operations-command-dashboard" className="hover:text-teal-400">Operations</Link>
        </div>
        <div>
          <h4 className="font-bold text-white mb-2">Super Admin</h4>
          <Link href="/super-admin-multi-campus-command-center" className="hover:text-teal-400">Command Center</Link>
        </div>
      </div>
    </div>
  );
}
