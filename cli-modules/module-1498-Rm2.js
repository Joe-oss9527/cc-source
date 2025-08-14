var Rm2 = E((Lm2) => {
    Object.defineProperty(Lm2, "__esModule", {
        value: !0
    });
    Lm2.getMachineId = void 0;
    var mD6 = W1("fs"),
        dD6 = PT1(),
        Nm2 = JQ();
    async function cD6() {
        try {
            return (await mD6.promises.readFile("/etc/hostid", {
                encoding: "utf8"
            })).trim()
        } catch (A) {
            Nm2.diag.debug(`error reading machine id: ${A}`)
        }
        try {
            return (await dD6.execAsync("kenv -q smbios.system.uuid")).stdout.trim()
        } catch (A) {
            Nm2.diag.debug(`error reading machine id: ${A}`)
        }
        return
    }
    Lm2.getMachineId = cD6
});