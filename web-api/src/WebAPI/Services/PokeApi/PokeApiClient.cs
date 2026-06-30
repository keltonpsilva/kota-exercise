using System.Text.Json;
using System.Text.RegularExpressions;
using WebAPI.Services.PokeApi.Responses;

namespace WebAPI.Services.PokeApi;

public sealed class PokeApiClient(HttpClient httpClient) : IPokeApiClient
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower,
        PropertyNameCaseInsensitive = true
    };

    public async Task<PokemonDetailData> GetPokemonDetailAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var pokemon = await GetFromJsonWithRetryAsync<PokemonApiResponse>($"pokemon/{id}", cancellationToken);
        var species = await GetFromJsonWithRetryAsync<SpeciesApiResponse>($"pokemon-species/{id}", cancellationToken);

        var statsByName = pokemon.Stats.ToDictionary(
            stat => stat.Stat.Name,
            stat => stat.BaseStat,
            StringComparer.OrdinalIgnoreCase);

        return new PokemonDetailData(
            statsByName.GetValueOrDefault("hp"),
            statsByName.GetValueOrDefault("attack"),
            statsByName.GetValueOrDefault("defense"),
            statsByName.GetValueOrDefault("special-attack"),
            statsByName.GetValueOrDefault("special-defense"),
            statsByName.GetValueOrDefault("speed"),
            pokemon.Height,
            pokemon.Weight,
            ExtractEnglishDescription(species));
    }

    private async Task<T> GetFromJsonWithRetryAsync<T>(string path, CancellationToken cancellationToken)
    {
        const int maxAttempts = 5;

        for (var attempt = 1; attempt <= maxAttempts; attempt++)
        {
            try
            {
                var result = await httpClient.GetFromJsonAsync<T>(path, JsonOptions, cancellationToken);
                return result ?? throw new InvalidOperationException($"PokeAPI returned null for {path}.");
            }
            catch (HttpRequestException) when (attempt < maxAttempts)
            {
                await Task.Delay(TimeSpan.FromSeconds(Math.Pow(2, attempt)), cancellationToken);
            }
        }

        throw new InvalidOperationException($"Failed to fetch PokeAPI resource at {path}.");
    }

    private static string ExtractEnglishDescription(SpeciesApiResponse species)
    {
        foreach (var entry in species.FlavorTextEntries)
        {
            if (!string.Equals(entry.Language.Name, "en", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            return Regex.Replace(entry.FlavorText ?? string.Empty, @"\s+", " ").Trim();
        }

        return string.Empty;
    }
}
