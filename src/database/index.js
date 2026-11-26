import { Sequelize } from 'sequelize';
import Category from '../app/models/Category.js';
import Product from '../app/models/Product.js';
import User from '../app/models/User.js';
import databaseConfig from '../config/database.cjs';
import mongoose from 'mongoose';

const models = [User, Product, Category];

class Database {
    constructor() {
        this.init();
    }

    init() {
        this.connection = new Sequelize(databaseConfig);

        models
            .map((model) => model.init(this.connection))
            .map(
                (model) => model.associate && model.associate(this.connection.models),
            );
    }

    async mongo() {
        this.mongooseConnection = await mongoose.connect(process.env.MONGO_URL);
        console.log('MongoDB conectado com sucesso!');
    }
}

export default new Database();