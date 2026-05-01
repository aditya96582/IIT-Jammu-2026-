import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITeamMember {
    userId: mongoose.Types.ObjectId;
    role: 'owner' | 'admin' | 'member' | 'viewer';
    joinedAt: Date;
}

export interface ITraction {
    mrr?: number;
    users?: number;
    revenue?: number;
    growth?: number;
    customMetrics?: Record<string, number>;
}

export interface IWorkspace extends Document {
    _id: mongoose.Types.ObjectId;
    name: string;
    description: string;
    logo?: string;
    industry: string;
    stage: 'idea' | 'pre-seed' | 'seed' | 'series-a' | 'series-b' | 'growth';
    website?: string;
    foundedDate?: Date;
    location?: string;
    teamSize: number;
    team: ITeamMember[];
    traction: ITraction;
    tags: string[];
    settings: {
        isPublic: boolean;
        allowInvites: boolean;
        defaultTaskView: 'board' | 'list' | 'calendar';
    };
    createdAt: Date;
    updatedAt: Date;
}

const TeamMemberSchema = new Schema<ITeamMember>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    role: {
        type: String,
        enum: ['owner', 'admin', 'member', 'viewer'],
        default: 'member',
    },
    joinedAt: {
        type: Date,
        default: Date.now,
    },
});

const TractionSchema = new Schema<ITraction>({
    mrr: { type: Number, default: 0 },
    users: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 },
    growth: { type: Number, default: 0 },
    customMetrics: { type: Map, of: Number },
});

const WorkspaceSchema = new Schema<IWorkspace>(
    {
        name: {
            type: String,
            required: [true, 'Workspace name is required'],
            trim: true,
            maxlength: [100, 'Name cannot exceed 100 characters'],
        },
        description: {
            type: String,
            default: '',
            maxlength: [500, 'Description cannot exceed 500 characters'],
        },
        logo: {
            type: String,
            default: '',
        },
        industry: {
            type: String,
            required: [true, 'Industry is required'],
            enum: [
                'technology', 'healthcare', 'fintech', 'edtech', 'ecommerce',
                'saas', 'ai-ml', 'blockchain', 'sustainability', 'other'
            ],
        },
        stage: {
            type: String,
            enum: ['idea', 'pre-seed', 'seed', 'series-a', 'series-b', 'growth'],
            default: 'idea',
        },
        website: {
            type: String,
            default: '',
        },
        foundedDate: {
            type: Date,
        },
        location: {
            type: String,
            default: '',
        },
        teamSize: {
            type: Number,
            default: 1,
            min: 1,
        },
        team: [TeamMemberSchema],
        traction: {
            type: TractionSchema,
            default: () => ({}),
        },
        tags: [{
            type: String,
            trim: true,
        }],
        settings: {
            isPublic: { type: Boolean, default: false },
            allowInvites: { type: Boolean, default: true },
            defaultTaskView: {
                type: String,
                enum: ['board', 'list', 'calendar'],
                default: 'board',
            },
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
WorkspaceSchema.index({ 'team.userId': 1 });
WorkspaceSchema.index({ industry: 1, stage: 1 });
WorkspaceSchema.index({ name: 'text', description: 'text' });

const Workspace: Model<IWorkspace> = mongoose.models.Workspace || mongoose.model<IWorkspace>('Workspace', WorkspaceSchema);

export default Workspace;
