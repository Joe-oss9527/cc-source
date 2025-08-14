var OC1 = E((ep9) => {
    var sp9 = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040",
        s9A = "[:A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][" + sp9 + "]*",
        rp9 = new RegExp("^" + s9A + "$"),
        op9 = function(A, B) {
            let Q = [],
                Z = B.exec(A);
            while (Z) {
                let D = [];
                D.startIndex = B.lastIndex - Z[0].length;
                let G = Z.length;
                for (let F = 0; F < G; F++) D.push(Z[F]);
                Q.push(D), Z = B.exec(A)
            }
            return Q
        },
        tp9 = function(A) {
            let B = rp9.exec(A);
            return !(B === null || typeof B === "undefined")
        };
    ep9.isExist = function(A) {
        return typeof A !== "undefined"
    };
    ep9.isEmptyObject = function(A) {
        return Object.keys(A).length === 0
    };
    ep9.merge = function(A, B, Q) {
        if (B) {
            let Z = Object.keys(B),
                D = Z.length;
            for (let G = 0; G < D; G++)
                if (Q === "strict") A[Z[G]] = [B[Z[G]]];
                else A[Z[G]] = B[Z[G]]
        }
    };
    ep9.getValue = function(A) {
        if (ep9.isExist(A)) return A;
        else return ""
    };
    ep9.isName = tp9;
    ep9.getAllMatches = op9;
    ep9.nameRegexp = s9A
});