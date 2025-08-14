var uw0 = E((GqB) => {
    Object.defineProperty(GqB, "__esModule", {
        value: !0
    });
    GqB.StsCredentials = void 0;
    var pB8 = N$(),
        iB8 = W1("querystring"),
        nB8 = hD1(),
        DqB = hw0();
    class gw0 extends DqB.OAuthClientAuthHandler {
        constructor(A, B) {
            super(B);
            this.tokenExchangeEndpoint = A, this.transporter = new nB8.DefaultTransporter
        }
        async exchangeToken(A, B, Q) {
            var Z, D, G;
            let F = {
                grant_type: A.grantType,
                resource: A.resource,
                audience: A.audience,
                scope: (Z = A.scope) === null || Z === void 0 ? void 0 : Z.join(" "),
                requested_token_type: A.requestedTokenType,
                subject_token: A.subjectToken,
                subject_token_type: A.subjectTokenType,
                actor_token: (D = A.actingParty) === null || D === void 0 ? void 0 : D.actorToken,
                actor_token_type: (G = A.actingParty) === null || G === void 0 ? void 0 : G.actorTokenType,
                options: Q && JSON.stringify(Q)
            };
            Object.keys(F).forEach((W) => {
                if (typeof F[W] === "undefined") delete F[W]
            });
            let I = {
                "Content-Type": "application/x-www-form-urlencoded"
            };
            Object.assign(I, B || {});
            let Y = {
                ...gw0.RETRY_CONFIG,
                url: this.tokenExchangeEndpoint.toString(),
                method: "POST",
                headers: I,
                data: iB8.stringify(F),
                responseType: "json"
            };
            this.applyClientAuthenticationOptions(Y);
            try {
                let W = await this.transporter.request(Y),
                    J = W.data;
                return J.res = W, J
            } catch (W) {
                if (W instanceof pB8.GaxiosError && W.response) throw DqB.getErrorFromOAuthErrorResponse(W.response.data, W);
                throw W
            }
        }
    }
    GqB.StsCredentials = gw0
});