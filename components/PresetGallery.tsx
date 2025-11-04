import React, { memo } from 'react';
import { Button } from './Button';
import { SparklesIcon } from './Icons';
import { UserPreset } from '../App';

interface PresetGalleryProps {
  presets: UserPreset[];
  onApplyPreset: (preset: UserPreset) => void;
  onNewPresetClick: () => void;
}

const getStyleText = (preset: UserPreset): string => {
    const styleNames = preset.styles.map(s => s.name);
    if (preset.customStyle) {
        styleNames.push('Custom');
    }
    return styleNames.length > 0 ? styleNames.join(', ') : 'Default';
};

export const PresetGallery: React.FC<PresetGalleryProps> = memo(({ presets, onApplyPreset, onNewPresetClick }) => {
    if (presets.length === 0) {
        return (
             <section className="py-20">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-4">Your Presets</h2>
                    <p className="text-white/60 mb-8 max-w-lg mx-auto">You haven't saved any presets yet. Create a render to save its settings as a reusable preset.</p>
                    <Button onClick={onNewPresetClick} variant="primary">Create a New Render</Button>
                </div>
            </section>
        );
    }
    
    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                 <div className="flex justify-between items-center mb-12">
                     <h2 className="text-3xl md:text-4xl font-bold">Your Presets</h2>
                     <Button onClick={onNewPresetClick} variant="secondary">Create New</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {presets.map((preset, index) => (
                        <div key={index} className="bg-gray-900/30 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-gold hover:bg-gray-900/50 flex flex-col">
                            <h3 className="text-xl font-bold text-gold mb-4 truncate" title={preset.name}>{preset.name}</h3>
                            <ul className="text-sm text-white/70 space-y-2 flex-grow mb-6">
                                <li title={preset.customStyle}><strong>Styles:</strong> {getStyleText(preset)}</li>
                                {preset.material && <li><strong>Material:</strong> {preset.finish} {preset.material}</li>}
                                {preset.lighting && <li><strong>Lighting:</strong> {preset.lighting}</li>}
                                <li><strong>Rough/Metal:</strong> {preset.roughness}% / {preset.metallic}%</li>
                                <li><strong>Creativity:</strong> {preset.creativity}%</li>
                            </ul>
                            <Button onClick={() => onApplyPreset(preset)} variant="secondary" className="w-full mt-auto">
                                <SparklesIcon className="w-5 h-5 mr-2" />
                                Apply Preset
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});