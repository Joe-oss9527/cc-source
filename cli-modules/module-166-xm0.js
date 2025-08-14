var xm0 = E((_m0) => {
    Object.defineProperty(_m0, "__esModule", {
        value: !0
    });
    var rH9 = EA();

    function $X1(...A) {
        rH9.logger.log("[https-proxy-agent:parse-proxy-response]", ...A)
    }

    function oH9(A) {
        return new Promise((B, Q) => {
            let Z = 0,
                D = [];

            function G() {
                let J = A.read();
                if (J) W(J);
                else A.once("readable", G)
            }

            function F() {
                A.removeListener("end", I), A.removeListener("error", Y), A.removeListener("readable", G)
            }

            function I() {
                F(), $X1("onend"), Q(new Error("Proxy connection ended before receiving CONNECT response"))
            }

            function Y(J) {
                F(), $X1("onerror %o", J), Q(J)
            }

            function W(J) {
                D.push(J), Z += J.length;
                let X = Buffer.concat(D, Z),
                    V = X.indexOf(`\r
\r
`);
                if (V === -1) {
                    $X1("have not received end of HTTP headers yet..."), G();
                    return
                }
                let K = X.slice(0, V).toString("ascii").split(`\r
`),
                    C = K.shift();
                if (!C) return A.destroy(), Q(new Error("No header received from proxy CONNECT response"));
                let H = C.split(" "),
                    z = +H[1],
                    $ = H.slice(2).join(" "),
                    L = {};
                for (let N of K) {
                    if (!N) continue;
                    let R = N.indexOf(":");
                    if (R === -1) return A.destroy(), Q(new Error(`Invalid header from proxy CONNECT response: "${N}"`));
                    let O = N.slice(0, R).toLowerCase(),
                        P = N.slice(R + 1).trimStart(),
                        j = L[O];
                    if (typeof j === "string") L[O] = [j, P];
                    else if (Array.isArray(j)) j.push(P);
                    else L[O] = P
                }
                $X1("got proxy server response: %o %o", C, L), F(), B({
                    connect: {
                        statusCode: z,
                        statusText: $,
                        headers: L
                    },
                    buffered: X
                })
            }
            A.on("error", Y), A.on("end", I), G()
        })
    }
    _m0.parseProxyResponse = oH9
});