const { sequelize } = require('../config/database');
const User = require('./User');
const Task = require('./Task');

// Define associations
User.hasMany(Task, {
  foreignKey: 'userId',
  as: 'tasks',
  onDelete: 'CASCADE'
});

Task.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

const models = {
  User,
  Task,
  sequelize
};

// Sync database
const syncDatabase = async (force = false) => {
  try {
    await sequelize.sync({ force });
    console.log(`Database synchronized successfully${force ? ' (forced)' : ''}.`);
  } catch (error) {
    console.error('Error synchronizing database:', error);
    throw error;
  }
};

module.exports = {
  ...models,
  syncDatabase
};