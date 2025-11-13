"use client";

import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [userData, setUserData] = useState<any>(null);

  // Load user info
  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getUser();
      if (data?.user) {
        setUserData({
          name: data.user.user_metadata?.name || "User",
          email: data.user.email,
          amount: "$49", // PowerOfAum price
        });
      }
    }
    loadUser();
  }, []);

  const handleCheckout = async () => {
    setMessage("");
    setLoading(true);

    try {
      const { data: session } = await supabase.auth.getUser();

      if (!session.user) {
        setMessage("Please log in before proceeding.");
        setLoading(false);
        return;
      }

      const res = await fetch(
        "https://api.crowbarltd.com/api/stripe/create-checkout-session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Bridge-Token": process.env.NEXT_BRIDGE_TOKEN || "",
          },
          body: JSON.stringify({
            email: session.user.email,
            product_type: "powerofaum",
          }),
        }
      );

      const data = await res.json();

      await fetch("https://api.crowbarltd.com/api/stripe/sync-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Bridge-Token": process.env.NEXT_BRIDGE_TOKEN || "",
        },
        body: JSON.stringify({
          email: session.user.email,
          product_type: "powerofaum",
        }),
      });

      if (data?.url) {
        window.location.href = data.url;
      } else {
        setMessage("Unexpected error: No checkout URL received.");
      }
    } catch (err) {
      setMessage("Payment initialization failed. Try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <main className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
            PowerOfAum Checkout
          </h1>

          {!userData ? (
            <p className="text-center text-gray-600">Loading your details...</p>
          ) : (
            <>
              {/* Name */}
              <div className="mb-4">
                <label className="text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  value={userData.name}
                  readOnly
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-gray-100 text-gray-700 cursor-not-allowed"
                />
              </div>

              {/* Email */}
              <div className="mb-4">
                <label className="text-sm font-semibold text-gray-700">
                  Email Address
                </label>
                <input
                  type="text"
                  value={userData.email}
                  readOnly
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-gray-100 text-gray-700 cursor-not-allowed"
                />
              </div>

              {/* Amount */}
              <div className="mb-6">
                <label className="text-sm font-semibold text-gray-700">
                  Amount
                </label>
                <input
                  type="text"
                  value={userData.amount}
                  readOnly
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-gray-100 text-gray-700 cursor-not-allowed"
                />
              </div>

              {/* Pay Button */}
              <button
                onClick={handleCheckout}
                disabled={loading}
                className={`w-full py-3 rounded-lg text-white text-lg font-semibold ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700 transition"
                }`}
              >
                {loading ? "Processing..." : "Pay Now"}
              </button>

              {message && (
                <p className="text-red-500 text-center mt-4">{message}</p>
              )}
            </>
          )}
        </div>
      </main>
    </Layout>
  );
}
