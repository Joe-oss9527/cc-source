var kL0 = E((aL3, HkB) => {
    HkB.exports = {
        serializeOne: MV8,
        ɵescapeMatchingClosingTag: VkB,
        ɵescapeClosingCommentTag: KkB,
        ɵescapeProcessingInstructionContent: CkB
    };
    var XkB = RD(),
        Rd = XkB.NAMESPACE,
        YkB = {
            STYLE: !0,
            SCRIPT: !0,
            XMP: !0,
            IFRAME: !0,
            NOEMBED: !0,
            NOFRAMES: !0,
            PLAINTEXT: !0
        },
        UV8 = {
            area: !0,
            base: !0,
            basefont: !0,
            bgsound: !0,
            br: !0,
            col: !0,
            embed: !0,
            frame: !0,
            hr: !0,
            img: !0,
            input: !0,
            keygen: !0,
            link: !0,
            meta: !0,
            param: !0,
            source: !0,
            track: !0,
            wbr: !0
        },
        wV8 = {},
        WkB = /[&<>\u00A0]/g,
        JkB = /[&"<>\u00A0]/g;

    function $V8(A) {
        if (!WkB.test(A)) return A;
        return A.replace(WkB, (B) => {
            switch (B) {
                case "&":
                    return "&amp;";
                case "<":
                    return "&lt;";
                case ">":
                    return "&gt;";
                case " ":
                    return "&nbsp;"
            }
        })
    }

    function qV8(A) {
        if (!JkB.test(A)) return A;
        return A.replace(JkB, (B) => {
            switch (B) {
                case "<":
                    return "&lt;";
                case ">":
                    return "&gt;";
                case "&":
                    return "&amp;";
                case '"':
                    return "&quot;";
                case " ":
                    return "&nbsp;"
            }
        })
    }

    function NV8(A) {
        var B = A.namespaceURI;
        if (!B) return A.localName;
        if (B === Rd.XML) return "xml:" + A.localName;
        if (B === Rd.XLINK) return "xlink:" + A.localName;
        if (B === Rd.XMLNS)
            if (A.localName === "xmlns") return "xmlns";
            else return "xmlns:" + A.localName;
        return A.name
    }

    function VkB(A, B) {
        let Q = "</" + B;
        if (!A.toLowerCase().includes(Q)) return A;
        let Z = [...A],
            D = A.matchAll(new RegExp(Q, "ig"));
        for (let G of D) Z[G.index] = "&lt;";
        return Z.join("")
    }
    var LV8 = /--!?>/;

    function KkB(A) {
        if (!LV8.test(A)) return A;
        return A.replace(/(--\!?)>/g, "$1&gt;")
    }

    function CkB(A) {
        return A.includes(">") ? A.replaceAll(">", "&gt;") : A
    }

    function MV8(A, B) {
        var Q = "";
        switch (A.nodeType) {
            case 1:
                var Z = A.namespaceURI,
                    D = Z === Rd.HTML,
                    G = D || Z === Rd.SVG || Z === Rd.MATHML ? A.localName : A.tagName;
                Q += "<" + G;
                for (var F = 0, I = A._numattrs; F < I; F++) {
                    var Y = A._attr(F);
                    if (Q += " " + NV8(Y), Y.value !== void 0) Q += '="' + qV8(Y.value) + '"'
                }
                if (Q += ">", !(D && UV8[G])) {
                    var W = A.serialize();
                    if (YkB[G.toUpperCase()]) W = VkB(W, G);
                    if (D && wV8[G] && W.charAt(0) === `
`) Q += `
`;
                    Q += W, Q += "</" + G + ">"
                }
                break;
            case 3:
            case 4:
                var J;
                if (B.nodeType === 1 && B.namespaceURI === Rd.HTML) J = B.tagName;
                else J = "";
                if (YkB[J] || J === "NOSCRIPT" && B.ownerDocument._scripting_enabled) Q += A.data;
                else Q += $V8(A.data);
                break;
            case 8:
                Q += "<!--" + KkB(A.data) + "-->";
                break;
            case 7:
                let X = CkB(A.data);
                Q += "<?" + A.target + " " + X + "?>";
                break;
            case 10:
                Q += "<!DOCTYPE " + A.name, Q += ">";
                break;
            default:
                XkB.InvalidStateError()
        }
        return Q
    }
});