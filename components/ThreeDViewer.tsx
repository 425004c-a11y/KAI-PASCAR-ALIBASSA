import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { fileToArrayBuffer } from '../utils/file';
import { Button } from './Button';
import { ThreeDIcon } from './Icons';

interface ThreeDViewerProps {
    file: File;
    onCapture: (imageDataUrl: string) => void;
}

export const ThreeDViewer: React.FC<ThreeDViewerProps> = ({ file, onCapture }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!mountRef.current || !file) return;

        const currentMount = mountRef.current;
        let animationFrameId: number;

        // Scene setup
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x111111);
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
        camera.position.z = 5;
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        currentMount.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 10, 7.5);
        scene.add(directionalLight);

        // Controls
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        
        // Loaders
        const manager = new THREE.LoadingManager();
        manager.onLoad = () => {
            setIsLoading(false);
        };
        manager.onError = (url) => {
            setError(`Failed to load model from ${url}`);
            setIsLoading(false);
        };

        const loadModel = async () => {
            try {
                const buffer = await fileToArrayBuffer(file);
                const fileExtension = file.name.split('.').pop()?.toLowerCase();

                let loader: GLTFLoader | OBJLoader | FBXLoader;
                let object: THREE.Group;
                
                if (fileExtension === 'glb' || fileExtension === 'gltf') {
                    const dracoLoader = new DRACOLoader();
                    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');
                    loader = new GLTFLoader(manager);
                    loader.setDRACOLoader(dracoLoader);
                    const gltf = await (loader as GLTFLoader).parseAsync(buffer, '');
                    object = gltf.scene;
                } else if (fileExtension === 'obj') {
                    loader = new OBJLoader(manager);
                    const text = new TextDecoder().decode(buffer);
                    object = loader.parse(text);
                } else if (fileExtension === 'fbx') {
                    loader = new FBXLoader(manager);
                    object = (loader as FBXLoader).parse(buffer, '');
                } else {
                    throw new Error('Unsupported file format');
                }

                // Center model
                const box = new THREE.Box3().setFromObject(object);
                const center = box.getCenter(new THREE.Vector3());
                object.position.sub(center);
                
                // Scale model to fit
                const size = box.getSize(new THREE.Vector3());
                const maxDim = Math.max(size.x, size.y, size.z);
                const scale = 5 / maxDim; // Fit within a ~5 unit space
                object.scale.setScalar(scale);
                
                scene.add(object);
            } catch(e: any) {
                console.error("Error loading model:", e);
                setError(e.message || 'Could not load the 3D model.');
                setIsLoading(false);
            }
        };

        loadModel();

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        // Handle resize
        const handleResize = () => {
            if (currentMount) {
                camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
            }
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
            if (currentMount) {
                currentMount.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    }, [file]);

    const handleCapture = () => {
        if (rendererRef.current) {
            const dataUrl = rendererRef.current.domElement.toDataURL('image/png');
            onCapture(dataUrl);
        }
    };

    return (
        <div className="w-full h-full relative">
            <div ref={mountRef} className="w-full h-full" />
            {(isLoading || error) && (
                 <div className="absolute inset-0 bg-black/70 flex items-center justify-center text-center p-4">
                    {isLoading ? (
                        <div>
                            <ThreeDIcon className="w-12 h-12 text-gold animate-pulse mx-auto mb-4" />
                            <p className="text-white">Loading 3D Model...</p>
                        </div>
                    ) : (
                        <div className="text-red-400">
                             <h3 className="text-xl font-bold mb-2">Loading Failed</h3>
                             <p>{error}</p>
                        </div>
                    )}
                 </div>
            )}
            {!isLoading && !error && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                    <Button variant="primary" onClick={handleCapture}>
                        Capture Scene
                    </Button>
                </div>
            )}
        </div>
    );
};