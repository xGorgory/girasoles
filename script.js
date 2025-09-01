let sunflowers;

function preload() {
  // Carga el archivo JSON desde tu Gist
  sunflowers = loadJSON("https://gist.github.com/xGorgory/e6e1d451259a2fa5a354e29ae10a40e0.js");
}

function setup() {
  // Crea el lienzo para dibujar
  createCanvas(800, 800);
  background(0);
  noStroke();
}

function draw() {
    if (sunflowers) {
        // El JSON ya está cargado, podemos dibujar
        for (let region of Object.values(sunflowers)) {
            // Configura el color de relleno
            fill(region.color[0], region.color[1], region.color[2]);
            beginShape();

            // Dibuja el contorno
            for (let point of region.contour) {
                vertex(point[0], point[1]);
            }

            endShape(CLOSE);
        }
        // Evita que el bucle de dibujo se repita
        noLoop(); 
    }
}