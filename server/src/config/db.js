import mongoose from 'mongoose'


async function connectDB() {
   try {
      const connect = await mongoose.connect(process.env.MONGODB_URI)
      console.log(`MongoDB connected:${connect.connection.host}`)
   } catch (error) {
      console.error('Failed to start the server', error.message)
      process.exit(1)
   }
}

export default connectDB