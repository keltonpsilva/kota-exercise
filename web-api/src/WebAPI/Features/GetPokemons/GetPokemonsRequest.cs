using FluentValidation;

namespace WebAPI.Features.GetPokemons;

public sealed record GetPokemonsRequest
{
    public string Search { get; init; }

    public string Type { get; init; }

    public string Ability { get; init; }

    public string Generation { get; init; }

    public int Page { get; init; } = 1;

    public int PageSize { get; init; } = 12;
}


internal sealed class GetPokemonsRequestValidator : AbstractValidator<GetPokemonsRequest>
{
    public GetPokemonsRequestValidator()
    {
        RuleFor(request => request.Page)
            .GreaterThanOrEqualTo(1);

        RuleFor(request => request.PageSize)
            .InclusiveBetween(1, 100);
    }
}