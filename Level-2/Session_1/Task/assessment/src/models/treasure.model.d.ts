import { Document } from "mongoose";
export interface ITreasure extends Document {
    name: string;
    category: string;
    value: number;
    description?: string;
}
export declare const Treasure: any;
//# sourceMappingURL=treasure.model.d.ts.map