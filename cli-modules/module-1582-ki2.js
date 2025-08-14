var ki2 = E((ji2) => {
    Object.defineProperty(ji2, "__esModule", {
        value: !0
    });
    ji2.JsonTraceSerializer = void 0;
    var pY6 = vW0();
    ji2.JsonTraceSerializer = {
        serializeRequest: (A) => {
            let B = pY6.createExportTraceServiceRequest(A, {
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