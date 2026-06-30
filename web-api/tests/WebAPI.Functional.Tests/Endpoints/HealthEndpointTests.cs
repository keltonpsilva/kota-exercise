using FluentAssertions;
using WebAPI.Functional.Tests.Fixtures;
using Xunit;

namespace WebAPI.Functional.Tests.Endpoints;

public class HealthEndpointTests : BaseFunctionalTest
{
    private readonly HttpClient _client;

    public HealthEndpointTests(FunctionCustomWebApplicationFactory webApplicationFactory) : base(webApplicationFactory)
    {
        _client = webApplicationFactory.CreateClient();
    }

    [Fact]
    public async Task Health_When_Should()
    {
        // Assert

        // Act
        var response = await _client.GetAsync("/health");

        // Arrange
        response.IsSuccessStatusCode.Should().BeTrue();
    }
}