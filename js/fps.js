import * as THREE from 'three';

import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

/* =========================
   VARIABLES
========================= */

let camera, scene, renderer, controls;

const objects = [];

let moveForward = false;
let moveBackward = false;
let moveLeft = false;
let moveRight = false;

const velocity = new THREE.Vector3();
const direction = new THREE.Vector3();

const clock = new THREE.Clock();

/* =========================
   HTML
========================= */

const container = document.getElementById('gameContainer');

const menu = document.getElementById('menu');

const startButton = document.getElementById('startButton');

/* =========================
   INIT
========================= */

init();
animate();

function init() {

    /* =========================
       SCENE
    ========================= */

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111827);

    /* =========================
       CAMERA
    ========================= */

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        1,
        2000
    );

    camera.position.y = 10;

    /* =========================
       LIGHTS
    ========================= */

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);

    dirLight.position.set(5, 10, 7);

    scene.add(dirLight);

    /* =========================
       FLOOR
    ========================= */

    const floorGeometry = new THREE.PlaneGeometry(2000, 2000, 100, 100);

    floorGeometry.rotateX(-Math.PI / 2);

    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x1f2937
    });

    const floor = new THREE.Mesh(floorGeometry, floorMaterial);

    scene.add(floor);

    /* =========================
       CUBOS
    ========================= */

    const boxGeometry = new THREE.BoxGeometry(20, 20, 20);

    for (let i = 0; i < 100; i++) {

        const material = new THREE.MeshStandardMaterial({
            color: Math.random() * 0xffffff
        });

        const box = new THREE.Mesh(boxGeometry, material);

        box.position.x = Math.random() * 1600 - 800;
        box.position.y = 10;
        box.position.z = Math.random() * 1600 - 800;

        scene.add(box);

        objects.push(box);

    }

    /* =========================
       CONTROLS
    ========================= */

    controls = new PointerLockControls(camera, document.body);

    scene.add(controls.object);

    startButton.addEventListener('click', () => {

        controls.lock();

    });

    controls.addEventListener('lock', () => {

        menu.style.display = 'none';

    });

    controls.addEventListener('unlock', () => {

        menu.style.display = 'flex';

    });

    /* =========================
       KEYBOARD
    ========================= */

    const onKeyDown = function (event) {

        switch (event.code) {

            case 'KeyW':
                moveForward = true;
                break;

            case 'KeyS':
                moveBackward = true;
                break;

            case 'KeyA':
                moveLeft = true;
                break;

            case 'KeyD':
                moveRight = true;
                break;

        }

    };

    const onKeyUp = function (event) {

        switch (event.code) {

            case 'KeyW':
                moveForward = false;
                break;

            case 'KeyS':
                moveBackward = false;
                break;

            case 'KeyA':
                moveLeft = false;
                break;

            case 'KeyD':
                moveRight = false;
                break;

        }

    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);

    /* =========================
       RENDERER
    ========================= */

    renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setPixelRatio(window.devicePixelRatio);

    renderer.setSize(window.innerWidth, window.innerHeight);

    container.appendChild(renderer.domElement);

    /* =========================
       RESIZE
    ========================= */

    window.addEventListener('resize', onWindowResize);

}

/* =========================
   RESIZE
========================= */

function onWindowResize() {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

}

/* =========================
   ANIMATION
========================= */

function animate() {

    requestAnimationFrame(animate);

    const delta = clock.getDelta();

    velocity.x -= velocity.x * 10.0 * delta;
    velocity.z -= velocity.z * 10.0 * delta;

    direction.z = Number(moveForward) - Number(moveBackward);

    direction.x = Number(moveRight) - Number(moveLeft);

    direction.normalize();

    const speed = 400.0;

    if (moveForward || moveBackward) {

        velocity.z -= direction.z * speed * delta;

    }

    if (moveLeft || moveRight) {

        velocity.x -= direction.x * speed * delta;

    }

    controls.moveRight(-velocity.x * delta);

    controls.moveForward(-velocity.z * delta);

    renderer.render(scene, camera);

}