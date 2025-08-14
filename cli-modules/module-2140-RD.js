var RD = E((gX8) => {
    var MD = Ff1(),
        NG = MD,
        hX8 = If1().isApiWritable;
    gX8.NAMESPACE = {
        HTML: "http://www.w3.org/1999/xhtml",
        XML: "http://www.w3.org/XML/1998/namespace",
        XMLNS: "http://www.w3.org/2000/xmlns/",
        MATHML: "http://www.w3.org/1998/Math/MathML",
        SVG: "http://www.w3.org/2000/svg",
        XLINK: "http://www.w3.org/1999/xlink"
    };
    gX8.IndexSizeError = function() {
        throw new MD(NG.INDEX_SIZE_ERR)
    };
    gX8.HierarchyRequestError = function() {
        throw new MD(NG.HIERARCHY_REQUEST_ERR)
    };
    gX8.WrongDocumentError = function() {
        throw new MD(NG.WRONG_DOCUMENT_ERR)
    };
    gX8.InvalidCharacterError = function() {
        throw new MD(NG.INVALID_CHARACTER_ERR)
    };
    gX8.NoModificationAllowedError = function() {
        throw new MD(NG.NO_MODIFICATION_ALLOWED_ERR)
    };
    gX8.NotFoundError = function() {
        throw new MD(NG.NOT_FOUND_ERR)
    };
    gX8.NotSupportedError = function() {
        throw new MD(NG.NOT_SUPPORTED_ERR)
    };
    gX8.InvalidStateError = function() {
        throw new MD(NG.INVALID_STATE_ERR)
    };
    gX8.SyntaxError = function() {
        throw new MD(NG.SYNTAX_ERR)
    };
    gX8.InvalidModificationError = function() {
        throw new MD(NG.INVALID_MODIFICATION_ERR)
    };
    gX8.NamespaceError = function() {
        throw new MD(NG.NAMESPACE_ERR)
    };
    gX8.InvalidAccessError = function() {
        throw new MD(NG.INVALID_ACCESS_ERR)
    };
    gX8.TypeMismatchError = function() {
        throw new MD(NG.TYPE_MISMATCH_ERR)
    };
    gX8.SecurityError = function() {
        throw new MD(NG.SECURITY_ERR)
    };
    gX8.NetworkError = function() {
        throw new MD(NG.NETWORK_ERR)
    };
    gX8.AbortError = function() {
        throw new MD(NG.ABORT_ERR)
    };
    gX8.UrlMismatchError = function() {
        throw new MD(NG.URL_MISMATCH_ERR)
    };
    gX8.QuotaExceededError = function() {
        throw new MD(NG.QUOTA_EXCEEDED_ERR)
    };
    gX8.TimeoutError = function() {
        throw new MD(NG.TIMEOUT_ERR)
    };
    gX8.InvalidNodeTypeError = function() {
        throw new MD(NG.INVALID_NODE_TYPE_ERR)
    };
    gX8.DataCloneError = function() {
        throw new MD(NG.DATA_CLONE_ERR)
    };
    gX8.nyi = function() {
        throw new Error("NotYetImplemented")
    };
    gX8.shouldOverride = function() {
        throw new Error("Abstract function; should be overriding in subclass.")
    };
    gX8.assert = function(A, B) {
        if (!A) throw new Error("Assertion failed: " + (B || "") + `
` + new Error().stack)
    };
    gX8.expose = function(A, B) {
        for (var Q in A) Object.defineProperty(B.prototype, Q, {
            value: A[Q],
            writable: hX8
        })
    };
    gX8.merge = function(A, B) {
        for (var Q in B) A[Q] = B[Q]
    };
    gX8.documentOrder = function(A, B) {
        return 3 - (A.compareDocumentPosition(B) & 6)
    };
    gX8.toASCIILowerCase = function(A) {
        return A.replace(/[A-Z]+/g, function(B) {
            return B.toLowerCase()
        })
    };
    gX8.toASCIIUpperCase = function(A) {
        return A.replace(/[a-z]+/g, function(B) {
            return B.toUpperCase()
        })
    }
});