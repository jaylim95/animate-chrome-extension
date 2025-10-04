# Image Animator Chrome Extension

A Chrome extension that automatically converts static images on any webpage into animated videos using an AI animation API.

## Features

- 🎬 Converts static images (JPG, JPEG, PNG) to animated videos
- 🚀 One-click activation from browser toolbar
- 🎨 Preserves original image styling and dimensions
- ♻️ Auto-play and loop videos seamlessly
- 📊 Real-time processing status and console logging

## How It Works

1. Scans the current webpage for all `<img>` tags
2. Filters images to only process JPG, JPEG, and PNG formats
3. Sends each image URL to the animation API
4. Replaces successfully animated images with `<video>` elements
5. Skips images that are still processing or encounter errors

## Installation

### Option 1: Install from Source

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/yourusername/image-animator-extension.git
   cd image-animator-extension
   ```

2. **Create icon files** (required by Chrome)
   
   Add three icon files to the extension folder:
   - `icon16.png` (16x16 pixels)
   - `icon48.png` (48x48 pixels)
   - `icon128.png` (128x128 pixels)
   
   You can use any simple icon or create placeholder images.

3. **Load the extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable **Developer mode** (toggle in top-right corner)
   - Click **Load unpacked**
   - Select the extension folder

### Option 2: Developer Setup

If you're developing or modifying the extension:

1. Make your changes to the source files
2. Go to `chrome://extensions/`
3. Click the **Reload** button on the extension card to apply changes

## Usage

1. **Navigate** to any webpage with images
2. **Click** the Image Animator extension icon in your Chrome toolbar
3. **Click** the "Animate" button in the popup
4. **Wait** for the processing to complete (status updates shown in popup)
5. **View** your animated images!

## File Structure

```
image-animator-extension/
├── manifest.json       # Extension configuration
├── popup.html         # Extension popup UI
├── popup.js           # Main logic and API integration
├── icon16.png         # Extension icon (16x16)
├── icon48.png         # Extension icon (48x48)
├── icon128.png        # Extension icon (128x128)
└── README.md          # This file
```

## API Integration

The extension integrates with the animation API endpoint:

```
POST https://animate-website-xi.vercel.app/api/webhooks/convert
Content-Type: application/json

{
  "imageUrl": "https://example.com/image.jpg"
}
```

### API Response Handling

**Success Response:**
```json
{
  "videoUrl": "https://example.com/video.mp4"
}
```

**Processing Response:**
```json
{
  "status": "submitted",
  "message": "Video generation started"
}
```

Images with a "submitted" status are skipped and remain as static images.

## Supported Image Formats

- ✅ JPG / JPEG
- ✅ PNG
- ❌ GIF (skipped)
- ❌ SVG (skipped)
- ❌ WebP (skipped)
- ❌ Data URIs (skipped)

## Troubleshooting

### Extension not working?

1. **Check the console**: Open DevTools (F12) and look for error messages
2. **Verify API**: Ensure the animation API endpoint is accessible
3. **Check permissions**: Make sure the extension has access to the current tab
4. **Reload extension**: Go to `chrome://extensions/` and click reload

### Images not animating?

- Verify images are in JPG, JPEG, or PNG format
- Check if the API returned a valid video URL
- Some images may still be processing (status: "submitted")
- Review console logs for specific error messages

## Development

### Prerequisites

- Google Chrome (or Chromium-based browser)
- Basic understanding of Chrome Extension APIs
- Access to the animation API endpoint

### Making Changes

1. Edit the source files (`manifest.json`, `popup.html`, `popup.js`)
2. Go to `chrome://extensions/`
3. Click the reload button on your extension
4. Test your changes

### Debug Mode

Open the browser console (F12) to see detailed logs:
- Total images found
- Processing progress
- API responses
- Success/error messages

## Permissions

This extension requires:
- `activeTab`: To access and modify the current webpage
- `scripting`: To inject the animation script into pages

## Privacy

- No data is collected or stored by this extension
- Image URLs are only sent to the specified animation API
- No tracking or analytics

## License

MIT License - feel free to use and modify as needed.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Note**: This extension requires an active animation API endpoint. Make sure the API is running and accessible before using the extension.
