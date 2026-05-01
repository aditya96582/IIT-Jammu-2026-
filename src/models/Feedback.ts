import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFeedback extends Document {
    _id: mongoose.Types.ObjectId;
    workspaceId: mongoose.Types.ObjectId;

    // Feedback source
    source: 'internal' | 'customer' | 'investor' | 'advisor' | 'market_research';

    // Content
    title: string;
    content: string;
    category: 'product' | 'pricing' | 'market_fit' | 'ux' | 'feature_request' | 'bug' | 'general';

    // Rating
    sentiment: 'positive' | 'neutral' | 'negative';
    rating?: number; // 1-5

    // Source details
    submittedBy?: string; // Name or email
    anonymous: boolean;

    // Status
    status: 'new' | 'reviewed' | 'actionable' | 'implemented' | 'dismissed';

    // Linked items
    linkedTaskId?: mongoose.Types.ObjectId;

    // AI Analysis
    aiAnalysis?: {
        validationScore: number;
        keyInsights: string[];
        recommendation: string;
    };

    createdBy: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const FeedbackSchema = new Schema<IFeedback>(
    {
        workspaceId: {
            type: Schema.Types.ObjectId,
            ref: 'Workspace',
            required: true,
            index: true,
        },
        source: {
            type: String,
            enum: ['internal', 'customer', 'investor', 'advisor', 'market_research'],
            required: true,
        },
        title: {
            type: String,
            required: [true, 'Feedback title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },
        content: {
            type: String,
            required: [true, 'Feedback content is required'],
            maxlength: [5000, 'Content cannot exceed 5000 characters'],
        },
        category: {
            type: String,
            enum: ['product', 'pricing', 'market_fit', 'ux', 'feature_request', 'bug', 'general'],
            default: 'general',
        },
        sentiment: {
            type: String,
            enum: ['positive', 'neutral', 'negative'],
            default: 'neutral',
        },
        rating: {
            type: Number,
            min: 1,
            max: 5,
        },
        submittedBy: {
            type: String,
            trim: true,
        },
        anonymous: {
            type: Boolean,
            default: false,
        },
        status: {
            type: String,
            enum: ['new', 'reviewed', 'actionable', 'implemented', 'dismissed'],
            default: 'new',
        },
        linkedTaskId: {
            type: Schema.Types.ObjectId,
            ref: 'Task',
        },
        aiAnalysis: {
            validationScore: { type: Number },
            keyInsights: [{ type: String }],
            recommendation: { type: String },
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
FeedbackSchema.index({ workspaceId: 1, source: 1 });
FeedbackSchema.index({ workspaceId: 1, category: 1 });
FeedbackSchema.index({ workspaceId: 1, status: 1 });
FeedbackSchema.index({ workspaceId: 1, sentiment: 1 });

const Feedback: Model<IFeedback> = mongoose.models.Feedback || mongoose.model<IFeedback>('Feedback', FeedbackSchema);

export default Feedback;
