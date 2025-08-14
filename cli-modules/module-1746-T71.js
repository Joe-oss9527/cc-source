var T71 = E((RL6) => {
    function LL6(A, B, Q) {
        if (Q === void 0) Q = Array.prototype;
        if (A && typeof Q.find === "function") return Q.find.call(A, B);
        for (var Z = 0; Z < A.length; Z++)
            if (Object.prototype.hasOwnProperty.call(A, Z)) {
                var D = A[Z];
                if (B.call(void 0, D, Z, A)) return D
            }
    }

    function sV0(A, B) {
        if (B === void 0) B = Object;
        return B && typeof B.freeze === "function" ? B.freeze(A) : A
    }

    function ML6(A, B) {
        if (A === null || typeof A !== "object") throw new TypeError("target is not an object");
        for (var Q in B)
            if (Object.prototype.hasOwnProperty.call(B, Q)) A[Q] = B[Q];
        return A
    }
    var h2B = sV0({
            HTML: "text/html",
            isHTML: function(A) {
                return A === h2B.HTML
            },
            XML_APPLICATION: "application/xml",
            XML_TEXT: "text/xml",
            XML_XHTML_APPLICATION: "application/xhtml+xml",
            XML_SVG_IMAGE: "image/svg+xml"
        }),
        g2B = sV0({
            HTML: "http://www.w3.org/1999/xhtml",
            isHTML: function(A) {
                return A === g2B.HTML
            },
            SVG: "http://www.w3.org/2000/svg",
            XML: "http://www.w3.org/XML/1998/namespace",
            XMLNS: "http://www.w3.org/2000/xmlns/"
        });
    RL6.assign = ML6;
    RL6.find = LL6;
    RL6.freeze = sV0;
    RL6.MIME_TYPE = h2B;
    RL6.NAMESPACE = g2B
});