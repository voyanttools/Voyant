export * from "./llm.js"
import * as LLM from "./llm.js";

function formatTopics(topicData) {

  if (!Array.isArray(topicData)) {
    // Test if object is a Voyant topics object.
    if (topicData.hasOwnProperty("topics") && topicData.hasOwnProperty("topicDocuments")) {
      topicData = topicData.topics.map(x => {
        return x.words.map(y => y.word)
      })
    } else {
      throw new Error ("Function only accepts a Voyant topic object or an Array of Arrays of tokens.")
    }
  }

  return topicData
    .map((terms, i) => `Topic ${i}: ${terms.join(", ")}`)
    .join("\n")
}


export function analyseTopics(chatbot, topicData, opts) {
  opts = opts ?? {};

  let topicList = formatTopics(topicData)

  let model = new LLM.Provider(chatbot, {
    system: 'You are a Digital Humanities corpus analyst specialising in topic modelling. ' +
            'Each topic below is a set of co-occurring terms. For each topic produce a concise ' +
            'thematic label (2-5 words), a confidence score 0-100, and a one-sentence ' +
            'interpretive note. Return ONLY a valid JSON array (no markdown fences):\n' +
            '[{"topicIndex":0,"label":"...","confidence":85,"note":"..."}, ...]'
  });

  return model.chat(`Label these topics\n\n ${topicList}`, opts)
}
