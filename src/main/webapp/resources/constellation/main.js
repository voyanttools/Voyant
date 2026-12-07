import * as constellation from "./constellation.js"
import * as vec from "./vec_math.js"

Voyant.panel.Constellation.constellation = constellation;
Voyant.panel.Constellation.vec = vec;
Voyant.panel.Constellation.loadHuggingFace = () => import("./huggingface.js")
Voyant.application.dispatchEvent('constellationJSLoaded', Voyant.panel.Constellation);
