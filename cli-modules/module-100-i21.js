var i21 = E((Cf0) => {
    Object.defineProperty(Cf0, "__esModule", {
        value: !0
    });
    var TG9 = EA();

    function PG9(A, B, Q, Z) {
        let D = Object.entries(TG9.dropUndefinedKeys(Z)).sort((G, F) => G[0].localeCompare(F[0]));
        return `${A}${B}${Q}${D}`
    }

    function SG9(A) {
        let B = 0;
        for (let Q = 0; Q < A.length; Q++) {
            let Z = A.charCodeAt(Q);
            B = (B << 5) - B + Z, B &= B
        }
        return B >>> 0
    }

    function jG9(A) {
        let B = "";
        for (let Q of A) {
            let Z = Object.entries(Q.tags),
                D = Z.length > 0 ? `|#${Z.map(([G,F])=>`${G}:${F}`).join(",")}` : "";
            B += `${Q.name}@${Q.unit}:${Q.metric}|${Q.metricType}${D}|T${Q.timestamp}
`
        }
        return B
    }

    function yG9(A) {
        return A.replace(/[^\w]+/gi, "_")
    }

    function kG9(A) {
        return A.replace(/[^\w\-.]+/gi, "_")
    }

    function _G9(A) {
        return A.replace(/[^\w\-./]+/gi, "")
    }
    var xG9 = [
        [`
`, "\\n"],
        ["\r", "\\r"],
        ["\t", "\\t"],
        ["\\", "\\\\"],
        ["|", "\\u{7c}"],
        [",", "\\u{2c}"]
    ];

    function vG9(A) {
        for (let [B, Q] of xG9)
            if (A === B) return Q;
        return A
    }

    function bG9(A) {
        return [...A].reduce((B, Q) => B + vG9(Q), "")
    }

    function fG9(A) {
        let B = {};
        for (let Q in A)
            if (Object.prototype.hasOwnProperty.call(A, Q)) {
                let Z = _G9(Q);
                B[Z] = bG9(String(A[Q]))
            } return B
    }
    Cf0.getBucketKey = PG9;
    Cf0.sanitizeMetricKey = kG9;
    Cf0.sanitizeTags = fG9;
    Cf0.sanitizeUnit = yG9;
    Cf0.serializeMetricBuckets = jG9;
    Cf0.simpleHash = SG9
});