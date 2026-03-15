// app/(dashboard)/dashboard/page.tsx
"use client";

import Link from "next/link";
import { AuthGuard } from "../../../lib/auth-guard";
import { useAuth } from "../../../lib/firebase/auth";

export default function DashboardPage() {
  const { user } = useAuth();

  const firstName = user?.displayName?.split(" ")[0] || "there";
  const memberSince = user?.metadata?.creationTime 
    ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : "Recently";

  return (
    <AuthGuard>
      <section className="min-h-screen bg-[#FAFAFA] pb-24 pt-12 md:pt-20">
        <div className="container max-w-6xl mx-auto px-4 space-y-10">
          
          {/* HEADER */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                  Account
                </p>
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950">
                Hey, {firstName}.
              </h1>
              <p className="text-base text-neutral-600 max-w-xl">
                Welcome to your command center. Access research, manage your clearance tier, and monitor lab deployments.
              </p>
            </div>
          </header>

          {/* THE VELVET ROPE METRICS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Identity & UID */}
            <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm flex flex-col justify-between space-y-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-neutral-500">Identity Verified</h3>
                  <p className="text-xl font-semibold tracking-tight text-neutral-950 truncate max-w-[200px]" title={user?.email || ""}>
                    {user?.email || "No email"}
                  </p>
                </div>
                <div className="p-2 bg-green-50 rounded-full">
                  <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div className="flex justify-between text-xs font-medium text-neutral-500 border-t border-neutral-100 pt-4">
                <span>Joined {memberSince}</span>
                <span className="uppercase text-neutral-400 font-mono">ID: {user?.uid?.substring(0, 8)}</span>
              </div>
            </div>

            {/* Clearance Tier (Instead of API keys) */}
            <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm flex flex-col justify-between space-y-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-neutral-500">Access Clearance</h3>
                  <p className="text-xl font-semibold tracking-tight text-neutral-950">Tier 0 (Public)</p>
                </div>
                <div className="p-2 bg-neutral-50 rounded-full border border-neutral-100">
                  <svg className="w-5 h-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                  </svg>
                </div>
              </div>
              <button 
                onClick={() => alert("Your request for Tier 1 Access has been logged. We will notify you when the next wave opens.")}
                className="text-sm font-medium text-neutral-900 underline-offset-4 hover:underline flex items-center gap-1 w-fit transition-all"
              >
                Request Tier 1 Elevation <span aria-hidden="true">→</span>
              </button>
            </div>

            {/* Compute Status */}
            <div className="bg-neutral-950 rounded-3xl p-6 border border-neutral-900 shadow-md flex flex-col justify-between space-y-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/10 blur-2xl"></div>
              <div className="flex justify-between items-start relative z-10">
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-neutral-400">Network Status</h3>
                  <p className="text-xl font-semibold tracking-tight text-white-400">Optimal</p>
                </div>
                <div className="p-2 bg-white/10 rounded-full">
                   <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-neutral-400 relative z-10 border-t border-neutral-800 pt-4">
                Eunoia clusters are currently dedicated to internal research runs.
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            
            {/* Left Column (Wider) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Workspace */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-neutral-200 shadow-sm">
                <h2 className="text-lg font-semibold tracking-tight text-neutral-950 mb-6">
                  Available Workspace
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Link
                    href="/developers"
                    className="group flex items-start gap-4 rounded-2xl border border-neutral-100 bg-neutral-50 p-5 transition-all hover:border-neutral-300 hover:bg-white hover:shadow-sm"
                  >
                    <div className="rounded-full bg-white p-2.5 shadow-sm border border-neutral-100 group-hover:scale-110 transition-transform">
                      <svg className="w-5 h-5 text-neutral-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-950">Read the Architecture</p>
                      <p className="mt-1 text-sm text-neutral-500 leading-relaxed">
                        Explore the underlying mechanisms of Eunoia and Velin before API release.
                      </p>
                    </div>
                  </Link>
                  
                  <Link
                    href="/utopian-space"
                    className="group flex items-start gap-4 rounded-2xl border border-neutral-100 bg-neutral-50 p-5 transition-all hover:border-neutral-300 hover:bg-white hover:shadow-sm"
                  >
                    <div className="rounded-full bg-white p-2.5 shadow-sm border border-neutral-100 group-hover:scale-110 transition-transform">
                      <svg className="w-5 h-5 text-neutral-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-950">Utopian Space</p>
                      <p className="mt-1 text-sm text-neutral-500 leading-relaxed">
                        Access research materials, philosophy, and upcoming cohort schedules.
                      </p>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Waitlist Box */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-neutral-200 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="absolute inset-0 bg-[url('/graphics/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>
                <div className="relative z-10 max-w-sm">
                   <h2 className="text-lg font-semibold tracking-tight text-neutral-950 mb-2">
                    Developer API Waitlist
                  </h2>
                  <p className="text-sm text-neutral-600">
                    Direct sandbox access to our 25.2M inductive engine and Apeiron is currently heavily restricted to prevent compute exhaustion.
                  </p>
                </div>
                <button 
                  onClick={() => alert("Added to Priority Queue. We will email you when compute opens up.")}
                  className="relative z-10 whitespace-nowrap inline-flex items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-neutral-800 hover:scale-105 shadow-md"
                >
                  Join Priority Queue
                </button>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              
              {/* Lab Changelog (Replaces Billing) */}
              <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm space-y-5">
                 <div className="flex items-center gap-3 border-b border-neutral-100 pb-4">
                  <div className="p-2 bg-neutral-50 rounded-lg">
                    <svg className="w-5 h-5 text-neutral-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-950">Lab Changelog</h3>
                    <p className="text-xs text-neutral-500">Internal updates</p>
                  </div>
                </div>

                <div className="space-y-4 relative before:absolute before:inset-0 before:ml-1.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-neutral-200 before:to-transparent">
                  {/* Item 1 */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-3 h-3 rounded-full border-2 border-white bg-neutral-900 absolute left-0 md:left-1/2 -translate-x-1/2 shadow"></div>
                    <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] pl-6 md:pl-0 md:pr-6">
                      <div className="flex flex-col">
                        <time className="text-[10px] font-medium uppercase tracking-wider text-neutral-500 mb-1">March 2026</time>
                        <p className="text-sm text-neutral-800 font-medium">Auth infrastructure deployed securely.</p>
                      </div>
                    </div>
                  </div>
                  {/* Item 2 */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mt-4">
                    <div className="flex items-center justify-center w-3 h-3 rounded-full border-2 border-white bg-neutral-300 absolute left-0 md:left-1/2 -translate-x-1/2 shadow"></div>
                    <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] pl-6 md:pl-0 md:pr-0 md:pl-6 text-left">
                      <div className="flex flex-col">
                        <time className="text-[10px] font-medium uppercase tracking-wider text-neutral-500 mb-1">Feb 2026</time>
                        <p className="text-sm text-neutral-800 font-medium">Eunoia Raiden 25.2M core compiled.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Status */}
               <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm space-y-4">
                <h3 className="text-sm font-semibold text-neutral-950">Security Posture</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center justify-between">
                    <span className="text-neutral-600">Auth Method</span>
                    <span className="text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-md text-xs">Verified</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-neutral-600">Tier Status</span>
                    <span className="text-neutral-500 font-medium bg-neutral-100 px-2 py-0.5 rounded-md text-xs">Tier 0</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>
    </AuthGuard>
  );
}