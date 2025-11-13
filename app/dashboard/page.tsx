"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Layout from "@/components/Layout";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
      setLoading(false);
    }

    loadUser();
  }, []);

  if (loading)
    return (
      <Layout>
        <p className="text-center mt-10">Loading...</p>
      </Layout>
    );

  if (!user)
    return (
      <Layout>
        <p className="text-center mt-10 text-red-500">
          Please log in to view your dashboard.
        </p>
      </Layout>
    );

  return (
    <Layout>
      <main className="max-w-4xl mx-auto py-16 px-6">
        <h1 className="text-4xl font-bold text-green-700 text-center mb-8">
          Welcome 
        </h1>

        <p className="text-center text-gray-700 mb-10 text-lg">
          Logged in as <strong>{user.email}</strong>
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white shadow-md p-6 rounded-xl text-center border">
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              My Courses
            </h3>
            <p className="text-gray-600 mb-4">
              Explore mindfulness and spiritual learning.
            </p>
            <button className="text-green-600 hover:text-green-700 font-medium">
              Coming Soon →
            </button>
          </div>

          <div className="bg-white shadow-md p-6 rounded-xl text-center border">
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              Meditation Library
            </h3>
            <p className="text-gray-600 mb-4">
              Guided sessions for inner peace and focus.
            </p>
            <button className="text-green-600 hover:text-green-700 font-medium">
              Coming Soon →
            </button>
          </div>

          <div className="bg-white shadow-md p-6 rounded-xl text-center border">
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              My Journey
            </h3>
            <p className="text-gray-600 mb-4">
              Track growth, reflections & spiritual progress.
            </p>
            <button className="text-green-600 hover:text-green-700 font-medium">
              Coming Soon →
            </button>
          </div>

        </div>
      </main>
    </Layout>
  );
}
