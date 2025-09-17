import mongoose from 'mongoose'
import { Connection } from 'mongoose'

const connectDB = async ():Promise<Connection> => {
    const MongoDB_URI = process.env.MONGO_DB_URI as string
    if (!MongoDB_URI) {
        throw new Error('MongoDB URI is not defined in environment variables')
    }
    if (mongoose.connection) {
        console.log('MongoDB is already connected')
        return mongoose.connection
    }
    try {
        await mongoose.connect(MongoDB_URI, {
            bufferCommands: true,
        })
        console.log('MongoDB connected successfully')
        
        return mongoose.connection
    } catch (error) {
        console.error('Error connecting to MongoDB:', error)
        throw error
    }
}

export default connectDB