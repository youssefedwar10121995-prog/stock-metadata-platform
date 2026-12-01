# Backup and restore
- Original v14 file (193,504 bytes): `backup/stock-metadata-193504-original.html`, sha256 `2021d469725138ae9b55027e5f808b1254cd2a9cd1adba8be814c3bdef0fbe98` (`backup/SHA256SUMS`). Check: `sha256sum -c backup/SHA256SUMS`.
- The live site (github.io/stock-metadata) and the old project folder were not changed.
- Keep this whole zip as the v15 backup; keep a second copy somewhere else (a private repo, or cloud storage).
- Restore: unzip, `node build.mjs`, publish `dist/`. To go back to the original, publish the backed-up html as index.html.
- User data (results, keys) lives in each browser; use the app's backup/restore in Settings to move it. Clearing browser data deletes it.
