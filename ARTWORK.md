# Ristorante Europa artwork

The illustrations were created with the built-in image generation tool, then exported to WebP. The logo and reference photographs come from [Ristorante Europa](https://www.ristorante-europa.com/). The building illustration uses the restaurant's [terrace photograph](https://static.wixstatic.com/media/63cf32_14238858716a406ca97ea51bc369112b~mv2.jpg) as a visual reference. The final drawing combines two drafts of the terrace, one loose and one more detailed. The revised waiter uses the new building illustration as a style reference and the previous waiter for his pose. He is a fictional character. The menu illustration uses the waiter's pen strokes, ink shadows and ivory highlights. The black-and-white spaghetti plate was drawn with the waiter as a style reference. The illustrations have transparent backgrounds.

| Asset | Use |
| --- | --- |
| [cameriere-ink.webp](public/cameriere-ink.webp) and [cameriere-ink-small.webp](public/cameriere-ink-small.webp) | Waiter in front of the homepage lettering |
| [marktplatz-ink.webp](public/marktplatz-ink.webp) | Transparent pen sketch of the Herbolzheim building and terrace |
| [marktplatz-watercolor.webp](public/marktplatz-watercolor.webp) | Transparent wash beneath the original pen drawing, animated in [Watercolor.jsx](src/Watercolor.jsx) |
| [service-ink.webp](public/service-ink.webp) | Waiter’s hand and covered serving tray on the menu page |
| [spaghetti.webp](public/spaghetti.webp) | Plate above La cucina on phones and above the reviews on larger screens. [Spaghetti.jsx](src/Spaghetti.jsx) animates the strand connecting it to the waiter’s tray. |
| [logo.png](public/logo.png) | Original logo, tinted with CSS |
| [grain.webp](public/grain.webp) | Paper texture |
| [Print.jsx](src/Print.jsx) | Family seal and typographic ornaments |

## House favourites

The built-in image generation tool used the restaurant’s [three original photos](artwork/food/) as subject and plating references. The new images illustrate the dishes. They are not photographs taken at the restaurant. The pizza includes Parma ham as listed for item 88.

| Dish | Reference | Full size | Small |
| --- | --- | --- | --- |
| Bruschetta | [Original](artwork/food/bruschetta.webp) | [AVIF](public/kitchen/bruschetta.avif) · [WebP](public/kitchen/bruschetta.webp) | [AVIF](public/kitchen/bruschetta-small.avif) · [WebP](public/kitchen/bruschetta-small.webp) |
| Pizza Rucola | [Original](artwork/food/pizza.webp) | [AVIF](public/kitchen/pizza.avif) · [WebP](public/kitchen/pizza.webp) | [AVIF](public/kitchen/pizza-small.avif) · [WebP](public/kitchen/pizza-small.webp) |
| Tartufo | [Original](artwork/food/tartufo.webp) | [AVIF](public/kitchen/tartufo.avif) · [WebP](public/kitchen/tartufo.webp) | [AVIF](public/kitchen/tartufo-small.avif) · [WebP](public/kitchen/tartufo-small.webp) |

The full images are 1122 × 1402 pixels. The smaller files are 776 × 970. The gallery chooses a size based on the layout and display density, with WebP available for browsers without AVIF support.

### Generation prompts

Each image used the shared direction followed by the prompt for that dish.

```text
Generate a new high resolution, photorealistic editorial food photograph for an Italian family restaurant's printed menu photo collection. Image 1 is the restaurant's real reference for this particular dish, ingredients, portion, crockery and plating. Re-shoot this dish in beautiful light, keeping its identity. Vertical 4:5 portrait, maximum quality, one photograph edge to edge. Compose for both a portrait print and a centered square crop with the food in the middle. No frame, lettering, logos, collage, people or hands.
Visual direction for the set: An intimate Italian trattoria at a sunlit lunch table. Soft, directional natural window light from high upper left with gentle warm highlights, open luminous shadows angled to the lower right, off-white linen tablecloth with a subtle woven damask pattern and one or two natural creases. Real tactile texture in focus, quiet surroundings. Rich natural colour, clear deep reds and lively greens where present, neutral whites, hint of warm analog 35mm film character, finely resolved. A thoughtful food magazine photograph with a sense of life, never a commercial CGI render. Use a normal short telephoto lens, enough depth of field for the main ingredients to stay sharply defined. Imperfect hand-made details, real optical falloff, no extreme blur, no harsh flash, no orange cast, no plastic or waxy surfaces, no HDR, no artificial-looking sparkle.
```

#### Bruschetta

```text
The dish is the restaurant's bruschetta. From a 50-degree elevated three-quarter angle, give us a beautiful close view of the whole group of five small oval slices of rustic golden toasted Italian bread, each with a generous mound of irregular hand-diced juicy ripe red tomatoes tossed with garlic and a touch of olive oil. Little fine flecks of white cheese and a fresh green basil leaf atop each toast as in the photo. A few small whole red cherry tomatoes and a very light bed of rocket peeking out in the spaces. Preserve the large round white porcelain plate and its sparse short decorative dark balsamic brush dashes around the rim. Let the toast shapes overlap a little, angled naturally, one in front in exquisitely crisp focus showing the lightly charred crust and airy crumb. The five toasts should all read clearly in a loosely composed group, naturally different in size. Food takes up most of the frame with the outer plate rim gently cropped at the left and right and some linen visible above and below. Keep the camera close. No additional garnishes, cutlery or side dishes.
```

#### Bruschetta exposure adjustment

The built-in image generation tool used the first bruschetta image for a second pass with softer highlights.

```text
Edit the supplied bruschetta photograph. This is a subtle photographic exposure correction ONLY. The original looks a little too bright. Return exactly this photograph with the exposure gently lowered by about one third of a stop, and soften the high highlights on the white porcelain, white crumbs, glossy tomato pieces and light linen. Aim for roughly 10% lower perceived brightness. Keep sunlight direction, the soft shadow pattern, open shadow detail, neutral white balance, appetizing natural tomato reds, fresh basil greens, and the warm Italian lunch atmosphere. Keep the food crisply detailed, no over-sharpening, no tint, no vignette or moody dark look. Preserve the image composition precisely with no restyling. Same five topped toasts and basil leaves in their existing positions, same tomatoes, garnish, balsamic marks, plate, linen, angle, framing and depth of field. Do not introduce or remove anything. Keep the original 4:5 portrait crop, full bleed, no text, no graphics.
```

#### Pizza Rucola

```text
The dish is the restaurant's Pizza Rucola, one whole, unsliced, hand-shaped thin stone-baked pizza. Change to a near-overhead three-quarter view, camera elevated about 62 degrees. Focus on the whole pizza. Frame it large and centered, the circular pizza spans about 94 percent of the width, with the slim round white ceramic plate extending to the side edges, a little soft diagonal shadow on the linen at the very top. The modest narrow raised golden-brown crust is rustic, lightly flour-dusted and slightly blistered as in the reference, with just a few toasted freckles. Let patches of red tomato sauce and melted mozzarella show through, a few thin folds of rosy translucent Parma ham partly tucked under a naturally scattered loose layer of fresh, distinct, narrow lobed rocket leaves, a few juicy halved red cherry tomatoes and wafer-thin broken shavings of pale Parmigiano. Keep the reference's balance of dark green, red and pale ivory toppings, each ingredient clearly legible, arranged casually without patterns. No enormous puffy crust, no blackened char, no pepperoni, no basil, no extra props, no black empty space. Crisp microdetail on the leaves, Parmesan and crust.
```

#### Tartufo

```text
The dish is Tartufo, a single, round traditional Italian chocolate ice cream truffle on the same warm ochre-speckled stoneware dessert plate with a darker thin brown rim. Remove the large foreground cocktail glass entirely, leaving a beautifully unobstructed view. Intimate close-up at about 43 degrees above the table. The whole cocoa-dusted dome is the large centered focal point, nearly half of the frame width, deep chocolate with very finely textured matte cocoa and a few thin glossy dark chocolate sauce lines on top. Keep the restaurant's real plating, a small amount of freshly piped white whipped cream behind to the left with a few hand-drizzled narrow ribbons of chocolate sauce, two small fresh orange half slices with peel along the front of the plate, and a single real silver dessert spoon resting diagonally at the near left, handle extending out of frame. The plate fills the width and is cropped slightly on either side. Make the textures of fine cocoa powder, a slight softening of ice cream at the base, glossy sauce and fresh translucent orange pulp beautifully clear and realistic. This should be an intact Italian gelato dessert, no scooped-out interior, no cake, berries, mint, added garnishes, other food or drinks.
```

## Waiter prompt

```text
Use case: style-transfer. The first image is the exact waiter character and pose to redraw. The second image of a sketched restaurant is ONLY a drawing style reference. Deliver a drawing of the WAITER ONLY, without the restaurant. Redraw the existing waiter in the same artist's pen and ink language as the second image. An elegant 1950s European restaurant advertisement, lively hand-drawn strokes from a dip pen, confidently varied line weight, a few broken exploratory strokes, expressive economical hatch marks, crisp warm black ink. Simplify the dense engraved shading of the original waiter into a human, spontaneous pen sketch with moderate detail. His dark tailcoat and trousers are still unmistakably black, rendered with bold flowing swaths of ink, broken hatching and open highlights, with the original silhouette and folds retained. Keep the face mostly light, and draw the witty proud smile and moustache with deft pen gestures. No gray gradients, airbrush, photorealism, stippling, dense banknote engraving or vector perfection.
Preserve image 1's full body pose and proportions. A lean waiter in left-facing profile with slicked back hair, chin up, curled moustache, black bow tie, white shirt, tuxedo tails streaming to the right, left shoe landing heel first at far left, rear leg gracefully stretched to the far right. His raised hand balances a tray to the left, one plate of spaghetti, a wine bottle and one glass, a white linen towel hangs from his forearm; his other hand is gracefully tucked behind his back. Two or three very light pen marks underfoot. Draw the same character, no new scene. No text, no other elements. One square composition. Fit every part of the silhouette in the frame, almost filling it with a narrow 2 percent margin on each edge. Genuine transparent background outside the silhouette and in all gaps. IMPORTANT keep a solid opaque warm ivory white base WITHIN the figure where appropriate (face, shirt, napkin, tray, plate, bottle and glass) so that red lettering behind the cutout won't show through. No halo, no white rectangle, no scenery, no restaurant, no type.
```

## Family story prompt

```text
Blend only the hand drawing styles of these two references to create one black ink drawing of the SAME restaurant, Ristorante Europa. Image 1 is the current website drawing to EDIT. Image 2 has too much shading and is too precise, it is a reference only for the sorts of details to add to Image 1. Keep the exact composition of Image 1, its freshness and loose pen line, the distinctive angle and repeated handwriting of the awning "Ristorante Europa". Aim halfway between the two images: a deftly observed expressive hand illustrated vintage travel journal drawing with moderate detail. Lively fluid pen contours, strong black accents, loose fluttering hatch strokes, clusters of small leaves interspersed with gaps, a few roof tiles drawn here and there, window reflections, suggestions of curtains, shadow strokes under the terrace chairs, soft broken strokes for cobbles at the bottom of the steps. Make the café seating feel inviting and the details on the storefront a little clearer. Leave large areas untouched, especially walls. The goal is personal, warm and artistic. No photorealism, gradients, gray fill, or dense engraving. No people, lettering other than the restaurant name, no border. Preserve the small left potted tree, large tree on right, curved steps, dormer windows and scale. Landscape 3:2. The only marks are fine black ink strokes. Transparent background everywhere including inside the building, no white fills, no paper or opaque backing.
```

## Watercolor prompt

The built-in image generator used the original sketch on the site's ivory background as its composition reference and the [mobile footer](preview/footer-mobile.jpg) as its palette reference. Both drawing layers measure 1536 × 1024 pixels.

```text
Use case: style-transfer. A hand-painted transparent TWO-INK WATERCOLOR LAYER for a vintage Italian restaurant website. Image 1 is the base line drawing that the watercolor will go UNDER, and fixes composition and positioning exactly. Image 2 is only a color swatch reference: use precisely the deep muted wine-red and the dark forest green from the two fields in that second image. Ignore its contents. No lettering, no logos.
An elegant, spare, expressive travel journal watercolor sketch made by hand in a hurry on an afternoon in Italy. Use only two actual pigments and water, a warm dried Chianti red (#802622) and a deep, slightly cool cypress green (#1C4336). Allow the pigments to range through soft, transparent brick red and dusty sage where diluted. Tasteful, quietly evocative, like an old illustrated Italian menu. Leave lots of bare areas. Make the crimson scalloped awning the visual focus with a single fluid wine-red brushstroke, streaks of lighter wash across its middle where the text will be. Paint portions of the tiled roof with a few irregular dabs of the same red diluted to pale, earthy terracotta, with dark pigment collected at a few edges. Terra cotta pots. Express the upper right canopy with loosely connected wet pools of deep pine and diluted silvery sage, bleeding into each other, a few deep dabs, plenty of gaps. Same for the smaller tree left. Leave the walls, most window panes and most furniture unpainted. Give a few windows a hint of very pale watery grey-green reflections. Suggest dappled terrace shadows under the chairs and on the curved steps with a few broken, very pale grey-green and warm grey brushmarks. Sunlight and negative space are essential.
Keep it imperfect. Delightfully uneven edges of real water and pigment, wet blooms, dry brush skips, a few tiny scattered drops near the leaves, the strokes can occasionally slip over the lines. Avoid filling every shape or carefully tracing anything. No bright colors, no pink, cyan, yellow, blue, orange, or neon. No digital gradients or luminous glows.
Keep the exact scale, position and perspective of reference 1's rooftop, facade, awning, outdoor seating, two trees, pots and steps. Landscape 3:2, identical margins. This is a watercolor underpainting only, NO ink outlines or words: the existing black ink lines and lettering will be placed back on top in the website. Keep a real transparent background in all unpainted areas, including most of the building wall. Absolutely no sky, scenery, paper backdrop or frame.
```

## Terrace color refinement

The built-in image generator used the first watercolor layer and a preview of the ink and color together to locate the café furniture. The revised wash uses the original dimensions and animation.

```text
Use case: precise-object-edit. Image 1 is the transparent watercolor paint layer to EDIT. Image 2 shows how that layer looks after our website superimposes the original black ink drawing; it is a geometry reference ONLY for locating the chairs, tabletops and walls. Deliver a revision of Image 1, paint only, absolutely no black outlines, no handwriting or letters. This must still register underneath the separate pen drawing pixel for pixel.
Keep the SAME illustration and give only the chairs, tables and restaurant walls a little more watercolor. On the terrace, use loose, clearly visible transparent brush dabs of muted cypress green and sage on the backs and seats of the café chairs, with occasional deeper pigment pooled at one edge, leaving little dry highlights and skips. Give the thin oval tabletops small warm chestnut and terracotta strokes of diluted wine red, with little muted green-grey dabs along the bases. Add a delicate sun-warmed wash to the currently bare upper and ground floor stucco walls: pale, watered-down warm clay and honeyed parchment tones made by diluting the roof color, particularly immediately below the eaves, near window frames, and in patches below the awning. Light broken washes, feathered edges and irregular little gaps where the ivory paper will show through. Clearly visible but SUBTLE. Leave generous bare areas of the building. The awning and treetops are still the strongest colors. Keep the original handmade, slightly messy travel sketchbook feeling, wet watercolor blooms, two-pigment wine red and forest green palette.
Preserve image 1's roof, trees, awning, pots and steps, same intensity and shapes. No extra elements. Preserve the existing viewpoint, placement, proportions, landscape 3:2 frame, registration and outer margins exactly. The painting itself without any line art, NO TEXT. True transparent background, alpha transparency between brush marks, no backdrop, paper, glowing haze or frame.
```

## Gray chairs and lighter walls

The built-in image generator refined the chair color first, then lightened the stucco. The final [watercolor layer](public/marktplatz-watercolor.webp) sits beneath the unchanged pen drawing.

```text
Use case: precise-object-edit. Small isolated color correction to this existing transparent watercolor. Recolor ONLY the outdoor café chairs, every chair from the far left to the far right, including both big central chairs and the little chairs behind the tables. Change their green pigment to entirely neutral GRAPHITE GRAY watercolor. Make the woven chair backs and seats a loose middle gray with light silver-gray highlights, darker charcoal gray along the edges and legs. Zero tint in any of the chair pigment: absolutely no green, olive, blue, brown or beige on the chairs. Keep their existing handmade watercolor grain, airy highlights, delicate shadows and individual brush marks.
Do not change any other element. Preserve warm terracotta tabletops and pots, green trees, light warm clay walls, wine-red awning, red tile roof, stairs, window reflections and the same imperfect watercolor texture. No extra contours, no lettering, no new objects. This is the pigment layer for an existing black line drawing. Keep everything in EXACTLY the same positions, scale and canvas dimensions, 1536 by 1024, 3:2 landscape. Preserve original alpha transparency including the spaces around and inside the painting. No background, no paper rectangle, no glow.
```

```text
Use case: precise-object-edit. Apply a single delicate watercolor correction to this artwork. Lighten ONLY the exterior stucco walls of the building, including both the upper story surrounding the windows and the small ground floor wall areas below the red awning between the doorways. Dilute the existing peach pigment there by about 45 percent so it becomes a very light creamy ivory watercolor with a hint of warm sand. Less orange. A few feathered, translucent pale beige shadows remaining beneath the eaves, at the corners and beside window frames. Preserve ample transparency, irregular highlights, natural watercolor edges and a little warmth. Please retain a subtle visible paint wash on the walls.
Lock everything else completely. Keep the same loose hand-painted style, neutral gray chairs, terracotta tabletops, red tile roof, forest green trees, pots, window reflections, stone terrace, and wine red scalloped awning. No text, no black outlines or added pen work. Zero change to placement or scale. This is a precisely positioned paint layer for an existing ink drawing. Matching 1536 x 1024 landscape 3:2 composition, retain all transparency with real alpha around and within the painting. No paper background or backdrop.
```

## Menu prompt

The built-in image generator used the previous menu illustration as the composition reference and the homepage waiter as the style reference. The WebP export preserves the generated alpha channel.

```text
Use case: style-transfer. Image 1 is the EDIT TARGET, a waiter's hand holding a covered dish. Image 2, the full-length waiter, is ONLY the drawing style reference. Redraw ONLY the forearm, hand and cloche from image 1, as if drawn by the very same artist who drew the waiter in image 2, for the same vintage Italian restaurant menu.
Preserve image 1's wide horizontal 2.5:1 composition and scale. From the RIGHT edge of the image a black dinner jacket sleeve extends leftwards, a neatly folded linen service napkin draped over the forearm near the right end, a white shirt cuff with a small dark cufflink at the center, one slender anatomically natural bare hand palm up with graceful fingers underneath and balancing the tray. On the left half a complete, level oval silver platter with a graceful slightly ornate rim and domed silver cloche with small finial. Full silhouette including the very left tip of the tray, top knob and bottom of napkin must be inside frame. The cut-off black sleeve MUST run all the way through the right border of the image, with no gap. Keep the silhouette broad and nearly filling the canvas. No other part of the body.
Copy image 2's 1950s European advertising illustration style closely. A lively hand-drawn dip pen, warm black ink on warm ivory, variable fluid outlines, clean expressive brush marks, a few economical loose angled hatches, moderate detail. Make the hand and linen feel like the waiter’s, light and simply sketched. A confident black brush-filled sleeve broken by energetic open ivory streaks. Draw the bright silver dome using large areas of untouched ivory and a few sweeping dark curved reflection strokes, simplifying the detail of the rim. No dense engraving, photorealism, fine stippling, grey gradients, color, or digital vector look.
Genuine transparent background outside the drawing and in all open gaps. Preserve opaque light warm ivory fills INSIDE the hand, cuff, metal and towel. No paper background, white box, drop shadow, halo, text, lettering, face, food, other props, or graphic decorations. One isolated wide illustration only.
```

## Spaghetti plate

The first pass established the silhouette using the waiter as a reference. The final pass used both the first pass and the original waiter to produce the monochrome plate. Only the final transparent WebP is used on the site. The strand uses the warm ink and ivory sampled from the waiter’s pasta. The `waiter-ink` SVG filter in [Spaghetti.jsx](src/Spaghetti.jsx) applies the same palette to the plate while preserving its transparency.

### Composition

```text
Make one standalone cutout of the plate of spaghetti from the waiter's tray in image 1, redrawn much larger for use as its own separate illustration. Use the exact same beautiful, confident, mid-century Italian trattoria pen-and-ink illustration style with bold warm nearly black contours, thin scratchy crosshatching, imperfect tapering brush strokes and opaque antique ivory paper highlights. Show only one wide shallow ivory porcelain pasta plate seen from the front and slightly above, the elliptical plate containing a generous, playfully tangled mound of spaghetti al pomodoro, finished with two little fresh basil leaves off-center and a sprinkle of grated cheese. Leave the center top of the mound open for one more noodle to land. Warm restrained vintage spot color, soft golden wheat yellow on the noodles, a few painterly patches of muted brick red tomato sauce and deep leafy green basil. Keep lots of cream white on plate and pasta. This is a simple elegant iconic drawing with some delicious detail, the dish must read very clearly at small size. Entire silhouette including rim visible, horizontally centered, quite wide composition about twice as wide as it is tall, tight crop with clear space at all edges. Nothing else. NO waiter, person, hand, metal tray, bottle, glass, utensils, loose noodles outside dish, floating elements, steam, lettering, backdrop, ground, cast shadow or border. True transparent background right up to the contours, but the porcelain and food themselves must be opaque.
```

### Final ink drawing

```text
Image 1 is the exact plate to redraw, image 2 is only the pen-and-ink style reference. Turn the plate of spaghetti in image 1 into a purely BLACK AND WHITE pen-and-ink drawing matching the original spaghetti dish on the tray of the waiter in image 2. Keep the same plate, the same silhouette, same wide angle, rim, same noodle shapes and the pair of leaves at the left, the same proportions and tight wide 2:1 framing. The colors of the entire image must be black ink and untouched ivory-white paper, no color. NO yellow, NO red, NO green, NO brown, no gray-wash shading. Use clean flowing black contours and lively economical ink hatching on white, like a beautifully hand-inked 1950s Italian trattoria advertisement. The spaghetti noodles should mostly be left WHITE with simple black outlines, a few spots of black ink for sauce and fine hatching for leaves and shadow. Leave a lot of bright white paper inside the drawing for contrast with the selective expressive dark ink strokes. The vintage black-and-white illustration must read as clearly as image 2 at small size. ONLY one whole plate of spaghetti, no other objects, characters or text. True transparent background around the outside contour of the dish and leaves, all the light areas INSIDE the illustration must be fully opaque white. No ground shadow or background.
```
