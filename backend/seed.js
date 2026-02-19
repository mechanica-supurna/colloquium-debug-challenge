require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedUser = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing users for clean demo
        await User.deleteMany({});

        const demoUser = new User({
            username: 'warrior',
            email: 'warrior@hangauth.com',
            password: 'password123',
            hintQuestions: [
                { question: 'What is the first name of the creator of Javascript?', answer: 'Brendan' },
                { question: 'What color is the "neon" text in HangAuth?', answer: 'green' },
                { question: 'Which tech stack are we strictly using?', answer: 'MERN' },
                { question: 'What is the primary animation library used?', answer: 'Framer' },
                { question: 'What is the backend framework used?', answer: 'Express' },
                { question: 'What is the name of this system?', answer: 'HangAuth' }
            ]
        });

        await demoUser.save();
        console.log('Demo Warrior "warrior" created successfully!');
        console.log('Password: password123');
        console.log('Hint Answers: Brendan, green, MERN, Framer, Express, HangAuth');

        mongoose.connection.close();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedUser();
