const express = require('express');
const bodyParser = require('body-parser');
const greetingRouter = require('./routes/greeting');

const app = express();
const PORT = 3003;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve static files (CSS, JS, images)
app.use(express.static('public'));

// Set view engine to handle HTML templates
app.set('view engine', 'html');

// Use the greeting router
app.use('/', greetingRouter);

// 404 handler
app.use('*', (req, res) => {
    res.status(404).send(`
        <html>
            <head>
                <title>404 - Page Not Found</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        text-align: center; 
                        padding: 50px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                    }
                    h1 { font-size: 4em; margin: 0; }
                    p { font-size: 1.2em; }
                    a { color: #ffeb3b; text-decoration: none; font-weight: bold; }
                    a:hover { text-decoration: underline; }
                </style>
            </head>
            <body>
                <h1>404 🤔</h1>
                <p>Oops! The page you're looking for doesn't exist.</p>
                <a href="/">Go back to home</a>
            </body>
        </html>
    `);
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).send(`
        <html>
            <head>
                <title>500 - Server Error</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        text-align: center; 
                        padding: 50px;
                        background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
                        color: white;
                    }
                    h1 { font-size: 4em; margin: 0; }
                    p { font-size: 1.2em; }
                    a { color: #ffeb3b; text-decoration: none; font-weight: bold; }
                    a:hover { text-decoration: underline; }
                </style>
            </head>
            <body>
                <h1>500 💥</h1>
                <p>Something went wrong on our end!</p>
                <a href="/">Go back to home</a>
            </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log('\n' + '='.repeat(50));
    console.log('🚀 EMOJI GREETING APP STARTED');
    console.log('='.repeat(50));
    console.log(`📍 Server running on: http://localhost:${PORT}`);
    console.log('\n📋 Available Routes:');
    console.log(`   🏠 GET  / - Home page with greeting form`);
    console.log(`   👋 POST /greet - Process greeting form`);
    console.log('\n🎯 Features:');
    console.log('   ✅ Express Router implementation');
    console.log('   ✅ Form validation');
    console.log('   ✅ Emoji selection');
    console.log('   ✅ Personalized greetings');
    console.log('   ✅ Responsive design');
    console.log('   ✅ Error handling');
    console.log('='.repeat(50) + '\n');
});