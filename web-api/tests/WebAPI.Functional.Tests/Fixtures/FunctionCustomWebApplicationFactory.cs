using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Testcontainers.PostgreSql;
using WebAPI.Infrastructure.Extensions;
using WebAPI.Infrastructure.Persistence;
using WebAPI.Services.PokeApi;
using Xunit;

namespace WebAPI.Functional.Tests.Fixtures;

public class FunctionCustomWebApplicationFactory : WebApplicationFactory<Program>, IAsyncLifetime
{
    private readonly PostgreSqlContainer _dbContainer = new PostgreSqlBuilder("postgres:15.1")
        .WithDatabase("postgres")
        .WithUsername("postgres")
        .WithPassword("postgres")
        .Build();

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureTestServices(services =>
        {
            services.RemoveAll(typeof(DbContextOptions<AppDbContext>));
            services.AddDbContext<AppDbContext>(options =>
                options.ConfigureAppDbContext(_dbContainer.GetConnectionString()));

            services.RemoveAll(typeof(IPokeApiClient));
            services.AddSingleton<IPokeApiClient, FakePokeApiClient>();
        });

        builder.ConfigureAppConfiguration((_, configurationBuilder) =>
        {
            configurationBuilder.AddInMemoryCollection(new Dictionary<string, string>
            {
                ["ConnectionStrings:DefaultConnection"] = _dbContainer.GetConnectionString()
            });
        });

        builder.UseEnvironment("Test");
    }

    public async Task InitializeAsync()
    {
        await _dbContainer.StartAsync();
    }

    public new async Task DisposeAsync()
    {
        await _dbContainer.StopAsync();
    }
}

internal sealed class FakePokeApiClient : IPokeApiClient
{
    public Task<PokemonDetailData> GetPokemonDetailAsync(int id, CancellationToken cancellationToken = default)
    {
        if (id == 6)
        {
            return Task.FromResult(new PokemonDetailData(
                78,
                84,
                78,
                109,
                85,
                100,
                17,
                905,
                "It spits fire that is hot enough to melt boulders. It may cause forest fires by blowing flames."));
        }

        return Task.FromResult(new PokemonDetailData(
            50,
            50,
            50,
            50,
            50,
            50,
            10,
            100,
            "A mysterious pokemon."));
    }
}
