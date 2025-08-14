var ZJB = E((BJB) => {
    Object.defineProperty(BJB, "__esModule", {
        value: !0
    });
    BJB.sdkStreamMixin = void 0;
    var $d6 = eWB(),
        qd6 = nz0(),
        AE0 = W1("stream"),
        Nd6 = W1("util"),
        AJB = "The stream has already been transformed.",
        Ld6 = (A) => {
            var B, Q;
            if (!(A instanceof AE0.Readable)) {
                let G = ((Q = (B = A === null || A === void 0 ? void 0 : A.__proto__) === null || B === void 0 ? void 0 : B.constructor) === null || Q === void 0 ? void 0 : Q.name) || A;
                throw new Error(`Unexpected stream implementation, expect Stream.Readable instance, got ${G}`)
            }
            let Z = !1,
                D = async () => {
                    if (Z) throw new Error(AJB);
                    return Z = !0, await $d6.streamCollector(A)
                };
            return Object.assign(A, {
                transformToByteArray: D,
                transformToString: async (G) => {
                    let F = await D();
                    if (G === void 0 || Buffer.isEncoding(G)) return qd6.fromArrayBuffer(F.buffer, F.byteOffset, F.byteLength).toString(G);
                    else return new Nd6.TextDecoder(G).decode(F)
                },
                transformToWebStream: () => {
                    if (Z) throw new Error(AJB);
                    if (A.readableFlowing !== null) throw new Error("The stream has been consumed by other callbacks.");
                    if (typeof AE0.Readable.toWeb !== "function") throw new Error("Readable.toWeb() is not supported. Please make sure you are using Node.js >= 17.0.0, or polyfill is available.");
                    return Z = !0, AE0.Readable.toWeb(A)
                }
            })
        };
    BJB.sdkStreamMixin = Ld6
});