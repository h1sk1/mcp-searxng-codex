function isEnabled(value) {
    return value === "true";
}
function parseCsv(value) {
    return (value || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
}
export function getHttpSecurityConfig() {
    const harden = isEnabled(process.env.MCP_HTTP_HARDEN);
    const authToken = process.env.MCP_HTTP_AUTH_TOKEN;
    const allowedOrigins = parseCsv(process.env.MCP_HTTP_ALLOWED_ORIGINS);
    const allowedHosts = parseCsv(process.env.MCP_HTTP_ALLOWED_HOSTS);
    return {
        harden,
        requireAuth: harden,
        authToken,
        restrictOrigins: harden,
        allowedOrigins,
        enableDnsRebindingProtection: harden,
        allowedHosts: allowedHosts.length > 0 ? allowedHosts : ["127.0.0.1", "localhost"],
        exposeFullConfig: isEnabled(process.env.MCP_HTTP_EXPOSE_FULL_CONFIG),
        allowPrivateUrls: isEnabled(process.env.MCP_HTTP_ALLOW_PRIVATE_URLS),
    };
}
export function validateHttpSecurityConfig(config) {
    if (!config.harden) {
        return;
    }
    if (!config.authToken) {
        throw new Error("MCP_HTTP_HARDEN=true requires MCP_HTTP_AUTH_TOKEN to be set.");
    }
    if (config.allowedOrigins.length === 0) {
        throw new Error("MCP_HTTP_HARDEN=true requires MCP_HTTP_ALLOWED_ORIGINS to be set.");
    }
}
export function isRequestAuthorized(headerValue, config) {
    if (!config.requireAuth) {
        return true;
    }
    return headerValue === `Bearer ${config.authToken}` || headerValue === config.authToken;
}
export function isOriginAllowed(origin, config) {
    if (!config.restrictOrigins) {
        return true;
    }
    if (!origin) {
        return true;
    }
    return config.allowedOrigins.includes(origin);
}
