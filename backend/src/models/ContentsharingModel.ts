// MongoDB model for Content Sharing
import mongoose, { Schema, Document } from 'mongoose';

export interface Contentsharing extends Document {
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContentsharingSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true }
}, {
  timestamps: true
});

export default mongoose.model<Contentsharing>('Contentsharing', ContentsharingSchema);
