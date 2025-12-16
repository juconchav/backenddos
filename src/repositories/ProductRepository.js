import ProductDAO from '../daos/mongo/ProductDAO.js';

class ProductRepository {
    async getProducts() {
        return await ProductDAO.getAll();
    }

    async getProductById(id) {
        return await ProductDAO.getById(id);
    }

    async createProduct(productData) {
        return await ProductDAO.create(productData);
    }
    // ... otros métodos
}

export default new ProductRepository();