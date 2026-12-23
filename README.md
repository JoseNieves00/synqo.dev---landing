# synqo.dev

> **Syncing code, traffic and sales.**  
> Landing page corporativa de ultra-alto rendimiento para el estudio de ingeniería web y software CRM con Inteligencia Artificial.

---

## ⚡ Stack Tecnológico

- **Framework**: [Astro 4](https://astro.build/) (Static Site Generation / Carga en <0.8s)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Gestión de Contenido**: Centralizada en `src/data/siteContent.json`
- **Integraciones**: WhatsApp Business API (WABA) para captación directa de leads

---

## 📂 Edición de contenidos

- Textos, preguntas, fundador y WhatsApp: `src/data/siteContent.json` (la foto va en `founder.photo`, ej. `/jose.webp`, con el archivo en `public/`).
- Productos: `src/content/productos/`. Proyectos: `src/content/proyectos/`.
- Para crear uno nuevo: `npm run nuevo`.

Un proyecto solo se muestra si tiene `publicado` y `autorizado` en `true`.

---

## 🛠️ Comandos Rápidos

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo local (http://localhost:4321)
npm run dev

# Compilar para producción (carpeta dist/)
npm run build

# Previsualizar el build de producción
npm run preview
```
