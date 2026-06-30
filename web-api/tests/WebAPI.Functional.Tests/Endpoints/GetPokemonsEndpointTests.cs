using System.Net;
using System.Text.Json;
using FluentAssertions;
using SharedKernel.Contracts.Responses;
using WebAPI.Features.GetPokemons;
using WebAPI.Functional.Tests.Fixtures;
using Xunit;

namespace WebAPI.Functional.Tests.Endpoints;

public class GetPokemonsEndpointTests : BaseFunctionalTest
{
    private const string PokemonsRoute = "/api/v1/pokemons";

    private readonly HttpClient _client;

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    public GetPokemonsEndpointTests(FunctionCustomWebApplicationFactory webApplicationFactory)
        : base(webApplicationFactory)
    {
        _client = webApplicationFactory.CreateClient();
    }

    [Fact]
    public async Task GetPokemons_ReturnsFirstPage_WithSummaryResults()
    {
        var response = await _client.GetAsync(PokemonsRoute);

        response.StatusCode.Should().Be(HttpStatusCode.OK);

        var content = await response.Content.ReadAsStringAsync();
        var result = JsonSerializer.Deserialize<PagedResponse<PokemonSummaryResponse>>(content, JsonOptions);

        result.Should().NotBeNull();
        result!.Items.Should().NotBeEmpty();
        result.Items.Should().HaveCountLessThanOrEqualTo(12);
        result.Items.Should().AllSatisfy(item =>
        {
            item.Id.Should().BeGreaterThan(0);
            item.Name.Should().NotBeNullOrWhiteSpace();
            item.Types.Should().NotBeEmpty();
            item.SpriteUrl.Should().Contain("raw.githubusercontent.com");
        });
        result.Page.Should().Be(1);
        result.PageSize.Should().Be(12);
        result.Total.Should().BeGreaterThan(12);
        result.PageCount.Should().BeGreaterThan(1);
    }

    [Fact]
    public async Task GetPokemons_WhenFilteredByFireType_ReturnsOnlyFirePokemon()
    {
        var response = await _client.GetAsync($"{PokemonsRoute}?type=fire");

        response.StatusCode.Should().Be(HttpStatusCode.OK);

        var content = await response.Content.ReadAsStringAsync();
        var result = JsonSerializer.Deserialize<PagedResponse<PokemonSummaryResponse>>(content, JsonOptions);

        result.Should().NotBeNull();
        result!.Items.Should().NotBeEmpty();
        result.Items.Should().OnlyContain(pokemon => pokemon.Types.Contains("fire"));
        result.Total.Should().BeGreaterThan(0);
    }

    [Fact]
    public async Task GetPokemons_WhenSearchByName_ReturnsMatchingPokemon()
    {
        var response = await _client.GetAsync($"{PokemonsRoute}?search=char");

        response.StatusCode.Should().Be(HttpStatusCode.OK);

        var content = await response.Content.ReadAsStringAsync();
        var result = JsonSerializer.Deserialize<PagedResponse<PokemonSummaryResponse>>(content, JsonOptions);

        result.Should().NotBeNull();
        result!.Items.Should().NotBeEmpty();
        result.Items.Should().OnlyContain(pokemon =>
            pokemon.Name.Contains("char", StringComparison.OrdinalIgnoreCase));
    }
}
