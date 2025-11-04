import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Button } from './Button';
import { CloseIcon, SparklesIcon, LoadingSpinnerIcon } from './Icons';
import type { Project } from '../App';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectCreated: (project: Project) => void;
}

type CreationMode = 'manual' | 'ai';

export const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose, onProjectCreated }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [creationMode, setCreationMode] = useState<CreationMode>('manual');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Reset state when modal opens
      setName('');
      setDescription('');
      setError('');
      setCreationMode('manual');
      setAiPrompt('');
      setIsGenerating(false);
    }
  }, [isOpen]);

  const handleGenerate = async () => {
    if (!aiPrompt.trim()) {
      setError('Please enter a project concept.');
      return;
    }
    if (!process.env.API_KEY) {
      setError('AI generation is currently unavailable.');
      console.error("API_KEY is not set.");
      return;
    }

    setError('');
    setIsGenerating(true);

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Based on the following architectural project concept, generate a concise and professional project name and a detailed project description suitable for a project gallery. Concept: "${aiPrompt}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        name: {
                            type: Type.STRING,
                            description: "A short, professional name for the architectural project."
                        },
                        description: {
                            type: Type.STRING,
                            description: "A detailed, engaging description of the project, its style, materials, and intent."
                        }
                    },
                    required: ["name", "description"]
                },
            },
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);

        if (result.name && result.description) {
          setName(result.name);
          setDescription(result.description);
          setCreationMode('manual'); // Switch to manual mode to show the populated fields
        } else {
          throw new Error("Invalid response structure from AI.");
        }

    } catch (e) {
      console.error("Failed to generate project details:", e);
      setError("Sorry, we couldn't generate the project details. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Project name is required.');
      return;
    }
    setError('');
    onProjectCreated({ name, description });
  };

  if (!isOpen) {
    return null;
  }

  const renderContent = () => {
    if (creationMode === 'ai') {
      return (
        <div className="space-y-6">
          <div>
            <label htmlFor="aiPrompt" className="text-sm font-medium text-white/70 block mb-2">
              Project Concept
            </label>
            <textarea
              id="aiPrompt"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="e.g., A brutalist art museum in a coastal city, focusing on raw concrete and natural light."
              className="w-full bg-black/30 border border-white/20 rounded-md p-3 focus:ring-2 focus:ring-gold focus:outline-none resize-none"
              rows={4}
            />
          </div>
          <div className="pt-2">
            <Button onClick={handleGenerate} variant="primary" className="w-full" disabled={isGenerating}>
              <span className="flex items-center justify-center gap-2">
                {isGenerating ? <LoadingSpinnerIcon className="w-5 h-5 animate-spin" /> : <SparklesIcon className="w-5 h-5" />}
                {isGenerating ? 'Generating...' : 'Generate Details'}
              </span>
            </Button>
          </div>
        </div>
      );
    }

    return (
       <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="projectName" className="text-sm font-medium text-white/70 block mb-2">
            Project Name
          </label>
          <input
            id="projectName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Downtown Residential Tower"
            className="w-full bg-black/30 border border-white/20 rounded-md p-3 focus:ring-2 focus:ring-gold focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="projectDescription" className="text-sm font-medium text-white/70 block mb-2">
            Project Description (Optional)
          </label>
          <textarea
            id="projectDescription"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="A brief description of the project, its goals, or client."
            className="w-full bg-black/30 border border-white/20 rounded-md p-3 focus:ring-2 focus:ring-gold focus:outline-none resize-none"
            rows={4}
          />
        </div>
        <div className="pt-2">
          <Button type="submit" variant="primary" className="w-full">
            Create Project
          </Button>
        </div>
      </form>
    );
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      onClick={onClose}
    >
      <div
        className="bg-gray-900 border border-white/10 rounded-lg shadow-2xl w-full max-w-lg relative transition-transform duration-300 transform"
        style={{ transform: isOpen ? 'scale(1)' : 'scale(0.95)' }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-project-modal-title"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors z-20"
        >
          <CloseIcon className="w-6 h-6" />
        </button>
        <div className="p-8">
          <h2 id="new-project-modal-title" className="text-2xl font-bold mb-2 text-center">Create New Project</h2>
          <p className="text-white/60 text-center mb-6">Organize your renders into projects to keep track of your work.</p>
          
          <div className="flex justify-center bg-black/20 p-1 rounded-md mb-8">
            <button onClick={() => setCreationMode('manual')} className={`px-4 py-2 text-sm font-semibold rounded ${creationMode === 'manual' ? 'bg-gold text-black' : 'text-white/70 hover:bg-white/10'} transition-colors`}>
              Manual
            </button>
            <button onClick={() => setCreationMode('ai')} className={`px-4 py-2 text-sm font-semibold rounded ${creationMode === 'ai' ? 'bg-gold text-black' : 'text-white/70 hover:bg-white/10'} transition-colors`}>
              Generate with AI
            </button>
          </div>
          
          {error && <p className="text-red-400 text-sm text-center mb-4">{error}</p>}
          {renderContent()}

        </div>
      </div>
    </div>
  );
};