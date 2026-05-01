import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
    _id: mongoose.Types.ObjectId;
    email: string;
    name: string;
    image?: string;
    role: 'founder' | 'contributor' | 'advisor' | 'investor';
    isPremium: boolean;
    subscriptionId?: string;
    subscriptionStatus?: 'active' | 'cancelled' | 'expired';
    subscriptionEndDate?: Date;
    workspaces: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
        },
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
        },
        image: {
            type: String,
            default: '',
        },
        role: {
            type: String,
            enum: ['founder', 'contributor', 'advisor', 'investor'],
            default: 'founder',
        },
        isPremium: {
            type: Boolean,
            default: false,
        },
        subscriptionId: {
            type: String,
        },
        subscriptionStatus: {
            type: String,
            enum: ['active', 'cancelled', 'expired'],
        },
        subscriptionEndDate: {
            type: Date,
        },
        workspaces: [{
            type: Schema.Types.ObjectId,
            ref: 'Workspace',
        }],
    },
    {
        timestamps: true,
    }
);

// Indexes for faster queries
UserSchema.index({ email: 1 });
UserSchema.index({ workspaces: 1 });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
