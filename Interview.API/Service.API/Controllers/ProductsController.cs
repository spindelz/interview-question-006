using Domain.Dtos.Request.V1_0;
using Domain.Helpers.V1_0;
using Domain.Services.V1_0;
using Microsoft.AspNetCore.Mvc;

namespace Service.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;

    public ProductsController(IProductService productService)
    {
        _productService = productService;
    }

    [HttpGet("list")]
    public async Task<ApiResponse> GetProductListAsync()
    {
        var result = await _productService.GetAllAsync();
        return new ApiResponse(true, StatusCodes.Status200OK, result);
    }

    [HttpPost]
    public async Task<ApiResponse> CreateProductAsync(ProductRequestDto request)
    {
        var result = await _productService.CreateAsync(request);
        return new ApiResponse(true, StatusCodes.Status200OK, result);
    }

    [HttpDelete("{id}")]
    public async Task<ApiResponse> DeleteProductAsync(int id)
    {
        var result = await _productService.DeleteByIdAsync(id);
        return new ApiResponse(true, StatusCodes.Status200OK, result);
    }
}
