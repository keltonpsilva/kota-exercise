using Ardalis.ApiEndpoints;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SharedKernel.Contracts.Responses;
using SharedKernel.Domain;
using WebAPI.Infrastructure.Persistence;

namespace WebAPI.Features.GetPokemons;

public class GetPokemonsEndpoint(AppDbContext dbContext) : EndpointBaseAsync
    .WithRequest<GetPokemonsRequest>
    .WithActionResult<PagedResponse<PokemonSummaryResponse>>
{
    [HttpGet($"{ApiRoutes.ProkemonRoute}")]
    [Tags($"{nameof(GetPokemons)}")]
    public override async Task<ActionResult<PagedResponse<PokemonSummaryResponse>>> HandleAsync(
        [FromQuery] GetPokemonsRequest request,
        CancellationToken cancellationToken = new())
    {
        var query = ApplyFilters(dbContext.Pokemons.AsQueryable(), request);

        var total = await query.CountAsync(cancellationToken);
        var pageSize = request.PageSize;
        var pageCount = Math.Max(1, (int)Math.Ceiling(total / (double)pageSize));
        var safePage = Math.Min(Math.Max(request.Page, 1), pageCount);

        var items = await query
            .OrderBy(pokemon => pokemon.Id)
            .Skip((safePage - 1) * pageSize)
            .Take(pageSize)
            .Select(pokemon => new PokemonSummaryResponse(
                pokemon.Id,
                pokemon.Name,
                pokemon.Types,
                pokemon.SpriteUrl))
            .ToListAsync(cancellationToken);

        return Ok(new PagedResponse<PokemonSummaryResponse>(items, total, safePage, pageSize, pageCount));
    }

    private static IQueryable<Pokemon> ApplyFilters(IQueryable<Pokemon> query, GetPokemonsRequest request)
    {
        if (!string.IsNullOrWhiteSpace(request.Search))
        {
            var search = $"%{request.Search.Trim()}%";
            query = query.Where(pokemon => EF.Functions.ILike(pokemon.Name, search));
        }

        if (!string.IsNullOrWhiteSpace(request.Type) &&
            !string.Equals(request.Type, "all", StringComparison.OrdinalIgnoreCase))
        {
            var type = request.Type.Trim().ToLowerInvariant();
            query = query.Where(pokemon => pokemon.Types.Contains(type));
        }

        if (!string.IsNullOrWhiteSpace(request.Ability) &&
            !string.Equals(request.Ability, "all", StringComparison.OrdinalIgnoreCase))
        {
            var ability = request.Ability.Trim().ToLowerInvariant();
            query = query.Where(pokemon => pokemon.Abilities.Contains(ability));
        }

        if (!string.IsNullOrWhiteSpace(request.Generation) &&
            !string.Equals(request.Generation, "all", StringComparison.OrdinalIgnoreCase))
        {
            var generation = request.Generation.Trim().ToLowerInvariant();
            query = query.Where(pokemon => pokemon.Generation == generation);
        }

        return query;
    }
}
