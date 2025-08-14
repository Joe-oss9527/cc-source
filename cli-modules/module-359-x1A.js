var x1A = E((k1A) => {
    Object.defineProperty(k1A, "__esModule", {
        value: !0
    });
    k1A.getAwsChunkedEncodingStream = void 0;
    var sf9 = W1("stream"),
        rf9 = (A, B) => {
            let {
                base64Encoder: Q,
                bodyLengthChecker: Z,
                checksumAlgorithmFn: D,
                checksumLocationName: G,
                streamHasher: F
            } = B, I = Q !== void 0 && D !== void 0 && G !== void 0 && F !== void 0, Y = I ? F(D, A) : void 0, W = new sf9.Readable({
                read: () => {}
            });
            return A.on("data", (J) => {
                let X = Z(J) || 0;
                W.push(`${X.toString(16)}\r
`), W.push(J), W.push(`\r
`)
            }), A.on("end", async () => {
                if (W.push(`0\r
`), I) {
                    let J = Q(await Y);
                    W.push(`${G}:${J}\r
`), W.push(`\r
`)
                }
                W.push(null)
            }), W
        };
    k1A.getAwsChunkedEncodingStream = rf9
});