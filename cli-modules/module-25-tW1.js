var tW1 = E((l_0) => {
    Object.defineProperty(l_0, "__esModule", {
        value: !0
    });
    var u_0 = oW1(),
        m_0 = 50,
        h_0 = /\(error: (.*)\)/,
        g_0 = /captureMessage|captureException/;

    function d_0(...A) {
        let B = A.sort((Q, Z) => Q[0] - Z[0]).map((Q) => Q[1]);
        return (Q, Z = 0) => {
            let D = [],
                G = Q.split(`
`);
            for (let F = Z; F < G.length; F++) {
                let I = G[F];
                if (I.length > 1024) continue;
                let Y = h_0.test(I) ? I.replace(h_0, "$1") : I;
                if (Y.match(/\S*Error: /)) continue;
                for (let W of B) {
                    let J = W(Y);
                    if (J) {
                        D.push(J);
                        break
                    }
                }
                if (D.length >= m_0) break
            }
            return c_0(D)
        }
    }

    function d09(A) {
        if (Array.isArray(A)) return d_0(...A);
        return A
    }

    function c_0(A) {
        if (!A.length) return [];
        let B = Array.from(A);
        if (/sentryWrapped/.test(B[B.length - 1].function || "")) B.pop();
        if (B.reverse(), g_0.test(B[B.length - 1].function || "")) {
            if (B.pop(), g_0.test(B[B.length - 1].function || "")) B.pop()
        }
        return B.slice(0, m_0).map((Q) => ({
            ...Q,
            filename: Q.filename || B[B.length - 1].filename,
            function: Q.function || "?"
        }))
    }
    var Kd1 = "<anonymous>";

    function c09(A) {
        try {
            if (!A || typeof A !== "function") return Kd1;
            return A.name || Kd1
        } catch (B) {
            return Kd1
        }
    }

    function l09(A) {
        return [90, u_0.node(A)]
    }
    l_0.filenameIsInApp = u_0.filenameIsInApp;
    l_0.createStackParser = d_0;
    l_0.getFunctionName = c09;
    l_0.nodeStackLineParser = l09;
    l_0.stackParserFromStackParserOptions = d09;
    l_0.stripSentryFramesAndReverse = c_0
});