namespace SharedKernel.Domain;

public sealed class Pokemon
{
    public int Id { get; set; }

    public string Name { get; set; }

    public List<string> Types { get; set; } = [];

    public List<string> Abilities { get; set; } = [];

    public string Generation { get; set; }

    public string SpriteUrl => $"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{Id}.png";
}
