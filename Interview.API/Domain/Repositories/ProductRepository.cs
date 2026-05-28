using Microsoft.EntityFrameworkCore;
using Domain.Datas;
using Domain.Models.SQL;

namespace Domain.Repositories.Sql;

public interface IProductRepository
{
    Task<Product?> GetByIdAsync(int id);
    Task<int> CreateAsync(Product product);
    Task<List<Product>> GetAllAsync();
    Task<int> DeleteByIdAsync(int id);
}

public class ProductRepository : IProductRepository
{
    private readonly AppDbContext _dbContext;

    public ProductRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<Product?> GetByIdAsync(int id)
    {
        return await _dbContext.Products.FirstOrDefaultAsync(product => product.Id == id);
    }

    public async Task<int> CreateAsync(Product product)
    {
        await _dbContext.Products.AddAsync(product);
        await _dbContext.SaveChangesAsync();

        return product.Id;
    }

    public async Task<List<Product>> GetAllAsync()
    {
        return await _dbContext.Products.ToListAsync();
    }

    public async Task<int> DeleteByIdAsync(int id)
    {
        return await _dbContext.Products.Where(product => product.Id == id).ExecuteDeleteAsync();
    }
}