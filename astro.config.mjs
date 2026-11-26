// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
	// host: true binds IPv4 too, so http://localhost:4322 opens on Windows.
	// Port 4322 so it can run next to Oh KAY Gamers (4321).
	server: { host: true, port: 4322 },
});
