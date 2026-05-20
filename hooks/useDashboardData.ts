"use client";

import { useState, useEffect } from 'react';
import { doc, onSnapshot, collection, query, orderBy, limit } from 'firebase/firestore';
import { db, isMock } from '../services/firebase/config';

export interface DashboardStats {
  totalUsers: number;
  totalRevenue: number;
  activeSessions: number;
  conversionRate: number;
  revenueHistory: { month: string; amount: number }[];
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  action: string;
  target: string;
  timestamp: any; // Firestore Timestamp or Date representation
  type: 'signup' | 'purchase' | 'refund' | 'login';
}

const MOCK_NAMES = [
  'Sophia Miller', 'Jackson Vance', 'Liam Henderson', 'Olivia Bennett', 
  'Ethan Thorne', 'Mia Gallagher', 'Noah Sterling', 'Ava Montgomery'
];

const MOCK_ACTIONS = {
  signup: 'created a new account',
  purchase: 'purchased Premium Enterprise Plan',
  refund: 'requested refund for Invoice #1922',
  login: 'logged into the client dashboard'
};

export const useDashboardData = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);

    if (isMock || !db) {
      console.log("⚡ Dashboard Hook running in offline Live Demo Mode.");
      
      // 1. Seed initial realistic stats
      const initialStats: DashboardStats = {
        totalUsers: 14208,
        totalRevenue: 384200,
        activeSessions: 342,
        conversionRate: 4.82,
        revenueHistory: [
          { month: 'DEC', amount: 48000 },
          { month: 'JAN', amount: 56000 },
          { month: 'FEB', amount: 72000 },
          { month: 'MAR', amount: 95000 },
          { month: 'APR', amount: 110000 },
          { month: 'MAY', amount: 128000 },
        ]
      };

      // 2. Seed initial activities
      const initialActivities: ActivityLog[] = [
        {
          id: 'mock-1',
          userId: 'usr-1',
          userName: 'Emma Watson',
          action: 'purchased Premium Enterprise Plan',
          target: '($899)',
          timestamp: { seconds: Math.floor(Date.now() / 1000) - 120 },
          type: 'purchase'
        },
        {
          id: 'mock-2',
          userId: 'usr-2',
          userName: 'Marcus Aurelius',
          action: 'created a new account',
          target: '',
          timestamp: { seconds: Math.floor(Date.now() / 1000) - 340 },
          type: 'signup'
        },
        {
          id: 'mock-3',
          userId: 'usr-3',
          userName: 'Julius Caesar',
          action: 'logged into the client dashboard',
          target: '',
          timestamp: { seconds: Math.floor(Date.now() / 1000) - 900 },
          type: 'login'
        },
        {
          id: 'mock-4',
          userId: 'usr-4',
          userName: 'Alexander Great',
          action: 'requested refund for Invoice #1922',
          target: '($45)',
          timestamp: { seconds: Math.floor(Date.now() / 1000) - 1800 },
          type: 'refund'
        },
        {
          id: 'mock-5',
          userId: 'usr-5',
          userName: 'Cleopatra VII',
          action: 'purchased Premium Enterprise Plan',
          target: '($899)',
          timestamp: { seconds: Math.floor(Date.now() / 1000) - 3600 },
          type: 'purchase'
        }
      ];

      setStats(initialStats);
      setActivities(initialActivities);
      setLoading(false);

      // 3. Simulate high-fidelity real-time changes
      const interval = setInterval(() => {
        setStats((prevStats) => {
          if (!prevStats) return null;
          
          // Randomly change active sessions (+/- 12 users)
          const sessionDelta = Math.floor(Math.random() * 25) - 12;
          const newActiveSessions = Math.max(10, prevStats.activeSessions + sessionDelta);
          
          // Calculate growth conversions
          const userDelta = Math.random() > 0.6 ? 1 : 0;
          const newTotalUsers = prevStats.totalUsers + userDelta;
          
          let newTotalRevenue = prevStats.totalRevenue;
          let purchaseLogged = false;

          // Trigger simulated purchases randomly (15% chance per tick)
          if (Math.random() > 0.85) {
            const purchaseAmount = Math.random() > 0.8 ? 899 : 299;
            newTotalRevenue += purchaseAmount;
            purchaseLogged = true;

            // Update current month revenue in graph
            const updatedHistory = [...prevStats.revenueHistory];
            const currentMonthIdx = updatedHistory.length - 1;
            updatedHistory[currentMonthIdx].amount += purchaseAmount;
          }

          // Register new activity in log
          if (userDelta > 0 || purchaseLogged) {
            setActivities((prevList) => {
              const type = purchaseLogged ? 'purchase' : 'signup';
              const name = MOCK_NAMES[Math.floor(Math.random() * MOCK_NAMES.length)];
              const action = MOCK_ACTIONS[type];
              const target = purchaseLogged ? (Math.random() > 0.8 ? '($899)' : '($299)') : '';
              
              const newLog: ActivityLog = {
                id: `mock-${Date.now()}`,
                userId: `usr-${Math.floor(Math.random() * 1000)}`,
                userName: name,
                action: action,
                target: target,
                timestamp: { seconds: Math.floor(Date.now() / 1000) },
                type: type
              };
              
              return [newLog, ...prevList.slice(0, 4)];
            });
          }

          return {
            ...prevStats,
            activeSessions: newActiveSessions,
            totalUsers: newTotalUsers,
            totalRevenue: newTotalRevenue
          };
        });
      }, 3000);

      return () => clearInterval(interval);
    }

    // --- Production Mode: Cloud Firestore Realtime Listeners ---
    console.log("🔥 Connecting to Live Cloud Firestore...");
    
    // 1. Listen to optimized Single Stats Document
    const statsDocRef = doc(db, 'stats', 'dashboard');
    const unsubscribeStats = onSnapshot(
      statsDocRef,
      (docSnap) => {
        if (docSnap.exists()) {
          setStats(docSnap.data() as DashboardStats);
        } else {
          setError(new Error("Dashboard stats document '/stats/dashboard' not found in Firestore."));
        }
        setLoading(false);
      },
      (err) => {
        console.error("Firestore stats connection error:", err);
        setError(err);
        setLoading(false);
      }
    );

    // 2. Listen to Recent Activities with limited size
    const activitiesQuery = query(
      collection(db, 'activities'),
      orderBy('timestamp', 'desc'),
      limit(5)
    );

    const unsubscribeActivities = onSnapshot(
      activitiesQuery,
      (querySnapshot) => {
        const logs: ActivityLog[] = [];
        querySnapshot.forEach((docSnap) => {
          logs.push({
            id: docSnap.id,
            ...docSnap.data()
          } as ActivityLog);
        });
        setActivities(logs);
      },
      (err) => {
        console.error("Firestore activities connection error:", err);
        setError(err);
      }
    );

    // Clean up connections on unmount
    return () => {
      unsubscribeStats();
      unsubscribeActivities();
    };
  }, []);

  return { stats, activities, loading, error };
};
