var UAA = E((zAA) => {
    Object.defineProperty(zAA, "__esModule", {
        value: !0
    });
    zAA.sdkStreamMixin = void 0;
    var Ku9 = _3(),
        Cu9 = DZ(),
        Ln1 = W1("stream"),
        Hu9 = CAA(),
        HAA = "The stream has already been transformed.",
        zu9 = (A) => {
            var B, Q;
            if (!(A instanceof Ln1.Readable)) try {
                return Hu9.sdkStreamMixin(A)
            } catch (G) {
                let F = ((Q = (B = A === null || A === void 0 ? void 0 : A.__proto__) === null || B === void 0 ? void 0 : B.constructor) === null || Q === void 0 ? void 0 : Q.name) || A;
                throw new Error(`Unexpected stream implementation, expect Stream.Readable instance, got ${F}`)
            }
            let Z = !1,
                D = async () => {
                    if (Z) throw new Error(HAA);
                    return Z = !0, await Ku9.streamCollector(A)
                };
            return Object.assign(A, {
                transformToByteArray: D,
                transformToString: async (G) => {
                    let F = await D();
                    if (G === void 0 || Buffer.isEncoding(G)) return Cu9.fromArrayBuffer(F.buffer, F.byteOffset, F.byteLength).toString(G);
                    else return new TextDecoder(G).decode(F)
                },
                transformToWebStream: () => {
                    if (Z) throw new Error(HAA);
                    if (A.readableFlowing !== null) throw new Error("The stream has been consumed by other callbacks.");
                    if (typeof Ln1.Readable.toWeb !== "function") throw new Error("Readable.toWeb() is not supported. Please ensure a polyfill is available.");
                    return Z = !0, Ln1.Readable.toWeb(A)
                }
            })
        };
    zAA.sdkStreamMixin = zu9
});