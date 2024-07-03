/** Camel letters case to Kebab case */
export function camelToKebab(str) {
  if (str != str.toLowerCase()) str = str.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
  return str;
}
