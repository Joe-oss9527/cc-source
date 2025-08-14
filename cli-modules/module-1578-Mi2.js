var Mi2 = E((Ni2) => {
    Object.defineProperty(Ni2, "__esModule", {
        value: !0
    });
    Ni2.JsonLogsSerializer = void 0;
    var gY6 = yW0();
    Ni2.JsonLogsSerializer = {
        serializeRequest: (A) => {
            let B = gY6.createExportLogsServiceRequest(A, {
                useHex: !0,
                useLongBits: !1
            });
            return new TextEncoder().encode(JSON.stringify(B))
        },
        deserializeResponse: (A) => {
            return JSON.parse(new TextDecoder().decode(A))
        }
    }
});