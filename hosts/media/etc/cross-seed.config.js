"use strict";

// Modèle de première installation : copié vers /config/cross-seed/config.js
// uniquement si ce fichier n'existe pas. Remplacer les <...> (clés Prowlarr/*arr,
// mot de passe Hydra) à la main, la config réelle reste hors du dépôt.
module.exports = {

    // --- CONNEXION PROWLARR (un indexeur par ligne : numéro dans l'URL Prowlarr) ---
    torznab: [
        "http://gluetun:9696/27/api?apikey=<PROWLARR_API_KEY>", // C411
        "http://gluetun:9696/30/api?apikey=<PROWLARR_API_KEY>", // GEMINI
        "http://gluetun:9696/12/api?apikey=<PROWLARR_API_KEY>", // TORRENTLEECH
        "http://gluetun:9696/38/api?apikey=<PROWLARR_API_KEY>", // CRAZYSPIRITS
        "http://gluetun:9696/36/api?apikey=<PROWLARR_API_KEY>", // V3X
        "http://gluetun:9696/35/api?apikey=<PROWLARR_API_KEY>", // DRAUPNIRR
    ],

    // --- CONNEXIONS ARRS ---
    radarr: ["http://radarr:7878?apikey=<RADARR_API_KEY>"],
    sonarr: ["http://sonarr:8989?apikey=<SONARR_API_KEY>"],

    // --- CLIENT TORRENT (Hydra via shim qBittorrent, port 8199 dans le réseau de gluetun-hydra) ---
    torrentClients: ["qbittorrent:http://<USER>:<HYDRA_API_KEY>@gluetun-hydra:8199"],
    action: "inject",

    // --- ORGANISATION ---
    addIndexerTag: true,
    linkCategory: "cross-seed", // injections dans la catégorie 'cross-seed' (routée sur Hoard dans Hydra)
    searchLimit: 900,

    // --- RECHERCHE & MATCHING ---
    skipRecheck: true,
    outputDir: null,
    ignoreTitles: true,
    searchCadence: "1 day",
    excludeRecentSearch: "7 days",
    excludeOlder: "30 days",
    maxDataDepth: 3,
    flatLinking: true,

    // --- RÉPERTOIRES SOURCES ---
    dataDirs: [
        "/HDD1/media/Films",
        "/HDD1/media/Series"
    ],

    // --- LINKING ---
    linkType: "hardlink",
    linkDirs: ["/HDD1/downloads/cross-seed"],

    matchMode: "flexible",          // matching malgré le renommage Radarr/Sonarr
    fuzzySizeThreshold: 0.02,       // tolérance de taille 2 % max
    snatchTimeout: "1 minute",
    searchTimeout: "3 minutes",

    // --- FILTRES ---
    includeNonVideos: true,
    includeSingleEpisodes: true,
};
