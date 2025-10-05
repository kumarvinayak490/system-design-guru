
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { TopicSelector } from './components/TopicSelector';
import { ContentDisplay } from './components/ContentDisplay';
import { generateSystemDesignExplanation } from './services/geminiService';
import { Status } from './types';
import { TOPICS, Topic } from './constants';

const App: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [content, setContent] = useState<string>('');
  const [status, setStatus] = useState<Status>(Status.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleSelectTopic = useCallback(async (topic: Topic) => {
    setSelectedTopic(topic);
    setStatus(Status.LOADING);
    setContent('');
    setError(null);

    try {
      const explanation = await generateSystemDesignExplanation(topic.prompt);
      setContent(explanation);
      setStatus(Status.SUCCESS);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate explanation. ${errorMessage}`);
      setStatus(Status.ERROR);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/3 lg:w-1/4">
          <TopicSelector
            topics={TOPICS}
            selectedTopic={selectedTopic}
            onSelectTopic={handleSelectTopic}
            isLoading={status === Status.LOADING}
          />
        </aside>
        <section className="w-full md:w-2/3 lg:w-3/4 bg-slate-800/50 rounded-lg p-1 md:p-2">
           <ContentDisplay
            status={status}
            content={content}
            error={error}
            topicTitle={selectedTopic?.title}
          />
        </section>
      </main>
    </div>
  );
};

export default App;
