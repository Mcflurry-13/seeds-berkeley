# Berkeley atlas sources

- Imagery: [Esri World Imagery](https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer). Service copyright: Esri, Vantor, Earthstar Geographics, and the GIS User Community. Retrieved 2026-12-10.
- Elevation: [Mapzen Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/), Terrarium zoom 14. United States terrain data courtesy of USGS. [Attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
- Geographic extent EPSG:4326: west −122.270, east −122.245, south 37.8625, north 37.8875. Matches the image service returned extent (not the initial request bounds).
- 81×81 sampled elevation grid, sampled range 46.57–407.60 m. Display relief exaggerated; contours every 20 m. Not surveyed plot data. Aerial image capture dates are not verified.
- A–02 / A–03 / A–04 are illustrative plot positions, not approved planting locations. No real pedestrian routing is implemented.
- Assets are retained for this local design review; deployment/licensing scope must be checked before distributing a public service.

## O01 · v0.38
© OpenStreetMap contributors, [ODbL 1.0](https://www.openstreetmap.org/copyright). Extracted building, highway, stream and green-space geometry from https://api.openstreetmap.org/api/0.6/map?bbox=-122.2674,37.8692,-122.2515,37.8810 . The embedded fieldVectors dataset in src/field-states.js is available under ODbL 1.0. Coordinate transform x = ((longitude + 122.27) × 40 − 0.105) × 555, y = ((37.8875 − latitude) × 40 − 0.26) × 702. Wickson anchor from https://www.berkeley.edu/map/wickson-natural-area/ . Grinnell and Goodspeed use approximate locations within the vicinity of OSM features. Sample visits are synthetic.
