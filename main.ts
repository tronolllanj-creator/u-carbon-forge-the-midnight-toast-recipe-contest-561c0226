// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226: writes one midnight toast recipe to entry.txt
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

let outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const filePath = join(outputDir, 'entry.txt');
const recipe = "Toast 1 slice of sourdough until rigid and bronze, then smear 1 tbsp rich butter across the hot crumb. Drizzle 1 tbsp soy sauce mixed with 1 tsp sugar over the butter, letting the heat bubble it into a glossy, umami-rich glaze. Twist: three drops of toasted sesame oil splashed on top bring nutty depth. It is a sticky, sweet-salty marvel that satisfies every midnight craving.";

writeFileSync(filePath, recipe, 'utf8');
