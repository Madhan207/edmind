import mongoose, { Document, Schema } from 'mongoose';

export interface INotification extends Document {
  title: string;
  message: string;
  audience: 'All' | 'Students' | 'Faculty';
  type: 'info' | 'success' | 'warning' | 'error';
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
}

const NotificationSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    audience: { 
      type: String, 
      required: true,
      enum: ['All', 'Students', 'Faculty'],
      default: 'All'
    },
    type: { 
      type: String, 
      enum: ['info', 'success', 'warning', 'error'],
      default: 'info' 
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);
