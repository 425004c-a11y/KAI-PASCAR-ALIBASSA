// constants.ts

export const heroExamplePrompts: string[] = [
  'Scandinavian morning — warm light, soft shadows, oak finishes',
  'A brutalist museum facade, overcast day',
  'Modern glass pavilion in a snowy forest',
  'Art Deco hotel lobby with polished brass and marble',
];

export const valueProps = [
  {
    title: 'Preserve Reality',
    description: 'We respect your geometry — imported files retain true dimensions, shapes and spatial relationships so the final render reflects the real design.',
  },
  {
    title: 'Advanced Materials & Aesthetics',
    description: 'A rich library of procedural materials, layered finishes and artist‑grade combinations produce believable surfaces — from brushed metal and terrazzo to weathered concrete and glass with realistic refraction.',
  },
  {
    title: 'Smart Prompts & Artistic Controls',
    description: 'Blend automated AI-driven enhancements with architectural controls: lighting presets, mood scenes, camera framing, and prompt-guided stylistic direction.',
  },
];

export const howItWorksSteps = [
    { step: 1, title: 'Upload', description: 'Sketches, 2D plans or 3D exports (Revit, ArchiCAD, OBJ, GLB, GLTF, FBX, SketchUp) are accepted.' },
    { step: 2, title: 'Choose style & materials', description: 'Pick a preset or customize materials, lighting, and mood with guided prompts.' },
    { step: 3, title: 'Render', description: 'KDC Render processes geometry at scale, preserving measurements while adding photoreal detail.' },
    { step: 4, title: 'Share & iterate', description: 'Save to your gallery, invite collaborators, and publish or download high‑res images.' },
];

export const features = [
    { title: 'Broad format support', description: 'Revit/IFC, ArchiCAD, OBJ, GLB, GLTF, FBX, Collada, SketchUp, and scanned sketches — with robust import checks and automatic scene setup.' },
    { title: 'Dimensionally faithful rendering', description: 'Our pipeline maintains the original model’s scale and proportion so what you see is what you build.' },
    { title: 'Material Composer', description: 'Layered materials, procedural textures, displacement maps, and PBR parameters with slider controls and presets.' },
    { title: 'Lighting & atmosphere', description: 'Physical sky, HDRi support, artificial lighting presets (studio, dusk, morning), volumetrics and bloom for cinematic atmospheres.' },
    { title: 'Prompt-guided stylization', description: 'Combine free-text prompts with architectural constraints for controlled artistic direction (e.g., "Scandinavian morning").' },
    { title: 'Collaborative galleries', description: 'User profiles, project galleries, likes, loves, comments, version history and sharing permissions.' },
    { title: 'Export & deliverables', description: 'High-resolution images (JPG/PNG), multi-layer EXRs, and downloadable scene packages with material lists and settings.' },
    { title: 'Presets & marketplace', description: 'Save custom material and lighting presets. Option to share or monetize presets in the KDC marketplace.' },
];

export const communityFeatures = [
    { title: 'Follow, like, comment', description: 'Users can follow creators, like or "love" designs, leave comments, and bookmark projects.' },
    { title: 'Public and private galleries', description: 'Choose visibility per project — private for clients or public to showcase your portfolio.' },
    { title: 'Curated collections', description: 'Explore editor picks and trending projects powered by community engagement.' },
];

export const pricingTiers = [
    {
      name: 'Base',
      description: 'Ideal for Beginners: Get started for free, with 10 monthly credits and basic rendering.',
      priceMonthly: 0,
      isFeatured: false,
      features: [
        '10 monthly render credits',
        'Private project galleries',
        'Standard generation speed',
        'Full image ownership rights',
        'Basic render quality',
      ],
      cta: 'Get Started',
    },
    {
      name: 'Standard',
      description: 'Perfect for Designers: Unlock extra coins for image and video generation.',
      priceMonthly: 30,
      isFeatured: true,
      features: [
        'Everything in Base',
        '500 monthly render credits',
        'Priority processing queue',
        'Access to video generation tools',
      ],
      cta: 'Subscribe',
    },
    {
      name: 'Pro',
      description: 'Designed for Professionals: Streamline image and video creation at scale.',
      priceMonthly: 50,
      isFeatured: false,
      features: [
        'Everything in Standard',
        '1200 monthly render credits',
        'Team access & collaboration tools',
        'Dedicated customer support',
      ],
      cta: 'Subscribe',
    },
];

export const techNotes = [
    { title: 'Accuracy-first pipeline', description: 'Geometry-first import routine, unit normalization and collision-free material application.' },
    { title: 'Data security', description: 'TLS/HTTPS, optional encrypted storage for private projects, and fine-grained sharing controls.' },
    { title: 'Performance', description: 'GPU-accelerated rendering, queue prioritization for Pro and Enterprise customers.' },
];

export const materialOptions = [
    { name: 'Concrete', finishes: ['Polished', 'Board-formed', 'Stamped', 'Weathered', 'Terrazzo'] },
    { name: 'Wood', finishes: ['Oak', 'Walnut', 'Pine', 'Charred (Shou Sugi Ban)', 'Plywood'] },
    { name: 'Metal', finishes: ['Brushed Aluminum', 'Polished Chrome', 'Corten Steel', 'Anodized Black', 'Aged Brass'] },
    { name: 'Glass', finishes: ['Clear', 'Frosted', 'Reeded', 'Smoked', 'Low-e Coated'] },
    { name: 'Stone', finishes: ['Marble', 'Granite', 'Travertine', 'Slate', 'Limestone'] },
];

export const lightingOptions = [
    'Golden Hour', 'Overcast Day', 'Blue Hour', 'Studio Softbox', 'Direct Sun', 'Foggy Morning', 'Moonlit Night'
];

export const architecturalStyles = [
    { name: 'Modern', description: 'Clean lines, simple color palette, and use of materials that can include metal, glass, and steel. Emphasizes function over ornamentation.' },
    { name: 'Minimalist', description: 'Extreme simplicity. Stripped-down aesthetic, neutral color palette, and a focus on essential elements only. "Less is more."' },
    { name: 'Brutalist', description: 'Characterized by raw, exposed concrete (béton brut), massive forms, and a monolithic appearance. Often geometric and blocky.' },
    { name: 'Scandinavian', description: 'Simplicity, minimalism, and functionality. Use of natural materials like light woods and hemp. Neutral colors and a focus on natural light and cozy textures (hygge).' },
    { name: 'Art Deco', description: 'Rich colors, bold geometry, and decadent detail work. Symmetrical designs, lavish ornamentation, and materials like polished brass, chrome, and marble.' },
    { name: 'Industrial', description: 'Showcases raw, unfinished elements like exposed brick, ductwork, and wood beams. High ceilings, open-plan living, and metal fixtures.' },
    { name: 'Coastal', description: 'Light, airy, and open spaces. Light colors like white, beige, and light blues. Natural materials such as wood and sea-inspired decor.' },
    { name: 'Bohemian', description: 'A relaxed, carefree aesthetic with a mix of patterns, textures, and colors from around the world. Layered textiles, natural materials, and a collection of eclectic items.' },
    { name: 'Gothic Revival', description: 'Pointed arches, steeply pitched roofs, and ornate decorations. Often features large windows, sometimes with stained glass.' },
    { name: 'Japanese Zen', description: 'Focus on simplicity, harmony, and naturalness. Use of natural materials like wood and bamboo, sliding screens (shoji), and a connection to nature.' },
    { name: 'Interior', description: 'Focus specifically on the inside of a space. Pay close attention to furniture layout, color schemes, textiles, lighting fixtures, and decorative objects.'}
];

export const renderQualities = [
    { name: 'Standard', description: 'Fast generation with good quality (approx. 1536x1536).', prompt: 'A photorealistic architectural render, high-resolution, 8k, showing realistic textures and material properties.' },
    { name: 'High', description: 'Superior detail and clarity, may take longer to generate.', prompt: 'An ultra-realistic architectural render, 8K resolution, cinematic quality with sharp focus and extremely detailed textures and materials. Photographed with a professional DSLR camera.' },
];

export const animationOptions = ['Orbit', 'Pan', 'Dolly', 'Zoom In', 'Fly-through', 'AI Directed Walkthrough'];
export const videoResolutions = ['720p', '1080p'];
export const videoAspectRatios = ['16:9', '9:16'];

export const soundOptions = [
    { name: 'None', file: '' },
    { name: 'Ambient City', file: '/sounds/ambient-city.mp3' },
    { name: 'Gentle Wind', file: '/sounds/gentle-wind.mp3' },
    { name: 'Chirping Birds', file: '/sounds/chirping-birds.mp3' },
    { name: 'Soft Piano Music', file: '/sounds/soft-piano.mp3' },
    { name: 'Upbeat Background', file: '/sounds/upbeat-corporate.mp3' },
    { name: 'Footsteps on Concrete', file: '/sounds/footsteps.mp3' },
    { name: 'Camera Shutter', file: '/sounds/shutter.mp3' },
];

export const showcaseImages = [
    { src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2574&auto=format&fit=crop', alt: 'A modern house with a pool at dusk.' },
    { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop', alt: 'A beautiful two-story house with a large lawn.' },
    { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop', alt: 'A futuristic house with a swimming pool and stunning view.' },
    { src: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2670&auto=format&fit=crop', alt: 'Exterior of a modern home with a garage.' },
    { src: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2670&auto=format&fit=crop', alt: 'A stylish house with a modern interior.' },
    { src: 'https://images.unsplash.com/photo-1570129477492-45c003edd2e0?q=80&w=2670&auto=format&fit=crop', alt: 'A charming house with a well-maintained front yard.' },
    { src: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=2674&auto=format&fit=crop', alt: 'Interior of a modern living room.' },
    { src: 'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=2670&auto=format&fit=crop', alt: 'A person walking up to the front door of a house.' },
    { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2670&auto=format&fit=crop', alt: 'A cozy living room with a fireplace.' },
    { src: 'https://images.unsplash.com/photo-1598228723793-52759bba239c?q=80&w=2574&auto=format&fit=crop', alt: 'A luxurious villa with a swimming pool.' },
    { src: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=2670&auto=format&fit=crop', alt: 'A modern kitchen and dining area.' },
    { src: 'https://images.unsplash.com/photo-1621253725591-135879b2b512?q=80&w=2674&auto=format&fit=crop', alt: 'A minimalist architectural design.' },
];

export const inspirationGalleryImages = [
    { src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2574&auto=format&fit=crop', alt: 'A modern house with a pool at dusk.', prompt: 'Modernist villa at dusk, infinity pool, warm glowing interior lights, twilight sky, photorealistic.' },
    { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop', alt: 'A beautiful two-story house with a large lawn.', prompt: 'American suburban house, symmetrical facade, manicured lawn, sunny day, crisp lighting.' },
    { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop', alt: 'A futuristic house with a swimming pool and stunning view.', prompt: 'Futuristic cantilevered house on a cliff, ocean view, sunset, minimalist design, glass walls.' },
    { src: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2670&auto=format&fit=crop', alt: 'Exterior of a modern home with a garage.', prompt: 'A two-story modern home, minimalist facade, clean lines, large windows, integrated garage, overcast lighting.' },
    { src: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2670&auto=format&fit=crop', alt: 'A stylish house with a modern interior.', prompt: 'Scandinavian interior design, open-concept living room, light wood floors, neutral color palette, hygge.' },
    { src: 'https://images.unsplash.com/photo-1570129477492-45c003edd2e0?q=80&w=2670&auto=format&fit=crop', alt: 'A charming house with a well-maintained front yard.', prompt: 'Charming single-family home with a porch, gabled roof, and lush green front yard, warm afternoon sun.' },
    { src: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=2674&auto=format&fit=crop', alt: 'Interior of a modern living room.', prompt: 'Modern living room interior, floor-to-ceiling windows, minimalist furniture, concrete feature wall, soft shadows.' },
    { src: 'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=2670&auto=format&fit=crop', alt: 'A person walking up to the front door of a house.', prompt: 'Entrance of a contemporary home, oversized pivot door, natural wood siding, dramatic nighttime lighting.' },
];

export const generationTools = [
    { name: 'Sketch Rendering' },
    { name: 'AI Image Generator', status: 'New' },
    { name: 'TextureLock Rendering' },
    { name: 'HD Upscaler' },
    { name: 'Erase & Replace' },
    { name: 'Outpainting' },
    { name: 'Region Rendering' },
    { name: 'Magic Editor', status: 'New' },
    { name: 'Image to Video', status: 'Update' },
    { name: 'AI Video Effects' },
];

export const workflows = [
    { name: 'Photo to Sketch' },
    { name: 'Image Variation' },
    { name: 'Creative Fusion' },
    { name: 'AI Architecture Generator' },
    { name: 'Scenario Changer' },
    { name: 'Exterior Renovator' },
    { name: 'Interior Remodel' },
    { name: 'Panorama Generator' },
    { name: 'AI Background Generator' },
    { name: 'AI Supermodel' },
];


export const exploreMenuItems = [
    { label: 'Inspiration Gallery', href: '#inspiration-gallery' },
    { label: 'Community Showcase', href: '#' },
    { label: 'Trending Renders', href: '#' },
    { label: 'Blog & Tutorials', href: '#' },
];

export const solutionsMenuItems = [
    { label: 'For Architects', href: '#' },
    { label: 'For Interior Designers', href: '#' },
    { label: 'For Real Estate', href: '#' },
    { label: 'For Students', href: '#' },
];

export const affiliateMenuItems = [
    { label: 'Become an Affiliate', href: '#' },
    { label: 'Affiliate Dashboard', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
];