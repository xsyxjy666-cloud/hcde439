const BAUD_RATE = 9600; // This should match the baud rate in your Arduino sketch
let port, connectBtn; // Declare global variables
let leftTouch = 0; // Variable to store the state of the left touch pad 
let rightTouch = 0; // Variable to store the state of the right touch pad
let lastMouseSide = 0; // Variable to track the last side of the mouse (0 for initial value, 1 for left, 2 for right)

// The setup function is called once when the program starts
function setup() {
  setupSerial(); // Run our serial setup function (below)

  // Create a canvas that is the size of our browser window.
  // windowWidth and windowHeight are p5 variables
  createCanvas(windowWidth, windowHeight);

  // p5 text settings. BOLD and CENTER are constants provided by p5.
  // See the "Typography" section in the p5 reference: https://p5js.org/reference/
  textFont("system-ui", 50);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
}

// The draw function is called repeatedly, in a loop
function draw() {
  const portIsOpen = checkPort(); // Check whether the port is open (see checkPort function below)
  if (!portIsOpen) return; // If the port is not open, exit the draw loop

  let str = port.readUntil("\n"); // Read from the port until the newline
  if (str.length > 0) { // If we got a string from the port
    let data = str.trim().split(","); // Trim whitespace and split on commas
    if (data.length == 2) { // If we got two values (left and right touch)
      leftTouch = int(data[0]); // Convert the first value to an integer and store it in leftTouch
      rightTouch = int(data[1]); // Convert the second value to an integer and store it in rightTouch
    }
  }

  clear(); // Clear the canvas
  background(211, 200, 247); // Make the background light purple
  stroke(2, 150, 30); // Set the stroke color to green

  if (leftTouch == 1) { // If the left touch pad is touched
    fill(255, 192, 232); // fill the left half with pink
  }else{ // If the left touch pad is not touched
    fill(211, 200, 247); // fill the left half with light purple
  }
  rect(0, 0, windowWidth / 2, windowHeight); // Draw the left half of the screen

  if (rightTouch == 1) { // If the right touch pad is touched
    fill(84, 172, 255); // fill the right half with light blue
  }else{ // If the right touch pad is not touched
    fill(211, 200, 247); // fill the right half with light purple
  }
  rect(windowWidth / 2, 0, windowWidth / 2, windowHeight); // Draw the right half of the screen
}

// The mouseMoved function is called whenever the mouse moves
function mouseMoved() {
  if (!port.opened()) return; // If the port is not open, exit the function

  if (mouseX < windowWidth / 2 && lastMouseSide !== 1) { // If the mouse is on the left half of the screen and it was not on the left half last time
    port.write(['L']); // Send "L" to the Arduino
    lastMouseSide = 1; // Update the lastMouseSide variable to indicate the mouse is on the left
  } else if (mouseX >= windowWidth / 2 && lastMouseSide !== 2) { // If the mouse is on the right half of the screen and it was not on the right half last time
    port.write(['R']); // Send "R" to the Arduino
    lastMouseSide = 2; // Update the lastMouseSide variable to indicate the mouse is on the right
  }
}

// Three helper functions for managing the serial connection.
function setupSerial() {
  port = createSerial(); // Create a new serial port object

  // Check to see if there are any ports we have used previously
  let usedPorts = usedSerialPorts();
  if (usedPorts.length > 0) {
    // If there are ports we've used, open the first one
    port.open(usedPorts[0], BAUD_RATE);
  }

  // create a connect button
  connectBtn = createButton("Connect to Arduino");
  connectBtn.position(5, 5); // Position the button in the top left of the screen.
  connectBtn.mouseClicked(onConnectButtonClicked); // When the button is clicked, run the onConnectButtonClicked function
}

function checkPort() {
  if (!port.opened()) {
    // If the port is not open, change button text
    connectBtn.html("Connect to Arduino");
    // Set background to gray
    background("gray");
    return false;
  } else {
    // Otherwise we are connected
    connectBtn.html("Disconnect");
    return true;
  }
}

function onConnectButtonClicked() {
  // When the connect button is clicked
  if (!port.opened()) {
    // If the port is not opened, we open it
    port.open(BAUD_RATE);
  } else {
    // Otherwise, we close it!
    port.close();
  }
}
