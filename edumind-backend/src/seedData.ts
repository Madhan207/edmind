import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User';
import Assignment from './models/Assignment';
import Submission from './models/Submission';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edumind');
    console.log('Connected to MongoDB');

    // 1. Ensure a Faculty exists
    let faculty = await User.findOne({ email: 'faculty@edumind.com' });
    if (!faculty) {
      faculty = await User.create({
        name: 'Dr. Jane Smith',
        email: 'faculty@edumind.com',
        password: 'faculty123',
        role: 'faculty',
        department: 'Computer Science',
      });
      console.log('Created Faculty');
    }

    // 2. Ensure a Student exists
    let student = await User.findOne({ email: 'student@edumind.com' });
    if (!student) {
      student = await User.create({
        name: 'John Doe',
        email: 'student@edumind.com',
        password: 'student123',
        role: 'student',
        department: 'Computer Science',
      });
      console.log('Created Student');
    }

    // 3. Create an Assignment for the Faculty (if they don't have one)
    let assignment = await Assignment.findOne({ createdBy: faculty._id });
    if (!assignment) {
      assignment = await Assignment.create({
        title: 'Introduction to React Hooks',
        description: 'Explain the difference between useState and useEffect with code examples.',
        subject: 'Web Development',
        department: 'Computer Science',
        semester: 4,
        difficulty: 'Medium',
        maxMarks: 100,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        createdBy: faculty._id,
      });
      console.log('Created Assignment connected to Faculty');
    }

    // 4. Create a Submission for the Student (if they don't have one for this assignment)
    let submission = await Submission.findOne({ assignmentId: assignment._id, studentId: student._id });
    if (!submission) {
      submission = await Submission.create({
        assignmentId: assignment._id,
        studentId: student._id,
        content: `useState is used to manage state within a functional component.
useEffect is used to perform side effects like data fetching.
Example: const [count, setCount] = useState(0);`,
        aiScore: 85,
        aiFeedback: 'Good understanding of the core concepts, but the code examples could be more detailed.',
        detailedEvaluation: {
          understanding: 18,
          contentQuality: 15,
          grammar: 18,
          originality: 20,
          presentation: 14,
          strengths: ['Clear definitions'],
          weaknesses: ['Lack of detailed code'],
        },
        status: 'Pending Review',
        isGraded: true,
      });
      console.log('Created Submission connecting Student to Assignment');
    }

    console.log('Data successfully connected!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
