using Microsoft.EntityFrameworkCore;
using SharedKernel.Domain;

namespace WebAPI.Infrastructure.Persistence;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Pokemon> Pokemons => Set<Pokemon>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Pokemon>(entity =>
        {
            entity.HasKey(pokemon => pokemon.Id);

            entity.Property(pokemon => pokemon.Id)
                .ValueGeneratedNever();

            entity.Property(pokemon => pokemon.Name)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(pokemon => pokemon.Types)
                .IsRequired();

            entity.Property(pokemon => pokemon.Abilities)
                .IsRequired();

            entity.Property(pokemon => pokemon.Generation)
                .IsRequired()
                .HasMaxLength(50);

            entity.HasIndex(pokemon => pokemon.Generation);
            entity.HasIndex(pokemon => pokemon.Name);
        });
    }
}
