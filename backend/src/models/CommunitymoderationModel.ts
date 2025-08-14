// MongoDB model for Community Moderation
import mongoose, { Schema, Document } from 'mongoose';

export interface Communitymoderation extends Document {
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const CommunitymoderationSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true }
}, {
  timestamps: true
});

export default mongoose.model<Communitymoderation>('Communitymoderation', CommunitymoderationSchema);
