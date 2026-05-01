import mongoose, { Schema, Document, Model } from 'mongoose';

// Polymorphic Lead Model - supports Investor, Sales, and Talent leads
export interface IEngagement {
    type: 'email' | 'call' | 'meeting' | 'note' | 'pitch_deck_view';
    date: Date;
    notes: string;
    outcome?: string;
}

export interface ILead extends Document {
    _id: mongoose.Types.ObjectId;
    workspaceId: mongoose.Types.ObjectId;

    // Polymorphic type
    type: 'investor' | 'sales' | 'talent';

    // Common fields
    name: string;
    email?: string;
    company?: string;
    linkedinUrl?: string;
    website?: string;
    avatar?: string;

    // Pipeline
    stage: 'prospecting' | 'engagement' | 'diligence' | 'negotiation' | 'closed_won' | 'closed_lost';

    // AI Scoring
    score: number; // 0-100
    scoreReasons?: {
        strengths: string[];
        concerns: string[];
    };

    // Engagement tracking
    engagements: IEngagement[];
    lastContactedAt?: Date;
    nextFollowUpDate?: Date;

    // Type-specific metadata
    metadata: {
        // Investor fields
        investorType?: 'angel' | 'vc' | 'pe' | 'family_office' | 'corporate';
        checkSizeMin?: number;
        checkSizeMax?: number;
        investmentThesis?: string;
        portfolioCompanies?: string[];

        // Sales fields
        companySize?: string;
        budget?: number;
        timeline?: string;
        decisionMaker?: boolean;

        // Talent fields
        currentRole?: string;
        experience?: number;
        skills?: string[];
        expectedSalary?: number;
        noticePeriod?: string;
    };

    tags: string[];
    notes: string;

    order: number;
    createdBy: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const EngagementSchema = new Schema<IEngagement>({
    type: {
        type: String,
        enum: ['email', 'call', 'meeting', 'note', 'pitch_deck_view'],
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
    notes: {
        type: String,
        default: '',
    },
    outcome: {
        type: String,
    },
});

const LeadSchema = new Schema<ILead>(
    {
        workspaceId: {
            type: Schema.Types.ObjectId,
            ref: 'Workspace',
            required: true,
            index: true,
        },
        type: {
            type: String,
            enum: ['investor', 'sales', 'talent'],
            required: true,
        },
        name: {
            type: String,
            required: [true, 'Lead name is required'],
            trim: true,
        },
        email: {
            type: String,
            lowercase: true,
            trim: true,
        },
        company: {
            type: String,
            trim: true,
        },
        linkedinUrl: {
            type: String,
        },
        website: {
            type: String,
        },
        avatar: {
            type: String,
        },
        stage: {
            type: String,
            enum: ['prospecting', 'engagement', 'diligence', 'negotiation', 'closed_won', 'closed_lost'],
            default: 'prospecting',
        },
        score: {
            type: Number,
            min: 0,
            max: 100,
            default: 0,
        },
        scoreReasons: {
            strengths: [{ type: String }],
            concerns: [{ type: String }],
        },
        engagements: [EngagementSchema],
        lastContactedAt: {
            type: Date,
        },
        nextFollowUpDate: {
            type: Date,
        },
        metadata: {
            // Investor fields
            investorType: {
                type: String,
                enum: ['angel', 'vc', 'pe', 'family_office', 'corporate'],
            },
            checkSizeMin: { type: Number },
            checkSizeMax: { type: Number },
            investmentThesis: { type: String },
            portfolioCompanies: [{ type: String }],

            // Sales fields
            companySize: { type: String },
            budget: { type: Number },
            timeline: { type: String },
            decisionMaker: { type: Boolean },

            // Talent fields
            currentRole: { type: String },
            experience: { type: Number },
            skills: [{ type: String }],
            expectedSalary: { type: Number },
            noticePeriod: { type: String },
        },
        tags: [{
            type: String,
            trim: true,
        }],
        notes: {
            type: String,
            default: '',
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

// Compound indexes for efficient pipeline queries
LeadSchema.index({ workspaceId: 1, type: 1, stage: 1 });
LeadSchema.index({ workspaceId: 1, score: -1 });
LeadSchema.index({ workspaceId: 1, nextFollowUpDate: 1 });

const Lead: Model<ILead> = mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);

export default Lead;
