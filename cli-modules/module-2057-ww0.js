var ww0 = E((ewB) => {
    Object.defineProperty(ewB, "__esModule", {
        value: !0
    });
    ewB.IdTokenClient = void 0;
    var y28 = pm();
    class twB extends y28.OAuth2Client {
        constructor(A) {
            super(A);
            this.targetAudience = A.targetAudience, this.idTokenProvider = A.idTokenProvider
        }
        async getRequestMetadataAsync(A) {
            if (!this.credentials.id_token || !this.credentials.expiry_date || this.isTokenExpiring()) {
                let Q = await this.idTokenProvider.fetchIdToken(this.targetAudience);
                this.credentials = {
                    id_token: Q,
                    expiry_date: this.getIdTokenExpiryDate(Q)
                }
            }
            return {
                headers: {
                    Authorization: "Bearer " + this.credentials.id_token
                }
            }
        }
        getIdTokenExpiryDate(A) {
            let B = A.split(".")[1];
            if (B) return JSON.parse(Buffer.from(B, "base64").toString("ascii")).exp * 1000
        }
    }
    ewB.IdTokenClient = twB
});