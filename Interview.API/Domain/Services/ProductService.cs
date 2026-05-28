using AutoMapper;
using Domain.Dtos.Request.V1_0;
using Domain.Dtos.Response.V1_0;
using Domain.Models.SQL;
using Domain.Repositories.Sql;
using Domain.Helpers.V1_0;

namespace Domain.Services.V1_0
{
    public interface IProductService
    {
        Task<int> CreateAsync(ProductRequestDto request);
        Task<int> DeleteByIdAsync(int id);
        Task<List<ProductResponseDto>> GetAllAsync();
    }

    public class ProductService : IProductService
    {
        private readonly IProductRepository _productRepository;
        private readonly IMapper _mapper;

        public ProductService(IProductRepository productRepository, IMapper mapper)
        {
            _productRepository = productRepository;
            _mapper = mapper;
        }

        public async Task<List<ProductResponseDto>> GetAllAsync()
        {
            var products = await _productRepository.GetAllAsync();
            return _mapper.Map<List<ProductResponseDto>>(products);
        }

        public async Task<int> CreateAsync(ProductRequestDto request)
        {
            var product = _mapper.Map<Product>(request);
            EnsureProductCodeExists(product);

            return await _productRepository.CreateAsync(product);
        }
        
        public async Task<int> DeleteByIdAsync(int id)
        {
            var existingProduct = await _productRepository.GetByIdAsync(id);
            if (existingProduct == null)
            {
                throw new Exception("Product not found.");
            }

            return await _productRepository.DeleteByIdAsync(id);
        }

        private static void EnsureProductCodeExists(Product product)
        {
            if (string.IsNullOrWhiteSpace(product.ProductCode))
            {
                throw new Exception("Product code is required.");
            }
        }
    }


}
