import { Component, ElementRef, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-fondo',
  standalone: true,
  template: `<div #rendererContainer class="fondo-360"></div>`,
  styles: [`
    .fondo-360 {
      width: 100vw;
      height: 100vh;
      position: fixed;
      top: 0;
      left: 0;
      z-index: -1; /* Asegura que esté detrás del login */
    }
  `]
})
export class FondoComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('rendererContainer') rendererContainer!: ElementRef;

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private sphere!: THREE.Mesh;
  private animationId!: number;

  constructor() {}

  ngOnInit(): void {
    this.initThree();
  }

  ngAfterViewInit(): void {
    this.rendererContainer.nativeElement.appendChild(this.renderer.domElement);
    this.animate();
  }

  private initThree(): void {
    // 1. Escena
    this.scene = new THREE.Scene();

    // 2. Cámara (Campo de visión, Proporción, Cerca, Lejos)
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    // 3. Renderizador
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    // 4. Geometría de la esfera (invertida para verla desde adentro)
    const geometry = new THREE.SphereGeometry(500, 60, 40);
    geometry.scale(-1, 1, 1); // Invertimos la esfera

    // 5. Cargar la textura (Tu archivo SVG)
    const loader = new THREE.TextureLoader();
    // Asegúrate de que tu archivo svg esté en la carpeta /public
    const texture = loader.load('../../../../assets/fondo.jpg'); 

    const material = new THREE.MeshBasicMaterial({ map: texture });
    this.sphere = new THREE.Mesh(geometry, material);

    this.scene.add(this.sphere);

    // Posición inicial de la cámara
    this.camera.position.set(0, 0, 0.1);

    // Ajuste al cambiar tamaño de ventana
    window.addEventListener('resize', () => this.onWindowResize());
  }

  private animate(): void {
    this.animationId = requestAnimationFrame(() => this.animate());

    // Rotación lenta automática para efecto 360
    this.sphere.rotation.y += 0.001;

    this.renderer.render(this.scene, this.camera);
  }

  private onWindowResize(): void {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  ngOnDestroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    this.renderer.dispose();
  }
}