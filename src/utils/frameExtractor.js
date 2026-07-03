export const extract16Frames = async (videoElement, setProgress) => {
  const canvas = document.createElement("canvas");
  canvas.width = 224;
  canvas.height = 224;
  const ctx = canvas.getContext("2d");

  const totalFrames = 16;
  const frames = [];
  const duration = videoElement.duration;
  const interval = duration / totalFrames;

  for (let i = 0; i < totalFrames; i++) {
    videoElement.currentTime = i * interval;

    await new Promise((resolve) => {
      videoElement.onseeked = () => {
        ctx.drawImage(videoElement, 0, 0, 224, 224);
        const imageData = ctx.getImageData(0, 0, 224, 224).data;

        const floatFrame = new Float32Array(3 * 224 * 224);

        for (let y = 0; y < 224; y++) {
          for (let x = 0; x < 224; x++) {
            const r = imageData[(y * 224 + x) * 4] / 255;
            const g = imageData[(y * 224 + x) * 4 + 1] / 255;
            const b = imageData[(y * 224 + x) * 4 + 2] / 255;

            floatFrame[y * 224 + x] = r;
            floatFrame[224 * 224 + y * 224 + x] = g;
            floatFrame[2 * 224 * 224 + y * 224 + x] = b;
          }
        }

        frames.push(floatFrame);
        setProgress(Math.round(((i + 1) / totalFrames) * 50));
        resolve();
      };
    });
  }

  const input = new Float32Array(1 * 16 * 3 * 224 * 224);
  frames.forEach((f, i) => input.set(f, i * 3 * 224 * 224));

  return input;
};