import { ref } from "vue";

function extractId(url) {
  const match = url.match(/playlist\/([a-zA-Z0-9]+)/);
  return match ? match[1] : "";
}

const saved = localStorage.getItem("remindme_playlist");

export const playlistUrl = ref(saved || "");
export const playlistId = ref(saved ? extractId(saved) : "");

export function setPlaylistUrl(url) {
  playlistUrl.value = url;
  playlistId.value = extractId(url);
  localStorage.setItem("remindme_playlist", url);
}

export function clearPlaylist() {
  playlistUrl.value = "";
  playlistId.value = "";
  localStorage.removeItem("remindme_playlist");
}