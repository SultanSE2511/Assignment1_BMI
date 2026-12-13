Student Name: Sultan Uazhanov 
Group: SE - 2511

## Objective
Build a BMI  calculator web service using Node.js and Express that accepts weight and height via HTTP POST requests, performs server-side validation, calculates BMI, and displays the result along with its category on the web page

## Description of Steps

### Step 1: Project Initialization
Initialized the Node.js project with `npm init -y` and installed `express` (`npm install express`).

![Step 1 Screenshot]

### Step 2: Server and Routing Setup
Set up the Express server in `index.js` on port 3000 with `express.urlencoded({ extended: true })` and static file serving from `decoration`. Implemented `GET /` to serve `views/index.html` and `POST /calculate-bmi` to handle calculations

![Step 2 Screenshot]

### Step 3: Input Validation and BMI Calculation
Added client-side and server-side validation (`Number.isFinite` and `> 0`) for weight and height. Calculated BMI using `weight / (height * height)` and assigned categories: Underweight (`< 18.5`), Normal weight (`18.5` to `24.9`), Overweight (`25` to `29.9`), and Obese (`>= 30`)

![Step 3 Screenshot]

### Step 4: User Interface and Styling
Built the form in `views/index.html` and styled the layout and color-coded result box in `decoration/style.css`.

![Step 4 Screenshot]

## Summary of Work Process
I set up an Express server, handled GET and POST routes, parsed form submissions, added input validation on both sides, and styled the result display by BMI category