# Miesto lenktynės – vietinė 3D privatumo versija

- 3D scena piešiama tiesiogiai WebGL API; nėra Three.js, Leaflet ar kitų išorinių bibliotekų.
- Pašalintas GPS, geolocation, analitika, reklamos ir išorinės API.
- Nėra `fetch`, XHR, WebSocket, EventSource ar išorinių URL.
- Žemėlapio pasirinkimo ekranas yra scheminis ir veikia lokaliai.
- 3D miesto aplinka generuojama procedūriškai pačiame įrenginyje. Tai nėra tikslus OSM Židikų pastatų / kelių duomenų atkūrimas.
- Gyvenviečių sąrašas yra nedidelis statinis prototipas, ne visas Lietuvos registras.
- Šiame pakete nėra Service Worker.

Atkreipk dėmesį: jeigu šį ZIP įkelsi į interneto svetainę, svetainės serveris vis tiek matys įprastus ryšio metaduomenis (pvz., IP adresą). Pats žaidimo puslapio kodas neturi tinklo užklausų.
