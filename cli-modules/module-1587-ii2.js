var ii2 = E((li2) => {
    Object.defineProperty(li2, "__esModule", {
        value: !0
    });
    li2.createHttpAgent = li2.compressAndSend = li2.sendWithHttp = void 0;
    var mi2 = W1("http"),
        di2 = W1("https"),
        DW6 = W1("zlib"),
        GW6 = W1("stream"),
        ui2 = gi2(),
        FW6 = fT1();

    function IW6(A, B, Q, Z, D) {
        let G = new URL(A.url),
            F = Number(process.versions.node.split(".")[0]),
            I = {
                hostname: G.hostname,
                port: G.port,
                path: G.pathname,
                method: "POST",
                headers: {
                    ...A.headers()
                },
                agent: B
            },
            W = (G.protocol === "http:" ? mi2.request : di2.request)(I, (X) => {
                let V = [];
                X.on("data", (K) => V.push(K)), X.on("end", () => {
                    if (X.statusCode && X.statusCode < 299) Z({
                        status: "success",
                        data: Buffer.concat(V)
                    });
                    else if (X.statusCode && ui2.isExportRetryable(X.statusCode)) Z({
                        status: "retryable",
                        retryInMillis: ui2.parseRetryAfterToMills(X.headers["retry-after"])
                    });
                    else {
                        let K = new FW6.OTLPExporterError(X.statusMessage, X.statusCode, Buffer.concat(V).toString());
                        Z({
                            status: "failure",
                            error: K
                        })
                    }
                })
            });
        W.setTimeout(D, () => {
            W.destroy(), Z({
                status: "failure",
                error: new Error("Request Timeout")
            })
        }), W.on("error", (X) => {
            Z({
                status: "failure",
                error: X
            })
        });
        let J = F >= 14 ? "close" : "abort";
        W.on(J, () => {
            Z({
                status: "failure",
                error: new Error("Request timed out")
            })
        }), ci2(W, A.compression, Q, (X) => {
            Z({
                status: "failure",
                error: X
            })
        })
    }
    li2.sendWithHttp = IW6;

    function ci2(A, B, Q, Z) {
        let D = YW6(Q);
        if (B === "gzip") A.setHeader("Content-Encoding", "gzip"), D = D.on("error", Z).pipe(DW6.createGzip()).on("error", Z);
        D.pipe(A).on("error", Z)
    }
    li2.compressAndSend = ci2;

    function YW6(A) {
        let B = new GW6.Readable;
        return B.push(A), B.push(null), B
    }

    function WW6(A, B) {
        return new(new URL(A).protocol === "http:" ? mi2.Agent : di2.Agent)(B)
    }
    li2.createHttpAgent = WW6
});