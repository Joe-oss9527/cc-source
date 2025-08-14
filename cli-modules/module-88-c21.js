var c21 = E((cb0) => {
    Object.defineProperty(cb0, "__esModule", {
        value: !0
    });
    var rZ9 = EA();
    vG();
    SJ1();
    yl();
    var oZ9 = xJ1(),
        d21;

    function db0(A) {
        return d21 ? d21.get(A) : void 0
    }

    function tZ9(A) {
        let B = db0(A);
        if (!B) return;
        let Q = {};
        for (let [, [Z, D]] of B) {
            if (!Q[Z]) Q[Z] = [];
            Q[Z].push(rZ9.dropUndefinedKeys(D))
        }
        return Q
    }

    function eZ9(A, B, Q, Z, D, G) {
        let F = oZ9.getActiveSpan();
        if (F) {
            let I = db0(F) || new Map,
                Y = `${A}:${B}@${Z}`,
                W = I.get(G);
            if (W) {
                let [, J] = W;
                I.set(G, [Y, {
                    min: Math.min(J.min, Q),
                    max: Math.max(J.max, Q),
                    count: J.count += 1,
                    sum: J.sum += Q,
                    tags: J.tags
                }])
            } else I.set(G, [Y, {
                min: Q,
                max: Q,
                count: 1,
                sum: Q,
                tags: D
            }]);
            if (!d21) d21 = new WeakMap;
            d21.set(F, I)
        }
    }
    cb0.getMetricSummaryJsonForSpan = tZ9;
    cb0.updateMetricSummaryOnActiveSpan = eZ9
});