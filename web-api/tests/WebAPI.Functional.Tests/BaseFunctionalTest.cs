using Microsoft.Extensions.DependencyInjection;
using WebAPI.Functional.Tests.Fixtures;
using Xunit;

namespace WebAPI.Functional.Tests;

public abstract class BaseFunctionalTest : IClassFixture<FunctionCustomWebApplicationFactory>
{
    protected readonly HttpClient HttpClient;

    // protected readonly IHouseMottoDbContext DbContext;

    protected BaseFunctionalTest(FunctionCustomWebApplicationFactory webApplicationFactory)
    {
        IServiceScope serviceScope = webApplicationFactory.Services.CreateScope();

        // Sender = serviceScope.ServiceProvider.GetRequiredService<ISender>();
        // DbContext = serviceScope.ServiceProvider.GetRequiredService<IHouseMottoDbContext>();

        HttpClient = webApplicationFactory.CreateClient();
    }


}