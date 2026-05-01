import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMilestone extends Document {
    _id: mongoose.Types.ObjectId;
    workspaceId: mongoose.Types.ObjectId;
    title: string;
    description: string;
    targetDate: Date;
    status: 'planned' | 'in_progress' | 'completed' | 'delayed';
    progress: number; // 0-100
    keyResults: string[];
    color: string;
    order: number;
    createdBy: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const MilestoneSchema = new Schema<IMilestone>(
    {
        workspaceId: {
            type: Schema.Types.ObjectId,
            ref: 'Workspace',
            required: true,
            index: true,
        },
        title: {
            type: String,
            required: [true, 'Milestone title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },
        description: {
            type: String,
            default: '',
            maxlength: [1000, 'Description cannot exceed 1000 characters'],
        },
        targetDate: {
            type: Date,
            required: [true, 'Target date is required'],
        },
        status: {
            type: String,
            enum: ['planned', 'in_progress', 'completed', 'delayed'],
            default: 'planned',
        },
        progress: {
            type: Number,
            min: 0,
            max: 100,
            default: 0,
        },
        keyResults: [{
            type: String,
            trim: true,
        }],
        color: {
            type: String,
            default: '#d4af37', // Gold
        },
        order: {
            type: Number,
            default: 0,
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
MilestoneSchema.index({ workspaceId: 1, status: 1 });
MilestoneSchema.index({ workspaceId: 1, targetDate: 1 });

const Milestone: Model<IMilestone> = mongoose.models.Milestone || mongoose.model<IMilestone>('Milestone', MilestoneSchema);

export default Milestone;
