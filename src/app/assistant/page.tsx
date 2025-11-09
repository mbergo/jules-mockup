import React from 'react';
import ContextualSidebar from '@/components/assistant/ContextualSidebar';
import MainInteraction from '@/components/assistant/MainInteraction';
import DocumentControls from '@/components/assistant/DocumentControls';

const AssistantPage = () => {
  return (
    <div className="flex flex-1 overflow-hidden h-full">
      <ContextualSidebar />
      <MainInteraction />
      <DocumentControls />
    </div>
  );
};

export default AssistantPage;
