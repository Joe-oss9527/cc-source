var ld1 = E((mx0) => {
    Object.defineProperty(mx0, "__esModule", {
        value: !0
    });

    function gB9(A) {
        if (!A) return {};
        let B = A.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
        if (!B) return {};
        let Q = B[6] || "",
            Z = B[8] || "";
        return {
            host: B[4],
            path: B[5],
            protocol: B[2],
            search: Q,
            hash: Z,
            relative: B[5] + Q + Z
        }
    }

    function uB9(A) {
        return A.split(/[\?#]/, 1)[0]
    }

    function mB9(A) {
        return A.split(/\\?\//).filter((B) => B.length > 0 && B !== ",").length
    }

    function dB9(A) {
        let {
            protocol: B,
            host: Q,
            path: Z
        } = A, D = Q && Q.replace(/^.*@/, "[filtered]:[filtered]@").replace(/(:80)$/, "").replace(/(:443)$/, "") || "";
        return `${B?`${B}://`:""}${D}${Z}`
    }
    mx0.getNumberOfUrlSegments = mB9;
    mx0.getSanitizedUrlString = dB9;
    mx0.parseUrl = gB9;
    mx0.stripUrlQueryAndFragment = uB9
});