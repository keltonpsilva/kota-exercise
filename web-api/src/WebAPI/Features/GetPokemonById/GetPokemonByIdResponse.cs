namespace WebAPI.Features.GetPokemonById;

public sealed record PokemonStatsResponse(
    int Hp,
    int Attack,
    int Defense,
    int SpecialAttack,
    int SpecialDefense,
    int Speed);

public sealed record PokemonResponse(
    int Id,
    string Name,
    IReadOnlyList<string> Types,
    IReadOnlyList<string> Abilities,
    string Generation,
    string SpriteUrl,
    PokemonStatsResponse Stats,
    int Height,
    int Weight,
    string Description);
