import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    caption: z.string(), // one curatorial line — plain language, no marketing adjectives
    cover: z.string().optional(), // R2/media URL or local /public path
    coverVideo: z.string().optional(), // muted-loop thumbnail
    role: z.string().optional(), // e.g. "interaction design, code"
    collaborators: z.array(z.string()).optional(),
    venue: z.string().optional(), // exhibition / client / context
    link: z.string().optional(), // open-full-piece link out
    immersive: z.boolean().default(false), // true = full-bleed detail template
    order: z.number().default(0),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    summary: z.string(),
    location: z.string().optional(), // where the note was written from — e.g. "Toronto"
    cover: z.string().optional(), // small thumbnail — pinned drawing for the note
    draft: z.boolean().default(false), // true = section still being written
  }),
});

// bits — small things that aren't projects. sketches, pottery photos, notes,
// little code toys. the grid is the base unit; some bits span wider/taller.
const bits = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/bits" }),
  schema: z.object({
    title: z.string(),
    blurb: z.string(), // the line that reveals on hover
    // free-form label shown on hover — sketch, craft, pottery, photo, note,
    // toy, whatever. "toy" is special: it renders the mdx body live in-cell.
    kind: z.string().default("note"),
    date: z.date().optional(),
    image: z.string().optional(), // thumbnail — R2/media URL or /public path
    video: z.string().optional(), // muted-loop thumbnail
    link: z.string().optional(), // optional out-link
    // how much room the cell takes in the grid
    span: z.enum(["normal", "wide", "tall", "big"]).default("normal"),
    order: z.number().default(0),
  }),
});

// postcards — the "Drawn in passing" subproject. One card per Italian city:
// a drawing made on arrival, each given away. Bilingual (EN/IT) so the piece
// can be read in either language; coords drive the pin on the Italy map.
const postcards = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/postcards" }),
  schema: z.object({
    city: z.string(), // place name as shown, language-neutral — "Firenze"
    coords: z.tuple([z.number(), z.number()]), // [lat, lng] — drives the map pin
    title_en: z.string(),
    title_it: z.string(),
    material_en: z.string(), // e.g. "ink + watercolour"
    material_it: z.string(), // e.g. "inchiostro + acquerello"
    description_en: z.string(),
    description_it: z.string(),
    image: z.string().optional(), // R2/media URL or /public path
    order: z.number().default(0), // sequence for the left/right stack
  }),
});

export const collections = { projects, writing, bits, postcards };
