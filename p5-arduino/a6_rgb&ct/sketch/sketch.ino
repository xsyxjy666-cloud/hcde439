 // Derived from CapacitiveSense Library Demo Sketch by Paul Badger 2008
#include <CapacitiveSensor.h>

// Set up the Capacitive sensor with send pin 6 and receive pin 2
CapacitiveSensor cs_6_2 = CapacitiveSensor(6, 2);
CapacitiveSensor cs_7_3 = CapacitiveSensor(7, 3);

int pinR = 11;
int pinG = 10;
int pinB = 9;

int isTouchedL = 0;
int isTouchedR = 0;

// Setup function runs once at the beginning
void setup() {
  // Begin Serial communication to print values
  Serial.begin(9600);
  // turn off autocalibrate on channel 1
  cs_6_2.set_CS_AutocaL_Millis(0xFFFFFFFF);
  // turn off autocalibrate on channel 1
  cs_7_3.set_CS_AutocaL_Millis(0xFFFFFFFF);
  pinMode(pinR, OUTPUT);
  pinMode(pinG, OUTPUT);
  pinMode(pinB, OUTPUT);
}

// Loop function runs repeatedly forever
void loop() {
  // Read the smoothed capacitive sensor value
  int sensorValueL = cs_6_2.capacitiveSensor(30);
  int sensorValueR = cs_7_3.capacitiveSensor(30);
  // Detect the moment the finger touches down, if reading is above threshold and it was not touched before
  if (sensorValueL > 1000 && isTouchedL == 0) {
    // Mark as touched
    isTouchedL = 1;
  }else if (sensorValueL < 1000 && isTouchedL == 1){
    isTouchedL = 0;
  }

  if (sensorValueR > 1000 && isTouchedR == 0) {
    // Mark as touched
    isTouchedR = 1;
  }else if (sensorValueR < 1000 && isTouchedR == 1){
    isTouchedR = 0;
  }

  Serial.print(isTouchedL);
  Serial.print(",");
  Serial.println(isTouchedR);

  if (Serial.available() > 0){
    char mousePos = Serial.read();
    if (mousePos == 'L'){
      analogWrite(pinR, 255);
      analogWrite(pinG, 30);
      analogWrite(pinB, 5);
    }else if (mousePos == 'R'){
      analogWrite(pinR, 40);
      analogWrite(pinG, 60);
      analogWrite(pinB, 80);
    }
  }
  delay(50);
}