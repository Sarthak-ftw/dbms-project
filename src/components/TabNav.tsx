import { useState } from 'react';

const tabs = ['All', 'Following', 'Fashion', 'Makeup', 'Interior', 'Art', 'Travel', 'Food'];

export default function TabNav() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="fixed top-[73px] left-0 right-0 bg-white z-40 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide py-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-gray-900 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
