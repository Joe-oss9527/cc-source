var $v0 = E((wv0) => {
    Object.defineProperty(wv0, "__esModule", {
        value: !0
    });
    var zv0 = 60000;

    function Ev0(A, B = Date.now()) {
        let Q = parseInt(`${A}`, 10);
        if (!isNaN(Q)) return Q * 1000;
        let Z = Date.parse(`${A}`);
        if (!isNaN(Z)) return Z - B;
        return zv0
    }

    function Uv0(A, B) {
        return A[B] || A.all || 0
    }

    function EQ9(A, B, Q = Date.now()) {
        return Uv0(A, B) > Q
    }

    function UQ9(A, {
        statusCode: B,
        headers: Q
    }, Z = Date.now()) {
        let D = {
                ...A
            },
            G = Q && Q["x-sentry-rate-limits"],
            F = Q && Q["retry-after"];
        if (G)
            for (let I of G.trim().split(",")) {
                let [Y, W, , , J] = I.split(":", 5), X = parseInt(Y, 10), V = (!isNaN(X) ? X : 60) * 1000;
                if (!W) D.all = Z + V;
                else
                    for (let K of W.split(";"))
                        if (K === "metric_bucket") {
                            if (!J || J.split(";").includes("custom")) D[K] = Z + V
                        } else D[K] = Z + V
            } else if (F) D.all = Z + Ev0(F, Z);
            else if (B === 429) D.all = Z + 60000;
        return D
    }
    wv0.DEFAULT_RETRY_AFTER = zv0;
    wv0.disabledUntil = Uv0;
    wv0.isRateLimited = EQ9;
    wv0.parseRetryAfterHeader = Ev0;
    wv0.updateRateLimits = UQ9
});