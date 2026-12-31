# Martin Silva-Diaz | Personal Portfolio

My personal portfolio website showcasing my professional experience, technical projects, and interests in software development, data science, and artificial intelligence.

## Features

- **About Me** - My background, education, and interests.
- **Experience** - Professional roles and industry experience.
- **Projects** - Selected technical projects and their implementations.
- **Resume** - Access to my latest resume.
- **Contact** - Links to my professional profiles and email.
- Responsive design with light and dark mode support.

## Tech Stack

- React
- JavaScript
- CSS
- Vite
- Motion
- Lucide React

### TextMotion

AnimatedText imports the pinned Framer URL. Vite resolves it locally to the supplied
[TextMotion source](https://framerusercontent.com/modules/QZy8U2QWEVDAPhbbl3Vi/oyQpMWKHoeJxc8eGpqKt/TextMotion.js)
because the remote module needs Framer editor APIs and bare package imports.
The formatted copy omits editor controls and metadata, sets canvas/static flags
to false, and uses the existing motion/react entry point for Motion. Inline-safe
spans and a data-glyph attribute preserve paragraph markup and the red period.
The preset recipes and animation logic are original. No Framer CDN request or
additional runtime package is required in development or on Vercel.

The wrapper keeps accessible text in flow and temporarily displays the preset
above it. Timing values are seconds. About and Contact share a once-only heading
observer with their own description, which starts 0.14 seconds later.
