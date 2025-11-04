interface Style {
    name: string;
    description: string;
}

export interface Quality {
    name: string;
    description: string;
    prompt: string;
}

interface AdvancedControls {
    styles?: Style[];
    customStyle?: string;
    material?: string;
    finish?: string;
    lighting?: string;
    roughness?: number;
    metallic?: number;
    quality?: Quality;
    animation?: string;
    scenes?: string[];
}

export const buildEnhancedPrompt = (
    basePrompt: string,
    controls: AdvancedControls
): string => {
    let parts: string[] = [basePrompt];

    // Director mode uses a completely different prompt structure
    if (controls.scenes && controls.scenes.length > 0 && controls.scenes.some(s => s.trim() !== '')) {
        const sceneDescriptions = controls.scenes.filter(s => s.trim() !== '').map((scene, index) => `Scene ${index + 1}: ${scene}`).join('. ');
        parts = [`Create a cinematic architectural walkthrough video based on the following sequence of scenes: ${sceneDescriptions}`];
        parts.push('The final video should be ultra-realistic, 8K resolution, with cinematic quality, sharp focus and extremely detailed textures and materials.')
        return parts.join('. ');
    }

    // Add style information
    const styleParts: string[] = [];
    if (controls.styles && controls.styles.length > 0) {
        styleParts.push(...controls.styles.map(s => s.name));
    }
    if (controls.customStyle && controls.customStyle.trim()) {
        styleParts.push(controls.customStyle.trim());
    }

    if (styleParts.length > 0) {
        parts.push(`Architectural style: ${styleParts.join(', ')}.`);
    }

    if (controls.material) {
        if (controls.finish) {
            parts.push(`featuring a ${controls.finish.toLowerCase()} ${controls.material.toLowerCase()} material`);
        } else {
            parts.push(`featuring a ${controls.material.toLowerCase()} material`);
        }
    }

    if (controls.lighting) {
        parts.push(`with ${controls.lighting.toLowerCase()} lighting`);
    }

    let pbrParts: string[] = [];
    if (controls.roughness !== undefined) {
        pbrParts.push(`${controls.roughness}% roughness`);
    }
    if (controls.metallic !== undefined) {
        pbrParts.push(`${controls.metallic}% metallic`);
    }
    if (pbrParts.length > 0) {
        parts.push(`with surface properties of ${pbrParts.join(' and ')}`);
    }

    // Add video animation description
    if (controls.animation) {
        let animationDescription = '';
        switch(controls.animation) {
            case 'Orbit':
                animationDescription = 'A smooth 360-degree orbit camera animation around the subject.';
                break;
            case 'Pan':
                animationDescription = 'A cinematic panning camera shot, moving horizontally across the scene.';
                break;
            case 'Dolly':
                animationDescription = 'A dolly shot, where the camera moves smoothly forward, closer to the subject.';
                break;
            case 'Zoom In':
                animationDescription = 'A slow zoom-in camera effect, focusing on the central subject.';
                break;
            case 'Fly-through':
                 animationDescription = 'A dynamic fly-through animation that explores the architectural space.';
                 break;
            case 'AI Directed Walkthrough':
                 animationDescription = 'An intelligent, AI-directed fly-through that smoothly navigates the key areas of the architectural space, highlighting important design features with cinematic camera movements.';
                 break;
            default:
                animationDescription = `An animation with ${controls.animation.toLowerCase()} camera movement.`
        }
        parts.push(animationDescription);
    }

    // Add professional context from quality selection for images
    if (controls.quality && !controls.animation) {
        parts.push(controls.quality.prompt);
    } else if (!controls.animation) {
        // Fallback to the old default for images
        parts.push('A photorealistic architectural render, high-resolution, 8k, showing realistic textures and material properties.');
    }
    
    return parts.filter(p => p).join('. ');
}