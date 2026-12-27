# Misael Noriega Valdez — CV en línea

Sitio personal de [misaelnv.dev](https://misaelnv.dev): currículum en línea de Misael Noriega Valdez, líder de TI y desarrollo de software.

- **Stack:** Astro 7 + Tailwind CSS 4.
- **Contenido:** todos los datos del CV viven en `src/data/cv.ts`.
- **PDF:** `pnpm cv:pdf` regenera `public/cv/misael-noriega-valdez-cv.pdf` (sin datos de contacto privados).
- **Diseño:** rediseño hecho con el skill [Hallmark](.agents/skills/hallmark) (tema Almanac, forma Index-First). Ver `odd/tasks/cv-redesign.md`.

## Comandos

```sh
pnpm install
pnpm dev      # servidor local
pnpm build    # astro check + astro build
pnpm preview  # previsualizar el build
```
