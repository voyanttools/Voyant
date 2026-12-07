import * as constellation from "./constellation.js"
import * as vec from "./vec_math.js"
import * as hg from "./huggingface.js"

Voyant.panel.Constellation.constellation = constellation;
Voyant.panel.Constellation.vec = vec;
Voyant.panel.Constellation.hg = hg;
Voyant.application.dispatchEvent('constellationJSLoaded', Voyant.panel.Constellation);
