
/* Portfolio Internationalization Engine */

(() => {

    const STORAGE_KEY = "portfolio-language";

    const DEFAULT_LANGUAGE = "en";

    let language = DEFAULT_LANGUAGE;

    /* Recover visitor preference */

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved === "en" || saved === "es") {
            language = saved;
        }

    } catch (error) {

        language = DEFAULT_LANGUAGE;

    }

    /* Translate static page content */

    function applyLanguage() {

        document.documentElement.lang = language;

        document.querySelectorAll("[data-es]")
            .forEach(element => {

                if (!element.hasAttribute("data-en")) {

                    element.dataset.en =
                        element.textContent.trim();

                }

                element.textContent =
                    language === "es"

                        ? element.dataset.es

                        : element.dataset.en;

            });

        /* Update language selector */

        document.querySelectorAll("[data-language]")
            .forEach(button => {

                const active =
                    button.dataset.language === language;

                button.classList.toggle("active", active);

                button.setAttribute("aria-pressed", active);

            });

        /* Update language-specific notices */

        document.querySelectorAll("[data-language-only]")
            .forEach(element => {

                element.hidden =
                    element.dataset.languageOnly !== language;

            });

        /* Update dynamic charts and interactive components */

        document.dispatchEvent(

            new CustomEvent("portfolio:languagechange", {

                detail: { language }

            })

        );

    }

    /* Change and save language */

    function setLanguage(value) {

        if (value !== "es" && value !== "en") {
            return;
        }

        language = value;

        try {

            localStorage.setItem(
                STORAGE_KEY,
                language
            );

        } catch (error) {

            // Translation remains available without storage.

        }

        applyLanguage();

    }

    /* Translation helper for dynamic content */

    function translate(english, spanish) {

        return language === "es"

            ? spanish

            : english;

    }

    /* Shared interface for all portfolio projects */

    window.PortfolioLanguage = {

        get: () => language,

        set: setLanguage,

        t: translate,

        refresh: applyLanguage

    };

    /* Handle language selectors */

    document.addEventListener("click", event => {

        const button =
            event.target.closest("[data-language]");

        if (button) {

            setLanguage(button.dataset.language);

        }

    });

    /* Initialize language on page load */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            applyLanguage
        );

    } else {

        applyLanguage();

    }

})();
