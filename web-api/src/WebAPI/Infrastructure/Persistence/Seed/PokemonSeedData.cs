using System.Reflection;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using SharedKernel.Domain;

namespace WebAPI.Infrastructure.Persistence.Seed;

internal static class PokemonSeedData
{
    private const string ResourceName = "WebAPI.Infrastructure.Persistence.Seed.PokemonSeed.json";

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    public static void Seed(DbContext context)
    {
        if (context.Set<Pokemon>().Any())
        {
            return;
        }

        context.Set<Pokemon>().AddRange(Load());
        context.SaveChanges();
    }

    public static async Task SeedAsync(DbContext context, CancellationToken cancellationToken)
    {
        if (await context.Set<Pokemon>().AnyAsync(cancellationToken))
        {
            return;
        }

        await context.Set<Pokemon>().AddRangeAsync(Load(), cancellationToken);
        await context.SaveChangesAsync(cancellationToken);
    }

    private static List<Pokemon> Load()
    {
        var assembly = Assembly.GetExecutingAssembly();

        using var stream = assembly.GetManifestResourceStream(ResourceName)
            ?? throw new InvalidOperationException($"Embedded resource '{ResourceName}' was not found.");

        return JsonSerializer.Deserialize<List<Pokemon>>(stream, JsonOptions)
            ?? throw new InvalidOperationException("Failed to deserialize Pokemon seed data.");
    }
}
