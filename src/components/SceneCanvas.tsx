'use client';

import * as THREE from 'three';
import { useEffect, useRef } from 'react';

export default function SceneCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog('#aabccc', 5, 30);

        const camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );
        camera.position.set(0, 2, 6);

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        containerRef.current.appendChild(renderer.domElement);

        // Light
        const sun = new THREE.DirectionalLight('#ffffff', 1);
        sun.position.set(5, 10, 5);
        scene.add(sun);
        scene.add(new THREE.AmbientLight('#8899aa', 0.5));

        // Ocean plane
        const geometry = new THREE.PlaneGeometry(50, 50, 128, 128);
        const material = new THREE.MeshStandardMaterial({
            color: '#1e3a5f',
            roughness: 0.4,
            metalness: 0.1,
        });

        const ocean = new THREE.Mesh(geometry, material);
        ocean.rotation.x = -Math.PI / 2;
        scene.add(ocean);

        const clock = new THREE.Clock();

        function animate() {
            const t = clock.getElapsedTime();
            const pos = geometry.attributes.position;

            for (let i = 0; i < pos.count; i++) {
                pos.setZ(i, Math.sin(i / 5 + t) * 0.05);
            }
            pos.needsUpdate = true;

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        }

        animate();

        return () => {
            renderer.dispose();
            containerRef.current?.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={containerRef} className="fixed inset-0" />;
}
