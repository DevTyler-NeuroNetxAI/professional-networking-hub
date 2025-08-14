// MongoDB model for Event Management
import mongoose, { Schema, Document } from 'mongoose';

export interface Eventmanagement extends Document {
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const EventmanagementSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true }
}, {
  timestamps: true
});

export default mongoose.model<Eventmanagement>('Eventmanagement', EventmanagementSchema);
