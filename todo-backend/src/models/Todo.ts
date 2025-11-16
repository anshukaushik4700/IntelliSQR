import mongoose, { Schema, Document } from 'mongoose';
export interface ITodo extends Document {
  user: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
}
const TodoSchema = new Schema<ITodo>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  completed: { type: Boolean, default: false },
  dueDate: Date,
}, { timestamps: true });

export default mongoose.model<ITodo>('Todo', TodoSchema);
