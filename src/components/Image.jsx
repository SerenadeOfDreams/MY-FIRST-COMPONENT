// interface ImageOptions{
//     source: String,
//     alt: String,
//     width: Number
// }

export function Image() {
  const imageOptions = {
    source:
      "https://preview.redd.it/uno-henrique-apenas-v0-ffupm07d8iea1.jpg?auto=webp&s=337d9a48067b0badb004a6a22d5664578741ce63",
    alt: "Uno Henrique",
    width: 300,
    style: { borderRadius: 8 },
  };

  return (
    <img
      src={imageOptions.source}
      alt={imageOptions.alt}
      width={`${imageOptions.width}px`}
      style={imageOptions.style}
    />
  );
}
