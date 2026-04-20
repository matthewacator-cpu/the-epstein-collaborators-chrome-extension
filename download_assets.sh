#!/usr/bin/env bash
set -euo pipefail

mkdir -p assets

download_logo() {
    local filename="$1"
    local url="$2"
    local target="assets/${filename}"
    local tmp="${target}.tmp"

    printf 'Downloading %s...\n' "$filename"
    curl \
        --fail \
        --location \
        --silent \
        --show-error \
        --user-agent "truth-lens-asset-refresh/2.1 (+https://github.com/matthewacator-cpu/the-epstein-collaborators-chrome-extension)" \
        --output "$tmp" \
        "$url"

    if ! file "$tmp" | grep -q "PNG image data"; then
        printf 'Refusing to replace %s: downloaded file is not a PNG.\n' "$filename" >&2
        rm -f "$tmp"
        return 1
    fi

    mv "$tmp" "$target"
}

download_logo "blackstone.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Blackstone_Logo.svg/1200px-Blackstone_Logo.svg.png"
download_logo "citigroup.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Citigroup_logo.svg/1200px-Citigroup_logo.svg.png"
download_logo "peabody_energy.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Peabody_Energy_Logo.svg/1200px-Peabody_Energy_Logo.svg.png"
download_logo "goldman_sachs.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Goldman_Sachs.svg/1200px-Goldman_Sachs.svg.png"
download_logo "blackrock.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/BlackRock_logo.svg/1200px-BlackRock_logo.svg.png"
download_logo "lockheed_martin.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Lockheed_Martin_logo.svg/1200px-Lockheed_Martin_logo.svg.png"
download_logo "nvidia.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_logo.svg/1200px-Nvidia_logo.svg.png"
download_logo "alphabet.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Alphabet_Inc_Logo_2015.svg/1200px-Alphabet_Inc_Logo_2015.svg.png"
download_logo "visa.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/1200px-Visa_Inc._logo.svg.png"
download_logo "valero.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Valero_Energy_logo.svg/1200px-Valero_Energy_logo.svg.png"
download_logo "koch_industries.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Koch_Industries_logo.svg/1200px-Koch_Industries_logo.svg.png"
download_logo "club_for_growth.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Club_for_Growth_logo.svg/1200px-Club_for_Growth_logo.svg.png"
download_logo "firstenergy.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/FirstEnergy_logo.svg/1200px-FirstEnergy_logo.svg.png"
download_logo "dominion_energy.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Dominion_Energy_logo.svg/1200px-Dominion_Energy_logo.svg.png"
download_logo "duke_energy.png" "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Duke_Energy_logo.svg/1200px-Duke_Energy_logo.svg.png"

printf 'Logo assets downloaded and validated.\n'
