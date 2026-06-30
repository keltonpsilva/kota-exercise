using System.Text.Json.Serialization;
using FluentValidation;
using FluentValidation.AspNetCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using OpenTelemetry.Exporter;
using OpenTelemetry.Logs;
using OpenTelemetry.Metrics;
using OpenTelemetry.Resources;
using OpenTelemetry.Trace;
using SharedKernel.AppSettings;
using WebAPI.Infrastructure.Persistence;
using WebAPI.Services.PokeApi;

namespace WebAPI.Infrastructure.Extensions;

internal static class WebApplicationBuilderExtensions
{
    public static WebApplicationBuilder ConfigureApplicationBuilder(this WebApplicationBuilder builder)
    {
        // Add services to the container.
        builder.Services.AddControllers()
            .AddJsonOptions(options =>
            {
                options.JsonSerializerOptions.Converters.Add(
                    new JsonStringEnumConverter());
            });

        builder.Services.AddValidatorsFromAssemblyContaining<Program>(includeInternalTypes: true);
        builder.Services.AddFluentValidationAutoValidation();

        builder.Services.AddHttpContextAccessor();
        builder.Services.AddMemoryCache();
        builder.Services.AddCors(options =>
        {
            options.AddDefaultPolicy(policy =>
            {
                policy.AllowAnyOrigin()
                    .AllowAnyHeader()
                    .AllowAnyMethod();
            });
        });

        // Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
        builder.Services.AddOpenApi();

        builder.Services.AddHealthChecks()
            .AddDbContextCheck<AppDbContext>();

        builder.Services.AddAuthorization();

        builder.Services.AddDbContext<AppDbContext>(options =>
            options.ConfigureAppDbContext(builder.Configuration.GetConnectionString("DefaultConnection")));

        builder.Services.Scan(scan => scan
            .FromAssemblyOf<Program>()
            .AddClasses()
            .AsMatchingInterface()
            .WithScopedLifetime());

        builder.Services.AddHttpClient<IPokeApiClient, PokeApiClient>(client =>
        {
            client.BaseAddress = new Uri("https://pokeapi.co/api/v2/");
            client.Timeout = TimeSpan.FromSeconds(30);
        });

        var betterstackSettings =
            builder.Configuration.GetSection(nameof(BetterstackSettings)).Get<BetterstackSettings>();
        var environment = builder.Environment.EnvironmentName;

        builder.Services.AddOpenTelemetry()
            .ConfigureResource(r => r
                .AddService("kota-exercise-api")
                .AddAttributes(new Dictionary<string, object>
                {
                    ["Environment"] = environment,
                })
                .AddAzureAppServiceDetector()
            )
            .WithTracing(tracing =>
                {
                    tracing
                        .AddAspNetCoreInstrumentation(p =>
                        {
                            p.Filter = context =>
                            {
                                var method = context.Request.Method;
                                if (string.Equals(method, "OPTIONS", StringComparison.OrdinalIgnoreCase))
                                {
                                    return false;
                                }

                                var path = context.Request.Path.Value;
                                return string.IsNullOrWhiteSpace(path) switch
                                {
                                    false when path.Contains("health", StringComparison.OrdinalIgnoreCase) => false,
                                    false when string.Equals(method, "GET", StringComparison.OrdinalIgnoreCase) &&
                                               path.StartsWith("/scalar", StringComparison.OrdinalIgnoreCase) => false,
                                    _ => true
                                };
                            };
                        })
                        .AddHttpClientInstrumentation()
                        .AddEntityFrameworkCoreInstrumentation()
                        .AddNpgsql()
                        .AddOtlpExporter(options =>
                        {
                            options.Endpoint = new Uri($"https://{betterstackSettings.IngestingHost}/v1/traces");
                            options.Protocol = OtlpExportProtocol.HttpProtobuf;
                            options.Headers = $"Authorization=Bearer {betterstackSettings.SourceToken}";
                        });
                }
            )
            .WithMetrics(metrics =>
                {
                    metrics
                        .AddRuntimeInstrumentation()
                        .AddAspNetCoreInstrumentation()
                        .AddHttpClientInstrumentation()
                        .AddNpgsqlInstrumentation()
                        .AddOtlpExporter(options =>
                        {
                            options.Endpoint = new Uri($"https://{betterstackSettings.IngestingHost}/v1/metrics");
                            options.Protocol = OtlpExportProtocol.HttpProtobuf;
                            options.Headers = $"Authorization=Bearer {betterstackSettings.SourceToken}";
                        });
                }
            );

        builder.Logging.AddOpenTelemetry(logging =>
        {
            logging.IncludeFormattedMessage = true;
            logging.IncludeScopes = true;
            //logging.SetResourceBuilder(ResourceBuilder.CreateDefault().AddAzureAppServiceDetector());

            logging.AddOtlpExporter(options =>
            {
                options.Endpoint = new Uri($"https://{betterstackSettings.IngestingHost}/v1/logs");
                options.Protocol = OtlpExportProtocol.HttpProtobuf;
                options.Headers = $"Authorization=Bearer {betterstackSettings.SourceToken}";
            });
        });

        return builder;
    }
}