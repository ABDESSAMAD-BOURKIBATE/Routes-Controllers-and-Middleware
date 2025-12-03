const express = require('express');
const router = express.Router();

// List of available emojis
const emojis = ["😀", "🎉", "🌟", "🎈", "👋", "❤️", "🚀", "🌈", "⭐", "🎊"];

// Helper function to generate HTML template
const generateHTML = (title, content, additionalCSS = '') => {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Poppins', sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                position: relative;
                overflow-x: hidden;
            }
            
            /* Animated background particles */
            body::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-image: 
                    radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
                    radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
                    radial-gradient(circle at 40% 80%, rgba(120, 219, 255, 0.3) 0%, transparent 50%);
                animation: float 20s ease-in-out infinite;
                z-index: -1;
            }
            
            @keyframes float {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                33% { transform: translateY(-30px) rotate(120deg); }
                66% { transform: translateY(20px) rotate(240deg); }
            }
            
            /* Floating emojis animation */
            .floating-emojis {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: -1;
            }
            
            .floating-emoji {
                position: absolute;
                font-size: 2rem;
                animation: floatUpDown 6s ease-in-out infinite;
                opacity: 0.1;
            }
            
            .floating-emoji:nth-child(1) { top: 10%; left: 10%; animation-delay: 0s; }
            .floating-emoji:nth-child(2) { top: 20%; left: 80%; animation-delay: 1s; }
            .floating-emoji:nth-child(3) { top: 50%; left: 5%; animation-delay: 2s; }
            .floating-emoji:nth-child(4) { top: 70%; left: 90%; animation-delay: 3s; }
            .floating-emoji:nth-child(5) { top: 30%; left: 70%; animation-delay: 4s; }
            .floating-emoji:nth-child(6) { top: 80%; left: 20%; animation-delay: 5s; }
            
            @keyframes floatUpDown {
                0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.1; }
                50% { transform: translateY(-20px) rotate(180deg); opacity: 0.3; }
            }
            
            .main-container {
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
                padding: 2rem;
            }
            
            .container {
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(20px);
                padding: 3rem;
                border-radius: 30px;
                box-shadow: 
                    0 25px 50px rgba(0,0,0,0.15),
                    0 0 0 1px rgba(255,255,255,0.1),
                    inset 0 1px 0 rgba(255,255,255,0.9);
                max-width: 600px;
                width: 90%;
                text-align: center;
                animation: fadeInUp 0.8s ease-out;
                position: relative;
                overflow: hidden;
            }
            
            .container::before {
                content: '';
                position: absolute;
                top: -50%;
                left: -50%;
                width: 200%;
                height: 200%;
                background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
                animation: shine 3s ease-in-out infinite;
                pointer-events: none;
            }
            
            @keyframes shine {
                0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
                50% { transform: translateX(100%) translateY(100%) rotate(45deg); }
                100% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
            }
            
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(50px) scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
            
            h1 {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                margin-bottom: 2rem;
                font-size: 3rem;
                font-weight: 700;
                text-shadow: 0 4px 8px rgba(0,0,0,0.1);
                position: relative;
                animation: titleGlow 2s ease-in-out infinite alternate;
            }
            
            @keyframes titleGlow {
                from { 
                    filter: drop-shadow(0 0 5px rgba(102, 126, 234, 0.3));
                    transform: scale(1);
                }
                to { 
                    filter: drop-shadow(0 0 20px rgba(102, 126, 234, 0.6));
                    transform: scale(1.02);
                }
            }
            
            .subtitle {
                color: #666;
                font-size: 1.2rem;
                margin-bottom: 2.5rem;
                font-weight: 300;
                line-height: 1.6;
                opacity: 0;
                animation: fadeIn 1s ease-out 0.5s forwards;
            }
            
            @keyframes fadeIn {
                to { opacity: 1; }
            }
            
            .form-group {
                margin-bottom: 1.5rem;
                text-align: left;
            }
            
            label {
                display: block;
                margin-bottom: 0.5rem;
                font-weight: 600;
                color: #555;
            }
            
            input[type="text"] {
                width: 100%;
                padding: 12px 16px;
                border: 2px solid #e1e5e9;
                border-radius: 10px;
                font-size: 1rem;
                transition: all 0.3s ease;
                background: #f8f9fa;
            }
            
            input[type="text"]:focus {
                outline: none;
                border-color: #667eea;
                background: white;
                box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
            }
            
            .emoji-grid {
                display: grid;
                grid-template-columns: repeat(5, 1fr);
                gap: 15px;
                margin-top: 2rem;
                animation: slideUp 0.8s ease-out 0.3s both;
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .emoji-option {
                display: none;
            }
            
            .emoji-label {
                display: block;
                padding: 20px;
                background: linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%);
                border: 3px solid transparent;
                border-radius: 20px;
                cursor: pointer;
                font-size: 2.5rem;
                transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                text-align: center;
                position: relative;
                overflow: hidden;
                box-shadow: 
                    0 10px 25px rgba(0,0,0,0.1),
                    inset 0 1px 0 rgba(255,255,255,0.9);
                transform-style: preserve-3d;
            }
            
            .emoji-label::before {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
                transition: left 0.5s;
            }
            
            .emoji-label:hover {
                background: linear-gradient(145deg, #f8f9fa 0%, #e9ecef 100%);
                transform: translateY(-8px) scale(1.1);
                border-color: rgba(102, 126, 234, 0.3);
                box-shadow: 
                    0 20px 40px rgba(102, 126, 234, 0.2),
                    inset 0 1px 0 rgba(255,255,255,0.9);
                animation: bounce 0.6s ease;
            }
            
            .emoji-label:hover::before {
                left: 100%;
            }
            
            @keyframes bounce {
                0%, 100% { transform: translateY(-8px) scale(1.1); }
                50% { transform: translateY(-12px) scale(1.15); }
            }
            
            .emoji-option:checked + .emoji-label {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border-color: #667eea;
                color: white;
                transform: translateY(-5px) scale(1.15);
                box-shadow: 
                    0 15px 35px rgba(102, 126, 234, 0.4),
                    0 0 0 4px rgba(102, 126, 234, 0.2),
                    inset 0 1px 0 rgba(255,255,255,0.2);
                animation: selectedPulse 1s ease-in-out infinite alternate;
            }
            
            @keyframes selectedPulse {
                from { 
                    box-shadow: 
                        0 15px 35px rgba(102, 126, 234, 0.4),
                        0 0 0 4px rgba(102, 126, 234, 0.2);
                }
                to { 
                    box-shadow: 
                        0 15px 35px rgba(102, 126, 234, 0.6),
                        0 0 0 8px rgba(102, 126, 234, 0.1);
                }
            }
            
            .submit-btn {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 18px 40px;
                border: none;
                border-radius: 50px;
                font-size: 1.2rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                margin-top: 2rem;
                width: 100%;
                text-transform: uppercase;
                letter-spacing: 2px;
                position: relative;
                overflow: hidden;
                box-shadow: 
                    0 10px 30px rgba(102, 126, 234, 0.3),
                    inset 0 1px 0 rgba(255, 255, 255, 0.2);
                animation: buttonGlow 2s ease-in-out infinite alternate;
            }
            
            .submit-btn::before {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
                transition: left 0.6s;
            }
            
            .submit-btn:hover {
                transform: translateY(-5px) scale(1.02);
                box-shadow: 
                    0 20px 40px rgba(102, 126, 234, 0.4),
                    0 0 0 4px rgba(102, 126, 234, 0.2),
                    inset 0 1px 0 rgba(255, 255, 255, 0.3);
                background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
            }
            
            .submit-btn:hover::before {
                left: 100%;
            }
            
            .submit-btn:active {
                transform: translateY(-2px) scale(0.98);
                transition: all 0.1s ease;
            }
            
            @keyframes buttonGlow {
                from { 
                    box-shadow: 
                        0 10px 30px rgba(102, 126, 234, 0.3),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2);
                }
                to { 
                    box-shadow: 
                        0 15px 35px rgba(102, 126, 234, 0.5),
                        inset 0 1px 0 rgba(255, 255, 255, 0.3);
                }
            }
            
            .error {
                background: #fee;
                color: #c33;
                padding: 10px;
                border-radius: 8px;
                margin-bottom: 1rem;
                border-left: 4px solid #c33;
            }
            
            .greeting-result {
                background: linear-gradient(135deg, #a8edea 0%, #fed6e3 50%, #ffeaa7 100%);
                padding: 3rem;
                border-radius: 25px;
                margin: 2rem 0;
                font-size: 1.6rem;
                line-height: 1.8;
                position: relative;
                overflow: hidden;
                box-shadow: 
                    0 20px 40px rgba(0,0,0,0.1),
                    inset 0 1px 0 rgba(255,255,255,0.8);
                animation: greetingEntrance 1s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            }
            
            .greeting-result::before {
                content: '';
                position: absolute;
                top: -50%;
                left: -50%;
                width: 200%;
                height: 200%;
                background: 
                    radial-gradient(circle at 30% 20%, rgba(255,255,255,0.3) 0%, transparent 50%),
                    radial-gradient(circle at 70% 80%, rgba(255,255,255,0.2) 0%, transparent 50%);
                animation: floatingLights 8s ease-in-out infinite;
                pointer-events: none;
            }
            
            @keyframes greetingEntrance {
                0% {
                    opacity: 0;
                    transform: scale(0.3) rotate(-10deg);
                }
                50% {
                    opacity: 0.8;
                    transform: scale(1.1) rotate(2deg);
                }
                100% {
                    opacity: 1;
                    transform: scale(1) rotate(0deg);
                }
            }
            
            @keyframes floatingLights {
                0%, 100% { transform: translateX(0) translateY(0) rotate(0deg); }
                33% { transform: translateX(20px) translateY(-20px) rotate(120deg); }
                66% { transform: translateX(-20px) translateY(20px) rotate(240deg); }
            }
            
            .back-btn {
                display: inline-block;
                background: #6c757d;
                color: white;
                padding: 10px 20px;
                border-radius: 20px;
                text-decoration: none;
                margin-top: 1rem;
                transition: all 0.3s ease;
            }
            
            .back-btn:hover {
                background: #5a6268;
                transform: translateY(-2px);
            }
            
            .emoji-large {
                font-size: 6rem;
                margin: 2rem 0;
                display: block;
                position: relative;
                z-index: 2;
                filter: drop-shadow(0 10px 20px rgba(0,0,0,0.1));
                animation: emojiDance 3s ease-in-out infinite;
            }
            
            .emoji-large::before {
                content: attr(data-emoji);
                position: absolute;
                top: 0;
                left: 0;
                font-size: inherit;
                opacity: 0.3;
                z-index: -1;
                animation: emojiShadow 3s ease-in-out infinite reverse;
                transform: translate(5px, 5px);
            }
            
            @keyframes emojiDance {
                0%, 100% {
                    transform: scale(1) rotate(0deg);
                }
                25% {
                    transform: scale(1.1) rotate(-5deg);
                }
                50% {
                    transform: scale(1.2) rotate(0deg);
                }
                75% {
                    transform: scale(1.1) rotate(5deg);
                }
            }
            
            @keyframes emojiShadow {
                0%, 100% {
                    transform: translate(5px, 5px) scale(1);
                    opacity: 0.3;
                }
                50% {
                    transform: translate(8px, 8px) scale(1.1);
                    opacity: 0.1;
                }
            }
            
            ${additionalCSS}
        </style>
    </head>
    <body>
        <!-- Floating emojis background -->
        <div class="floating-emojis">
            <div class="floating-emoji">✨</div>
            <div class="floating-emoji">🌟</div>
            <div class="floating-emoji">💫</div>
            <div class="floating-emoji">⭐</div>
            <div class="floating-emoji">🎈</div>
            <div class="floating-emoji">🎉</div>
        </div>
        
        <div class="main-container">
            <div class="container">
                ${content}
            </div>
        </div>
        
        <script>
            // Add interactive effects
            document.addEventListener('DOMContentLoaded', function() {
                // Parallax effect for floating emojis
                document.addEventListener('mousemove', function(e) {
                    const emojis = document.querySelectorAll('.floating-emoji');
                    const x = e.clientX / window.innerWidth;
                    const y = e.clientY / window.innerHeight;
                    
                    emojis.forEach((emoji, index) => {
                        const speed = (index + 1) * 0.5;
                        const xPos = (x - 0.5) * speed * 20;
                        const yPos = (y - 0.5) * speed * 20;
                        emoji.style.transform = \`translate(\${xPos}px, \${yPos}px)\`;
                    });
                });
                
                // Form submission animation
                const form = document.querySelector('form');
                if (form) {
                    form.addEventListener('submit', function() {
                        const submitBtn = form.querySelector('.submit-btn');
                        if (submitBtn) {
                            submitBtn.innerHTML = 'Creating Magic... ✨';
                            submitBtn.style.background = 'linear-gradient(135deg, #ffeaa7 0%, #fab1a0 100%)';
                        }
                    });
                }
                
                // Add sparkle effect to emoji selection
                const emojiLabels = document.querySelectorAll('.emoji-label');
                emojiLabels.forEach(label => {
                    label.addEventListener('click', function() {
                        createSparkles(this);
                    });
                });
                
                function createSparkles(element) {
                    for (let i = 0; i < 6; i++) {
                        const sparkle = document.createElement('div');
                        sparkle.innerHTML = '✨';
                        sparkle.style.cssText = \`
                            position: absolute;
                            font-size: 1rem;
                            pointer-events: none;
                            z-index: 1000;
                            animation: sparkleAnimation 1s ease-out forwards;
                        \`;
                        
                        const rect = element.getBoundingClientRect();
                        sparkle.style.left = (rect.left + rect.width/2) + 'px';
                        sparkle.style.top = (rect.top + rect.height/2) + 'px';
                        
                        document.body.appendChild(sparkle);
                        
                        setTimeout(() => sparkle.remove(), 1000);
                    }
                }
                
                // Add CSS for sparkle animation
                if (!document.querySelector('#sparkle-styles')) {
                    const style = document.createElement('style');
                    style.id = 'sparkle-styles';
                    style.textContent = \`
                        @keyframes sparkleAnimation {
                            0% {
                                opacity: 1;
                                transform: scale(0) rotate(0deg);
                            }
                            50% {
                                opacity: 1;
                                transform: scale(1) rotate(180deg);
                            }
                            100% {
                                opacity: 0;
                                transform: scale(0) rotate(360deg) translateY(-50px);
                            }
                        }
                    \`;
                    document.head.appendChild(style);
                }
            });
        </script>
    </body>
    </html>
    `;
};

// GET / - Display greeting form
router.get('/', (req, res) => {
    const emojiOptions = emojis.map((emoji, index) => `
        <input type="radio" id="emoji${index}" name="emoji" value="${emoji}" class="emoji-option" ${index === 0 ? 'checked' : ''}>
        <label for="emoji${index}" class="emoji-label">${emoji}</label>
    `).join('');

    const content = `
        <h1>✨ Magical Emoji Greeting ✨</h1>
        <div class="subtitle">
            🎭 Create your personalized greeting with enchanting emojis!<br>
            🌈 Let's add some magic to your day! 🪄
        </div>
        
        <form action="/greet" method="POST">
            <div class="form-group">
                <label for="name">Your Name:</label>
                <input type="text" id="name" name="name" placeholder="Enter your name..." required>
            </div>
            
            <div class="form-group">
                <label>Choose Your Emoji:</label>
                <div class="emoji-grid">
                    ${emojiOptions}
                </div>
            </div>
            
            <button type="submit" class="submit-btn">🪄 Cast My Greeting Spell ✨</button>
        </form>
    `;

    res.send(generateHTML('Emoji Greeting App', content));
});

// POST /greet - Process form submission
router.post('/greet', (req, res) => {
    const { name, emoji } = req.body;
    
    // Validation
    if (!name || name.trim().length === 0) {
        const content = `
            <h1>⚠️ Oops!</h1>
            <div class="error">
                <strong>Error:</strong> Please enter your name to continue.
            </div>
            <a href="/" class="back-btn">← Go Back</a>
        `;
        return res.send(generateHTML('Error - Emoji Greeting App', content));
    }
    
    // Validate emoji selection
    if (!emoji || !emojis.includes(emoji)) {
        const content = `
            <h1>⚠️ Oops!</h1>
            <div class="error">
                <strong>Error:</strong> Please select a valid emoji.
            </div>
            <a href="/" class="back-btn">← Go Back</a>
        `;
        return res.send(generateHTML('Error - Emoji Greeting App', content));
    }
    
    // Clean and capitalize name
    const cleanName = name.trim();
    const capitalizedName = cleanName.charAt(0).toUpperCase() + cleanName.slice(1).toLowerCase();
    
    // Generate personalized greetings
    const greetings = [
        `Hello there, ${capitalizedName}!`,
        `Welcome, ${capitalizedName}!`,
        `Greetings, ${capitalizedName}!`,
        `Hey ${capitalizedName}!`,
        `Hi ${capitalizedName}!`
    ];
    
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    
    const content = `
        <h1>� Your Magical Greeting Has Arrived! 🎊</h1>
        
        <div class="greeting-result">
            <span class="emoji-large" data-emoji="${emoji}">${emoji}</span>
            <div style="font-size: 2.5rem; font-weight: 700; color: #333; margin: 2rem 0; text-shadow: 2px 2px 4px rgba(0,0,0,0.1);">
                ✨ ${randomGreeting} ✨
            </div>
            <div style="font-size: 1.4rem; color: #555; margin-top: 2rem; line-height: 1.8;">
                🌟 May your day sparkle with joy and wonder! 🌟<br>
                🦋 Let happiness dance around you like butterflies! 🦋<br>
                🌈 Your smile can brighten the whole world! 🌈
            </div>
        </div>
        
        <div style="margin-top: 3rem;">
            <a href="/" class="back-btn">🪄 Cast Another Spell ✨</a>
        </div>
        
        <div style="margin-top: 1rem; padding: 1rem; background: #f8f9fa; border-radius: 10px; font-size: 0.9rem; color: #666;">
            <strong>Greeting Details:</strong><br>
            Name: ${capitalizedName}<br>
            Emoji: ${emoji}<br>
            Generated at: ${new Date().toLocaleString()}
        </div>
    `;

    // Log the greeting creation
    console.log(`🎉 Greeting created for: ${capitalizedName} with emoji: ${emoji}`);
    
    res.send(generateHTML(`Greeting for ${capitalizedName}`, content));
});

module.exports = router;