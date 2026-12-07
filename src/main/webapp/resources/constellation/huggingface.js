import { pipeline } from "../transformers/transformers-4-3-2.js";

let embed_config = undefined;

export async function load_embed_model(config) {
  if (embed_config && embed_config.model && embed_config.name === config.name) {
    return true
  }

  const model = await pipeline(config.type, config.name, config.args);
  embed_config = {...config, model}
}


export async function process_embed_data(data) {
  if (embed_config === undefined) {
    return false;
  }

  const embeddings = await embed_config.model(data, embed_config.runtime_args);

  let output = []
  data.forEach((text, index) => {
    output.push(Array.from(embeddings[index].data))
  })

  return output
}


export async function populate_embed_data(words, max_dims) {
  let labels = [],
      data = [];

  for (let [key, value] of Object.entries(words)) {
    labels.push(key);
    data.push(value);
  }

  const embeddings = await process_embed_data(data);
  let nodes = [];

  labels.forEach((label, index) => {

    let v = embeddings[index]
    if (max_dims !== undefined) {
      v = embeddings[index].slice(0, max_dims)
    }

    nodes.push({
      id: label,
      label: label,
      vector: v,
    })
  });

  return nodes;
}