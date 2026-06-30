using Ardalis.ApiEndpoints;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using WebAPI.Infrastructure.Persistence;
using WebAPI.Services.PokeApi;

namespace WebAPI.Features.GetPokemonById;

public class GetPokemonByIdEndpoint(
    AppDbContext dbContext,
    IPokeApiClient pokeApiClient,
    IMemoryCache memoryCache) : EndpointBaseAsync
    .WithRequest<GetPokemonByIdRequest>
    .WithActionResult<PokemonResponse>
{
    private static readonly TimeSpan CacheDuration = TimeSpan.FromHours(24);

    [HttpGet($"{ApiRoutes.ProkemonRoute}/{{id:int}}")]
    [Tags($"{nameof(GetPokemonById)}")]
    public override async Task<ActionResult<PokemonResponse>> HandleAsync(
        GetPokemonByIdRequest request,
        CancellationToken cancellationToken = new())
    {
        var cacheKey = $"pokemon-detail:{request.Id}";

        if (memoryCache.TryGetValue(cacheKey, out PokemonResponse cachedResponse))
        {
            return Ok(cachedResponse);
        }

        var pokemon = await dbContext.Pokemons
            .AsNoTracking()
            .FirstOrDefaultAsync(entry => entry.Id == request.Id, cancellationToken);

        if (pokemon is null)
        {
            return NotFound();
        }

        var detail = await pokeApiClient.GetPokemonDetailAsync(request.Id, cancellationToken);

        var response = new PokemonResponse(
            pokemon.Id,
            pokemon.Name,
            pokemon.Types,
            pokemon.Abilities,
            pokemon.Generation,
            pokemon.SpriteUrl,
            new PokemonStatsResponse(
                detail.Hp,
                detail.Attack,
                detail.Defense,
                detail.SpecialAttack,
                detail.SpecialDefense,
                detail.Speed),
            detail.Height,
            detail.Weight,
            detail.Description);

        memoryCache.Set(cacheKey, response, CacheDuration);

        return Ok(response);
    }
}
