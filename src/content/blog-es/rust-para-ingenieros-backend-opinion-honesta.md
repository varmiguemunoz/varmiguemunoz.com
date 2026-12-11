---
title: 'Rust para backend: mi opinión honesta tras 6 meses'
description: 'Seis meses construyendo servicios en producción con Rust: el borrow checker, los runtimes async, la madurez del ecosistema y si vale la pena para full stack.'
pubDate: 2025-05-20
image: 'https://res.cloudinary.com/dy7kvvzgj/image/upload/v1753346481/fozwisstu33btc3psvbg_vx0ff9.webp'
readtime: '12 min de lectura'
category: 'dev-tips'
tags: ['rust', 'backend', 'programación de sistemas', 'rendimiento']
authors: ['varmiguemunoz']
draft: false
service: 'ai-agent-development'
---

## Por qué miré Rust

Después de la migración a Go que conté [en un artículo anterior](/es/blog/por-que-cambie-nodejs-por-go), me surgió una pregunta natural: si Go es más rápido que Node y Rust es más rápido que Go, ¿debería escribir Rust?

La respuesta honesta es: **a veces**. Pero las razones van más allá de los benchmarks de rendimiento.

---

## Lo que hace a Rust distinto de todo lo demás

Todos los lenguajes antes de Rust elegían entre dos opciones:

- **Manejo manual de memoria** (C, C++): rápido, sin pausas de GC, pero los segfaults, el use-after-free y las condiciones de carrera son tu problema
- **Recolector de basura** (Go, Java, Node, Python): seguro, pero con pausas de GC y más uso de memoria

Rust toma un tercer camino: **seguridad de memoria en compilación sin recolector de basura**. El borrow checker es el mecanismo que lo garantiza. En compilación asegura que:

1. Cada valor tiene exactamente un dueño
2. Puedes tener una referencia mutable O cualquier número de referencias inmutables, nunca ambas al mismo tiempo
3. Las referencias nunca viven más que los datos a los que apuntan

Esto no es teoría. Significa que un programa en Rust no puede tener:

- Desreferencias de punteros nulos
- Desbordamientos de buffer
- Errores de use-after-free
- Condiciones de carrera en código multihilo

No menos de estos errores: **cero**. El compilador rechaza el código que los causaría.

---

## El borrow checker en la práctica

El primer mes con Rust es una pelea contra el borrow checker. Este es un ejemplo real de un servicio de procesamiento de mensajes que construí:

```rust
fn process_messages(messages: &mut Vec<Message>) {
    for msg in messages.iter() {
        if msg.needs_retry() {
            messages.push(msg.clone()); // COMPILE ERROR
            // cannot borrow `messages` as mutable because it is also borrowed as immutable
        }
    }
}
```

Aquí el borrow checker tiene razón. Agregar elementos a un Vec mientras lo recorres es comportamiento indefinido en C++. Rust se niega a compilarlo.

La solución idiomática:

```rust
fn process_messages(messages: &mut Vec<Message>) {
    let retries: Vec<Message> = messages
        .iter()
        .filter(|msg| msg.needs_retry())
        .cloned()
        .collect();

    messages.extend(retries);
}
```

Recoges lo que necesitas agregar y después extiendes. Dos pasadas, cero riesgo.

Para el segundo mes dejas de pelear con el borrow checker y empiezas a trabajar con él. Te enseña a escribir código correcto por construcción.

---

## Async en Rust: la parte difícil

El modelo async de Rust es maduro pero **complejo**. A diferencia de Go (con goroutines en el runtime) o Node (con un event loop integrado), en Rust tienes que elegir un runtime async:

- **Tokio**: el estándar en producción, probado en batalla, usado por Discord, Cloudflare y AWS
- **async-std**: API más simple, ecosistema más pequeño
- **smol**: huella mínima para casos embebidos

Para servicios backend, la respuesta es Tokio. Pero el modelo async toma tiempo en asimilarse.

```rust
use tokio::time::{sleep, Duration};

#[tokio::main]
async fn main() {
    let handle1 = tokio::spawn(async {
        sleep(Duration::from_millis(100)).await;
        println!("Task 1 done");
    });

    let handle2 = tokio::spawn(async {
        sleep(Duration::from_millis(50)).await;
        println!("Task 2 done");
    });

    let _ = tokio::join!(handle1, handle2);
}
```

Esto lanza dos tareas concurrentes. La tarea 2 termina primero (50 ms contra 100 ms). Limpio y predecible. Pero la sintaxis `async/await` se propaga: cuando entras en async, toda la cadena de llamadas tiene que manejarlo.

---

## El ecosistema en 2025

El ecosistema de Rust maduró mucho. Para servicios web backend:

- **Axum**: ergonómico, construido sobre Hyper y Tokio, mi recomendación para proyectos nuevos
- **Actix-web**: probado en batalla, extremadamente rápido, con una API un poco más compleja
- **SQLx**: SQL async con verificación de consultas en compilación (sí, revisa tu SQL al compilar)
- **Serde**: serialización y deserialización, lo mejor de su clase

```rust
use axum::{routing::get, Router};

async fn health() -> &'static str {
    "OK"
}

#[tokio::main]
async fn main() {
    let app = Router::new().route("/health", get(health));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
```

Eso es un servidor HTTP funcional en unas 15 líneas. La experiencia de desarrollo mejoró muchísimo desde 2021.

---

## Rust o Go: ¿cuándo importa?

| Escenario                      | Go            | Rust              |
| ------------------------------ | ------------- | ----------------- |
| API CRUD                       | ✅ Más simple | Exagerado         |
| Servidor de alta concurrencia  | ✅ Excelente  | ✅ Excelente      |
| Cero pausas de GC              | Aceptable     | ✅ Sin GC         |
| Compilación a WASM             | Limitada      | ✅ De primera     |
| Sistemas y embebidos           | ❌            | ✅                |
| Tiempo de adopción del equipo  | 2 a 4 semanas | 2 a 3 meses       |
| Tiempos de compilación         | Rápidos       | Lentos (mejorando)|

Con Go se entrega más rápido. Rust corre más rápido. Para el 90 % de los servicios backend, el rendimiento de Go es suficiente. Rust vale la pena cuando:

1. Necesitas latencia determinista (nunca pausas de GC)
2. Compilas a WebAssembly
3. Construyes componentes de sistema (bases de datos, runtimes, herramientas del sistema operativo)
4. Las garantías de seguridad tienen peso regulatorio o crítico para el negocio

---

## El problema del tiempo de compilación

Rust es famoso por compilar lento. Un servicio mediano puede tardar entre 45 y 90 segundos en una compilación limpia. Las compilaciones incrementales son más rápidas (10 a 20 segundos), pero comparado con Go (5 segundos en frío) o Node (inmediato), agrega fricción.

Lo que de verdad ayuda:

- `cargo-watch` en desarrollo (recompila al guardar)
- El linker `mold` reduce el tiempo de enlazado entre 40 y 60 %
- Cachés de compilación compartidas en CI (sccache)
- Dividir el monolito en crates de un workspace para compilar en paralelo

---

## Mi opinión honesta tras 6 meses

Rust me hizo mejor programador en otros lenguajes. Entender el borrow checker cambia cómo piensas la propiedad de los datos y su ciclo de vida, y esa forma de pensar se traslada a Go, TypeScript e incluso al diseño de esquemas SQL.

¿Usaría Rust en un proyecto de un cliente? Depende de los requisitos:

- **¿Un MVP de startup o una automatización de negocio?** Go o Node.
- **¿Infraestructura que debe correr 10 años sin problemas de memoria?** Rust.
- **¿Una herramienta basada en WASM o una CLI?** Rust siempre.

El lenguaje es realmente excelente. La curva de aprendizaje es realmente empinada. Las dos cosas son ciertas al mismo tiempo.

Si quieres saber dónde encaja Rust en tu arquitectura, [hablemos](https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3T7zeEOYTFQmof-sbNifFo37K0uW123TO1tf3L6AEUr-2qhDbR8Txol7-9zoAdi6NfmfNTOtQs).
