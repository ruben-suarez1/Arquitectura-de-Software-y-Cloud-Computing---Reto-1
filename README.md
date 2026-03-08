# Reto de Latencia Mínima

## Diplomado en Arquitectura de Software y Cloud Computing

**Módulo 1 -- Evidencia de Aprendizaje**

**Autor:** 
**Fecha:** 03/02/2026

------------------------------------------------------------------------

## 1. Introducción

Este documento presenta el desarrollo del **Reto de Latencia Mínima**
correspondiente al Módulo 1 del Diplomado en Arquitectura de Software y
Cloud Computing.

El objetivo del reto es demostrar la capacidad de diseñar, implementar y
optimizar un sistema capaz de responder a estímulos con una latencia
mínima, idealmente inferior a **1 milisegundo**, aplicando principios de
diseño arquitectónico orientados al rendimiento.

------------------------------------------------------------------------

## 2. Arquitectura del Sistema

El sistema implementa una arquitectura **cliente-servidor orientada a
baja latencia**, utilizando comunicación **UDP sobre localhost**.

### Componentes principales

-   **Servidor UDP**
    -   Escucha estímulos entrantes de forma permanente.
    -   Responde inmediatamente sin lógica adicional.
-   **Cliente UDP**
    -   Envía estímulos secuenciales.
    -   Mide el tiempo de ida y vuelta (RTT).
    -   Registra métricas estadísticas.
-   **Módulo de logging**
    -   Almacena resultados en archivo de log.

------------------------------------------------------------------------

## 3. Justificación Técnica

### Lenguaje: Node.js

-   Soporte nativo para sockets UDP.
-   Facilidad de implementación.
-   Entorno liviano y rápido para pruebas.

### Protocolo: UDP

Se utilizó UDP en lugar de TCP para evitar:

-   Handshake de conexión.
-   Control de estado.
-   Retransmisiones automáticas.

Esto reduce la latencia al mínimo posible.

### Entorno: Localhost

Permite medir el impacto real de las decisiones arquitectónicas
eliminando factores externos.

### Metodología: Medición con Warm-up

Se descartaron las primeras iteraciones para evitar:

-   Efectos de arranque.
-   Inicialización de buffers.
-   JIT warm-up.
-   Cachés frías.

------------------------------------------------------------------------

## 4. Medición de la Latencia

La latencia se midió como **Round Trip Time (RTT)**:

RTT = tiempo_respuesta - tiempo_envío

### Implementación técnica

-   Uso de reloj monotónico de alta resolución: process.hrtime.bigint()
-   20.000 iteraciones totales.
-   500 iteraciones descartadas como warm-up.
-   Métricas calculadas:
    -   Mínimo
    -   Promedio
    -   p50
    -   p95
    -   p99
    -   Máximo

------------------------------------------------------------------------

## 5. Resultados Obtenidos

  Métrica             Valor
  ------------------- -----------
  Latencia mínima     46.30 µs
  Latencia promedio   59.09 µs
  p50                 57.50 µs
  p95                 72.50 µs
  p99                 123.00 µs
  Latencia máxima     682.50 µs

Los registros completos se encuentran en:

logs/resultados-udp.log

------------------------------------------------------------------------

## 6. Optimizaciones Aplicadas

-   Uso de UDP para reducir overhead.
-   Payload fijo y mínimo.
-   Separación clara cliente/servidor.
-   Medición con reloj de alta resolución.
-   Descarte de iteraciones iniciales (warm-up).

Estas decisiones priorizan rendimiento sobre atributos como
confiabilidad, evidenciando un trade-off arquitectónico consciente.

------------------------------------------------------------------------

## 7. Comparación con el Objetivo (\< 1 ms)

Objetivo del reto:

Latencia \< 1 milisegundo

Resultado obtenido:

p99 = 0.123 ms

✔ Objetivo ampliamente superado.

------------------------------------------------------------------------

## 8. Conclusiones

Los resultados demuestran que decisiones arquitectónicas tempranas,
alineadas con un objetivo claro de rendimiento, permiten construir
sistemas altamente eficientes y predecibles.

Este ejercicio evidencia:

-   La importancia de definir métricas claras.
-   La necesidad de comprender trade-offs arquitectónicos.
-   El impacto directo de las decisiones técnicas en la calidad del
    sistema.
-   Cómo optimizar sistemas cuando el rendimiento es el atributo
    prioritario.

------------------------------------------------------------------------

## Ejecución

node server-udp.js\
node client-udp.js

------------------------------------------------------------------------

## Reflexión Final

El objetivo del reto fue superado gracias a decisiones arquitectónicas
enfocadas en minimizar la latencia desde el diseño inicial, demostrando
que la arquitectura es determinante en la calidad final del sistema.
