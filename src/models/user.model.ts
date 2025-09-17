import mongoose from "mongoose";

interface IUser {
    userid: string;
    phoneNumber: {
        phoneNum: string;
        isVerified: boolean;
    };
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    address?: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        landmark: string;
    };
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new mongoose.Schema<IUser>(
    {
        userid: {
            type: String,
            required: [true, "User ID is required"],
            unique: true, // Creates index automatically
            trim: true,
            minlength: [3, "User ID must be at least 3 characters long"],
            maxlength: [50, "User ID cannot exceed 50 characters"],
        },
        phoneNumber: {
            phoneNum: {
                type: String,
                required: [true, "Phone number is required"],
                unique: true, // Creates index automatically
                trim: true,
                validate: {
                    validator: function (v: string) {
                        return /^[\+]?[1-9][\d]{0,15}$/.test(v); // Basic international phone format
                    },
                    message: "Please enter a valid phone number",
                },
            },
            isVerified: {
                type: Boolean,
                default: false,
            }
        },
        firstName: {
            type: String,
            required: [true, "First name is required"],
            trim: true,
            minlength: [2, "First name must be at least 2 characters long"],
            maxlength: [50, "First name cannot exceed 50 characters"],
        },
        lastName: {
            type: String,
            required: [true, "Last name is required"],
            trim: true,
            minlength: [2, "Last name must be at least 2 characters long"],
            maxlength: [50, "Last name cannot exceed 50 characters"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true, // Creates index automatically
            lowercase: true,
            trim: true,
            validate: {
                validator: function (v: string) {
                    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
                },
                message: "Please enter a valid email address",
            },
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [8, "Password must be at least 8 characters long"],
        },
        address: {
            street: { type: String, trim: true },
            city: { type: String, trim: true },
            state: { type: String, trim: true },
            zipCode: { type: String, trim: true },
            landmark: { type: String, trim: true },
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    }
);

const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
