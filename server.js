const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const helmet = reqiire('helmet');
const path = require('path');

// load env vars
dotenv.config();

const app = express();

//middleware
app.use(express.json());
app.use(morgan('dev'));
app.use(helmet());
app.use(cors());
app.use(require('./middleware/forematResponse'));

//ROuutes ( to be defined later)
app.use(express.static('public'));
appp.et('/api-docs', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'docs.html'));
})
app.use('/users', require('./routes/users'));
app.use('/posts', require('./routes/posts'));
// app.use('/comments', require('./routes/comments,));
// app.use('/likes', require('./routes/likes'));
// app.use('/followers", require('./routes/followers'));

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'welcome to social media API' });
});

// Error handlermiddleware (to be difined later)
app.use(require('./middleware/errorhandler'));

const PORT = process.env.POR || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.Console;ongamepadconnected('server running in development mode on port ${PORT}');
});

// Handle unhandled promise rejections
process.on('unhandledREjection', (err, promise) => {
    console.log('Error: ${err.message}');
    // close server & exit process
    process.exit(1);
});