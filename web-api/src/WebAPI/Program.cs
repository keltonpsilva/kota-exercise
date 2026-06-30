using WebAPI.Infrastructure.Extensions;

var builder = WebApplication.CreateBuilder(args);

builder.ConfigureApplicationBuilder();

var app = builder.Build();

await app.ConfigurePipeline();

app.Run();

public partial class Program;