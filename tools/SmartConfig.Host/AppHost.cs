using DotNetEnv;
using Projects;
using SmartConfig.Host.Extensions;


Env.Load(Path.Combine(Directory.GetCurrentDirectory(), ".env.local")); // HIDDEN SECRETS
var builder = DistributedApplication.CreateBuilder(args);

// Databases
var dbs = builder.AddDatabaseResources();

// Observability
// Aspire automatically injects OTEL_EXPORTER_OTLP_* to all resources pointing to the Aspire dashboard.
// DOTNET_DASHBOARD_OTLP_EXPORT_ENDPOINT in launchSettings.json then forwards that telemetry to the OTel
// Collector, which fans it out to Grafana (Prometheus / Tempo / Loki).
builder.AddObservabilityResources();

// RabbitMq
var rabbitMq = builder.AddRabbitMqResource();

// Data Migration
var migration = builder.AddProject<SmartConfig_Migration>("migration")
    .WithReference(dbs.SmartConfigDb)
    .WithReference(dbs.SchedulerDb)
    .WaitFor(dbs.SmartConfigDb)
    .WaitFor(dbs.SchedulerDb);

// Backend
var api = builder.AddProject<SmartConfig_Api>("api")
    .WithReference(dbs.SmartConfigDb)
    .WaitFor(rabbitMq)
    .WaitForCompletion(migration);

// Scheduler
if (bool.Parse(builder.Configuration["SmartConfig:Clients:Scheduler"] ?? "false"))
    builder.AddProject<SmartConfig_Scheduler>("scheduler")
        .WaitFor(rabbitMq)
        .WithReference(dbs.SchedulerDb)
        .WaitForCompletion(migration);

// AI
var aiResources = builder.AddAiResources(api);

// Frontends (next.js, angular, react and blazor)
builder.AddFrontendResources(api, aiResources);

builder.Build().Run();
