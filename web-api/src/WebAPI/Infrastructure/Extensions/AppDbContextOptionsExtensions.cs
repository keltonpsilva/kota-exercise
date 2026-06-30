using Microsoft.EntityFrameworkCore;
using WebAPI.Infrastructure.Persistence.Seed;

namespace WebAPI.Infrastructure.Extensions;

public static class AppDbContextOptionsExtensions
{
    public static DbContextOptionsBuilder ConfigureAppDbContext(
        this DbContextOptionsBuilder options,
        string connectionString)
    {
        return options
            .UseNpgsql(connectionString)
            .UseSeeding((context, _) => PokemonSeedData.Seed(context))
            .UseAsyncSeeding((context, _, cancellationToken) =>
                PokemonSeedData.SeedAsync(context, cancellationToken));
    }
}
