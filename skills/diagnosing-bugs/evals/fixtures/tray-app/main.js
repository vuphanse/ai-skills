const { app, Tray, Menu, powerMonitor, nativeImage } = require("electron");
const path = require("path");

let tray = null;

function createTray() {
	const icon = nativeImage.createFromPath(path.join(__dirname, "assets", "iconTemplate.png"));
	tray = new Tray(icon);
	tray.setContextMenu(Menu.buildFromTemplate([{ label: "Start timer" }, { role: "quit" }]));
}

app.whenReady().then(() => {
	createTray();

	powerMonitor.on("suspend", () => {
		// Free the icon while the machine sleeps.
		if (tray) {
			tray.destroy();
		}
	});

	powerMonitor.on("resume", () => {
		if (!tray) {
			createTray();
		}
	});
});

app.on("window-all-closed", (event) => event.preventDefault());
