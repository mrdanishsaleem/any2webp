# any2webp

> Batch convert images (recursive) to WebP — no limits.

A fast, open-source command-line tool for converting images to WebP format. Supports batch processing with parallel conversion, recursive directory scanning, and multiple input formats.

## Features

- 🚀 **Fast batch conversion** with parallel processing
- 📁 **Recursive directory scanning** - processes entire folder structures
- 🎨 **Multiple input formats** - JPG, PNG, TIFF, BMP, GIF, AVIF, HEIC, and more
- ⚙️ **Configurable quality** - adjust compression quality (0-100)
- 🔒 **Lossless mode** - optional lossless WebP encoding
- 🔄 **Smart overwrite** - skip existing files by default
- 📊 **Progress indicators** - visual feedback during conversion
- 💪 **No limits** - process as many images as you need

## Installation

### Prerequisites

- Node.js 18+ (ES modules support required)

### Install globally

```bash
npm install -g any2webp
```

### Install locally

```bash
npm install any2webp
```

Then run with `npx any2webp` or add to your `package.json` scripts.

## Usage

### Basic Usage

Convert a single image:

```bash
any2webp -i input.jpg -o output/
```

Convert all images in a directory:

```bash
any2webp -i ./photos -o ./webp-photos
```

### Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--input` | `-i` | Input file or folder (required) | - |
| `--output` | `-o` | Output folder (required) | - |
| `--quality` | `-q` | Quality 0–100 | `80` |
| `--lossless` | - | Use lossless WebP encoding | `false` |
| `--concurrency` | `-c` | Number of concurrent jobs | CPU count |
| `--overwrite` | - | Overwrite existing .webp files | `false` |

### Examples

**Convert with custom quality:**

```bash
any2webp -i ./images -o ./output -q 90
```

**Lossless conversion:**

```bash
any2webp -i ./photos -o ./webp-photos --lossless
```

**Control concurrency (useful for large batches):**

```bash
any2webp -i ./images -o ./output -c 4
```

**Overwrite existing files:**

```bash
any2webp -i ./images -o ./output --overwrite
```

**Convert a single file:**

```bash
any2webp -i photo.jpg -o ./output
```

## Supported Formats

### Input Formats
- JPEG (`.jpg`, `.jpeg`)
- PNG (`.png`)
- TIFF (`.tif`, `.tiff`)
- BMP (`.bmp`)
- GIF (`.gif`)
- AVIF (`.avif`)
- HEIC (`.heic`)
- WebP (`.webp`)

### Output Format
- WebP (`.webp`)

## How It Works

1. **Scans** the input path (file or directory) recursively
2. **Finds** all supported image files
3. **Converts** them to WebP format in parallel
4. **Preserves** directory structure in the output folder
5. **Skips** existing files (unless `--overwrite` is used)

## Performance

- Uses `sharp` for fast image processing
- Parallel conversion with configurable concurrency
- Default concurrency matches your CPU core count
- Sequential read mode for better memory efficiency

## License

MIT License - see [LICENSE](LICENSE) file for details.

Copyright (c) 2025 Danish Saleem

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## Author

Danish Saleem

