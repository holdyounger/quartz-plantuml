# quartz-plantuml

PlantUML diagram rendering plugin for Quartz v5.

## Features

- Renders ` ```plantuml ` and ` ```puml ` code blocks
- Handles Hexo-style `{% plantuml %}...{% endplantuml %}` tags
- Server-side rendering via PlantUML server (configurable)

## Installation

Add to your `quartz.config.yaml`:

```yaml
plugins:
  - source: github:quartz-plugins/quartz-plantuml
    enabled: true
    options:
      server: https://www.plantuml.com/plantuml
      format: svg
    order: 36
```

## Options

| Option | Default | Description |
|--------|---------|-------------|
| `server` | `https://www.plantuml.com/plantuml` | PlantUML server URL |
| `format` | `svg` | Output format (`svg` or `png`) |
