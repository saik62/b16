import React from "react";
import { motion } from "framer-motion";
import { Instagram, ExternalLink, Heart, MessageCircle } from "lucide-react";

const posts = [
  {
    id: 1,
    type: "treatment",
    label: "Skin Glow Treatment",
    likes: "248",
    comments: "19",
    gradient: "from-rose-100 via-pink-50 to-orange-50",
    accent: "bg-rose-200",
    textColor: "text-rose-700",
    icon: "✨",
    caption: "Radiant skin starts here. See the glow-up transformation at B18!",
  },
  {
    id: 2,
    type: "before-after",
    label: "Acne Transformation",
    likes: "512",
    comments: "43",
    gradient: "from-teal-50 via-cyan-50 to-sky-50",
    accent: "bg-teal-200",
    textColor: "text-teal-700",
    icon: "🌿",
    caption: "Before & After — Acne treatment results that speak for themselves.",
  },
  {
    id: 3,
    type: "clinic",
    label: "Inside the Clinic",
    likes: "187",
    comments: "12",
    gradient: "from-amber-50 via-yellow-50 to-orange-50",
    accent: "bg-amber-200",
    textColor: "text-amber-700",
    icon: "🏥",
    caption: "State-of-the-art equipment for world-class dermatology care.",
  },
  {
    id: 4,
    type: "tip",
    label: "Skincare Tip",
    likes: "390",
    comments: "28",
    gradient: "from-purple-50 via-fuchsia-50 to-pink-50",
    accent: "bg-purple-200",
    textColor: "text-purple-700",
    icon: "💡",
    caption: "Expert skincare tips from Dr. Pooja — your skin will thank you!",
  },
  {
    id: 5,
    type: "prp",
    label: "PRP Hair Therapy",
    likes: "334",
    comments: "31",
    gradient: "from-emerald-50 via-green-50 to-teal-50",
    accent: "bg-emerald-200",
    textColor: "text-emerald-700",
    icon: "🌱",
    caption: "Hair regrowth is real! PRP therapy results at B18 Skin Clinic.",
  },
  {
    id: 6,
    type: "laser",
    label: "Laser Treatment",
    likes: "421",
    comments: "37",
    gradient: "from-blue-50 via-indigo-50 to-violet-50",
    accent: "bg-blue-200",
    textColor: "text-blue-700",
    icon: "⚡",
    caption: "Advanced laser technology for flawless, smooth skin.",
  },
];

const InstagramFeed = () => {
  return (
    <section id="instagram" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center">
              <Instagram size={18} className="text-white" />
            </div>
            <a
              href="https://www.instagram.com/b18skinclinic/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-800 font-bold text-lg hover:text-pink-600 transition-colors"
              data-testid="link-instagram-handle"
            >
              @b18skinclinic
            </a>
          </div>
          <span className="text-primary text-sm font-semibold tracking-widest uppercase block mb-3">
            Instagram
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Follow our journey
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Stay updated with the latest treatments, skin care tips, and patient transformations from Dr. Pooja's clinic.
          </p>
        </motion.div>

        {/* Instagram-style profile strip */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12 bg-gray-50 border border-gray-100 rounded-2xl p-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {/* Profile pic */}
          <div className="w-20 h-20 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex-shrink-0">
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-white">
              <img
                src="/clinic-logo.png"
                alt="B18 Skin Clinic Instagram"
                className="w-full h-full object-contain bg-[#2D2D2D] p-2"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-8 text-center">
            {[
              { label: "Posts", value: "180+" },
              { label: "Followers", value: "5K+" },
              { label: "Following", value: "250" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-bold text-gray-900 text-lg leading-none">{stat.value}</p>
                <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Follow button */}
          <a
            href="https://www.instagram.com/b18skinclinic/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-sm rounded-full px-6 py-2.5 hover:opacity-90 transition-opacity shadow-md"
            data-testid="button-instagram-follow"
          >
            <Instagram size={15} />
            Follow
          </a>
        </motion.div>

        {/* Post grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {posts.map((post, index) => (
            <motion.a
              key={post.id}
              href="https://www.instagram.com/b18skinclinic/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.07 * index, duration: 0.5 }}
              viewport={{ once: true }}
              data-testid={`instagram-post-${post.id}`}
            >
              {/* Background gradient */}
              <div className={`w-full h-full bg-gradient-to-br ${post.gradient} flex flex-col items-center justify-center p-5 transition-transform duration-300 group-hover:scale-105`}>
                <div className={`w-14 h-14 rounded-full ${post.accent} flex items-center justify-center text-2xl mb-3`}>
                  {post.icon}
                </div>
                <p className={`font-bold text-sm text-center ${post.textColor} leading-tight`}>
                  {post.label}
                </p>
                <p className="text-gray-500 text-xs text-center mt-2 leading-relaxed line-clamp-2 hidden md:block">
                  {post.caption}
                </p>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl">
                <div className="flex items-center gap-5 text-white">
                  <div className="flex items-center gap-1.5">
                    <Heart size={18} fill="white" />
                    <span className="text-sm font-semibold">{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageCircle size={18} fill="white" />
                    <span className="text-sm font-semibold">{post.comments}</span>
                  </div>
                </div>
                <p className="text-white/80 text-xs mt-3 px-4 text-center line-clamp-2">
                  {post.caption}
                </p>
              </div>

              {/* Instagram icon badge */}
              <div className="absolute top-3 right-3 w-7 h-7 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Instagram size={13} className="text-pink-500" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <a
            href="https://www.instagram.com/b18skinclinic/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-pink-300 text-pink-600 font-semibold rounded-full px-8 py-3 hover:bg-pink-50 transition-colors"
            data-testid="link-view-instagram"
          >
            <Instagram size={18} />
            View All Posts on Instagram
            <ExternalLink size={14} />
          </a>
          <p className="text-gray-400 text-sm mt-3">
            Follow <strong className="text-gray-600">@b18skinclinic</strong> for daily skin care tips, treatment updates &amp; more
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramFeed;
