Confidentialité — TimeTools

Éditeur : Mr-Aurevo-X · Produit : TimeTools

TimeTools convertit les horodatages et fait tourner chrono, minuteries et Pomodoro sur votre ordinateur. Pas de compte, pas de statistiques, pas de télémétrie, pas de rapport de plantage. Mr-Aurevo-X n'a aucun serveur et ne reçoit rien de l'app.

1. Réseau
Une seule requête automatique, et seulement si « Vérifier les nouvelles versions sur GitHub » est activé dans À propos (activé par défaut) : environ une seconde après le démarrage, GET https://api.github.com/repos/Mr-Aurevo-X/TimeTools/releases/latest. GitHub (Microsoft) reçoit votre adresse IP et un en-tête User-Agent avec le nom et la version de l'app (TimeTools-Updater/<version> (+https://github.com/Mr-Aurevo-X/TimeTools)). Rien de ce que vous tapez, aucun identifiant.
Décochez l'option dans À propos : TimeTools ne fait alors plus aucune requête de lui-même.
Les horodatages saisis et vos minuteries ne sont jamais envoyés.
Liens cliqués, ouverts dans votre navigateur et soumis à la politique de ces sites : « Ouvrir sur GitHub » (github.com), « Discord » (discord.com). « Dons crypto » n'ouvre rien : l'adresse choisie est copiée dans le presse-papiers.

2. Ce qui est enregistré sur ce PC
- Langue et choix de vérification des versions (fichier partagé avec les autres apps Mr-Aurevo-X ; TimeTools y lit aussi la couleur d'accent et le thème) : %LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json
- Version ignorée dans le bandeau de mise à jour : %LOCALAPPDATA%\Mr-Aurevo-X\timetools-settings.json
- Cache du moteur WebView2 : %LOCALAPPDATA%\be.mraurevo.timetools\
- Valeur ou adresse copiée : le presse-papiers Windows
Minuteries, tours et réglages Pomodoro restent en mémoire et disparaissent à la fermeture. La section « Chemins locaux » d'À propos liste ces emplacements.

3. Tout effacer
1) Désinstaller TimeTools (Paramètres Windows › Applications).
2) Supprimer %LOCALAPPDATA%\be.mraurevo.timetools\ et %LOCALAPPDATA%\Mr-Aurevo-X\timetools-settings.json.
3) Supprimer %LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json seulement si aucune autre app Mr-Aurevo-X ne l'utilise.

4. Contact
https://github.com/Mr-Aurevo-X/TimeTools/issues (public) ; failles de sécurité : SECURITY.md (privé).
