namespace WebAPI.Services.PokeApi;

public sealed record PokemonDetailData(
    int Hp,
    int Attack,
    int Defense,
    int SpecialAttack,
    int SpecialDefense,
    int Speed,
    int Height,
    int Weight,
    string Description);

public interface IPokeApiClient
{
    Task<PokemonDetailData> GetPokemonDetailAsync(int id, CancellationToken cancellationToken = default);
}
