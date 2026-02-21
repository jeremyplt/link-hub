const PROFILE = {
  name: "Jeremy Pitault",
  bio: "Building apps with AI. Creator of Shinobi Japanese (250K+ downloads).",
  avatar: "https://github.com/jeremyplt.png",
};

const LINKS = [
  {
    title: "🎬 YouTube",
    description: "Dev tutorials, app building, AI tools",
    url: "https://youtube.com/@jeremypitault",
    color: "bg-red-500 hover:bg-red-600",
  },
  {
    title: "🥷 Shinobi Japanese",
    description: "Learn Japanese through stories - 250K+ downloads",
    url: "https://shinobiapp.com",
    color: "bg-purple-600 hover:bg-purple-700",
  },
  {
    title: "🎓 App Secrets (Skool)",
    description: "Build a profitable app in 28 days",
    url: "https://www.skool.com/app-secrets",
    color: "bg-yellow-500 hover:bg-yellow-600",
  },
  {
    title: "🛍️ Self Made Theme",
    description: "Premium Shopify theme for entrepreneurs",
    url: "https://selfmadetheme.com",
    color: "bg-emerald-600 hover:bg-emerald-700",
  },
  {
    title: "🐙 GitHub",
    description: "Open source projects and tools",
    url: "https://github.com/jeremyplt",
    color: "bg-gray-800 hover:bg-gray-900",
  },
  {
    title: "𝕏 Twitter",
    description: "Thoughts on dev, AI, and building in public",
    url: "https://twitter.com/jeremypitault",
    color: "bg-black hover:bg-gray-800",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-black flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">
        {/* Profile */}
        <div className="text-center space-y-3">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            className="w-24 h-24 rounded-full mx-auto border-4 border-white/20 shadow-xl"
          />
          <h1 className="text-2xl font-bold text-white">{PROFILE.name}</h1>
          <p className="text-gray-300 text-sm">{PROFILE.bio}</p>
        </div>

        {/* Links */}
        <div className="space-y-3">
          {LINKS.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`block w-full ${link.color} text-white rounded-xl p-4 transition-all transform hover:scale-[1.02] hover:shadow-lg`}
            >
              <p className="font-semibold">{link.title}</p>
              <p className="text-xs text-white/70">{link.description}</p>
            </a>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs">
          Built with Next.js
        </p>
      </div>
    </main>
  );
}
