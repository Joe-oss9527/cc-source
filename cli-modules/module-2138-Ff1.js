var Ff1 = E((cL3, DkB) => {
    DkB.exports = Gf1;
    var KX8 = 1,
        CX8 = 3,
        HX8 = 4,
        zX8 = 5,
        EX8 = 7,
        UX8 = 8,
        wX8 = 9,
        $X8 = 11,
        qX8 = 12,
        NX8 = 13,
        LX8 = 14,
        MX8 = 15,
        RX8 = 17,
        OX8 = 18,
        TX8 = 19,
        PX8 = 20,
        SX8 = 21,
        jX8 = 22,
        yX8 = 23,
        kX8 = 24,
        _X8 = 25,
        xX8 = [null, "INDEX_SIZE_ERR", null, "HIERARCHY_REQUEST_ERR", "WRONG_DOCUMENT_ERR", "INVALID_CHARACTER_ERR", null, "NO_MODIFICATION_ALLOWED_ERR", "NOT_FOUND_ERR", "NOT_SUPPORTED_ERR", "INUSE_ATTRIBUTE_ERR", "INVALID_STATE_ERR", "SYNTAX_ERR", "INVALID_MODIFICATION_ERR", "NAMESPACE_ERR", "INVALID_ACCESS_ERR", null, "TYPE_MISMATCH_ERR", "SECURITY_ERR", "NETWORK_ERR", "ABORT_ERR", "URL_MISMATCH_ERR", "QUOTA_EXCEEDED_ERR", "TIMEOUT_ERR", "INVALID_NODE_TYPE_ERR", "DATA_CLONE_ERR"],
        vX8 = [null, "INDEX_SIZE_ERR (1): the index is not in the allowed range", null, "HIERARCHY_REQUEST_ERR (3): the operation would yield an incorrect nodes model", "WRONG_DOCUMENT_ERR (4): the object is in the wrong Document, a call to importNode is required", "INVALID_CHARACTER_ERR (5): the string contains invalid characters", null, "NO_MODIFICATION_ALLOWED_ERR (7): the object can not be modified", "NOT_FOUND_ERR (8): the object can not be found here", "NOT_SUPPORTED_ERR (9): this operation is not supported", "INUSE_ATTRIBUTE_ERR (10): setAttributeNode called on owned Attribute", "INVALID_STATE_ERR (11): the object is in an invalid state", "SYNTAX_ERR (12): the string did not match the expected pattern", "INVALID_MODIFICATION_ERR (13): the object can not be modified in this way", "NAMESPACE_ERR (14): the operation is not allowed by Namespaces in XML", "INVALID_ACCESS_ERR (15): the object does not support the operation or argument", null, "TYPE_MISMATCH_ERR (17): the type of the object does not match the expected type", "SECURITY_ERR (18): the operation is insecure", "NETWORK_ERR (19): a network error occurred", "ABORT_ERR (20): the user aborted an operation", "URL_MISMATCH_ERR (21): the given URL does not match another URL", "QUOTA_EXCEEDED_ERR (22): the quota has been exceeded", "TIMEOUT_ERR (23): a timeout occurred", "INVALID_NODE_TYPE_ERR (24): the supplied node is invalid or has an invalid ancestor for this operation", "DATA_CLONE_ERR (25): the object can not be cloned."],
        ZkB = {
            INDEX_SIZE_ERR: KX8,
            DOMSTRING_SIZE_ERR: 2,
            HIERARCHY_REQUEST_ERR: CX8,
            WRONG_DOCUMENT_ERR: HX8,
            INVALID_CHARACTER_ERR: zX8,
            NO_DATA_ALLOWED_ERR: 6,
            NO_MODIFICATION_ALLOWED_ERR: EX8,
            NOT_FOUND_ERR: UX8,
            NOT_SUPPORTED_ERR: wX8,
            INUSE_ATTRIBUTE_ERR: 10,
            INVALID_STATE_ERR: $X8,
            SYNTAX_ERR: qX8,
            INVALID_MODIFICATION_ERR: NX8,
            NAMESPACE_ERR: LX8,
            INVALID_ACCESS_ERR: MX8,
            VALIDATION_ERR: 16,
            TYPE_MISMATCH_ERR: RX8,
            SECURITY_ERR: OX8,
            NETWORK_ERR: TX8,
            ABORT_ERR: PX8,
            URL_MISMATCH_ERR: SX8,
            QUOTA_EXCEEDED_ERR: jX8,
            TIMEOUT_ERR: yX8,
            INVALID_NODE_TYPE_ERR: kX8,
            DATA_CLONE_ERR: _X8
        };

    function Gf1(A) {
        Error.call(this), Error.captureStackTrace(this, this.constructor), this.code = A, this.message = vX8[A], this.name = xX8[A]
    }
    Gf1.prototype.__proto__ = Error.prototype;
    for (MF1 in ZkB) Df1 = {
        value: ZkB[MF1]
    }, Object.defineProperty(Gf1, MF1, Df1), Object.defineProperty(Gf1.prototype, MF1, Df1);
    var Df1, MF1
});