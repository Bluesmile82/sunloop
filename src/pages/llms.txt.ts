import type { APIRoute } from 'astro';
import links from '../data/links.json';
import concerts from '../data/concerts.json';

// /llms.txt — machine-readable band summary for LLMs (llmstxt.org convention).
// Generated from the same data as the site so it never drifts.
export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = concerts
    .filter((c) => c.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  const releases = links.releases
    .map((r) => `- ${r.title}: ${r.url}`)
    .join('\n');
  const streaming = Object.entries(links.streaming)
    .filter(([, url]) => url)
    .map(([name, url]) => `- ${name}: ${url}`);
  const social = Object.entries(links.social)
    .filter(([, url]) => url)
    .map(([name, url]) => `- ${name}: ${url}`);

  const body = `# Sunloop

> Banda de funk y soul con base en Madrid (España). Sonido cálido, centrado en el ritmo y enraizado en el soul, con una voz potente y dinámica.

## Sobre la banda
- Nombre: Sunloop
- Género: funk, soul
- Ciudad: Madrid, España
- Miembros:
  - Álvaro Leal — guitarra y voz
  - James Belcher — bajo
  - Luis Altuve — batería
- Influencias: Tower of Power, Lee Dorsey, Charles Bradley, P.J. Morton
- Repertorio: material original e interpretaciones de canciones que les apasionan.

## Canciones
${releases}

## Enlaces
- Web: https://sunloopband.com
- Conciertos: https://sunloopband.com/conciertos
- Vídeo en YouTube: https://www.youtube.com/watch?v=${links.youtubeVideoId}
${streaming.length ? '\n### Escuchar\n' + streaming.join('\n') : ''}${
    social.length ? '\n\n### Redes\n' + social.join('\n') : ''
  }

## Próximos conciertos
${
  upcoming.length
    ? upcoming
        .map((c) => `- ${c.date} — ${c.venue}, ${c.city}`)
        .join('\n')
    : '- No hay fechas anunciadas por el momento.'
}

## Contacto
- Formulario: https://sunloopband.com/#contacto
`;

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
