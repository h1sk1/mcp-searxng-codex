class SimpleCache {
    cache = new Map();
    ttlMs;
    cleanupInterval = null;
    constructor(ttlMs = 60000, cleanupIntervalMs = 30000) {
        this.ttlMs = ttlMs;
        this.startCleanup(cleanupIntervalMs);
    }
    startCleanup(cleanupIntervalMs) {
        // Clean up expired entries every cleanupIntervalMs milliseconds (default 30s)
        this.cleanupInterval = setInterval(() => {
            this.cleanupExpired();
        }, cleanupIntervalMs);
    }
    cleanupExpired() {
        const now = Date.now();
        for (const [key, entry] of this.cache.entries()) {
            if (now - entry.timestamp > this.ttlMs) {
                this.cache.delete(key);
            }
        }
    }
    get(url) {
        const entry = this.cache.get(url);
        if (!entry) {
            return null;
        }
        // Check if expired
        if (Date.now() - entry.timestamp > this.ttlMs) {
            this.cache.delete(url);
            return null;
        }
        return entry;
    }
    set(url, htmlContent, markdownContent) {
        this.cache.set(url, {
            htmlContent,
            markdownContent,
            timestamp: Date.now()
        });
    }
    clear() {
        this.cache.clear();
    }
    destroy() {
        if (this.cleanupInterval) {
            clearInterval(this.cleanupInterval);
            this.cleanupInterval = null;
        }
        this.clear();
    }
    // Get cache statistics for debugging
    getStats() {
        const now = Date.now();
        const entries = Array.from(this.cache.entries()).map(([url, entry]) => ({
            url,
            age: now - entry.timestamp
        }));
        return {
            size: this.cache.size,
            entries
        };
    }
}
// Global cache instance
export const urlCache = new SimpleCache();
// Export for testing and cleanup
export { SimpleCache };
