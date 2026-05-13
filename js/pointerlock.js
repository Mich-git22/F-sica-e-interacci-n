import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

const container = document.getElementById('pointerDemo');
const startBtn = document.getElementById('startPointer');

let camera, scene, renderer, controls;

let moveForward = false;
let moveBackward = false;
let moveLeft = false;
let moveRight = false;

const velocity = new THREE.Vector3();
const direction = new THREE.Vector3();

init();

function init() {

    const width = container.clientWidth;
    const height = container.clientHeight;

    // ======================
    // CÁMARA
    // ======================
    camera = new THREE.PerspectiveCamera(75, width / height, 1, 1000);
    camera.position.y = 2;

    // ======================
    // ESCENA
    // ======================
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x202020);

    // ======================
    // SUELO
    // ======================
    const floorGeometry = new THREE.PlaneGeometry(200, 200);
    const floorMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);

    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    // ======================
    // OBJETOS
    // ======================
    const boxGeo = new THREE.BoxGeometry(2, 2, 2);
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x00ff99 });

    for (let i = 0; i < 20; i++) {
        const box = new THREE.Mesh(boxGeo, boxMat);
        box.position.set(
            (Math.random() - 0.5) * 100,
            1,
            (Math.random() - 0.5) * 100
        );
        scene.add(box);
    }

    // ======================
    // LUCES
    // ======================
    const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1.5);
    scene.add(light);

    // ======================
    // RENDERER
    // ======================
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // ======================
    // CONTROLES (FPS)
    // ======================
    
    controls = new PointerLockControls(camera, renderer.domElement);

    renderer.domElement.addEventListener('click', () => {
    if (!controls.isLocked) {
        controls.lock();
    }
    });

    controls.addEventListener('lock', () => {
        startBtn.style.display = 'none';
    });

    controls.addEventListener('unlock', () => {
        startBtn.style.display = 'block';
    });

    scene.add(camera);

    // ======================
    // TECLAS
    // ======================
    document.addEventListener('keydown', (event) => {
        switch (event.code) {
            case 'KeyW': moveForward = true; break;
            case 'KeyS': moveBackward = true; break;
            case 'KeyA': moveLeft = true; break;
            case 'KeyD': moveRight = true; break;
        }
    });

    document.addEventListener('keyup', (event) => {
        switch (event.code) {
            case 'KeyW': moveForward = false; break;
            case 'KeyS': moveBackward = false; break;
            case 'KeyA': moveLeft = false; break;
            case 'KeyD': moveRight = false; break;
        }
    });

    animate();
}

function animate() {
    requestAnimationFrame(animate);

    const speed = 0.1;

    direction.z = Number(moveForward) - Number(moveBackward);
    direction.x = Number(moveRight) - Number(moveLeft);
    direction.normalize();

    if (controls.isLocked === true) {

        velocity.z -= direction.z * speed;
        velocity.x -= direction.x * speed;

        controls.moveRight(-velocity.x);
        controls.moveForward(-velocity.z);

        velocity.x *= 0.8;
        velocity.z *= 0.8;
    }

    renderer.render(scene, camera);
}

// ======================
// RESPONSIVE
// ======================
window.addEventListener('resize', () => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

    renderer.domElement.addEventListener('click', (event) => {
    event.stopPropagation();
});
});