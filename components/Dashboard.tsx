"use client";

import React from 'react';
import { useDashboardData, ActivityLog } from '../hooks/useDashboardData';

// Utility for formatting currency
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
};

// Utility for formatting numbers
const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-US').format(value);
};

// Custom SVG Icons to avoid external npm package dependencies
const Icons = {
  Users: () => (
    <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Revenue: () => (
    <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Active: () => (
    <svg className="w-6 h-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Conversion: () => (
    <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  )
};

export const Dashboard: React.FC = () => {
  const { stats, activities, loading, error } = useDashboardData();

  if (loading) {
    return <SkeletonLoader />;
  }

  if (error) {
    return <ErrorState error={error} />;
  }

  // Find max revenue value for scaling the custom SVG Chart correctly
  const maxRevenue = stats?.revenueHistory
    ? Math.max(...stats.revenueHistory.map((h) => h.amount))
    : 10000;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Container wrapper */}
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Grid */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800/60 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold font-mono">Realtime Dashboard</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mt-1">
              Command Center
            </h1>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-900/60 border border-slate-800/80 backdrop-blur-md rounded-xl px-4 py-2 text-sm shadow-xl">
            <span className="text-slate-400">Database Engine:</span>
            <span className="text-indigo-400 font-mono font-bold">Cloud Firestore</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          </div>
        </header>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Users */}
          <div className="group relative overflow-hidden bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 transition-all duration-300 hover:border-indigo-500/30 hover:bg-slate-900/70 hover:shadow-[0_0_30px_-10px_rgba(99,102,241,0.15)]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold tracking-wide text-slate-400 uppercase">Total Users</p>
                <h3 className="text-3xl font-black tracking-tight text-white mt-2 font-mono">
                  {formatNumber(stats?.totalUsers || 0)}
                </h3>
              </div>
              <div className="bg-indigo-500/10 p-3 rounded-xl border border-indigo-500/20 group-hover:scale-110 transition-transform duration-300">
                <Icons.Users />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs font-semibold text-emerald-400 bg-emerald-500/10 w-fit px-2.5 py-1 rounded-full">
              <span>+12.4%</span>
              <span className="text-slate-400 font-normal">vs last week</span>
            </div>
          </div>

          {/* Card 2: Revenue */}
          <div className="group relative overflow-hidden bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 transition-all duration-300 hover:border-emerald-500/30 hover:bg-slate-900/70 hover:shadow-[0_0_30px_-10px_rgba(16,185,129,0.15)]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold tracking-wide text-slate-400 uppercase">Gross Revenue</p>
                <h3 className="text-3xl font-black tracking-tight text-emerald-400 mt-2 font-mono">
                  {formatCurrency(stats?.totalRevenue || 0)}
                </h3>
              </div>
              <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 group-hover:scale-110 transition-transform duration-300">
                <Icons.Revenue />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs font-semibold text-emerald-400 bg-emerald-500/10 w-fit px-2.5 py-1 rounded-full">
              <span>+8.2%</span>
              <span className="text-slate-400 font-normal">vs last month</span>
            </div>
          </div>

          {/* Card 3: Active Sessions */}
          <div className="group relative overflow-hidden bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 transition-all duration-300 hover:border-cyan-500/30 hover:bg-slate-900/70 hover:shadow-[0_0_30px_-10px_rgba(6,182,212,0.15)]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold tracking-wide text-slate-400 uppercase">Active Sessions</p>
                <h3 className="text-3xl font-black tracking-tight text-white mt-2 font-mono flex items-baseline gap-2">
                  {formatNumber(stats?.activeSessions || 0)}
                  <span className="flex h-2.5 w-2.5 rounded-full bg-cyan-500 animate-pulse inline-block" />
                </h3>
              </div>
              <div className="bg-cyan-500/10 p-3 rounded-xl border border-cyan-500/20 group-hover:scale-110 transition-transform duration-300">
                <Icons.Active />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs font-semibold text-cyan-400 bg-cyan-500/10 w-fit px-2.5 py-1 rounded-full">
              <span>Live tracking</span>
            </div>
          </div>

          {/* Card 4: Conversion Rate */}
          <div className="group relative overflow-hidden bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 transition-all duration-300 hover:border-amber-500/30 hover:bg-slate-900/70 hover:shadow-[0_0_30px_-10px_rgba(245,158,11,0.15)]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold tracking-wide text-slate-400 uppercase">Conversion Rate</p>
                <h3 className="text-3xl font-black tracking-tight text-amber-400 mt-2 font-mono">
                  {stats?.conversionRate.toFixed(2) || '0.00'}%
                </h3>
              </div>
              <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 group-hover:scale-110 transition-transform duration-300">
                <Icons.Conversion />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs font-semibold text-rose-400 bg-rose-500/10 w-fit px-2.5 py-1 rounded-full">
              <span>-0.4%</span>
              <span className="text-slate-400 font-normal">vs last week</span>
            </div>
          </div>
        </section>

        {/* Mid-level visual panels */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Revenue Chart - 2/3 Width */}
          <div className="lg:col-span-2 bg-slate-900/30 border border-slate-850 rounded-2xl p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Monthly Revenue Trajectory</h3>
                <p className="text-sm text-slate-400 mt-0.5">Realtime trajectory across cycles</p>
              </div>
              <span className="text-xs font-semibold font-mono bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full">
                Interactive Chart
              </span>
            </div>

            {/* Custom Responsive SVG Chart to bypass rendering libraries conflicts */}
            <div className="h-64 w-full flex items-end justify-between gap-3 sm:gap-6 pt-4 border-b border-slate-800">
              {stats?.revenueHistory.map((item, idx) => {
                const heightPercentage = `${Math.max(12, (item.amount / maxRevenue) * 100)}%`;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center h-full group/bar justify-end relative">
                    {/* Hover indicator tooltip */}
                    <div className="absolute -top-8 bg-slate-800 text-white font-mono text-xs px-2.5 py-1 rounded-md opacity-0 pointer-events-none group-hover/bar:opacity-100 transition-all duration-300 border border-slate-700 shadow-xl z-20 whitespace-nowrap">
                      {formatCurrency(item.amount)}
                    </div>
                    
                    {/* Visual Bar Column */}
                    <div 
                      style={{ height: heightPercentage }}
                      className="w-full bg-gradient-to-t from-indigo-650 to-indigo-400 rounded-t-lg transition-all duration-500 hover:from-indigo-550 hover:to-cyan-400 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] relative"
                    />
                    
                    {/* Axis Label */}
                    <span className="text-xs text-slate-500 mt-3 font-semibold group-hover/bar:text-indigo-400 transition-colors uppercase tracking-wider">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Activity Log - 1/3 Width */}
          <div className="bg-slate-900/30 border border-slate-850 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Live Operations Feed</h3>
                  <p className="text-sm text-slate-400 mt-0.5">Limited 5 records snapshot</p>
                </div>
                <div className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
              </div>

              {/* Feed items list */}
              <div className="space-y-4">
                {activities.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-slate-500 text-sm">
                    <svg className="w-8 h-8 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0a2 2 0 01-2 2H6a2 2 0 01-2-2m16 0V9a2 2 0 00-2-2H6a2 2 0 00-2 2v4.5m12 3H8" />
                    </svg>
                    No activity registered yet
                  </div>
                ) : (
                  activities.map((log) => (
                    <div 
                      key={log.id} 
                      className="flex items-start gap-3 p-3 rounded-xl border border-slate-800/40 bg-slate-900/20 hover:bg-slate-900/50 hover:border-slate-800 transition-all duration-300"
                    >
                      {/* Avatar/Icon Badge */}
                      <div className={`p-2 rounded-xl border flex-shrink-0 ${
                        log.type === 'signup' ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400' :
                        log.type === 'purchase' ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400' :
                        log.type === 'refund' ? 'bg-rose-500/10 border-rose-500/25 text-rose-400' :
                        'bg-slate-500/10 border-slate-500/25 text-slate-400'
                      }`}>
                        <ActivityIcon type={log.type} />
                      </div>
                      
                      {/* Description */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline gap-2">
                          <p className="text-sm font-semibold text-white truncate">{log.userName}</p>
                          <span className="text-[10px] text-slate-500 font-mono flex-shrink-0">
                            {formatTimestamp(log.timestamp)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 truncate">
                          {log.action} <span className="text-slate-300 font-medium">{log.target}</span>
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Micro summary */}
            <div className="border-t border-slate-800/60 pt-4 mt-4 flex items-center justify-between text-xs text-slate-500 font-semibold uppercase tracking-wider">
              <span>Sync status</span>
              <span className="text-emerald-400 font-mono">100% active</span>
            </div>
          </div>

        </section>
      </div>
    </div>
  );
};

// Activity Specific Icons
interface ActivityIconProps {
  type: ActivityLog['type'];
}
const ActivityIcon: React.FC<ActivityIconProps> = ({ type }) => {
  switch (type) {
    case 'signup':
      return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      );
    case 'purchase':
      return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      );
    case 'refund':
      return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15v-6a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
        </svg>
      );
    default:
      return (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
        </svg>
      );
  }
};

// Formats Firebase Timestamp to human-readable text
const formatTimestamp = (timestamp: any): string => {
  if (!timestamp) return 'Just now';
  
  // Handle Firestore Timestamp object or typical milliseconds
  const date = timestamp.seconds ? new Date(timestamp.seconds * 1000) : new Date(timestamp);
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

// Skeleton Loader components mimicking exact component structure
const SkeletonLoader: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8 font-sans animate-pulse">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Skeleton */}
        <div className="flex justify-between items-center border-b border-slate-800/60 pb-6">
          <div className="space-y-2">
            <div className="h-4 w-32 bg-slate-800 rounded-md" />
            <div className="h-8 w-56 bg-slate-800 rounded-md" />
          </div>
          <div className="h-10 w-44 bg-slate-800 rounded-xl" />
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-slate-900/40 border border-slate-850 rounded-2xl p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="h-3 w-20 bg-slate-800 rounded" />
                  <div className="h-7 w-28 bg-slate-800 rounded" />
                </div>
                <div className="h-10 w-10 bg-slate-800 rounded-xl" />
              </div>
              <div className="h-5 w-24 bg-slate-800/60 rounded-full" />
            </div>
          ))}
        </div>

        {/* Panels Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-slate-900/30 border border-slate-850 rounded-2xl p-6 h-80 space-y-6">
            <div className="flex justify-between">
              <div className="space-y-2">
                <div className="h-4 w-48 bg-slate-800 rounded" />
                <div className="h-3 w-36 bg-slate-800/60 rounded" />
              </div>
              <div className="h-6 w-24 bg-slate-800/60 rounded-full" />
            </div>
            <div className="h-48 w-full bg-slate-800/20 rounded-xl flex items-end p-4 justify-between gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-slate-800/40 rounded-t-md w-full" style={{ height: `${20 + i * 15}%` }} />
              ))}
            </div>
          </div>

          <div className="bg-slate-900/30 border border-slate-850 rounded-2xl p-6 h-80 space-y-6">
            <div className="space-y-2">
              <div className="h-4 w-36 bg-slate-800 rounded" />
              <div className="h-3 w-28 bg-slate-800/60 rounded" />
            </div>
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <div className="h-8 w-8 bg-slate-800 rounded-xl flex-shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-3.5 bg-slate-800 rounded w-1/3" />
                    <div className="h-3 bg-slate-800/60 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Full width premium Error state layout
interface ErrorStateProps {
  error: Error;
}
const ErrorState: React.FC<ErrorStateProps> = ({ error }) => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-slate-100">
      <div className="max-w-md w-full bg-slate-900/60 border border-rose-500/20 rounded-2xl p-8 text-center space-y-6 shadow-2xl backdrop-blur-md">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-500">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-white">System Sync Interrupted</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            There was a connection failure with Cloud Firestore. Please verify security parameters, credential limits or your database connection.
          </p>
        </div>
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-xs font-mono text-rose-400 break-words max-h-24 overflow-y-auto">
          {error.message}
        </div>
        <button 
          onClick={() => window.location.reload()} 
          className="w-full bg-gradient-to-r from-indigo-650 to-indigo-500 hover:from-indigo-600 hover:to-indigo-400 text-white rounded-xl py-3 font-semibold text-sm transition-all duration-300 shadow-lg shadow-indigo-500/10"
        >
          Retry Connection
        </button>
      </div>
    </div>
  );
};
