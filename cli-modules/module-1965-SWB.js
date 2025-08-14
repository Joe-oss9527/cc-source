var SWB = E((TWB) => {
    Object.defineProperty(TWB, "__esModule", {
        value: !0
    });
    TWB.getAwsChunkedEncodingStream = void 0;
    var fm6 = W1("stream"),
        hm6 = (A, B) => {
            let {
                base64Encoder: Q,
                bodyLengthChecker: Z,
                checksumAlgorithmFn: D,
                checksumLocationName: G,
                streamHasher: F
            } = B, I = Q !== void 0 && D !== void 0 && G !== void 0 && F !== void 0, Y = I ? F(D, A) : void 0, W = new fm6.Readable({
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
    TWB.getAwsChunkedEncodingStream = hm6
});