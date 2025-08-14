var qm2 = E((wm2) => {
    Object.defineProperty(wm2, "__esModule", {
        value: !0
    });
    wm2.getMachineId = void 0;
    var hD6 = W1("fs"),
        gD6 = JQ();
    async function uD6() {
        let A = ["/etc/machine-id", "/var/lib/dbus/machine-id"];
        for (let B of A) try {
            return (await hD6.promises.readFile(B, {
                encoding: "utf8"
            })).trim()
        } catch (Q) {
            gD6.diag.debug(`error reading machine id: ${Q}`)
        }
        return
    }
    wm2.getMachineId = uD6
});