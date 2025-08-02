import { MessageType } from '../types';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
  messages: MessageType[];
  startNewChat: () => void;
}

const Sidebar = ({ isOpen, toggleSidebar, messages, startNewChat }: SidebarProps) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <aside
        className={`fixed md:relative z-30 w-64 h-full bg-white border-r border-gray-200 transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 transition-transform duration-200 ease-in-out`}
      >
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-indigo-600">Cognix</h2>
        </div>
        <nav className="p-4">
          <button
            onClick={startNewChat}
            className="w-full text-left px-4 py-2 rounded-lg bg-indigo-100 text-indigo-700 mb-4"
          >
            + New Chat
          </button>
          <h3 className="text-sm font-medium text-gray-500 px-4 mb-2">Recent Chats</h3>
          <ul className="space-y-1">
            {messages.length > 1 && (
              <li>
                <button
                  onClick={() => {
                    toggleSidebar();
                  }}
                  className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 text-sm truncate"
                >
                  {messages[1].text.substring(0, 30)}...
                </button>
              </li>
            )}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;