var CAA = E((VAA) => {
    Object.defineProperty(VAA, "__esModule", {
        value: !0
    });
    VAA.sdkStreamMixin = void 0;
    var Yu9 = QAA(),
        Wu9 = xp(),
        Ju9 = Ey(),
        Xu9 = nB(),
        WAA = Cy(),
        JAA = "The stream has already been transformed.",
        Vu9 = (A) => {
            var B, Q;
            if (!XAA(A) && !WAA.isReadableStream(A)) {
                let F = ((Q = (B = A === null || A === void 0 ? void 0 : A.__proto__) === null || B === void 0 ? void 0 : B.constructor) === null || Q === void 0 ? void 0 : Q.name) || A;
                throw new Error(`Unexpected stream implementation, expect Blob or ReadableStream, got ${F}`)
            }
            let Z = !1,
                D = async () => {
                    if (Z) throw new Error(JAA);
                    return Z = !0, await Yu9.streamCollector(A)
                }, G = (F) => {
                    if (typeof F.stream !== "function") throw new Error(`Cannot transform payload Blob to web stream. Please make sure the Blob.stream() is polyfilled.
If you are using React Native, this API is not yet supported, see: https://react-native.canny.io/feature-requests/p/fetch-streaming-body`);
                    return F.stream()
                };
            return Object.assign(A, {
                transformToByteArray: D,
                transformToString: async (F) => {
                    let I = await D();
                    if (F === "base64") return Wu9.toBase64(I);
                    else if (F === "hex") return Ju9.toHex(I);
                    else if (F === void 0 || F === "utf8" || F === "utf-8") return Xu9.toUtf8(I);
                    else if (typeof TextDecoder === "function") return new TextDecoder(F).decode(I);
                    else throw new Error("TextDecoder is not available, please make sure polyfill is provided.")
                },
                transformToWebStream: () => {
                    if (Z) throw new Error(JAA);
                    if (Z = !0, XAA(A)) return G(A);
                    else if (WAA.isReadableStream(A)) return A;
                    else throw new Error(`Cannot transform payload to web stream, got ${A}`)
                }
            })
        };
    VAA.sdkStreamMixin = Vu9;
    var XAA = (A) => typeof Blob === "function" && A instanceof Blob
});