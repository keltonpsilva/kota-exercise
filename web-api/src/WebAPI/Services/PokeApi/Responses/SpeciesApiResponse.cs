namespace WebAPI.Services.PokeApi.Responses;

public sealed record SpeciesApiResponse(List<FlavorTextEntry> FlavorTextEntries);

public sealed record FlavorTextEntry(string FlavorText, LanguageInfo Language);

public sealed record LanguageInfo(string Name);