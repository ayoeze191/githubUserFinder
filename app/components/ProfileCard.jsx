"use client";

import { motion } from "framer-motion";
import { FaTwitter } from "react-icons/fa";
import {
  MapPin,
  Link as LinkIcon,
  Building2,
  Calendar,
  Users,
  Star,
  GitFork,
  Copy,
  ExternalLink,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function ProfileCard({ user }) {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, type: "spring" }}
      className="glass-card rounded-3xl overflow-hidden max-w-2xl mx-auto"
    >
      {/* Cover gradient */}
      <div className="h-28 bg-gradient-to-r from-teal-600/20 to-purple-600/20" />

      <div className="px-6 pb-8 relative">
        {/* Avatar */}
        <div className="relative -mt-12 mb-4 flex justify-between items-end">
          <motion.img
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            src={user.avatar_url}
            alt={user.login}
            className="w-24 h-24 rounded-2xl border-4 border-gray-900 shadow-xl"
          />
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm bg-white/10 hover:bg-teal-600/80 transition px-4 py-2 rounded-xl flex items-center gap-2"
          >
            View Profile <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Name & Username */}
        <div className="mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-2xl font-bold text-white">
              {user.name || user.login}
            </h2>
            <button
              onClick={() => copyToClipboard(user.login)}
              className="text-gray-400 hover:text-teal-400 transition"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-teal-400">@{user.login}</p>
        </div>

        {/* Bio */}
        {user.bio && (
          <p className="text-gray-300 mb-5 leading-relaxed">{user.bio}</p>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            {
              label: "Repos",
              value: user.public_repos,
              icon: <GitFork className="w-4 h-4" />,
            },
            {
              label: "Followers",
              value: user.followers,
              icon: <Users className="w-4 h-4" />,
            },
            {
              label: "Following",
              value: user.following,
              icon: <Star className="w-4 h-4" />,
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="glass rounded-xl p-3 text-center"
            >
              <div className="flex items-center justify-center gap-1 text-teal-400 mb-1">
                {stat.icon}
              </div>
              <p className="text-xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Details */}
        <div className="space-y-2 text-sm">
          {user.location && (
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin className="w-4 h-4 text-teal-400" />
              <span>{user.location}</span>
            </div>
          )}
          {user.company && (
            <div className="flex items-center gap-2 text-gray-300">
              <Building2 className="w-4 h-4 text-teal-400" />
              <span>{user.company}</span>
            </div>
          )}
          {user.twitter_username && (
            <div className="flex items-center gap-2 text-gray-300">
              <FaTwitter className="w-4 h-4 text-teal-400" />
              <a
                href={`https://twitter.com/${user.twitter_username}`}
                target="_blank"
                className="hover:text-teal-400 transition"
              >
                @{user.twitter_username}
              </a>
            </div>
          )}
          {user.blog && (
            <div className="flex items-center gap-2 text-gray-300">
              <LinkIcon className="w-4 h-4 text-teal-400" />
              <a
                href={
                  user.blog.startsWith("http")
                    ? user.blog
                    : `https://${user.blog}`
                }
                target="_blank"
                className="hover:text-teal-400 transition truncate"
              >
                {user.blog.replace(/^https?:\/\//, "")}
              </a>
            </div>
          )}
          <div className="flex items-center gap-2 text-gray-400 text-xs pt-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>
              Joined {formatDistanceToNow(new Date(user.created_at))} ago
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
