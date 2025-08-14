var xBB = E((PM6) => {
    var {
        DOMParser: RM6
    } = kBB();
    PM6.parse = TM6;
    var fS1 = 3,
        _BB = 4,
        OM6 = 8;

    function WK0(A) {
        return A.nodeType === fS1 || A.nodeType === OM6 || A.nodeType === _BB
    }

    function vP(A) {
        if (!A.childNodes || A.childNodes.length === 0) return !0;
        else return !1
    }

    function Lm(A, B) {
        if (!A) throw new Error(B)
    }

    function TM6(A) {
        var B = new RM6().parseFromString(A);
        Lm(B.documentElement.nodeName === "plist", "malformed document. First element should be <plist>");
        var Q = De(B.documentElement);
        if (Q.length == 1) Q = Q[0];
        return Q
    }

    function De(A) {
        var B, Q, Z, D, G, F, I, Y;
        if (!A) return null;
        if (A.nodeName === "plist") {
            if (G = [], vP(A)) return G;
            for (B = 0; B < A.childNodes.length; B++)
                if (!WK0(A.childNodes[B])) G.push(De(A.childNodes[B]));
            return G
        } else if (A.nodeName === "dict") {
            if (Q = {}, Z = null, I = 0, vP(A)) return Q;
            for (B = 0; B < A.childNodes.length; B++) {
                if (WK0(A.childNodes[B])) continue;
                if (I % 2 === 0) Lm(A.childNodes[B].nodeName === "key", "Missing key while parsing <dict/>."), Z = De(A.childNodes[B]);
                else Lm(A.childNodes[B].nodeName !== "key", 'Unexpected key "' + De(A.childNodes[B]) + '" while parsing <dict/>.'), Q[Z] = De(A.childNodes[B]);
                I += 1
            }
            if (I % 2 === 1) Q[Z] = "";
            return Q
        } else if (A.nodeName === "array") {
            if (G = [], vP(A)) return G;
            for (B = 0; B < A.childNodes.length; B++)
                if (!WK0(A.childNodes[B])) {
                    if (F = De(A.childNodes[B]), F != null) G.push(F)
                } return G
        } else if (A.nodeName === "#text");
        else if (A.nodeName === "key") {
            if (vP(A)) return "";
            return Lm(A.childNodes[0].nodeValue !== "__proto__", "__proto__ keys can lead to prototype pollution. More details on CVE-2022-22912"), A.childNodes[0].nodeValue
        } else if (A.nodeName === "string") {
            if (F = "", vP(A)) return F;
            for (B = 0; B < A.childNodes.length; B++) {
                var Y = A.childNodes[B].nodeType;
                if (Y === fS1 || Y === _BB) F += A.childNodes[B].nodeValue
            }
            return F
        } else if (A.nodeName === "integer") return Lm(!vP(A), 'Cannot parse "" as integer.'), parseInt(A.childNodes[0].nodeValue, 10);
        else if (A.nodeName === "real") {
            Lm(!vP(A), 'Cannot parse "" as real.'), F = "";
            for (B = 0; B < A.childNodes.length; B++)
                if (A.childNodes[B].nodeType === fS1) F += A.childNodes[B].nodeValue;
            return parseFloat(F)
        } else if (A.nodeName === "data") {
            if (F = "", vP(A)) return Buffer.from(F, "base64");
            for (B = 0; B < A.childNodes.length; B++)
                if (A.childNodes[B].nodeType === fS1) F += A.childNodes[B].nodeValue.replace(/\s+/g, "");
            return Buffer.from(F, "base64")
        } else if (A.nodeName === "date") return Lm(!vP(A), 'Cannot parse "" as Date.'), new Date(A.childNodes[0].nodeValue);
        else if (A.nodeName === "null") return null;
        else if (A.nodeName === "true") return !0;
        else if (A.nodeName === "false") return !1;
        else throw new Error("Invalid PLIST tag " + A.nodeName)
    }
});