import { Request, Response } from 'express';
import Notification from '../models/Notification';
import User from '../models/User';

// @desc    Get notifications based on user role
// @route   GET /api/notifications
// @access  Private
export const getNotifications = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById((req as any).user._id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    let query: any = { audience: 'All' };
    
    if (user.role === 'admin') {
      // Admin sees everything
      query = {};
    } else if (user.role === 'student') {
      query = { audience: { $in: ['All', 'Students'] } };
    } else if (user.role === 'faculty') {
      query = { audience: { $in: ['All', 'Faculty'] } };
    }

    const notifications = await Notification.find(query).sort({ createdAt: -1 });
    res.status(200).json(notifications);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Create a new notification
// @route   POST /api/notifications
// @access  Private/Admin
export const createNotification = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, message, audience, type } = req.body;

    const notification = new Notification({
      title,
      message,
      audience: audience || 'All',
      type: type || 'info',
      createdBy: (req as any).user._id,
    });

    const createdNotification = await notification.save();
    res.status(201).json(createdNotification);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
