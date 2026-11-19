const BAUD_RATE = 9600; // This should match the baud rate in your Arduino sketch
const MIN_DIAMETER = 10;
const MAX_DIAMETER = 40;

let port, connectBtn; // Declare global variables
let ballX;
let ballY;
// 新增：移动速度（数字越大，球滑得越快）
let speed = 6;

function setup() {
  setupSerial(); // Run our serial setup function (below)

  // Create a canvas that is the size of our browser window.
  // windowWidth and windowHeight are p5 variables
  createCanvas(windowWidth, windowHeight);

  ballX = windowWidth / 2;
  ballY = windowHeight / 2;
}

function draw() {
  const portIsOpen = checkPort(); // Check whether the port is open (see checkPort function below)
  if (!portIsOpen) return; // If the port is not open, exit the draw loop

  let str = port.readUntil("\n"); // Read from the port until the newline
  if (str.length == 0) return; // If we didn't read anything, return.

  let arr = str.trim().split(","); // Trim whitespace and split on commas

  // Convert each element to a number and map it to the desired range
  let x = map(Number(arr[0]), 512, 1023, 0, windowWidth);
  let y = map(Number(arr[1]), 512, 1023, 0, windowHeight);
  let diameter = map(Number(arr[2]), 512, 1023, MIN_DIAMETER, MAX_DIAMETER);

  // 处理左右移动
  if (x < 400) {
    ballX -= speed; // 摇杆向左，球往左滑
  } else if (x > 600) {
    ballX += speed; // 摇杆向右，球往右滑
  }

  // 处理上下移动
  if (y < 400) {
    ballY -= speed; // 摇杆向上，球往上滑
  } else if (y > 600) {
    ballY += speed; // 摇杆向下，球往下滑
  }

  // 边界限制：防止球滑出屏幕外
  ballX = constrain(ballX, 0, windowWidth);
  ballY = constrain(ballY, 0, windowHeight);

  // 用电位器控制球的大小
  // let diameter = map(potVal, 0, 1023, MIN_DIAMETER, MAX_DIAMETER);

  background("teal"); // Set background to teal

  // Draw a circle using our readings
  circle(ballX, ballY, diameter);
}

// Three helper functions for managing the serial connection.

function setupSerial() {
  port = createSerial();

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
