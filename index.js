const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use('/decoration', express.static(path.join(__dirname, 'decoration')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        const errorMsg = encodeURIComponent('Invalid input: Weight and height must be positive numbers.');
        return res.redirect(`/?error=${errorMsg}`);
    }

    const bmi = weight / (height * height);
    const roundedBmi = bmi.toFixed(2);

    let category = '';
    let colorClass = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        colorClass = 'underweight';
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = 'Normal weight';
        colorClass = 'normal';
    } else if (bmi >= 25 && bmi <= 29.9) {
        category = 'Overweight';
        colorClass = 'overweight';
    } else {
        category = 'Obese';
        colorClass = 'obese';
    }

    res.redirect(`/?bmi=${roundedBmi}&category=${encodeURIComponent(category)}&color=${colorClass}`);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});