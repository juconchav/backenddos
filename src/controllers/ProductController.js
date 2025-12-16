
import ProductService from '../services/ProductService.js';

class ProductController {
    async getProducts(req, res) {
        try {
            const products = await ProductService.getAllProducts();
            res.status(200).json({ status: 'success', payload: products });
        } catch (error) {
            res.status(500).json({ status: 'error', message: error.message });
        }
    }

    async createProduct(req, res) {
        try {
            const newProduct = await ProductService.createNewProduct(req.body);
            res.status(201).json({ status: 'success', payload: newProduct });
        } catch (error) {
            res.status(400).json({ status: 'error', message: error.message });
        }
    }
}

export default new ProductController();