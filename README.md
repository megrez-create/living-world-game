# Living World

2D side-view autonomous ecosystem simulation. The player is an observer, not a controller.

## Current simulation systems

- Procedurally generated horizontal world chunks and biome-dependent terrain.
- Six biomes, seasonal climate, local weather events (drought, cold fronts, rain, heat waves, floods and volcanic ash).
- Procedural rivers and lakes with groundwater-linked water levels and flow variation.
- Cave chambers with local microclimates, cave-adapted flora and shelter-seeking behavior.
- Local geology, soil fertility, drainage, groundwater, plant succession, nutrient cycling, detritus decomposition and a bounded mycelial network that exchanges nutrients with nearby flora.
- Burrowing/nest construction modifies local soil, drainage and groundwater; habitat changes feed back into local ecological fitness.
- Regional ecosystem ledgers, observed food-web summaries and a persistent extinction archive.
- Individual genetics and inheritance: speed, size, senses, metabolism, climate adaptation, personality, limb count/length, armor, appendages, camouflage, jaw strength, toxin, immunity, aquatic adaptation and burrowing.
- Individual life stages, aging, condition, fitness, natural selection and resource-limited reproduction.
- Seasonal breeding windows, parental care and seasonal migration.
- Individual memory, social bonds, group alarms, coordinated group migration and habitat preference.
- Nests/refuges, shared shelter use, juvenile benefits, mutualistic symbionts, parasites and spore-borne disease pressure.
- Regional population tracking, geographic isolation and lineage divergence.
- Procedural creature silhouettes and trait-driven visual details.
- Field encyclopedia with discovered species, population counts, regional soil/water summaries, food-web links, lineage records and extinction history.
- Persistent local saves, bounded offline catch-up, and chunk sleeping: distant regions are archived and removed from active arrays, then restored when approached.
- Sleeping-region catch-up applies a coarse elapsed-time pass to creature age, hunger, condition, energy, approximate feeding and predation, limited reproduction, inherited gene mutation, environment-linked selection pressure and occasional speciation, plant growth, soil/water drift, mycelium and detritus.
- Regional population summaries include archived individuals, so sleeping populations are not mistaken for extinct species.

## Important implementation limits

- The world is procedurally unbounded in the horizontal direction, but the browser still has finite memory and processing capacity.
- The current flora population is capped at 900, detritus at 1,200 records and the mycelial network at 500 patches. These are performance limits, not unlimited biological populations.
- Chunk sleeping reduces active memory and update work, but archived regions are not a full continuously running ecosystem. Distant creatures do not perform detailed movement, learning, social behavior or full genetic selection while asleep; they receive a simplified population/ecology catch-up when the region is loaded again.
- Dormant reproduction, predation, selection and speciation are probabilistic approximations with per-chunk population caps; they are not equivalent to running the full active simulation. Detailed courtship, mate choice, learning, movement and full reproductive isolation are not simulated while asleep.
- When dormant archives exceed 1,600 records, the system cleans expired or depleted entities from older archives. Archive metadata and platform state are retained, so the number of chunk records itself is not yet strictly capped.
- Region ledgers are observational summaries, not a full coarse-grained population simulator. A true always-on world still requires a continuously running backend.
- Rivers, lakes and caves are simplified ecological/visual systems, not full fluid dynamics or navigable multi-level terrain. The mycelial network is also a simplified local nutrient-exchange model, not a biologically complete fungal network.
- Extinction records are generated from observed species reaching zero living individuals; they do not yet model resurrection or spontaneous reappearance of an extinct lineage.
- Offline progress is simulated when the page is reopened; browser JavaScript does not continue executing while the app is closed. Catch-up is capped at 24 hours.
- True always-on simulation, cross-device shared worlds, server-authoritative persistence, and large-scale background processing require a continuously running backend. This repository's static browser build does not provide that.
- Ecosystem, disease, symbiosis, hydrology and speciation rules are simplified simulation models, not full biological or geological models.
- Creature rendering is procedural canvas art. It is not yet a complete library of unique hand-drawn sprite animations.

## Running

Open the deployed static web page in a modern browser. The simulation uses browser canvas and local storage. No account or paid AI service is required.
