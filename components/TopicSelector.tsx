
import React from 'react';
import { Topic } from '../constants';

interface TopicSelectorProps {
  topics: Topic[];
  selectedTopic: Topic | null;
  onSelectTopic: (topic: Topic) => void;
  isLoading: boolean;
}

export const TopicSelector: React.FC<TopicSelectorProps> = ({ topics, selectedTopic, onSelectTopic, isLoading }) => {
  return (
    <div className="bg-slate-800/50 rounded-lg p-4 h-full">
      <h2 className="text-xl font-semibold mb-4 text-slate-300 border-b border-slate-700 pb-2">Choose a Topic</h2>
      <ul className="space-y-2">
        {topics.map((topic) => (
          <li key={topic.id}>
            <button
              onClick={() => onSelectTopic(topic)}
              disabled={isLoading}
              className={`w-full text-left p-3 rounded-md transition-colors duration-200 text-sm md:text-base
                ${selectedTopic?.id === topic.id
                  ? 'bg-cyan-600 text-white font-semibold shadow-lg'
                  : 'bg-slate-700/50 hover:bg-slate-700 text-slate-300'
                }
                ${isLoading ? 'cursor-not-allowed opacity-60' : ''}
              `}
            >
              {topic.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
