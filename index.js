const express = require('express');
const app = express();
require('dotenv').config()
app.use(express.json())
const validator = require('validator')

const port = process.env.PORT

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.post('/register', (req, res) => {
    const { name, email, age, password } = req.body
    //condition for the name
    if (!name || !name.trim() || name.length < 3) {
        res.status(400).send('input a valide name with at least 3 character')
    }

    //condition for the email
    if (!email || !email.trim()) {
        res.status(400).send('the email is required !')
    } else if (!validator.isEmail(email)) {
        res.status(400).send(`you should input a valid email that contain '@' and '.'`)
    }

    //condition for the age
    if (age < 18) {
        res.status(400).send('your age must be above 18 !')
    }

    //condition for the age
    if (!password || !password.trim() || password.length < 8) {
        res.status(400).send('you must input a valid password with at least 8 character')
    }

    res.status(201).send('the operation was successfully done')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});