"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import ErrorMessage from "./components/ErrorMessage";
import { fetchGitHubUser } from "./lib/githubApi";
import { FaGithub } from "react-icons/fa";

export default function Home() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (username) => {
    setIsLoading(true);
    setError(null);
    setUser(null);

    try {
      const result = await fetchGitHubUser(username);
      setUser(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch user");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-purple-600 flex items-center justify-center">
              <FaGithub className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            GitHub User Finder
          </h1>
          <p className="text-gray-400 text-lg">
            Search and view GitHub user profiles in style
          </p>
        </motion.div>

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {/* Loading State */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center mt-12"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 border-3 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
              <p className="text-gray-400">Fetching user data...</p>
            </div>
          </motion.div>
        )}

        {/* Error */}
        {error && (
          <ErrorMessage message={error} onDismiss={() => setError(null)} />
        )}

        {/* Profile Card */}
        {user && !isLoading && (
          <div className="mt-10">
            <ProfileCard user={user} />
          </div>
        )}

        {/* Empty State */}
        {!user && !isLoading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-16 text-gray-500"
          >
            <FaGithub className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p>Search for a GitHub user to see their profile</p>
            <p className="text-sm mt-2">Try: "torvalds", "gaearon", "vercel"</p>
          </motion.div>
        )}
      </div>
    </main>
  );
}
