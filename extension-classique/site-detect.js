// Deezer Classique : signale au site Classique (application web) que
// l'extension est installée, pour qu'il ne propose pas de l'installer.
document.documentElement.dataset.dzClassiqueExt = chrome.runtime.getManifest().version;
