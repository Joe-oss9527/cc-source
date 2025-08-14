var n1B = E((p1B) => {
    Object.defineProperty(p1B, "__esModule", {
        value: !0
    });
    p1B.createServiceClientConstructor = void 0;
    var t$6 = $71();

    function e$6(A, B) {
        let Q = {
            export: {
                path: A,
                requestStream: !1,
                responseStream: !1,
                requestSerialize: (Z) => {
                    return Z
                },
                requestDeserialize: (Z) => {
                    return Z
                },
                responseSerialize: (Z) => {
                    return Z
                },
                responseDeserialize: (Z) => {
                    return Z
                }
            }
        };
        return t$6.makeGenericClientConstructor(Q, B)
    }
    p1B.createServiceClientConstructor = e$6
});