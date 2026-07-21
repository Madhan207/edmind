import { Request, Response } from 'express';
import User from '../models/User';
import Submission from '../models/Submission';
import Assignment from '../models/Assignment';

// @desc    Get student progress (Faculty tracking)
// @route   GET /api/analytics/progress
// @access  Private (Faculty/Admin)
export const getStudentProgress = async (req: Request, res: Response): Promise<void> => {
  try {
    const students = await User.find({ role: 'student' }).select('name email avatar department');
    const submissions = await Submission.find({ isGraded: true });

    // Aggregate progress
    const progressData = students.map((student) => {
      const studentSubmissions = submissions.filter(
        (s) => s.studentId.toString() === student._id.toString()
      );
      
      const completedAssignments = studentSubmissions.length;
      const totalScore = studentSubmissions.reduce((sum, s) => sum + (s.aiScore || 0), 0);
      const averageScore = completedAssignments > 0 ? Math.round(totalScore / completedAssignments) : 0;

      return {
        _id: student._id,
        name: student.name,
        email: student.email,
        department: student.department || 'General',
        completedAssignments,
        averageScore,
      };
    });

    res.status(200).json(progressData);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get platform metrics (Admin tracking)
// @route   GET /api/analytics/platform
// @access  Private (Admin)
export const getPlatformMetrics = async (req: Request, res: Response): Promise<void> => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalFaculty = await User.countDocuments({ role: 'faculty' });
    const totalAssignments = await Assignment.countDocuments();
    const allSubmissions = await Submission.find({ isGraded: true });
    
    const totalSubmissions = allSubmissions.length;
    const totalScore = allSubmissions.reduce((sum, s) => sum + (s.aiScore || 0), 0);
    const platformAverage = totalSubmissions > 0 ? Math.round(totalScore / totalSubmissions) : 0;

    res.status(200).json({
      totalStudents,
      totalFaculty,
      totalAssignments,
      totalSubmissions,
      platformAverage,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get ALL submissions platform-wide (Admin AI Evaluation & Results pages)
// @route   GET /api/analytics/submissions
// @access  Private (Admin)
export const getAllSubmissions = async (req: Request, res: Response): Promise<void> => {
  try {
    const submissions = await Submission.find()
      .populate('assignmentId', 'title maxMarks subject')
      .populate('studentId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(submissions);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
