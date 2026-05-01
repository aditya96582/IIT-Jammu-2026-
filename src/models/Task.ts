import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITask extends Document {
    _id: mongoose.Types.ObjectId;
    workspaceId: mongoose.Types.ObjectId;
    title: string;
    description: string;
    status: 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'done' | 'cancelled';
    priority: 'urgent' | 'high' | 'medium' | 'low';
    assignee?: mongoose.Types.ObjectId;
    milestoneId?: mongoose.Types.ObjectId;
    category: 'product' | 'marketing' | 'sales' | 'operations' | 'hiring' | 'other';
    labels: string[];
    dueDate?: Date;
    estimatedHours?: number;
    actualHours?: number;
    order: number;
    isAISuggested: boolean;
    createdBy: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const TaskSchema = new Schema<ITask>(
    {
        workspaceId: {
            type: Schema.Types.ObjectId,
            ref: 'Workspace',
            required: true,
            index: true,
        },
        title: {
            type: String,
            required: [true, 'Task title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },
        description: {
            type: String,
            default: '',
            maxlength: [2000, 'Description cannot exceed 2000 characters'],
        },
        status: {
            type: String,
            enum: ['backlog', 'todo', 'in_progress', 'in_review', 'done', 'cancelled'],
            default: 'backlog',
        },
        priority: {
            type: String,
            enum: ['urgent', 'high', 'medium', 'low'],
            default: 'medium',
        },
        assignee: {
            type: Schema.Types.ObjectId,
            ref: 'User',
        },
        milestoneId: {
            type: Schema.Types.ObjectId,
            ref: 'Milestone',
        },
        category: {
            type: String,
            enum: ['product', 'marketing', 'sales', 'operations', 'hiring', 'other'],
            default: 'other',
        },
        labels: [{
            type: String,
            trim: true,
        }],
        dueDate: {
            type: Date,
        },
        estimatedHours: {
            type: Number,
            min: 0,
        },
        actualHours: {
            type: Number,
            min: 0,
            default: 0,
        },
        order: {
            type: Number,
            default: 0,
        },
        isAISuggested: {
            type: Boolean,
            default: false,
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

// Compound indexes for efficient queries
TaskSchema.index({ workspaceId: 1, status: 1 });
TaskSchema.index({ workspaceId: 1, assignee: 1 });
TaskSchema.index({ workspaceId: 1, milestoneId: 1 });
TaskSchema.index({ workspaceId: 1, order: 1 });

const Task: Model<ITask> = mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema);

export default Task;
