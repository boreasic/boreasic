# Boreasic logo

![Boreasic with the eight-point symbol above the wordmark](../assets/boreasic_logo.svg)

The vertical lockup pairs an eight-point cutout with a right-leaning parallelogram and the uppercase BOREASIC wordmark. This vector reconstruction is based on the logo visible on page 1 of the supplied screenshot titled *PFM actualizado*.

## Why 18°

The mark takes its directional cue from Boreas. Ancient usage varied. Aristotle places Boreas at north, while Ptolemy's *Geography* places it at north-northeast. The Ptolemaic direction is the reference for this design. [Francesca Schironi, *The Language of Hellenistic Astronomy*, p. 18, n. 13](https://sites.lsa.umich.edu/schironi/wp-content/uploads/sites/259/2024/10/41_The-Language-of-Hellenistic-Astronomy.pdf#page=10)

On a modern 16-point compass, NNE is centered at **22.5° clockwise from north**. The parallelogram's sides rise **18° clockwise from vertical**, within the NNE sector of 11.25° to 33.75°. The 18° value comes from the source silhouette. Its left and right sides measure about 18.4° and 17.6° from vertical in the screenshot. Giving both sides their rounded mean keeps the characteristic lean and makes the construction repeatable. At the symbol's height, the NNE centerline would require a 122.19-unit horizontal shift. The reference silhouette calls for 95.85 units. [AEMET wind compass](https://www.aemet.es/documentos/es/conocermas/recursos_en_linea/publicaciones_y_estudios/publicaciones/GuiaObsNivoMet/GuiaObsNivoMet_ed2013.pdf#page=11)

The Galician *nordés* blows from the northeast, nominally 45°, toward the southwest. Wind bearings describe where the wind comes from. The logo's upward lean represents the source bearing associated with Boreas in Ptolemy's scheme. [Real Academia Galega, *nordés*](https://academia.gal/dicionario/-/termo/nord%C3%A9s)

![Dimensioned Boreasic symbol and a compass comparing the 18-degree tilt to the 22.5-degree NNE bearing](boreasic_logo_geometry.svg)

## Parallelogram

Use the symbol's tight bounding box as the coordinate system. The origin is at its upper-left corner, x increases to the right, and y increases downward. All dimensions below are SVG units and scale together.

| Property | Value |
| --- | ---: |
| Vertical height | 295 |
| Length of each horizontal edge | 225.75 |
| Top edge shift to the right | 95.85 |
| Total bounding width | 321.60 |
| Side angle from vertical | 18° clockwise |
| Acute angle between a side and a horizontal edge | 72° |

| Corner | x | y |
| --- | ---: | ---: |
| Top left | 95.85 | 0 |
| Top right | 321.60 | 0 |
| Bottom right | 225.75 | 295 |
| Bottom left | 0 | 295 |

To rebuild at any height, use `shift = height × tan(18°)` and `horizontal edge = height × (225.75 / 295)`. The SVG rounds the shift to two decimal places. For example, a 29.5 mm-high symbol shifts 9.585 mm to the right from bottom to top.

## Eight-point cutout

Connect the points below in order with straight segments and close the shape. Subtract it from the parallelogram. The top and bottom points each use two vertices where the rays open through the horizontal edges.

| Vertex | x | y |
| --- | ---: | ---: |
| Top opening, left | 218.25 | 0 |
| Top opening, right | 219.20 | 0 |
| Inner top-right | 188.10 | 121.20 |
| Upper-right tip | 253.80 | 85.00 |
| Inner right, upper | 198.60 | 140.00 |
| Right tip | 258.80 | 151.20 |
| Inner right, lower | 188.40 | 164.30 |
| Lower-right tip | 206.90 | 220.50 |
| Inner bottom-right | 166.40 | 182.30 |
| Bottom opening, right | 113.60 | 295 |
| Bottom opening, left | 111.30 | 295 |
| Inner bottom-left | 140.50 | 181.50 |
| Lower-left tip | 72.00 | 217.70 |
| Inner left, lower | 131.10 | 161.90 |
| Left tip | 63.40 | 150.90 |
| Inner left, upper | 140.80 | 137.50 |
| Upper-left tip | 119.70 | 79.10 |
| Inner top-left | 162.50 | 118.40 |

The ray lengths and positions follow the screenshot. The line through the midpoints of the two openings rises approximately 19.8° clockwise from vertical. The cutout and the canvas are transparent.

## Vertical lockup

| Property | Value |
| --- | ---: |
| Canvas width × height | 466 × 375.5 |
| Symbol origin within the lockup | (74.45, 0) |
| Symbol center x | 235.25 |
| Wordmark cap line y | 320.85 |
| Wordmark baseline y | 373.40 |
| Nominal gap from symbol to cap line | 25.85 |
| Cap height | 52.55 |
| Ink | Black, `#000000` |

The symbol sits 2.25 units right of the canvas center, following the reference alignment. The rounded letters extend slightly past the cap line and baseline. The wordmark is drawn as eight individual outlines with spacing taken from the screenshot. Use those outlines for consistent lettering across renderers.

## Files and placement

- [Vertical lockup SVG](../assets/boreasic_logo.svg) is the scalable master.
- [Vertical lockup PNG](../assets/boreasic_logo.png) is a transparent 1864 × 1502 export at 4× the master dimensions.
- [Symbol-only SVG](../assets/boreasic_logo_mark.svg) is sized to the mark's 321.6 × 295 bounding box.

Scale proportionally and leave clear space around the artwork equal to at least 25.85 units at master scale. Use the black artwork on a light, even background so the cutout stays visible. For a reversed treatment, change the ink to white and preserve the transparency. For screen use, start at 120 px wide for the lockup or 24 px wide for the standalone symbol.
