import mongoose, {Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

// TODO: userSchema
//   name:     String, required
//   email:    String, required, unique
//   password: String, required
//   role:     String, enum ["user","admin"], default "user"

const userSchema = new Schema<IUser>(
  {
    name : {
      type :String,
      required:true,

    },
    email : {
      type :String,
      required : true,
    },
    password : {
      type :String,
      require:true,
    },
    role : {
      type : String,
      required : true,
      enum : ["user","admin"],
      default: "user",
    }

    
  }
)
export const User = mongoose.model<IUser>("User", userSchema);
