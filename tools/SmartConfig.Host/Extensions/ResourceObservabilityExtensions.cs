namespace SmartConfig.Host.Extensions;

public static class ResourceObservabilityExtensions
{
    public static IResourceBuilder<ContainerResource> AddOTelCollectorResource(this IDistributedApplicationBuilder builder)
    {
        var resource = builder.AddContainer("otel-collector", "otel/opentelemetry-collector-contrib:latest")
            .WithBindMount("Volumes/Observability/otel-collector-config.yaml", "/etc/otelcol-contrib/config.yaml")
            .WithEndpoint(name: "grpc", port: 14317, targetPort: 4317, isProxied: false)
            .WithHttpEndpoint(name: "http", port: 14318, targetPort: 4318, isProxied: false)
            .WithArgs("--config", "/etc/otelcol-contrib/config.yaml");

        return resource;
    }

    public static IDistributedApplicationBuilder AddObservabilityResources(this IDistributedApplicationBuilder builder)
    {
        var prometheus = builder.AddContainer("prometheus", "prom/prometheus:latest")
            .WithBindMount("Volumes/Observability/prometheus.yml", "/etc/prometheus/prometheus.yml")
            .WithHttpEndpoint(name: "http", port: 9090, targetPort: 9090, isProxied: false)
            .WithArgs("--config.file=/etc/prometheus/prometheus.yml", "--web.enable-remote-write-receiver");

        var tempo = builder.AddContainer("tempo", "grafana/tempo:2.6.1")
            .WithBindMount("Volumes/Observability/tempo.yml", "/etc/tempo.yml")
            .WithHttpEndpoint(name: "http", port: 3200, targetPort: 3200, isProxied: false)
            .WithEndpoint(name: "otlp-grpc", port: 4319, targetPort: 4317, isProxied: false)
            .WithArgs("-config.file=/etc/tempo.yml");

        var loki = builder.AddContainer("loki", "grafana/loki:latest")
            .WithBindMount("Volumes/Observability/loki.yml", "/etc/loki/local-config.yaml")
            .WithHttpEndpoint(name: "http", port: 3100, targetPort: 3100, isProxied: false)
            .WithArgs("-config.file=/etc/loki/local-config.yaml");

        var otelCollector = builder.AddOTelCollectorResource()
            .WaitFor(prometheus)
            .WaitFor(tempo)
            .WaitFor(loki);

        var grafana = builder.AddContainer("grafana", "grafana/grafana:latest")
            .WithBindMount("Volumes/Observability/grafana-datasources.yml", "/etc/grafana/provisioning/datasources/datasources.yml")
            .WithEnvironment("GF_AUTH_ANONYMOUS_ENABLED", "true")
            .WithEnvironment("GF_AUTH_ANONYMOUS_ORG_ROLE", "Admin")
            .WithEnvironment("GF_AUTH_DISABLE_LOGIN_FORM", "true")
            .WithHttpEndpoint(name: "http", port: 3000, targetPort: 3000, isProxied: false)
            .WaitFor(prometheus)
            .WaitFor(tempo)
            .WaitFor(loki);

        return builder;
    }
}
