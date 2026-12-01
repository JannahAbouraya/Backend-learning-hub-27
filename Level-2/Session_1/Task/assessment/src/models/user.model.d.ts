import { Document } from "mongoose";
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: "user" | "admin";
}
export declare const User: any;
//# sourceMappingURL=user.model.d.ts.map