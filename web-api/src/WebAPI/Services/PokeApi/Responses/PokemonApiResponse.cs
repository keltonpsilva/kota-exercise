namespace WebAPI.Services.PokeApi.Responses;

public sealed record PokemonApiResponse(int Height, int Weight, List<PokemonStat> Stats);

public sealed record PokemonStat(int BaseStat, StatInfo Stat);

public sealed record StatInfo(string Name);

