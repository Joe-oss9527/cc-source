var Sm2 = E((Tm2) => {
    Object.defineProperty(Tm2, "__esModule", {
        value: !0
    });
    Tm2.getMachineId = void 0;
    var Om2 = W1("process"),
        lD6 = PT1(),
        pD6 = JQ();
    async function iD6() {
        let B = "%windir%\\System32\\REG.exe";
        if (Om2.arch === "ia32" && "PROCESSOR_ARCHITEW6432" in Om2.env) B = "%windir%\\sysnative\\cmd.exe /c " + B;
        try {
            let Z = (await lD6.execAsync(`${B} QUERY HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography /v MachineGuid`)).stdout.split("REG_SZ");
            if (Z.length === 2) return Z[1].trim()
        } catch (Q) {
            pD6.diag.debug(`error reading machine id: ${Q}`)
        }
        return
    }
    Tm2.getMachineId = iD6
});