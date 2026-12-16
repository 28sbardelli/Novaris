
/*:
 * @target MZ
 * @plugindesc Remote control RPG Maker MZ through Socket.IO.
 *
 * @param ServerURL
 * @text Socket Server URL
 * @type string
 * @default http://127.0.0.1:3000
 *
 *
 * @param DoorSwitch
 * @text Door Switch ID
 * @type switch
 * @default 10
 *
 *
 * @help
 * Commands:
 *
 * OPEN_DOOR
 * CLOSE_DOOR
 *
 * The server must be running.
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "SocketController";
    const params = PluginManager.parameters(PLUGIN_NAME);

    const SERVER_URL =
        params.ServerURL || "http://localhost:3000";

    const GAME_NAME =
        params.GameName || "My RPG Maker Game";

    const DOOR_SWITCH =
        Number(params.DoorSwitch || 10);
    let socket = null;
    let socketScriptLoading = false;
    let id;

    //-------------------------------------------------------------------------
    // Load Socket.IO client from our server
    //-------------------------------------------------------------------------

    function loadSocketClient(callback) {
        if (typeof window.io === "function") {
            callback();
            return;
        }

        if (socketScriptLoading) {
            return;
        }

        socketScriptLoading = true;

        const script = document.createElement("script");

        script.src = SERVER_URL + "/socket.io/socket.io.js";

        script.onload = () => {
            socketScriptLoading = false;
            callback();
        };

        script.onerror = () => {
            socketScriptLoading = false;
            console.error("[SocketController] Failed to load Socket.IO client");
        };

        document.head.appendChild(script);
    }

    //-------------------------------------------------------------------------
    // Connect
    //-------------------------------------------------------------------------

    function connectSocket() {
        if (socket) {
            return;
        }

        loadSocketClient(() => {
            socket = window.io(SERVER_URL);

            socket.on("connect", () => {
                console.log("[SocketController] Connected");

                socket.emit("registerGame", {
                    name: GAME_NAME
                });
            });

            socket.on("registered", (data) => {
                console.log("[SocketController] Registered:", data);
                id = data.id
            });

            socket.on("disconnect", () => {
                console.log("[SocketController] Disconnected");
            });

            socket.on("connect_error", (error) => {
                console.error("[SocketController] Connection error:", error);
            });

            socket.on("gameCommand", handleCommand);
        });
    }

    //-------------------------------------------------------------------------
    // Commands
    //-------------------------------------------------------------------------

    function handleCommand(data) {
        if (!data || typeof data.command !== "string") {
            return;
        }

        console.log("[SocketController] Command received:", data);

        $gameVariables.setValue(1, id)

        switch (data.command) {
            case "SEND_PROGRESS":

                for (const i in data.args) {
                    /*if (data.args[i] == 'html101') {
                        $gameSwitches.setValue(1, true);
                    }
                    if (data.args[i] == 'html102') {
                        $gameSwitches.setValue(2, true);
                    }
                    if (data.args[i] == 'css101') {
                        $gameSwitches.setValue(3, true);
                    }
                    if (data.args[i] == 'css102') {
                        $gameSwitches.setValue(4, true);
                    }
                    if (data.args[i] == 'js101') {
                        $gameSwitches.setValue(5, true);
                    }
                    if (data.args[i] == 'js102') {
                        $gameSwitches.setValue(6, true);
                    }*/
                    if (data.args[i] ==='1'){
                        $gameSwitches.setValue(1, true)
                    }
                    if (data.args[i] ==='2'){
                        $gameSwitches.setValue(2, true)
                    }
                    if (data.args[i] ==='3'){
                        $gameSwitches.setValue(3, true)
                    }
                    if (data.args[i] ==='4'){
                        $gameSwitches.setValue(4, true)
                    }
                    if (data.args[i] ==='5'){
                        $gameSwitches.setValue(5, true)
                    }
                    if (data.args[i] ==='6'){
                        $gameSwitches.setValue(6, true)
                    }
                    if (data.args[i] ==='7'){
                        $gameSwitches.setValue(7, true)
                    }
                    if (data.args[i] ==='8'){
                        $gameSwitches.setValue(8, true)
                    }
                    if (data.args[i] ==='9'){
                        $gameSwitches.setValue(9, true)
                    }
                    if (data.args[i] ==='10'){
                        $gameSwitches.setValue(10, true)
                    }
                    if (data.args[i] ==='11'){
                        $gameSwitches.setValue(11, true)
                    }
                    if (data.args[i] ==='12'){
                        $gameSwitches.setValue(12, true)
                    }
                    if (data.args[i] ==='13'){
                        $gameSwitches.setValue(13, true)
                    }
                    if (data.args[i] ==='14'){
                        $gameSwitches.setValue(14, true)
                    }
                    if (data.args[i] ==='15'){
                        $gameSwitches.setValue(15, true)
                    }
                    if (data.args[i] ==='16'){
                        $gameSwitches.setValue(16, true)
                    }
                    if (data.args[i] ==='17'){
                        $gameSwitches.setValue(17, true)
                    }
                    if (data.args[i] ==='18'){
                        $gameSwitches.setValue(18, true)
                    }
                    if (data.args[i] ==='19'){
                        $gameSwitches.setValue(19, true)
                    }
                    if (data.args[i] ==='20'){
                        $gameSwitches.setValue(20, true)
                    }
                    if (data.args[i] ==='21'){
                        $gameSwitches.setValue(21, true)
                    }
                    if (data.args[i] ==='22'){
                        $gameSwitches.setValue(22, true)
                    }
                    if (data.args[i] ==='23'){
                        $gameSwitches.setValue(23, true)
                    }
                    if (data.args[i] ==='24'){
                        $gameSwitches.setValue(24, true)
                    }
                    if (data.args[i] ==='25'){
                        $gameSwitches.setValue(25, true)
                    }
                }
                break;

            default:
                console.warn("[SocketController] Unknown command:", data.command);
                break;
        }
    }
    //-------------------------------------------------------------------------
    // Boot
    //-------------------------------------------------------------------------

    const _Scene_Boot_start = Scene_Boot.prototype.start;

    Scene_Boot.prototype.start = function () {
        _Scene_Boot_start.call(this);
        connectSocket();
    };

})();