using AutoMapper;
using Domain.Dtos.Request.V1_0;
using Domain.Dtos.Response.V1_0;
using Domain.Models.SQL;

namespace Domain.Helpers.V1_0;

public class ProductMappingProfile : Profile
{
    public ProductMappingProfile()
    {
        CreateMap<Product, ProductResponseDto>();
        CreateMap<ProductRequestDto, Product>();
    }
}
