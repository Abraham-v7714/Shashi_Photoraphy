import mongoose from "mongoose";

export interface IInquiry extends mongoose.Document {
  name: string;
  email: string;
  date?: string;
  serviceType: string;
  message: string;
  createdAt: Date;
}

const InquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide a name."],
    maxlength: [60, "Name cannot be more than 60 characters"],
  },
  email: {
    type: String,
    required: [true, "Please provide an email address."],
    maxlength: [100, "Email cannot be more than 100 characters"],
  },
  date: {
    type: String,
    required: false,
  },
  serviceType: {
    type: String,
    required: [true, "Please specify the type of service."],
  },
  message: {
    type: String,
    required: [true, "Please provide a message details."],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);
