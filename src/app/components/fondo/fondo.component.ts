import {
  Component,
  ElementRef,
  OnInit,
  OnDestroy,
  ViewChild,
  AfterViewInit,
  HostListener,
} from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-fondo',
  standalone: true,
  template: `<div #rendererContainer class="fondo-360"></div>`,
  styles: [
    `
      .fondo-360 {
        width: 100vw;
        height: 100vh;
        position: fixed;
        top: 0;
        left: 0;
        z-index: -1;
        background-color: #000; /* Color base */
      }
    `,
  ],
})
export class FondoComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('rendererContainer') rendererContainer!: ElementRef;

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private sphere!: THREE.Mesh;
  private animationId!: number;

  ngOnInit(): void {
    this.initThree();
  }

  ngAfterViewInit(): void {
    // Añadimos el canvas al DOM
    this.rendererContainer.nativeElement.appendChild(this.renderer.domElement);
    this.animate();
  }

  private initThree(): void {
    this.scene = new THREE.Scene();

    // Cámara con FOV de 75
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );
    this.camera.position.set(0, 0, 0.1);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);

    //Una esfera grande
    const geometry = new THREE.SphereGeometry(500, 60, 40);
    //Invertimos la geometría para que la imagen se vea por DENTRO
    geometry.scale(-1, 1, 1);

    const loader = new THREE.TextureLoader();

    //archivo en /public/assets se llama 'fondo.jpg', usa esa ruta:
    const texture = loader.load(
      'assets/estrellas.jpg',
      () => {
        console.log('Imagen cargada correctamente');
      },
      undefined,
      (err) => {
        console.error('Error cargando la imagen:', err);
      },
    );

    // Mapeamos la textura a la esfera
    const material = new THREE.MeshBasicMaterial({ map: texture });
    this.sphere = new THREE.Mesh(geometry, material);
    this.scene.add(this.sphere);
  }

  private animate(): void {
    this.animationId = requestAnimationFrame(() => this.animate());

    // Rotación suave
    if (this.sphere) {
      this.sphere.rotation.y += 0.0015;
    }

    this.renderer.render(this.scene, this.camera);
  }

  // Ajustar si el usuario cambia el tamaño del navegador
  @HostListener('window:resize')
  onWindowResize() {
    if (this.camera && this.renderer) {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
  }

  ngOnDestroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    this.renderer.dispose();
  }
}
