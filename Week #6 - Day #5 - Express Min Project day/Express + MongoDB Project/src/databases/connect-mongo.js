import mongoose from 'mongoose';

export async function connectMongo(mongoUrl) {
  if (!mongoUrl) {
    throw new Error('Mongo connection URL is required');
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(mongoUrl, {
    autoIndex: true,
    maxPoolSize: 10
  });

  return mongoose.connection;
}
