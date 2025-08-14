var Um2 = E((zm2) => {
    Object.defineProperty(zm2, "__esModule", {
        value: !0
    });
    zm2.getMachineId = void 0;
    var vD6 = PT1(),
        bD6 = JQ();
    async function fD6() {
        try {
            let B = (await vD6.execAsync('ioreg -rd1 -c "IOPlatformExpertDevice"')).stdout.split(`
`).find((Z) => Z.includes("IOPlatformUUID"));
            if (!B) return;
            let Q = B.split('" = "');
            if (Q.length === 2) return Q[1].slice(0, -1)
        } catch (A) {
            bD6.diag.debug(`error reading machine id: ${A}`)
        }
        return
    }
    zm2.getMachineId = fD6
});