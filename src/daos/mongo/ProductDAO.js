
import ProductModel from '../models/Product.js'; // Esquema de Mongoose

class ProductDAO {
    async getAll() {
        return await ProductModel.find({});
    }

    async getById(pid) {
        return await ProductModel.findById(pid);
    }

    async create(productData) {
        return await ProductModel.create(productData);
    }

    async update(pid, updateData) {
        return await ProductModel.findByIdAndUpdate(pid, updateData, { new: true });
    }

    async delete(pid) {
        return await ProductModel.findByIdAndDelete(pid);
    }
}

export default new ProductDAO(); // Una instancia para exportar