import mongoose, { Schema, Document, Model } from 'mongoose';

/**
 * Interface cho Example document
 */
export interface ExampleDocument extends Document {
  name: string;
  description?: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface cho Example model
 */
export interface ExampleModel extends Model<ExampleDocument> {}

/**
 * Mongoose schema cho Example
 */
const ExampleSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'pending'],
      default: 'active',
    },
  },
  {
    timestamps: true, // Tự động thêm createdAt và updatedAt
  }
);

/**
 * Export Example model
 */
export const Example = mongoose.model<ExampleDocument, ExampleModel>(
  'Example',
  ExampleSchema
);

