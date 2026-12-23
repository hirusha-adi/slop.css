# Playground artwork

The built-in image generation tool produced both transparent PNGs. I exported the images as WebP at quality 92, using 460 × 460 pixels for [the robot](robot.webp) and 340 × 340 pixels for [the sparkle](sparkle.webp). The site and README banners use these assets.

To rebuild the light and dark README banners, install the development dependencies with `npm ci` and run `node scripts/readme-banner.mjs` from the project root. Set `CHROME` to your Chromium executable or use the browser installed by Playwright.

## Prompt for `demo/robot.webp`

Use case: stylized-concept. Asset type: small 3D icon sticker for a playful website. A single floating adorable AI chatbot ROBOT HEAD, no neck, no body. It is a plump marshmallow shaped ivory white plastic robot head with a large glossy almost-black deep navy rounded face display. Its friendly expression is an extremely simple cute smile made of two upright long oval luminous light lavender eyes and a tiny lavender U-shaped smiling mouth, with little pink pixel cheeks. Two small circular violet headphone ears with vivid periwinkle trim. A short antenna with a single small purple glossy ball on its tip. A slightly three-quarter view, looking toward the LEFT of the picture, with the head floating playfully at a slight angle. Big, cute, tactile, highly polished 3D toy render, soft lilac and pink studio reflections, clean glossy materials, bright highlights and ambient occlusion. Transparent background, isolated cutout, tightly framed square, entire silhouette visible. No other items, no ground, no text, no backdrop, no sparkles, no symbols, no outlines.

## Prompt for `demo/sparkle.webp`

Use case: stylized-concept. Asset type: 3D cutout decoration for a playful AI website. A single big, inflated puffy FOUR pointed sparkle star, in luscious shiny slightly iridescent periwinkle purple, electric violet with pastel blue and pink glints. Emoji-like 3D render shaped like the AI magic sparkle symbol, four very clearly defined tapered but rounded points and deep swooping inward curves between, like a plump four point diamond glint. Tilted 12 degrees clockwise from a plus sign orientation, slightly turned in space. High quality tactile 3D glossy balloon-like resin material, bright speculars, softbox studio lighting from the top left. Object fills the square frame with a small safe margin, fully visible. Isolated on transparent background. Only one sparkle. No other objects, no outlines, no ground, no text, no eyes, no face, no symbols, no seams.
