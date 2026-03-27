import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/setup-backend';
    
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (error) {
    console.error('Error disconnecting from MongoDB:', error);
  }
};

/**
 * Get database connection status
 */
export const getDBStatus = () => {
  const state = mongoose.connection.readyState;
  const stateLabel = mongoose.connection.readyState === 1 ? 'connected' : 
                    mongoose.connection.readyState === 2 ? 'connecting' :
                    mongoose.connection.readyState === 3 ? 'disconnecting' : 'disconnected';
  
  return {
    isConnected: state === 1,
    stateLabel,
    state
  };
};

export { connectDB, disconnectDB };
