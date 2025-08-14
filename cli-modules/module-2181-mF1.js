var mF1 = E((vM3, ixB) => {
    ixB.exports = pxB;
    var cxB = Of1(),
        lxB = Pf1(),
        SC8 = vf1(),
        bf1 = RD(),
        jC8 = Xf1();

    function pxB(A) {
        this.contextObject = A
    }
    var yC8 = {
        xml: {
            "": !0,
            "1.0": !0,
            "2.0": !0
        },
        core: {
            "": !0,
            "2.0": !0
        },
        html: {
            "": !0,
            "1.0": !0,
            "2.0": !0
        },
        xhtml: {
            "": !0,
            "1.0": !0,
            "2.0": !0
        }
    };
    pxB.prototype = {
        hasFeature: function A(B, Q) {
            var Z = yC8[(B || "").toLowerCase()];
            return Z && Z[Q || ""] || !1
        },
        createDocumentType: function A(B, Q, Z) {
            if (!jC8.isValidQName(B)) bf1.InvalidCharacterError();
            return new lxB(this.contextObject, B, Q, Z)
        },
        createDocument: function A(B, Q, Z) {
            var D = new cxB(!1, null),
                G;
            if (Q) G = D.createElementNS(B, Q);
            else G = null;
            if (Z) D.appendChild(Z);
            if (G) D.appendChild(G);
            if (B === bf1.NAMESPACE.HTML) D._contentType = "application/xhtml+xml";
            else if (B === bf1.NAMESPACE.SVG) D._contentType = "image/svg+xml";
            else D._contentType = "application/xml";
            return D
        },
        createHTMLDocument: function A(B) {
            var Q = new cxB(!0, null);
            Q.appendChild(new lxB(Q, "html"));
            var Z = Q.createElement("html");
            Q.appendChild(Z);
            var D = Q.createElement("head");
            if (Z.appendChild(D), B !== void 0) {
                var G = Q.createElement("title");
                D.appendChild(G), G.appendChild(Q.createTextNode(B))
            }
            return Z.appendChild(Q.createElement("body")), Q.modclock = 1, Q
        },
        mozSetOutputMutationHandler: function(A, B) {
            A.mutationHandler = B
        },
        mozGetInputMutationHandler: function(A) {
            bf1.nyi()
        },
        mozHTMLParser: SC8
    }
});