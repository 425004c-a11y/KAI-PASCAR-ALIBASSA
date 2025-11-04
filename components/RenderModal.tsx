import React, { useState, useEffect, useRef, useCallback } from 'react';
// Fix: Import GoogleGenAI and Modality from @google/genai according to guidelines.
import { GoogleGenAI, Modality } from '@google/genai';
import {
    CloseIcon, LoadingSpinnerIcon, PhotoIcon, VideoIcon, ClapperboardIcon,
    UploadIcon, SparklesIcon, ArrowLeftIcon, BookmarkIcon, ChevronDownIcon,
    DownloadIcon
} from './Icons';
import { Button } from './Button';
import {
    architecturalStyles, materialOptions, lightingOptions, renderQualities,
    animationOptions, videoResolutions, videoAspectRatios
} from '../constants';
import { buildEnhancedPrompt, Quality } from '../utils/promptBuilder';
import { fileToBase64 } from '../utils/file';
import { ThreeDViewer } from './ThreeDViewer';
import { UserRender } from './RenderGallery';
import { UserPreset } from '../App';

// Add type definition for aistudio on window for Veo API key selection
// Fix: Resolve conflicting global declarations for `window.aistudio` by using an inline type.
// FIX: Removed the conflicting 'declare global' block for window.aistudio. 
// The error message indicates that a global type for window.aistudio already exists,
// and this declaration was causing a conflict. The rest of the code will now use the pre-existing global type.

interface RenderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onRenderComplete: (render: UserRender) => void;
    onSavePreset: (preset: UserPreset) => void;
    initialPrompt?: string;
    initialTool?: string;
    initialPreset?: UserPreset | null;
}

type RenderStep = 'setup' | 'rendering' | 'result';
type ActiveTab = 'image' | 'video' | 'director';
type ArchitecturalStyle = typeof architecturalStyles[0];

const is3DFile = (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase();
    return ['glb', 'gltf', 'obj', 'fbx'].includes(extension || '');
};

export const RenderModal: React.FC<RenderModalProps> = ({ isOpen, onClose, onRenderComplete, onSavePreset, initialPrompt, initialTool, initialPreset }) => {
    const [renderStep, setRenderStep] = useState<RenderStep>('setup');
    const [activeTab, setActiveTab] = useState<ActiveTab>('image');
    
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [filePreview, setFilePreview] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [isRendering, setIsRendering] = useState(false);
    const [renderProgress, setRenderProgress] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [renderResult, setRenderResult] = useState<UserRender | null>(null);
    const [isApiKeyReady, setIsApiKeyReady] = useState(false);
    const [selectedTool, setSelectedTool] = useState('AI Image Generator');
    const [selectedWorkflow, setSelectedWorkflow] = useState('');


    // Advanced Controls State
    const [selectedStyles, setSelectedStyles] = useState<ArchitecturalStyle[]>([]);
    const [customStyle, setCustomStyle] = useState('');
    const [isStyleDropdownOpen, setIsStyleDropdownOpen] = useState(false);
    const styleDropdownRef = useRef<HTMLDivElement>(null);
    const [material, setMaterial] = useState('');
    const [finish, setFinish] = useState('');
    const [lighting, setLighting] = useState('');
    const [quality, setQuality] = useState(renderQualities[0]);
    const [roughness, setRoughness] = useState(50);
    const [metallic, setMetallic] = useState(0);
    const [creativity, setCreativity] = useState(70);
    const [animation, setAnimation] = useState(animationOptions[0]);
    const [videoResolution, setVideoResolution] = useState(videoResolutions[0]);
    const [videoAspectRatio, setVideoAspectRatio] = useState(videoAspectRatios[0]);
    const [scenes, setScenes] = useState<string[]>(['']);

    const resetState = useCallback(() => {
        setRenderStep('setup');
        setUploadedFile(null);
        setFilePreview(null);
        setPrompt(initialPrompt || '');
        setIsRendering(false);
        setRenderProgress('');
        setError(null);
        setRenderResult(null);
        setSelectedStyles([]);
        setCustomStyle('');
        setMaterial('');
        setFinish('');
        setLighting('');
        setQuality(renderQualities[0]);
        setRoughness(50);
        setMetallic(0);
        setCreativity(70);
        setAnimation(animationOptions[0]);
        setVideoResolution(videoResolutions[0]);
        setVideoAspectRatio(videoAspectRatios[0]);
        setScenes(['']);
        setSelectedTool('AI Image Generator');
        setSelectedWorkflow('');
    }, [initialPrompt]);

    useEffect(() => {
        if (isOpen) {
            resetState();
            if (initialTool) {
                setSelectedTool(initialTool);
            }
            if (initialPreset) {
                setSelectedStyles(initialPreset.styles || []);
                setCustomStyle(initialPreset.customStyle || '');
                setMaterial(initialPreset.material);
                setFinish(initialPreset.finish);
                setLighting(initialPreset.lighting);
                setQuality(initialPreset.quality);
                setRoughness(initialPreset.roughness);
                setMetallic(initialPreset.metallic);
                setCreativity(initialPreset.creativity ?? 70);
            }
        }
    }, [isOpen, resetState, initialTool, initialPreset, initialPrompt]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (styleDropdownRef.current && !styleDropdownRef.current.contains(event.target as Node)) {
                setIsStyleDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const checkApiKey = async () => {
            if (isOpen && (activeTab === 'video' || activeTab === 'director')) {
                if (window.aistudio?.hasSelectedApiKey) {
                    const hasKey = await window.aistudio.hasSelectedApiKey();
                    setIsApiKeyReady(hasKey);
                } else {
                    console.warn('window.aistudio is not available.');
                    setIsApiKeyReady(false);
                }
            }
        };
        checkApiKey();
    }, [isOpen, activeTab]);

    const handleApiKeySelect = async () => {
        if (window.aistudio?.openSelectKey) {
            await window.aistudio.openSelectKey();
            setIsApiKeyReady(true);
        }
    };
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    const processFile = (file: File) => {
        setUploadedFile(file);
        if (is3DFile(file)) {
            setFilePreview('3d');
        } else {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFilePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCapture3D = async (imageDataUrl: string) => {
        setFilePreview(imageDataUrl);
        const res = await fetch(imageDataUrl);
        const blob = await res.blob();
        const capturedFile = new File([blob], 'capture.png', { type: 'image/png' });
        setUploadedFile(capturedFile);
    };

    const handleRender = async () => {
        const isVideoMode = activeTab === 'video' || activeTab === 'director';

        if (!uploadedFile) {
            setError('Please upload a file to generate a render.');
            return;
        }

        if (!isVideoMode && !prompt.trim()) {
            setError('Please provide a prompt to describe the changes for the image.');
            return;
        }

        if (!process.env.API_KEY) {
            setError('API key is not configured.');
            return;
        }

        setError(null);
        setIsRendering(true);
        setRenderStep('rendering');
        setRenderProgress('Initializing render...');

        try {
            const enhancedPrompt = buildEnhancedPrompt(prompt, {
                styles: selectedStyles, customStyle, material, finish, lighting, quality, roughness, metallic, animation, scenes: activeTab === 'director' ? scenes : undefined
            });
            const base64Image = filePreview === '3d' 
                ? (await fileToBase64(uploadedFile)) 
                : filePreview!.split(',')[1];
            const mimeType = uploadedFile.type;
            
            // Fix: Create new GoogleGenAI instance right before making an API call
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

            if (activeTab === 'image') {
                setRenderProgress('Generating image...');
                // Fix: Use generateContent with gemini-2.5-flash-image for image editing/generation from an image
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash-image',
                    contents: {
                        parts: [
                            { inlineData: { data: base64Image, mimeType: mimeType } },
                            { text: enhancedPrompt },
                        ],
                    },
                    config: {
                        responseModalities: [Modality.IMAGE],
                        temperature: creativity / 100,
                    },
                });
                
                const imagePart = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
                if (imagePart?.inlineData) {
                    const imageUrl = `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
                    setRenderResult({ title: prompt, imageUrl, type: 'image' });
                    setRenderStep('result');
                } else {
                    throw new Error('No image was generated. The response may have been blocked.');
                }
            } else { // Video or Director mode
                if (!isApiKeyReady) {
                    setError('Please select an API key for video generation. See ai.google.dev/gemini-api/docs/billing for details.');
                    setIsRendering(false);
                    setRenderStep('setup');
                    return;
                }
                setRenderProgress('Starting video generation... This may take a few minutes.');
                
                // Fix: Use generateVideos for video generation, polling for completion
                let operation = await ai.models.generateVideos({
                    model: 'veo-3.1-fast-generate-preview',
                    prompt: enhancedPrompt,
                    image: { imageBytes: base64Image, mimeType: mimeType },
                    config: {
                        numberOfVideos: 1,
                        resolution: videoResolution as '720p' | '1080p',
                        aspectRatio: videoAspectRatio as '16:9' | '9:16',
                    }
                });
                
                while (!operation.done) {
                    setRenderProgress('Processing video... please wait.');
                    await new Promise(resolve => setTimeout(resolve, 10000));
                    operation = await ai.operations.getVideosOperation({ operation });
                }

                const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
                if (downloadLink) {
                    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
                    const videoBlob = await videoResponse.blob();
                    const videoUrl = URL.createObjectURL(videoBlob);
                     setRenderResult({ title: prompt, videoUrl, type: 'video' });
                    setRenderStep('result');
                } else {
                    throw new Error('Video generation failed or returned no result.');
                }
            }
        } catch (e: any) {
            console.error('Render failed:', e);
            let errorMessage = e.message || 'An unknown error occurred.';
            if (e.message?.includes('Requested entity was not found')) {
                errorMessage = 'API Key validation failed. Please re-select your API key.';
                setIsApiKeyReady(false);
            }
            setError(errorMessage);
            setRenderStep('setup');
        } finally {
            setIsRendering(false);
            setRenderProgress('');
        }
    };
    
    const handleSaveAndClose = () => {
        if (renderResult) {
            onRenderComplete(renderResult);
        }
        onClose();
    };
    
    const handleDownload = () => {
        if (!renderResult) return;

        const link = document.createElement('a');
        link.href = renderResult.imageUrl || renderResult.videoUrl!;
        
        const safePrompt = renderResult.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const truncatedPrompt = safePrompt.substring(0, 50) || 'render';
        const extension = renderResult.type === 'image' ? 'png' : 'mp4';
        
        link.download = `kdc-${truncatedPrompt}.${extension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleSavePreset = () => {
        const name = window.prompt("Enter a name for your preset:");
        if (name && name.trim()) {
            const presetData: UserPreset = {
                name: name.trim(),
                styles: selectedStyles,
                customStyle: customStyle,
                material,
                finish,
                lighting,
                quality,
                roughness,
                metallic,
                creativity,
            };
            onSavePreset(presetData);
        }
    };

    const handleDragOver = (e: React.DragEvent) => e.preventDefault();
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    const handleStyleToggle = (styleToToggle: ArchitecturalStyle) => {
        setSelectedStyles(prev => 
            prev.some(s => s.name === styleToToggle.name)
            ? prev.filter(s => s.name !== styleToToggle.name)
            : [...prev, styleToToggle]
        );
    };
    
    if (!isOpen) return null;

    const renderContent = () => {
        switch(renderStep) {
            case 'rendering':
                return (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8">
                         <LoadingSpinnerIcon className="w-16 h-16 text-gold animate-spin mb-6" />
                         <h3 className="text-2xl font-bold mb-2">Rendering...</h3>
                         <p className="text-white/70 max-w-sm">{renderProgress}</p>
                    </div>
                );
            case 'result':
                return (
                    <div className="flex flex-col h-full">
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <button onClick={() => setRenderStep('setup')} className="flex items-center gap-2 text-sm text-white/70 hover:text-white">
                                <ArrowLeftIcon className="w-4 h-4" />
                                Back to Editor
                            </button>
                            <h2 className="text-xl font-bold">Render Complete</h2>
                            <div className="w-24"></div>
                        </div>
                        <div className="flex-grow p-8 flex items-center justify-center bg-black/50">
                            {renderResult?.type === 'image' && <img src={renderResult.imageUrl} alt={renderResult.title} className="max-h-full max-w-full object-contain rounded-lg" />}
                            {renderResult?.type === 'video' && <video src={renderResult.videoUrl} controls autoPlay loop className="max-h-full max-w-full object-contain rounded-lg" />}
                        </div>
                        <div className="p-6 border-t border-white/10 flex justify-end items-center gap-4">
                            <Button variant="secondary" onClick={handleDownload}>
                                <DownloadIcon className="w-5 h-5 mr-2" />
                                Download
                            </Button>
                             <Button variant="primary" onClick={handleSaveAndClose}>Save to Gallery</Button>
                        </div>
                    </div>
                );
            case 'setup':
            default:
                const isVideo = activeTab === 'video' || activeTab === 'director';
                return (
                    <>
                        {/* Header */}
                        <div className="p-6 border-b border-white/10">
                            <h2 id="render-modal-title" className="text-2xl font-bold text-center">Create New Render</h2>
                            <div className="flex justify-center gap-2 mt-4">
                                <Button variant={activeTab === 'image' ? 'primary' : 'secondary'} onClick={() => setActiveTab('image')} className="!px-4 !py-2 text-sm"><PhotoIcon className="w-5 h-5 mr-2 inline-block"/>Image</Button>
                                <Button variant={activeTab === 'video' ? 'primary' : 'secondary'} onClick={() => setActiveTab('video')} className="!px-4 !py-2 text-sm"><VideoIcon className="w-5 h-5 mr-2 inline-block"/>Video</Button>
                                <Button variant={activeTab === 'director' ? 'primary' : 'secondary'} onClick={() => setActiveTab('director')} className="!px-4 !py-2 text-sm"><ClapperboardIcon className="w-5 h-5 mr-2 inline-block"/>Director</Button>
                            </div>
                        </div>
                        
                        {/* Body */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 h-[calc(100%-145px)]">
                            {/* Left: Uploader */}
                            <div className="flex flex-col p-8 border-r border-white/10 overflow-y-auto">
                                {!uploadedFile ? (
                                    <div onDragOver={handleDragOver} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()} className="flex-grow flex flex-col items-center justify-center border-2 border-dashed border-white/20 rounded-lg text-center p-8 cursor-pointer hover:border-gold hover:bg-white/5 transition-colors">
                                        <UploadIcon className="w-12 h-12 text-white/40 mb-4" />
                                        <p className="font-semibold">Drag & drop files here</p>
                                        <p className="text-sm text-white/50">Sketches, renders, or 3D models (obj, glb, gltf, fbx)</p>
                                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*,.obj,.glb,.gltf,.fbx" />
                                    </div>
                                ) : (
                                    <div className="flex-grow relative bg-black/30 rounded-lg">
                                        {filePreview === '3d' ? (
                                            <ThreeDViewer file={uploadedFile} onCapture={handleCapture3D} />
                                        ) : (
                                            <img src={filePreview || ''} alt="Preview" className="w-full h-full object-contain" />
                                        )}
                                         <Button variant="secondary" onClick={() => { setUploadedFile(null); setFilePreview(null); }} className="absolute top-2 right-2 !px-2 !py-1 text-xs">Change</Button>
                                    </div>
                                )}
                            </div>

                            {/* Right: Controls */}
                            <div className="flex flex-col overflow-y-auto">
                                <div className="p-8 space-y-6">
                                    <div className="bg-black/30 p-3 rounded-md">
                                      <p className="text-sm font-bold text-center text-gold">{selectedTool}</p>
                                    </div>
                                                                        
                                    <div>
                                        <label className="text-sm font-medium text-white/70 block mb-2">
                                            Prompt {isVideo && <span className="text-white/50">(optional)</span>}
                                        </label>
                                        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={isVideo ? "Describe an animation (e.g., a cinematic panning shot), or leave blank to animate the image." : "e.g., Scandinavian morning — warm light, soft shadows, oak finishes"} className="w-full bg-black/30 border border-white/20 rounded-md p-3 focus:ring-2 focus:ring-gold focus:outline-none" rows={3} />
                                    </div>

                                    {activeTab === 'director' ? (
                                         <div>
                                            <h3 className="text-lg font-semibold mb-3">Scenes</h3>
                                            {scenes.map((scene, index) => (
                                                <div key={index} className="flex gap-2 mb-2">
                                                    <input type="text" value={scene} onChange={(e) => { const newScenes = [...scenes]; newScenes[index] = e.target.value; setScenes(newScenes); }} placeholder={`Scene ${index + 1} description`} className="w-full bg-black/30 border border-white/20 rounded-md p-2 focus:ring-2 focus:ring-gold focus:outline-none" />
                                                    {scenes.length > 1 && <Button variant="secondary" onClick={() => setScenes(scenes.filter((_, i) => i !== index))} className="!px-3 !py-1">-</Button>}
                                                </div>
                                            ))}
                                            <Button variant="secondary" onClick={() => setScenes([...scenes, ''])} className="text-sm !px-3 !py-1 mt-2">+ Add Scene</Button>
                                        </div>
                                    ) : (
                                        <div>
                                            <h3 className="text-lg font-semibold mb-3">Advanced Controls</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                               {isVideo ? (
                                                 <>
                                                    <div>
                                                        <label className="block mb-1 font-medium text-white/60">Animation Style</label>
                                                        <select value={animation} onChange={(e) => setAnimation(e.target.value)} className="w-full bg-black/30 border border-white/20 rounded-md p-2 focus:ring-1 focus:ring-gold focus:outline-none">
                                                            {animationOptions.map(opt => <option key={opt}>{opt}</option>)}
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="block mb-1 font-medium text-white/60">Resolution</label>
                                                        <select value={videoResolution} onChange={(e) => setVideoResolution(e.target.value)} className="w-full bg-black/30 border border-white/20 rounded-md p-2 focus:ring-1 focus:ring-gold focus:outline-none">
                                                            {videoResolutions.map(opt => <option key={opt}>{opt}</option>)}
                                                        </select>
                                                    </div>
                                                     <div className="sm:col-span-2">
                                                        <label className="block mb-1 font-medium text-white/60">Aspect Ratio</label>
                                                        <select value={videoAspectRatio} onChange={(e) => setVideoAspectRatio(e.target.value)} className="w-full bg-black/30 border border-white/20 rounded-md p-2 focus:ring-1 focus:ring-gold focus:outline-none">
                                                            {videoAspectRatios.map(opt => <option key={opt}>{opt}</option>)}
                                                        </select>
                                                    </div>
                                                 </>
                                               ) : (
                                                 <>
                                                    <div className="sm:col-span-2">
                                                        <label className="block mb-2 font-medium text-white/60">Style</label>
                                                        <div className="relative" ref={styleDropdownRef}>
                                                            <button type="button" onClick={() => setIsStyleDropdownOpen(prev => !prev)} className="w-full bg-black/30 border border-white/20 rounded-md p-2 text-left flex justify-between items-center focus:ring-1 focus:ring-gold focus:outline-none">
                                                                <span className="text-white/80 truncate pr-2">{selectedStyles.length > 0 || customStyle.trim() ? `${selectedStyles.map(s => s.name).join(', ')}${selectedStyles.length > 0 && customStyle.trim() ? ', ' : ''}${customStyle.trim() ? 'Custom' : ''}` : 'Select styles...'}</span>
                                                                <ChevronDownIcon className={`w-5 h-5 text-white/50 transition-transform flex-shrink-0 ${isStyleDropdownOpen ? 'rotate-180' : ''}`} />
                                                            </button>
                                                            {isStyleDropdownOpen && (
                                                                <div className="absolute z-10 top-full mt-1 w-full bg-gray-800 border border-white/20 rounded-md shadow-lg max-h-60 overflow-y-auto">
                                                                    <div className="p-2 space-y-1">
                                                                        {architecturalStyles.map(s => (
                                                                            <label key={s.name} className="flex items-center space-x-3 p-2 hover:bg-white/10 rounded-md cursor-pointer">
                                                                                <input type="checkbox" checked={selectedStyles.some(sel => sel.name === s.name)} onChange={() => handleStyleToggle(s)} className="form-checkbox h-4 w-4 bg-gray-700 border-gray-600 rounded text-gold focus:ring-gold" />
                                                                                <span className="text-white/90">{s.name}</span>
                                                                            </label>
                                                                        ))}
                                                                    </div>
                                                                    <div className="p-2 border-t border-white/10">
                                                                        <input
                                                                            type="text"
                                                                            value={customStyle}
                                                                            onChange={(e) => setCustomStyle(e.target.value)}
                                                                            placeholder="Add a custom style description..."
                                                                            className="w-full bg-black/30 border border-white/20 rounded-md p-2 focus:ring-1 focus:ring-gold focus:outline-none text-sm"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                        {(selectedStyles.length > 0 || customStyle.trim()) && (
                                                            <div className="mt-2 flex flex-wrap gap-2">
                                                                {selectedStyles.map(s => (
                                                                    <div key={s.name} className="bg-gold/20 text-gold text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5">
                                                                        <span>{s.name}</span>
                                                                        <button onClick={() => handleStyleToggle(s)} className="text-gold/70 hover:text-gold">
                                                                            <CloseIcon className="w-3 h-3" />
                                                                        </button>
                                                                    </div>
                                                                ))}
                                                                {customStyle.trim() && (
                                                                    <div className="bg-blue-500/20 text-blue-300 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5">
                                                                        <span className="truncate max-w-[200px]">Custom: {customStyle}</span>
                                                                        <button onClick={() => setCustomStyle('')} className="text-blue-300/70 hover:text-blue-300">
                                                                            <CloseIcon className="w-3 h-3" />
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <label className="block mb-1 font-medium text-white/60">Lighting</label>
                                                        <select value={lighting} onChange={(e) => setLighting(e.target.value)} className="w-full bg-black/30 border border-white/20 rounded-md p-2 focus:ring-1 focus:ring-gold focus:outline-none">
                                                            <option value="">Default</option>
                                                            {lightingOptions.map(l => <option key={l}>{l}</option>)}
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="block mb-1 font-medium text-white/60">Primary Material</label>
                                                        <select value={material} onChange={(e) => {setMaterial(e.target.value); setFinish('');}} className="w-full bg-black/30 border border-white/20 rounded-md p-2 focus:ring-1 focus:ring-gold focus:outline-none">
                                                            <option value="">None</option>
                                                            {materialOptions.map(m => <option key={m.name}>{m.name}</option>)}
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="block mb-1 font-medium text-white/60">Finish</label>
                                                        <select value={finish} onChange={(e) => setFinish(e.target.value)} disabled={!material} className="w-full bg-black/30 border border-white/20 rounded-md p-2 focus:ring-1 focus:ring-gold focus:outline-none disabled:opacity-50">
                                                            <option value="">Default</option>
                                                            {materialOptions.find(m => m.name === material)?.finishes.map(f => <option key={f}>{f}</option>)}
                                                        </select>
                                                    </div>
                                                    <div className="sm:col-span-2">
                                                        <label className="block mb-1 font-medium text-white/60">Roughness ({roughness}%)</label>
                                                        <input type="range" min="0" max="100" value={roughness} onChange={(e) => setRoughness(Number(e.target.value))} className="w-full" />
                                                    </div>
                                                    <div className="sm:col-span-2">
                                                        <label className="block mb-1 font-medium text-white/60">Metallic ({metallic}%)</label>
                                                        <input type="range" min="0" max="100" value={metallic} onChange={(e) => setMetallic(Number(e.target.value))} className="w-full" />
                                                    </div>
                                                    <div className="sm:col-span-2">
                                                        <label className="block mb-1 font-medium text-white/60">Creativity ({creativity}%)</label>
                                                        <input type="range" min="0" max="100" value={creativity} onChange={(e) => setCreativity(Number(e.target.value))} className="w-full" />
                                                    </div>
                                                 </>
                                               )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 mt-auto border-t border-white/10">
                                    {error && <p className="text-red-400 text-sm text-center mb-4">{error}</p>}
                                    {isVideo && !isApiKeyReady && (
                                        <div className="text-center mb-4">
                                            <p className="text-sm text-yellow-300 mb-2">Video generation requires an API key. <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline">Learn more</a></p>
                                            <Button variant="secondary" onClick={handleApiKeySelect}>Select API Key</Button>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-3">
                                        <Button variant="primary" onClick={handleRender} disabled={isRendering || !uploadedFile || (isVideo && !isApiKeyReady)} className="w-full">
                                            <span className="flex items-center justify-center gap-2">
                                                {isRendering ? <LoadingSpinnerIcon className="w-5 h-5 animate-spin" /> : <SparklesIcon className="w-5 h-5" />}
                                                {isRendering ? 'Rendering...' : 'Generate Render'}
                                            </span>
                                        </Button>
                                        {activeTab === 'image' && (
                                            <Button variant="secondary" onClick={handleSavePreset} title="Save current settings as a preset" className="!p-3.5">
                                                <BookmarkIcon className="w-5 h-5" />
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                );
        }
    };

    return (
        <div className={`fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div 
                className="bg-gray-900 border border-white/10 rounded-lg shadow-2xl w-full max-w-7xl h-[90vh] relative flex flex-col transition-transform duration-300 transform"
                style={{ transform: isOpen ? 'scale(1)' : 'scale(0.95)' }}
                role="dialog"
                aria-modal="true"
                aria-labelledby={renderStep === 'setup' ? "render-modal-title" : undefined}
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors z-20">
                    <CloseIcon className="w-6 h-6" />
                </button>
                {renderContent()}
            </div>
        </div>
    );
};