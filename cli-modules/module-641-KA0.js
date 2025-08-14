var KA0 = E((R45, SPA) => {
    var {
        UndiciError: ljQ
    } = E5();
    class VA0 extends ljQ {
        constructor(A) {
            super(A);
            Error.captureStackTrace(this, VA0), this.name = "MockNotMatchedError", this.message = A || "The request does not match any registered mock dispatches", this.code = "UND_MOCK_ERR_MOCK_NOT_MATCHED"
        }
    }
    SPA.exports = {
        MockNotMatchedError: VA0
    }
});