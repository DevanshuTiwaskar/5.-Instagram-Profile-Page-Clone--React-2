import { useState } from "react";

export default function ProfileData() {
  const [activeTab, setActiveTab] = useState("posts");
  const [showModal, setShowModal] = useState(null);

  const posts = [
    { id: 1, image: "https://images.unsplash.com/photo-1735201334208-bfcda74f1bc0?w=500", likes: 230, comments: 18 },
    { id: 2, image: "https://plus.unsplash.com/premium_photo-1749751600727-3fb5c8af5c29?w=500", likes: 145, comments: 9 },
    { id: 3, image: "https://plus.unsplash.com/premium_photo-1670876808788-e7052cd2cd8b?w=500", likes: 87, comments: 2 },
    { id: 4, image: "https://images.unsplash.com/photo-1755023178101-9874bbe8407e?w=500", likes: 302, comments: 26 },
  ];

  const reels = [
    { id: 1, image: "https://images.unsplash.com/photo-1754898284154-62daf743b909?w=500", views: "12.4K" },
    { id: 2, image: "https://images.unsplash.com/photo-1754765297352-c63d9713895d?w=500", views: "8.9K" },
    { id: 3, image: "https://plus.unsplash.com/premium_photo-1754478593455-b7b69728242a?w=500", views: "6.1K" },
  ];

  const tagged = [
    { id: 1, image: "https://images.unsplash.com/photo-1754993583989-e204f673f680?w=500" },
    { id: 2, image: "https://images.unsplash.com/photo-1754764987594-2236e7736115?w=500" },
  ];

  const highlights = [
    { id: 1, name: "Travel", img: "https://images.unsplash.com/photo-1735201334208-bfcda74f1bc0?w=500" },
    { id: 2, name: "Food", img: "https://plus.unsplash.com/premium_photo-1749751600727-3fb5c8af5c29?w=500" },
    { id: 3, name: "Work", img: "https://plus.unsplash.com/premium_photo-1670876808788-e7052cd2cd8b?w=500" },
  ];

  const renderGrid = (items, type) => (
    <div className="grid grid-cols-3 gap-[2px] sm:gap-1 mt-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="relative group cursor-pointer"
          onClick={() => setShowModal(item.image)}
        >
          <img
            src={item.image}
            alt=""
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {type === "posts" && (
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-6 text-white font-semibold text-xs sm:text-sm">
              <div className="flex items-center gap-1">❤️ {item.likes}</div>
              <div className="flex items-center gap-1">💬 {item.comments}</div>
            </div>
          )}
          {type === "reels" && (
            <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs sm:text-sm px-2 py-1 rounded">
              ▶ {item.views}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 bg-white text-black font-sans min-h-screen">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
        <div className="w-24 h-24 sm:w-36 sm:h-36 rounded-full overflow-hidden border border-gray-300">
          <img
            src="/289742900_998438110858678_1670421062757488913_n.jpg"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <h2 className="text-lg sm:text-2xl font-semibold">devanshutiwaskar</h2>
            <div className="flex gap-2">
              <button className="px-4 py-1 border border-gray-400 rounded text-sm font-semibold hover:bg-gray-200">
                Edit profile
              </button>
              <button className="p-1 hover:bg-gray-200 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                  viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"
                  className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M12 6.75V3.75m0 18v-3m9-6h-3m-12 0H3m15.364-7.364l-2.121 2.121M6.757 17.243l-2.121 2.121m0-12.728l2.121 2.121m12.728 0l-2.121 2.121" />
                </svg>
              </button>
            </div>
          </div>
          {/* Stats */}
          <ul className="flex justify-between sm:justify-start sm:gap-8 text-sm mt-4">
            <li><span className="font-semibold">3</span> posts</li>
            <li><span className="font-semibold">1M</span> followers</li>
            <li><span className="font-semibold">180</span> following</li>
          </ul>
          {/* Bio */}
          <div className="text-sm leading-tight mt-2">
            <p className="font-semibold">Devanshu</p>
            <p className="text-gray-600">The fastest way to kill something special is to compare it to something else.</p>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="flex gap-4 mt-6 overflow-x-auto pb-2">
        <div className="flex flex-col items-center gap-1 cursor-pointer">
          <div className="w-16 h-16 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"
              className="w-8 h-8 text-gray-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <span className="text-xs text-gray-600">New</span>
        </div>
        {highlights.map((highlight) => (
          <div key={highlight.id} className="flex flex-col items-center gap-1">
            <div className="w-16 h-16 rounded-full border border-gray-300 overflow-hidden hover:scale-105 transition-transform">
              <img src={highlight.img} alt={highlight.name} className="w-full h-full object-cover" />
            </div>
            <span className="text-xs truncate w-16 text-center text-gray-600">{highlight.name}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-8 border-t border-gray-300 flex justify-center gap-8 text-xs sm:text-sm uppercase tracking-wider">
        {["posts", "reels", "tagged"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 font-semibold relative ${
              activeTab === tab ? "text-black" : "text-gray-400"
            }`}
          >
            {tab}
            {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"></span>}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === "posts" && renderGrid(posts, "posts")}
      {activeTab === "reels" && renderGrid(reels, "reels")}
      {activeTab === "tagged" && renderGrid(tagged, "tagged")}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(null)}>
          <div className="max-w-3xl w-full relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowModal(null)}
              className="absolute top-2 right-2 text-white text-3xl font-bold">×</button>
            <img src={showModal} alt="" className="w-full object-contain rounded" />
          </div>
        </div>
      )}
    </div>
  );
}