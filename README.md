# Minimal PCF Control

A minimal PowerApps Component Framework (PCF) control demonstrating a custom TextBadge component.

## Overview

This project contains a simple PCF control (`TextBadgeControl`) that displays text in a styled badge format. It serves as a minimal example for building and deploying custom controls in Power Apps.

## Control Details

- **Namespace:** Contoso
- **Control Name:** TextBadgeControl
- **Version:** 0.0.1
- **Type:** Virtual control

## Features

- Displays text in a styled badge with:
  - Rounded corners
  - Gray background
  - Bold text
  - Responsive padding
  - Border styling
- Uses React 16.14.0 for rendering
- Single bound property for label text

## Project Structure

```
CustomControlsDemo_1_0_0_1/
├── Controls/
│   └── demo_Contoso.TextBadgeControl/
│       ├── control.js              # Control implementation
│       └── ControlManifest.xml     # Control manifest definition
├── [Content_Types].xml
├── customizations.xml
├── solution.xml
└── README.md
```

## Control Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| labelValue | SingleLine.Text | Yes | The text to display in the badge |

## Usage

1. Import the solution into your Power Apps environment
2. Add the control to a form or canvas app
3. Bind the `labelValue` property to a text field
4. The text will display as a styled badge

## Development

This control is built using the PCF framework and can be modified by:
1. Editing `control.js` to change the control behavior or styling
2. Updating `ControlManifest.xml` to modify properties or metadata
3. Rebuilding and repackaging the solution

## License

This is a demonstration project for educational purposes.