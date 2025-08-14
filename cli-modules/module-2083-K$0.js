var K$0 = E((pqB) => {
    Object.defineProperty(pqB, "__esModule", {
        value: !0
    });
    pqB.ExternalAccountClient = void 0;
    var _98 = Jv(),
        x98 = ow0(),
        v98 = B$0(),
        b98 = sx1();
    class lqB {
        constructor() {
            throw new Error("ExternalAccountClients should be initialized via: ExternalAccountClient.fromJSON(), directly via explicit constructors, eg. new AwsClient(options), new IdentityPoolClient(options), newPluggableAuthClientOptions, or via new GoogleAuth(options).getClient()")
        }
        static fromJSON(A, B) {
            var Q, Z;
            if (A && A.type === _98.EXTERNAL_ACCOUNT_TYPE)
                if ((Q = A.credential_source) === null || Q === void 0 ? void 0 : Q.environment_id) return new v98.AwsClient(A, B);
                else if ((Z = A.credential_source) === null || Z === void 0 ? void 0 : Z.executable) return new b98.PluggableAuthClient(A, B);
            else return new x98.IdentityPoolClient(A, B);
            else return null
        }
    }
    pqB.ExternalAccountClient = lqB
});