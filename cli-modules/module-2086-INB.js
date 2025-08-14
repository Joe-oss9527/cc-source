var INB = E((GNB) => {
    Object.defineProperty(GNB, "__esModule", {
        value: !0
    });
    GNB.IAMAuth = void 0;
    class DNB {
        constructor(A, B) {
            this.selector = A, this.token = B, this.selector = A, this.token = B
        }
        getRequestHeaders() {
            return {
                "x-goog-iam-authority-selector": this.selector,
                "x-goog-iam-authorization-token": this.token
            }
        }
    }
    GNB.IAMAuth = DNB
});