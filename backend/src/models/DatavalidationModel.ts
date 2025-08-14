// MongoDB model for Data Validation
import mongoose, { Schema, Document } from 'mongoose';

export interface Datavalidation extends Document {
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const DatavalidationSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true }
}, {
  timestamps: true
});

export default mongoose.model<Datavalidation>('Datavalidation', DatavalidationSchema);
