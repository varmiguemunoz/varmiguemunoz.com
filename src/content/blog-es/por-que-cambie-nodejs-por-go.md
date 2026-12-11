---
title: 'Por qué cambié Node.js por Go en backends de alta carga'
description: 'Node.js tocó techo en 8,000 conexiones concurrentes y migré un servicio crítico a Go. Qué cambió, qué se mantuvo y qué aprendí en el proceso.'
pubDate: 2025-05-08
image: 'https://res.cloudinary.com/dy7kvvzgj/image/upload/v1753346476/becs06b6vgw2hnpio6rv_tboj6y.webp'
readtime: '10 min de lectura'
category: 'dev-tips'
tags: ['golang', 'backend', 'rendimiento', 'microservicios']
authors: ['varmiguemunoz']
draft: false
service: 'ai-agent-development'
---

## El event loop no es infinito

Node.js es excelente. Escribo backends en Node desde 2021 y lo sigo usando en muchos servicios. Pero tiene un techo, y lo toqué en la plataforma de gestión de entregas de un cliente, la misma infraestructura que mueve [Shipday](https://shipday.com).

Con unas **8,000 conexiones WebSocket concurrentes**, el event loop empezó a hacer cola. La latencia P99 pasó de 80 ms a 1.2 segundos. La solución no era poner más servidores; era replantear la herramienta.

Reescribí en Go el servicio de despacho de eventos en tiempo real. Fue una de las mejoras de ingeniería más limpias que he tenido.

---

## Lo que Go te da y Node no

### Concurrencia real

Node.js es de un solo hilo. La concurrencia en Node se simula con el event loop: no ejecuta dos cosas al mismo tiempo, cambia entre tareas tan rápido que parece concurrente.

Go tiene **goroutines**. Son hilos ligeros reales que maneja el runtime de Go, no el sistema operativo. Lanzar 100,000 goroutines es normal y barato (unos 2 KB de stack cada una contra cerca de 1 MB de un hilo del sistema).

```go
func handleConnection(conn net.Conn) {
    defer conn.Close()
    // this runs in its own goroutine — truly concurrent
    processMessages(conn)
}

func main() {
    listener, _ := net.Listen("tcp", ":8080")
    for {
        conn, _ := listener.Accept()
        go handleConnection(conn) // non-blocking, goroutine spawned
    }
}
```

Esto no se puede escribir en Node sin worker threads, que agregan complejidad y no comparten memoria de forma limpia.

### Memoria predecible

El recolector de basura de Node funciona bien para la mayoría de cargas. Pero con mucha concurrencia y muchos objetos de vida corta, las pausas del GC se notan.

El GC de Go está pensado desde el inicio para servidores de baja latencia. En la práctica, nuestra pausa P99 del GC pasó de unos 15 ms (Node) a cerca de 1 ms (Go) con la misma carga.

### El sistema de tipos atrapa errores reales

TypeScript es bueno. El sistema de tipos de Go es mejor para servicios backend porque **se aplica en compilación y no tiene salidas de emergencia**. Nada de `as any`, nada de `undefined` implícito, nada de optional chaining sobre estructuras de las que no estás seguro.

```go
type DeliveryEvent struct {
    OrderID    string    `json:"order_id"`
    Status     string    `json:"status"`
    Timestamp  time.Time `json:"timestamp"`
    DriverID   *string   `json:"driver_id,omitempty"` // explicitly nullable
}
```

Cuando recibes esto desde una cola y lo procesas, el compilador garantiza que `OrderID` es un `string`. En TypeScript confías en el validador de esquema que escribiste, y esperas no haber olvidado llamarlo.

---

## El patrón de migración

No reescribí todo de una vez. Usé el **patrón strangler fig**:

1. Identifiqué el servicio cuello de botella (despacho de eventos en tiempo real)
2. Mantuve el API gateway en Node.js
3. Levanté el servicio en Go detrás del gateway
4. Pasé el tráfico a Go poco a poco (10 % → 50 % → 100 % en 3 semanas)
5. Dejé Node corriendo en paralelo hasta que Go cumplió 30 días en producción

Así se migra sin una reescritura de golpe.

---

## La curva de aprendizaje es real

Go tiene opiniones fuertes que sorprenden a quien viene de Node:

**No hay excepciones.** Go usa múltiples valores de retorno para los errores:

```go
result, err := doSomething()
if err != nil {
    return fmt.Errorf("doSomething failed: %w", err)
}
```

Manejas los errores de forma explícita en cada paso. Es verboso, pero hace imposible saltarse el manejo de errores.

**No hubo genéricos hasta Go 1.18.** Si trabajas en un código viejo, vas a escribir mucho `interface{}` y aserciones de tipo. Actualiza a 1.21 o superior.

**La inyección de dependencias es manual.** No hay un contenedor de DI al estilo NestJS. Conectas las piezas tú mismo. Para servicios grandes, usa `wire` o `fx`.

---

## Benchmarks con números reales

Mismo servicio, misma prueba de carga, mismo hardware (4 vCPU, 8 GB de RAM):

| Métrica              | Node.js (Express) | Go (net/http)      |
| -------------------- | ----------------- | ------------------ |
| Máx. concurrentes    | 8K conexiones     | 85K conexiones     |
| Latencia P50         | 12 ms             | 3 ms               |
| Latencia P99         | 1,200 ms          | 18 ms              |
| Memoria (en reposo)  | 180 MB            | 22 MB              |
| Memoria (con carga)  | 1.4 GB            | 310 MB             |

Solo la diferencia de memoria justificó la reescritura por costo de infraestructura.

---

## Cuándo usar Go y cuándo Node

**Usa Go cuando:**

- Necesitas más de 10K conexiones concurrentes
- Construyes streaming de eventos, sistemas en tiempo real o APIs de alto volumen
- La eficiencia de memoria importa (IoT, embebidos, VMs de alta densidad)
- Quieres distribuir un solo binario sin dependencias de runtime

**Quédate con Node cuando:**

- Construyes APIs CRUD con carga moderada
- Tu equipo domina JavaScript y Go sería una herramienta nueva
- Necesitas el ecosistema de npm (por ejemplo, integraciones específicas de terceros)
- Vas rápido y la corrección importa más que el rendimiento bruto

---

## En resumen

Go no reemplazó a Node.js en mi stack; reemplazó las partes en las que Node.js es malo. Escribo Go para los servicios donde el rendimiento es crítico y Node para todo lo que no necesita manejar 50K conexiones concurrentes.

Si tu backend está chocando con muros de latencia o estás escalando horizontalmente solo para compensar los límites de un solo hilo, Go vale la curva de aprendizaje. Se pagó solo en el primer mes con el ahorro en infraestructura.

¿Preguntas? [Hablemos](https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3T7zeEOYTFQmof-sbNifFo37K0uW123TO1tf3L6AEUr-2qhDbR8Txol7-9zoAdi6NfmfNTOtQs).
