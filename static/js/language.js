/**
 * Smart Language Detection and Switching
 * Detects user's preferred language based on browser settings and location
 */

(function() {
    'use strict';

    // Configuration
    const DEFAULT_LANGUAGE = 'en';
    const SUPPORTED_LANGUAGES = ['en', 'fr'];
    // Prefixed, as every key of the site (see templates/base.html).
    const STORAGE_KEY = 'maxgfr:lang-preference';
    // sessionStorage: "the language just picked could not be stored".
    const NOTICE_KEY = 'maxgfr:lang-not-kept';

    // A brief, polite word when a choice could not be stored (storage full or
    // blocked): 'theme' or 'lang', worded per page language in templates/base.html.
    // Defined here because this is the first site-wide script; script.js uses it too.
    window.siteNotice = function (kind) {
        const notice = document.getElementById('site-notice');
        const message = notice && notice.dataset[kind + 'Msg'];
        if (!message) return;
        notice.textContent = message;
        notice.classList.add('is-shown');
        clearTimeout(window.siteNotice.timer);
        window.siteNotice.timer = setTimeout(() => {
            notice.classList.remove('is-shown');
            window.siteNotice.timer = setTimeout(() => { notice.textContent = ''; }, 300);
        }, 6000);
    };

    function showPendingNotice() {
        try {
            if (sessionStorage.getItem(NOTICE_KEY) === null) return;
            sessionStorage.removeItem(NOTICE_KEY);
        } catch (e) {
            return;
        }
        window.siteNotice('lang');
    }

    // Storage may be full or blocked (private mode, another app on the origin
    // filled the quota): reads give null, writes report whether they stuck.
    function readPreference() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            return null;
        }
    }

    function storePreference(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
            return localStorage.getItem(STORAGE_KEY) === lang;
        } catch (e) {
            return false;
        }
    }

    /**
     * Get browser language with fallback to userLanguage (IE)
     */
    function getBrowserLanguage() {
        return navigator.language || navigator.userLanguage || 'en';
    }

    /**
     * Get browser languages list (most preferred first)
     */
    function getBrowserLanguages() {
        if (navigator.languages) {
            return navigator.languages;
        }
        return [getBrowserLanguage()];
    }

    /**
     * Normalize language code to 2-letter ISO code
     */
    function normalizeLanguage(lang) {
        if (!lang) return null;
        // Extract primary language subtag (e.g., 'en-US' -> 'en')
        const primaryLang = lang.split('-')[0].toLowerCase();
        return SUPPORTED_LANGUAGES.includes(primaryLang) ? primaryLang : null;
    }

    /**
     * Detect preferred language based on browser settings
     */
    function detectPreferredLanguage() {
        // Check localStorage first (user's explicit preference)
        const storedPref = readPreference();
        if (storedPref && SUPPORTED_LANGUAGES.includes(storedPref)) {
            return storedPref;
        }

        // Check browser languages in order of preference
        const browserLanguages = getBrowserLanguages();
        for (const lang of browserLanguages) {
            const normalized = normalizeLanguage(lang);
            if (normalized) {
                return normalized;
            }
        }

        // Fallback to default language (English)
        return DEFAULT_LANGUAGE;
    }

    /**
     * Check if current path is English
     */
    function isEnglishPath(path) {
        return path.startsWith('/en/') || path === '/en';
    }

    /**
     * Convert path to English version
     */
    function toEnglishPath(path) {
        if (path === '/' || path === '' || path === '/index.html') {
            return '/en/';
        }
        return '/en' + path;
    }

    /**
     * Convert path to French version
     */
    function toFrenchPath(path) {
        if (path === '/en/' || path === '/en') {
            return '/';
        }
        return path.replace('/en/', '/');
    }

    /**
     * Offer the other language to a first-time visitor whose browser prefers it.
     *
     * The page used to send them there by itself. A crawler browses in English, so
     * it never saw a French page, home page included; and a link shared in one
     * language opened in another.
     */
    function offerOtherLanguage() {
        const offer = document.getElementById('lang-offer');
        if (!offer || readPreference() !== null) return;

        const currentPath = window.location.pathname;
        const preferredLang = detectPreferredLanguage();
        if (preferredLang === (isEnglishPath(currentPath) ? 'en' : 'fr')) return;

        const link = offer.querySelector('a');
        link.href = preferredLang === 'en' ? toEnglishPath(currentPath) : toFrenchPath(currentPath);
        link.addEventListener('click', () => storePreference(preferredLang));
        offer.hidden = false;
    }

    /**
     * The link to the other language. It works by itself; this only remembers the choice.
     */
    function initLanguageLink() {
        const link = document.getElementById('lang-link');
        if (!link) return;

        link.addEventListener('click', function (e) {
            if (storePreference(link.dataset.lang)) return;
            // It cannot be kept: say so on the next page (flagged in sessionStorage),
            // or here before leaving when even that is refused.
            try {
                sessionStorage.setItem(NOTICE_KEY, '1');
            } catch (err) {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
                e.preventDefault();
                window.siteNotice('lang');
                setTimeout(function () { window.location.href = link.href; }, 2500);
            }
        });
    }

    /**
     * Initialize language detection on page load
     */
    function init() {
        // Before or after the DOM is ready, whichever comes first
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', offerOtherLanguage);
            document.addEventListener('DOMContentLoaded', initLanguageLink);
            document.addEventListener('DOMContentLoaded', showPendingNotice);
        } else {
            offerOtherLanguage();
            initLanguageLink();
            showPendingNotice();
        }
    }

    // Auto-initialize
    init();

    // Export functions for use in templates
    window.LanguageDetector = {
        detectPreferredLanguage,
        isEnglishPath,
        toEnglishPath,
        toFrenchPath,
        initLanguageLink
    };
})();
