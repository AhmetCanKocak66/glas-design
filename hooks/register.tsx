import type { EngineInterface, Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'

// Glas-Designs für die Claude-App. Umschalten mit /aussehen <name>, die Wahl bleibt gespeichert.

type Blob = { x: number; y: number; r: number; color: string; drift: number }

// Weiche Farbflecken hinter Milchglas: radiale Verläufe (kein Filter), die langsam treiben.
function scene(top: string, bottom: string, blobs: readonly Blob[]): string {
  const defs = blobs
    .map(
      (b, i) =>
        `<radialGradient id="g${i}"><stop offset="0" stop-color="${b.color}" stop-opacity="0.9"/><stop offset="0.55" stop-color="${b.color}" stop-opacity="0.35"/><stop offset="1" stop-color="${b.color}" stop-opacity="0"/></radialGradient>`,
    )
    .join('')
  const shapes = blobs
    .map((b, i) => `<circle class="b b${i}" cx="${b.x}" cy="${b.y}" r="${b.r}" fill="url(#g${i})"/>`)
    .join('')
  const moves = blobs
    .map(
      (b, i) =>
        `.b${i}{animation:d${i} ${b.drift}s ease-in-out infinite alternate}@keyframes d${i}{from{transform:translate(0px,0px)}to{transform:translate(${i % 2 ? -90 : 110}px,${i % 3 ? 70 : -80}px)}}`,
    )
    .join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>${defs}</defs><style>.b{transform-box:fill-box;transform-origin:center}${moves}@media (prefers-reduced-motion: reduce){.b{animation:none}}</style><rect width="1600" height="1000" fill="url(#bg)"/>${shapes}</svg>`
}

type Design = {
  key: string
  name: string
  about: string
  look: ThemeSetArgs
  svg?: string
}

const ROLES = { accent: '#e2553f', danger: '#c62f3a', success: '#2f8a57', warning: '#b7791f', pro: '#8a4fb0' }

// Gläserne Nachrichten: fast deckendes Weiß, feiner heller Rand, weicher Schatten.
type Hex = `#${string}`

function glassStyle(bubble: Hex, card: Hex, ink: Hex, edge: Hex, shade: Hex, userInk: Hex): ThemeStyle {
  return {
    Heading: { fontWeight: 'bold', letterSpacing: -0.3 },
    UserMessage: {
      backgroundColor: bubble,
      color: userInk,
      radius: [20, 20, 6, 20],
      paddingX: 16,
      paddingY: 11,
      shadow: { y: 6, blur: 18, color: shade },
    },
    AssistantMessage: {
      backgroundColor: card,
      color: ink,
      borderColor: edge,
      borderWidth: 1,
      radius: 22,
      padding: 18,
      shadow: { y: 8, blur: 24, color: shade },
    },
    ToolUse: { color: ink, backgroundColor: card, borderColor: edge, radius: 14, paddingX: 10, paddingY: 4 },
  }
}

// 1) Koralle – wie das Vorbild: Pfirsich-Glas mit Korall-Akzent.
const koralle = makeColors({
  label: 'Glas Koralle',
  roles: ROLES,
  light: {
    gray: {
      anchors: {
        'surface-0': '#f6e4dc',
        'surface-1': '#fbefe9',
        'surface-2': '#fff7f3',
        'surface-3': '#fff7f3',
        'text-primary': '#2b1a16',
        'text-secondary': '#5a3d35',
        'text-muted': '#6e5047',
      },
    },
  },
  only: 'light',
})

// 2) Nacht – dieselbe Idee am Abend: Bordeaux-Glas mit glühender Koralle.
const nacht = makeColors({
  label: 'Glas Nacht',
  roles: { ...ROLES, accent: '#ff7a5c' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1d0f10',
        'surface-1': '#271517',
        'surface-2': '#301b1d',
        'surface-3': '#382023',
        'text-primary': '#fbece7',
        'text-secondary': '#e0c6bf',
        'text-muted': '#bfa39b',
      },
    },
  },
  only: 'dark',
})

// 3) Meer – Ölüdeniz: Türkis-Glas über Sand und Lagune.
const meer = makeColors({
  label: 'Glas Meer',
  roles: { ...ROLES, accent: '#0e8a9a' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#dcefee',
        'surface-1': '#e9f6f5',
        'surface-2': '#f5fbfb',
        'surface-3': '#f5fbfb',
        'text-primary': '#0f2a2e',
        'text-secondary': '#2f4c50',
        'text-muted': '#456267',
      },
    },
  },
  only: 'light',
})

// 4) Graphit – rauchgraues Glas mit kühlem Blau-Schimmer, wie das zweite Vorbild.
const graphit = makeColors({
  label: 'Glas Graphit',
  roles: { ...ROLES, accent: '#7fb0ff', success: '#4fd18b' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#2a2b2f',
        'surface-1': '#333439',
        'surface-2': '#3b3c42',
        'surface-3': '#41434a',
        'text-primary': '#f4f5f7',
        'text-secondary': '#d3d5da',
        'text-muted': '#b2b5bd',
      },
    },
  },
  only: 'dark',
})

const PROBLEMS = [...koralle.problems, ...nacht.problems, ...meer.problems, ...graphit.problems]

const DESIGNS: readonly Design[] = [
  {
    key: 'graphit',
    name: 'Graphit',
    about: 'Rauchgraues Glas mit kühlem Blau-Schimmer und weißen Knöpfen (dunkel)',
    svg: scene('#55565b', '#1f2023', [
      { x: 240, y: 260, r: 460, color: '#8a8b90', drift: 48 },
      { x: 1300, y: 160, r: 360, color: '#5d7fb8', drift: 54 },
      { x: 1150, y: 860, r: 480, color: '#6c6d73', drift: 60 },
      { x: 420, y: 900, r: 340, color: '#3d5f99', drift: 50 },
    ]),
    look: {
      colors: graphit.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'graphit', glass: { blur: 32, tint: '#3a3b40', opacity: 0.55 } },
      style: glassStyle('#f4f5f7', '#3a3b41f2', '#f4f5f7', '#ffffff26', '#00000059', '#1d1e21'),
    },
  },
  {
    key: 'koralle',
    name: 'Koralle',
    about: 'Pfirsich-Glas mit Korall-Akzent, wie im Vorbild (hell)',
    svg: scene('#f7d9cc', '#efb3a0', [
      { x: 260, y: 220, r: 420, color: '#ff8a6b', drift: 38 },
      { x: 1250, y: 180, r: 380, color: '#ffc2a8', drift: 46 },
      { x: 1100, y: 820, r: 460, color: '#e2553f', drift: 52 },
      { x: 420, y: 880, r: 360, color: '#f9d3c2', drift: 41 },
    ]),
    look: {
      colors: koralle.theme,
      overrideColorScheme: 'light',
      backdrop: { scene: 'koralle', glass: { blur: 28, tint: '#fff4ef', opacity: 0.55 } },
      style: glassStyle('#e2553f', '#fffaf7f2', '#2b1a16', '#ffffff', '#b2442a33', '#ffffff'),
    },
  },
  {
    key: 'nacht',
    name: 'Nacht',
    about: 'Bordeaux-Glas mit glühender Koralle (dunkel)',
    svg: scene('#2a1214', '#120809', [
      { x: 300, y: 260, r: 420, color: '#8c2b22', drift: 44 },
      { x: 1280, y: 220, r: 360, color: '#c2452f', drift: 50 },
      { x: 1050, y: 840, r: 480, color: '#5a1a24', drift: 56 },
      { x: 380, y: 860, r: 320, color: '#ff7a5c', drift: 47 },
    ]),
    look: {
      colors: nacht.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'nacht', glass: { blur: 30, tint: '#1d0f10', opacity: 0.6 } },
      style: glassStyle('#c2452f', '#2a1719f2', '#fbece7', '#ffffff1f', '#00000066', '#ffffff'),
    },
  },
  {
    key: 'meer',
    name: 'Meer',
    about: 'Türkis-Glas über Lagune und Sand, wie Ölüdeniz (hell)',
    svg: scene('#cfeceb', '#8fd3d6', [
      { x: 280, y: 200, r: 420, color: '#4fc3c9', drift: 40 },
      { x: 1260, y: 240, r: 380, color: '#bfe9e6', drift: 48 },
      { x: 1080, y: 860, r: 460, color: '#0e8a9a', drift: 55 },
      { x: 380, y: 880, r: 360, color: '#f3dcb8', drift: 43 },
    ]),
    look: {
      colors: meer.theme,
      overrideColorScheme: 'light',
      backdrop: { scene: 'meer', glass: { blur: 28, tint: '#f2fbfa', opacity: 0.55 } },
      style: glassStyle('#0e8a9a', '#f8fdfdf2', '#0f2a2e', '#ffffff', '#0e5a6433', '#ffffff'),
    },
  },
]

const STORE_KEY = 'design-2'
const FALLBACK = 'nacht'

function find(key: string): Design | undefined {
  return DESIGNS.find(d => d.key === key)
}

function list(current: string): string {
  return [
    'Verfügbare Designs:',
    ...DESIGNS.map(d => `${d.key === current ? '●' : '○'} /aussehen ${d.key} – ${d.about}`),
    '○ /aussehen aus – zurück zum normalen Claude-Design',
  ].join('\n')
}

// Wendet ein Design an; ohne "style" erneut, falls diese App-Version es nicht kennt.
async function apply($: EngineInterface, d: Design): Promise<string | undefined> {
  try {
    const set = await $.theme.set(d.look)

    return set.isDrawn ? undefined : set.reason
  } catch (error) {
    $.ui.log(String(error))
    const { style: _style, ...plain } = d.look
    const set = await $.theme.set(plain)

    return set.isDrawn ? undefined : set.reason
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = PROBLEMS.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.log(unpainted)
    }
    await $.command.register({
      name: 'aussehen',
      description: 'Glas-Design wählen: nacht, graphit, koralle, meer oder aus',
    })
    const saved = (await $.store.get(STORE_KEY)) as string | undefined

    if (saved !== 'aus') {
      const reason = await apply($, find(saved ?? FALLBACK) ?? (DESIGNS[0] as Design))

      if (reason !== undefined) {
        $.ui.status(reason)
      }
    }

    return next(e)
  })

  on('command.run', { command: 'aussehen' }, async ($, e) => {
    const wish = e.args.trim().toLowerCase()
    const saved = ((await $.store.get(STORE_KEY)) as string | undefined) ?? FALLBACK

    if (wish === '') {
      return { text: list(saved) }
    }
    if (wish === 'aus') {
      await $.theme.clear()
      await $.store.set(STORE_KEY, 'aus')

      return { text: 'Glas-Design ausgeschaltet. Mit /aussehen nacht kommt es zurück.' }
    }
    const d = find(wish)

    if (d === undefined) {
      return { text: `„${wish}“ kenne ich nicht.\n${list(saved)}` }
    }
    const reason = await apply($, d)
    await $.store.set(STORE_KEY, d.key)

    return {
      text:
        reason === undefined
          ? `Design „${d.name}“ ist an: ${d.about}.`
          : `Design „${d.name}“ ist gespeichert, wird hier aber nicht gezeichnet: ${reason}`,
    }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const d = e.props.plugin === 'glas-design' ? find(e.props.scene) : undefined

    if (d?.svg === undefined || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={d.svg} alt={`Weiche Farbflächen hinter Milchglas, Design ${d.name}`} />
  })
}
