# Living World

2D side-view autonomous ecosystem simulation. The player is an observer, not a controller.

## Current simulation systems

- Procedurally generated horizontal world chunks and biome-dependent terrain.
- Six biomes, seasonal climate, local weather events (drought, cold fronts, rain, heat waves, floods and volcanic ash).
- Plant succession, nutrient cycling, detritus decomposition and multiple flora forms.
- Individual genetics and inheritance: speed, size, senses, metabolism, climate adaptation, personality, limb count/length, armor, appendages, camouflage, jaw strength, toxin, immunity, aquatic adaptation and burrowing.
- Individual life stages, aging, condition, fitness, natural selection and resource-limited reproduction.
- Seasonal breeding windows and parental care.
- Individual memory, social bonds, group alarms, migration and habitat preference.
- Nests/refuges, juvenile benefits, mutualistic symbionts, parasites and spore-borne disease pressure.
- Regional population tracking, geographic isolation and lineage divergence.
- Procedural creature silhouettes and trait-driven visual details.
- Field encyclopedia with discovered species, population counts, regional distribution, diet, prey and lineage records.
- Persistent local saves and bounded offline catch-up.

## Important implementation limits

- The world is procedurally unbounded in the horizontal direction, but the browser still has finite memory and processing capacity.
- The current flora population is capped at 900 and detritus at 1,200 records.
- Offline progress is simulated when the page is reopened; browser JavaScript does not continue executing while the app is closed. Catch-up is capped at 24 hours.
- True always-on simulation, cross-device shared worlds, server-authoritative persistence, and large-scale background processing require a continuously running backend. This repository's static browser build does not provide that.
- Ecosystem, disease, symbiosis, hydrology and speciation rules are simplified simulation models, not full biological or geological models.
- Creature rendering is procedural canvas art. It is not yet a complete library of unique hand-drawn sprite animations.

## Running

Open the deployed static web page in a modern browser. The simulation uses browser canvas and local storage. No account or paid AI service is required.
