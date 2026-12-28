# AI Performance Study

This repository is a curated collection of materials related to AI, high-performance computing (HPC), and system architecture. It includes presentations, diagrams, notes, and articles on various topics from GPU architecture to performance laws.

**🌐 Browse this project at:** [https://the-dsvolk.github.io/ai-perf/](https://the-dsvolk.github.io/ai-perf/)

## Page styling

All pages share one light theme from `assets/`: `site.css` (tokens and blocks), `site.js` (top bar and footer) and `mermaid-config.js` (diagram theme). Each page sets its section with `<html data-section="perf|training|optim|infra|cuda|pytorch|profiling">`, which picks the accent colour.

Tailwind classes are compiled into the static `assets/tw.css` (no CDN). After adding or changing Tailwind classes in any page, rebuild it (needs Node):

```sh
scripts/build-css.sh
```

## Author

- [Dmitry Volkov](https://github.com/the-dsvolk)

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details. 