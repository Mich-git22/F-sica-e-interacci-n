import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';

const container = document.getElementById('mapDemo');

let camera, scene, renderer, controls;

init();

function init() {

    const width = container.clientWidth;
    const height = container.clientHeight;

    // ======================
    // CÁMARA
    // ======================
    camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(10, 10, 10);

    // ======================
    // ESCENA
    // ======================
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x202025);

    // ======================
    // GRID (suelo tipo mapa)
    // ======================
    const grid = new THREE.GridHelper(50, 50);
    scene.add(grid);

    // ======================
    // OBJETOS
    // ======================
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshStandardMaterial({ color: 0x00ffcc });

    for (let i = 0; i < 20; i++) {
        const cube = new THREE.Mesh(geometry, material);
        cube.position.set(
            (Math.random() - 0.5) * 30,
            0.5,
            (Math.random() - 0.5) * 30
        );
        scene.add(cube);
    }

    // ======================
    // LUCES
    // ======================
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(5, 10, 7);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    // ======================
    // RENDERER
    // ======================
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // ======================
    // CONTROLES (MAP)
    // ======================
    controls = new MapControls(camera, renderer.domElement);

    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    controls.screenSpacePanning = false;
    controls.minDistance = 5;
    controls.maxDistance = 50;

    controls.maxPolarAngle = Math.PI / 2;

    animate();
}

function animate() {
    requestAnimationFrame(animate);

    controls.update();
    renderer.render(scene, camera);
}

// RESPONSIVE
window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
});