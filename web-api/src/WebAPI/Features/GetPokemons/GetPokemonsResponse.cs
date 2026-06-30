namespace WebAPI.Features.GetPokemons;

public sealed record PokemonSummaryResponse(
    int Id,
    string Name,
    IReadOnlyList<string> Types,
    string SpriteUrl);
