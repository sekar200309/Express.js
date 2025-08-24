const express = require('express');
const app = express();
const path = require('path');
const {logger} = require('./middleware/logEvents');
const errorHandler = require('./middleware/errorHandler');
const corsOptions = require('./config/corsOption')
const cors = require('cors');
const PORT = process.env.PORT || 3500;

// custome middleware for cors
// const allowedOrigins = ['https://www.google.com/','add your website to prevent the cors error'];

app.use(cors(corsOptions));





app.use(express.json());
app.use(express.urlencoded({extended:true}));

// static files access
app.use('/',express.static(path.join(__dirname,'./public')));
app.use('/subdir',express.static(path.join(__dirname,'./routes/subdir')));


// route for root file or home 
app.use('/',require('./routes/root'));

// route for subdir
app.use('/sub',require('./routes/subdir'));

// Rest api router
app.use('/employees',require('./routes/api/employees'))
// 404 Page (for everything else)
app.use(require('./routes/unDefine'))


// custome middleware for error handler in cors
app.use(errorHandler)


// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
