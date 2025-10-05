import React from 'react';
import { Status } from '../types';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';

interface ContentDisplayProps {
  status: Status;
  content: string;
  error: string | null;
  topicTitle?: string;
}

const parseContent = (text: string) => {
  // Fix: Use React.ReactElement instead of JSX.Element to resolve namespace error.
  const elements: React.ReactElement[] = [];
  const lines = text.split('\n');
  let inList = false;
  // Fix: Use React.ReactElement instead of JSX.Element to resolve namespace error.
  let listItems: React.ReactElement[] = [];

  const flushList = () => {
    if (inList) {
      elements.push(<ul key={`ul-${elements.length}`} className="list-disc list-inside space-y-2 mb-4 pl-4">{listItems}</ul>);
      listItems = [];
      inList = false;
    }
  };
  
  lines.forEach((line, index) => {
    line = line.trim();
    if (line.startsWith('## ')) {
      flushList();
      elements.push(<h2 key={index} className="text-2xl font-bold text-cyan-400 mt-6 mb-3 border-b border-slate-600 pb-2">{line.substring(3)}</h2>);
    } else if (line.startsWith('* ')) {
      if (!inList) {
        inList = true;
      }
      const listItemContent = line.substring(2);
      const parts = listItemContent.split('**').map((part, i) => 
        i % 2 === 1 ? <strong key={i} className="font-semibold text-slate-100">{part}</strong> : <span key={i}>{part}</span>
      );
      listItems.push(<li key={`${index}-${listItems.length}`}>{parts}</li>);
    } else if (line) {
      flushList();
      const parts = line.split('**').map((part, i) => 
        i % 2 === 1 ? <strong key={i} className="font-semibold text-slate-100">{part}</strong> : <span key={i}>{part}</span>
      );
      elements.push(<p key={index} className="mb-4 leading-relaxed">{parts}</p>);
    }
  });

  flushList(); // Add any remaining list
  return elements;
};

export const ContentDisplay: React.FC<ContentDisplayProps> = ({ status, content, error, topicTitle }) => {
  const renderContent = () => {
    switch (status) {
      case Status.IDLE:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.251.023.501.05.75.082m.75.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-semibold">Welcome to System Design Guru</h3>
            <p>Select a topic from the left to begin your learning journey.</p>
          </div>
        );
      case Status.LOADING:
        return <LoadingSpinner message={`Generating explanation for ${topicTitle}...`} />;
      case Status.ERROR:
        return <ErrorMessage message={error} />;
      case Status.SUCCESS:
        return (
            <div className="prose prose-invert max-w-none">
                {parseContent(content)}
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full w-full overflow-y-auto p-4 md:p-6 bg-slate-800 rounded-md">
      {renderContent()}
    </div>
  );
};