using Microsoft.AspNetCore.Mvc;

namespace WebAPI.Features.GetPokemonById;

public sealed class GetPokemonByIdRequest
{
    [FromRoute]
    public int Id { get; init; }
}
