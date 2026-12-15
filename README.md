# Living World

A lightweight, text-first ecosystem and individual-life simulation. No creature sprites, canvas animation, or direct movement controls are used. The world is presented through population data, species records, individual histories, and consequential choices.

## Current prototype

- Seven fictional species with different ecological roles, diets, lifespans, and environmental preferences.
- Day-based world progression with seasonal temperature and moisture changes.
- Aggregate population changes influenced by food availability and environmental stress.
- Basic plant/organic-resource indicators and population summaries.
- Individual records with age, health, hunger, energy, personality, inherited trait values, and life events.
- Text-only life experience: select an individual and choose actions such as foraging, hunting (for predator species), hiding/resting, searching for habitat, or approaching others.
- Choice outcomes depend on current resources and individual traits; choices do not directly move or animate a creature.
- World chronicle and local browser persistence.
- Small offline catch-up when reopening the page.

## Important implementation limits

- This is an early playable prototype, not yet the full ecosystem design previously envisioned.
- The species population model is aggregate and simplified. It does not simulate every animal's detailed movement, interactions, learning, reproduction, or genetics.
- Individual records are a limited set of tracked example lives. They are not yet a complete census of every organism represented by aggregate populations.
- Trait values and personality are currently generated for tracked individuals; inheritance between parents and offspring is not yet implemented.
- The life-choice system is text-based and uses simplified probabilistic outcomes. It is not a detailed biological model.
- The world advances while the page is open and performs a capped, simplified catch-up when reopened. A static GitHub Pages site cannot run a true always-on server simulation while the browser is closed.
- Saves are stored in the current browser's local storage and are not synchronized across devices. Clearing browser data can erase them.
- This prototype uses a new save key and does not import or overwrite the older canvas game's saved world.

## Running

Open the deployed GitHub Pages site in a modern browser. No account or paid AI service is required.
