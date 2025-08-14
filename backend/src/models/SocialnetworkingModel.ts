// MongoDB model for Social Networking
import mongoose, { Schema, Document } from 'mongoose';

export interface Socialnetworking extends Document {
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const SocialnetworkingSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true }
}, {
  timestamps: true
});

export default mongoose.model<Socialnetworking>('Socialnetworking', SocialnetworkingSchema);
