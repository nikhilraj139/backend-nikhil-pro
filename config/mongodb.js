import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // Set up event listener for successful connection
        mongoose.connection.on('connected', () => {
            console.log("DB Connected (event)");
        });

        // Attempt to connect to the database
        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log("DB Connected (ecommerce)");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1); // Exit the process with failure
    }
};

export default connectDB;
