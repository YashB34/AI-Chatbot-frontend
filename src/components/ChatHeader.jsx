import { BsSun, BsMoonStars } from "react-icons/bs";
import { MdDelete } from "react-icons/md";

export default function ChatHeader({ darkMode, setDarkMode, onDeleteCurrentChat }) {
  return (
    <div
      className={`
        border-b backdrop-blur-md transition
        ${darkMode
          ? "bg-gray-800/70 border-gray-700 text-white"
          : "bg-white/70 border-gray-200 text-black"
        }
      `}
    >
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Left: AI Avatar + Title */}
        <div className="flex items-center gap-3">
          <div
            className="
              w-10 h-10 rounded-full flex items-center justify-center text-white font-bold
              bg-gradient-to-br from-blue-600 to-blue-400
            "
          >
            AI
          </div>

          <div className="flex flex-col">
            <span className="font-semibold text-lg">Chatbot AI</span>
            <span className="text-green-500 text-sm">Online</span>
          </div>
        </div>

        {/* Right: Delete Chat + Dark Mode */}
        <div className="flex items-center gap-3">

          {/* DELETE CURRENT CHAT BUTTON */}
          <button
            onClick={onDeleteCurrentChat}
            className={`
              p-3 rounded-xl flex items-center gap-1 font-medium
              ${darkMode
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-red-500 hover:bg-red-600 text-white"
              }
            `}
            title="Delete Current Chat"
          >
            <MdDelete size={18} />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`
              p-3 rounded-xl flex items-center gap-2 text-sm font-medium transition
              ${darkMode
                ? "bg-gray-700 hover:bg-gray-600 text-yellow-300"
                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }
            `}
          >
            {darkMode ? (
              <>
                <BsSun size={18} /> Light
              </>
            ) : (
              <>
                <BsMoonStars size={18} /> Dark
              </>
            )}
          </button>

        </div>
      </div>
    </div>
  );
}
