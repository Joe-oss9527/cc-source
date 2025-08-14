var GvB = E((gC8) => {
    var BvB = mF1(),
        QvB = vf1(),
        uM3 = uM0(),
        ZvB = gM0();
    gC8.createDOMImplementation = function() {
        return new BvB(null)
    };
    gC8.createDocument = function(A, B) {
        if (A || B) {
            var Q = new QvB;
            return Q.parse(A || "", !0), Q.document()
        }
        return new BvB(null).createHTMLDocument("")
    };
    gC8.createIncrementalHTMLParser = function() {
        var A = new QvB;
        return {
            write: function(B) {
                if (B.length > 0) A.parse(B, !1, function() {
                    return !0
                })
            },
            end: function(B) {
                A.parse(B || "", !0, function() {
                    return !0
                })
            },
            process: function(B) {
                return A.parse("", !1, B)
            },
            document: function() {
                return A.document()
            }
        }
    };
    gC8.createWindow = function(A, B) {
        var Q = gC8.createDocument(A);
        if (B !== void 0) Q._address = B;
        return new ZvB.Window(Q)
    };
    gC8.impl = ZvB
});