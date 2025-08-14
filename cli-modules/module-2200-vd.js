var vd = E((Xj3, sbB) => {
    var Ch1 = j4();
    j8();
    var abB = sbB.exports = Ch1.pem = Ch1.pem || {};
    abB.encode = function(A, B) {
        B = B || {};
        var Q = "-----BEGIN " + A.type + `-----\r
`,
            Z;
        if (A.procType) Z = {
            name: "Proc-Type",
            values: [String(A.procType.version), A.procType.type]
        }, Q += Kh1(Z);
        if (A.contentDomain) Z = {
            name: "Content-Domain",
            values: [A.contentDomain]
        }, Q += Kh1(Z);
        if (A.dekInfo) {
            if (Z = {
                    name: "DEK-Info",
                    values: [A.dekInfo.algorithm]
                }, A.dekInfo.parameters) Z.values.push(A.dekInfo.parameters);
            Q += Kh1(Z)
        }
        if (A.headers)
            for (var D = 0; D < A.headers.length; ++D) Q += Kh1(A.headers[D]);
        if (A.procType) Q += `\r
`;
        return Q += Ch1.util.encode64(A.body, B.maxline || 64) + `\r
`, Q += "-----END " + A.type + `-----\r
`, Q
    };
    abB.decode = function(A) {
        var B = [],
            Q = /\s*-----BEGIN ([A-Z0-9- ]+)-----\r?\n?([\x21-\x7e\s]+?(?:\r?\n\r?\n))?([:A-Za-z0-9+\/=\s]+?)-----END \1-----/g,
            Z = /([\x21-\x7e]+):\s*([\x21-\x7e\s^:]+)/,
            D = /\r?\n/,
            G;
        while (!0) {
            if (G = Q.exec(A), !G) break;
            var F = G[1];
            if (F === "NEW CERTIFICATE REQUEST") F = "CERTIFICATE REQUEST";
            var I = {
                type: F,
                procType: null,
                contentDomain: null,
                dekInfo: null,
                headers: [],
                body: Ch1.util.decode64(G[3])
            };
            if (B.push(I), !G[2]) continue;
            var Y = G[2].split(D),
                W = 0;
            while (G && W < Y.length) {
                var J = Y[W].replace(/\s+$/, "");
                for (var X = W + 1; X < Y.length; ++X) {
                    var V = Y[X];
                    if (!/\s/.test(V[0])) break;
                    J += V, W = X
                }
                if (G = J.match(Z), G) {
                    var K = {
                            name: G[1],
                            values: []
                        },
                        C = G[2].split(",");
                    for (var H = 0; H < C.length; ++H) K.values.push(VE8(C[H]));
                    if (!I.procType) {
                        if (K.name !== "Proc-Type") throw new Error('Invalid PEM formatted message. The first encapsulated header must be "Proc-Type".');
                        else if (K.values.length !== 2) throw new Error('Invalid PEM formatted message. The "Proc-Type" header must have two subfields.');
                        I.procType = {
                            version: C[0],
                            type: C[1]
                        }
                    } else if (!I.contentDomain && K.name === "Content-Domain") I.contentDomain = C[0] || "";
                    else if (!I.dekInfo && K.name === "DEK-Info") {
                        if (K.values.length === 0) throw new Error('Invalid PEM formatted message. The "DEK-Info" header must have at least one subfield.');
                        I.dekInfo = {
                            algorithm: C[0],
                            parameters: C[1] || null
                        }
                    } else I.headers.push(K)
                }++W
            }
            if (I.procType === "ENCRYPTED" && !I.dekInfo) throw new Error('Invalid PEM formatted message. The "DEK-Info" header must be present if "Proc-Type" is "ENCRYPTED".')
        }
        if (B.length === 0) throw new Error("Invalid PEM formatted message.");
        return B
    };

    function Kh1(A) {
        var B = A.name + ": ",
            Q = [],
            Z = function(Y, W) {
                return " " + W
            };
        for (var D = 0; D < A.values.length; ++D) Q.push(A.values[D].replace(/^(\S+\r\n)/, Z));
        B += Q.join(",") + `\r
`;
        var G = 0,
            F = -1;
        for (var D = 0; D < B.length; ++D, ++G)
            if (G > 65 && F !== -1) {
                var I = B[F];
                if (I === ",") ++F, B = B.substr(0, F) + `\r
 ` + B.substr(F);
                else B = B.substr(0, F) + `\r
` + I + B.substr(F + 1);
                G = D - F - 1, F = -1, ++D
            } else if (B[D] === " " || B[D] === "\t" || B[D] === ",") F = D;
        return B
    }

    function VE8(A) {
        return A.replace(/^\s+/, "")
    }
});