function upload() {
  let canvasImage = document.getElementById("imageC");
  let inputImage = document.getElementById("uploadI");

  let image = new SimpleImage(inputImage);
  image.drawTo(canvasImage);
}
