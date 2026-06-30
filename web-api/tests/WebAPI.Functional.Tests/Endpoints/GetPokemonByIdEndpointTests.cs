using System.Net;
using System.Text.Json;
using FluentAssertions;
using WebAPI.Features.GetPokemonById;
using WebAPI.Functional.Tests.Fixtures;
using Xunit;

namespace WebAPI.Functional.Tests.Endpoints;

public class GetPokemonByIdEndpointTests : BaseFunctionalTest
{
    private const string PokemonsRoute = "/api/v1/pokemons";

    private readonly HttpClient _client;

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    public GetPokemonByIdEndpointTests(FunctionCustomWebApplicationFactory webApplicationFactory)
        : base(webApplicationFactory)
    {
        _client = webApplicationFactory.CreateClient();
    }

    [Fact]
    public async Task GetPokemonById_WhenExists_ReturnsFullPokemon()
    {
        var response = await _client.GetAsync($"{PokemonsRoute}/6");

        response.StatusCode.Should().Be(HttpStatusCode.OK);

        var content = await response.Content.ReadAsStringAsync();
        var pokemon = JsonSerializer.Deserialize<PokemonResponse>(content, JsonOptions);

        pokemon.Should().NotBeNull();
        pokemon!.Id.Should().Be(6);
        pokemon.Name.Should().Be("charizard");
        pokemon.Types.Should().Contain("fire");
        pokemon.Abilities.Should().NotBeEmpty();
        pokemon.Generation.Should().Be("generation-i");
        pokemon.Stats.SpecialAttack.Should().BeGreaterThan(0);
        pokemon.Height.Should().BeGreaterThan(0);
        pokemon.Weight.Should().BeGreaterThan(0);
        pokemon.Description.Should().NotBeNullOrWhiteSpace();
        pokemon.SpriteUrl.Should().Contain("raw.githubusercontent.com");
    }

    [Fact]
    public async Task GetPokemonById_WhenNotFound_Returns404()
    {
        var response = await _client.GetAsync($"{PokemonsRoute}/999999");

        response.StatusCode.Should().Be(HttpStatusCode.NotFound);
    }
}
