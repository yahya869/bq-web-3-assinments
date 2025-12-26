import mongoose from 'mongoose';

export async function connectDB() {
    try {
        mongoose.connect(process.env.MONGO_URI as string)
        useNewUrlParser:true
        useUnifiedTopology:true
        console.log('MongoDB successfully cerated')
    } catch (err) {
        console.error('MongoDB connection error:',err)
    }
}
