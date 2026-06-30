using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;
using WebAPI.Infrastructure.Persistence;

namespace WebAPI.Infrastructure.Extensions;

internal static class WebApplicationExtensions
{
    public static async Task<WebApplication> ConfigurePipeline(this WebApplication app)
    {
        // Configure the HTTP request pipeline.
        if (!app.Environment.IsStaging() && !app.Environment.IsProduction())
        {
            using var scope = app.Services.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            await db.Database.MigrateAsync();
        }

        if (!app.Environment.IsProduction())
        {
            app.MapOpenApi().AllowAnonymous();
            app.MapScalarApiReference(options => options
                    .AddPreferredSecuritySchemes("Bearer")
                    .AddHttpAuthentication("Bearer", _ => { })
                    .EnablePersistentAuthentication())
                .AllowAnonymous();
        }

        app.UseHttpsRedirection();
        app.UseCors();

        app.UseAuthentication();
        app.UseAuthorization();

        app.MapControllers()
            //.RequireAuthorization()
            ;

        app.MapHealthChecks("/health");

        return app;
    }
}