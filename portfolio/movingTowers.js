let heights = [70, 120, 90];
let removed = [];
let colors = [
  "salmon",
  "skyblue",
  "lightgreen",
  "plum",
  "gold",
  "turquoise",
  "coral",
  "orchid"
];

function setup() {
  createCanvas(600, 400).parent("movingTowerCanvas");
}

function draw() {
  background(202, 232, 249);

  fill(170, 200, 160);
  rect(0, 350, 600, 50)
  
  let total = 0;
  
  // Read each tower's height and draw them
  for (let i = 0; i < heights.length; i++) {
    fill(colors[i]);
    rect(30 + i * 70, 350 - heights[i], 50, heights[i]);
    total = total + heights[i];
  }
  fill(0);
  textSize(18);
  text("Total Height: " + total, 20, 30);

  //Instructions for user
  text("Towers: " + heights.length + "/8", 20, 55);

  textSize(14);
  text("A: Add | D: Delete | R: Restore", 20, 75);
  text("G: Grow last | H: Grow all", 20, 95)
}

function keyPressed() {
  // Add max 8 towers so they don't go off the screen
  if (key === "a" && heights.length < 8) {
    heights.push(60);
  // Clear the list of deleted towers when a new tower is added
    removed = [];
  }
  // Remove the last tower and add it to 'removed' 
  if (key === 'd' && heights.length > 0) {
    let deleted = heights.pop();
    removed.push(deleted);
  }
  //Increase the height of the last tower on the screen
  if (key === "g" && heights.length > 0) {
    let last = heights.length - 1;
    heights[last] = min(heights[last] + 10, 250)
  }

  // Grow all towers
  if (key === "h") {
    for (let i = 0; i < heights.length; i++)
      heights[i] = min(heights[i] + 10, 250);
  }

 // Restore the most recently deleted tower
  if (key === 'r' && removed.length > 0 && heights.length < 8){
    let restored = removed.pop();
    heights.push(restored);
  }
}