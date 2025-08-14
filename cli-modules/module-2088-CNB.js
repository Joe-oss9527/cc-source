var CNB = E((VNB) => {
    Object.defineProperty(VNB, "__esModule", {
        value: !0
    });
    VNB.PassThroughClient = void 0;
    var DQ8 = cM();
    class w$0 extends DQ8.AuthClient {
        async request(A) {
            return this.transporter.request(A)
        }
        async getAccessToken() {
            return {}
        }
        async getRequestHeaders() {
            return {}
        }
    }
    VNB.PassThroughClient = w$0;
    var GQ8 = new w$0;
    GQ8.getAccessToken()
});