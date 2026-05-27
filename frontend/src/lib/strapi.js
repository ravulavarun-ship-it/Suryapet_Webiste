export const STRAPI_URL =
    import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

function unwrapStrapiEntity(entity) {
    return entity?.attributes || entity;
}

export function getStrapiMediaUrl(media, format = "large") {
    const file = unwrapStrapiEntity(media);
    const url = file?.formats?.[format]?.url || file?.url;

    if (!url) return null;

    return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}

export function getStrapiMediaItems(media) {
    const value = media?.data ?? media;

    if (!value) return [];

    return Array.isArray(value) ? value : [value];
}

export function getStrapiText(entity, key) {
    return unwrapStrapiEntity(entity)?.[key];
}
