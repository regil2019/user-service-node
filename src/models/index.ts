import sequelize from '../config/database';
import User from './user';

const syncModels = async (): Promise<void> => {
  try {
    await sequelize.sync({ force: false });
    console.log('Models synchronized successfully');
  } catch (error) {
    console.error('Error synchronizing models:', error);
    throw error;
  }
};

export {
  sequelize,
  User,
  syncModels
};

export default {
  sequelize,
  User,
  syncModels
};