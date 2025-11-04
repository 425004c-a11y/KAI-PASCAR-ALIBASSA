import React, { memo } from 'react';
import { Button } from './Button';
import { FolderIcon } from './Icons';
import { Project } from '../App';

interface ProjectGalleryProps {
  projects: Project[];
  onNewProjectClick: () => void;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = memo(({ projects, onNewProjectClick }) => {
    if (projects.length === 0) {
        return (
             <section className="py-20">
                <div className="container mx-auto px-6 text-center">
                    <FolderIcon className="w-16 h-16 text-white/20 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold mb-4">Your Projects</h2>
                    <p className="text-white/60 mb-8 max-w-lg mx-auto">Create a project to organize your renders and collaborate with your team.</p>
                    <Button onClick={onNewProjectClick} variant="primary">Create New Project</Button>
                </div>
            </section>
        );
    }
    
    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                 <div className="flex justify-between items-center mb-12">
                     <h2 className="text-3xl md:text-4xl font-bold">Your Projects</h2>
                     <Button onClick={onNewProjectClick} variant="secondary">Create New</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {projects.map((project, index) => (
                        <div key={index} className="bg-gray-900/30 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-gold hover:bg-gray-900/50 flex flex-col">
                            <h3 className="text-xl font-bold text-gold mb-3 truncate" title={project.name}>{project.name}</h3>
                            <p className="text-sm text-white/70 flex-grow">{project.description || 'No description provided.'}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});
