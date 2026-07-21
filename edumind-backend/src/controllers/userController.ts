import { Request, Response } from 'express';
import User from '../models/User';
import Submission from '../models/Submission';

// @desc    Get all students
// @route   GET /api/users/students
// @access  Private/Admin
export const getStudents = async (req: Request, res: Response): Promise<void> => {
  try {
    const students = await User.find({ role: 'student' }).select('-password').sort({ createdAt: -1 });
    
    // Enrich with some basic analytics for the Admin table
    const submissions = await Submission.find({ isGraded: true });
    
    const enrichedStudents = students.map((student) => {
      const studentSubmissions = submissions.filter(
        (s) => s.studentId.toString() === student._id.toString()
      );
      
      const totalScore = studentSubmissions.reduce((sum, s) => sum + (s.aiScore || 0), 0);
      const averageScore = studentSubmissions.length > 0 ? Math.round(totalScore / studentSubmissions.length) : 0;
      
      return {
        ...student.toObject(),
        completedAssignments: studentSubmissions.length,
        averageScore,
        cgpa: student.cgpa ?? 8.5,
        attendance: student.attendance ?? 80
      };
    });

    res.status(200).json(enrichedStudents);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get all faculty
// @route   GET /api/users/faculty
// @access  Private/Admin
export const getFaculty = async (req: Request, res: Response): Promise<void> => {
  try {
    const faculty = await User.find({ role: 'faculty' }).select('-password').sort({ createdAt: -1 });
    
    // Fetch assignments to calculate course count for each faculty
    const Assignment = require('../models/Assignment').default;
    const assignments = await Assignment.find();

    const enrichedFaculty = faculty.map(fac => {
      const facultyAssignments = assignments.filter(a => a.createdBy?.toString() === fac._id.toString());
      return {
        ...fac.toObject(),
        courses: facultyAssignments.length,
        lastLogin: fac.updatedAt // Using updatedAt as a proxy for last login since we don't track it explicitly
      };
    });

    res.status(200).json(enrichedFaculty);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Update student academic data (CGPA and Attendance)
// @route   PUT /api/users/students/:id/academic
// @access  Private (Faculty/Admin)
export const updateStudentAcademicData = async (req: Request, res: Response): Promise<void> => {
  try {
    const { cgpa, attendance, course, yearOfStudy } = req.body;
    
    const student = await User.findById(req.params.id);
    if (!student || student.role !== 'student') {
      res.status(404).json({ message: 'Student not found' });
      return;
    }

    if (cgpa !== undefined) student.cgpa = cgpa;
    if (attendance !== undefined) student.attendance = attendance;
    if (course !== undefined) student.course = course;
    if (yearOfStudy !== undefined) student.yearOfStudy = yearOfStudy;

    await student.save();
    
    res.status(200).json({ message: 'Academic data updated successfully', student });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Delete a user
// @route   DELETE /api/users/:id
// @access  Private/Admin
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    
    if (user.role === 'admin') {
      res.status(403).json({ message: 'Cannot delete admin users' });
      return;
    }
    
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Onboard student (first login)
// @route   PUT /api/users/students/:id/onboard
// @access  Private (Student)
export const onboardStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { course, yearOfStudy } = req.body;
    
    const student = await User.findById(req.params.id);
    if (!student || student.role !== 'student') {
      res.status(404).json({ message: 'Student not found' });
      return;
    }

    student.course = course;
    student.yearOfStudy = yearOfStudy;
    student.isOnboarded = true;

    await student.save();
    
    res.status(200).json({ message: 'Onboarding completed successfully', student });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Create a new user (Admin only)
// @route   POST /api/users
// @access  Private/Admin
export const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role, department, course, yearOfStudy } = req.body;
    
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400).json({ message: 'User already exists' });
      return;
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'student',
      department,
      course,
      yearOfStudy
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Update a user (Admin only)
// @route   PUT /api/users/:id
// @access  Private/Admin
export const updateUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.password) {
      user.password = req.body.password;
    }
    
    if (user.role === 'student') {
      user.course = req.body.course !== undefined ? req.body.course : user.course;
      user.yearOfStudy = req.body.yearOfStudy !== undefined ? req.body.yearOfStudy : user.yearOfStudy;
    } else if (user.role === 'faculty') {
      user.department = req.body.department !== undefined ? req.body.department : user.department;
    }

    const updatedUser = await user.save();
    res.status(200).json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      course: updatedUser.course,
      department: updatedUser.department,
      yearOfStudy: updatedUser.yearOfStudy
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
