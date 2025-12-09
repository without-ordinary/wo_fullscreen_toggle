import { app } from "../../../scripts/app.js";

app.registerExtension({
  name: "wo_fullscreen_toggle",
  commands: [
    { 
      id: "toggleFullscreen", 
      label: "Toggle Full Screen", 
      function: () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            });
        } else {
            document.exitFullscreen();
        };
      } 
    }
  ],
  menuCommands: [
    { 
      path: [], 
      commands: ["toggleFullscreen"] 
    }
  ]
});