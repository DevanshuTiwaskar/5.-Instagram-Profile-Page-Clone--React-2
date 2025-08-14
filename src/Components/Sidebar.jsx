import { useState } from "react";

export default function Sidebar() {
  const [active, setActive] = useState("Profile");

  const menu = [
    { name: "Home", icon: HomeIcon },
    { name: "Search", icon: SearchIcon },
    { name: "Explore", icon: ExploreIcon },
    { name: "Reels", icon: ReelsIcon },
    { name: "Messages", icon: MessagesIcon, badge: 3 },
    { name: "Notifications", icon: NotificationsIcon, badge: 1 },
    { name: "Create", icon: CreateIcon },
    { name: "Dashboard", icon: DashboardIcon },
    { name: "Profile", icon: ProfileIcon },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex fixed h-screen w-64 border-r border-gray-200 flex-col justify-between px-4 py-6 bg-white text-black">
        {/* Logo */}
        <div>
          <div className="px-2 mb-8">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmW6Ork6idHNOFfvbmcXllJke67X87YdgtVQ&s"
              alt="Instagram"
              className="w-32"
            />
          </div>

          {/* Menu */}
          <nav className="flex flex-col gap-1">
            {menu.map((item) => (
              <button
                key={item.name}
                onClick={() => setActive(item.name)}
                className={`flex items-center gap-4 px-3 py-2 rounded-lg transition hover:bg-gray-100 ${
                  active === item.name ? "font-semibold bg-gray-100" : "font-normal"
                }`}
              >
                <item.icon />
                <span className="text-sm">{item.name}</span>
                {item.badge && (
                  <span className="ml-auto bg-red-500 text-xs px-2 py-0.5 rounded-full text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Links */}
        <div className="flex flex-col gap-2 mt-6">
          <button className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100">
            <MenuIcon /> <span className="text-sm">More</span>
          </button>
          <button className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100">
            <MetaIcon /> <span className="text-sm">Also from Meta</span>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 w-full bg-white text-black border-t border-gray-200 flex justify-around py-2 md:hidden">
        {menu.map((item) => (
          <button
            key={item.name}
            onClick={() => setActive(item.name)}
            className={`relative flex flex-col items-center text-xs ${
              active === item.name ? "text-black" : "text-gray-400"
            }`}
          >
            <item.icon />
            <span className="mt-1">{item.name}</span>
            {item.badge && (
              <span className="absolute top-0 right-3 bg-red-500 text-white text-[10px] px-1 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </div>
    </>
  );
}

/* Icons — replace emojis with real SVG later */
function HomeIcon() { return <span>🏠</span>; }
function SearchIcon() { return <span>🔍</span>; }
function ExploreIcon() { return <span>🧭</span>; }
function ReelsIcon() { return <span>🎬</span>; }
function MessagesIcon() { return <span>💬</span>; }
function NotificationsIcon() { return <span>❤️</span>; }
function CreateIcon() { return <span>➕</span>; }
function DashboardIcon() { return <span>📊</span>; }
function ProfileIcon() { return <span>👤</span>; }
function MenuIcon() { return <span>☰</span>; }
function MetaIcon() { return <span>🖥️</span>; }