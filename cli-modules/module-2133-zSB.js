var zSB = E((oX3, HSB) => {
    var aI8 = wb1().FilterCSS,
        BU = mN0(),
        KSB = dN0(),
        sI8 = KSB.parseTag,
        rI8 = KSB.parseAttr,
        Mb1 = $b1();

    function Lb1(A) {
        return A === void 0 || A === null
    }

    function oI8(A) {
        var B = Mb1.spaceIndex(A);
        if (B === -1) return {
            html: "",
            closing: A[A.length - 2] === "/"
        };
        A = Mb1.trim(A.slice(B + 1, -1));
        var Q = A[A.length - 1] === "/";
        if (Q) A = Mb1.trim(A.slice(0, -1));
        return {
            html: A,
            closing: Q
        }
    }

    function tI8(A) {
        var B = {};
        for (var Q in A) B[Q] = A[Q];
        return B
    }

    function eI8(A) {
        var B = {};
        for (var Q in A)
            if (Array.isArray(A[Q])) B[Q.toLowerCase()] = A[Q].map(function(Z) {
                return Z.toLowerCase()
            });
            else B[Q.toLowerCase()] = A[Q];
        return B
    }

    function CSB(A) {
        if (A = tI8(A || {}), A.stripIgnoreTag) {
            if (A.onIgnoreTag) console.error('Notes: cannot use these two options "stripIgnoreTag" and "onIgnoreTag" at the same time');
            A.onIgnoreTag = BU.onIgnoreTagStripAll
        }
        if (A.whiteList || A.allowList) A.whiteList = eI8(A.whiteList || A.allowList);
        else A.whiteList = BU.whiteList;
        if (this.attributeWrapSign = A.singleQuotedAttributeValue === !0 ? "'" : BU.attributeWrapSign, A.onTag = A.onTag || BU.onTag, A.onTagAttr = A.onTagAttr || BU.onTagAttr, A.onIgnoreTag = A.onIgnoreTag || BU.onIgnoreTag, A.onIgnoreTagAttr = A.onIgnoreTagAttr || BU.onIgnoreTagAttr, A.safeAttrValue = A.safeAttrValue || BU.safeAttrValue, A.escapeHtml = A.escapeHtml || BU.escapeHtml, this.options = A, A.css === !1) this.cssFilter = !1;
        else A.css = A.css || {}, this.cssFilter = new aI8(A.css)
    }
    CSB.prototype.process = function(A) {
        if (A = A || "", A = A.toString(), !A) return "";
        var B = this,
            Q = B.options,
            Z = Q.whiteList,
            D = Q.onTag,
            G = Q.onIgnoreTag,
            F = Q.onTagAttr,
            I = Q.onIgnoreTagAttr,
            Y = Q.safeAttrValue,
            W = Q.escapeHtml,
            J = B.attributeWrapSign,
            X = B.cssFilter;
        if (Q.stripBlankChar) A = BU.stripBlankChar(A);
        if (!Q.allowCommentTag) A = BU.stripCommentTag(A);
        var V = !1;
        if (Q.stripIgnoreTagBody) V = BU.StripTagBody(Q.stripIgnoreTagBody, G), G = V.onIgnoreTag;
        var K = sI8(A, function(C, H, z, $, L) {
            var N = {
                    sourcePosition: C,
                    position: H,
                    isClosing: L,
                    isWhite: Object.prototype.hasOwnProperty.call(Z, z)
                },
                R = D(z, $, N);
            if (!Lb1(R)) return R;
            if (N.isWhite) {
                if (N.isClosing) return "</" + z + ">";
                var O = oI8($),
                    P = Z[z],
                    j = rI8(O.html, function(b, y) {
                        var c = Mb1.indexOf(P, b) !== -1,
                            h = F(z, b, y, c);
                        if (!Lb1(h)) return h;
                        if (c)
                            if (y = Y(z, b, y, X), y) return b + "=" + J + y + J;
                            else return b;
                        else {
                            if (h = I(z, b, y, c), !Lb1(h)) return h;
                            return
                        }
                    });
                if ($ = "<" + z, j) $ += " " + j;
                if (O.closing) $ += " /";
                return $ += ">", $
            } else {
                if (R = G(z, $, N), !Lb1(R)) return R;
                return W($)
            }
        }, W);
        if (V) K = V.remove(K);
        return K
    };
    HSB.exports = CSB
});