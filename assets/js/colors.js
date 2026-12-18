const colorMap = {
  green: "#64d583",
  blue: "#91a8f9",
  orange: "#ee955e",
  pink: "#ee92d7",
  purple: "#aa8ef0",
  yellow: "#f5d770",
  default: "#64d583",
};

/**
 * Gets the hex value for a named color, falling back to the default color.
 *
 * @param {string} colorName - The color name to look up.
 * @returns {string} The matching hex color or the default hex color.
 */
function stringToHex(colorName) {
  const color = colorMap[colorName];

  return color || colorMap.default;
}

/**
 * Finds the color name associated with a hex value.
 *
 * @param {string} hexValue - The hex color value to look up.
 * @returns {string|null} The matching color name, or null if none matches.
 */
function hexToString(hexValue) {
  const colorString = Object.keys(colorMap).find((key) => {
    return colorMap[key] === hexValue;
  });

  return colorString || null;
}

/**
 * Removes all color modifier classes from an element.
 *
 * @param {HTMLElement} element - The element whose color classes to remove.
 * @returns {void}
 */
function removeColorClasses(element) {
  [...element.classList].forEach((cls) => {
    if (cls.includes("_color_")) {
      element.classList.remove(cls);
    }
  });
}

export { stringToHex, hexToString, removeColorClasses };
