import ProductRepository from '../repositories/ProductRepository.js';

class ProductService {
    async getAllProducts() {
        // Lógica de negocio: Aplicar filtros predeterminados o cacheo
        return await ProductRepository.getProducts();
    }

    async createNewProduct(productData) {
        // Lógica de negocio: verificar que el producto tenga un código único
        if (!productData.code) {
            throw new Error('El producto debe tener un código.');
        }
        return await ProductRepository.createProduct(productData);
    }
    // ... otros métodos a implementar
}

export default new ProductService();