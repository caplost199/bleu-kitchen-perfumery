import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Bleu Kitchen Perfume, inspired by Bleu de Chanel (30 g)

You need a 0.1 g kitchen scale and a clean 30 ml glass spray bottle.
Weigh the essential oils into the bottle, heaviest first:
cedarwood 0.7 g, sandalwood 0.4 g, incense 0.2 g, then
ginger 0.3 g and grapefruit 0.6 g, then lemon 0.6 g and mint 0.2 g.
That is 3.0 g of oils: bright citrus and mint on top, warm
ginger in the middle, dry woods and incense underneath.
Top up with 27.0 g perfumer's alcohol (30.0 g total), cap,
and shake gently for 30 seconds.
Macerate in a cool, dark cupboard for 2 weeks, shaking once
a day for the first week; store it there, away from sunlight.
Safety: patch-test first - dab one spray on your inner elbow,
wait 24 hours, and do not use it if skin itches or reddens.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
