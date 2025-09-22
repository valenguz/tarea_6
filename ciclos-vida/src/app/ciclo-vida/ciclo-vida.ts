import { 
  
  Component, 

  // 1. OnInit - INICIALIZACIÓN
  // Se ejecuta UNA SOLA VEZ después de que el componente recibe sus propiedades iniciales @Input
  // Ideal para: cargar datos iniciales, llamadas a APIs, configuraciones que requieren @Input
  OnInit,
  
  // 2. OnChanges - CAMBIOS EN PROPIEDADES
  // Se ejecuta CADA VEZ que cambian las propiedades @Input que vienen del componente padre
  // Recibe información detallada de qué propiedad cambió y sus valores anterior/actual
  OnChanges,
  
  // 3. DoCheck - DETECCIÓN DE CAMBIOS PERSONALIZADA
  // Se ejecuta en CADA ciclo de detección de cambios de Angular
  // Útil para detectar cambios que Angular no detecta automáticamente (objetos/arrays mutados)
  DoCheck,
  
  // 4. AfterContentInit - CONTENIDO PROYECTADO LISTO
  // Se ejecuta UNA VEZ después de que el contenido proyectado (ng-content) se inicializa
  // Relacionado con Content Projection (cuando un componente recibe HTML de su padre)
  AfterContentInit,
  
  // 5. AfterContentChecked - CONTENIDO PROYECTADO VERIFICADO
  // Se ejecuta DESPUÉS DE CADA verificación del contenido proyectado
  // Se activa después de ngDoCheck y ngAfterContentInit
  AfterContentChecked,
  
  // 6. AfterViewInit - VISTAS Y HIJO LISTOS
  // Se ejecuta UNA VEZ después de que las vistas del componente y sus componentes hijos se inicializan
  // Ideal para: manipular DOM, usar ViewChild, inicializar librerías de terceros
  AfterViewInit,
  
  // 7. AfterViewChecked - VISTAS VERIFICADAS
  // Se ejecuta DESPUÉS DE CADA verificación de las vistas del componente y sus hijos
  // Último hook que se ejecuta en cada ciclo de detección de cambios
  AfterViewChecked,
  
  // 8. OnDestroy - DESTRUCCIÓN Y LIMPIEZA
  // Se ejecuta JUSTO ANTES de que Angular destruya el componente
  // Crítico para: cancelar suscripciones, limpiar timeouts, liberar memoria
  OnDestroy,
  Input,
  SimpleChanges 
} from '@angular/core';

@Component({
  selector: 'app-ciclo-vida',
  templateUrl: './ciclo-vida.html',
  styleUrls: ['./ciclo-vida.css']
})
export class CicloVidaComponent implements 
  OnInit, 
  OnChanges, 
  DoCheck, 
  AfterContentInit, 
  AfterContentChecked, 
  AfterViewInit, 
  AfterViewChecked, 
  OnDestroy {

  @Input() mensaje: string = 'Hola ciclo de vida!';

  log(hook: string) {
    console.log(`Se ejecutó: ${hook}`);
  }

  //  CONSTRUCTOR: PRIMERO EN EJECUTARSE
  // - Se ejecuta cuando Angular crea una instancia del componente
  // - Ideal para inyección de dependencias
  // - AÚN NO existen las propiedades @Input (mensaje está en valor por defecto)
  constructor() {
    this.log('constructor'); //Muestra "Se ejecutó: constructor"
  }

  //  ngOnChanges: CUANDO CAMBIAN LOS @Input
  // - Se ejecuta cuando el componente padre cambia el valor de 'mensaje'
  // - También se ejecuta al inicio si hay valores @Input
  // - 'changes' contiene información sobre qué propiedad cambió y sus valores anterior/actual
  ngOnChanges(changes: SimpleChanges) {
    this.log('ngOnChanges'); //Se activa con el botón "Cambiar Mensaje"
  }

  //  ngOnInit: INICIALIZACIÓN DEL COMPONENTE
  // - Se ejecuta UNA SOLA VEZ después del constructor y ngOnChanges inicial
  // - YA existen las propiedades @Input con sus valores reales
  // - Ideal para llamadas a APIs, suscripciones iniciales
  ngOnInit() {
    this.log('ngOnInit'); //Una sola vez por instancia del componente
  }

  //  ngDoCheck: DETECCIÓN DE CAMBIOS PERSONALIZADA
  // - Se ejecuta en CADA ciclo de detección de cambios de Angular
  // - Útil para detectar cambios que Angular no detecta automáticamente
  // - Se ejecuta MUCHAS VECES (cuidado con el performance)
  ngDoCheck() {
    this.log('ngDoCheck'); //Se ejecuta frecuentemente
  }

  //  ngAfterContentInit: CONTENIDO PROYECTADO INICIALIZADO
  // - Se ejecuta UNA VEZ después de que Angular proyecta contenido externo (<ng-content>)
  // - Relacionado con Content Projection (cuando un componente padre pasa contenido a uno hijo)
  ngAfterContentInit() {
    this.log('ngAfterContentInit'); //Una vez, después de la proyección
  }

  //  ngAfterContentChecked: CONTENIDO PROYECTADO VERIFICADO
  // - Se ejecuta después de CADA verificación del contenido proyectado
  // - Después de ngDoCheck y ngAfterContentInit
  ngAfterContentChecked() {
    this.log('ngAfterContentChecked'); // Después de cada chequeo de contenido
  }

  //  ngAfterViewInit: VISTAS DEL COMPONENTE INICIALIZADAS
  // - Se ejecuta UNA VEZ después de que las vistas del componente y sus hijos están listas
  // - Ideal para trabajar con el DOM (ElementRef, ViewChild)
  // - YA puedes acceder a elementos del template de forma segura
  ngAfterViewInit() {
    this.log('ngAfterViewInit'); //Una vez, cuando el DOM está listo
  }

  // ngAfterViewChecked: VISTAS VERIFICADAS
  // - Se ejecuta después de CADA verificación de las vistas del componente y sus hijos
  // - Último hook que se ejecuta en el ciclo de detección de cambios
  ngAfterViewChecked() {
    this.log('ngAfterViewChecked'); //Después de cada chequeo de vistas
  }

  // ngOnDestroy: DESTRUCCIÓN DEL COMPONENTE
  // - Se ejecuta JUSTO ANTES de que Angular destruya el componente
  // - Ideal para limpiar recursos: suscripciones, timeouts, event listeners
  // - Se activa cuando el *ngIf="mostrar" cambia a false
  ngOnDestroy() {
    this.log('ngOnDestroy'); //Al hacer clic en "Destruir Componente"
  }
}