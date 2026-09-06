# Footer image generation

Generated with the built-in image generation tool using `public/IMG/me1.png`, `me2.png`, and `me3.png` as identity references. Original reference photos remain unchanged.

## Portrait

Asset: `public/ashraful-footer-portrait.png`

Use case: identity-preserve. Create a photorealistic editorial portfolio portrait using the same man in all three reference photographs. Preserve his recognizable face, short textured black hair with faded sides, brown eyes, facial proportions, natural medium-brown skin and neatly trimmed beard/moustache. The first image is the primary facial identity reference, second gives side details, third gives smile. Medium waist-up portrait, subject centered looking toward camera with a relaxed subtle friendly smile, shoulders slightly angled, arms relaxed. Plain dark forest-green open-collar shirt, no logos. Realistic skin texture, premium natural studio photography, soft warm directional light, subtle warm gold rim light. Background must be genuinely transparent alpha, with clean detailed hair edges, no shadow backdrop, no baked checkerboard. Portrait-oriented 1024x1536 canvas, entire head and shoulders comfortably inside frame, hair begins at about 8% from top, torso fills lower frame and reaches bottom. This is a foreground cutout for a forest-green #081b14 / warm cream #f4ead8 / muted gold #c9a227 website, placed ABOVE giant scrolling typography. No text, no watermark, no frames, no additional people. Output a transparent PNG asset.

## Background

Asset: `public/ashraful-footer-background.png`

Create a photorealistic editorial photography background plate for a portfolio footer. Landscape 1536x1024. Empty dark forest-green studio, matte subtly textured plaster wall, almost black green #081b14 at the sides, slightly lighter green #0f2d22 behind the center. Very restrained soft warm gold light from upper right, realistic subtle film grain. Spacious quiet photographic backdrop, uniform enough for warm cream giant typography and a centered waist-up portrait added separately. No people, no silhouettes, no furniture, no objects, no text, no logos, no watermark, no obvious spotlight circle, no decorative graphics. Dark moody premium editorial photographic atmosphere; all edges deep green.

## Transparency validation

The generator returned an opaque RGB portrait with a baked checkerboard, including on a correction attempt. With user approval, local Sharp processing removed the connected neutral backdrop and the opening between arm and torso, then softened and decontaminated the boundary pixels. The final 1024 × 1536 PNG has a verified alpha channel; 657,780 background pixels were removed. The face and clothing interior retain the original generated RGB pixels. The result was visually inspected composited against `#081b14`.

The footer uses a separate full-bleed background below the scrolling name and the transparent portrait above it. The previous radial portrait mask has been removed.
