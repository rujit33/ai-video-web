import * as ort from "onnxruntime-web";

export const runPrediction = async (inputTensor, setProgress) => {
  const session = await ort.InferenceSession.create("model_combined.onnx");

  const feeds = {
    input: new ort.Tensor("float32", inputTensor, [1, 16, 3, 224, 224]),
  };

  setProgress(60);

  const results = await session.run(feeds);

  setProgress(90);

  const logits = results[Object.keys(results)[0]].data;

  // Softmax
  const exps = logits.map((x) => Math.exp(x));
  const sumExps = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((x) => x / sumExps);

  const predictedIndex = probs[0] > probs[1] ? 0 : 1;

  const labels = ["AI-generated", "Real"];
  return labels[predictedIndex];
};