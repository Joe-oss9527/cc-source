var Rl1 = E((Tm0) => {
    Object.defineProperty(Tm0, "__esModule", {
        value: !0
    });
    var iH9 = W1("os"),
        nH9 = W1("util"),
        Rm0 = jQ();
    class Om0 extends Rm0.ServerRuntimeClient {
        constructor(A) {
            Rm0.applySdkMetadata(A, "node"), A.transportOptions = {
                textEncoder: new nH9.TextEncoder,
                ...A.transportOptions
            };
            let B = {
                ...A,
                platform: "node",
                runtime: {
                    name: "node",
                    version: global.process.version
                },
                serverName: A.serverName || global.process.env.SENTRY_NAME || iH9.hostname()
            };
            super(B)
        }
    }
    Tm0.NodeClient = Om0
});