import mongoose, { Document, Schema } from 'mongoose';

export interface ISubmission extends Document {
  assignmentId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  content: string;
  aiScore: number;
  aiFeedback: string;
  detailedEvaluation?: any; // To store Plagiarism, Grammar, Code Quality metrics
  facultyScore?: number;
  facultyFeedback?: string;
  status: 'Pending Review' | 'Published';
  isGraded: boolean;
}

const submissionSchema = new Schema<ISubmission>(
  {
    assignmentId: { type: Schema.Types.ObjectId, ref: 'Assignment', required: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    aiScore: { type: Number, default: 0 },
    aiFeedback: { type: String },
    detailedEvaluation: { type: Schema.Types.Mixed },
    facultyScore: { type: Number },
    facultyFeedback: { type: String },
    status: { type: String, enum: ['Pending Review', 'Published'], default: 'Pending Review' },
    isGraded: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Submission = mongoose.model<ISubmission>('Submission', submissionSchema);
export default Submission;
