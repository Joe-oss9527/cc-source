var KLA = E((In) => {
    var DLQ = In && In.__importDefault || function(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    };
    Object.defineProperty(In, "__esModule", {
        value: !0
    });
    In.parseProxyResponse = void 0;
    var GLQ = DLQ(kB1()),
        SE1 = GLQ.default("https-proxy-agent:parse-proxy-response");

    function FLQ(A) {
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
                F(), SE1("onend"), Q(new Error("Proxy connection ended before receiving CONNECT response"))
            }

            function Y(J) {
                F(), SE1("onerror %o", J), Q(J)
            }

            function W(J) {
                D.push(J), Z += J.length;
                let X = Buffer.concat(D, Z),
                    V = X.indexOf(`\r
\r
`);
                if (V === -1) {
                    SE1("have not received end of HTTP headers yet..."), G();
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
                SE1("got proxy server response: %o %o", C, L), F(), B({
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
    In.parseProxyResponse = FLQ
});