import mongoose, { Document, Schema } from 'mongoose';

export interface IAssignment extends Document {
  title: string;
  description: string;
  subject?: string;
  department?: string;
  semester?: number;
  difficulty?: string;
  maxMarks?: number;
  rubric?: string;
  dueDate: Date;
  createdBy: mongoose.Types.ObjectId;
}

const assignmentSchema = new Schema<IAssignment>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    subject: { type: String, default: 'General' },
    department: { type: String, default: 'General' },
    semester: { type: Number, default: 1 },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
    maxMarks: { type: Number, default: 100 },
    rubric: { type: String },
    dueDate: { type: Date, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

const Assignment = mongoose.model<IAssignment>('Assignment', assignmentSchema);
export default Assignment;
